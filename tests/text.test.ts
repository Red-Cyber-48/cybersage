import assert from "node:assert/strict";
import { test } from "node:test";
import { switchLang, toLang } from "../lib/i18n.ts";
import { parseMarkedText, toPlainText } from "../lib/marked-text.ts";
import { cleanPhone, formatPhone, toWhatsAppUrl } from "../lib/phone.ts";
import { fillBank, NO_SERVICES, personalise, sortLessons } from "../lib/services.ts";
import { shuffle } from "../lib/shuffle.ts";
import { splitIntoChunks } from "../lib/speech.ts";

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

test("language: unknown values fall back to French, addresses switch language", () => {
  assert.equal(toLang("en"), "en");
  assert.equal(toLang("de"), "fr");
  assert.equal(switchLang("/fr/cours/faux-sms", "en"), "/en/cours/faux-sms");
  assert.equal(switchLang("/en", "fr"), "/fr");
});

test("phone: typed numbers are cleaned, displayed in pairs and ready for WhatsApp", () => {
  assert.equal(cleanPhone("01 99 00 12 34"), "0199001234");
  assert.equal(cleanPhone("0033 1.99-00 12 34"), "+33199001234");
  assert.equal(cleanPhone("my number"), undefined);
  assert.equal(formatPhone("0199001234"), "01 99 00 12 34");
  assert.equal(toWhatsAppUrl("0199001234"), "https://wa.me/33199001234");
  assert.equal(toWhatsAppUrl("+447000000000"), "https://wa.me/447000000000");
});

test("services: the lessons of the person come first and none disappears", () => {
  const slugs = ["faux-conseiller-bancaire", "faux-mail", "arnaque-sentimentale"];
  assert.deepEqual(sortLessons(slugs, []), slugs);
  assert.deepEqual(sortLessons(slugs, ["dating"]), [
    "arnaque-sentimentale",
    "faux-conseiller-bancaire",
    "faux-mail",
  ]);
  assert.equal(NO_SERVICES.bank, "");
});

test("services: the bank's name replaces the default words, even with quotes in it", () => {
  assert.equal(fillBank("Ici {bank|votre banque}.", ""), "Ici votre banque.");
  const message = { kind: "sms", sender: "{bank|Banque}", lines: ["Bonjour"] } as const;
  const result = personalise({ ...message, lines: [...message.lines] }, 'La "Bonne" Banque\\');
  assert.equal(result.sender, 'La "Bonne" Banque\\');
});
