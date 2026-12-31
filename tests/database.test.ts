import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { before, beforeEach, describe, test } from "node:test";
import { PGlite } from "@electric-sql/pglite";

/**
 * Runs the real migrations in a small Postgres that lives in memory, then acts as
 * several people to check who can read and change what.
 */

// What Supabase provides around our tables: users, roles and the identity of the caller.
const SUPABASE_STUB = `
  create role anon; create role authenticated; create role service_role bypassrls;
  create schema auth;
  create table auth.users (
    id uuid primary key default gen_random_uuid(),
    email text unique,
    is_anonymous boolean not null default false,
    created_at timestamptz not null default now()
  );
  create function auth.jwt() returns jsonb language sql stable as
    $$ select coalesce(nullif(current_setting('request.jwt.claims', true), ''), '{}')::jsonb $$;
  create function auth.uid() returns uuid language sql stable as
    $$ select (auth.jwt() ->> 'sub')::uuid $$;
  grant usage on schema auth, public to anon, authenticated, service_role;
`;

type Row = Record<string, unknown>;
type User = { id: string; isAnonymous: boolean };

const db = new PGlite();

/** Runs a query with the full rights of the owner, to prepare or inspect the data. */
async function asOwner(sql: string, values: unknown[] = []): Promise<Row[]> {
  return (await db.query<Row>(sql, values)).rows;
}

async function asRole(role: string, claims: object, sql: string, values: unknown[] = []) {
  return db.transaction(async (transaction) => {
    await transaction.query("select set_config('request.jwt.claims', $1, true)", [
      JSON.stringify(claims),
    ]);
    await transaction.exec(`set local role ${role}`);
    return (await transaction.query<Row>(sql, values)).rows;
  });
}

/** Runs a query exactly as the browser of this person would. */
const as = (user: User, sql: string, values: unknown[] = []) =>
  asRole("authenticated", { sub: user.id, is_anonymous: user.isAnonymous }, sql, values);

/** Calls one function and returns its value. */
async function call(user: User, expression: string, values: unknown[] = []) {
  return (await as(user, `select ${expression} as value`, values))[0].value;
}

let userCount = 0;

async function createUser(isAnonymous = false): Promise<User> {
  const [row] = await asOwner(
    "insert into auth.users (is_anonymous, email) values ($1, $2) returning id",
    [isAnonymous, isAnonymous ? null : `person${++userCount}@test.example`],
  );
  return { id: row.id as string, isAnonymous };
}

/** Organisations are verified at once, unless the test is about the check itself. */
async function createAccount(role: string, name: string, isVerified = true): Promise<User> {
  const user = await createUser();
  await call(user, "public.set_up_account($1::public.account_role, $2)", [role, name]);
  if (role === "organisation" && isVerified) await verify(user, name);
  return user;
}

/** What the person who runs the site does in the Supabase SQL editor. */
const verify = (user: User, name: string) =>
  asOwner(
    "select private.verify_organisation((select email from auth.users where id = $1), $2)",
    [user.id, name],
  );

/** A supervisor adds a student, who then signs in with the number on their card. */
async function createConnectedStudent(supervisor: User, name: string) {
  const studentId = (await call(supervisor, "public.create_student($1)", [name])) as string;
  const code = await call(supervisor, "public.create_access_code($1, 'login')", [studentId]);
  const user = await createUser(true);
  const answer = (await call(user, "public.redeem_code($1)", [code])) as Row;
  assert.equal(answer.status, "ok");
  return { user, studentId, code: code as string };
}

const saveResult = (user: User, studentId: string, score = 3) =>
  as(
    user,
    "insert into public.results (id, student_id, activity, score, total) values (gen_random_uuid(), $1, 'faux-sms', $2, 3)",
    [studentId, score],
  );

before(async () => {
  await db.exec(SUPABASE_STUB);
  const folder = new URL("../supabase/migrations/", import.meta.url);
  for (const file of readdirSync(folder).sort()) {
    await db.exec(readFileSync(new URL(file, folder), "utf8"));
  }
});

