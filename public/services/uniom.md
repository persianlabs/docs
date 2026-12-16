---
id: uniom
name: Uniom
name_fa: "یونیوم"
aliases: ["Uniom"]
category: messaging
website: "https://uniomi.ir"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: llms_txt
    url: "https://uniomi.ir/llms.txt"
    official: true
    note: "1,439 chars. Overview, docs/API/MCP links, auth (PAT bearer tokens with read/write scopes)."
  - type: openapi
    url: "https://api.uniomi.ir/openapi.json"
    official: true
    note: "Machine-readable API schema listed in llms.txt (bearer PAT; scopes read, write). Fetch timed out during check."
  - type: mcp
    url: "https://mcp.uniom.ir/mcp"
    official: true
    note: "MCP server endpoint (per /mcp quick-start page). Send messages, receive updates, manage chats, stage files via connected accounts."
---

# Uniom (یونیوم)

> **Category:** [پیام‌رسان](/categories/messaging.md) · **Website:** <https://uniomi.ir> · **Official:** yes · **Verified:** 2026-12-16

Iranian multi-messenger API gateway: one Telegram-Bot-API-compatible interface to **Eitaa, SoroushPlus, Bale, Rubika, Telegram, WhatsApp and Instagram**, plus an MCP server for AI agents.

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| llms_txt | https://uniomi.ir/llms.txt | 1,439 chars. Overview, docs/API/MCP links, auth (PAT bearer tokens with read/write scopes). |
| openapi | https://api.uniomi.ir/openapi.json | Machine-readable API schema listed in llms.txt (bearer PAT; scopes read, write). Fetch timed out during check. |
| mcp | https://mcp.uniom.ir/mcp | MCP server endpoint (per /mcp quick-start page). Send messages, receive updates, manage chats, stage files via connected accounts. |

## Docs
- https://uniomi.ir/features/mcp
- https://uniomi.ir/mcp
- https://uniomi.ir/developers
- https://docs.uniom.ir
- https://uniomi.ir/features

## Notes
- Two domains: site is `uniomi.ir`; docs/MCP use `uniom.ir`.
- Protected resource metadata: https://uniomi.ir/.well-known/oauth-protected-resource
