import * as stylex from "@stylexjs/stylex";
import { colors } from "@uix/design-system/styles/colors.stylex";
import { radii } from "@uix/design-system/styles/radii.stylex";
import { shadows } from "@uix/design-system/styles/shadows.stylex";
import { spacing } from "@uix/design-system/styles/spacing.stylex";
import { ThemeToggle } from "@/components/theme-toggle";
import { GitHubIcon } from "@/icons/github";
import { PersianLabsLogo } from "@/icons/persian-labs";
import { XIcon } from "@/icons/x";
import { iconButtonStyles } from "@/primitives/IconButton";

const REPO_URL = "https://github.com/persianlabs/docs";
const X_URL = "https://x.com/taymakz";
const HEADER_Z_INDEX = 30;

const styles = stylex.create({
  // Floats over the hero so the wash scrolls behind the pill; the wrapper
  // lets clicks through everywhere except the bar itself.
  header: {
    position: "absolute",
    insetBlockStart: 0,
    insetInline: 0,
    zIndex: HEADER_Z_INDEX,
    paddingTop: {
      default: spacing[3],
      "@media (min-width: 768px)": spacing[4],
    },
    paddingInline: spacing[3],
    pointerEvents: "none",
  },
  container: {
    width: "fit-content",
    maxWidth: "100%",
    marginInline: "auto",
  },
  bar: {
    pointerEvents: "auto",
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.borderDefault,
    borderRadius: radii.xl6,
    backgroundColor: `color-mix(in oklab, ${colors.container} 72%, transparent)`,
    backdropFilter: "blur(18px) saturate(1.5)",
    boxShadow: shadows.large,
  },
  row: {
    display: "flex",
    alignItems: "center",
    paddingBlock: spacing[2],
    paddingInline: {
      default: spacing[2],
      "@media (min-width: 768px)": spacing[3],
    },
  },
  logoLink: {
    color: {
      default: colors.primaryForeground,
      ":hover": colors.primaryForeground,
    },
  },
  actions: {
    display: "flex",
    alignItems: "center",
  },
});

export function SiteHeader() {
  return (
    <header {...stylex.props(styles.header)}>
      <div {...stylex.props(styles.container)}>
        <div {...stylex.props(styles.bar)}>
          <div {...stylex.props(styles.row)}>
            <a
              href="/"
              aria-label="Persian Labs Docs — خانه"
              {...stylex.props(iconButtonStyles.base, styles.logoLink)}
            >
              <PersianLabsLogo size={24} />
            </a>

            <div {...stylex.props(styles.actions)}>
              <a
                href={REPO_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="گیت‌هاب — مخزن پروژه"
                {...stylex.props(iconButtonStyles.base)}
              >
                <GitHubIcon size={18} />
              </a>
              <a
                href={X_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="X — taymakz"
                {...stylex.props(iconButtonStyles.base)}
              >
                <XIcon size={16} />
              </a>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
