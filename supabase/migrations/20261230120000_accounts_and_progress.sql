-- Cyber-Sage database.
--
-- Three kinds of people use it:
--   * a supervisor: a relative ("family") or a care home, a club... ("organisation")
--   * someone who created their own account to learn ("learner")
--   * a student added by a supervisor, who signs in with a ten-digit student number
--
-- The browser talks to these tables directly. What protects the data is written here:
-- "grants" say which operations are possible, "policies" say on which rows.
-- Everything that needs more than a simple rule goes through a function.

-- ---------------------------------------------------------------------------
-- Tables
-- ---------------------------------------------------------------------------

create type public.account_role as enum ('organisation', 'family', 'learner');

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role public.account_role not null,
  display_name text not null check (char_length(trim(display_name)) between 1 and 80),
  -- Only shown to the students this person follows, for the "call my relative" button.
  phone text check (phone ~ '^\+?[0-9]{6,15}$'),
  -- Only for organisations: empty until someone has checked that the request really comes
  -- from them. The browser can read this date but never write it.
  verified_at timestamptz,
  created_at timestamptz not null default now()
);

-- A student is a learner. No surname, birth date or e-mail address is asked.
create table public.students (
  id uuid primary key default gen_random_uuid(),
  display_name text not null check (char_length(trim(display_name)) between 1 and 60),
  -- The supervisor who added this student. Empty when the person signed up alone.
  created_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);
create index on public.students (created_by);

-- Which signed-in user (one per device) acts as which student.
create table public.student_logins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  student_id uuid not null references public.students (id) on delete cascade,
  created_at timestamptz not null default now()
);
create index on public.student_logins (student_id);

-- Who may read the progress of whom.
create table public.supervisions (
  student_id uuid not null references public.students (id) on delete cascade,
  supervisor_id uuid not null references public.profiles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (student_id, supervisor_id)
);
create index on public.supervisions (supervisor_id);

create table public.groups (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references public.profiles (id) on delete cascade,
  name text not null check (char_length(trim(name)) between 1 and 60),
  created_at timestamptz not null default now()
);
create index on public.groups (owner_id);

create table public.group_members (
  group_id uuid not null references public.groups (id) on delete cascade,
  student_id uuid not null references public.students (id) on delete cascade,
  primary key (group_id, student_id)
);
create index on public.group_members (student_id);

-- One line per finished lesson or training session. Lines are never changed.
create table public.results (
  -- Chosen by the browser, so sending the same result twice stores it once.
  id uuid primary key,
  student_id uuid not null references public.students (id) on delete cascade,
  activity text not null check (activity ~ '^[a-z0-9-]{1,60}$'),
  score smallint not null check (score >= 0),
  total smallint not null check (total between 1 and 50),
  completed_at timestamptz not null default now(),
  check (score <= total)
);
create index on public.results (student_id, completed_at desc);

-- Where the student stopped in a lesson, to continue on another device.
create table public.lesson_positions (
  student_id uuid not null references public.students (id) on delete cascade,
  activity text not null check (activity ~ '^[a-z0-9-]{1,60}$'),
  step smallint not null check (step between 0 and 50),
  updated_at timestamptz not null default now(),
  primary key (student_id, activity)
);

create table public.study_days (
  student_id uuid not null references public.students (id) on delete cascade,
  day date not null,
  seconds integer not null check (seconds between 0 and 86400),
  primary key (student_id, day)
);

-- Questions a student sends to the people who follow them: "is this normal?".
create table public.doubts (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.students (id) on delete cascade,
  -- Filled in when the question comes from the checking tool.
  channel text check (channel in ('phone', 'sms', 'email', 'internet')),
  level text check (level in ('stop', 'caution', 'no-sign')),
  note text not null default '' check (char_length(note) <= 500),
  -- The student agrees that this case may become an exercise, rewritten without any name.
  can_reuse boolean not null default false,
  created_at timestamptz not null default now(),
  answer text check (answer in ('ok', 'stop')),
  answered_by uuid references public.profiles (id) on delete set null,
  answered_at timestamptz,
  -- Set by the server once a notification has left, so it is only sent once.
  question_notified_at timestamptz,
  answer_notified_at timestamptz
);
create index on public.doubts (student_id, created_at desc);

