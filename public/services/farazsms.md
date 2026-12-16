---
id: farazsms
name: FarazSMS
name_fa: "فراز اس ام اس"
aliases: ["IranPayamak", "ایران پیامک"]
category: sms
website: "https://farazsms.com"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: llms_txt
    url: "https://panel.farazsms.com/web-service-llms.txt"
    official: true
    note: "LLM-friendly full web-service reference (28,956 chars). Base URL https://api.iranpayamak.com, Api-Key header, send/pattern-OTP/bulk/phonebook/report methods."
  - type: llms_txt
    url: "https://docs.farazsms.com/llms.txt"
    official: true
    note: "Docs index (1,314 chars); points to the OpenAPI spec and interactive reference."
  - type: openapi
    url: "https://docs.farazsms.com/openapi.json"
    official: true
    note: "OpenAPI 3.1 (181,158 bytes). Complete request/response schemas and error shapes."
  - type: llms_txt
    url: "https://farazsms.com/llms.txt"
    official: true
    note: "Yoast auto-generated page index (6,047 chars). Marketing pages only, not an API contract."
---

# FarazSMS / IranPayamak (فراز اس ام اس / ایران پیامک)

> **Category:** [پیامک](/categories/sms.md) · **Website:** <https://farazsms.com> · **Official:** yes · **Verified:** 2026-12-16

Iranian SMS & OTP gateway. Marketing site is `farazsms.com`; the API/docs brand is **IranPayamak** and the API lives on `api.iranpayamak.com`.

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| llms.txt (API reference) | https://panel.farazsms.com/web-service-llms.txt | Full LLM-friendly reference: auth, conventions, all methods |
| llms.txt (docs index) | https://docs.farazsms.com/llms.txt | Short index; links OpenAPI spec + Scalar UI |
| OpenAPI | https://docs.farazsms.com/openapi.json | OpenAPI 3.1 |
| llms.txt (site) | https://farazsms.com/llms.txt | Yoast page index only (not API docs) |

## API docs
- Interactive reference: https://docs.farazsms.com/ (English: https://docs.farazsms.com/en)
- IranPayamak landing for developers: https://iranpayamak.com/rest-api-key
- Same product family: https://iranpayamak.com (docs.iranpayamak.com returned 502 on 2026-12-16)

## API quick facts
- Base URL: `https://api.iranpayamak.com`
- Auth: `Api-Key: <YOUR_KEY>` header (case-sensitive); key from panel → خدمات و وب‌سرویس → لیست کلیدهای دسترسی
- Example: `POST /ws/v1/sms/simple` with `recipients` or `selectedPhoneBooks`, `line_number`, `text`

## Notes
- `docs.farazsms.com/llms-full.txt` is **not** a real file (returns the Scalar HTML page).
- No MCP server found.
