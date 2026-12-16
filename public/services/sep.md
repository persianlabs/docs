---
id: sep
name: SEP (Saman Electronic Payment)
name_fa: "سپ (پرداخت الکترونیک سامان)"
aliases: ["SEP", "سپ", "سامان کیش", "Saman Electronic Payment"]
category: payment
website: "https://sep.ir"
official: false
verified_at: "2026-12-16"
ai_artifacts: []
local_docs:
  - path: "guides/SEP-SAMAN.md"
    title: "SEP / Saman Electronic Payment — Internet Payment Gateway integration guide"
    source: "gw-docs/SEP-SAMAN.md (derived from SEP technical guides: IPG v3.6, pg-neo v1.0, multi-account settlement, government purchase v1.1)"
---

# SEP / Saman Electronic Payment (سپ)

> **Category:** [پرداخت](/categories/payment.md) · **Website:** <https://sep.ir> · **Official:** no · **Verified:** 2026-12-16
> **Local documentation:** [Full guide included below](#local-documentation)

Major Iranian PSP (شرکت پرداخت الکترونیک سامان): internet payment gateway (IPG), pg-neo, multi-IBAN settlement, government purchase.

## AI artifacts
**None found** — no llms.txt, no OpenAPI/Swagger JSON, no MCP server.
- `sep.ir/llms.txt` → 404
- Docs page https://www.sep.ir/راهنما-و-مستندات-فنی only offers downloads:
  - https://sep.ir/uploads/1/2026/May/11/IPG_Doc.zip
  - https://sep.ir/uploads/1/2022/May/06/Samplecode-98-04-01.zip

## Local documentation
- **[Full local guide](#local-documentation)** (copied from `gw-docs/SEP-SAMAN.md`) — self-contained integration guide:
  - Currency: **Rial**, integer
  - Token: `POST https://sep.shaparak.ir/onlinepg/onlinepg` with `action=token`, `TerminalId`, `Amount`, `ResNum`, `RedirectUrl`
  - Redirect: `https://sep.shaparak.ir/OnlinePG/OnlinePG` (POST form with Token) or `/OnlinePG/SendToken?token=…`
  - Verify within 30 min; server outbound IP must be whitelisted; callback POST by default

## Notes
- Included only because a local guide already exists in gw-docs; add `llms.txt`/`openapi.json` here if SEP ever publishes them.

---

<a id="local-documentation"></a>

> **Local guide:** SEP / Saman Electronic Payment — Internet Payment Gateway integration guide · Source: gw-docs/SEP-SAMAN.md (derived from SEP technical guides: IPG v3.6, pg-neo v1.0, multi-account settlement, government purchase v1.1)

# SEP / Saman Electronic Payment — Internet Payment Gateway

> **Provider:** شرکت پرداخت الکترونیک سامان (SEP) · `sep.ir` / `sep.shaparak.ir`  
> **Scope:** standard IPG purchase, `pg-neo`, multi-account settlement, and government purchase with identifier.  
> **Source:** the supplied SEP technical guides: IPG v3.6 (updated Dey 1404), pg-neo v1.0 (Dey 1402), multi-account settlement (Khordad 1401), and government purchase v1.1 (Mehr 1404). Confirm endpoints, terminal enablement, and merchant restrictions with SEP before production.

## Critical facts

| Item | Value |
| --- | --- |
| Currency | **Rial**, integer, no decimals |
| Merchant credential | SEP-issued `TerminalId` / terminal number |
| Server prerequisite | Register the merchant server's outbound IP address with SEP (ACL) |
| Token request | Server-side HTTP `POST` to `https://sep.shaparak.ir/onlinepg/onlinepg` |
| Default token life | 20 minutes; configurable from 20 to 3600 minutes with `TokenExpiryInMin` |
| Buyer redirect | Browser must be sent from a merchant page/form so the browser provides a `Referer` |
| Callback | `POST` by default; `GET` only if `GetMethod=true` was submitted with the redirect form |
| Fulfilment decision | Only after a successful `VerifyTransaction` response and amount comparison |
| Verify deadline | Within 30 minutes of the transaction; otherwise SEP reverses it |
| Reverse window | The supplied guide states up to 50 minutes after the transaction, after verification |

## Standard payment flow

```text
Merchant backend                  SEP IPG                         Buyer
       | POST token request          |                              |
       |---------------------------->|                              |
       | status=1, token             |                              |
       |<----------------------------|                              |
       | merchant-page redirect/form ------------------------------>|
       |                              |<---- card payment ----------|
       | callback to RedirectUrl     |                              |
       |<----------------------------|                              |
       | POST VerifyTransaction      |                              |
       |---------------------------->|                              |
       | validated payment detail    |                              |
       |<----------------------------|                              |
       | atomically fulfil order                                    |
```

Never collect PAN, CVV2, expiry, or internet PIN on the merchant site. Those fields belong only to SEP's hosted page. A callback with `State=OK` is a payment notification, not sufficient proof for order fulfilment.

## Prerequisites and data model

Before enabling checkout, obtain a terminal from SEP, register the backend egress IP(s), enable any optional features (pg-neo, multi-settlement, government mode, hashed-card restriction), and configure HTTPS for the merchant callback.

Create and persist an order first. Use a unique `ResNum` per merchant order; it is the merchant's purchase/invoice reference. Store the original Rial amount, `TerminalId`, token (if appropriate for your secret/log policy), later `RefNum`, and a durable order state. Put a uniqueness guard on `RefNum` so an old receipt cannot fulfil a second order.

## 1. Request a payment token

`POST https://sep.shaparak.ir/onlinepg/onlinepg`

```json
{
  "action": "token",
  "TerminalId": "0000",
  "Amount": 12000,
  "ResNum": "order-100045",
  "RedirectUrl": "https://merchant.example/payments/sep/callback",
  "CellNumber": "9120000000"
}
```

| Field | Required | Description |
| --- | --- | --- |
| `action` | yes | Set to `token` (case-insensitive according to the guide) |
| `TerminalId` | yes | SEP-issued terminal ID |
| `Amount` | yes | Purchase amount in **Rial**, integer |
| `ResNum` | yes | Merchant-generated unique order/reference number |
| `RedirectUrl` | yes | Merchant callback URL; max 2083 characters, or 1538 if GET callback is enabled |
| `CellNumber` | no | Buyer mobile number; SEP can show previously stored cards to that buyer |
| `Wage` | conditional | Fee-related field; use only when SEP has enabled/configured it |
| `TokenExpiryInMin` | no | Token expiry in minutes; omitted = 20, values are bounded to 20–3600 |
| `HashedCardNumber` | conditional | Restrict cards for specially enabled merchants; see below |

Successful response:

```json
{ "status": 1, "token": "2c3c1fefac5a48geb9f9be7e445dd9b2" }
```

Failure response:

```json
{ "status": -1, "errorCode": "5", "errorDesc": "..." }
```

Continue only when `status` is `1` and a token is present. Treat a failure as a checkout error; do not redirect with an empty token.

### Hashed-card restriction

This special capability must be approved/enabled by SEP. Send up to 10 card hashes in `HashedCardNumber`, separated by `|`, `;`, or `,`. The supplied standard guide specifies **MD5** for the inbound restriction value, while the callback's `HashedCardNumber` is documented as SHA-256. Never store a raw card number.

## 2. Redirect the buyer to SEP

### POST form (recommended when callback must be POST)

```html
<form id="sep-payment" action="https://sep.shaparak.ir/OnlinePG/OnlinePG" method="post">
  <input type="hidden" name="Token" value="<TOKEN>">
</form>
<script>document.getElementById('sep-payment').submit();</script>
```

To receive the callback as a URL query string via GET, add `GetMethod=true` to this form. Otherwise, the normal callback is POST. Do not expose any terminal secret in this form.

### GET redirect

```text
https://sep.shaparak.ir/OnlinePG/SendToken?token=<TOKEN>
```

The guide says `GetMethod` cannot be supplied with this redirect form. Whichever method is used, initiate it from a merchant HTML page/link, not by pasting/opening the payment URL from another context: SEP requires the browser to send a `Referer`.

## 3. Process the callback safely

SEP returns to `RedirectUrl` after the buyer's flow. Normal POST callback fields include:

| Field | Meaning |
| --- | --- |
| `Token` | Original transaction token |
| `ResNum` | Merchant purchase reference |
| `RefNum` | SEP digital receipt/reference (up to 50 characters) |
| `TraceNo` | SEP tracking number |
| `State` | Text transaction state |
| `Status` | Numeric transaction status |
| `TerminalId`, `MID` | Merchant terminal identifiers |
| `Rrn` | Transaction reference number |
| `Amount` | Transaction amount |
| `Wage` | Fee, for merchants using settlement/fee facilities |
| `AffectiveAmount` | Amount charged to card, for discount-system merchants |
| `SecurePan` | Masked buyer card number |
| `HashedCardNumber` | Hashed card value when provided |

Common `State` values in the supplied guide:

| Code | State | Meaning |
| ---: | --- | --- |
| 1 | `CanceledByUser` | Buyer canceled |
| 2 | `OK` | Payment step completed successfully |
| 3 | `Failed` | Payment failed |
| 4 | `SessionIsNull` | Buyer timed out |
| 5 | `InvalidParameters` | Invalid request parameters |
| 8 | `MerchantIpAddressIsInvalid` | Merchant server IP is not permitted (token flow) |
| 10 | `TokenNotFound` | Token was not found |
| 11 | `TokenRequired` | Terminal permits token payments only |
| 12 | `TerminalNotFound` | Terminal was not found |
| 21 | `MultisettlePolicyErrors` | Multi-settlement policy invalid |

If `State` is not `OK`, do not fulfil. If it is `OK`, look up the order by `ResNum`; require a matching terminal, expected amount, and an unused `RefNum`, then call Verify from the backend. The guide specifically warns that SEP can report a receipt more than once; receipt-consumption protection is the merchant's responsibility.

## 4. Verify the transaction

`POST https://sep.shaparak.ir/verifyTxnRandomSessionkey/ipg/VerifyTransaction`

```json
{
  "RefNum": "jJnBmy/IojtTemplUH5ke9ULCGtDtb",
  "TerminalNumber": 2015
}
```

The response includes `Success`, `ResultCode`, `ResultDescription`, and `TransactionDetail`. The detail contains `RRN`, `RefNum`, masked PAN, amount-related information, `StraceDate`, and `StraceNo`.

Fulfil only when all of these are true:

1. `Success` is true / `ResultCode` is successful.
2. The verified receipt is not already consumed by another merchant order.
3. The verified transaction amount equals the original stored order amount in Rial.
4. The terminal and returned reference bind to the expected merchant order.

Verify within 30 minutes. If the **HTTP response is not received** due to a timeout/network problem, retry the same Verify request a bounded number of times until a response is obtained; do not retry merely because SEP returned a business-error result. If a response is received but business verification is negative, do not fulfil.

## 5. Reverse a verified transaction

`POST https://sep.shaparak.ir/verifyTxnRandomSessionkey/ipg/ReverseTransaction`

```json
{
  "RefNum": "jJnBmy/IojtTemplUH5ke9ULCGtDtb",
  "TerminalNumber": 2015
}
```

Use this when a verified transaction must be returned to the cardholder. The supplied guide permits it up to 50 minutes after the transaction. Persist the reversal intent/result; a payment is not refunded merely because the request was sent.

Selected Verify/Reverse result codes:

| Code | Meaning |
| ---: | --- |
| `0` | Successful |
| `2` | Duplicate request |
| `-2` | Verify: transaction not found |
| `-6` | Verify: more than 30 minutes elapsed |
| `5` | Verify: transaction has been reversed |
| `-104` | Terminal inactive |
| `-105` | Terminal does not exist |
| `-106` | Requesting IP is not permitted |

## pg-neo

`pg-neo` must first be activated for the merchant terminal by SEP's business unit. The token request payload and normal merchant↔gateway field names remain the same as the public IPG.

The difference is the target URL: SEP returns the enabled terminal's IPG base/initialization address in the token response header. Read and use the header, rather than hard-coding the public gateway URL.

```http
HTTP/1.1 200 OK
X-IPG-Url: https://neo-pg.sep.ir/transaction/init
Content-Type: application/json; charset=utf-8

{"status":1,"token":"496a7e405c47406dab0d8b5e3d9c85ec"}
```

Header spelling in the supplied prose is also rendered as `Url-IPG-X`; the supplied HTTP example shows `X-IPG-Url`. Implement against the exact header currently returned by SEP and ask SEP to clarify if it differs. Do not silently fall back to another host for a pg-neo terminal.

## Multi-account settlement

This feature must be enabled by SEP. Its flow is still standard token → buyer redirect → callback → server Verify, and only the token request gains settlement data. The guide says it can be used only with the **token** acquisition method.

Add `SettlementIbanInfo` (called `SettlementIBANInfo[]` in the parameter table) with a maximum of **9** items:

| Field | Type | Description |
| --- | --- | --- |
| `IBAN` | string | Destination Sheba / IBAN |
| `Amount` | string/integer in examples | Share amount |
| `PurchaseId` | string | Purchase identifier |

```json
{
  "action": "token",
  "TerminalId": "0000",
  "Amount": 12000,
  "ResNum": "order-100046",
  "RedirectUrl": "https://merchant.example/payments/sep/callback",
  "CellNumber": "9120000000",
  "SettlementIbanInfo": [
    { "IBAN": "IR111111111111111111111111", "Amount": 7000, "PurchaseId": "12345678901234567890123456789" },
    { "IBAN": "IR22222222222222222222222", "Amount": 4000, "PurchaseId": "12345678901234567890123456789" }
  ]
}
```

Validate the allowed shares and their total according to SEP's contractual rules before sending. The guide notes: if government-identifier settlements are mixed with ordinary settlements, send the ordinary-settlement `PurchaseId` as 30 zero characters.

## Government purchase with identifier

This is a multi-account settlement variant. SEP must enable it for the terminal. Add both:

- `TranType: "Government"` (exact fixed value)
- `SettlementIbanInfo`, maximum 9 items, with the **government IBAN as the first array item**.

```json
{
  "action": "token",
  "TerminalId": "0000",
  "Amount": 12000,
  "ResNum": "government-order-1",
  "RedirectUrl": "https://merchant.example/payments/sep/callback",
  "CellNumber": "9120000000",
  "TranType": "Government",
  "SettlementIbanInfo": [
    { "IBAN": "IR111111111111111111111111", "Amount": 12000, "PurchaseId": "12345678901234567890123456789" }
  ]
}
```

If `TranType` is absent or not exactly `Government`, SEP processes the request as an ordinary transaction. If the government IBAN is not the first item, the guide says the transaction will fail.

## Production checklist

- [ ] Terminal, server IP ACL, callback URL, and optional feature permissions are approved by SEP.
- [ ] Amount is always stored and sent as integer **Rial**.
- [ ] Each `ResNum` is unique and persisted before token creation.
- [ ] Token redirect occurs from a merchant page so the browser sends `Referer`.
- [ ] Callback parameters are treated as untrusted until backend Verify succeeds.
- [ ] `RefNum` has a merchant-side unique-consumption guard.
- [ ] Verified amount and terminal match the original order before fulfilment.
- [ ] Timeout-without-response retries Verify safely; business errors do not cause blind retries.
- [ ] Verify happens within 30 minutes; reverse handling is recorded and time-bounded.
- [ ] `X-IPG-Url` is read for a pg-neo terminal instead of hard-coded.
- [ ] Multi-settlement and Government requests are enabled, validated, and tested with SEP.
