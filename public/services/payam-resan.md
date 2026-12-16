---
id: payam-resan
name: Payam Resan
name_fa: "پیام رسان"
aliases: ["PayamResan", "پیام‌رسان"]
category: sms
website: "https://payam-resan.com"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: openapi
    url: "https://api.sms-webservice.com/api/V3/swagger.json"
    official: true
    note: "OpenAPI 3.0.0, title 'راهنمای وب‌سرویس پیامک V3', 82,788 bytes, 11 paths (/api/V3/Send, /SendBulk, /SendMultiple, /SendTokenSingle, …). Sandbox: replace /api/V3 with /api/V3SandBox. Swagger UI: http://api.sms-webservice.com/swagger/ui/index"
---

# Payam Resan (پیام رسان)

> **Category:** [پیامک](/categories/sms.md) · **Website:** <https://payam-resan.com> · **Official:** yes · **Verified:** 2026-12-16

Iranian bulk SMS panel (phone 021-74912); corporate/developer branding uses the `sms-webservice.com` domain.

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| OpenAPI | https://api.sms-webservice.com/api/V3/swagger.json | OpenAPI 3.0.0, 11 paths |
| Swagger UI | http://api.sms-webservice.com/swagger/ui/index | Interactive |

## API docs
- https://doc.sms-webservice.com/ (official documentation site; phone 02174912 matches Payam Resan)
- https://docs.payam-resan.com/ (newer docs, Astro)
- https://payam-resan.com/web-service/

## Notes
- API host: `api.sms-webservice.com`; V3 error codes differ from V4.
- No llms.txt or MCP server found.
