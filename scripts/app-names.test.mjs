// Run with: node --test scripts/app-names.test.mjs
// app.js is one long function. A `var place` once replaced its `function place`, and every tooltip lost its position.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

test("no variable of app.js has the name of one of its functions", () => {
  const js = readFileSync(new URL("../assets/js/app.js", import.meta.url), "utf8");
  const names = (pattern) => [...js.matchAll(pattern)].map((m) => m[1]);
  const functions = names(/^  function (\w+)/gm);
  assert.ok(functions.length > 20);
  assert.deepEqual(names(/^  var (\w+)/gm).filter((name) => functions.includes(name)), []);
});