-- The screenshot sent with a question. In its own table, so lists stay quick to load.
-- It is a small JPEG made by the browser, erased after 30 days by clean_up().
create table public.doubt_images (
  doubt_id uuid primary key references public.doubts (id) on delete cascade,
  data_url text not null
    check (data_url ~ '^data:image/jpeg;base64,[A-Za-z0-9+/=]+$' and char_length(data_url) <= 700000)
);

create table public.push_subscriptions (
  endpoint text primary key check (char_length(endpoint) <= 1000),
  user_id uuid not null references auth.users (id) on delete cascade,
  p256dh text not null check (char_length(p256dh) <= 200),
  auth text not null check (char_length(auth) <= 100),
  lang text not null default 'fr' check (lang in ('fr', 'en')),
  created_at timestamptz not null default now()
);
create index on public.push_subscriptions (user_id);

-- The four tables below are only used by functions and by the server.

-- The last day each person opened the site, to erase the accounts nobody uses any more.
create table public.last_visits (
  user_id uuid primary key references auth.users (id) on delete cascade,
  day date not null default current_date
);

create table public.access_codes (
  -- The number itself is never stored, only its fingerprint.
  code_hash text primary key,
  -- "login": the number on the student card. "supervision": an invitation, used once.
  kind text not null check (kind in ('login', 'supervision')),
  student_id uuid not null references public.students (id) on delete cascade,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  unique (student_id, kind)
);

create table public.failed_code_attempts (
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
create index on public.failed_code_attempts (user_id, created_at);

-- Remembers which reminder was sent, so nobody gets the same one every day.
create table public.sent_notifications (
  user_id uuid not null references auth.users (id) on delete cascade,
  topic text not null,
  sent_at timestamptz not null default now(),
  primary key (user_id, topic)
);

-- Stays empty: see keep_alive() at the end of this file.
create table public.heartbeat (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Helpers used by the policies
-- They live in a schema that is not reachable from the browser.
-- "security definer" lets them read the tables without triggering the policies again.
-- ---------------------------------------------------------------------------

create schema private;
grant usage on schema private to authenticated;

create function private.is_student(target uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.student_logins
    where user_id = (select auth.uid()) and student_id = target
  );
$$;

create function private.supervises(target uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.supervisions
    where supervisor_id = (select auth.uid()) and student_id = target
  );
$$;

create function private.is_my_supervisor(target uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1
    from public.supervisions s
    join public.student_logins l on l.student_id = s.student_id
    where l.user_id = (select auth.uid()) and s.supervisor_id = target
  );
$$;

-- Who may add students and accept invitations: relatives, and organisations once verified.
create function private.can_follow() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid())
      and (role = 'family' or (role = 'organisation' and verified_at is not null))
  );
$$;

-- True when this follow-up belongs to the care home, club... that registered the student.
-- The student sees it but cannot end it: only the organisation can.
create function private.is_required_follow_up(target_student uuid, target_supervisor uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1
    from public.students s
    join public.profiles p on p.id = s.created_by
    where s.id = target_student and s.created_by = target_supervisor
      and p.role = 'organisation' and p.verified_at is not null
  );
$$;

create function private.owns_group(target uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.groups where id = target and owner_id = (select auth.uid())
  );
$$;

-- A user without e-mail address: a student who typed their number.
create function private.is_anonymous() returns boolean
language sql stable set search_path = '' as $$
  select coalesce(((select auth.jwt()) ->> 'is_anonymous')::boolean, false);
$$;

create function private.hash_code(code text) returns text
language sql immutable set search_path = '' as $$
  select encode(sha256(convert_to(regexp_replace(code, '\D', '', 'g'), 'UTF8')), 'hex');
$$;

revoke all on all functions in schema private from public;
grant execute on function
  private.is_student(uuid),
  private.supervises(uuid),
  private.is_my_supervisor(uuid),
  private.is_required_follow_up(uuid, uuid),
  private.owns_group(uuid)
to authenticated;

-- ---------------------------------------------------------------------------
-- Access rules
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.students enable row level security;
alter table public.student_logins enable row level security;
alter table public.supervisions enable row level security;
alter table public.groups enable row level security;
alter table public.group_members enable row level security;
alter table public.results enable row level security;
alter table public.lesson_positions enable row level security;
alter table public.study_days enable row level security;
alter table public.doubts enable row level security;
alter table public.doubt_images enable row level security;
alter table public.push_subscriptions enable row level security;
alter table public.access_codes enable row level security;
alter table public.failed_code_attempts enable row level security;
alter table public.sent_notifications enable row level security;
alter table public.last_visits enable row level security;
alter table public.heartbeat enable row level security;

