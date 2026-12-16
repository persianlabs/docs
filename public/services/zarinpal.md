---
id: zarinpal
name: ZarinPal
name_fa: "زرین‌پال"
aliases: ["ZarinPal", "زرین پال"]
category: payment
website: "https://www.zarinpal.com"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: mcp
    url: "https://www.zarinpal.com/docs/mcp"
    official: true
    note: "Official ZarinPal docs MCP server (Streamable HTTP, POST only; GET returns 405). No auth/API key needed. Tools: search_docs, get_doc, list_docs, get_error_code."
  - type: mcp
    url: "https://mcp.mcpservers.ir/mcp"
    official: false
    note: "Third-party payment-link MCP wrapper by MCPServers.ir (provider: MCPServers, not ZarinPal). Tools: zarinpal_request_payment, zarinpal_verify_payment. Listing: https://mcpservers.ir/servers/zarinpal"
---

# ZarinPal (زرین‌پال)

> **Category:** [پرداخت](/categories/payment.md) · **Website:** <https://www.zarinpal.com> · **Official:** yes · **Verified:** 2026-12-16

Iran's best-known payment gateway / پرداخت‌یار. Official docs ship an **MCP server** so AI assistants read the live docs instead of guessing.

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| MCP (official) | https://www.zarinpal.com/docs/mcp | Docs MCP, Streamable HTTP (POST), no auth |
| MCP tools | — | search_docs, get_doc, list_docs, get_error_code |
| MCP docs page | https://www.zarinpal.com/docs/mcpDocs/ | Setup guide for Claude Desktop/Cursor/etc. |
| MCP (third-party) | https://mcpservers.ir/servers/zarinpal | Payment-link wrapper via MCPServers.ir router |

## API docs
- https://www.zarinpal.com/docs/
- https://www.zarinpal.com/docs/paymentGateway/
- Blog: https://www.zarinpal.com/blog/ (post: «سرویس MCP زرین‌پال»)

## Notes
- **No llms.txt / OpenAPI found.** `www.zarinpal.com/docs/llms.txt` returns the docs SPA HTML (HTTP 200), not a real llms file; `/llms.txt` is 404.
- Earlier community repo `theYahia/zarinpal-mcp` is no longer available (GitHub 404).
- MCP endpoint verified live: GET → HTTP 405 "Method not allowed. MCP streamable HTTP uses POST."