beforeEach(async () => {
  await db.exec("truncate auth.users, public.students cascade");
});

describe("accounts", () => {
  test("someone who signs up alone becomes a student nobody follows", async () => {
    const learner = await createAccount("learner", "Alix");
    const students = await as(learner, "select id, created_by from public.students");
    assert.equal(students.length, 1);
    assert.equal(students[0].created_by, null);
    assert.deepEqual(await as(learner, "select * from public.supervisions"), []);
  });

  test("a device with a student number cannot become a supervisor", async () => {
    const visitor = await createUser(true);
    await assert.rejects(call(visitor, "public.set_up_account('family', 'Fake')"), /e-mail/);
    await assert.rejects(call(visitor, "public.create_student('Someone')"), /Only a relative/);
  });

  test("nobody can change their role or read the profile of a stranger", async () => {
    const family = await createAccount("family", "Camille");
    await createAccount("organisation", "Les Tilleuls");
    await assert.rejects(as(family, "update public.profiles set role = 'organisation'"), /denied/);
    assert.equal((await as(family, "select * from public.profiles")).length, 1);
  });

  test("a visitor who is not signed in reads nothing", async () => {
    for (const table of ["profiles", "students", "results", "doubts", "access_codes"]) {
      await assert.rejects(asRole("anon", {}, `select * from public.${table}`), /denied/);
    }
  });
});

describe("student number", () => {
  test("shows who follows the student before they accept", async () => {
    const home = await createAccount("organisation", "Les Tilleuls");
    const studentId = await call(home, "public.create_student('Dominique')");
    const code = await call(home, "public.create_access_code($1, 'login')", [studentId]);
    assert.match(code as string, /^\d{10}$/);

    const visitor = await createUser(true);
    const spaced = (code as string).replace(/(..)/g, "$1 ");
    assert.deepEqual(await call(visitor, "public.preview_code($1)", [spaced]), {
      status: "ok",
      kind: "login",
      isRequired: true,
      studentName: "Dominique",
      supervisors: ["Les Tilleuls"],
    });
    // Looking is not accepting.
    assert.deepEqual(await as(visitor, "select * from public.students"), []);
  });

  test("is never stored in clear", async () => {
    const home = await createAccount("organisation", "Les Tilleuls");
    const { code } = await createConnectedStudent(home, "Dominique");
    const [row] = await asOwner("select code_hash from public.access_codes");
    assert.notEqual(row.code_hash, code);
    await assert.rejects(as(home, "select * from public.access_codes"), /denied/);
  });

  test("a new number cancels the old one and disconnects the lost device", async () => {
    const home = await createAccount("organisation", "Les Tilleuls");
    const { user, studentId, code } = await createConnectedStudent(home, "Dominique");
    await call(home, "public.create_access_code($1, 'login')", [studentId]);
    assert.deepEqual(await as(user, "select * from public.students"), []);
    const answer = (await call(user, "public.redeem_code($1)", [code])) as Row;
    assert.equal(answer.status, "unknown-code");
  });

  test("ten wrong numbers block for a while, even with the right number", async () => {
    const home = await createAccount("organisation", "Les Tilleuls");
    const { code } = await createConnectedStudent(home, "Dominique");
    const visitor = await createUser(true);
    for (let i = 0; i < 10; i++) {
      const answer = (await call(visitor, "public.preview_code('1')")) as Row;
      assert.equal(answer.status, "unknown-code");
    }
    const answer = (await call(visitor, "public.preview_code($1)", [code])) as Row;
    assert.equal(answer.status, "too-many-attempts");
  });

  test("only the person who added the student can create it", async () => {
    const learner = await createAccount("learner", "Alix");
    const family = await createAccount("family", "Camille");
    const [{ id }] = await as(learner, "select id from public.students");
    const invitation = await call(learner, "public.create_access_code($1, 'supervision')", [id]);
    await call(family, "public.redeem_code($1)", [invitation]);
    await assert.rejects(
      call(family, "public.create_access_code($1, 'login')", [id]),
      /Not allowed/,
    );
  });
});

