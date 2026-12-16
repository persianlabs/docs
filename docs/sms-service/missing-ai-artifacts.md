---
category: sms
kind: without-ai-artifacts
verified_at: "2026-12-16"
---

# SMS providers without AI artifacts

Providers checked for **llms.txt / llms-full.txt / MCP / OpenAPI (swagger) JSON** and found to have **none** (or only community/third-party artifacts).
Shown on the website as "no AI docs yet" so their developers can add them.

Checked paths per domain: `/llms.txt`, `/llms-full.txt`, `/openapi.json`, `/swagger.json`, `/swagger/v1/swagger.json`, plus `docs.`/`api.` subdomains, docs pages and web search.

## Major providers with API docs (no AI artifacts)

| Provider | Website | Existing API docs | Status / notes |
| --- | --- | --- | --- |
| Melipayamak (ملی پیامک) | https://www.melipayamak.com | https://www.melipayamak.com/webservice/ · https://www.melipayamak.com/api/ · https://docs.melipayamak.com | No llms / OpenAPI / MCP found |
| IPPanel (آی پی پنل) | https://ippanel.com | https://docs.ippanel.com · https://ippanelcom.github.io/Edge-Document/ | Chrome 2026-12-16: `ippanel.com` and `docs.ippanel.com` (IPPanel Edge API Documentation) reachable; no artifacts at checked paths |
| Magfa (مگفا) | https://magfa.com | https://messaging.magfa.com/ui/?public/wiki/api/http_v2 · SOAP: `sms.magfa.com/services/urn:SOAPSmsQueue?wsdl` | No AI artifacts; users migrating to Ghasedak (https://ghasedak.me/magfa) |
| NikSMS (نیک اس ام اس) | https://niksms.com | https://niksms.com/fa/api-sms | No AI artifacts found |
| AmootSMS (آموت) | https://www.amootsms.com | https://www.amootsms.com/webservice · https://portal.amootsms.com/documentation/api/rest/sendsimple | No AI artifacts found |
| RayganSMS (رایگان اس ام اس) | https://raygansms.com | https://raygansms.com/webservice/ | No AI artifacts found |
| Najva (نجوا) | https://www.najva.com | https://developers.najva.com · https://najva.com/api-docs | No AI artifacts found |
| Kavenegar (کاوه نگار) | https://kavenegar.com | https://kavenegar.com/rest.html | **Only a community MCP** (see `kavenegar.md`); no official llms/OpenAPI/MCP |
| Ghasedak (قاصدک) | https://ghasedak.me | https://ghasedak.me/docs · https://doc.ghasedak.me/ | **Only a community MCP** (see `ghasedak.md`); no official llms/OpenAPI/MCP |

## Mid / smaller providers (docs exist, no AI artifacts)

| Provider | Website | Docs / notes |
| --- | --- | --- |
| Payamito (پیامیتو) | https://payamito.com | https://payamito.com/webservice/ |
| FaraPayamak (فراپیامک) | https://farapayamak.ir | https://farapayamak.ir/content/webservice/ · https://docs.farapayamak.ir |
| BehinPayam (بهین پیام) | https://behinpayam.com | https://behinpayam.com/sms-web-service/ |
| Mediana (مدیانا) | https://mediana.ir | https://docs.mediana.ir/docs/intro |
| RadinPayamak (رادین پیامک) | https://radinpayamak.ir · https://radinpayamak.com | /web-service-documentation/ |
| WebOne (وب وان) | https://webone-sms.com | /fa/…/وب-سرویس-ارسال-پیامک |
| PayamakAPI | https://payamakapi.ir | api.payamakapi.ir/api/v1 (X-API-KEY) — HTTP 403 WAF even in Chrome 2026-12-16 |
| SMSOnline | https://smsonline.ir | https://smsonline.ir/files/WebService-Send.pdf — Chrome 2026-12-16: reachable (login page), no artifacts |
| MyDNSPanel | https://mydnspanel.com | — |
| SMS Parsi (اس ام اس پارسی) | https://smsparsi.ir | — |
| ModirPayamak (مدیر پیامک) | https://modirpayamak.com | https://modirpayamak.com/webservice/ |
| SMS Afzar (اس‌ام‌اس‌افزار) | https://smsafzar.com | https://smsafzar.com/api/manual/intro/overview |
| ParsaSMS (پارسا اس ام اس) | https://parsasms.com | Chrome 2026-12-16: redirects to https://ghasedaksms.com (Ghasedak SMS); no artifacts at checked paths |
| JetPayamak | https://jetpayamak.com | Chrome 2026-12-16: reachable, no artifacts |
| SMS24 | https://sms24.ir | Chrome 2026-12-16: reachable (login), no artifacts |
| SMSLine | https://smsline.ir | Chrome 2026-12-16: `/error/server` (down) |
| PishgamRayan (پیشگام رایان) | https://www.pishgamrayan.com | — |
| HamkaranSMS | https://hamkaransms.com | — |
| SibSMS (سیب اس ام اس) | https://sibsms.com | — |
| SignalAds (سیگنال ادز) | https://signalads.com | — |
| IcoSMS (آیکو) | https://icosms.ir | — |
| GolSMS (گل پیامک) | https://golsms.ir | /webservice |
| SibaPanel (سیبا پنل) | https://sibapanel.ir | — |
| Payamak Iranian (پیامک ایرانیان) | https://payamak-iranian.com | — |
| Avanak (آوانک) | https://avanak.com | Voice call / voice OTP — **adjacent**, not an SMS panel |

## Long tail (live sites, no public API docs or AI artifacts found)

`isms.ir`, `idehpayam.com`, `irpayamak.com`, `iransms.com`, `onesms.ir`, `arad-sms.ir`, `asiasms.ir`, `parsian-sms.ir`, `persian-sms.com`, `relax.ir`, `sms.3300.ir`, `smshooshmand.com`, `satsms.ir`, `sepahansms.com`, `sipka.co`, `tsms.ir`, `yektatech.ir`, `paaz.ir`, `mehrafraz.com`

## Notes
- **Excluded from SMS category:** `sms-meli.com` (warranty/anti-counterfeit software with SMS; has an llms.txt), `ghasedak24.com` (travel booking).
- **Dead / repurposed, not listed:** payamaknovin.ir (VPN spam), negins.com (→ Homa CRM), payamkotah.com (moved), smsfa.ir, smsbartar.ir, smsrooz.ir, rastinsms.com, sahand-sms.ir (NXDOMAIN), panjero.com (for sale), yekpayamak.com (spam), mizbansms.ir (NXDOMAIN), sms-meli alias.
- **Verified in Chrome (2026-12-16)** — reachable, no artifacts at checked paths: IPPanel (`ippanel.com` / `docs.ippanel.com` — IPPanel Edge API documentation), sms.ir, ghasedak.me, JetPayamak, SMS24, SMSOnline, AsiaSMS (`asiasms.ir`). ParsaSMS (`parsasms.com`) now redirects to `ghasedaksms.com`.
- **Still problematic in Chrome (2026-12-16):** SMSLine (`smsline.ir` → `/error/server`), PayamakAPI (`payamakapi.ir` → HTTP 403 WAF).
- Already in `sms-service/`: farazsms, irnoti, free-sms, candoosms, onlinepayamak, ariaservice, maxsms, sunwaysms, behinsms, otpy, sms-ir, limosms, parsgreen, payam-resan, smsip, asanak, novinmsg, moonpayamak, kavenegar (community), ghasedak (community).
