---
id: asanak
name: Asanak
name_fa: "آسانک"
aliases: ["Asanak"]
category: sms
website: "https://asanak.com"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: openapi
    url: "https://sms.asanak.ir/swagger"
    official: true
    note: "Swagger UI, linked from the official API docs. HTTP 403 (Cloudflare) from the check IP; probable JSON spec at https://sms.asanak.ir/swagger/v1/swagger.json (not fetched)."
---

# Asanak (آسانک)

> **Category:** [پیامک](/categories/sms.md) · **Website:** <https://asanak.com> · **Official:** yes · **Verified:** 2026-12-16

Iranian SMS panel/API: single, bulk, P2P, scheduled, template, OTP.

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| Swagger UI | https://sms.asanak.ir/swagger | Linked from official docs; spec JSON not directly verified (403 from check IP) |

## API docs
- https://asanak.com/api-docs/sms/single
- https://asanak.com/api-docs/sms (list: single, multiple, p2p, scheduled, template-send, msg-status, push)
- https://www.asanak.com/services/وب-سرویس-ارسال-پیامک-api/

## Notes
- API base in docs: `https://sms.asanak.ir/webservice/v2rest/` (e.g. `/sendsms`).
- No llms.txt or MCP server found.
