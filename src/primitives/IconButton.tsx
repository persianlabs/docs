import type { ComponentPropsWithRef, ReactNode } from "react";
import type { StyleXStyles } from "@stylexjs/stylex";
import * as stylex from "@stylexjs/stylex";
import { colors } from "../styles/colors.stylex";
import { radii } from "../styles/radii.stylex";

export const ICON_BUTTON_SIZE = 36;

export const iconButtonStyles = stylex.create({
  base: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width: ICON_BUTTON_SIZE,
    height: ICON_BUTTON_SIZE,
    padding: 0,
    borderRadius: radii.xl5,
    cursor: "pointer",
    touchAction: "manipulation",
    userSelect: "none",
    color: {
      default: colors.secondaryForeground,
      ":hover": colors.primaryForeground,
    },
    backgroundColor: {
      default: colors.transparent,
      ":hover": colors.transparentHover,
      ":active": colors.transparentActive,
    },
    transitionProperty: "background-color, color",
    transitionDuration: "150ms",
    transitionTimingFunction: "ease",
  },
});

export type IconButtonProps = Omit<
  ComponentPropsWithRef<"button">,
  "style" | "className"
> & {
  style?: StyleXStyles;
  children: ReactNode;
};

/** Pill-shaped icon-only control; the caller supplies its accessible name. */
export function IconButton({ style, children, type = "button", ...props }: IconButtonProps) {
  return (
    <button type={type} {...props} {...stylex.props(iconButtonStyles.base, style)}>
      {children}
    </button>
  );
}
