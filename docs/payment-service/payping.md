---
id: payping
name: PayPing
name_fa: "پی‌پینگ"
aliases: ["PayPing", "پی پینگ"]
category: payment
website: "https://payping.ir"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: openapi
    url: "https://statics.payping.ir/openapi.json"
    official: true
    note: "OpenAPI 3.0.0, title 'مستندات سرویس‌های پلتفرم مالی پی‌پینگ', version v1-v2-v3, 59 paths, servers https://api.payping.ir/ (272,721 bytes). Rendered via ReDoc at https://docs.payping.ir/"
  - type: mcp
    url: "https://github.com/sepehr071/payping-mcp"
    official: false
    note: "Community MCP server (unofficial; README says so): balance, sales, transactions, customers, products, coupons, invoices, payment links."
local_docs:
  - path: "guides/PAYPING.md"
    title: "PayPing Payment v3 integration guide"
    source: "gw-docs/PAYPING.md (derived from PayPing v1–v3 API material, 2026-08-19)"
---

# PayPing (پی‌پینگ)

Iranian payment gateway and financial platform (payments, invoicing, payment links).

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| OpenAPI | https://statics.payping.ir/openapi.json | OpenAPI 3.0.0, 59 paths, v1/v2/v3 |
| ReDoc UI | https://docs.payping.ir/ | "PayPing API Specification" |
| MCP (community) | https://github.com/sepehr071/payping-mcp | Unofficial PayPing MCP server |
| Local guide | guides/PAYPING.md | v3 hosted-payment flow + callback/verify/reverse |

## API quick facts
- Base URL: `https://api.payping.ir` (server in OpenAPI spec)
- Auth: `Authorization: Bearer <access-token>`
- Key paths: `POST /v3/pay`, `POST /v3/pay/verify`, `POST /v3/pay/reverse`, `/v3/pay/start/{paymentCode}`

## Notes
- No llms.txt found (`payping.ir/llms.txt`, `docs.payping.ir/llms.txt` = 404).
- `api.payping.ir/swagger.json` and `/openapi.json` are 404; the spec lives at `statics.payping.ir/openapi.json`.
- Local guide copied from gw-docs.
