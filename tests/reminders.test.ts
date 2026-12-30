import assert from "node:assert/strict";
import { test } from "node:test";
import { planReminders, toSentKey, type StudentRecord } from "../lib/reminders.ts";
import { getAnswerMessage, getReminderMessage } from "../lib/server/messages.ts";
import { isPushAddress } from "../lib/server/push.ts";

const NOW = new Date("2027-03-15T09:00:00Z");
const daysAgo = (days: number) => new Date(NOW.getTime() - days * 86_400_000).toISOString();
const SLUGS = ["faux-sms", "faux-mail"];

function createStudent(changes: Partial<StudentRecord> = {}): StudentRecord {
  return {
    id: "s1",
    name: "Dominique",
    created_at: daysAgo(1),
    results: [],
    studyDays: [],
    loginIds: ["device"],
    supervisorIds: ["camille"],
    ...changes,
  };
}

const result = (activity: string, score: number, days: number) => ({
  id: `${activity}-${days}`,
  activity,
  score,
  total: 3,
  completedAt: daysAgo(days),
});

const plan = (students: StudentRecord[], sent: [string, string][] = []) =>
  planReminders(students, new Map(sent), SLUGS, NOW);

test("nobody is disturbed the day after registering", () => {
  assert.deepEqual(plan([createStudent()]), []);
});

test("a lesson to review gives one reminder, then silence for a week", () => {
  const student = createStudent({ results: [result("faux-sms", 3, 5)] });
  assert.deepEqual(plan([student]), [{ kind: "review", userId: "device", topics: ["reminder"] }]);
  const key = toSentKey("device", "reminder");
  assert.deepEqual(plan([student], [[key, daysAgo(3)]]), []);
  assert.equal(plan([student], [[key, daysAgo(7)]]).length, 1);
});

test("no reminder for someone who came today", () => {
  const student = createStudent({
    results: [result("faux-sms", 3, 5)],
    studyDays: ["2027-03-15"],
  });
  assert.deepEqual(plan([student]), []);
});

test("after two months of silence, the student is left in peace", () => {
  const student = createStudent({ created_at: daysAgo(90), supervisorIds: [] });
  assert.deepEqual(plan([student]), []);
});

test("a relative is told once about a difficult lesson", () => {
  const student = createStudent({
    results: [result("faux-sms", 1, 1), result("faux-sms", 0, 2)],
    loginIds: [],
  });
  const [alert] = plan([student]);
  assert.deepEqual(alert, {
    kind: "alert",
    userId: "camille",
    topics: ["stuck:s1:faux-sms"],
    studentNames: ["Dominique"],
  });
  assert.deepEqual(plan([student], [[toSentKey("camille", alert.topics[0]), daysAgo(40)]]), []);
});

test("an organisation gets one notification for all its students", () => {
  const students = ["a", "b", "c"].map((id) =>
    createStudent({ id, name: id, created_at: daysAgo(20), loginIds: [] }),
  );
  const reminders = plan(students);
  assert.equal(reminders.length, 1);
  assert.equal(getReminderMessage("fr", reminders[0]).title, "3 personnes à encourager");
  assert.equal(getReminderMessage("en", reminders[0]).url, "/en/suivi");
});

test("the answer is clear from the title alone", () => {
  assert.match(getAnswerMessage("fr", "stop", "Camille").title, /Camille a répondu\s: stop/);
  assert.match(getAnswerMessage("en", "ok", "Camille").title, /Camille answered: it is fine/);
});

test("the server only writes to the notification services of the browsers", () => {
  for (const address of [
    "https://fcm.googleapis.com/fcm/send/abc",
    "https://updates.push.services.mozilla.com/wpush/v2/abc",
    "https://web.push.apple.com/abc",
    "https://wns2-par02p.notify.windows.com/w/?token=abc",
  ]) {
    assert.ok(isPushAddress(address), address);
  }
  for (const address of [
    "http://fcm.googleapis.com/x",
    "https://fcm.googleapis.com:8443/x",
    "https://169.254.169.254/latest",
    "https://evil.example/fcm.googleapis.com",
    "https://evilnotify.windows.com.example/x",
    "not an address",
  ]) {
    assert.ok(!isPushAddress(address), address);
  }
});
