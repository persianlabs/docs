---
id: arvancloud
name: ArvanCloud
name_fa: "آروان‌کلاد"
category: cloud
website: "https://www.arvancloud.ir"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: mcp
    url: "https://mcp.arvancloud.ir"
    official: true
    note: "Official ArvanCloud MCP Server (Streamable HTTP). Auth header `Arvancloud-Api-Key` (machine-user API key with required permissions). Toolset selector header `X-Mcp-Toolsets`. Docs: https://docs.arvancloud.ir/fa/developer-tools/mcp"
---

# ArvanCloud (آروان‌کلاد)

> **Category:** [ابر](/categories/cloud.md) · **Website:** <https://www.arvancloud.ir> · **Official:** yes · **Verified:** 2026-12-16

Iranian cloud & CDN provider: cloud servers, CDN, object storage, cloud DB, containers, video platform, edge compute, AI, logs.

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| mcp | https://mcp.arvancloud.ir | Official ArvanCloud MCP Server (Streamable HTTP). Auth header `Arvancloud-Api-Key` (machine-user API key with required permissions). Toolset selector header `X-Mcp-Toolsets`. Docs: https://docs.arvancloud.ir/fa/developer-tools/mcp |

## Docs
- https://docs.arvancloud.ir/fa/developer-tools/mcp
- https://docs.arvancloud.ir/fa/developer-tools/mcp/quickstart/
- https://docs.arvancloud.ir/fa/developer-tools/mcp/client-setup/
- https://docs.arvancloud.ir/fa/developer-tools/mcp/tools/

## Notes
- Works with Cursor, Claude Desktop/CLI, OpenCode and any Streamable-HTTP MCP client.
- No llms.txt / OpenAPI index found; docs.arvancloud.ir is only reachable via a real browser from our check (HTTP/3/fetch failures).
