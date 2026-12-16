---
id: irandargah
name: IranDargah
name_fa: "ایران‌درگاه"
aliases: ["IranDargah", "ایران درگاه"]
category: payment
website: "https://irandargah.com"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: mcp
    url: "https://partner-api.irandargah.com/mcp"
    official: true
    note: "Official MCP server (Streamable HTTP; POST; GET returns 405 JSON-RPC 'Method not allowed.'). Auth token env in docs: IRANDARGAH_MCP_TOKEN. Setup sections for Claude Desktop/Cursor, Claude Code, Codex, VS Code Copilot in docs.irandargah.com."
---

# IranDargah (ایران‌درگاه)

> **Category:** [پرداخت](/categories/payment.md) · **Website:** <https://irandargah.com> · **Official:** yes · **Verified:** 2026-12-16

Iranian payment gateway (پرداخت‌یار رسمی شاپرک) with an official MCP server and SDKs.

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| MCP (official) | https://partner-api.irandargah.com/mcp | Streamable HTTP; token `IRANDARGAH_MCP_TOKEN` |
| MCP docs | https://docs.irandargah.com/ (section «اتصال دستیارهای هوش مصنوعی (MCP)») | Claude Desktop, Cursor, Claude Code, Codex, VS Code |
| SDK registry | https://packages.irandargah.com/ | Official SDKs: Node.js, PHP/Laravel, Python, .NET, Java, Go |

## API docs
- https://docs.irandargah.com/ (Persian; interactive reference, idempotency, request signing, error codes)
- https://irandargah.com/developers/
- Auth: Bearer token with `idg_live_` / `idg_test_` prefixes

## Notes
- No llms.txt / OpenAPI JSON found (`docs.irandargah.com/llms.txt`, `/openapi.json` = 404; `partner-api.irandargah.com/openapi.json` = JSON 404).
- Changelog mentions v2.3 "سرور MCP برای دستیارهای هوش مصنوعی", v2.3.1 "اتصال MCP از Codex و VS Code".