-- Supabase may open new tables by default. Close everything, then open what is needed.
revoke all on all tables in schema public from anon, authenticated;

grant select, update (display_name, phone) on public.profiles to authenticated;
create policy "Read my profile and the people who follow me" on public.profiles
  for select to authenticated
  using (id = (select auth.uid()) or private.is_my_supervisor(id));
create policy "Change my own profile" on public.profiles
  for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

grant select, update (display_name) on public.students to authenticated;
create policy "Read myself or the students I follow" on public.students
  for select to authenticated
  using (private.is_student(id) or private.supervises(id));
create policy "Rename myself or a student I added" on public.students
  for update to authenticated
  using (
    private.is_student(id)
    or (created_by = (select auth.uid()) and private.supervises(id))
  );

grant select on public.student_logins to authenticated;
create policy "Know which devices are connected" on public.student_logins
  for select to authenticated
  using (user_id = (select auth.uid()) or private.supervises(student_id));

-- Both sides can end a follow-up, except the one of the organisation that registered the
-- student. Nobody can start one without a code.
grant select, delete on public.supervisions to authenticated;
create policy "See who follows whom" on public.supervisions
  for select to authenticated
  using (supervisor_id = (select auth.uid()) or private.is_student(student_id));
create policy "End a follow-up" on public.supervisions
  for delete to authenticated
  using (
    supervisor_id = (select auth.uid())
    or (
      private.is_student(student_id)
      and not private.is_required_follow_up(student_id, supervisor_id)
    )
  );

grant select, insert (name), update (name), delete on public.groups to authenticated;
create policy "Manage my groups" on public.groups
  for all to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));

grant select, insert, delete on public.group_members to authenticated;
create policy "Manage the members of my groups" on public.group_members
  for all to authenticated
  using (private.owns_group(group_id))
  with check (private.owns_group(group_id) and private.supervises(student_id));

grant select, insert on public.results to authenticated;
create policy "Read results" on public.results
  for select to authenticated
  using (private.is_student(student_id) or private.supervises(student_id));
create policy "Save my own results" on public.results
  for insert to authenticated
  with check (private.is_student(student_id));

grant select, insert, update, delete on public.lesson_positions to authenticated;
create policy "Read lesson positions" on public.lesson_positions
  for select to authenticated
  using (private.is_student(student_id) or private.supervises(student_id));
create policy "Save my lesson positions" on public.lesson_positions
  for insert to authenticated with check (private.is_student(student_id));
create policy "Move my lesson positions" on public.lesson_positions
  for update to authenticated
  using (private.is_student(student_id)) with check (private.is_student(student_id));
create policy "Forget my lesson positions" on public.lesson_positions
  for delete to authenticated using (private.is_student(student_id));

grant select on public.study_days to authenticated;
create policy "Read study time" on public.study_days
  for select to authenticated
  using (private.is_student(student_id) or private.supervises(student_id));

grant select on public.doubts to authenticated;
create policy "Read shared doubts" on public.doubts
  for select to authenticated
  using (private.is_student(student_id) or private.supervises(student_id));

grant select on public.doubt_images to authenticated;
create policy "See the screenshot of a question I can read" on public.doubt_images
  for select to authenticated
  using (exists (select 1 from public.doubts d where d.id = doubt_id));

grant select, delete on public.push_subscriptions to authenticated;
create policy "Manage my notifications" on public.push_subscriptions
  for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- No policy on access_codes, failed_code_attempts, sent_notifications, last_visits and heartbeat:
-- the browser can never read them.

-- ---------------------------------------------------------------------------
-- Functions called by the site
-- ---------------------------------------------------------------------------

-- Finishes the sign-up. A learner also becomes a student.
create function public.set_up_account(new_role public.account_role, new_name text, new_phone text default null)
returns void
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  new_student uuid;
begin
  if me is null or private.is_anonymous() then
    raise exception 'An e-mail account is needed';
  end if;

  insert into public.profiles (id, role, display_name, phone)
  values (me, new_role, trim(new_name), nullif(new_phone, ''));

  if new_role = 'learner' then
    insert into public.students (display_name) values (left(trim(new_name), 60))
    returning id into new_student;
    insert into public.student_logins (user_id, student_id) values (me, new_student);
  end if;
