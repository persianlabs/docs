import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { CATEGORIES } from "../src/data/categories.ts";
import { SERVICES } from "../src/data/services.ts";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DOCS_DIR = join(ROOT, "docs");
const PUBLIC_DIR = join(ROOT, "public");
const SITE_URL = (
  process.env.SITE_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://docs.persian-labs.ir"
).replace(/\/+$/, "");
const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

function faDigits(value) {
  return String(value).replace(/[0-9]/g, (digit) => FA_DIGITS[Number(digit)]);
}

function parseScalar(raw) {
  if (raw === "true") return true;
  if (raw === "false") return false;
  if (raw === "null") return null;
  if (raw.startsWith('"')) {
    try {
      return JSON.parse(raw);
    } catch {
      return raw.slice(1, -1);
    }
  }
  if (raw.startsWith("'") && raw.endsWith("'")) return raw.slice(1, -1).replace(/''/g, "'");
  return raw;
}

function parseFrontmatter(source) {
  const normalized = source.replace(/\r\n/g, "\n");
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) throw new Error("Missing YAML frontmatter");
  const fmRaw = match[0];
  const body = normalized.slice(match[0].length);
  const lines = match[1].split("\n");
  const data = {};

  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    if (!line.trim()) continue;
    if (/^\s/.test(line)) throw new Error("Unexpected indented frontmatter line: " + line);
    const colon = line.indexOf(":");
    if (colon < 1) throw new Error("Invalid frontmatter line: " + line);
    const key = line.slice(0, colon).trim();
    const value = line.slice(colon + 1).trim();

    if (value === "") {
      const items = [];
      let current = null;
      let next = index + 1;
      while (next < lines.length && /^\s/.test(lines[next])) {
        const itemLine = lines[next].trim();
        if (itemLine.startsWith("- ")) {
          current = {};
          items.push(current);
          const entry = itemLine.slice(2);
          const entryColon = entry.indexOf(":");
          current[entry.slice(0, entryColon).trim()] = parseScalar(
            entry.slice(entryColon + 1).trim(),
          );
        } else {
          if (!current) throw new Error("Unexpected frontmatter continuation: " + lines[next]);
          const entryColon = itemLine.indexOf(":");
          current[itemLine.slice(0, entryColon).trim()] = parseScalar(
            itemLine.slice(entryColon + 1).trim(),
          );
        }
        next++;
      }
      index = next - 1;
      data[key] = items;
    } else if (value.startsWith("[")) {
      data[key] = JSON.parse(value);
    } else {
      data[key] = parseScalar(value);
    }
  }
  return { data, fmRaw, body };
}

function loadServiceDocs() {
  const docs = new Map();
  for (const categoryDir of readdirSync(DOCS_DIR)) {
    const dir = join(DOCS_DIR, categoryDir);
    if (!statSync(dir).isDirectory()) continue;
    for (const file of readdirSync(dir)) {
      const path = join(dir, file);
      if (statSync(path).isDirectory()) continue;
      if (!file.endsWith(".md") || file === "missing-ai-artifacts.md") continue;
      const source = readFileSync(path, "utf8");
      const parsed = parseFrontmatter(source);
      if (!parsed.data.id) continue;
      if (docs.has(parsed.data.id)) throw new Error("Duplicate service doc: " + parsed.data.id);
      docs.set(parsed.data.id, { ...parsed, file, path, dir });
    }
  }
  return docs;
}

