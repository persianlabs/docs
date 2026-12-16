<p align="center">
  <a href="https://docs.persian-labs.ir">
    <img src="./public/og-image.png" alt="Persian Labs Docs preview" width="640" />
  </a>
</p>

<h1 align="center">PersianLabs/docs</h1>

<p align="center">
  AI-ready documentation for Iranian services: one static home page, a Markdown page for every service and category, and machine-readable indexes for agents.
</p>

<p align="center">
  <a href="https://github.com/persianlabs/docs"><img src="https://www.shieldcn.dev/github/stars/taymakz/skills.svg?variant=secondary&size=xs&theme=zinc" alt="GitHub Stars" /></a>
  <a href="https://x.com/taymakz"><img src="https://www.shieldcn.dev/x/follow/taymakz.svg?variant=branded&size=xs&theme=zinc" alt="Follow taymakz on X" /></a>
</p>

<p align="center">
  <a href="https://docs.persian-labs.ir">Docs</a>
  ·
  <a href="https://docs.persian-labs.ir/llms.txt">llms.txt</a>
  ·
  <a href="https://docs.persian-labs.ir/sitemap.xml">sitemap.xml</a>
</p>

## What is PersianLabs/docs?

PersianLabs/docs is the documentation directory for Iranian services and their AI-ready artifacts — `llms.txt`, `llms-full`, OpenAPI, MCP and agent skills. It has **one HTML page** at `/`; every service, category and search result links to a static Markdown document instead of a client-rendered inner page.

The site is built for agents first: plain Markdown URLs, a machine index at `/llms.txt`, a full URL list at `/sitemap.xml`, structured frontmatter on every service, and a production home page with no framework client runtime.

## For AI agents

| Resource | URL |
| --- | --- |
| Full index | https://docs.persian-labs.ir/llms.txt |
| URL map | https://docs.persian-labs.ir/sitemap.xml |
| Service document | https://docs.persian-labs.ir/services/<id>.md |
| Category document | https://docs.persian-labs.ir/categories/<slug>.md |

- Service docs include YAML frontmatter (`id`, `name`, `name_fa`, `aliases`, `category`, `website`, `official`, `verified_at`, `ai_artifacts`, optional `local_docs`), an AI artifacts section, docs links, API notes and full local guides where available (`/services/sep.md`, `/services/payping.md`).
- Category docs list only the services in that category.
- Other routes (`/services`, `/categories`, etc.) do not exist as HTML pages and return 404.
- Search results render provider logos as hotlinked remote images from each provider's website with a monogram fallback; no logo files are downloaded.

## Completed services

**55 services** across **10 categories** are published. Each service has a live Markdown page at `/services/<id>.md`; each category has a page at `/categories/<slug>.md`.

