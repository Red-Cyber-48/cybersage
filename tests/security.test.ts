import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { isSecretKey } from "../lib/public-key.ts";

test("the secret key is recognised, old and new", () => {
  const token = (role: string) =>
    `header.${Buffer.from(JSON.stringify({ role })).toString("base64url")}.signature`;
  assert.ok(isSecretKey("sb_secret_example"));
  assert.ok(isSecretKey(token("service_role")));
  assert.ok(!isSecretKey("sb_publishable_example"));
  assert.ok(!isSecretKey(token("anon")));
  assert.ok(!isSecretKey(""));
});

test("only the server code reads the secrets", () => {
  const root = new URL("..", import.meta.url);
  const files = ["app", "components", "content", "lib"].flatMap((folder) =>
    readdirSync(new URL(`${folder}/`, root), { recursive: true, encoding: "utf8" })
      .filter((file) => /\.tsx?$/.test(file))
      .map((file) => `${folder}/${file}`),
  );
  const secrets = /SUPABASE_SECRET_KEY|VAPID_PRIVATE_KEY|CRON_SECRET|supabase-admin/;
  const readers = files.filter((file) => secrets.test(readFileSync(new URL(file, root), "utf8")));
  assert.ok(readers.length > 0);
  for (const file of readers) assert.match(file, /^(app\/api|lib\/server)\//);
});
