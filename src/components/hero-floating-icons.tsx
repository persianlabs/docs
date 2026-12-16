import type { ComponentType } from "react";
import * as stylex from "@stylexjs/stylex";
import { colors } from "@uix/design-system/styles/colors.stylex";
import { spacing } from "@uix/design-system/styles/spacing.stylex";
import { BRAND_MARKS } from "./brand-marks";

const ICONS_MAX_WIDTH = 1120;

const floatBob = stylex.keyframes({
  from: { transform: "translateY(0)" },
  "50%": { transform: "translateY(-7px)" },
  to: { transform: "translateY(0)" },
});

const swapA = stylex.keyframes({
  "0%, 45%": { opacity: 1, transform: "scale(1)", filter: "blur(0px)" },
  "50%, 95%": { opacity: 0, transform: "scale(0.25)", filter: "blur(2px)" },
  "100%": { opacity: 1, transform: "scale(1)", filter: "blur(0px)" },
});

const swapB = stylex.keyframes({
  "0%, 45%": { opacity: 0, transform: "scale(0.25)", filter: "blur(2px)" },
  "50%, 95%": { opacity: 1, transform: "scale(1)", filter: "blur(0px)" },
  "100%": { opacity: 0, transform: "scale(0.25)", filter: "blur(2px)" },
});

const reduceMotion = "@media (prefers-reduced-motion: reduce)";

const styles = stylex.create({
  icons: {
    position: "absolute",
    insetBlock: 0,
    insetInline: 0,
    zIndex: 0,
    width: "100%",
    maxWidth: ICONS_MAX_WIDTH,
    marginInline: "auto",
    overflow: "hidden",
    pointerEvents: "none",
  },
  floatSlot: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    color: colors.tertiaryForeground,
    opacity: 0.5,
  },
  mobileSlot: {
    position: "absolute",
    alignItems: "center",
    justifyContent: "center",
    color: colors.tertiaryForeground,
    opacity: 0.4,
  },
  bob: {
    display: "inline-flex",
    animationName: floatBob,
    animationDuration: "7s",
    animationIterationCount: "infinite",
    animationTimingFunction: "ease-in-out",
    [reduceMotion]: { animationName: "none" },
  },
  // oxlint-disable-next-line systomic/animation-duration -- ambient float loop, not interaction feedback
  bobSlow: { animationDuration: "9s" },
  // oxlint-disable-next-line systomic/animation-duration -- ambient float loop, not interaction feedback
  bobSlower: { animationDuration: "11s" },
  bobDelayA: { animationDelay: "-2.5s" },
  bobDelayB: { animationDelay: "-5s" },
  stack: {
    display: "inline-grid",
    placeItems: "center",
  },
  layer: {
    gridArea: "1 / 1",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    animationDuration: "4s",
    animationIterationCount: "infinite",
    animationTimingFunction: "ease-in-out",
    [reduceMotion]: { animationName: "none" },
  },
  layerA: {
    opacity: 1,
    animationName: swapA,
  },
  layerB: {
    opacity: 0,
    animationName: swapB,
  },
  layerDelayA: { animationDelay: "-1.5s" },
  layerDelayB: { animationDelay: "-3s" },
  // Outer-edge desktop marks: stay in the gutter beside the 760px column at
  // every width from 900px up.
  floatZarinpal: {
    display: { default: "none", "@media (min-width: 900px)": "inline-flex" },
    insetInlineStart: spacing[2],
    insetBlockStart: "10%",
    transform: "rotate(-12deg)",
  },
  floatPayping: {
    display: { default: "none", "@media (min-width: 900px)": "inline-flex" },
    insetInlineStart: spacing[3],
    insetBlockStart: "42%",
    transform: "rotate(8deg)",
  },
  floatBale: {
    display: { default: "none", "@media (min-width: 900px)": "inline-flex" },
    insetInlineStart: spacing[3],
    insetBlockEnd: "15%",
    transform: "rotate(7deg)",
  },
  floatZibal: {
    display: { default: "none", "@media (min-width: 900px)": "inline-flex" },
    insetInlineEnd: spacing[2],
    insetBlockStart: "10%",
    transform: "rotate(10deg)",
  },
  floatSep: {
    display: { default: "none", "@media (min-width: 900px)": "inline-flex" },
    insetInlineEnd: spacing[3],
    insetBlockStart: "40%",
    transform: "rotate(-7deg)",
  },
  floatNobitex: {
    display: { default: "none", "@media (min-width: 900px)": "inline-flex" },
    insetInlineEnd: spacing[2],
    insetBlockEnd: "14%",
    transform: "rotate(-6deg)",
  },
  // Inner marks only appear once the gutter is wide enough to hold them.
  floatNeshan: {
    display: { default: "none", "@media (min-width: 1000px)": "inline-flex" },
    insetInlineStart: spacing[16],
    insetBlockStart: "24%",
    transform: "rotate(-5deg)",
  },
  floatJabama: {
    display: { default: "none", "@media (min-width: 1000px)": "inline-flex" },
    insetInlineEnd: spacing[16],
    insetBlockStart: "66%",
    transform: "rotate(6deg)",
  },
  // Mobile marks sit in the corners, behind the column and below the type.
  mobileZarinpal: {
    display: { default: "inline-flex", "@media (min-width: 900px)": "none" },
    insetInlineStart: spacing[2],
    insetBlockStart: "12%",
    transform: "rotate(-12deg)",
  },
  mobileBale: {
    display: { default: "inline-flex", "@media (min-width: 900px)": "none" },
    insetInlineEnd: spacing[3],
    insetBlockStart: spacing[16],
    transform: "rotate(9deg)",
  },
  mobileNobitex: {
    display: { default: "inline-flex", "@media (min-width: 900px)": "none" },
    insetInlineEnd: spacing[3],
    insetBlockEnd: "20%",
    transform: "rotate(8deg)",
  },
  mobileJabama: {
    display: { default: "inline-flex", "@media (min-width: 900px)": "none" },
    insetInlineStart: spacing[4],
    insetBlockEnd: "14%",
    transform: "rotate(-8deg)",
  },
});

