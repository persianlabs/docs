---
id: variza
name: Variza
name_fa: "واریزا"
aliases: ["Variza", "واریزا"]
category: payment
website: "https://variza.ir"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: llms_txt
    url: "https://variza.ir/llms.txt"
    official: true
    note: "7,591 chars. Persian; how it works, plans/pricing, developer docs links, API + webhook details."
---

# Variza (واریزا)

> **Category:** [پرداخت](/categories/payment.md) · **Website:** <https://variza.ir> · **Official:** yes · **Verified:** 2026-12-16

Iranian **card-to-card gateway with automatic confirmation** for businesses: seller creates a payment link, buyer card-transfers, the seller's phone app reads the bank SMS and Variza auto-confirms.

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| llms.txt | https://variza.ir/llms.txt | Overview + plans + API/Webhook summary |

## Docs
- https://variza.ir/developers (API & webhook docs)
- `POST /api/v1/pay` with Bearer token; signed `payment.paid` webhook; official PHP SDK; multi-gateway accounts with per-gateway API keys/callbacks

## Notes
- No OpenAPI JSON or MCP server found (`variza.ir/openapi.json`, `/llms-full.txt` = 404).
