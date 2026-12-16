---
id: sms-ir
name: SMS.ir
name_fa: "اس ام اس دات آی آر (ایده پردازان)"
aliases: ["SMS.ir", "ایده پردازان", "Idehpardazan"]
category: sms
website: "https://sms.ir"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: openapi
    url: "https://api.sms.ir/swagger/v1/swagger.json"
    official: true
    note: "OpenAPI 3.0.4, title 'sms.ir لیست وب سرویس های سامانه پیامک', 50,420 bytes, 17 paths, servers https://api.sms.ir. Swagger UI: https://api.sms.ir/swagger/index.html"
  - type: mcp
    url: "https://mcp.sms.ir/v1"
    official: true
    note: "Official MCP server on sms.ir domain. OAuth 2.0 + SMS.ir API key. Landing: https://mcp.sms.ir/ ; token: https://mcp.sms.ir/connect/token ; discovery: https://mcp.sms.ir/.well-known/openid-configuration"
  - type: mcp
    url: "https://github.com/ali-toghiani/sms-ir-mcp"
    official: false
    note: "Community Python MCP server (env SMSIR_API_KEY; SMSIR_ALLOW_SEND); listed on mcpfarsi.ir/servers/sms-ir"
---

# SMS.ir (ایده پردازان)

> **Category:** [پیامک](/categories/sms.md) · **Website:** <https://sms.ir> · **Official:** yes · **Verified:** 2026-12-16

One of Iran's largest SMS panels: bulk/ads, OTP, service lines, plugins.

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| OpenAPI | https://api.sms.ir/swagger/v1/swagger.json | OpenAPI 3.0.4 (paths /v1/credit, /v1/line, /v1/receive/*, …) |
| Swagger UI | https://api.sms.ir/swagger/index.html | Interactive |
| MCP (official) | https://mcp.sms.ir/v1 | OAuth 2.0 + API key; hosted on sms.ir domain |
| MCP tools | — | smsir_verify_send, smsir_bulk_send, smsir_like_to_like_send, smsir_get_credit, smsir_get_lines |
| MCP (community) | https://github.com/ali-toghiani/sms-ir-mcp | Python, unofficial |

## API docs
- https://sms.ir/web-service/
- https://sms.ir/rest-api
- https://land.sms.ir/api

## Notes
- **No llms.txt**: `https://sms.ir/llms.txt` returns a 404 page with HTTP 200 — do not use.
- sms.ir itself returned ECONNRESET from the check IP (geo-blocking); api.sms.ir and mcp.sms.ir were reachable.
