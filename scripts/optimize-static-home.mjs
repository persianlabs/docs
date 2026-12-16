import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { CATEGORIES } from "../src/data/categories.ts";
import { SERVICE_LOGO_URLS } from "../src/data/logos.ts";
import { ARTIFACT_LABELS, SERVICES } from "../src/data/services.ts";

const require = createRequire(import.meta.url);
const ANALYTICS_VERSION = require("@vercel/analytics/package.json").version;
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const NEXT_DIR = join(ROOT, ".next");
const DIRECT_HTML_PATH = join(NEXT_DIR, "server", "app", "index.html");
const ADAPTER_OUTPUT_HTML_PATH = join(
  NEXT_DIR,
  "output",
  "functions",
  "index.prerender-fallback.html",
);
const ENHANCER_PATH = join(ROOT, "scripts", "home-enhancer.js");

// Vercel builds inject Next's build adapter (NEXT_ADAPTER_PATH). With the adapter
// active, the root prerender is written under server/route-cache instead of
// server/app and linked into .next/output for Vercel to deploy. Normal builds
// keep a route-cache copy too, so optimize every root HTML copy that exists.
function findHomeHtmlPaths() {
  const paths = [];
  if (existsSync(DIRECT_HTML_PATH)) paths.push(DIRECT_HTML_PATH);
  const routeCacheAppDir = join(NEXT_DIR, "server", "route-cache", "APP_PAGE");
  if (existsSync(routeCacheAppDir)) {
    for (const entry of readdirSync(routeCacheAppDir, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const candidate = join(routeCacheAppDir, entry.name, "$", "index.html");
      if (existsSync(candidate)) paths.push(candidate);
    }
  }
  if (existsSync(ADAPTER_OUTPUT_HTML_PATH)) paths.push(ADAPTER_OUTPUT_HTML_PATH);
  return paths;
}

const HTML_PATHS = findHomeHtmlPaths();
const HTML_PATH = HTML_PATHS.find((path) => path === DIRECT_HTML_PATH) ?? HTML_PATHS[0];
if (!HTML_PATH) {
  throw new Error(
    "Missing prerendered home at " +
      DIRECT_HTML_PATH +
      " or under server/route-cache/APP_PAGE; run next build first.",
  );
}

const html = readFileSync(HTML_PATH, "utf8");
const enhancer = readFileSync(ENHANCER_PATH, "utf8");

let out = html
  .replace(/<link rel="preconnect" href="\/" crossorigin=""\/>/g, "")
  .replace(/<link rel="preload" as="script"[^>]*>/g, "")
  .replace(/<script[^>]*src="[^"]*"[^>]*><\/script>/g, "")
  .replace(/<script(?![^>]*application\/ld\+json)[^>]*>[\s\S]*?<\/script>/g, (match) => {
    const isThemeScript =
      match.includes('localStorage.getItem("theme")') && !match.includes("self.__next_f");
    return isThemeScript ? match : "";
  });

if (!out.includes("data-hero-search") || !out.includes("application/ld+json")) {
  throw new Error("Unexpected home HTML structure; refusing to strip scripts.");
}

const searchData = JSON.stringify({
  categories: CATEGORIES,
  services: SERVICES,
  artifactLabels: ARTIFACT_LABELS,
  logos: SERVICE_LOGO_URLS,
}).replace(/</g, "\\u003c");

// Vercel Web Analytics only exists on Vercel deployments. Emit the static loader
// for Vercel builds (`VERCEL=1`); local production builds skip it so no 404 hits localhost.
const analytics = process.env.VERCEL
  ? `<script>window.va=window.va||function(){window.vaq=window.vaq||[];window.vaq.push(Array.prototype.slice.call(arguments));};window.vam="production";</script><script defer src="/_vercel/insights/script.js" data-sdkn="@vercel/analytics/next" data-sdkv="${ANALYTICS_VERSION}"></script>`
  : "";
const script = `<script>window.__PL_SEARCH__=${searchData};${enhancer}</script>`;
out = out.replace("</body>", `${analytics}${script}</body>`);
for (const path of HTML_PATHS) {
  writeFileSync(path, out, "utf8");
}

console.log(
  `Optimized static home: ${html.length} -> ${out.length} bytes (framework scripts stripped).`,
);
