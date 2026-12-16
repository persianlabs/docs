"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import * as stylex from "@stylexjs/stylex";
import { colors } from "@uix/design-system/styles/colors.stylex";
import { fontWeights } from "@uix/design-system/styles/fonts.stylex";
import { radii } from "@uix/design-system/styles/radii.stylex";
import { shadows } from "@uix/design-system/styles/shadows.stylex";
import { spacing } from "@uix/design-system/styles/spacing.stylex";
import { typeLeadings, typeSizes } from "@uix/design-system/styles/typography.stylex";
import { utilities } from "@uix/design-system/styles/utilities.stylex";
import { categoryHref, serviceCountLabel, toPersianDigits } from "@/data/categories";
import { SERVICE_LOGO_URLS } from "@/data/logos";
import { searchLibrary, type CategoryHit, type ServiceHit } from "@/data/search";
import { serviceHref, type Service } from "@/data/services";
import {
  ScrollArea,
  ScrollAreaContent,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@/primitives/ScrollArea";
import { ArtifactTags, CategoryTag } from "./hero-pieces";
import { SearchField } from "./search-field";

const PANEL_MAX_HEIGHT = 396;
// Panel chrome (2 × 1px border) leaves this for the list.
const PANEL_VIEWPORT_MAX_HEIGHT = 394;
// Keep the panel's bottom clear of the viewport on short screens.
const PANEL_VIEWPORT_CLEARANCE = 374;
const RESULTS_Z_INDEX = 20;
const SERVICE_LIMIT = 8;
const CATEGORY_LIMIT = 4;

const hoverable = "@media (hover: hover)";
const reduceMotion = "@media (prefers-reduced-motion: reduce)";

const panelIn = stylex.keyframes({
  from: { opacity: 0, transform: "translateY(-6px)" },
  to: { opacity: 1, transform: "translateY(0)" },
});

const resultItemIn = stylex.keyframes({
  from: { opacity: 0, transform: "translateY(6px)" },
  to: { opacity: 1, transform: "translateY(0)" },
});

const styles = stylex.create({
  searchWrap: {
    position: "relative",
    zIndex: RESULTS_Z_INDEX,
    width: "100%",
    marginTop: {
      default: spacing[6],
      "@media (min-width: 768px)": spacing[8],
    },
  },
  results: {
    position: "absolute",
    insetInline: 0,
    insetBlockStart: `calc(100% + ${spacing[2]})`,
    zIndex: RESULTS_Z_INDEX,
    display: "flex",
    flexDirection: "column",
    maxHeight: PANEL_MAX_HEIGHT,
    overflow: "hidden",
    borderRadius: radii.xl4,
    backgroundColor: colors.modal,
    borderWidth: 1,
    borderStyle: "solid",
    borderColor: colors.borderSubtle,
    boxShadow: shadows.extraLarge,
    textAlign: "start",
    animationName: panelIn,
    animationDuration: {
      default: "160ms",
      [reduceMotion]: "0ms",
    },
    animationTimingFunction: "ease-out",
  },
  resultsScroll: {
    width: "100%",
  },
  resultsContent: {
    padding: spacing[1.5],
  },
  resultsViewport: {
    maxHeight: `min(${PANEL_VIEWPORT_MAX_HEIGHT}px, calc(100dvh - ${PANEL_VIEWPORT_CLEARANCE}px))`,
  },
  resultList: {
    display: "flex",
    flexDirection: "column",
    gap: spacing[0.5],
    margin: 0,
    padding: 0,
    listStyle: "none",
  },
  resultItem: {
    scrollMarginBlock: spacing[2],
    animationName: resultItemIn,
    animationDuration: {
      default: "180ms",
      [reduceMotion]: "0ms",
    },
    animationTimingFunction: "ease-out",
    animationFillMode: "both",
  },
  resultLink: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing[3],
    paddingInline: spacing[2.5],
    paddingBlock: spacing[2],
    borderRadius: radii.xl3,
    color: colors.primaryForeground,
    textDecoration: "none",
    userSelect: "none",
    backgroundColor: {
      default: colors.transparent,
      ":hover": { [hoverable]: colors.component },
    },
    boxShadow: {
      default: "none",
      ":focus-visible": `inset 0 0 0 2px ${colors.brandBorderFocus}`,
    },
    transitionProperty: "background-color",
    transitionDuration: {
      default: "140ms",
      [reduceMotion]: "0ms",
    },
    transitionTimingFunction: "ease-out",
  },
  resultLinkActive: {
    backgroundColor: colors.component,
  },
  resultLogo: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
    color: colors.secondaryForeground,
    fontSize: typeSizes.bodyBase,
    fontWeight: fontWeights.medium,
    lineHeight: typeLeadings.bodyBase,
  },
  resultLogoImage: {
    height: spacing[8],
    width: "auto",
    maxWidth: "none",
    objectFit: "contain",
    display: "block",
  },
  resultMain: {
    display: "flex",
    flexDirection: "column",
    flexGrow: 1,
    flexShrink: 1,
    gap: spacing[1.5],
    minWidth: 0,
  },
  nameRow: {
    display: "flex",
    alignItems: "baseline",
    flexWrap: "wrap",
    gap: spacing[2],
    minWidth: 0,
  },
  resultName: {
    fontSize: typeSizes.bodyBase,
    lineHeight: typeLeadings.bodyBase,
    fontWeight: fontWeights.medium,
    whiteSpace: "nowrap",
  },
  resultLatin: {
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    color: colors.tertiaryForeground,
    fontSize: typeSizes.captionLg,
    lineHeight: typeLeadings.captionLg,
  },
  metaRow: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: spacing[1.5],
    minWidth: 0,
  },
  categoriesRow: {
    display: "flex",
    alignItems: "center",
    flexWrap: "wrap",
    gap: spacing[1],
    marginTop: spacing[1.5],
    paddingTop: spacing[2],
    paddingInline: spacing[2.5],
    borderTopWidth: 1,
    borderTopStyle: "solid",
    borderTopColor: colors.borderSubtle,
  },
  categoriesLabel: {
    color: colors.tertiaryForeground,
    fontSize: typeSizes.captionLg,
    lineHeight: typeLeadings.captionLg,
  },
  categoryChip: {
    display: "inline-flex",
    alignItems: "center",
    gap: spacing[1],
    paddingInline: spacing[2],
    paddingBlock: spacing[1],
    borderRadius: radii.lg,
    color: colors.secondaryForeground,
    backgroundColor: {
      default: colors.transparent,
      ":hover": { [hoverable]: colors.component },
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
  categoryCount: {
    color: colors.tertiaryForeground,
    fontSize: typeSizes.captionSm,
    lineHeight: typeLeadings.captionSm,
    fontVariantNumeric: "tabular-nums",
  },
  empty: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: spacing[2],
    paddingInline: spacing[2.5],
    paddingBlock: spacing[3],
  },
  emptyText: {
    color: colors.secondaryForeground,
    fontSize: typeSizes.bodySm,
    lineHeight: typeLeadings.bodySm,
  },
  emptyLink: {
    color: colors.brandForeground,
    fontSize: typeSizes.bodySm,
    lineHeight: typeLeadings.bodySm,
    fontWeight: fontWeights.medium,
    textDecoration: "none",
    borderRadius: radii.lg,
    boxShadow: {
      default: "none",
      ":focus-visible": `inset 0 0 0 2px ${colors.brandBorderFocus}`,
    },
  },
});

