"use client";

import type { ComponentPropsWithRef, ReactNode } from "react";
import type { StyleXStyles } from "@stylexjs/stylex";
import * as stylex from "@stylexjs/stylex";
import {
  ScrollArea as UIScrollArea,
  ScrollAreaContent as UIScrollAreaContent,
  ScrollAreaScrollbar as UIScrollAreaScrollbar,
  ScrollAreaThumb as UIScrollAreaThumb,
  ScrollAreaViewport as UIScrollAreaViewport,
} from "@ui-sdk/react/scroll-area";
import { colors } from "../styles/colors.stylex";
import { radii } from "../styles/radii.stylex";
import { spacing } from "../styles/spacing.stylex";

const SCROLLBAR_SIZE = 12;
const reduceMotion = "@media (prefers-reduced-motion: reduce)";

const styles = stylex.create({
  root: {
    position: "relative",
    minWidth: 0,
    maxWidth: "100%",
    overflow: "hidden",
  },
  viewport: {
    width: "100%",
    height: "100%",
    overscrollBehavior: "contain",
    scrollBehavior: {
      default: "smooth",
      [reduceMotion]: "auto",
    },
  },
  scrollbar: {
    width: SCROLLBAR_SIZE,
    backgroundColor: colors.transparent,
    visibility: "visible",
    transitionProperty: "opacity",
    transitionDuration: "150ms",
    transitionTimingFunction: "ease-out",
  },
  scrollbarVisible: {
    opacity: 1,
  },
  scrollbarHidden: {
    opacity: 0,
  },
  thumb: {
    width: spacing[1.5],
    marginInlineStart: "auto",
    marginInlineEnd: 0,
    borderRadius: radii.xl5,
    backgroundColor: {
      default: colors.borderStrong,
      ":hover": colors.borderDefault,
    },
    transitionProperty: "background-color",
    transitionDuration: "160ms",
    transitionTimingFunction: "ease-out",
  },
  thumbDragging: {
    backgroundColor: colors.borderDefault,
  },
});

type PartProps<T> = Omit<T, "style" | "className"> & {
  style?: StyleXStyles;
  className?: string;
};

export type ScrollAreaProps = PartProps<ComponentPropsWithRef<typeof UIScrollArea>>;
export type ScrollAreaViewportProps = PartProps<ComponentPropsWithRef<typeof UIScrollAreaViewport>>;
export type ScrollAreaContentProps = PartProps<ComponentPropsWithRef<typeof UIScrollAreaContent>>;
export type ScrollAreaScrollbarProps = PartProps<ComponentPropsWithRef<typeof UIScrollAreaScrollbar>> & {
  children?: ReactNode;
};
export type ScrollAreaThumbProps = PartProps<ComponentPropsWithRef<typeof UIScrollAreaThumb>>;

/** Vertical-capable root of ui-sdk's ScrollArea with a token-sized gutter. */
export function ScrollArea({ style, className, ...props }: ScrollAreaProps) {
  return (
    <UIScrollArea
      {...props}
      className={[className, stylex.props(styles.root, style).className]
        .filter(Boolean)
        .join(" ")}
    />
  );
}

export function ScrollAreaViewport({ style, className, ...props }: ScrollAreaViewportProps) {
  return (
    <UIScrollAreaViewport
      {...props}
      className={[className, stylex.props(styles.viewport, style).className]
        .filter(Boolean)
        .join(" ")}
    />
  );
}

export function ScrollAreaContent({ style, className, ...props }: ScrollAreaContentProps) {
  return (
    <UIScrollAreaContent
      {...props}
      className={[className, stylex.props(style).className].filter(Boolean).join(" ")}
    />
  );
}

export function ScrollAreaScrollbar({ style, children, ...props }: ScrollAreaScrollbarProps) {
  return (
    <UIScrollAreaScrollbar
      {...props}
      className={(state) =>
        stylex.props(
          styles.scrollbar,
          state.visible ? styles.scrollbarVisible : styles.scrollbarHidden,
          style,
        ).className
      }
    >
      {children}
    </UIScrollAreaScrollbar>
  );
}

export function ScrollAreaThumb({ style, ...props }: ScrollAreaThumbProps) {
  return (
    <UIScrollAreaThumb
      {...props}
      className={(state) =>
        stylex.props(
          styles.thumb,
          state.dragging && styles.thumbDragging,
          style,
        ).className
      }
    />
  );
}