describe("verified organisations", () => {
  test("an organisation that nobody has checked can neither add nor follow anyone", async () => {
    const home = await createAccount("organisation", "Les Tilleuls", false);
    await assert.rejects(call(home, "public.create_student('Dominique')"), /verified organisation/);

    const learner = await createAccount("learner", "Alix");
    const [{ id }] = await as(learner, "select id from public.students");
    const code = await call(learner, "public.create_access_code($1, 'supervision')", [id]);
    const answer = (await call(home, "public.redeem_code($1)", [code])) as Row;
    assert.equal(answer.status, "wrong-account");
    assert.deepEqual(await as(home, "select * from public.students"), []);

    const waiting = await asOwner("select name from private.organisations_to_verify");
    assert.deepEqual(waiting, [{ name: "Les Tilleuls" }]);
    await verify(home, "Les Tilleuls");
    assert.ok(await call(home, "public.create_student('Dominique')"));
    assert.deepEqual(await asOwner("select * from private.organisations_to_verify"), []);
  });

  test("an organisation cannot verify itself", async () => {
    const home = await createAccount("organisation", "Les Tilleuls", false);
    await assert.rejects(as(home, "update public.profiles set verified_at = now()"), /denied/);
    await assert.rejects(call(home, "private.verify_organisation('a', 'b')"), /denied/);
    await assert.rejects(as(home, "select * from private.organisations_to_verify"), /denied/);
  });

  test("the checked name is the one that stays", async () => {
    const home = await createAccount("organisation", "Les Tilleuls", false);
    await as(home, "update public.profiles set display_name = 'Ma banque'");
    await assert.rejects(verify(home, "Les Tilleuls"), /No organisation is waiting/);

    await as(home, "update public.profiles set display_name = 'Les Tilleuls'");
    await verify(home, "Les Tilleuls");
    await assert.rejects(
      as(home, "update public.profiles set display_name = 'Ma banque'"),
      /cannot be changed/,
    );
    // The phone number can still change, and the site owner can correct the name.
    await as(home, "update public.profiles set display_name = 'Les Tilleuls', phone = '0199001234'");
    await asOwner("update public.profiles set display_name = 'Les Tilleuls bleus'");
  });

  test("a family account stays small", async () => {
    const family = await createAccount("family", "Camille");
    for (let i = 0; i < 10; i++) await call(family, "public.create_student('Dominique')");
    await assert.rejects(call(family, "public.create_student('Dominique')"), /Too many students/);
  });
});

describe("unused accounts", () => {
  const makeOld = () => asOwner("update auth.users set created_at = now() - interval '3 years'");
  const cleanUp = () => asRole("service_role", {}, "select public.clean_up()");
  const count = async (table: string) =>
    Number((await asOwner(`select count(*) as total from ${table}`))[0].total);

  test("are erased after two years, with their students and results", async () => {
    const home = await createAccount("organisation", "Les Tilleuls");
    const { user, studentId } = await createConnectedStudent(home, "Dominique");
    await saveResult(user, studentId);
    await createAccount("learner", "Alix");
    await makeOld();
    await asOwner("update public.students set created_at = now() - interval '3 years'");
    await asOwner("update public.results set completed_at = now() - interval '3 years'");
    await cleanUp();
    for (const table of ["auth.users", "public.profiles", "public.students", "public.results"]) {
      assert.equal(await count(table), 0, table);
    }
  });

  test("one visit is enough to keep an account", async () => {
    const home = await createAccount("organisation", "Les Tilleuls");
    const { user } = await createConnectedStudent(home, "Dominique");
    const learner = await createAccount("learner", "Alix");
    await makeOld();
    await asOwner("update public.students set created_at = now() - interval '3 years'");
    await call(user, "public.record_visit()");
    await call(learner, "public.record_visit()");
    await cleanUp();
    // The organisation never came back. The student still comes, so their record stays.
    assert.deepEqual(await asOwner("select * from public.supervisions"), []);
    assert.equal((await as(user, "select * from public.students")).length, 1);
    assert.equal((await as(learner, "select * from public.students")).length, 1);
  });

  test("a recent student is not erased with an old organisation account", async () => {
    const home = await createAccount("organisation", "Les Tilleuls");
    await makeOld();
    await call(home, "public.record_visit()");
    await call(home, "public.create_student('Dominique')");
    await cleanUp();
    assert.equal(await count("public.students"), 1);
    await assert.rejects(as(home, "select * from public.last_visits"), /denied/);
  });
});

