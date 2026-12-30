import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";
import { channels } from "../content/channels.ts";
import { dailyMessages } from "../content/daily-messages.ts";
import { dictionary } from "../content/dictionary.ts";
import { easyLessons } from "../content/easy-lessons.ts";
import { fullLessons } from "../content/full-lessons/index.ts";
import { lessonQuestions } from "../content/lessons.ts";
import { quizSituations } from "../content/quiz.ts";
import { scams, scamSlugs } from "../content/scams.ts";
import { createServiceEvent, phoneEvents } from "../content/simulator.ts";
import { shortTitles, skills } from "../content/skills.ts";
import { sources } from "../content/sources.ts";
import { stories } from "../content/stories.ts";
import type { FullLesson, LessonCard, LessonScreen, Message } from "../content/types.ts";
import { languages } from "../lib/i18n.ts";
import { partIds, toSteps } from "../lib/lesson-steps.ts";
import { parseMarkedText } from "../lib/marked-text.ts";
import { lessonsByHabit } from "../lib/services.ts";

function getTexts(message: Message): string[] {
  if (message.kind === "sms") return message.lines;
  if (message.kind === "call") return message.turns.map((turn) => turn.text);
  if (message.kind === "screen") return [message.title, ...message.lines];
  if (message.kind === "letter") return [message.title, ...message.lines, message.code ?? ""];
  return [message.senderAddress, message.subject, ...message.lines, message.button ?? ""];
}

test("both languages have the same scams, lessons, situations and events", () => {
  const { fr, en } = scams;
  assert.deepEqual(en.map((scam) => scam.slug), fr.map((scam) => scam.slug));
  for (const [index, scam] of fr.entries()) {
    assert.equal(en[index].channel, scam.channel);
    assert.equal(en[index].example.kind, scam.example.kind);
    assert.deepEqual(en[index].sources, scam.sources);
  }
  for (const lang of languages) {
    assert.deepEqual(Object.keys(lessonQuestions[lang]).sort(), [...scamSlugs].sort());
    assert.deepEqual(Object.keys(easyLessons[lang]).sort(), [...scamSlugs].sort());
    assert.deepEqual(Object.keys(skills[lang]).sort(), [...scamSlugs].sort());
    assert.deepEqual(Object.keys(shortTitles[lang]).sort(), [...scamSlugs].sort());
  }
  const summary = (lang: "fr" | "en") =>
    quizSituations[lang].map(({ id, isScam, scamSlug, message }) => [
      id,
      isScam,
      scamSlug,
      message.kind,
    ]);
  assert.deepEqual(summary("en"), summary("fr"));
  assert.deepEqual(
    phoneEvents.en.map((event) => [event.id, event.isScam, event.choices.map((choice) => choice.isSafe)]),
    phoneEvents.fr.map((event) => [event.id, event.isScam, event.choices.map((choice) => choice.isSafe)]),
  );
  // The questions already shown are remembered by position, in both languages.
  const lessonShape = (lang: "fr" | "en") =>
    scamSlugs.map((slug) =>
      lessonQuestions[lang][slug].map(({ message, choices }) => [
        message?.kind,
        choices.map((choice) => choice.isCorrect),
      ]),
    );
  assert.deepEqual(lessonShape("en"), lessonShape("fr"));
  assert.equal(stories.en.length, stories.fr.length);
  assert.equal(dailyMessages.en.length, dailyMessages.fr.length);
});

test("lessons: enough questions for two different tries, each with one good answer", () => {
  for (const lang of languages) {
    for (const [slug, questions] of Object.entries(lessonQuestions[lang])) {
      assert.ok(questions.length >= 6, `${lang} ${slug}`);
      assert.ok(questions.some((question) => question.message), `${lang} ${slug}: no message to judge`);
      for (const question of questions) {
        const correct = question.choices.filter((choice) => choice.isCorrect);
        assert.equal(correct.length, 1, question.question);
        assert.ok(question.explanation);
      }
    }
  }
});