| Category | Services |
| --- | --- |
| **پیامک** (`sms`, 20) | [`ariaservice`](https://docs.persian-labs.ir/services/ariaservice.md), [`asanak`](https://docs.persian-labs.ir/services/asanak.md), [`onlinepayamak`](https://docs.persian-labs.ir/services/onlinepayamak.md), [`smsip`](https://docs.persian-labs.ir/services/smsip.md), [`sms-ir`](https://docs.persian-labs.ir/services/sms-ir.md), [`otpy`](https://docs.persian-labs.ir/services/otpy.md), [`irnoti`](https://docs.persian-labs.ir/services/irnoti.md), [`behinsms`](https://docs.persian-labs.ir/services/behinsms.md), [`parsgreen`](https://docs.persian-labs.ir/services/parsgreen.md), [`payam-resan`](https://docs.persian-labs.ir/services/payam-resan.md), [`sunwaysms`](https://docs.persian-labs.ir/services/sunwaysms.md), [`farazsms`](https://docs.persian-labs.ir/services/farazsms.md), [`free-sms`](https://docs.persian-labs.ir/services/free-sms.md), [`ghasedak`](https://docs.persian-labs.ir/services/ghasedak.md), [`kavenegar`](https://docs.persian-labs.ir/services/kavenegar.md), [`candoosms`](https://docs.persian-labs.ir/services/candoosms.md), [`limosms`](https://docs.persian-labs.ir/services/limosms.md), [`moonpayamak`](https://docs.persian-labs.ir/services/moonpayamak.md), [`maxsms`](https://docs.persian-labs.ir/services/maxsms.md), [`novinmsg`](https://docs.persian-labs.ir/services/novinmsg.md) |
| **پرداخت** (`payment`, 10) | [`abangateway`](https://docs.persian-labs.ir/services/abangateway.md), [`irandargah`](https://docs.persian-labs.ir/services/irandargah.md), [`bazaarpay`](https://docs.persian-labs.ir/services/bazaarpay.md), [`payping`](https://docs.persian-labs.ir/services/payping.md), [`tabapay`](https://docs.persian-labs.ir/services/tabapay.md), [`zarinpal`](https://docs.persian-labs.ir/services/zarinpal.md), [`zibal`](https://docs.persian-labs.ir/services/zibal.md), [`sep`](https://docs.persian-labs.ir/services/sep.md), [`sepal`](https://docs.persian-labs.ir/services/sepal.md), [`variza`](https://docs.persian-labs.ir/services/variza.md) |
| **هوش مصنوعی** (`ai`, 10) | [`avalai`](https://docs.persian-labs.ir/services/avalai.md), [`boxapi`](https://docs.persian-labs.ir/services/boxapi.md), [`gfwapi`](https://docs.persian-labs.ir/services/gfwapi.md), [`deepfa`](https://docs.persian-labs.ir/services/deepfa.md), [`zharf`](https://docs.persian-labs.ir/services/zharf.md), [`gapgpt`](https://docs.persian-labs.ir/services/gapgpt.md), [`netarz`](https://docs.persian-labs.ir/services/netarz.md), [`1xai`](https://docs.persian-labs.ir/services/1xai.md), [`hooshi`](https://docs.persian-labs.ir/services/hooshi.md), [`hibana`](https://docs.persian-labs.ir/services/hibana.md) |
| **ابر** (`cloud`, 4) | [`arvancloud`](https://docs.persian-labs.ir/services/arvancloud.md), [`iranserver`](https://docs.persian-labs.ir/services/iranserver.md), [`liara`](https://docs.persian-labs.ir/services/liara.md), [`hamravesh`](https://docs.persian-labs.ir/services/hamravesh.md) |
| **هویت** (`identity`, 3) | [`elemza`](https://docs.persian-labs.ir/services/elemza.md), [`api-ir`](https://docs.persian-labs.ir/services/api-ir.md), [`finnotech`](https://docs.persian-labs.ir/services/finnotech.md) |
| **رمزارز** (`crypto`, 3) | [`arzdigital`](https://docs.persian-labs.ir/services/arzdigital.md), [`nobitex`](https://docs.persian-labs.ir/services/nobitex.md), [`wallex`](https://docs.persian-labs.ir/services/wallex.md) |
| **پیام‌رسان** (`messaging`, 2) | [`bale`](https://docs.persian-labs.ir/services/bale.md), [`uniom`](https://docs.persian-labs.ir/services/uniom.md) |
| **فروشگاهی** (`ecommerce`, 1) | [`jabama`](https://docs.persian-labs.ir/services/jabama.md) |
| **حمل‌ونقل** (`logistics`, 1) | [`tipax`](https://docs.persian-labs.ir/services/tipax.md) |
| **نقشه** (`map`, 1) | [`neshan`](https://docs.persian-labs.ir/services/neshan.md) |

## Add or update a service

### 1. Write the research doc

Create or update `docs/<category>-service/<id>.md`. The filename must match the service `id`, and `category` must match the slug in `src/data/categories.ts`.

```md
---
id: zarinpal
name: ZarinPal
name_fa: "زرین‌پال"
aliases: ["ZarinPal", "زرین پال"]
category: payment
website: "https://www.zarinpal.com"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: mcp
    url: "https://www.zarinpal.com/docs/mcp"
    official: true
    note: "Official MCP endpoint and setup notes."
# optional local guide inside docs/<category>-service/guides/
# local_docs:
#   - path: "guides/<guide>.md"
#     title: "Integration guide"
#     source: "Where the local guide came from"
---

# ZarinPal (زرین‌پال)

Short description, AI artifacts table, API docs links and notes.
```

- `ai_artifacts[].type` is one of `llms_txt`, `llms_full`, `openapi`, `mcp`, `agent_skill`.
- Local guides live next to the doc under `docs/<category>-service/guides/`; the generator embeds the full guide at the end of the service `.md`.
- Do not duplicate downloaded logo files; store only the provider logo URL (see step 3).

### 2. Update the data

- Add or edit the service in `src/data/services.ts` (`id`, `name`, `nameFa`, `aliases`, `category`, `official`, `artifacts`).
- If adding/removing a service, update the category `count` in `src/data/categories.ts` (the generator validates every count).
- Add the provider logo image URL to `src/data/logos.ts`. Link the image from the provider's site; do not download it. If no logo URL is available, leave it out and the monogram fallback stays.
- Optional: add a brand mark in `src/icons/brands*.tsx` and register it in `src/components/brand-marks.ts` if the service should appear in the hero floating marks or popular chips.

### 3. Regenerate and check

```bash
pnpm generate:md
pnpm format
pnpm typecheck
pnpm lint
pnpm build
```

`pnpm generate:md` writes `public/services/<id>.md`, `public/categories/<slug>.md`, `public/llms.txt`, `public/sitemap.xml` and `public/robots.txt`. Commit the generated files with the source changes.

## Pull request checklist

- [ ] Service doc exists under `docs/<category>-service/<id>.md` with valid frontmatter and body.
- [ ] `src/data/services.ts` matches the doc `id` and `category`; `src/data/categories.ts` counts are updated.
- [ ] All artifact URLs and local guide paths are valid; `official` flags are accurate; `verified_at` is updated.
- [ ] Logo URL added to `src/data/logos.ts` as a hotlink (no downloaded logo assets).
- [ ] `pnpm generate:md` was run and generated `public/` changes are included.
- [ ] Completed-services table above is updated when adding or removing a service.
- [ ] `pnpm format`, `pnpm typecheck`, `pnpm lint` and `pnpm build` pass.
- [ ] No new HTML inner pages or routes were added; `/` remains the only HTML page.

Full agent workflow and PR body format: [AGENTS.md](./AGENTS.md) and [`.github/pull_request_template.md`](./.github/pull_request_template.md).

## Run locally

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Development server (Turbopack). |
| `pnpm generate:md` | Regenerate service/category `.md` pages, `public/llms.txt`, `public/sitemap.xml` and `public/robots.txt` from `docs/` and `src/data/`. |
| `pnpm build` | Run the generator, build Next.js, then optimize the prerendered home into the production static shell. |
| `pnpm start` | Serve the production build. |
| `pnpm typecheck` | TypeScript 7 (`tsgo`). |
| `pnpm lint` | Oxlint (regular + type-aware), Stylelint and the suppression audit. |
| `pnpm format` / `pnpm format:write` | Oxfmt check / write. |

Set `SITE_URL` (or `NEXT_PUBLIC_SITE_URL`) at build time to override the default `https://docs.persian-labs.ir` used by metadata, `llms.txt`, `sitemap.xml` and `robots.txt`.

## Project structure

| Path | What it is |
| --- | --- |
| `src/app` | Root layout metadata/SEO, single home page, global reset and static-search styles. |
| `src/components` | Header, hero shell, search field/results, ScrollArea dropdown, theme toggle, brand-mark maps and floating icons. |
| `src/data` | Categories, services, search logic and hotlinked logo URLs. |
| `src/icons` | Persian Labs mark, social/utility icons and provider brand marks (mono + full color). |
| `src/primitives` | `IconButton` and the vertical UIX Pro `ScrollArea` wrapper. |
| `src/styles` | Semantic color/radius/shadow/spacing/typography tokens and the Vazirmatn font. |
| `docs` | Provider research notes and local integration guides — source for generated Markdown. |
| `scripts` | `generate-agent-files.mjs`, `optimize-static-home.mjs`, `home-enhancer.js` and the lint audit. |
| `public/services`, `public/categories` | Generated Markdown pages. |
| `public/llms.txt`, `public/sitemap.xml`, `public/robots.txt` | Generated discovery files. |
| `public/og-image.png` | Open Graph / Twitter card image. |

## Deployment

```bash
pnpm build
pnpm start
```

The default production domain is `https://docs.persian-labs.ir`. Override it with `SITE_URL` or `NEXT_PUBLIC_SITE_URL` at build time if needed. `pnpm build` strips the framework runtime from the prerendered home and injects the small inline search/theme enhancer; keep using `pnpm build` for production rather than serving a dev build.

Vercel Web Analytics is wired with `@vercel/analytics` (`<Analytics />` in `src/app/layout.tsx`). Because the optimized home strips the Next.js runtime, `scripts/optimize-static-home.mjs` emits the equivalent static `/_vercel/insights/script.js` loader when `VERCEL=1` (set automatically on Vercel builds). Enable **Web Analytics** for the Vercel project; no environment variables are required.
