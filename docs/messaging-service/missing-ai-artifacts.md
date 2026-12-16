---
id: missing-ai-artifacts
name: Missing AI artifacts (messaging)
name_fa: "بدون مستندات هوش مصنوعی (پیام‌رسان و ایمیل)"
category: messaging-service
website: "https://persian-labs.ir"
official: true
verified_at: "2026-12-16"
ai_artifacts: []
---

# Missing AI artifacts (messaging) (بدون مستندات هوش مصنوعی (پیام‌رسان و ایمیل))

Providers checked for llms.txt / MCP / OpenAPI and found to have **none**. Shown on the website as "no AI docs yet".

## Push / notifications / messengers

| Provider | Website | Notes |
| --- | --- | --- |
| Chabok (چابک) | https://chabok.io | Push/in-app messaging; no llms/OpenAPI/MCP found |
| Pushe (پوشه) | https://pushe.co | Push notification; docs https://docs.pushe.co (no llms); site returned 522 once |
| Najva (نجوا) | https://najva.com | Push, email & SMS; docs https://developers.najva.com. Also listed in `sms-service/missing-ai-artifacts.md` |
| Rubika (روبیکا) | https://rubika.ir | Bot/API docs at https://docs.rubika.ir — no artifacts found |
| Eitaa (ایتا) | https://eitaa.com | No artifacts found |
| Soroush Plus (سروش‌پلاس) | https://splus.ir | No artifacts found |
| iGap (آی‌گپ) | https://igap.net | No artifacts found |
| Raychat (ری‌چت) | https://raychat.io | Live chat; no artifacts found |
| Goftino (گفتینو) | https://goftino.com | Live chat; no artifacts found |

## Email marketing / SMTP

| Provider | Website | Notes |
| --- | --- | --- |
| Mailzila (میلزیلا) | https://mailzila.ir | `mailzila.com` did not resolve; no artifacts found |
| Mailerino (میلرینو) | https://mailerino.com | No artifacts found |
| Mailerever (میلراور) | https://mailerever.com | HTTP 500 during check; no artifacts found |
| Pakat (پاکت) | https://pakat.net | llms.txt 404; no artifacts found |
| Email-Iran | https://email-iran.com | HTTP 521 (server down) during check |

## Community options (not official)
- `NabuxAi/iranian-messaging-core` and `NabuxAi/eitaa-mcp` — community MCP servers for Eitaa, Rubika, Bale, Soroush Plus, Gap messengers.

## Notes
- Already in `messaging-service/`: Uniom (`uniom.md`) and Bale (`bale.md` — bots API Swagger 2.0 JSON at https://tapi.bale.ai/swagger/swagger.json + docs https://docs.bale.ai/).
- Bale Dev docs: https://docs.bale.ai/ (Bot API «بازو», mini-app, bulk messaging).
- Checked paths on each domain: `/llms.txt`, `/llms-full.txt`, `/openapi.json`, `/swagger.json`, plus docs subdomains.

## AI artifacts

None found.
