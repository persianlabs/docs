import * as stylex from "@stylexjs/stylex";
import { colors } from "@uix/design-system/styles/colors.stylex";
import { radii } from "@uix/design-system/styles/radii.stylex";
import { shadows } from "@uix/design-system/styles/shadows.stylex";
import { spacing } from "@uix/design-system/styles/spacing.stylex";
import { SearchHero } from "@/components/search-hero";
import { SiteHeader } from "@/components/site-header";

const styles = stylex.create({
  page: {
    position: "relative",
    height: "100dvh",
    overflow: "hidden",
    padding: {
      default: 0,
      "@media (min-width: 768px)": spacing[2],
    },
    backgroundColor: colors.page,
    color: colors.primaryForeground,
  },
  // Edge-to-edge on phones: no inset and no rounded frame eating the width.
  frame: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    height: "100%",
    backgroundColor: colors.container,
    borderWidth: {
      default: 0,
      "@media (min-width: 768px)": 1,
    },
    borderStyle: "solid",
    borderColor: colors.borderDefault,
    borderRadius: {
      default: 0,
      "@media (min-width: 768px)": radii.xl4,
      "@media (min-width: 1024px)": radii.xl5,
    },
    boxShadow: {
      default: "none",
      "@media (min-width: 768px)": shadows.large,
    },
    overflow: "hidden",
  },
  viewport: {
    flexGrow: 1,
    flexShrink: 1,
    flexBasis: 0,
    minHeight: 0,
    overflowY: "auto",
    overscrollBehavior: "contain",
    outlineStyle: "none",
  },
  heroContent: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100%",
  },
});

export default function Page() {
  return (
    <div {...stylex.props(styles.page)}>
      <div {...stylex.props(styles.frame)}>
        <SiteHeader />
        <main
          id="main"
          tabIndex={-1}
          aria-label="محتوای اصلی"
          {...stylex.props(styles.viewport)}
        >
          <div {...stylex.props(styles.heroContent)}>
            <SearchHero />
          </div>
        </main>
      </div>
    </div>
  );
}
