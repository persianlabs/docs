---
id: sep
name: SEP (Saman Electronic Payment)
name_fa: "سپ (پرداخت الکترونیک سامان)"
aliases: ["SEP", "سپ", "سامان کیش", "Saman Electronic Payment"]
category: payment
website: "https://sep.ir"
official: false
verified_at: "2026-12-16"
ai_artifacts: []
local_docs:
  - path: "guides/SEP-SAMAN.md"
    title: "SEP / Saman Electronic Payment — Internet Payment Gateway integration guide"
    source: "gw-docs/SEP-SAMAN.md (derived from SEP technical guides: IPG v3.6, pg-neo v1.0, multi-account settlement, government purchase v1.1)"
---

# SEP / Saman Electronic Payment (سپ)

Major Iranian PSP (شرکت پرداخت الکترونیک سامان): internet payment gateway (IPG), pg-neo, multi-IBAN settlement, government purchase.

## AI artifacts
**None found** — no llms.txt, no OpenAPI/Swagger JSON, no MCP server.
- `sep.ir/llms.txt` → 404
- Docs page https://www.sep.ir/راهنما-و-مستندات-فنی only offers downloads:
  - https://sep.ir/uploads/1/2026/May/11/IPG_Doc.zip
  - https://sep.ir/uploads/1/2022/May/06/Samplecode-98-04-01.zip

## Local documentation
- **guides/SEP-SAMAN.md** (copied from `gw-docs/SEP-SAMAN.md`) — self-contained integration guide:
  - Currency: **Rial**, integer
  - Token: `POST https://sep.shaparak.ir/onlinepg/onlinepg` with `action=token`, `TerminalId`, `Amount`, `ResNum`, `RedirectUrl`
  - Redirect: `https://sep.shaparak.ir/OnlinePG/OnlinePG` (POST form with Token) or `/OnlinePG/SendToken?token=…`
  - Verify within 30 min; server outbound IP must be whitelisted; callback POST by default

## Notes
- Included only because a local guide already exists in gw-docs; add `llms.txt`/`openapi.json` here if SEP ever publishes them.
