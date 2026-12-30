import assert from "node:assert/strict";
import { test } from "node:test";
import { contextOptions, doubtOptions, NONE_OPTION_ID } from "../content/doubt.ts";
import { emergencySteps, getStepsFor, losses } from "../content/emergency.ts";
import { getDoubtLevel, toggleOption } from "../lib/doubt.ts";

test("doubt: one serious sign is enough to say stop, whatever the context", () => {
  for (const option of doubtOptions.filter((option) => option.isSerious)) {
    for (const context of contextOptions) {
      assert.equal(getDoubtLevel(["link", option.id], context.id), "stop");
    }
  }
});

test("doubt: a link, a hurry or a surprise asks for caution", () => {
  assert.equal(getDoubtLevel(["link"], "expected"), "caution");
  assert.equal(getDoubtLevel(["hurry"], "expected"), "caution");
  assert.equal(getDoubtLevel([NONE_OPTION_ID], "unexpected"), "caution");
  assert.equal(getDoubtLevel([NONE_OPTION_ID], "unsure"), "caution");
});

test("doubt: 'no sign' needs an expected message and nothing suspicious", () => {
  assert.equal(getDoubtLevel([NONE_OPTION_ID], "expected"), "no-sign");
});

test("doubt: 'none' and the other options exclude each other", () => {
  assert.deepEqual(toggleOption(["code", "link"], "none"), ["none"]);
  assert.deepEqual(toggleOption(["none"], "link"), ["link"]);
  assert.deepEqual(toggleOption(["link"], "link"), []);
});

test("emergency: the steps adapt and stay in order", () => {
  const ids = (selected: Parameters<typeof getStepsFor>[0]) =>
    getStepsFor(selected).map((step) => step.id);
  assert.deepEqual(ids([]), ["stop", "proof", "help", "complaint"]);
  assert.deepEqual(ids(["transfer"]), ["stop", "transfer", "proof", "help", "complaint"]);
  assert.ok(ids(["remote"]).includes("unplug"));
  assert.equal(emergencySteps[0].id, "stop");
});

test("emergency: every box adds at least one step", () => {
  for (const loss of losses) {
    const own = emergencySteps.filter((step) => step.for.includes(loss.id));
    assert.ok(own.length > 0, loss.id);
  }
});
