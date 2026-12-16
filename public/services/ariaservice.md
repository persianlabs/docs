---
id: ariaservice
name: Ariaservice
name_fa: "آریانت"
aliases: ["Arianet", "آریانت"]
category: sms
website: "https://ariaservice.net"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: llms_txt
    url: "https://docs.ariaservice.net/llms.txt"
    official: true
    note: "29,639 chars. Docs map for all Arianet cloud services including SMS."
  - type: llms_full
    url: "https://docs.ariaservice.net/llms-full.txt"
    official: true
    note: "1,339,775 chars. Entire documentation."
  - type: llms_txt
    url: "https://docs.ariaservice.net/sms/api.md"
    official: true
    note: "13,605 chars markdown. SMS web service on api.ariaservice.net/sms/v1 — send, delivery report, lines, templates, blocked numbers, webhook."
---

# Ariaservice / Arianet (آریانت)

> **Category:** [پیامک](/categories/sms.md) · **Website:** <https://ariaservice.net> · **Official:** yes · **Verified:** 2026-12-16

Iranian cloud provider (VPS, hosting, BaaS) that also exposes a public **SMS web service** as one of its products.

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| llms.txt | https://docs.ariaservice.net/llms.txt | Docs index |
| llms-full.txt | https://docs.ariaservice.net/llms-full.txt | Full docs |
| Markdown docs | https://docs.ariaservice.net/sms/api.md | SMS API page in markdown |

## API docs
- https://docs.ariaservice.net/
- https://docs.ariaservice.net/sms/api.md (SMS web service on `api.ariaservice.net/sms/v1`)

## Notes
- Auth: bearer personal API token, created in the cloud panel (https://cloud.ariaservice.net/users/api-tokens).
- Broader than SMS; SMS is a single product line here.
