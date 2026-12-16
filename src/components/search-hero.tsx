import * as stylex from "@stylexjs/stylex";
import { colors } from "@uix/design-system/styles/colors.stylex";
import { fontWeights } from "@uix/design-system/styles/fonts.stylex";
import { radii } from "@uix/design-system/styles/radii.stylex";
import { spacing } from "@uix/design-system/styles/spacing.stylex";
import { typeLeadings, typeSizes } from "@uix/design-system/styles/typography.stylex";
import { CATEGORIES, categoryHref, toPersianDigits } from "@/data/categories";
import { POPULAR_SERVICES } from "@/data/search";
import { SERVICE_COUNT, serviceHref } from "@/data/services";
import { COLORED_BRAND_MARKS } from "./brand-marks";
import { HeroFloatingIcons } from "./hero-floating-icons";
import { HeroSearch } from "./hero-search";

const INNER_MAX_WIDTH = 760;
const LEDE_MAX_WIDTH = 560;
const TITLE_MAX_WIDTH = 820;
const CHIP_MIN_HEIGHT = 34;

const hoverable = "@media (hover: hover)";
const reduceMotion = "@media (prefers-reduced-motion: reduce)";

const styles = stylex.create({
  root: {
    position: "relative",
    display: "flex",
    flexGrow: 1,
    alignItems: "safe center",
    justifyContent: "center",
    width: "100%",
    minHeight: "100%",
    paddingInline: {
      default: spacing[5],
      "@media (min-width: 768px)": spacing[8],
    },
    // Clears the floating header pill and leaves a little air below it.
    paddingTop: {
      default: `calc(${spacing[16]} + ${spacing[10]})`,
      "@media (min-width: 768px)": `calc(${spacing[16]} + ${spacing[12]})`,
    },
    // Extra room below the block keeps it near, but slightly above, centre.
    paddingBottom: {
      default: `calc(${spacing[16]} + ${spacing[16]} + ${spacing[8]})`,
      "@media (min-width: 768px)": `calc(${spacing[16]} * 3)`,
    },
  },
  inner: {
    position: "relative",
    zIndex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: "100%",
    maxWidth: INNER_MAX_WIDTH,
    marginInline: "auto",
    textAlign: "center",
  },
  title: {
    margin: 0,
    maxWidth: TITLE_MAX_WIDTH,
    color: colors.primaryForeground,
    fontWeight: fontWeights.semibold,
    textWrap: "balance",
    fontSize: {
      default: typeSizes.heading3,
      "@media (min-width: 768px)": typeSizes.heading2,
      "@media (min-width: 1024px)": typeSizes.heading1,
    },
    lineHeight: {
      default: typeLeadings.heading3,
      "@media (min-width: 768px)": typeLeadings.heading2,
      "@media (min-width: 1024px)": typeLeadings.heading1,
    },
  },
  lede: {
    margin: 0,
    marginTop: {
      default: spacing[4],
      "@media (min-width: 768px)": spacing[5],
    },
    maxWidth: LEDE_MAX_WIDTH,
    color: colors.secondaryForeground,
    fontSize: {
      default: typeSizes.bodyBase,
      "@media (min-width: 768px)": typeSizes.bodyLg,
    },
    lineHeight: {
      default: typeLeadings.bodyBase,
      "@media (min-width: 768px)": typeLeadings.bodyLg,
    },
    textWrap: "pretty",
  },
  // Stays mounted while results are open so the page never reflows: it keeps
  // its height and only fades out behind the result panel.
  suggestions: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: spacing[2],
    width: "100%",
    marginTop: spacing[5],
    transitionProperty: "opacity, visibility",
    transitionDuration: {
      default: "140ms",
      [reduceMotion]: "0ms",
    },
    transitionTimingFunction: "ease-out",
  },
  chips: {
    display: "flex",
    flexWrap: "nowrap",
    justifyContent: "flex-start",
    gap: spacing[1.5],
    maxWidth: "100%",
    margin: 0,
    padding: 0,
    listStyle: "none",
    overflowX: "auto",
    overscrollBehaviorX: "contain",
    scrollbarWidth: "none",
    "::-webkit-scrollbar": { display: "none" },
  },
  chip: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing[1.5],
    minHeight: CHIP_MIN_HEIGHT,
    paddingInline: spacing[2.5],
    borderRadius: radii.xl5,
    backgroundColor: {
      default: colors.component,
      ":hover": { [hoverable]: colors.componentHover },
      ":active": colors.componentActive,
    },
    boxShadow: {
      default: "none",
      ":focus-visible": `inset 0 0 0 2px ${colors.brandBorderFocus}`,
    },
    color: {
      default: colors.secondaryForeground,
      ":hover": { [hoverable]: colors.primaryForeground },
    },
    fontSize: typeSizes.bodySm,
    lineHeight: typeLeadings.bodySm,
    fontWeight: fontWeights.medium,
    whiteSpace: "nowrap",
    textDecoration: "none",
    transitionProperty: "background-color, color",
    transitionDuration: {
      default: "140ms",
      [reduceMotion]: "0ms",
    },
    transitionTimingFunction: "ease-out",
  },
  chipLogo: {
    display: "inline-flex",
    flexShrink: 0,
    alignItems: "center",
    justifyContent: "center",
    width: spacing[6],
    height: spacing[6],
    overflow: "hidden",
    borderRadius: radii.xl5,
    backgroundColor: colors.whiteFill,
  },
  chipLabel: {
    display: "inline-flex",
    alignItems: "center",
    lineHeight: typeLeadings.bodySm,
  },
  categories: {
    display: "flex",
    flexWrap: "nowrap",
    justifyContent: "flex-start",
    gap: spacing[1],
    maxWidth: "100%",
    overflowX: "auto",
    overscrollBehaviorX: "contain",
    scrollbarWidth: "none",
    "::-webkit-scrollbar": { display: "none" },
  },
  categoryLink: {
    display: "inline-flex",
    alignItems: "center",
    gap: spacing[1],
    paddingInline: spacing[2],
    paddingBlock: spacing[1],
    borderRadius: radii.lg,
    color: {
      default: colors.tertiaryForeground,
      ":hover": { [hoverable]: colors.secondaryForeground },
    },
    backgroundColor: {
      default: colors.transparent,
      ":hover": { [hoverable]: colors.transparentHover },
    },
    boxShadow: {
      default: "none",
      ":focus-visible": `inset 0 0 0 2px ${colors.brandBorderFocus}`,
    },
    fontSize: typeSizes.captionLg,
    lineHeight: typeLeadings.captionLg,
    textDecoration: "none",
    whiteSpace: "nowrap",
    transitionProperty: "background-color, color",
    transitionDuration: {
      default: "140ms",
      [reduceMotion]: "0ms",
    },
    transitionTimingFunction: "ease-out",
  },
  llmsLink: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: spacing[1.5],
    marginTop: spacing[2.5],
    minHeight: spacing[10],
    paddingInline: spacing[3],
    paddingBlock: spacing[1.5],
    borderRadius: radii.xl5,
    color: colors.brandForeground,
    backgroundColor: {
      default: colors.brandSubtle,
      ":hover": { [hoverable]: colors.brandSubtleHover },
      ":active": colors.brandSubtleActive,
    },
    boxShadow: {
      default: "none",
      ":focus-visible": `inset 0 0 0 2px ${colors.brandBorderFocus}`,
    },
    fontSize: typeSizes.bodySm,
    lineHeight: typeLeadings.bodySm,
    fontWeight: fontWeights.medium,
    textDecoration: "none",
    userSelect: "none",
    transitionProperty: "background-color, color",
    transitionDuration: {
      default: "140ms",
      [reduceMotion]: "0ms",
    },
    transitionTimingFunction: "ease-out",
  },
});

