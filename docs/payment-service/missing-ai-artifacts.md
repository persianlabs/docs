---
category: payment
kind: without-ai-artifacts
verified_at: "2026-12-16"
---

# Payment gateways without AI artifacts

Payment / PSP / پرداخت‌یار providers checked for **llms.txt / MCP / OpenAPI (swagger) JSON** and found to have **none**.
Shown on the website as "no AI docs yet" so their developers can add them.

Checked paths per domain: `/llms.txt`, `/llms-full.txt`, `/openapi.json`, `/swagger.json`, `/swagger/v1/swagger.json`, docs subdomains, docs pages and web search.

## Major PSPs / bank payment companies

| Provider | Website | Docs | Status / notes |
| --- | --- | --- | --- |
| SEP — Saman Electronic Payment (سپ) | https://sep.ir | https://www.sep.ir/راهنما-و-مستندات-فنی (only ZIP downloads) | **No AI artifacts.** Local guide in `sep.md` + `guides/SEP-SAMAN.md` |
| Behpardakht Mellat (به‌پرداخت ملت) | https://behpardakht.com | — | Verified in Chrome 2026-12-16: reachable, no artifacts found |
| Parsian E-Commerce (پارسیان) | https://pec.ir | — | Verified in Chrome 2026-12-16: reachable, no artifacts found |
| Sadad (سداد) | https://sadadpsp.ir · https://sadad.ir | — | Verified in Chrome 2026-12-16 (both domains): reachable, no artifacts found |
| Asan Pardakht (آسان پرداخت) | https://asanpardakht.ir · https://asanpardakht.com | — | Verified in Chrome 2026-12-16 via asanpardakht.ir (asanpardakht.com refused); no artifacts found |
| IranKish (ایران کیش) | https://irankish.com | — | llms.txt 404; no artifacts found |
| Sepehr (پرداخت الکترونیک سپهر) | https://sepehrpay.com | — | Verified in Chrome 2026-12-16: reachable, no artifacts found |
| FanavaCard (فن‌آوا کارت) | https://fanavacard.ir | — | Verified in Chrome 2026-12-16: reachable, no artifacts found |
| PNA — Pardakht Novin Arian (پرداخت نوین آرین) | https://pna.co.ir | — | Verified in Chrome 2026-12-16: reachable, no artifacts found |
| PEP — Pasargad Electronic Payment (پاسارگاد) | https://pep.co.ir | — | Verified in Chrome 2026-12-16: reachable, no artifacts found |
| OmidPayment (امیدپی) | https://omidpayment.ir | — | Verified in Chrome 2026-12-16: reachable, no artifacts found |
| Shaparak (regulator, شاپرک) | https://shaparak.ir | — | Verified in Chrome 2026-12-16: reachable, no artifacts found |

## Payment-yar / fintech gateways without AI artifacts

| Provider | Website | Docs | Status / notes |
| --- | --- | --- | --- |
| IDPay (آیدی پی) | https://idpay.ir | https://idpay.ir/web-service/v1.1/ | No llms/OpenAPI/MCP; `/llms.txt` server error; community `theYahia/idpay-mcp` now 404; site shows a TLS cert error in Chrome |
| NextPay (نکست پی) | https://nextpay.ir · https://nextpay.org | https://nextpay.org/nx/docs · PDF guide | No artifacts; nextpay.ir now redirects to nextpay.org (verified in Chrome 2026-12-16). (nextpay.world is a different, non-Iranian company) |
| Vandar (وندار) | https://vandar.io | https://docs.vandar.io/ · https://vandarpay.github.io/docs/ | No llms/OpenAPI/MCP; has Postman collection JSON only |
| NexPal (نکس‌پال) | https://nexpal.io | https://help.nexpal.io/ | No artifacts found |
| Aqaye Pardakht (آقای پرداخت) | https://aqayepardakht.ir | https://aqayepardakht.ir/api/ | No artifacts found |
| Jibit (جیبیت) | https://jibit.ir | https://docs.jibit.ir/ | Verified in Chrome 2026-12-16 (jibit.ir + docs.jibit.ir): reachable, no artifacts found |
| Parspal (پارس پال) | https://parspal.com | — | No artifacts found |
| Polam | https://polam.io | — | No artifacts found |
| SPay | https://spay.ir | — | No artifacts found |
| NovinoPay | https://novinopay.com | — | No artifacts found |
| HoorPay | https://hoorpay.com | — | No artifacts found |
| PanaPal | https://panapal.ir | — | No artifacts found |
| SunPal | https://sunpal.ir | — | No artifacts found |
| Fam724 | https://fam724.ir | — | Verified in Chrome 2026-12-16 (تجارت الکترونیک ملل / فام): reachable, no artifacts found |
| Pardakhtyar Online (پرداخت یار) | https://pardakhtyar.online | — | No artifacts found |
| YekPay | https://yekpay.com | — | llms.txt 404; no artifacts found |
| Gozargah | https://gozargah.ir | — | Still unreachable in Chrome 2026-12-16 (connection refused) — not verified |
| Vana | https://vana.ir | — | Still unreachable (DNS/error page in Chrome 2026-12-16) |
| Pay.ir | https://pay.ir | — | Domain still does not resolve (Chrome error page 2026-12-16) — likely dead |
| RayanPay | https://rayanpay.com | — | Domain now serves unrelated content (RPG site) — treat as dead |

## Notes
- **Verified in Chrome (2026-12-16) — reachable, no llms/OpenAPI/MCP at checked paths:** Behpardakht Mellat, Parsian (pec.ir), Sadad (sadadpsp.ir + sadad.ir), Asan Pardakht (asanpardakht.ir), Sepehr, FanavaCard, PNA, PEP, OmidPayment, Shaparak, Fam724, Jibit (jibit.ir + docs.jibit.ir), NextPay (nextpay.ir → nextpay.org).
- **Still unreachable (2026-12-16):** Gozargah (connection refused), AsanPardakht.com (refused; .ir worked), IDPay (TLS cert error in Chrome too), Vana (DNS/error), Pay.ir (DNS/error). Absence of artifacts is not fully verified for these.
- **Dead community MCPs:** `theYahia/idpay-mcp` and `theYahia/zarinpal-mcp` return GitHub 404 now.
- **Third-party MCP wrappers** exist for ZarinPal and Zibal via `mcpservers.ir` (not official; tracked in their `*.md` files).
- **Installment/fintech not a gateway:** zarinplus.com is an installment-shopping site (no artifacts); skipped.
- Already in `payment-service/`: zarinpal, zibal, payping, irandargah, bazaarpay, abangateway, sepal, tabapay, variza, sep (local docs only).