end;
$$;

-- Adds a student and follows them right away.
create function public.create_student(new_name text, target_group uuid default null)
returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  new_student uuid;
begin
  if not private.can_follow() then
    raise exception 'Only a relative or a verified organisation can add a student';
  end if;
  -- A family stays small. Otherwise a "family" account could replace an organisation
  -- that nobody has verified.
  if (select count(*) from public.students where created_by = me) >= (
    select case role when 'family' then 10 else 500 end from public.profiles where id = me
  ) then
    raise exception 'Too many students';
  end if;
  if target_group is not null and not private.owns_group(target_group) then
    raise exception 'Unknown group';
  end if;

  insert into public.students (display_name, created_by) values (trim(new_name), me)
  returning id into new_student;
  insert into public.supervisions (student_id, supervisor_id) values (new_student, me);
  if target_group is not null then
    insert into public.group_members (group_id, student_id) values (target_group, new_student);
  end if;
  return new_student;
end;
$$;

-- Makes a new ten-digit number, written like a phone number.
-- It replaces the previous one of the same kind. It is returned once and never stored.
create function public.create_access_code(target_student uuid, code_kind text)
returns text
language plpgsql security definer set search_path = '' as $$
declare
  random_bytes bytea := uuid_send(gen_random_uuid());
  number bigint := 0;
  code text;
begin
  if code_kind = 'login' then
    -- Only for students added by this supervisor: someone who signed up alone keeps full control.
    if not private.supervises(target_student) or not exists (
      select 1 from public.students where id = target_student and created_by = auth.uid()
    ) then
      raise exception 'Not allowed';
    end if;
  elsif code_kind = 'supervision' then
    -- Only the student decides who may follow them.
    if not private.is_student(target_student) then
      raise exception 'Not allowed';
    end if;
  else
    raise exception 'Unknown kind of code';
  end if;

  -- The first six bytes of a random UUID are fully random.
  for i in 0..5 loop
    number := number * 256 + get_byte(random_bytes, i);
  end loop;
  code := lpad((number % 10000000000)::text, 10, '0');

  delete from public.access_codes where student_id = target_student and kind = code_kind;
  insert into public.access_codes (code_hash, kind, student_id, expires_at)
  values (
    private.hash_code(code),
    code_kind,
    target_student,
    case when code_kind = 'supervision' then now() + interval '7 days' end
  );

  -- A new card also disconnects the old devices, for example a lost phone.
  if code_kind = 'login' then
    delete from public.student_logins where student_id = target_student;
  end if;
  return code;
end;
$$;

-- Finds a code. A wrong number is counted, and ten mistakes in an hour block the user for a while.
-- Problems are returned as a status: an exception would also cancel the counting.
-- The result is not called "found": PL/pgSQL already uses this name for itself.
create function private.find_code(code text, out status text, out match public.access_codes)
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
begin
  if (
    select count(*) from public.failed_code_attempts
    where user_id = me and created_at > now() - interval '1 hour'
  ) >= 10 then
    status := 'too-many-attempts';
    return;
  end if;

  select * into match from public.access_codes
  where code_hash = private.hash_code(code) and (expires_at is null or expires_at > now());

  if match.code_hash is null then
    insert into public.failed_code_attempts (user_id) values (me);
    status := 'unknown-code';
  else
    status := 'ok';
  end if;
end;
$$;
revoke all on function private.find_code(text) from public;

-- Shows what a code gives access to, before the person says yes.
create function public.preview_code(code text)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  result record;
begin
  if auth.uid() is null then
    raise exception 'Not signed in';
  end if;
  result := private.find_code(code);
  if result.status <> 'ok' then
    return jsonb_build_object('status', result.status);
  end if;
  return jsonb_build_object(
    'status', 'ok',
    'kind', (result.match).kind,
    -- Tells the student, before they accept, that only the organisation can end the follow-up.
    'isRequired', exists (
      select 1 from public.supervisions s
      where s.student_id = (result.match).student_id
        and private.is_required_follow_up(s.student_id, s.supervisor_id)
    ),
    'studentName', (select display_name from public.students where id = (result.match).student_id),
    'supervisors', (
      select coalesce(jsonb_agg(p.display_name order by s.created_at), '[]'::jsonb)
      from public.supervisions s join public.profiles p on p.id = s.supervisor_id
      where s.student_id = (result.match).student_id
    )
  );
