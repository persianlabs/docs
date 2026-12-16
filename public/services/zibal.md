---
id: zibal
name: Zibal
name_fa: "زیبال"
aliases: ["Zibal"]
category: payment
website: "https://zibal.ir"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: llms_txt
    url: "https://zibal.ir/llms.txt"
    official: true
    note: "10,076 chars, Persian. Product facts, fees, docs links, API hint (POST https://gateway.zibal.ir/v1/request)."
  - type: agent_skill
    url: "https://github.com/zibalco/zibal-payment-skill"
    official: true
    note: "Official agent skill for the payment gateway. Install: npx skills add zibalco/zibal-payment-skill (env ZIBAL_MERCHANT). Ships Express, Next.js, Laravel, Django, FastAPI samples."
  - type: agent_skill
    url: "https://github.com/zibalco/zibal-ebank-skill"
    official: true
    note: "Official agent skill for corporate banking (transfers, balance, statements). Install: npx skills add zibalco/zibal-ebank-skill (API token from panel)."
  - type: mcp
    url: "https://mcp.mcpservers.ir/mcp"
    official: false
    note: "Third-party MCP wrapper by MCPServers.ir (provider: MCPServers, not Zibal). Listing: https://mcpservers.ir/servers/zibal — zibal_request_payment, zibal_verify_payment, zibal_inquire_payment, wallets, reports, settlements, refunds."
---

# Zibal (زیبال)

> **Category:** [پرداخت](/categories/payment.md) · **Website:** <https://zibal.ir> · **Official:** yes · **Verified:** 2026-12-16

Iranian payment gateway (پرداخت‌یار رسمی under Central Bank / Shaparak), corporate banking, and Zohal inquiry services.

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| llms.txt | https://zibal.ir/llms.txt | Persian product/guide index for LLMs |
| Agent skill (IPG) | https://github.com/zibalco/zibal-payment-skill | `npx skills add zibalco/zibal-payment-skill` |
| Agent skill (ebank) | https://github.com/zibalco/zibal-ebank-skill | `npx skills add zibalco/zibal-ebank-skill` |
| AI tools hub | https://help.zibal.ir/ai/ | Lists both skills (developer: Zibal) |
| MCP (third-party) | https://mcpservers.ir/servers/zibal | Community wrapper, not official |

## API docs
- https://help.zibal.ir/ (help center)
- https://help.zibal.ir/ipg/ (payment gateway API)
- https://help.zibal.ir/ebank/ (corporate banking API)
- https://help.zibal.ir/platform/ (platform API)
- https://help.zibal.ir/samples/ (plugins & code samples)
- Quick endpoint from llms.txt: `POST https://gateway.zibal.ir/v1/request` with `merchant`, `amount`, `callbackUrl`

## Notes
- No official MCP server or OpenAPI JSON found (third-party MCP wrapper exists via MCPServers.ir).
- Skill setup: after install, set `ZIBAL_MERCHANT`; test merchant value is `zibal`.
