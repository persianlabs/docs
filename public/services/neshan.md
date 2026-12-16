---
id: neshan
name: Neshan
name_fa: "نشان"
category: map
website: "https://neshan.org"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: mcp
    url: "https://api.neshan.org/mcp"
    official: true
    note: "Official Neshan MCP Server. Header `Api-Key: <YOUR_API_KEY>`. 17 tools: place search, geocoding/reverse, routing (car/motorcycle/walking; live/historical traffic), TSP, map matching, isochrone, … Docs: https://li.neshan.org/docs/mcp ; tools: https://li.neshan.org/docs/mcp/tools"
---

# Neshan (نشان)

> **Category:** [نقشه](/categories/map.md) · **Website:** <https://neshan.org> · **Official:** yes · **Verified:** 2026-12-16

Iranian maps & geospatial platform (Neshan Maps / location infrastructure).

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| mcp | https://api.neshan.org/mcp | Official Neshan MCP Server. Header `Api-Key: <YOUR_API_KEY>`. 17 tools: place search, geocoding/reverse, routing (car/motorcycle/walking; live/historical traffic), TSP, map matching, isochrone, … Docs: https://li.neshan.org/docs/mcp ; tools: https://li.neshan.org/docs/mcp/tools |

## Docs
- https://li.neshan.org/docs/mcp
- https://li.neshan.org/docs/mcp/tools
- https://li.neshan.org/docs/mcp/self-hosting
- https://neshan.org

## Notes
- Self-hosting guide exists: /docs/mcp/self-hosting.
- No llms.txt/openapi at li.neshan.org (SPA returns HTML). Community MCP also exists: sepehr071/neshan-mcp.