end;
$$;

-- Uses a code: connects this device to a student, or starts following someone.
create function public.redeem_code(code text)
returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  my_role public.account_role;
  result record;
begin
  if me is null then
    raise exception 'Not signed in';
  end if;
  result := private.find_code(code);
  if result.status <> 'ok' then
    return jsonb_build_object('status', result.status);
  end if;
  select role into my_role from public.profiles where id = me;

  if (result.match).kind = 'login' then
    -- A student number is for a device, not for someone who already has an account.
    if my_role is not null or not private.is_anonymous() then
      return jsonb_build_object('status', 'wrong-account');
    end if;
    insert into public.student_logins (user_id, student_id)
    values (me, (result.match).student_id)
    on conflict (user_id) do update set student_id = excluded.student_id;
  else
    if not private.can_follow() then
      return jsonb_build_object('status', 'wrong-account');
    end if;
    insert into public.supervisions (student_id, supervisor_id)
    values ((result.match).student_id, me)
    on conflict do nothing;
    delete from public.access_codes where code_hash = (result.match).code_hash;
  end if;
  return jsonb_build_object('status', 'ok', 'studentId', (result.match).student_id);
end;
$$;

-- Called each time a signed-in person opens the site.
create function public.record_visit()
returns void
language sql security definer set search_path = '' as $$
  insert into public.last_visits (user_id)
  select auth.uid() where auth.uid() is not null
  on conflict (user_id) do update set day = current_date;
$$;

-- Adds seconds to a day. The browser sends small amounts while a lesson is on screen.
create function public.add_study_time(study_day date, extra_seconds integer)
returns void
language plpgsql security definer set search_path = '' as $$
declare
  my_student uuid;
begin
  select student_id into my_student from public.student_logins where user_id = auth.uid();
  if my_student is null then
    raise exception 'Not a student';
  end if;
  if extra_seconds not between 1 and 86400 then
    raise exception 'Invalid study time';
  end if;
  -- The clock of this device is wrong. Its time is ignored without an error:
  -- the browser would send it again for ever, and never read the progress.
  if study_day > current_date + 1 then
    return;
  end if;
  insert into public.study_days as d (student_id, day, seconds)
  values (my_student, study_day, extra_seconds)
  on conflict (student_id, day) do update
    set seconds = least(86400, d.seconds + excluded.seconds);
end;
$$;

-- Asks the people who follow the student for their opinion.
create function public.ask_advice(
  doubt_note text,
  doubt_channel text default null,
  doubt_level text default null,
  screenshot text default null,
  reuse_allowed boolean default false
)
returns uuid
language plpgsql security definer set search_path = '' as $$
declare
  my_student uuid;
  new_doubt uuid;
begin
  select student_id into my_student from public.student_logins where user_id = auth.uid();
  if my_student is null then
    raise exception 'Not a student';
  end if;
  if (
    select count(*) from public.doubts
    where student_id = my_student and created_at > now() - interval '1 day'
  ) >= 20 then
    raise exception 'Too many questions today';
  end if;
  insert into public.doubts (student_id, channel, level, note, can_reuse)
  values (my_student, doubt_channel, doubt_level, trim(doubt_note), reuse_allowed)
  returning id into new_doubt;
  if screenshot is not null then
    insert into public.doubt_images (doubt_id, data_url) values (new_doubt, screenshot);
  end if;
  return new_doubt;
end;
$$;

-- Answers a question. When several people follow the student, "stop" always wins.
create function public.answer_doubt(target_doubt uuid, new_answer text)
returns void
language plpgsql security definer set search_path = '' as $$
begin
  update public.doubts
  set answer = new_answer, answered_by = auth.uid(), answered_at = now(), answer_notified_at = null
  where id = target_doubt
    and private.supervises(student_id)
    and (answer is null or (answer = 'ok' and new_answer = 'stop'));
  if not found then
    raise exception 'Already answered, or not allowed';
  end if;
end;
$$;