describe("follow-up", () => {
  test("a student cannot remove the organisation that registered them", async () => {
    const home = await createAccount("organisation", "Les Tilleuls");
    const { user, studentId } = await createConnectedStudent(home, "Dominique");
    await as(user, "delete from public.supervisions");
    assert.equal((await as(user, "select * from public.supervisions")).length, 1);

    // Deleting the account only disconnects the device: the gradebook stays.
    await saveResult(user, studentId);
    await call(user, "public.delete_my_account()");
    assert.equal((await as(home, "select * from public.results")).length, 1);

    await call(home, "public.stop_following($1)", [studentId]);
    assert.deepEqual(await asOwner("select * from public.students"), []);
  });

  test("a student can remove a relative, even the one who registered them", async () => {
    const family = await createAccount("family", "Camille");
    const { user } = await createConnectedStudent(family, "Dominique");
    await as(user, "delete from public.supervisions");
    assert.deepEqual(await as(family, "select * from public.students"), []);
    assert.equal((await as(user, "select * from public.students")).length, 1);
  });

  test("an invited organisation can be removed, and its groups forget the student", async () => {
    const learner = await createAccount("learner", "Alix");
    const club = await createAccount("organisation", "Le club");
    const [{ id }] = await as(learner, "select id from public.students");
    const code = await call(learner, "public.create_access_code($1, 'supervision')", [id]);
    await call(club, "public.redeem_code($1)", [code]);
    const [group] = await as(club, "insert into public.groups (name) values ('Lundi') returning id");
    await as(club, "insert into public.group_members values ($1, $2)", [group.id, id]);

    await as(learner, "delete from public.supervisions where supervisor_id = $1", [club.id]);
    assert.deepEqual(await as(club, "select * from public.group_members"), []);
    assert.deepEqual(await as(club, "select * from public.students"), []);
  });

  test("an invitation works once, and only for someone who can follow", async () => {
    const learner = await createAccount("learner", "Alix");
    const other = await createAccount("learner", "Sacha");
    const family = await createAccount("family", "Camille");
    const second = await createAccount("family", "Lou");
    const [{ id }] = await as(learner, "select id from public.students");
    const code = await call(learner, "public.create_access_code($1, 'supervision')", [id]);
    const statuses = [];
    for (const user of [other, family, second]) {
      statuses.push(((await call(user, "public.redeem_code($1)", [code])) as Row).status);
    }
    assert.deepEqual(statuses, ["wrong-account", "ok", "unknown-code"]);
  });

  test("nobody can start following someone without a code", async () => {
    const learner = await createAccount("learner", "Alix");
    const family = await createAccount("family", "Camille");
    const [{ id }] = await as(learner, "select id from public.students");
    await assert.rejects(
      as(family, "insert into public.supervisions values ($1, $2)", [id, family.id]),
      /denied/,
    );
    await assert.rejects(
      call(family, "public.create_access_code($1, 'supervision')", [id]),
      /Not allowed/,
    );
  });

  test("two organisations never see each other's students or groups", async () => {
    const first = await createAccount("organisation", "Les Tilleuls");
    const second = await createAccount("organisation", "Le club");
    const { user, studentId } = await createConnectedStudent(first, "Dominique");
    await saveResult(user, studentId);
    await as(first, "insert into public.groups (name) values ('Lundi'), ('Mardi')");

    for (const table of ["students", "results", "groups", "supervisions", "student_logins"]) {
      assert.deepEqual(await as(second, `select * from public.${table}`), [], table);
    }
    assert.equal((await as(first, "select * from public.groups")).length, 2);
    // A stranger's student cannot be put in a group either.
    const [group] = await as(second, "insert into public.groups (name) values ('X') returning id");
    await assert.rejects(
      as(second, "insert into public.group_members values ($1, $2)", [group.id, studentId]),
      /row-level security/,
    );
  });
});