type FloatSlot = {
  id: string;
  icons: readonly [string, string];
  size: number;
  mobile: boolean;
  position: stylex.StyleXStyles;
  speed: "fast" | "slow" | "slower";
  delay: "none" | "a" | "b";
};

const FLOATING_SLOTS: readonly FloatSlot[] = [
  { id: "float-zarinpal", icons: ["zarinpal", "payping"], size: 46, mobile: false, position: styles.floatZarinpal, speed: "slow", delay: "none" },
  { id: "float-payping", icons: ["payping", "bale"], size: 34, mobile: false, position: styles.floatPayping, speed: "slower", delay: "a" },
  { id: "float-bale", icons: ["bale", "zibal"], size: 36, mobile: false, position: styles.floatBale, speed: "fast", delay: "b" },
  { id: "float-zibal", icons: ["zibal", "sep"], size: 36, mobile: false, position: styles.floatZibal, speed: "fast", delay: "a" },
  { id: "float-sep", icons: ["sep", "nobitex"], size: 56, mobile: false, position: styles.floatSep, speed: "slow", delay: "b" },
  { id: "float-nobitex", icons: ["nobitex", "neshan"], size: 38, mobile: false, position: styles.floatNobitex, speed: "slower", delay: "none" },
  { id: "float-neshan", icons: ["neshan", "jabama"], size: 30, mobile: false, position: styles.floatNeshan, speed: "slow", delay: "b" },
  { id: "float-jabama", icons: ["jabama", "payping"], size: 30, mobile: false, position: styles.floatJabama, speed: "slower", delay: "a" },
  { id: "mobile-zarinpal", icons: ["zarinpal", "payping"], size: 24, mobile: true, position: styles.mobileZarinpal, speed: "slow", delay: "none" },
  { id: "mobile-bale", icons: ["bale", "zibal"], size: 22, mobile: true, position: styles.mobileBale, speed: "fast", delay: "b" },
  { id: "mobile-nobitex", icons: ["nobitex", "neshan"], size: 26, mobile: true, position: styles.mobileNobitex, speed: "slower", delay: "a" },
  { id: "mobile-jabama", icons: ["jabama", "payping"], size: 24, mobile: true, position: styles.mobileJabama, speed: "slow", delay: "b" },
];

function BrandGlyph({ brandKey, size }: { brandKey: string; size: number }) {
  const mark = BRAND_MARKS[brandKey];
  if (!mark) return null;
  const Icon: ComponentType<{ size?: number }> = mark.Icon;
  return <Icon size={size} />;
}

export function HeroFloatingIcons() {
  return (
    <div aria-hidden="true" {...stylex.props(styles.icons)}>
      {FLOATING_SLOTS.map((slot) => (
        <span
          key={slot.id}
          {...stylex.props(slot.mobile ? styles.mobileSlot : styles.floatSlot, slot.position)}
        >
          <span
            {...stylex.props(
              styles.bob,
              slot.speed === "slow" && styles.bobSlow,
              slot.speed === "slower" && styles.bobSlower,
              slot.delay === "a" && styles.bobDelayA,
              slot.delay === "b" && styles.bobDelayB,
            )}
          >
            <span {...stylex.props(styles.stack)}>
              <span
                {...stylex.props(
                  styles.layer,
                  styles.layerA,
                  slot.delay === "a" && styles.layerDelayA,
                  slot.delay === "b" && styles.layerDelayB,
                )}
              >
                <BrandGlyph brandKey={slot.icons[0]} size={slot.size} />
              </span>
              <span
                {...stylex.props(
                  styles.layer,
                  styles.layerB,
                  slot.delay === "a" && styles.layerDelayA,
                  slot.delay === "b" && styles.layerDelayB,
                )}
              >
                <BrandGlyph brandKey={slot.icons[1]} size={slot.size} />
              </span>
            </span>
          </span>
        </span>
      ))}
    </div>
  );
}