-- The same tablet can be used by several people, so a device moves to its current user.
create function public.save_push_subscription(new_endpoint text, new_p256dh text, new_auth text, new_lang text)
returns void
language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then
    raise exception 'Not signed in';
  end if;
  insert into public.push_subscriptions (endpoint, user_id, p256dh, auth, lang)
  values (new_endpoint, auth.uid(), new_p256dh, new_auth, new_lang)
  on conflict (endpoint) do update
    set user_id = excluded.user_id, p256dh = excluded.p256dh, auth = excluded.auth,
      lang = excluded.lang, created_at = now();
  -- Ten devices each: the oldest one leaves.
  delete from public.push_subscriptions where endpoint in (
    select endpoint from public.push_subscriptions
    where user_id = auth.uid() order by created_at desc offset 10
  );
end;
$$;

-- Stops following a student. A student nobody uses or follows any more is erased.
create function public.stop_following(target_student uuid)
returns void
language plpgsql security definer set search_path = '' as $$
begin
  if not private.supervises(target_student) then
    raise exception 'Not allowed';
  end if;
  delete from public.supervisions
  where student_id = target_student and supervisor_id = auth.uid();
  delete from public.students s
  where s.id = target_student
    and not exists (select 1 from public.supervisions where student_id = s.id)
    and not exists (select 1 from public.student_logins where student_id = s.id);
end;
$$;

-- Erases the account and everything that belongs only to it.
create function public.delete_my_account()
returns void
language plpgsql security definer set search_path = '' as $$
declare
  me uuid := auth.uid();
  followed uuid[];
begin
  if me is null then
    raise exception 'Not signed in';
  end if;

  -- For a student: the whole learning record, unless an organisation keeps it.
  -- In that case this device is only disconnected.
  delete from public.students st
  where st.id in (select student_id from public.student_logins where user_id = me)
    and not exists (
      select 1 from public.supervisions su
      where su.student_id = st.id
        and private.is_required_follow_up(su.student_id, su.supervisor_id)
    );

  select array_agg(student_id) into followed from public.supervisions where supervisor_id = me;
  delete from auth.users where id = me;

  -- For a supervisor: the students that nobody else follows or uses.
  delete from public.students s
  where s.id = any (followed)
    and not exists (select 1 from public.supervisions where student_id = s.id)
    and not exists (select 1 from public.student_logins where student_id = s.id);
end;
$$;

-- The browser writes in these tables directly. Without a limit, one account could fill
-- the database and stop the site for everyone. No real use comes near these numbers.
create function private.limit_rows() returns trigger
language plpgsql security definer set search_path = '' as $$
declare
  owner_column text := tg_argv[0];
  most integer := tg_argv[1];
  row_count integer;
begin
  execute format('select count(*) from public.%I where %I = $1', tg_table_name, owner_column)
    into row_count using (to_jsonb(new) ->> owner_column)::uuid;
  if row_count >= most then
    raise exception 'Too many lines in %', tg_table_name;
  end if;
  return new;
end;
$$;
revoke all on function private.limit_rows() from public;
create trigger limit_rows before insert on public.results
  for each row execute function private.limit_rows('student_id', '5000');
create trigger limit_rows before insert on public.lesson_positions
  for each row execute function private.limit_rows('student_id', '200');
create trigger limit_rows before insert on public.groups
  for each row execute function private.limit_rows('owner_id', '100');

-- The name was part of the check: once verified, an organisation cannot take another one.
-- auth.uid() is empty in the Supabase dashboard, where a spelling mistake can be corrected.
create function private.protect_verified_name() returns trigger
language plpgsql set search_path = '' as $$
begin
  if auth.uid() is not null then
    raise exception 'The name of a verified organisation cannot be changed';
  end if;
  return new;
end;
$$;
revoke all on function private.protect_verified_name() from public;
create trigger protect_verified_name before update of display_name on public.profiles
  for each row
  when (old.verified_at is not null and new.display_name is distinct from old.display_name)
  execute function private.protect_verified_name();

-- The two tools below are for the person who runs the site, in the Supabase SQL editor.
-- The browser cannot reach them. How to check an organisation: see docs/HANDOFF.md.

create view private.organisations_to_verify as
  select p.display_name as name, u.email, p.phone, p.created_at
  from public.profiles p join auth.users u on u.id = p.id
  where p.role = 'organisation' and p.verified_at is null
  order by p.created_at;
