---
id: bale
name: Bale
name_fa: "بله"
aliases: ["Bale", "بازو", "Bale Bot API"]
category: messaging
website: "https://bale.ai"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: openapi
    url: "https://tapi.bale.ai/swagger/swagger.json"
    official: true
    note: "Swagger 2.0 JSON, title 'Bale bot API', 21 paths, host tapi.bale.ai (65,065 bytes). Telegram-Bot-API-style endpoints: /bot{token}/sendMessage, getUpdates, setWebhook, sendPhoto, sendDocument, sendInvoice, …"
---

# Bale (بله)

> **Category:** [پیام‌رسان](/categories/messaging.md) · **Website:** <https://bale.ai> · **Official:** yes · **Verified:** 2026-12-16

Iranian messenger / super-app (bale.ai / ble.ir) with a Telegram-Bot-API-compatible bot platform called **بازو (Bale Bot API)** and a mini-app platform.

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| OpenAPI (Swagger 2.0) | https://tapi.bale.ai/swagger/swagger.json | "Bale bot API", 21 paths, host `tapi.bale.ai` |

## Docs
- https://docs.bale.ai/ — official docs (Nextra): بازو bot API, mini-app, Safir, bulk messaging service, markdown formatting, links, courses
- https://tapi.bale.ai/docs — Bale Bot developers API reference
- https://ble.ir/botfather — BotFather
- https://ble.ir/supportbot

## Notes
- **No llms.txt / MCP found** on Bale domains (`docs.bale.ai/llms.txt`, `tapi.bale.ai/llms.txt`, `bale.ai/llms.txt` = 404). The machine-readable artifact is the Swagger 2.0 JSON above.
- Community MCP servers (unofficial, wrap the official Bot API): `sepehr071/bale-mcp`, `NabuxAi/bale-mcp`.
- API is Telegram-Bot-API style: base host `https://tapi.bale.ai`, token in path `/bot{token}/...`.
