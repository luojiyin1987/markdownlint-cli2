// @ts-check

const valueOptions = new Set([
  "--config",
  "--configPointer"
]);

const flagOptions = new Set([
  "--fix",
  "--format",
  "--help",
  "--no-globs"
]);

/**
 * Validate command-line options without changing markdownlint-cli2 behavior.
 * This is an experiment, not production CLI parsing.
 * @param {string[]} argv Command-line arguments.
 * @returns {void}
 */
export const validateArgv = (argv) => {
  let expectValue = false;
  let sawDashDash = false;

  for (const arg of argv) {
    if (sawDashDash) {
      continue;
    }
    if (expectValue) {
      expectValue = false;
      continue;
    }
    if (arg === "--") {
      sawDashDash = true;
      continue;
    }
    if (valueOptions.has(arg)) {
      expectValue = true;
      continue;
    }
    if (flagOptions.has(arg)) {
      continue;
    }
    if (arg.startsWith("--")) {
      throw new Error(`Unknown option: ${arg}`);
    }
  }
};
