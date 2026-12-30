import { getInactiveDays, getStuckLessons, INACTIVE_DAYS } from "./alerts.ts";
import { getLessonsToReview, getNextLesson, toDay, type Result } from "./progress.ts";

/**
 * Decides who gets a notification today. No network and no database here,
 * so the rules are easy to read and to test. The sending is in app/api/daily.
 */

const DAY = 24 * 60 * 60 * 1000;

/** A student gets at most one gentle reminder a week. */
export const REMINDER_EVERY_DAYS = 7;
/** After two months without a visit, silence is the answer: no more reminders. */
export const STOP_REMINDERS_AFTER_DAYS = 60;

export type StudentRecord = {
  id: string;
  name: string;
  created_at: string;
  results: Result[];
  studyDays: string[];
  /** Accounts of the student, then accounts of the people who follow them. */
  loginIds: string[];
  supervisorIds: string[];
};

export type Reminder =
  | { kind: "review" | "next-lesson"; userId: string; topics: string[] }
  | { kind: "alert"; userId: string; topics: string[]; studentNames: string[] };

/** Date of the last notification, by "user topic". */
export type SentDates = Map<string, string>;

export const toSentKey = (userId: string, topic: string) => `${userId} ${topic}`;

export function planReminders(
  students: StudentRecord[],
  sent: SentDates,
  slugs: readonly string[],
  now = new Date(),
): Reminder[] {
  const wasSentWithin = (userId: string, topic: string, days: number) => {
    const date = sent.get(toSentKey(userId, topic));
    // One hour of margin: the daily task never starts at exactly the same time.
    const limit = days * DAY - 60 * 60 * 1000;
    return date !== undefined && now.getTime() - new Date(date).getTime() < limit;
  };

  const reminders: Reminder[] = [];
  // Alerts are grouped: someone with forty students gets one notification, not forty.
  const alerts = new Map<string, { topics: string[]; studentNames: string[] }>();

  for (const student of students) {
    const { results, studyDays } = student;
    const inactiveDays = getInactiveDays(student, results, studyDays, now);
    const cameToday = studyDays.includes(toDay(now));

    if (!cameToday && inactiveDays <= STOP_REMINDERS_AFTER_DAYS) {
      const hasReview = getLessonsToReview(results, slugs, now).length > 0;
      const hasNextLesson =
        inactiveDays >= REMINDER_EVERY_DAYS &&
        getNextLesson({ results, positions: {}, studySeconds: {} }, slugs) !== undefined;
      if (hasReview || hasNextLesson) {
        for (const userId of student.loginIds) {
          if (wasSentWithin(userId, "reminder", REMINDER_EVERY_DAYS)) continue;
          reminders.push({
            kind: hasReview ? "review" : "next-lesson",
            userId,
            topics: ["reminder"],
          });
        }
      }
    }

    for (const userId of student.supervisorIds) {
      const topics = getStuckLessons(results, slugs)
        .map((slug) => `stuck:${student.id}:${slug}`)
        // A lesson that blocks is announced once: the follow-up page keeps showing it.
        .filter((topic) => !sent.has(toSentKey(userId, topic)));

      const inactiveTopic = `inactive:${student.id}`;
      if (inactiveDays >= INACTIVE_DAYS && !wasSentWithin(userId, inactiveTopic, 30)) {
        topics.push(inactiveTopic);
      }
      if (topics.length === 0) continue;

      const alert = alerts.get(userId) ?? { topics: [], studentNames: [] };
      alert.topics.push(...topics);
      alert.studentNames.push(student.name);
      alerts.set(userId, alert);
    }
  }

  for (const [userId, alert] of alerts) reminders.push({ kind: "alert", userId, ...alert });
  return reminders;
}
