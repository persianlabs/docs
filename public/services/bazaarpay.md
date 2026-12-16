---
id: bazaarpay
name: BazaarPay
name_fa: "بازارپی"
aliases: ["BazaarPay", "بازار پی"]
category: payment
website: "https://gateway.bazaar-pay.ir"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: llms_txt
    url: "https://gateway.bazaar-pay.ir/llms.txt"
    official: true
    note: "7,794 chars. Overview, docs index, OpenAPI/Postman/catalog links, MCP server details."
  - type: llms_full
    url: "https://gateway.bazaar-pay.ir/llms-full.txt"
    official: true
    note: "79,164 chars. Full service reference (IBAN inquiry, card→IBAN, card inquiry, Shahkar, national-code matching, identity, credit, postal code, Sayad cheque, legal entity, biometric KYC, SMS, digital contracts, …)."
  - type: openapi
    url: "https://gateway.bazaar-pay.ir/api/v1/public/openapi.json"
    official: true
    note: "OpenAPI 3.1.0, title 'مستندات فنی بازارپی', 111 paths, servers https://gateway.bazaar-pay.ir (428,130 bytes)."
  - type: openapi
    url: "https://gateway.bazaar-pay.ir/api/v1/public/control-openapi.json"
    official: true
    note: "OpenAPI 3.0.3, title 'BazaarPay control-plane API', 129 paths (292,583 bytes) — keys, usage, webhooks, batch requests."
  - type: mcp
    url: "https://gateway.bazaar-pay.ir/mcp"
    official: true
    note: "Official MCP server (Streamable HTTP). Header: Authorization: Bearer <apiKey>:<secretKey>. Tools: list_services, describe_endpoint, call_api."
---

# BazaarPay (بازارپی)

> **Category:** [پرداخت](/categories/payment.md) · **Website:** <https://gateway.bazaar-pay.ir> · **Official:** yes · **Verified:** 2026-12-16

Iranian fintech API gateway: one API key for inquiry services (IBAN, card, Shahkar, identity, postal code, Sayad cheque), SMS, digital contracts and biometric KYC; pay per successful request.

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| llms.txt | https://gateway.bazaar-pay.ir/llms.txt | Index + setup basics |
| llms-full.txt | https://gateway.bazaar-pay.ir/llms-full.txt | Full service catalog for LLMs |
| OpenAPI (services) | https://gateway.bazaar-pay.ir/api/v1/public/openapi.json | OpenAPI 3.1, 111 paths |
| OpenAPI (control plane) | https://gateway.bazaar-pay.ir/api/v1/public/control-openapi.json | OpenAPI 3.0.3, 129 paths |
| MCP | https://gateway.bazaar-pay.ir/mcp | Bearer `<apiKey>:<secretKey>`; tools list_services, describe_endpoint, call_api |

## Extra machine-readable files
- Postman collection: https://gateway.bazaar-pay.ir/api/v1/public/postman.json
- Service catalog (JSON, Rial prices): https://gateway.bazaar-pay.ir/api/v1/public/catalog
- Status: https://gateway.bazaar-pay.ir/api/v1/public/status

## Docs
- https://gateway.bazaar-pay.ir/docs (fa) · https://gateway.bazaar-pay.ir/docs/en (en)

## Notes
- This is an inquiry/identity/KYC API gateway (not a classic card IPG). Category: payment/fintech.
- Best-covered provider after ZarinPal/Zibal in terms of machine-readable artifacts.
