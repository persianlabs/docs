---
id: irnoti
name: IRNoti
name_fa: "ایران ناتیفیکیشن"
aliases: ["Iran Notification"]
category: sms
website: "https://irnoti.com"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: llms_txt
    url: "https://irnoti.com/llms.txt"
    official: true
    note: "90,561 chars. Full site index/guide written for LLM agents; links per-topic roadmap llms.txt files."
  - type: llms_full
    url: "https://irnoti.com/llms-full.txt"
    official: true
    note: "370,554 chars. Complete docs dump."
  - type: openapi
    url: "https://irnoti.com/openapi.json"
    official: true
    note: "OpenAPI JSON (606,332 bytes); identical at https://irnoti.com/docs/openapi.json."
  - type: mcp
    url: "https://irnoti.com/mcp"
    official: true
    note: "Official MCP endpoint (API-key auth). Info page: https://irnoti.com/mcp-server"
  - type: llms_txt
    url: "https://irnoti.com/roadmap/llms.txt"
    official: true
    note: "Roadmap index for agents. Per-topic files exist, e.g. /roadmap/sms/llms.txt, /roadmap/otp/llms.txt, /roadmap/api/llms.txt, /roadmap/wallet/llms.txt, /roadmap/widget/llms.txt, /roadmap/operator-phone/llms.txt"
---

# IRNoti (ایران ناتیفیکیشن)

> **Category:** [پیامک](/categories/sms.md) · **Website:** <https://irnoti.com> · **Official:** yes · **Verified:** 2026-12-16

Iranian business automation infrastructure: SMS, OTP, pattern templates, voice message, USSD, VoIP, Bale/Telegram bots, smart call operator. Best AI-doc coverage of any Iranian SMS provider.

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| llms.txt | https://irnoti.com/llms.txt | Main agent guide / index |
| llms-full.txt | https://irnoti.com/llms-full.txt | Full documentation dump |
| OpenAPI | https://irnoti.com/openapi.json | Full REST spec (also /docs/openapi.json) |
| MCP | https://irnoti.com/mcp | Official MCP server (GET → 405, POST endpoint) |
| MCP info | https://irnoti.com/mcp-server | Setup page |
| Roadmap llms | https://irnoti.com/roadmap/llms.txt | Per-task guides (sms, otp, api, wallet, widget, operator-phone …) |

## API docs
- https://irnoti.com/docs
- https://irnoti.com/docs/webhooks

## Notes
- Lists SMS, OTP, pattern, voice, USSD, VoIP, bots and more under one API.