test("practice phone: enough events for two different days, each with a safe choice and an unsafe one", () => {
  for (const lang of languages) {
    // Each day draws four traps and two normal events.
    assert.ok(phoneEvents[lang].filter((event) => event.isScam).length >= 8);
    assert.ok(phoneEvents[lang].filter((event) => !event.isScam).length >= 4);
    for (const event of [...phoneEvents[lang], createServiceEvent(lang, "Service")]) {
      assert.ok(event.choices.some((choice) => choice.isSafe), event.id);
      assert.ok(event.choices.some((choice) => !choice.isSafe), event.id);
    }
  }
});

test("practice phone: the events follow the clock", () => {
  for (const lang of languages) {
    const minutes = phoneEvents[lang].map((event) => {
      const [hours, rest] = event.time.split(/\D+/).map(Number);
      return hours * 60 + rest;
    });
    assert.deepEqual(minutes, minutes.toSorted((a, b) => a - b), lang);
  }
});

test("quiz: enough situations for two different games, and every clue is marked", () => {
  for (const lang of languages) {
    const scamCount = quizSituations[lang].filter((situation) => situation.isScam).length;
    // Each game draws seven scams and three normal situations.
    assert.ok(scamCount >= 14);
    assert.ok(quizSituations[lang].length - scamCount >= 6);
    for (const situation of quizSituations[lang]) {
      const marked = getTexts(situation.message)
        .flatMap(parseMarkedText)
        .flatMap((part) => part.clue ?? []);
      const expected = situation.clues.map((_, index) => index + 1);
      assert.deepEqual([...marked].sort(), expected, `${lang} situation ${situation.id}`);
    }
  }
});

test("quiz: every scam leads to an existing lesson, and every lesson but one has its situation", () => {
  for (const situation of quizSituations.fr.filter((situation) => situation.isScam)) {
    assert.ok(scamSlugs.includes(situation.scamSlug ?? ""), `situation ${situation.id}`);
  }
  // A silent call has nothing to judge: it is only in its lesson.
  const covered = new Set(quizSituations.fr.map((situation) => situation.scamSlug));
  assert.deepEqual(scamSlugs.filter((slug) => !covered.has(slug)), ["appel-allo"]);
});

test("examples: phone numbers are reserved for fiction, addresses are cut", () => {
  for (const lang of languages) {
    const messages = [
      ...scams[lang].map((scam) => scam.example),
      ...Object.values(lessonQuestions[lang]).flat().flatMap((question) => question.message ?? []),
      ...quizSituations[lang].map((situation) => situation.message),
      ...phoneEvents[lang].map((event) => event.message),
      createServiceEvent(lang, "Service").message,
      ...Object.values(fullLessons).flatMap((lesson) => getStaged(lesson[lang])),
    ];
    const text = JSON.stringify(messages).replace(/\u00a0/g, " ");
    const numbers = text.match(/0\d(?: \d\d){4}/g) ?? [];

    assert.ok(numbers.length > 0);
    for (const number of numbers) {
      assert.match(number, /^(06 39 98|01 99 00) \d\d \d\d$/);
    }
    assert.doesNotMatch(text, /https?:|www\./);
  }
});

test("each habit points to existing lessons", () => {
  for (const slug of Object.values(lessonsByHabit).flat()) {
    assert.ok(scamSlugs.includes(slug), slug);
  }
});

