import { CATEGORIES, type Category } from "./categories";
import { ARTIFACT_LABELS, SERVICES, type ArtifactType, type Service } from "./services";

/**
 * Query normalization shared by every search surface: Persian and Arabic
 * digits to Latin, the Arabic letter shapes people actually type to their
 * Persian counterparts, ZWNJ and diacritics dropped, case folded. Matching
 * then happens on a space-free copy, so "زرین پال", "زرین‌پال" and "zarinpal"
 * all collapse to the same needle.
 */
function normalizeQuery(input: string): string {
  return input
    .normalize("NFKC")
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ی")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/\u0640/g, "")
    .replace(/\u200c/g, " ")
    .toLowerCase()
    .replace(/[^\p{L}\p{N} ]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** The space-free form used for contains-matching. */
function compact(value: string): string {
  return value.replace(/ /g, "");
}

/**
 * How well one field answers the query. Exact beats prefix, prefix beats a
 * word that starts with it, and a plain substring is last: "زرین" finds
 * «زرین‌پال» at word level, while "رین" only lands inside it.
 */
function matchScore(haystack: string, needle: string): number {
  const hay = compact(haystack);
  const need = compact(needle);
  if (!hay || !need) return 0;
  if (hay === need) return 1;
  if (hay.startsWith(need)) return 0.9 - Math.min(0.2, (hay.length - need.length) * 0.004);
  if (haystack.split(" ").some((word) => word.startsWith(need))) return 0.78;
  if (hay.includes(need)) return 0.55;
  return 0;
}

const ARTIFACT_KEYS = Object.keys(ARTIFACT_LABELS) as ArtifactType[];

function bestServiceScore(service: Service, needle: string): { score: number; field: string } {
  const fields: Array<{ score: number; field: string }> = [
    { score: matchScore(normalizeQuery(service.nameFa), needle), field: "nameFa" },
    { score: matchScore(normalizeQuery(service.name), needle), field: "name" },
    { score: matchScore(normalizeQuery(service.id), needle), field: "id" },
    ...service.aliases.map((alias) => ({
      score: matchScore(normalizeQuery(alias), needle) * 0.96,
      field: "alias",
    })),
  ];

  const category = CATEGORIES.find((item) => item.slug === service.category);
  if (category) {
    fields.push(
      { score: matchScore(normalizeQuery(category.name), needle) * 0.55, field: "category" },
      { score: matchScore(normalizeQuery(category.latin), needle) * 0.5, field: "category" },
    );
  }

  for (const artifact of ARTIFACT_KEYS) {
    if (!service.artifacts.includes(artifact)) continue;
    fields.push({
      score: matchScore(normalizeQuery(ARTIFACT_LABELS[artifact]), needle) * 0.4,
      field: "artifact",
    });
  }

  let best = { score: 0, field: "" };
  for (const candidate of fields) {
    if (candidate.score > best.score) best = candidate;
  }
  return best;
}

function bestCategoryScore(category: Category, needle: string): number {
  return Math.max(
    matchScore(normalizeQuery(category.name), needle),
    matchScore(normalizeQuery(category.latin), needle) * 0.85,
    matchScore(normalizeQuery(category.description), needle) * 0.6,
    ...category.examples.map((example) => matchScore(normalizeQuery(example), needle) * 0.7),
  );
}

export type ServiceHit = {
  kind: "service";
  service: Service;
  category: Category;
  score: number;
  field: string;
};

export type CategoryHit = {
  kind: "category";
  category: Category;
  score: number;
};

type SearchResults = {
  query: string;
  services: ServiceHit[];
  categories: CategoryHit[];
  /** How many services matched, before the display limit. */
  serviceTotal: number;
};

/**
 * The library's one search. Services always lead categories: someone typing
 * "زرین‌پال" wants the provider page, not the payment category page that
 * happens to mention it, and typing "پرداخت" still surfaces the category once
 * the services above it run out.
 */
export function searchLibrary(
  query: string,
  { serviceLimit = 8, categoryLimit = 3 }: { serviceLimit?: number; categoryLimit?: number } = {},
): SearchResults {
  const needle = compact(normalizeQuery(query));
  if (!needle) {
    return { query, services: [], categories: [], serviceTotal: 0 };
  }

  const services: ServiceHit[] = [];
  for (const service of SERVICES) {
    const { score, field } = bestServiceScore(service, needle);
    if (score <= 0) continue;
    const category = CATEGORIES.find((item) => item.slug === service.category);
    if (!category) continue;
    services.push({ kind: "service", service, category, score, field });
  }
  services.sort(
    (a, b) =>
      b.score - a.score ||
      Number(b.service.official) - Number(a.service.official) ||
      b.service.artifacts.length - a.service.artifacts.length ||
      a.service.nameFa.localeCompare(b.service.nameFa, "fa"),
  );

  const categories: CategoryHit[] = [];
  for (const category of CATEGORIES) {
    const score = bestCategoryScore(category, needle);
    // A category needs a real word hit; the description alone is too loose.
    if (score < 0.5) continue;
    categories.push({ kind: "category", category, score });
  }
  categories.sort((a, b) => b.score - a.score || b.category.count - a.category.count);

  return {
    query,
    services: services.slice(0, serviceLimit),
    categories: categories.slice(0, categoryLimit),
    serviceTotal: services.length,
  };
}

/** Hand-picked starting points: the most-linked providers per category. */
const POPULAR_IDS = [
  "zarinpal",
  "kavenegar",
  "bale",
  "bazaarpay",
  "neshan",
  "gapgpt",
  "liara",
  "nobitex",
] as const;

export const POPULAR_SERVICES: readonly Service[] = POPULAR_IDS.map(
  (id) => SERVICES.find((service) => service.id === id),
).filter((service): service is Service => Boolean(service));
