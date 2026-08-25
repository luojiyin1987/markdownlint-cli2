// @ts-check

import assert from "node:assert/strict";
import test from "node:test";
import { validateArgv } from "./strict-cli.mjs";

test("accepts known options and globs", () => {
  assert.doesNotThrow(() => validateArgv([
    "--fix",
    "--config",
    "config.json",
    "**/*.md"
  ]));
});

test("rejects an unknown long option before --", () => {
  assert.throws(
    () => validateArgv([ "**/*.md", "--fxi" ]),
    /Unknown option: --fxi/u
  );
});

test("allows long-looking glob arguments after --", () => {
  assert.doesNotThrow(() => validateArgv([
    "--",
    "--literal-name.md"
  ]));
});

test("treats the value after a value option as data", () => {
  assert.doesNotThrow(() => validateArgv([
    "--config",
    "--config-file-named-like-an-option",
    "**/*.md"
  ]));
});
