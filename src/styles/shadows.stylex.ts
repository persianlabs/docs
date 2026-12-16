import * as stylex from "@stylexjs/stylex";

/**
 * Shadow elevation tiers. Keep the `light-dark()` pair per layer: wrapping a
 * whole shadow list in `light-dark()` is invalid CSS.
 */
export const shadows = stylex.defineVars({
  large:
    "0 0 0 0.5px light-dark(#0000000f, #ffffff2c), 0 2px 3px -2px light-dark(#0000000f, #0000000f), 0 3px 12px -4px light-dark(#00000006, #00000026), 0 4px 16px -8px light-dark(#0000000d, #0000004d)",
  extraLarge:
    "0 0 0 0.5px light-dark(#00000000, #ffffff12) inset, 0 0 0 0.5px light-dark(#0000000f, #ffffff12), 0 8px 40px 0 light-dark(#0000000d, #0000000d), 0 12px 32px -16px light-dark(#00000026, #00000026)",
});
