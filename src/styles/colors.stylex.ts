import * as stylex from "@stylexjs/stylex";

/**
 * Semantic color tokens used by the home page. Every themeable value is one
 * `light-dark()` pair, so both themes live in the value and the switch is a
 * `color-scheme` flip.
 */
export const colors = stylex.defineVars({
  whiteFill: "oklch(1 0 0)",

  // Surfaces
  page: "light-dark(oklch(0.976 0.002 247.8), oklch(0.164 0 0))",
  container: "light-dark(oklch(1 0 0), oklch(0.209 0 0))",
  containerRecessed: "light-dark(oklch(0.985 0.002 247.8), oklch(0.15 0 0))",
  modal: "light-dark(oklch(1 0 0), oklch(0.164 0.002 286.2))",

  // Component fills
  component: "light-dark(oklch(0.319 0.022 259.4 / 0.059), oklch(1 0 0 / 0.071))",
  componentHover: "light-dark(oklch(0.319 0.022 259.4 / 0.09), oklch(1 0 0 / 0.106))",
  componentActive: "light-dark(oklch(0.319 0.022 259.4 / 0.122), oklch(1 0 0 / 0.133))",
  transparent: "#00000000",
  transparentHover: "light-dark(oklch(0 0 0 / 0.059), oklch(1 0 0 / 0.106))",
  transparentActive: "light-dark(oklch(0 0 0 / 0.09), oklch(1 0 0 / 0.133))",

  // Foregrounds
  primaryForeground: "light-dark(oklch(0.319 0.022 259.4), oklch(0.976 0.002 247.8))",
  secondaryForeground: "light-dark(oklch(0.512 0.016 258.4), oklch(0.808 0.003 264.5))",
  tertiaryForeground: "light-dark(oklch(0.521 0.015 262.3), oklch(0.631 0.003 286.3))",

  // Borders
  borderDefault: "light-dark(oklch(0.319 0.022 259.4 / 0.12), oklch(0.976 0.002 247.8 / 0.08))",
  borderSubtle: "light-dark(oklch(0.319 0.022 259.4 / 0.07), oklch(0.976 0.002 247.8 / 0.04))",
  borderStrong: "light-dark(oklch(0.319 0.022 259.4 / 0.22), oklch(0.976 0.002 247.8 / 0.16))",

  // Brand (blue)
  brandSubtle: "light-dark(oklch(0.65 0.167 250.9 / 0.102), oklch(0.677 0.145 249.4 / 0.122))",
  brandSubtleHover: "light-dark(oklch(0.65 0.167 250.9 / 0.165), oklch(0.677 0.145 249.4 / 0.18))",
  brandSubtleActive: "light-dark(oklch(0.65 0.167 250.9 / 0.239), oklch(0.677 0.145 249.4 / 0.239))",
  brandForeground: "light-dark(oklch(0.536 0.128 241.6), oklch(0.735 0.144 248.7))",
  brandBorderFocus: "light-dark(oklch(0.65 0.167 250.9), oklch(0.677 0.145 249.4))",
});