function insertAfterFirstHeading(body, block) {
  const match = body.match(/^(#[ \t]+[^\n]+)/m);
  if (!match) throw new Error("Body has no H1 heading");
  const start = match.index ?? 0;
  const end = start + match[0].length;
  return body.slice(0, end) + "\n\n" + block + "\n\n" + body.slice(end).replace(/^\n+/, "");
}

function cleanBodyLinks(body) {
  return body
    .replace(/(\]\(|href="|href=')(\/services\/[a-z0-9-]+)(?=[)#?"'])/g, "$1$2.md")
    .replace(/(\]\(|href="|href=')(\/categories\/[a-z0-9-]+)(?=[)#?"'])/g, "$1$2.md");
}

function renderServicePage(service, doc) {
  const data = doc.data;
  const category = CATEGORIES.find((item) => item.slug === service.category);
  if (!category) throw new Error("Unknown category for " + service.id);
  const website = data.website || "";
  const verified = data.verified_at || "";
  const official = data.official === true ? "yes" : "no";
  const localDocs = Array.isArray(data.local_docs) ? data.local_docs : [];
  const metaParts = [
    "**Category:** [" + category.name + "](/categories/" + category.slug + ".md)",
    website ? "**Website:** <" + website + ">" : "",
    "**Official:** " + official,
    verified ? "**Verified:** " + verified : "",
  ].filter(Boolean);

  let body = cleanBodyLinks(doc.body);
  for (const local of localDocs) {
    if (!local.path) continue;
    const escaped = local.path.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    body = body.replace(new RegExp(escaped, "g"), "[Full local guide](#local-documentation)");
  }

  let meta = "> " + metaParts.join(" · ");
  if (localDocs.length > 0)
    meta += "\n> **Local documentation:** [Full guide included below](#local-documentation)";
  body = insertAfterFirstHeading(body, meta);

  localDocs.forEach((local, index) => {
    const guidePath = resolve(doc.dir, local.path);
    if (!existsSync(guidePath))
      throw new Error("Missing local guide " + local.path + " for " + service.id);
    const guide = readFileSync(guidePath, "utf8").replace(/\r\n/g, "\n").trim();
    const anchor = index === 0 ? "local-documentation" : "local-documentation-" + (index + 1);
    const source = local.source ? " · Source: " + local.source : "";
    body =
      body.trimEnd() +
      '\n\n---\n\n<a id="' +
      anchor +
      '"></a>\n\n> **Local guide:** ' +
      (local.title || local.path) +
      source +
      "\n\n" +
      guide +
      "\n";
  });

  const frontmatter = doc.fmRaw
    .replace(/^category:.*$/m, "category: " + service.category)
    .trimEnd();
  return frontmatter + "\n\n" + body.trimStart();
}

function renderCategoryPage(category, docsByServiceId) {
  const services = SERVICES.filter((service) => service.category === category.slug);
  const lines = [
    "---",
    "slug: " + category.slug,
    "name: " + JSON.stringify(category.name),
    "latin: " + JSON.stringify(category.latin),
    "count: " + services.length,
    "---",
    "",
    "# " + category.name + " (" + category.latin + ")",
    "",
    category.description,
    "",
    "- **Slug:** `" + category.slug + "`",
    "- **Services:** " + services.length,
    "",
    "## Services",
    "",
  ];
  for (const service of services) {
    const doc = docsByServiceId.get(service.id);
    if (!doc) throw new Error("Missing doc for service " + service.id);
    const website = doc.data.website ? " · Website: <" + doc.data.website + ">" : "";
    const artifacts = [...new Set((doc.data.ai_artifacts ?? []).map((artifact) => artifact.type))];
    lines.push(
      "- [" +
        service.nameFa +
        " (" +
        service.name +
        ")](/services/" +
        service.id +
        ".md)" +
        website +
        " · AI artifacts: " +
        (artifacts.length ? artifacts.join(", ") : "none found"),
    );
  }
  return lines.join("\n") + "\n";
}

function renderLlmsTxt(docsByServiceId) {
  const lines = [
    "# Persian Labs Docs",
    "",
    "> دایرکتوری سرویس‌های ایرانی و خروجی‌های آمادهٔ آن‌ها برای LLM: llms.txt، llms-full، OpenAPI، MCP و Agent Skill.",
    "",
    faDigits(SERVICES.length) +
      " سرویس ایرانی با مستندات آماده برای LLM. هر سرویس یک صفحهٔ Markdown در این سایت دارد: /services/<id>.md",
    "",
    "## فهرست سرویس‌ها",
    "",
  ];
  for (const service of SERVICES) {
    const doc = docsByServiceId.get(service.id);
    if (!doc) throw new Error("Missing doc for service " + service.id);
    const data = doc.data;
    lines.push(
      "- [" +
        (data.name_fa || service.nameFa) +
        " (" +
        (data.name || service.name) +
        ")](/services/" +
        service.id +
        ".md) — دسته: " +
        service.category +
        " · وب‌سایت: " +
        (data.website || ""),
    );
    for (const artifact of data.ai_artifacts ?? []) {
      const note = artifact.note ? " — " + artifact.note : "";
      lines.push("  - " + artifact.type + ": " + artifact.url + note);
    }
    (data.local_docs ?? []).forEach((local, index) => {
      const anchor = index === 0 ? "local-documentation" : "local-documentation-" + (index + 1);
      lines.push(
        "  - local_guide: /services/" +
          service.id +
          ".md#" +
          anchor +
          " — " +
          (local.title || local.path),
      );
    });
  }
  lines.push("", "## فهرست دسته‌بندی‌ها", "");
  for (const category of CATEGORIES) {
    const count = SERVICES.filter((service) => service.category === category.slug).length;
    lines.push(
      "- [" +
        category.name +
        " (" +
        category.latin +
        ")](/categories/" +
        category.slug +
        ".md) — " +
        faDigits(count) +
        " سرویس · " +
        category.description,
    );
  }
  lines.push(
    "",
    "## درباره",
    "",
    "این فایل فهرست ماشین‌خوان سرویس‌ها و دسته‌بندی‌های دایرکتوری است. برای هر سرویس و دسته‌بندی، نشانی صفحهٔ Markdown آن و برای سرویس‌ها نشانی خروجی‌های رسمی ارائه‌شده (llms.txt، OpenAPI، MCP و دیگر خروجی‌ها) درج شده است.",
    "",
  );
  return lines.join("\n");
}

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function renderSitemap(docsByServiceId) {
  const entries = [];
  const latest =
    [...docsByServiceId.values()]
      .map((doc) => doc.data.verified_at || "")
      .sort()
      .at(-1) || "";
  entries.push({ loc: SITE_URL + "/", lastmod: latest });
  entries.push({ loc: SITE_URL + "/llms.txt", lastmod: latest });
  for (const category of CATEGORIES) {
    const dates = SERVICES.filter((service) => service.category === category.slug)
      .map((service) => docsByServiceId.get(service.id)?.data.verified_at || "")
      .sort();
    entries.push({
      loc: SITE_URL + "/categories/" + category.slug + ".md",
      lastmod: dates.at(-1) || latest,
    });
  }
  for (const service of SERVICES) {
    entries.push({
      loc: SITE_URL + "/services/" + service.id + ".md",
      lastmod: docsByServiceId.get(service.id)?.data.verified_at || latest,
    });
  }
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ];
  for (const entry of entries) {
    lines.push("  <url>");
    lines.push("    <loc>" + escapeXml(entry.loc) + "</loc>");
    if (entry.lastmod) lines.push("    <lastmod>" + escapeXml(entry.lastmod) + "</lastmod>");
    lines.push("  </url>");
  }
  lines.push("</urlset>", "");
  return lines.join("\n");
}

function renderRobotsTxt() {
  return "User-Agent: *\nAllow: /\n\nSitemap: " + SITE_URL + "/sitemap.xml\n";
}

function main() {
  const docs = loadServiceDocs();
  const serviceIds = new Set(SERVICES.map((service) => service.id));
  const missingDocs = [...serviceIds].filter((id) => !docs.has(id));
  const extraDocs = [...docs.keys()].filter((id) => !serviceIds.has(id));
  if (missingDocs.length) throw new Error("Missing service docs: " + missingDocs.join(", "));
  if (extraDocs.length) throw new Error("Docs without service entry: " + extraDocs.join(", "));

  const servicesDir = join(PUBLIC_DIR, "services");
  const categoriesDir = join(PUBLIC_DIR, "categories");
  rmSync(servicesDir, { recursive: true, force: true });
  rmSync(categoriesDir, { recursive: true, force: true });
  mkdirSync(servicesDir, { recursive: true });
  mkdirSync(categoriesDir, { recursive: true });

  for (const service of SERVICES) {
    const doc = docs.get(service.id);
    writeFileSync(join(servicesDir, service.id + ".md"), renderServicePage(service, doc), "utf8");
  }
  for (const category of CATEGORIES) {
    verifyCategoryCount(category);
    writeFileSync(
      join(categoriesDir, category.slug + ".md"),
      renderCategoryPage(category, docs),
      "utf8",
    );
  }
  writeFileSync(join(PUBLIC_DIR, "sitemap.xml"), renderSitemap(docs), "utf8");
  writeFileSync(join(PUBLIC_DIR, "llms.txt"), renderLlmsTxt(docs), "utf8");
  writeFileSync(join(PUBLIC_DIR, "robots.txt"), renderRobotsTxt(), "utf8");

  console.log(
    "Generated " +
      SERVICES.length +
      " service .md pages, " +
      CATEGORIES.length +
      " category .md pages, sitemap.xml, llms.txt and robots.txt.",
  );
}

function verifyCategoryCount(category) {
  const actual = SERVICES.filter((service) => service.category === category.slug).length;
  if (actual !== category.count)
    throw new Error(
      "Category count mismatch for " + category.slug + ": " + actual + " vs " + category.count,
    );
}

main();