export function SearchHero() {
  return (
    <section aria-labelledby="search-hero-title" {...stylex.props(styles.root)}>
      <HeroFloatingIcons />

      <div {...stylex.props(styles.inner)}>
        <h1 id="search-hero-title" {...stylex.props(styles.title)}>
          مستندات ایرانی، برای LLM.
        </h1>

        <p {...stylex.props(styles.lede)}>
          {toPersianDigits(SERVICE_COUNT)} سرویس · {toPersianDigits(CATEGORIES.length)} دسته‌بندی
        </p>

        <HeroSearch />

        <div data-hero-suggestions="" {...stylex.props(styles.suggestions)}>
          <ul aria-label="سرویس‌های پرجستجو" {...stylex.props(styles.chips)}>
            {POPULAR_SERVICES.map((service) => {
              const mark = COLORED_BRAND_MARKS[service.id];
              return (
                <li key={service.id}>
                  <a href={serviceHref(service)} {...stylex.props(styles.chip)}>
                    {mark ? (
                      <span aria-hidden="true" {...stylex.props(styles.chipLogo)}>
                        <mark.Icon size={mark.chipSize} />
                      </span>
                    ) : null}
                    <span {...stylex.props(styles.chipLabel)}>{service.nameFa}</span>
                  </a>
                </li>
              );
            })}
          </ul>
          <nav aria-label="دسته‌بندی‌ها" {...stylex.props(styles.categories)}>
            {CATEGORIES.map((category) => (
              <a
                key={category.slug}
                href={categoryHref(category)}
                {...stylex.props(styles.categoryLink)}
              >
                {category.name}
              </a>
            ))}
          </nav>
          <a href="/llms.txt" {...stylex.props(styles.llmsLink)}>
            <span dir="ltr">llms.txt</span>
            <span aria-hidden="true">·</span>
            <span>فهرست ماشین‌خوان سرویس‌ها</span>
          </a>
        </div>
      </div>
    </section>
  );
}
