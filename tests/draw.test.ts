import assert from "node:assert/strict";
import { test } from "node:test";
import { addSeen, draw } from "../lib/draw.ts";

const letters = ["a", "b", "c", "d", "e", "f"];
const take = (seen: string[]) => draw(letters, 3, seen, (letter) => letter);

test("draw: two tries in a row never share a question, and everything is shown", () => {
  for (let round = 0; round < 50; round++) {
    const first = take([]);
    const second = take(addSeen([], first));
    assert.equal(new Set([...first, ...second]).size, letters.length);
  }
});

test("draw: once everything was shown, the oldest ones come back first", () => {
  const seen = addSeen(addSeen([], ["a", "b", "c"]), ["d", "e", "f"]);
  assert.deepEqual(take(seen).sort(), ["a", "b", "c"]);
  assert.deepEqual(addSeen(seen, ["a"]), ["b", "c", "d", "e", "f", "a"]);
});
