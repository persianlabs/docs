---
id: payping
name: PayPing
name_fa: "پی‌پینگ"
aliases: ["PayPing", "پی پینگ"]
category: payment
website: "https://payping.ir"
official: true
verified_at: "2026-12-16"
ai_artifacts:
  - type: openapi
    url: "https://statics.payping.ir/openapi.json"
    official: true
    note: "OpenAPI 3.0.0, title 'مستندات سرویس‌های پلتفرم مالی پی‌پینگ', version v1-v2-v3, 59 paths, servers https://api.payping.ir/ (272,721 bytes). Rendered via ReDoc at https://docs.payping.ir/"
  - type: mcp
    url: "https://github.com/sepehr071/payping-mcp"
    official: false
    note: "Community MCP server (unofficial; README says so): balance, sales, transactions, customers, products, coupons, invoices, payment links."
local_docs:
  - path: "guides/PAYPING.md"
    title: "PayPing Payment v3 integration guide"
    source: "gw-docs/PAYPING.md (derived from PayPing v1–v3 API material, 2026-08-19)"
---

# PayPing (پی‌پینگ)

> **Category:** [پرداخت](/categories/payment.md) · **Website:** <https://payping.ir> · **Official:** yes · **Verified:** 2026-12-16
> **Local documentation:** [Full guide included below](#local-documentation)

Iranian payment gateway and financial platform (payments, invoicing, payment links).

## AI artifacts

| Type | URL | Notes |
| --- | --- | --- |
| OpenAPI | https://statics.payping.ir/openapi.json | OpenAPI 3.0.0, 59 paths, v1/v2/v3 |
| ReDoc UI | https://docs.payping.ir/ | "PayPing API Specification" |
| MCP (community) | https://github.com/sepehr071/payping-mcp | Unofficial PayPing MCP server |
| Local guide | [Full local guide](#local-documentation) | v3 hosted-payment flow + callback/verify/reverse |

## API quick facts
- Base URL: `https://api.payping.ir` (server in OpenAPI spec)
- Auth: `Authorization: Bearer <access-token>`
- Key paths: `POST /v3/pay`, `POST /v3/pay/verify`, `POST /v3/pay/reverse`, `/v3/pay/start/{paymentCode}`

## Notes
- No llms.txt found (`payping.ir/llms.txt`, `docs.payping.ir/llms.txt` = 404).
- `api.payping.ir/swagger.json` and `/openapi.json` are 404; the spec lives at `statics.payping.ir/openapi.json`.
- Local guide copied from gw-docs.

---

<a id="local-documentation"></a>

> **Local guide:** PayPing Payment v3 integration guide · Source: gw-docs/PAYPING.md (derived from PayPing v1–v3 API material, 2026-08-19)

# PayPing (`payping.ir`) — payment gateway integration

> **Scope:** PayPing Payment v3, the hosted card-payment flow. This file is deliberately implementation-oriented: create a payment server-side, redirect the buyer, validate the POST callback, and verify on the server. It does **not** treat a browser return as proof of payment.
>
> **Source and freshness:** derived from the supplied *PayPing Financial Platform Services v1–v3* API material on 2026-08-19. Re-check the provider's current API documentation and your merchant agreement before deployment.

## At a glance

| Item | Value |
| --- | --- |
| API base URL | `https://api.payping.ir` |
| Authentication | `Authorization: Bearer <access-token>` |
| Currency | **Toman** for all services |
| Date/time zone | UTC |
| Primary API version | Payment v3 (the provider recommends migration to it) |
| Successful callback | HTTP `POST`, `application/x-www-form-urlencoded`, to the `returnUrl` supplied at creation |
| Verification deadline | Call Verify within **10 minutes** after a successful bank payment |
| Optional reversal | Must set `isReversible: true` at creation; reversal is available up to **30 minutes** after successful verification |

## Prerequisites

1. Create and activate the merchant account and payment gateway with PayPing.
2. Obtain an **access token** from the developer console. Keep it in a server-side secret store; never send it to a browser, mobile client, repository, or application log.
3. Register/use an HTTPS callback endpoint, for example `https://merchant.example/payments/payping/callback`.
4. Generate a unique immutable `clientRefId` for every order and persist it before contacting PayPing.
5. Store money in integer **Toman**, never floating point. Confirm any minimum/maximum/fee rules in the merchant dashboard.

## End-to-end flow

```text
Merchant server                 PayPing                     Buyer / bank
      | POST /v3/pay              |                              |
      |-------------------------->|                              |
      | paymentCode, url          |                              |
      |<--------------------------|                              |
      | redirect to url ----------------------------------------->|
      |                            |<-------- card payment -------|
      | POST returnUrl (status, payment data)                     |
      |<---------------------------|                              |
      | validate callback + POST /v3/pay/verify                   |
      |-------------------------->|                              |
      | verified payment data      |                              |
      |<--------------------------|                              |
      | mark order paid exactly once                              |
```

**Important:** `status=1`, a returned `paymentCode`, or a redirect back to your site is not enough to fulfill an order. Fulfill only after a successful Verify response whose `amount` and `clientRefId` match the order you created.

## 1. Create a payment

`POST https://api.payping.ir/v3/pay`

Headers:

```http
Authorization: Bearer <ACCESS_TOKEN>
Content-Type: application/json
Accept: application/json
```

Request fields:

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `amount` | integer | yes | Payment instruction amount, in Toman |
| `returnUrl` | string | yes | Merchant callback URL |
| `payerIdentity` | string/null | no | Payer mobile number or email; a mobile number can show saved cards on the gateway |
| `payerName` | string/null | no | Payer name |
| `description` | string/null | no | Payment description |
| `clientRefId` | string/null | no, strongly recommended | Merchant's unique order/reference ID |
| `isReversible` | boolean | no | Default `false`; set `true` only when this payment may be reversed |
| `IsBlocked` | boolean | no | Default `false`; creates a blocked payment for a later split operation |

Example:

```bash
curl --request POST 'https://api.payping.ir/v3/pay' \
  --header 'Authorization: Bearer <ACCESS_TOKEN>' \
  --header 'Content-Type: application/json' \
  --data '{
    "amount": 125000,
    "returnUrl": "https://merchant.example/payments/payping/callback",
    "payerIdentity": "09121234567",
    "description": "Order 100045",
    "clientRefId": "order-100045",
    "isReversible": true,
    "IsBlocked": false
  }'
```

On HTTP `200`, persist at minimum `paymentCode`, the requested `amount`, `clientRefId`, and the order ID. The response includes:

| Field | Meaning |
| --- | --- |
| `paymentCode` | PayPing payment identifier; use it for redirect, verification, and reversal |
| `url` | Hosted payment URL; redirect the buyer to this value |
| `amount` | Payment instruction amount |
| `payerWage`, `businessWage`, `paypingVat` | Fee/tax components reported by PayPing |
| `gatewayAmount` | Final amount the buyer is directed to pay; it can differ from `amount` under the merchant's fee configuration |

### Redirect the buyer

Use the `url` from the create response. The documented alternative start route is:

```text
GET https://api.payping.ir/v3/pay/start/{paymentCode}
```

Do not create a second payment merely because the buyer refreshes, navigates back, or the callback is delayed. Reuse/reconcile the existing pending order where your business rules permit it.

## 2. Receive and validate the callback

PayPing automatically sends the result to the original `returnUrl` as a form-encoded HTTP POST. Make the endpoint public over HTTPS and accept POST only.

Expected logical fields:

| Field | Meaning |
| --- | --- |
| `status` | `1` means the bank-payment step succeeded; `0` means it did not |
| `errorCode` | PayPing error code when not successful |
| `data.clientRefId` | Merchant reference |
| `data.paymentCode` | PayPing payment code |
| `data.paymentRefId` | PayPing payment tracking ID; present for successful payment |
| `data.amount` | Payment instruction amount |
| `data.gatewayAmount` | Final amount at the gateway |
| `data.cardNumber` | Payer card number when supplied by the payment route |
| `data.cardHashPan` | Hashed payer-card value when supplied by the payment route |

Before verification, locate the order by `clientRefId` and check that its stored `paymentCode` and amount equal the callback values. If `status` is not `1`, show a recoverable failure state. If values do not match, stop processing, retain evidence, and investigate—do not verify or fulfill.

The callback is a navigation/result notification, not an authenticated settlement decision. Call Verify from the backend even if all callback fields look correct.

## 3. Verify and fulfill

`POST https://api.payping.ir/v3/pay/verify`

```json
{
  "paymentRefId": 987654321,
  "paymentCode": "<payment-code>",
  "amount": 125000
}
```

On HTTP `200`, compare the response's `amount` and `clientRefId` to the order record again. Then atomically transition the order to `paid` and record the PayPing IDs. Enforce a unique constraint or equivalent idempotency guard around `paymentCode`/`paymentRefId` so two callbacks or retries cannot ship twice.

Typical successful response fields: `amount`, `cardNumber`, `cardHashPan`, `clientRefId`, `paymentRefId`, `code`, `payedDate`, `payerWage`, `businessWage`, `gatewayAmount`, `paypingVat`, and `sharedPaymentItems`.

### Verify response handling

| HTTP status | Meaning / action |
| --- | --- |
| `200` | Verified. Validate values and fulfill once. |
| `202` or `502` | Verification is still processing. Do **not** start another payment; retry Verify with bounded backoff. |
| `409` + `metaData.code = 110` | Payment was already verified. Treat it as an idempotent reconciliation case: look up your stored result before any fulfillment. |
| `400`, `500`, other error | Retain request/response metadata, leave order pending or failed according to business policy, and reconcile safely. |

The provider says a payment becomes invalid and its funds are returned to the payer if Verify is not called within 10 minutes of a successful bank payment. Build monitoring for pending callbacks and verification retries.

## Reversal (refund to payer card)

`POST https://api.payping.ir/v3/pay/reverse`

```json
{
  "paymentRefId": 987654321,
  "paymentCode": "<payment-code>"
}
```

Requirements stated by the provider:

- The payment was created with `isReversible: true`.
- The payment is successful and has been verified.
- Request reversal no later than 30 minutes after successful verification.

Persist the reversal request and result. `200` returns reversal data such as `amount`, `clientRefId`, `paymentRefId`, `code`, `gatewayAmount`, `reversedDate`, and any `sharedPaymentItems`. Do not mark an order refunded until the successful reversal result is stored.

## Optional payment capabilities

### Shared payment

Create a split payment with `POST /v3/pay/shared`. Its request contains the ordinary payment metadata (`returnUrl`, payer information, `clientRefId`, `isReversible`) plus `items`, an array of share records. Use the exact `SharedPaymentItemModel` contract from the current PayPing API reference; do not guess field names or shares.

For a split after payment, create the original transaction blocked (`IsBlocked: true`), complete it successfully, then call the provider's split operation with at least one valid beneficiary. A payment cannot be split twice.

### Delete a pending payment

`DELETE /v3/pay` with JSON body `{ "paymentCode": "..." }` deletes an eligible transaction and returns `204`. A payment that has reached the gateway at least once cannot be deleted; treat the documented `129` code as a normal business-state conflict, not a retryable transport failure.

## Installment service (BNPL)

> This is a separate merchant capability from card-gateway Payment v3. It requires PayPing's BNPL merchant access and the relevant OAuth/Bearer scope. Use `bnpl:merchantread` for reads and `bnpl:merchantwrite` for changes. Do not assume that an ordinary gateway token is authorized for these routes.

The BNPL API base is the same: `https://api.payping.ir`. Amounts follow the platform's documented **Toman** unit.

### 1. Get available BNPL options

`GET /v1/bnpl/merchant/options/get` — scope: `bnpl:merchantread`

Returns the merchant's available `credits`, `guarantors`, and `contractId`. Retrieve this before creating an order when the checkout needs to offer selectable credit/plan options. Treat the IDs/details returned by this endpoint as the source of truth for the merchant's contract.

### 2. Create an installment order

`POST /v1/bnpl/merchant/order/create` — scope: `bnpl:merchantwrite`

```json
{
  "amount": 125000,
  "mobile": "09121234567",
  "description": "Order 100045",
  "callbackUrl": "https://merchant.example/payments/payping/bnpl/callback",
  "cancelUrl": "https://merchant.example/checkout/cancelled",
  "refId": "order-100045",
  "targetPlans": ["<plan-code>"]
}
```

| Field | Required | Meaning |
| --- | --- | --- |
| `amount` | yes | Order amount (integer) |
| `mobile` | yes | Customer mobile number |
| `description` | no | Order description |
| `callbackUrl` | yes | URL for the result/return flow |
| `cancelUrl` | no | URL to use when the buyer cancels |
| `refId` | yes | Merchant's unique order reference; store before API call |
| `targetPlans` | no | Array of requested BNPL plan codes |

A successful response contains:

```json
{
  "redirectUrl": "https://...",
  "orderTrackingCode": "..."
}
```

Persist `orderTrackingCode`, `refId`, amount, selected plan(s), and the initial order status, then redirect the buyer to `redirectUrl`. As with card payments, do not mark the merchant order paid merely because the user was redirected or returned; reconcile it with the order detail/reporting endpoint and the provider-approved result flow.

### 3. List installment orders

`GET /v1/bnpl/merchant/order/list` — scope: `bnpl:merchantread`

Supported query filters in the supplied API reference:

| Query parameter | Purpose |
| --- | --- |
| `fromDate`, `toDate` | Date-time window |
| `consumerName`, `mobile` | Customer filters |
| `creditAmount` | Credit amount filter |
| `trackingCode` | PayPing order tracking code |
| `orderStatusRequest` | Order-status filter |
| `pageSize`, `pageNumber` | Pagination |

The response contains `orders` and `total`. The general pagination rule in the supplied reference is a default maximum of 10 items when no paging is supplied and a maximum of 50 items per request. Poll/reconcile sparingly and persist your own last-known status rather than continuously querying every order.

### 4. Get installment order detail

`GET /v1/bnpl/merchant/order/detail` — scope: `bnpl:merchantread`

Query parameters:

| Parameter | Meaning |
| --- | --- |
| `trackingCode` | PayPing's `orderTrackingCode` |
| `clientRefId` | Merchant reference (use the same value stored as `refId` at creation) |

Use this route for server-side reconciliation of an individual order. Require both the PayPing tracking code and your stored merchant reference; reject a result that cannot be bound to the expected local order.

### 5. List installment plans

`GET /v1/bnpl/merchant/plan/list` — scope: `bnpl:merchantread`

Returns the plans available under the merchant's BNPL configuration. Fetch plans from PayPing instead of hard-coding duration, fee, credit, guarantor, or availability information into checkout.

### 6. Enable or disable a plan

`PUT /v1/bnpl/merchant/plan/toggle-active` — scope: `bnpl:merchantwrite`

```json
{
  "planCode": "<plan-uuid>",
  "isActive": true
}
```

The success response returns `planCode`. This changes a merchant configuration, so protect it behind an authorized administrative action and record an audit entry (actor, previous state, requested state, time, and response trace ID).

### 7. Change wallet credit

`POST /v1/bnpl/merchant/contract/change-wallet-credit-amount` — scope: `bnpl:merchantwrite`

```json
{
  "creditCode": "<credit-uuid>",
  "walletCreditAmount": 500000
}
```

The response includes `isSuccess`, `message`, `total`, `remaining`, and `consumed`. This is a financial configuration action; require elevated authorization and display the provider-confirmed balances after the change. Never calculate or overwrite balances from the request alone.

### BNPL implementation checklist

- [ ] Merchant account is approved for BNPL and token has only the required scopes.
- [ ] `refId` is unique and is mapped persistently to one internal order.
- [ ] Plans/options are loaded from PayPing and not trusted from the browser.
- [ ] `redirectUrl` is used only after the order creation response is stored.
- [ ] Every result is reconciled server-side using `orderTrackingCode` and `clientRefId`/`refId`.
- [ ] Plan toggles and wallet-credit changes have role checks and audit logs.
- [ ] Pagination obeys the supplied maximum of 50 items per request.

### Other platform APIs deliberately excluded

The supplied reference also includes invoices, products, coupons, customers, file uploads, and bank/identity/service inquiries. They are outside the requested payment and installment scope and are intentionally not documented in this file.

## Authentication and OAuth

For a merchant's own resources, use an access token in the `Authorization` header. For an app that accesses another PayPing user's data, use the authorization-code OAuth flow and request only the minimum scopes needed.

Notable scopes in the supplied reference: `profile`, `email`, `nationalcode`, `birthday`, `shaba`, `phone`, `pay:read`, `pay:write`, `product:read`, `product:write`, `coupon:read`, `coupon:write`, `customer:read`, `customer:write`, `invoice:read`, `invoice:write`, `upload:write`, `inquiry:bankInquiry`, `inquiry:identityInquiry`, `inquiry:facilityInquiry`, `bnpl:merchantread`, and `bnpl:merchantwrite`.

Treat national ID, birth date, mobile, card, and IBAN data as sensitive personal/financial data. Request and retain it only where lawful and necessary; redact it from logs and support tickets.

## Error model and operational handling

Standard HTTP responses in the supplied reference include `200` success, `400` bad request, `401` unauthenticated, `403` unauthorized, `404` not found, `500` server error, and `503` unavailable. Error bodies can contain:

```json
{
  "type": "https://datatracker.ietf.org/doc/html/rfc7231#section-6.5.1",
  "title": "ValidationException",
  "status": 400,
  "instance": "/v3/pay",
  "paypingTraceId": "...",
  "metaData": {
    "code": 101,
    "errors": [{ "message": "..." }]
  }
}
```

Always store `paypingTraceId` with a sanitized error record; it is the identifier PayPing asks for in support requests. Do not log access tokens, full card numbers, or raw personal data.

Selected business error codes:

| Code | Meaning | Safe response |
| --- | --- | --- |
| `101` | Invalid submitted data | Fix validation; do not blind-retry. |
| `102` | No active gateway for merchant | Configuration/support action required. |
| `103` | Merchant token not accepted | Rotate/check token; never expose it. |
| `105` | Invalid return URL | Correct registered/allowed callback address. |
| `109` | Payment is under review | Reconcile later; do not create a duplicate. |
| `110` | Already paid/verified context | Reconcile existing order. |
| `121` | Verify requires a successful payment | Do not fulfill. |
| `122` | Payment not found / invalid data | Validate stored references. |
| `123` | Already verified | Idempotency case; do not fulfill twice. |
| `127` | Buyer canceled or payment time expired | Mark/carry as failed or expired. |
| `129` | Payment state forbids deletion | Do not retry deletion. |
| `134` | Not reversible | Do not retry; use support/business policy. |
| `135`, `136` | Reversal time limit expired | Do not retry. |
| `137` | Incorrect amount | Investigate stored order amount. |
| `155` | Verification processing | Retry Verify with bounded backoff. |
| `156` | Reversal processing | Reconcile/retry cautiously. |

Codes marked by the source as internal/service-side (including `102`, `103`, `106`, `108`, `111`, `112`, `114`, `124`, `126`, `130`, and `131`) should be reported to PayPing with the recorded `paypingTraceId` after reasonable retry/reconciliation rules.

## Recommended order state machine

```text
created -> payment-created -> redirected -> callback-received -> verifying -> paid
                                      |                         \-> verification-pending
                                      \-> failed / expired
paid -> reversal-requested -> reversed
```

Keep the original order total as the fulfillment amount. Record `gatewayAmount` separately because fees can alter what is presented at the gateway. Never infer settlement or success from a client-controlled URL/query/form value.

## Production checklist

- [ ] Token is server-only and rotated through a secret-management workflow.
- [ ] `clientRefId` is unique, stored before creation, and maps to exactly one order.
- [ ] Amount is integer Toman, stored with the order before redirect.
- [ ] Callback only accepts POST form data and performs no fulfillment by itself.
- [ ] Verify happens server-to-server within the 10-minute deadline.
- [ ] Verify compares returned `amount` and `clientRefId` to database records.
- [ ] Duplicate callbacks and retries are idempotent.
- [ ] `202`, `502`, and `155` trigger reconciliation/retry—not a new checkout.
- [ ] `paypingTraceId` is retained for errors, while tokens/card/identity data are redacted.
- [ ] Reversal is enabled at payment creation only if required and is time-bounded.
- [ ] You have tested success, cancellation, duplicate callback, pending Verify, invalid amount, and reversal paths in the environment approved by PayPing.
