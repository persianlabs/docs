<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# Persian Labs Docs — Agent Guide

Read `README.md` first. This file covers the rules and the PR workflow for agents.

## Project rules

- `/` is the **only HTML page**. Every service, category and search result links to a static `.md` file. Do not add React inner pages or new HTML routes.
- `docs/` is the source of truth for generated content. **Do not delete it.** `scripts/generate-agent-files.mjs` reads `docs/*/*.md` (and local guides under `docs/<category>-service/guides/`) to generate `public/services/<id>.md`, `public/categories/<slug>.md`, `public/llms.txt`, `public/sitemap.xml` and `public/robots.txt`.
- Provider logos are **hotlinked remote URLs** in `src/data/logos.ts`. Never download logo files or commit local copies. Missing or failed images fall back to the monogram.
- Keep the repo minimal: no unused dependencies, tokens, styles, components, icons or local assets.
- Production is `pnpm build` + `pnpm start`. `pnpm build` runs `generate-agent-files.mjs`, Next build, then `optimize-static-home.mjs` (strips framework JS from the prerendered home and injects `scripts/home-enhancer.js`).
- Vercel Web Analytics uses `<Analytics />` from `@vercel/analytics/next` in `src/app/layout.tsx`. Since the optimized home has no Next.js runtime, `scripts/optimize-static-home.mjs` emits the static `/_vercel/insights/script.js` loader for Vercel builds (`VERCEL=1`). Keep both paths in sync.
- Default production URL is `https://docs.persian-labs.ir`. Override with `SITE_URL` or `NEXT_PUBLIC_SITE_URL` at build time when needed.
- The only kept agent skill is `.agents/skills/workspace/open-pr/SKILL.md`. Do not re-add other skills.

## Commands

```bash
pnpm install        # install dependencies
pnpm dev            # local dev server (http://localhost:3000)
pnpm generate:md    # regenerate all service/category .md files and indexes
pnpm format         # Oxfmt check
pnpm format:write   # Oxfmt write
pnpm typecheck      # TypeScript 7 (tsgo)
pnpm lint           # Oxlint + Stylelint + lint-suppression audit
pnpm build          # generate + Next build + production static optimization
pnpm start          # serve production build
```

Run `pnpm format`, `pnpm typecheck`, `pnpm lint` and `pnpm build` before opening a PR. For docs/data changes, run `pnpm generate:md` first and include the generated `public/` files in the commit.

## Add or update a service

1. Create or edit `docs/<category>-service/<id>.md`.
   - Required frontmatter: `id`, `name`, `name_fa`, `aliases`, `category`, `website`, `official`, `verified_at`, `ai_artifacts`.
   - `id` must match the filename; `category` must be a slug from `src/data/categories.ts` (`sms`, `payment`, `ai`, `cloud`, `identity`, `crypto`, `messaging`, `ecommerce`, `logistics`, `map`).
   - `ai_artifacts[].type` is `llms_txt`, `llms_full`, `openapi`, `mcp` or `agent_skill`.
   - Optional `local_docs` points to a Markdown guide in `docs/<category>-service/guides/`; the generator embeds the full guide at the end of the service `.md`.
2. Update `src/data/services.ts` to match the doc. Update the category `count` in `src/data/categories.ts` when adding or removing a service; the generator validates counts.
3. Add the provider's logo image URL to `src/data/logos.ts` — link it from their website, do not download it. Leave it out to keep the monogram fallback.
4. Optional: add a brand mark in `src/icons/brands*.tsx` and `src/components/brand-marks.ts` only if it is shown in the hero marks/chips.
5. Run `pnpm generate:md`, update the completed-services table in `README.md`, then run all checks.

## Opening a pull request

The PR workflow is also available as the kept skill `.agents/skills/workspace/open-pr/SKILL.md`.

### Rules

- Always open a **draft PR** unless the user explicitly asks for ready-for-review.
- Never merge, never request reviews, never add labels or assignees the user did not ask for.
- Stop and fix failures before opening a PR. If a check cannot be fixed, report `Failed` with the reason; do not open over red checks.
- If a PR already exists for the branch, update it with `gh pr edit`; never open a duplicate.
- Keep secrets, `.env` values, tokens and paths outside the repo out of the PR body and diff.
- Repo: `https://github.com/persianlabs/docs`; base branch: `main`.

### Steps

```bash
git fetch origin main
git switch -c docs/<service-id>        # or fix/<topic> or feat/<topic>
git add <changed files>
git commit -m "docs(payment): add <service>"
git push -u origin docs/<service-id>
```

Fill `.github/pull_request_template.md` from the diff, save it to a temporary file outside the repo, then open the draft PR:

```bash
gh pr create --draft --base main --head docs/<service-id> \
  --title "docs(payment): add <service>" \
  --body-file "$TEMP/pr-body.md"
```

If the branch already has an open PR:

```bash
gh pr edit <number> --title "<updated title>" --body-file "$TEMP/pr-body.md"
```

### PR title format

- Service docs: `docs(<category>): add <service-id>` or `docs(<category>): update <service-id>`
- UI/search/design: `fix(search): <what changed>` or `feat(ui): <what changed>`
- Repo chores: `chore: <what changed>`

### PR body format

```markdown
## Summary
<!-- One or two sentences: what changed and why. -->

## Changes
- 

## Service / docs
<!-- Fill for service/category changes, otherwise write N/A. -->
- Service ID:
- Category:
- Website:
- AI artifacts checked:
- Local guide:
- Logo URL (hotlinked only):

## Verification
- [ ] `pnpm generate:md` (for docs/data changes)
- [ ] `pnpm format`
- [ ] `pnpm typecheck`
- [ ] `pnpm lint`
- [ ] `pnpm build`
- [ ] Checked home, search dropdown and generated `.md` URLs (UI/docs changes)

## Reviewer notes
<!-- What to review first, tradeoffs, or anything not verified. -->
```

### Before opening, verify

- [ ] Service doc/source in `docs/` is updated; generated `public/` files are committed.
- [ ] `src/data/services.ts`, `categories.ts` counts and `logos.ts` match; README completed-services table updated when needed.
- [ ] No new HTML route/page was added; `/` stays the only HTML page.
- [ ] No downloaded logo assets, scratch files, `.next/`, `node_modules/` or logs are staged.
- [ ] All four checks above pass.

### Reply after opening

```text
Done
<what shipped in one line>
<the one thing a reviewer should look at first>
PR link: <url>
```

Use `Failed` instead of `Done` when a check or review step fails, and explain why in the second line. Omit the PR line only when no PR exists.
