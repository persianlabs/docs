#!/usr/bin/env node

import { readdirSync, readFileSync } from "node:fs";
import { extname, join, relative } from "node:path";

const ROOT = process.cwd();
const ROOTS = [join(ROOT, "src"), join(ROOT, "lint"), join(ROOT, "scripts")];
const EXTENSIONS = new Set([".js", ".jsx", ".ts", ".tsx", ".mjs", ".cjs", ".mts", ".cts"]);
const IGNORED = new Set([
  "node_modules",
  ".next",
  ".turbo",
  "dist",
  "coverage",
  "test-results",
  "playwright-report",
  "blob-report",
]);
const DIRECTIVES = new Set(["oxlint-disable", "oxlint-disable-line", "oxlint-disable-next-line"]);
const RULE_NAME = /^(?:@[a-z0-9][a-z0-9._-]*\/)?[a-z0-9][a-z0-9._-]*(?:\/[a-z0-9][a-z0-9._-]*)?$/i;
const problems = [];
const approved = [];

function collectFiles(directory) {
  return readdirSync(directory, { withFileTypes: true })
    .flatMap((entry) => {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) return IGNORED.has(entry.name) ? [] : collectFiles(path);
      return entry.isFile() && EXTENSIONS.has(extname(entry.name).toLowerCase()) ? [path] : [];
    })
    .sort();
}

function commentsOf(source) {
  const comments = [];
  let quote = null;
  let escaped = false;
  let block = false;
  const lines = source.split("\n");
  for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
    const line = lines[lineIndex];
    let index = 0;
    while (index < line.length) {
      if (block) {
        const end = line.indexOf("*/", index);
        if (end === -1) {
          comments.push({ line: lineIndex + 1, text: line.slice(index) });
          index = line.length;
        } else {
          comments.push({ line: lineIndex + 1, text: line.slice(index, end + 2) });
          index = end + 2;
          block = false;
        }
        continue;
      }
      const char = line[index];
      const next = line[index + 1];
      if (quote) {
        if (escaped) escaped = false;
        else if (char === "\\") escaped = true;
        else if (char === quote) quote = null;
        index += 1;
        continue;
      }
      if (char === "'" || char === '"' || char === "`") {
        quote = char;
        index += 1;
        continue;
      }
      if (char === "/" && next === "/") {
        comments.push({ line: lineIndex + 1, text: line.slice(index) });
        break;
      }
      if (char === "/" && next === "*") {
        block = true;
        index += 2;
        continue;
      }
      index += 1;
    }
    quote = null;
  }
  return comments;
}

const files = ROOTS.flatMap(collectFiles);
for (const file of files) {
  const source = readFileSync(file, "utf8");
  for (const comment of commentsOf(source)) {
    const body = comment.text.startsWith("//") ? comment.text.slice(2) : comment.text.slice(2, -2);
    const match = body.trim().match(/^(oxlint-disable[\w-]*)([\s\S]*)$/);
    if (!match) continue;
    const [, directive, tail] = match;
    const location = `${relative(ROOT, file).replaceAll("\\", "/")}:${comment.line}`;
    if (!DIRECTIVES.has(directive)) {
      problems.push(`${location}: unknown Oxlint directive ${directive}`);
      continue;
    }
    const separator = tail.match(/(?:^|\s)--(?:\s+|$)/);
    if (!separator) {
      problems.push(`${location}: ${directive} must name rules and include -- <reason>`);
      continue;
    }
    const rules = tail
      .slice(0, separator.index)
      .trim()
      .split(",")
      .map((rule) => rule.trim());
    const reason = tail
      .slice(separator.index + separator[0].length)
      .trim()
      .replace(/\s+/g, " ");
    if (!rules[0] || rules.some((rule) => rule === "all" || !RULE_NAME.test(rule))) {
      problems.push(`${location}: ${directive} must name valid rules before --`);
      continue;
    }
    if (!reason) {
      problems.push(`${location}: ${directive} must include a non-empty reason after --`);
      continue;
    }
    approved.push({ location, directive, rules, reason });
  }
}

console.log(`Oxlint suppression audit scanned ${files.length} product source files.`);
for (const item of approved) {
  console.log(`  ${item.location} | ${item.directive} | ${item.rules.join(", ")} | ${item.reason}`);
}
if (problems.length) {
  for (const problem of problems) console.error(`  - ${problem}`);
  console.error(`\nSuppression audit failed with ${problems.length} malformed directive(s).`);
  process.exit(1);
}
console.log(`Suppression audit passed: ${approved.length} approved suppression(s).`);