type Row =
  | { kind: "service"; hit: ServiceHit }
  | { kind: "category"; hit: CategoryHit };

function ResultLogo({ service }: { service: Service }) {
  const [failed, setFailed] = useState(false);
  const url = SERVICE_LOGO_URLS[service.id];
  const letter = Array.from(service.nameFa.trim())[0] ?? service.name[0] ?? "؟";

  return (
    <span aria-hidden="true" {...stylex.props(styles.resultLogo)}>
      {url && !failed ? (
        // oxlint-disable-next-line next/no-img-element -- hotlinked provider logo URLs must stay remote, not optimized/downloaded
        <img
          src={url}
          alt=""
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          {...stylex.props(styles.resultLogoImage)}
        />
      ) : (
        letter
      )}
    </span>
  );
}

export function HeroSearch() {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const baseId = useId();

  const results = useMemo(
    () => searchLibrary(query, { serviceLimit: SERVICE_LIMIT, categoryLimit: CATEGORY_LIMIT }),
    [query],
  );

  const rows = useMemo<Row[]>(
    () => [
      ...results.services.map((hit) => ({ kind: "service" as const, hit })),
      ...results.categories.map((hit) => ({ kind: "category" as const, hit })),
    ],
    [results],
  );

  const open = query.trim().length > 0;
  const optionId = useCallback(
    (index: number) => `${baseId.replace(/[^a-zA-Z0-9_-]/g, "")}-option-${index}`,
    [baseId],
  );

  useEffect(() => {
    setActiveIndex(-1);
  }, [query]);

  useEffect(() => {
    if (activeIndex < 0) return;
    const option = document.getElementById(optionId(activeIndex));
    option?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, optionId]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const goTo = (index: number) => {
    const row = rows[index];
    if (!row) return;
    window.location.assign(
      row.kind === "service" ? serviceHref(row.hit.service) : categoryHref(row.hit.category),
    );
  };

  const clearOrBlur = () => {
    if (query.length > 0) {
      setQuery("");
      return;
    }
    inputRef.current?.blur();
  };

  return (
    <>
      <form
        role="search"
        data-hero-search=""
        data-open={open ? "true" : undefined}
        onSubmit={(event) => {
          event.preventDefault();
          if (rows.length > 0) goTo(activeIndex >= 0 ? activeIndex : 0);
        }}
        {...stylex.props(styles.searchWrap)}
      >
        <SearchField
          value={query}
          onValueChange={setQuery}
          label="جستجوی سرویس یا دسته‌بندی"
          placeholder="زرین‌پال، کاوه‌نگار، MCP…"
          inputRef={inputRef}
          controls={open ? `${baseId}-results` : undefined}
          expanded={open}
          activeOption={activeIndex >= 0 ? optionId(activeIndex) : undefined}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setActiveIndex((current) =>
                Math.min(current + 1, results.services.length - 1),
              );
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setActiveIndex((current) => Math.max(current - 1, -1));
            } else if (event.key === "Escape") {
              event.preventDefault();
              clearOrBlur();
            }
          }}
        />

        {open ? (
          <div id={`${baseId}-results`} {...stylex.props(styles.results)}>
            <ScrollArea type="hover" style={styles.resultsScroll}>
              <ScrollAreaViewport
                className="uix-scroll-fade-y"
                style={styles.resultsViewport}
              >
                <ScrollAreaContent style={styles.resultsContent}>
              {results.services.length > 0 ? (
                <ul role="listbox" aria-label="سرویس‌ها" {...stylex.props(styles.resultList)}>
                  {results.services.map((hit, index) => {
                    const service: Service = hit.service;
                    const selected = index === activeIndex;
                    return (
                      <li
                        key={service.id}
                        role="presentation"
                        {...stylex.props(styles.resultItem)}
                      >
                        <a
                          id={optionId(index)}
                          role="option"
                          aria-selected={selected}
                          href={serviceHref(service)}
                          onMouseEnter={() => setActiveIndex(index)}
                          {...stylex.props(
                            styles.resultLink,
                            selected && styles.resultLinkActive,
                          )}
                        >
                          <span {...stylex.props(styles.resultMain)}>
                            <span {...stylex.props(styles.nameRow)}>
                              <span {...stylex.props(styles.resultName)}>{service.nameFa}</span>
                              <span {...stylex.props(styles.resultLatin)}>{service.name}</span>
                            </span>
                            <span {...stylex.props(styles.metaRow)}>
                              <CategoryTag service={service} />
                              <ArtifactTags artifacts={service.artifacts} />
                            </span>
                          </span>
                          <ResultLogo service={service} />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              ) : null}

              {results.categories.length > 0 ? (
                <div {...stylex.props(styles.categoriesRow)}>
                  <span {...stylex.props(styles.categoriesLabel)}>دسته‌بندی:</span>
                  {results.categories.map((hit) => (
                    <a
                      key={hit.category.slug}
                      href={categoryHref(hit.category)}
                      {...stylex.props(styles.categoryChip)}
                    >
                      {hit.category.name}
                      <span {...stylex.props(styles.categoryCount)}>
                        {serviceCountLabel(hit.category.count)}
                      </span>
                    </a>
                  ))}
                </div>
              ) : null}

              {rows.length === 0 ? (
                <div {...stylex.props(styles.empty)}>
                  <span {...stylex.props(styles.emptyText)}>
                    برای «{query.trim()}» سرویسی پیدا نشد.
                  </span>
                  <a href="/llms.txt" {...stylex.props(styles.emptyLink)}>
                    دیدن فهرست کامل
                  </a>
                </div>
              ) : null}
                </ScrollAreaContent>
              </ScrollAreaViewport>
              <ScrollAreaScrollbar orientation="vertical">
                <ScrollAreaThumb />
              </ScrollAreaScrollbar>
            </ScrollArea>
          </div>
        ) : null}
      </form>

      <span role="status" {...stylex.props(utilities.srOnly)}>
        {open
          ? results.serviceTotal > 0
            ? `${toPersianDigits(results.serviceTotal)} سرویس پیدا شد`
            : "سرویسی پیدا نشد"
          : ""}
      </span>
    </>
  );
}
