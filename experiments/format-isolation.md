# Experiment: isolate `--format` from non-stdin inputs

## Hypothesis

When `--format` is enabled, file globs and other input sources should not be allowed to influence the result. The README states that globs and other input sources are ignored in formatting mode, so only stdin plus the applicable base configuration should matter.

## Observation to test

The current implementation still passes command-line globs through file enumeration and directory configuration discovery before formatting stdin. A matched file can therefore cause configuration loading and other side effects even though its content is not part of the formatted output.

A useful reproducer is:

1. Create a directory with a Markdown file.
2. Put an invalid `.markdownlint.json` beside that file.
3. Invoke `markdownlint-cli2 --format <that-glob>` with valid stdin.
4. Observe whether formatting succeeds or whether the unrelated configuration causes exit code 2.

## Desired contract

In formatting mode:

- stdin is the only content source.
- command-line globs do not trigger file enumeration.
- configurations discovered only because of ignored globs do not affect execution.
- unrelated custom rules/plugins/invalid configs cannot break stdin formatting.

This experiment intentionally does not change `markdownlint-cli2.mjs`. It first records the current observable behavior.

## Evaluation

Run:

```bash
node --test experiments/format-isolation.test.mjs
```

The diagnostic test is expected to pass while asserting the current side effect. If the observation is confirmed, a later experiment can compare the smallest integration options:

- clear/skip globs before `createDirInfos` in formatting mode; or
- introduce a dedicated stdin-format execution path.

Prefer the first approach unless the second demonstrably reduces complexity.
