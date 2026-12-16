---
id: ghasedak
name: Ghasedak
name_fa: "قاصدک"
aliases: ["Ghasedak"]
category: sms
website: "https://ghasedak.me"
official: false
verified_at: "2026-12-16"
ai_artifacts:
  - type: mcp
    url: "https://github.com/BehdadAbadian/ghasedak-mcp"
    official: false
    note: "Community MCP server (not from Ghasedak). npm: ghasedak-mcp@0.1.0 ; env GHASEDAK_API_KEY. Tools: get_balance, get_delivery_status, send_sms, send_bulk_sms, send_otp. Listed on mcpfarsi.ir/servers/ghasedak"
---

# Ghasedak (قاصدک)

> **Category:** [پیامک](/categories/sms.md) · **Website:** <https://ghasedak.me> · **Official:** no · **Verified:** 2026-12-16

Iranian SMS web service (REST API) — simple, bulk, OTP/pattern, voice.

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| MCP (community) | https://github.com/BehdadAbadian/ghasedak-mcp | `npx -y ghasedak-mcp@0.1.0`, env `GHASEDAK_API_KEY` |

## API docs
- https://ghasedak.me/docs
- https://doc.ghasedak.me/ (redirects to https://my.ghasedaksms.com/docs)
- https://ghasedak.me/

## Notes
- No official llms.txt / OpenAPI / MCP found (`ghasedak.me/llms.txt` is a 404 page).
- ghasedak.me blocked the check IP (ECONNRESET); docs reachable via doc.ghasedak.me.
- Magfa users are being migrated to Ghasedak (per https://ghasedak.me/magfa).
