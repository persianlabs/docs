---
id: tipax
name: Tipax
name_fa: "تیپاکس"
category: logistics
website: "https://www.tipaxco.com"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: openapi
    url: "https://omtestapi.tipax.ir/swagger/v4/swagger.json"
    official: true
    note: "OpenAPI 3.0.1, title 'API V4', 81 paths, 334,906 bytes (test host). Swagger UI: https://omtestapi.tipax.ir/swagger/index.html?urls.primaryName=V4+Docs"
  - type: openapi
    url: "https://omtestapi.tipax.ir/swagger/v3/swagger.json"
    official: true
    note: "OpenAPI 3.0.1, v3 spec, 492,452 bytes. Swagger UI: https://omtestapi.tipax.ir/swagger/index.html?urls.primaryName=V3+Docs"
---

# Tipax (تیپاکس)

> **Category:** [حمل‌ونقل](/categories/logistics.md) · **Website:** <https://www.tipaxco.com> · **Official:** yes · **Verified:** 2026-12-16

Iran's first private postal/courier company (66 years). Smart commerce API (order registration, tracking, pricing).

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| openapi | https://omtestapi.tipax.ir/swagger/v4/swagger.json | OpenAPI 3.0.1, title 'API V4', 81 paths, 334,906 bytes (test host). Swagger UI: https://omtestapi.tipax.ir/swagger/index.html?urls.primaryName=V4+Docs |
| openapi | https://omtestapi.tipax.ir/swagger/v3/swagger.json | OpenAPI 3.0.1, v3 spec, 492,452 bytes. Swagger UI: https://omtestapi.tipax.ir/swagger/index.html?urls.primaryName=V3+Docs |

## Docs
- https://document.tipaxapi.org/
- https://document.tipaxapi.org/Tipax%20API%20Doc%20v03.pdf
- https://omtestapi.tipax.ir/docs/v4/index.html
- https://omtestapi.tipax.ir/docs/v3/index.html
- https://academy.tipax.ir/education/etipax-api-parameters

## Notes
- Production API host **omapi.tipax.ir** (Swagger UI https://omapi.tipax.ir/swagger/index.html) was unreachable from the check IP (ECONNRESET); the test host omtestapi.tipax.ir served the specs.
- No llms.txt / MCP found.
