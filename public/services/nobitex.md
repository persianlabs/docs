---
id: nobitex
name: Nobitex
name_fa: "نوبیتکس"
category: crypto
website: "https://nobitex.ir"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: openapi
    url: "https://apidocs.nobitex.ir/openapi/options.yaml"
    official: true
    note: "OpenAPI 3.0.3 YAML (options). One YAML per domain: e.g. spot_trade.yaml, margin_trade.yaml, websocket.yaml, auth.yaml, api_key.yaml, address_book.yaml, deposit_address.yaml, withdraw.yaml under https://apidocs.nobitex.ir/openapi/<name>.yaml"
---

# Nobitex (نوبیتکس)

> **Category:** [رمزارز](/categories/crypto.md) · **Website:** <https://nobitex.ir> · **Official:** yes · **Verified:** 2026-12-16

Iranian cryptocurrency exchange. API docs are published as per-domain OpenAPI 3.0.3 YAML specs.

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| openapi | https://apidocs.nobitex.ir/openapi/options.yaml | OpenAPI 3.0.3 YAML (options). One YAML per domain: e.g. spot_trade.yaml, margin_trade.yaml, websocket.yaml, auth.yaml, api_key.yaml, address_book.yaml, deposit_address.yaml, withdraw.yaml under https://apidocs.nobitex.ir/openapi/<name>.yaml |

## Docs
- https://apidocs.nobitex.ir/
- https://nobitex.ir/api-docs
- https://old-apidocs.nobitex.ir/

## Notes
- Specs are YAML, not JSON — apidocs.nobitex.ir is a SPA that renders them.
- Verified live: openapi/options.yaml (9,239 bytes), openapi/websocket.yaml (42,437 bytes).
- No llms.txt or official MCP found.