describe("results", () => {
  test("only the student writes them, and nobody changes them", async () => {
    const family = await createAccount("family", "Camille");
    const { user, studentId } = await createConnectedStudent(family, "Dominique");
    await saveResult(user, studentId, 1);
    await assert.rejects(saveResult(family, studentId), /row-level security/);
    await assert.rejects(as(user, "update public.results set score = 3"), /denied/);
    await assert.rejects(as(user, "delete from public.results"), /denied/);
    await assert.rejects(saveResult(user, studentId, 4), /check constraint/);
    assert.equal((await as(family, "select score from public.results"))[0].score, 1);
  });

  test("study time adds up, day after day", async () => {
    const learner = await createAccount("learner", "Alix");
    await call(learner, "public.add_study_time(current_date, 40)");
    await call(learner, "public.add_study_time(current_date, 25)");
    const days = await as(learner, "select seconds from public.study_days");
    assert.deepEqual(days, [{ seconds: 65 }]);
    await assert.rejects(call(learner, "public.add_study_time(current_date, -5)"), /Invalid/);
  });

  test("a device with a wrong date does not block the others", async () => {
    const learner = await createAccount("learner", "Alix");
    await call(learner, "public.add_study_time(current_date + 400, 40)");
    assert.deepEqual(await as(learner, "select seconds from public.study_days"), []);
  });
});

describe("doubts", () => {
  const PICTURE = "data:image/jpeg;base64,AAAA";

  async function ask(user: User) {
    return call(user, "public.ask_advice('Un SMS bizarre', 'sms', 'caution', $1, true)", [PICTURE]);
  }

  test("the relative reads the question with its screenshot, then answers", async () => {
    const family = await createAccount("family", "Camille");
    const stranger = await createAccount("family", "Lou");
    const { user } = await createConnectedStudent(family, "Dominique");
    const id = await ask(user);

    assert.equal((await as(family, "select * from public.doubt_images")).length, 1);
    assert.deepEqual(await as(stranger, "select * from public.doubts"), []);
    assert.deepEqual(await as(stranger, "select * from public.doubt_images"), []);
    await assert.rejects(call(stranger, "public.answer_doubt($1, 'ok')", [id]), /not allowed/);
    await assert.rejects(call(user, "public.answer_doubt($1, 'ok')", [id]), /not allowed/);

    await call(family, "public.answer_doubt($1, 'stop')", [id]);
    const [doubt] = await as(user, "select answer, answered_by from public.doubts");
    assert.deepEqual(doubt, { answer: "stop", answered_by: family.id });
  });

  test("“stop” replaces “ok”, never the opposite", async () => {
    const family = await createAccount("family", "Camille");
    const { user } = await createConnectedStudent(family, "Dominique");
    const id = await ask(user);
    await call(family, "public.answer_doubt($1, 'ok')", [id]);
    await call(family, "public.answer_doubt($1, 'stop')", [id]);
    await assert.rejects(call(family, "public.answer_doubt($1, 'ok')", [id]), /Already/);
  });

  test("only a JPEG picture is accepted, and twenty questions a day", async () => {
    const learner = await createAccount("learner", "Alix");
    await assert.rejects(
      call(learner, "public.ask_advice('x', null, null, 'data:text/html;base64,AAAA')"),
      /check constraint/,
    );
    for (let i = 0; i < 20; i++) await ask(learner);
    await assert.rejects(ask(learner), /Too many/);
  });

  test("screenshots are erased after 30 days, the question stays", async () => {
    const learner = await createAccount("learner", "Alix");
    await ask(learner);
    await asRole("service_role", {}, "select public.clean_up()");
    assert.equal((await as(learner, "select * from public.doubt_images")).length, 1);
    await asOwner("update public.doubts set created_at = now() - interval '31 days'");
    await asRole("service_role", {}, "select public.clean_up()");
    assert.equal((await as(learner, "select * from public.doubt_images")).length, 0);
    assert.equal((await as(learner, "select * from public.doubts")).length, 1);
    await assert.rejects(as(learner, "select public.clean_up()"), /denied/);
  });
});

