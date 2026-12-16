import * as stylex from "@stylexjs/stylex";

/**
 * The spacing scale. Every padding, margin, gap and inset in the system is one
 * of these steps: `uix/token-spacing-only` fails any other literal, because an
 * off-scale value is a decision nobody made.
 *
 * The steps are a 2px grid up to 24 and a 4px grid above it, which is where
 * dense controls (badges, menu rows, avatars, field insets) actually land.
 * Steps are added when real UI needs one, never to make a diff lint-clean:
 * a new value here changes the system, so it lands deliberately.
 *
 * 0.5 (2) and 1 (4) are for the tightest optics: ring gaps and the space
 * between a glyph and its box.
 */
export const spacing = stylex.defineConsts({
  0.5: "2px",
  1: "4px",
  1.5: "6px",
  2: "8px",
  2.5: "10px",
  3: "12px",
  3.5: "14px",
  4: "16px",
  5: "20px",
  6: "24px",
  8: "32px",
  10: "40px",
  12: "48px",
  16: "64px",
});
