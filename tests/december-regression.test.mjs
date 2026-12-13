import test from "node:test";
import assert from "node:assert/strict";
import { createReviewSet } from "../packages/review/index.mjs";
import { readFile } from "node:fs/promises";
test("duplicate decision IDs fail before any state is fingerprinted", async () => {
  const path = new URL("../examples/support-triage.json", import.meta.url);
  const pack = JSON.parse(await readFile(path, "utf8"));
  const row = {
    record: { id: "fixture" },
    get state() {
      assert.fail("duplicate reached fingerprinting");
    },
  };
  assert.throws(
    () => createReviewSet({ name: "fixture", pack, rows: [row, row] }),
    /Duplicate decision record/,
  );
});
