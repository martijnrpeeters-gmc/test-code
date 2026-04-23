/* eslint-disable no-console */
const colors = {
  dim: (s: string) => `\x1b[2m${s}\x1b[0m`,
  green: (s: string) => `\x1b[32m${s}\x1b[0m`,
  yellow: (s: string) => `\x1b[33m${s}\x1b[0m`,
  red: (s: string) => `\x1b[31m${s}\x1b[0m`,
  cyan: (s: string) => `\x1b[36m${s}\x1b[0m`,
};

export const log = {
  info: (msg: string) => console.log(colors.cyan("·"), msg),
  ok: (msg: string) => console.log(colors.green("✓"), msg),
  warn: (msg: string) => console.log(colors.yellow("!"), msg),
  err: (msg: string) => console.log(colors.red("✗"), msg),
  dim: (msg: string) => console.log(colors.dim(msg)),
};
