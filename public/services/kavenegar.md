---
id: kavenegar
name: Kavenegar
name_fa: "کاوه نگار"
aliases: ["Kavenegar"]
category: sms
website: "https://kavenegar.com"
official: false
verified_at: "2026-12-16"
ai_artifacts:
  - type: mcp
    url: "https://github.com/theYahia/kavenegar-mcp"
    official: false
    note: "Community MCP server (not from Kavenegar). npm: @theyahia/kavenegar-mcp ; env KAVENEGAR_API_KEY. Tools: send_sms, send_bulk_sms, send_otp, lookup, get_delivery_status, list_outbox, get_balance, get_account_info. Listed on mcpfarsi.ir/servers/kavenegar"
---

# Kavenegar (کاوه نگار)

> **Category:** [پیامک](/categories/sms.md) · **Website:** <https://kavenegar.com> · **Official:** no · **Verified:** 2026-12-16

Major Iranian SMS gateway. **No official AI artifacts found** — included only because of a community MCP server.

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| MCP (community) | https://github.com/theYahia/kavenegar-mcp | `npx -y @theyahia/kavenegar-mcp`, env `KAVENEGAR_API_KEY` |

## API docs
- https://kavenegar.com/rest.html
- https://kavenegar.com/api-پیام-کوتاه.html
- SDKs: https://github.com/kavenegar (Node, Python, PHP, Go, Java, .NET, …)

## Notes
- Checked and not present: `kavenegar.com/llms.txt`, `openapi.json`, `swagger.json` (all 404).
- APIs.io has a third-party "Kavenegar REST API — OpenAPI & Docs" catalog page (not official).
