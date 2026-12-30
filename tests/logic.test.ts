import assert from "node:assert/strict";
import { test } from "node:test";
import { doubtOptions } from "../content/doubt.ts";
import { quizSituations } from "../content/quiz.ts";
import { scams } from "../content/scams.ts";
import type { Message } from "../content/types.ts";
import { getDoubtResult, toggleOption } from "../lib/doubt.ts";
import { parseMarkedText, toPlainText } from "../lib/marked-text.ts";
import { shuffle } from "../lib/shuffle.ts";
import { splitIntoChunks } from "../lib/speech.ts";

function getTexts(message: Message): string[] {
  if (message.kind === "sms") return message.lines;
  if (message.kind === "call") return message.turns.map((turn) => turn.text);
  if (message.kind === "screen") return [message.title, ...message.lines];
  return [message.senderAddress, message.subject, ...message.lines, message.button ?? ""];
}

test("doubt: one serious sign is enough to say stop", () => {
  for (const option of doubtOptions.filter((option) => option.isSerious)) {
    assert.equal(getDoubtResult([option.id]), "stop");
    assert.equal(getDoubtResult(["link", "hurry", option.id]), "stop");
  }
});

test("doubt: a link or a hurry asks for caution", () => {
  assert.equal(getDoubtResult(["link"]), "caution");
  assert.equal(getDoubtResult(["hurry"]), "caution");
  assert.equal(getDoubtResult(["link", "hurry"]), "caution");
});

test("doubt: nothing checked gives no result, 'none' gives its own result", () => {
  assert.equal(getDoubtResult([]), null);
  assert.equal(getDoubtResult(["none"]), "no-sign");
});

test("doubt: 'none' and the other options exclude each other", () => {
  assert.deepEqual(toggleOption(["code", "link"], "none"), ["none"]);
  assert.deepEqual(toggleOption(["none"], "link"), ["link"]);
  assert.deepEqual(toggleOption(["link"], "link"), []);
});

test("marked text: clues are found and removed", () => {
  const text = "Payez [[1:2 €]] ici : [[2:mon-colis…]]";
  assert.deepEqual(parseMarkedText(text), [
    { text: "Payez " },
    { text: "2 €", clue: 1 },
    { text: " ici : " },
    { text: "mon-colis…", clue: 2 },
  ]);
  assert.equal(toPlainText(text), "Payez 2 € ici : mon-colis…");
});

test("quiz: ten situations, and every clue is marked in its message", () => {
  assert.equal(quizSituations.length, 10);
  for (const situation of quizSituations) {
    const marked = getTexts(situation.message)
      .flatMap(parseMarkedText)
      .flatMap((part) => part.clue ?? []);
    const expected = situation.clues.map((_, index) => index + 1);
    assert.deepEqual([...marked].sort(), expected, `situation ${situation.id}`);
  }
});

test("quiz: every scam leads to an existing page", () => {
  for (const situation of quizSituations.filter((situation) => situation.isScam)) {
    assert.ok(scams.some((scam) => scam.slug === situation.scamSlug), `situation ${situation.id}`);
  }
});

test("examples: phone numbers are reserved for fiction, addresses are cut", () => {
  const messages = [...scams.map((scam) => scam.example), ...quizSituations.map((s) => s.message)];
  const text = JSON.stringify(messages).replace(/\u00a0/g, " ");
  const numbers = text.match(/0\d(?: \d\d){4}/g) ?? [];

  assert.ok(numbers.length > 0);
  for (const number of numbers) {
    assert.match(number, /^(06 39 98|01 99 00) \d\d \d\d$/);
  }
  assert.doesNotMatch(text, /https?:|www\./);
});

test("shuffle keeps every item and does not change the original", () => {
  const items = [1, 2, 3, 4, 5];
  assert.deepEqual(shuffle(items).sort(), items);
  assert.deepEqual(items, [1, 2, 3, 4, 5]);
});

test("speech: long texts are cut without losing words", () => {
  const text = "Une phrase assez courte. ".repeat(30).trim();
  const chunks = splitIntoChunks(text);
  assert.ok(chunks.every((chunk) => chunk.length <= 200));
  assert.equal(chunks.join(" "), text);
});
