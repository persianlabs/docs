import * as stylex from "@stylexjs/stylex";

/**
 * Font families. Vazirmatn covers Persian/Arabic, Latin and digits from one
 * variable face, loaded once by vazirmatn.css. Keep the stack in step with
 * globals.css so no phantom fallback (Allo/IRANYekanX) sits between scripts.
 * The interface uses 400-600; mono is the system stack.
 */
export const fontFamilies = stylex.defineConsts({
  mono: "ui-monospace, SF Mono, Cascadia Mono, Segoe UI Mono, Menlo, Consolas, monospace",
});

/** Weights the interface uses. 300 and lighter never render well on light surfaces. */
export const fontWeights = stylex.defineConsts({
  normal: 400,
  medium: 500,
  semibold: 600,
});