describe("protection", () => {
  test("every table has reading rules", async () => {
    const open = await asOwner(
      "select relname from pg_class where relnamespace = 'public'::regnamespace and relkind = 'r' and not relrowsecurity",
    );
    assert.deepEqual(open, []);
  });

  test("one account cannot fill the database", async () => {
    const family = await createAccount("family", "Camille");
    const { user, studentId } = await createConnectedStudent(family, "Dominique");
    await as(family, "insert into public.groups (name) select 'Groupe' from generate_series(1, 100)");
    await assert.rejects(as(family, "insert into public.groups (name) values ('x')"), /Too many/);

    const insert = `insert into public.results (id, student_id, activity, score, total)
      select gen_random_uuid(), $1, 'quiz', 1, 3 from generate_series(1, $2::int)`;
    await assert.rejects(as(user, insert, [studentId, 5001]), /Too many/);
    await as(user, insert, [studentId, 300]);
    // Another person is not slowed down by the first one.
    const other = await createAccount("family", "Lou");
    await as(other, "insert into public.groups (name) values ('x')");
  });

  test("a person keeps their ten latest devices", async () => {
    const learner = await createAccount("learner", "Alix");
    for (let i = 1; i <= 12; i++) {
      await call(learner, `public.save_push_subscription('https://push.example/${i}', 'k', 'a', 'fr')`);
    }
    const rows = await as(learner, "select endpoint from public.push_subscriptions");
    assert.equal(rows.length, 10);
    assert.ok(rows.some((row) => row.endpoint === "https://push.example/12"));
    assert.ok(!rows.some((row) => row.endpoint === "https://push.example/1"));
  });
});

describe("housekeeping", () => {
  test("a shared tablet notifies its current user only", async () => {
    const first = await createAccount("learner", "Alix");
    const second = await createAccount("learner", "Sacha");
    for (const user of [first, second]) {
      await call(user, "public.save_push_subscription('https://push.example/1', 'k', 'a', 'fr')");
    }
    assert.deepEqual(await as(first, "select * from public.push_subscriptions"), []);
    assert.equal((await as(second, "select * from public.push_subscriptions")).length, 1);
  });

  test("the keep-alive request leaves nothing behind", async () => {
    await asRole("anon", {}, "select public.keep_alive()");
    assert.deepEqual(await asOwner("select * from public.heartbeat"), []);
  });

  test("deleting an account erases everything that belonged only to it", async () => {
    const learner = await createAccount("learner", "Alix");
    const [{ id }] = await as(learner, "select id from public.students");
    await saveResult(learner, id as string);
    await call(learner, "public.ask_advice('x')");
    await call(learner, "public.delete_my_account()");
    for (const table of ["auth.users", "public.students", "public.results", "public.doubts"]) {
      assert.deepEqual(await asOwner(`select * from ${table}`), [], table);
    }

    const family = await createAccount("family", "Camille");
    await call(family, "public.create_student('Jamais connecté')");
    const { studentId } = await createConnectedStudent(family, "Dominique");
    await call(family, "public.delete_my_account()");
    // The student who uses the site keeps their progress. The other one is erased.
    assert.deepEqual(await asOwner("select id from public.students"), [{ id: studentId }]);
  });
});
