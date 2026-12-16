import * as stylex from "@stylexjs/stylex";

/** Shared utility styles used by the home page. */
export const utilities = stylex.create({
  /** Visually hidden, still read by screen readers. */
  srOnly: {
    position: "absolute",
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clipPath: "inset(50%)",
    whiteSpace: "nowrap",
    borderWidth: 0,
  },
});
