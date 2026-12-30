import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { test } from "node:test";
import { scamSlugs } from "../content/scams.ts";
import { searchTexts } from "../content/search.ts";
import { languages } from "../lib/i18n.ts";
import { publicPages } from "../lib/public-pages.ts";

test("search: each scam has a short title, a short description and questions", () => {
  assert.deepEqual(Object.keys(searchTexts).sort(), scamSlugs.toSorted());
  for (const [slug, texts] of Object.entries(searchTexts)) {
    assert.equal(texts.fr.questions.length, texts.en.questions.length, slug);
    for (const lang of languages) {
      const { title, description, questions } = texts[lang];
      // Longer texts are cut in the search results.
      assert.ok(title.length <= 60, `${title} (${title.length})`);
      assert.ok(description.length <= 165, `${description} (${description.length})`);
      assert.ok(questions.length >= 3, slug);
      for (const { question, answer } of questions) {
        assert.match(question, /\?$/);
        assert.match(answer, /\.$/, question);
      }
    }
  }
});

test("search: titles and descriptions are all different", () => {
  for (const lang of languages) {
    const texts = Object.values(searchTexts).map((text) => text[lang]);
    assert.equal(new Set(texts.map((text) => text.title)).size, texts.length);
    assert.equal(new Set(texts.map((text) => text.description)).size, texts.length);
  }
});

test("search: every page of the sitemap exists", () => {
  assert.equal(new Set(publicPages).size, publicPages.length);
  for (const href of publicPages) {
    const folder = href.replace(/^\/(arnaques|cours)\/.+/, "/$1/[slug]").replace(/\/$/, "");
    assert.ok(existsSync(new URL(`../app/[lang]${folder}/page.tsx`, import.meta.url)), href);
  }
});