revoke all on private.organisations_to_verify from public, anon, authenticated;

-- Opens the space of an organisation. The name must be given too, exactly as it was checked,
-- in case the organisation changed it in the meantime.
create function private.verify_organisation(account_email text, checked_name text)
returns text
language plpgsql set search_path = '' as $$
begin
  update public.profiles p set verified_at = now()
  from auth.users u
  where u.id = p.id and lower(u.email) = lower(trim(account_email))
    and p.role = 'organisation' and p.display_name = trim(checked_name)
    and p.verified_at is null;
  if not found then
    raise exception 'No organisation is waiting with this e-mail address and this name';
  end if;
  return trim(checked_name) || ' is verified';
end;
$$;
revoke all on function private.verify_organisation(text, text) from public;

-- When a follow-up ends, the student also leaves the groups of that supervisor.
create function private.leave_groups() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  delete from public.group_members m
  using public.groups g
  where m.group_id = g.id and g.owner_id = old.supervisor_id and m.student_id = old.student_id;
  return old;
end;
$$;
revoke all on function private.leave_groups() from public;
create trigger leave_groups after delete on public.supervisions
  for each row execute function private.leave_groups();

-- True when nobody has used this account for two years.
create function private.is_unused(target_user uuid) returns boolean
language sql stable security definer set search_path = '' as $$
  select greatest(
    (select created_at from auth.users where id = target_user),
    (select day from public.last_visits where user_id = target_user)
  ) < now() - interval '2 years';
$$;
revoke all on function private.is_unused(uuid) from public;

-- Daily cleaning, called by the server only.
create function public.clean_up()
returns void
language sql security definer set search_path = '' as $$
  delete from public.access_codes where expires_at < now();
  delete from public.failed_code_attempts where created_at < now() - interval '1 day';
  -- Screenshots may show private details: they are not kept.
  delete from public.doubt_images i using public.doubts d
  where d.id = i.doubt_id and d.created_at < now() - interval '30 days';
  -- Two years without a visit: first the students whose devices are all unused...
  delete from public.students s
  where s.created_at < now() - interval '2 years'
    and not exists (
      select 1 from public.student_logins l
      where l.student_id = s.id and not private.is_unused(l.user_id)
    )
    and not exists (
      select 1 from public.results r
      where r.student_id = s.id and r.completed_at > now() - interval '2 years'
    );
  -- ... then the accounts with an e-mail address, and the students only they looked after.
  delete from auth.users u where not u.is_anonymous and private.is_unused(u.id);
  delete from public.students s
  where not exists (select 1 from public.supervisions where student_id = s.id)
    and not exists (select 1 from public.student_logins where student_id = s.id);
  -- Devices that started to type a number and never became a student.
  delete from auth.users u
  where u.is_anonymous and u.created_at < now() - interval '7 days'
    and not exists (select 1 from public.student_logins l where l.user_id = u.id);
$$;

-- A free Supabase project is paused after a week without activity.
-- A scheduled GitHub action calls this function: it writes one line and erases it at once.
create function public.keep_alive()
returns timestamptz
language plpgsql security definer set search_path = '' as $$
declare
  line_id bigint;
begin
  insert into public.heartbeat default values returning id into line_id;
  delete from public.heartbeat where id = line_id;
  return now();
end;
$$;

revoke all on all functions in schema public from public, anon, authenticated;
grant execute on function
  public.set_up_account(public.account_role, text, text),
  public.create_student(text, uuid),
  public.create_access_code(uuid, text),
  public.preview_code(text),
  public.redeem_code(text),
  public.record_visit(),
  public.add_study_time(date, integer),
  public.ask_advice(text, text, text, text, boolean),
  public.answer_doubt(uuid, text),
  public.save_push_subscription(text, text, text, text),
  public.stop_following(uuid),
  public.delete_my_account()
to authenticated;
grant execute on function public.keep_alive() to anon, authenticated;

-- The server key reads and writes these tables for the reminders.
grant select on public.profiles, public.students, public.student_logins, public.supervisions,
  public.results, public.study_days, public.doubts to service_role;
grant update on public.doubts to service_role;
grant select, delete on public.push_subscriptions to service_role;
grant select, insert, update, delete on public.sent_notifications to service_role;
grant execute on function public.clean_up() to service_role;
