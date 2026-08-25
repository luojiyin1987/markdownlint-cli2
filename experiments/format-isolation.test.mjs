// @ts-check

import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { execa } from "execa";

const cli = path.join(import.meta.dirname, "..", "markdownlint-cli2-bin.mjs");
const input = "#  Heading\n\nText";
const formatted = "# Heading\n\nText\n";

const invokeFormat = (cwd, glob) => execa(
  "node",
  [ cli, "--format", glob ],
  {
    cwd,
    input,
    reject: false
  }
);

test("baseline: --format succeeds when an extra glob has no matches", async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "markdownlint-cli2-format-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));

  const result = await invokeFormat(root, "nothing-matches/*.md");

  assert.equal(result.exitCode, 0);
  assert.equal(result.stdout, formatted.trimEnd());
  assert.equal(result.stderr, "");
});

test("observation: --format still loads configuration discovered by an ignored glob", async (t) => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), "markdownlint-cli2-format-"));
  const unrelated = path.join(root, "unrelated");
  t.after(() => fs.rm(root, { recursive: true, force: true }));

  await fs.mkdir(unrelated);
  await fs.writeFile(path.join(unrelated, "file.md"), "# Heading\n", "utf8");
  await fs.writeFile(path.join(unrelated, ".markdownlint.json"), "{ invalid", "utf8");

  const result = await invokeFormat(root, "unrelated/*.md");

  assert.equal(result.exitCode, 2);
  assert.match(result.stderr, /Unable to use configuration file|Unable to parse JSONC content/u);
});
