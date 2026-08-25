# Experiment: strict CLI option handling

## Hypothesis

A typo in a long option should fail fast instead of being interpreted as a glob.

Current `markdownlint-cli2` behavior accepts unrecognized arguments into the glob list. For example, a typo such as `--fxi` is not distinguished from an input pattern. This can make a command appear successful while not doing what the caller intended.

## Proposed contract

Before `--`:

- Known options are accepted.
- Values belonging to `--config` and `--configPointer` are treated as data, even when they begin with `--`.
- Any other argument beginning with `--` is rejected as an unknown option.

After `--`:

- Every argument is treated literally, preserving the existing escape hatch for file names or glob patterns that begin with `--`.

## Why prototype outside the main parser

This branch is for learning, not an upstream contribution. The first step intentionally leaves `markdownlint-cli2.mjs` unchanged and models the stricter contract in isolation. That lets us answer two questions before touching production parsing:

1. Does strict validation make the CLI behavior easier to explain and test?
2. Can it preserve all intentional existing argument forms without adding parser complexity?

## Evaluation

Run:

```bash
node --test experiments/strict-cli.test.mjs
```

If the contract still looks useful after testing, the next step is to compare integration approaches:

- a small validation pass before the existing parser; or
- extracting argument parsing into a dedicated function/module.

The experiment should be abandoned if integration requires duplicating parser state or materially increasing CLI complexity.
