"use client";

import { useCallback, useRef } from "react";
import type { KeyboardEventHandler, Ref } from "react";
import type { StyleXStyles } from "@stylexjs/stylex";
import * as stylex from "@stylexjs/stylex";
import { colors } from "@uix/design-system/styles/colors.stylex";
import { fontWeights } from "@uix/design-system/styles/fonts.stylex";
import { radii } from "@uix/design-system/styles/radii.stylex";
import { spacing } from "@uix/design-system/styles/spacing.stylex";
import { typeLeadings, typeSizes } from "@uix/design-system/styles/typography.stylex";
import { CloseIcon } from "@/icons/close";
import { SearchIcon } from "@/icons/search";

const FIELD_MIN_HEIGHT = { default: 52, "@media (min-width: 768px)": 56 };
const ICON_SIZE = 20;
const reduceMotion = "@media (prefers-reduced-motion: reduce)";

const styles = stylex.create({
  group: {
    display: "flex",
    alignItems: "center",
    gap: spacing[2],
    width: "100%",
    minHeight: FIELD_MIN_HEIGHT,
    paddingInline: {
      default: spacing[3.5],
      "@media (min-width: 768px)": spacing[3],
    },
    borderRadius: radii.xl5,
    backgroundColor: colors.containerRecessed,
    boxShadow: {
      default: `inset 0 0 0 1px ${colors.borderDefault}`,
      ":hover:not(:focus-within)": `inset 0 0 0 0.125rem ${colors.borderStrong}`,
      ":focus-within": `inset 0 0 0 0.125rem ${colors.brandBorderFocus}`,
    },
    transitionProperty: "box-shadow, background-color",
    transitionDuration: {
      default: "160ms",
      [reduceMotion]: "0ms",
    },
    transitionTimingFunction: "ease-out",
  },
  icon: {
    display: "inline-flex",
    alignItems: "center",
    flexShrink: 0,
    color: colors.tertiaryForeground,
  },
  input: {
    flexGrow: 1,
    flexShrink: 1,
    minWidth: 0,
    width: "100%",
    borderWidth: 0,
    backgroundColor: "transparent",
    color: colors.primaryForeground,
    fontSize: {
      default: typeSizes.bodyLg,
      "@media (min-width: 768px)": typeSizes.bodyBase,
    },
    lineHeight: typeLeadings.bodyBase,
    fontWeight: fontWeights.normal,
    outlineStyle: "none",
    "::-webkit-search-cancel-button": { display: "none" },
    "::-webkit-search-decoration": { display: "none" },
  },
  action: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    width: spacing[10],
    height: spacing[10],
    padding: spacing[2],
    marginInlineEnd: {
      default: `calc(-1 * ${spacing[2]})`,
      "@media (min-width: 768px)": `calc(-1 * ${spacing[1]})`,
    },
    borderRadius: radii.xl5,
    cursor: "pointer",
    userSelect: "none",
    color: colors.tertiaryForeground,
    backgroundColor: {
      default: colors.transparent,
      ":hover": colors.transparentHover,
    },
    transitionProperty: "background-color, color",
    transitionDuration: {
      default: "160ms",
      [reduceMotion]: "0ms",
    },
    transitionTimingFunction: "ease-out",
  },
  actionIcons: {
    position: "relative",
    display: "inline-grid",
    placeItems: "center",
    width: spacing[6],
    height: spacing[6],
  },
  actionLayer: {
    gridArea: "1 / 1",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    transitionProperty: "opacity, transform, filter",
    transitionDuration: {
      default: "160ms",
      [reduceMotion]: "0ms",
    },
    transitionTimingFunction: "ease-out",
  },
  actionShortcut: {
    fontSize: typeSizes.bodyBase,
    lineHeight: typeLeadings.bodyBase,
    fontWeight: fontWeights.medium,
  },
});

type SearchFieldProps = {
  value: string;
  onValueChange: (value: string) => void;
  /** Accessible name of the field. */
  label: string;
  placeholder: string;
  inputRef?: Ref<HTMLInputElement>;
  /** The listbox the field controls, when it opens results. */
  controls?: string;
  expanded?: boolean;
  activeOption?: string;
  autocomplete?: "list" | "none";
  onKeyDown?: KeyboardEventHandler<HTMLInputElement>;
  /** Keyboard hint shown while the field is empty. */
  shortcut?: string;
  autoFocus?: boolean;
  style?: StyleXStyles;
  inputStyle?: StyleXStyles;
};

/**
 * The hero's one search field: a native search input in a token-styled pill.
 * The trailing control is one fixed-size button whose "/" hint and clear icon
 * swap with a CSS transition.
 */
export function SearchField({
  value,
  onValueChange,
  label,
  placeholder,
  inputRef,
  controls,
  expanded,
  activeOption,
  onKeyDown,
  autocomplete = "list",
  shortcut = "/",
  autoFocus,
  style,
  inputStyle,
}: SearchFieldProps) {
  const localRef = useRef<HTMLInputElement>(null);
  const filled = value.length > 0;
  const assignRef = useCallback(
    (node: HTMLInputElement | null) => {
      localRef.current = node;
      if (typeof inputRef === "function") {
        inputRef(node);
      } else if (inputRef) {
        (inputRef as { current: HTMLInputElement | null }).current = node;
      }
    },
    [inputRef],
  );

  return (
    <div {...stylex.props(styles.group, style)}>
      <span aria-hidden="true" {...stylex.props(styles.icon)}>
        <SearchIcon size={ICON_SIZE} />
      </span>
      <input
        ref={assignRef}
        type="search"
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
        placeholder={placeholder}
        aria-label={label}
        aria-controls={controls}
        aria-expanded={expanded}
        aria-haspopup={controls ? "listbox" : undefined}
        aria-activedescendant={activeOption}
        aria-autocomplete={autocomplete}
        role="combobox"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        autoFocus={autoFocus}
        onKeyDown={onKeyDown}
        {...stylex.props(styles.input, inputStyle)}
      />
      <button
        type="button"
        data-search-action=""
        data-filled={filled ? "true" : "false"}
        aria-label={filled ? "پاک کردن جستجو" : "تایپ برای جستجو"}
        onClick={() => {
          if (filled) onValueChange("");
          localRef.current?.focus();
        }}
        {...stylex.props(styles.action)}
      >
        <span data-search-icons="" aria-hidden="true" {...stylex.props(styles.actionIcons)}>
          <span data-search-icon="shortcut" {...stylex.props(styles.actionLayer, styles.actionShortcut)}>
            {shortcut}
          </span>
          <span data-search-icon="clear" {...stylex.props(styles.actionLayer)}>
            <CloseIcon size={16} />
          </span>
        </span>
      </button>
    </div>
  );
}
