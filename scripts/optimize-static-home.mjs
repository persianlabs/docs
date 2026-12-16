import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { CATEGORIES } from "../src/data/categories.ts";
import { SERVICE_LOGO_URLS } from "../src/data/logos.ts";
import { ARTIFACT_LABELS, SERVICES } from "../src/data/services.ts";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const HTML_PATH = join(ROOT, ".next", "server", "app", "index.html");
const ENHANCER_PATH = join(ROOT, "scripts", "home-enhancer.js");

if (!existsSync(HTML_PATH)) {
  throw new Error("Missing prerendered home at " + HTML_PATH + "; run next build first.");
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

const script = `<script>window.__PL_SEARCH__=${searchData};${enhancer}</script>`;
out = out.replace("</body>", `${script}</body>`);
writeFileSync(HTML_PATH, out, "utf8");

console.log(
  `Optimized static home: ${html.length} -> ${out.length} bytes (framework scripts stripped).`,
);