test("sources are official and secure addresses", () => {
  for (const source of Object.values(sources)) assert.match(source.url, /^https:\/\//);
});

test("dictionary: no word appears twice, each channel has a title", () => {
  for (const lang of languages) {
    const terms = dictionary[lang].map((entry) => entry.term);
    assert.equal(new Set(terms).size, terms.length);
    assert.equal(channels[lang].length, 4);
  }
});

function getCards(screen: LessonScreen): LessonCard[] {
  if (screen.kind === "cards") return screen.cards;
  if (screen.kind === "gestures") return screen.gestures.flatMap((gesture) => gesture.help ?? []);
  return [];
}

/** The staged messages of a lesson. The advice around them may give real numbers. */
function getStaged(lesson: FullLesson) {
  return lesson.flatMap((part) => part.screens).flatMap((screen): unknown[] => [
    ...getCards(screen).map((card) => card.message),
    ...(screen.kind === "story" ? screen.moments.map((moment) => moment.message) : []),
    ...(screen.kind === "traps" ? screen.pieces.map((piece) => piece.text) : []),
    ...(screen.kind === "series" ? screen.items.map((item) => item.message) : []),
    ...(screen.kind === "choice" ? [screen.message] : []),
  ]);
}

/** Everything that must be the same in both languages, without the words. */
function getShape(lesson: FullLesson) {
  return lesson.map((part) => [
    part.id,
    part.screens.map((screen) => [
      screen.kind,
      getCards(screen).map((card) => [card.icon, card.message?.kind, card.steps?.length, card.isEmergency]),
      screen.kind === "story" && screen.moments.map((moment) => moment.message?.kind),
      screen.kind === "traps" && screen.pieces.map((piece) => piece.isTrap),
      screen.kind === "series" && [screen.question, screen.items.map((item) => item.answer)],
      screen.kind === "address" && screen.examples.map((example) => example.isTrusted),
      screen.kind === "choice" && screen.choices.map((choice) => choice.isSafe),
      screen.kind === "gestures" && screen.gestures.map((gesture) => gesture.icon),
      screen.kind === "phrases" && screen.phrases.length,
    ]),
  ]);
}

test("full lessons: same shape in both languages, every exercise can be finished", () => {
  assert.deepEqual(Object.keys(fullLessons).sort(), scamSlugs.toSorted());
  for (const [slug, lesson] of Object.entries(fullLessons)) {
    assert.deepEqual(getShape(lesson.en), getShape(lesson.fr), slug);
    for (const lang of languages) {
      assert.deepEqual(lesson[lang].map((part) => part.id), partIds.slice(0, 3));
      // The database keeps the position of a lesson up to 50.
      assert.ok(toSteps(lesson[lang]).length <= 50);
      for (const screen of lesson[lang].flatMap((part) => part.screens)) {
        for (const card of getCards(screen)) assert.ok(card.text || card.steps, card.title);
        if (screen.kind === "traps") {
          // "Find the 4 traps": the title must tell the truth.
          const count = screen.pieces.filter((piece) => piece.isTrap).length;
          assert.ok(screen.title.includes(String(count)), screen.title);
          assert.ok(count < screen.pieces.length);
        }
        if (screen.kind === "series") {
          // Always answering the same thing must not work.
          assert.equal(new Set(screen.items.map((item) => item.answer)).size, 2, screen.title);
        }
        if (screen.kind === "choice") {
          assert.equal(screen.choices.filter((choice) => choice.isSafe).length, 1, screen.title);
        }
      }
    }
  }
});

/** Every text file written for this project. */
function listFiles(folder: string): string[] {
  const ignored = [
    ...["node_modules", ".next", ".git", "package-lock.json"],
    // Written by Next.js.
    ...["next-env.d.ts", "AGENTS.md"],
  ];
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    if (ignored.includes(entry.name)) return [];
    const path = join(folder, entry.name);
    if (entry.isDirectory()) return listFiles(path);
    return /\.(tsx?|css|md|sql|js|ya?ml|json)$/.test(entry.name) ? [path] : [];
  });
}

test("writing rules: no em dash, no word that puts the readers in a box", () => {
  // Written in two parts, so this file does not break its own rule.
  const forbidden = new RegExp(["\u2014", "sen" + "ior", "personnes " + "âgées"].join("|"), "i");
  const root = join(import.meta.dirname, "..");
  const found = listFiles(root).filter((path) => forbidden.test(readFileSync(path, "utf8")));
  assert.deepEqual(found, []);
});
