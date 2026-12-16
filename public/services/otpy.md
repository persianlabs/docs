---
id: otpy
name: OTPy
name_fa: "اوتی‌پای"
aliases: ["OTPy"]
category: sms
website: "https://otpy.ir"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: llms_txt
    url: "https://otpy.ir/llms.txt"
    official: true
    note: "10,411 chars. Hand-written brief: API, SDK, CLI, MCP, free quota, docs links."
  - type: mcp
    url: "https://otpy.ir/docs"
    official: true
    note: "MCP server is distributed via npm: npx -y @o-t-p-y/mcp (stdio). Env: OTPY_API_KEY + OTPY_USER_KEY. Setup details in docs."
---

# OTPy (اوتی‌پای)

> **Category:** [پیامک](/categories/sms.md) · **Website:** <https://otpy.ir> · **Official:** yes · **Verified:** 2026-12-16

OTP-only SMS service for Iranian developers: send login codes with one API call, no dedicated line or contract. Free daily quota (PAYG includes 10 free OTPs/day at time of writing).

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| llms.txt | https://otpy.ir/llms.txt | Main agent brief |
| MCP (npm) | `npx -y @o-t-p-y/mcp` | Stdio MCP server; env `OTPY_API_KEY`, `OTPY_USER_KEY` |

## API
- `POST https://api.otpy.ir/v1/otp/send`
- `POST https://api.otpy.ir/v1/otp/verify` → `{"verified": true|false}`
- `GET https://api.otpy.ir/v1/plans`
- SDK: `@o-t-p-y/sdk` · CLI: `npx @o-t-p-y/cli init`
- Docs: https://otpy.ir/docs · Dashboard: https://dash.otpy.ir

## Notes
- OTP-focused; not a full bulk-marketing SMS panel.
