---
slug: idempotency-keys
title: "Idempotency keys"
topic: reliable-communication
kind: task
summary: "Make non-idempotent HTTP POST checkouts safely retryable with client-generated Idempotency-Key headers and stored responses."
goal: "Design and implement an idempotency-key store that deduplicates retried POST requests and handles in-flight races and payload mismatches."
requires: [retries-and-jitter]
youtube: wN9ddvad8QA
youtubeLength: "3:02"
aliases: []
tags: [idempotency, api-design, retries, payments, reliability]
related: [rest-and-http, timeouts-and-network-uncertainty, retries-and-jitter, workshop-reliable-checkout]
---
## Why you need it

> **Key idea:** An **idempotency key** turns a dangerous `POST /orders` retry into a **safe replay
> of the original receipt**, guaranteeing a shopper is charged at most once.

Remember the Two Generals timeout from lesson 13.1: Maya clicks **Pay $38** on BookShelf, the
server charges her card, and her subway train enters a tunnel before the `201 Created` reaches her
phone. When signal returns, her app retries `POST /api/v1/orders`. Without protection, BookShelf
creates two orders and charges her $76.

## How the Idempotency Key pattern works

Popularized by Stripe's Payments API, the pattern works in four steps:

1. **Client generates a unique token** (typically a UUIDv4) when the user clicks **Pay**, and sends
   it in the `Idempotency-Key` header. All retries of that *same* checkout attempt reuse the exact
   same key.
2. **Server checks its idempotency table** (in PostgreSQL or Redis) scoped to `(user_id, key)`.
3. **First time seen:** Record the key as `IN_PROGRESS` (plus a hash of the request body), execute
   the checkout transaction, save the HTTP status and response JSON, and mark it `COMPLETED`.
4. **Retry with same key:** Skip all business logic and return the **exact saved response**!

Step through a dropped reply followed by a safe retry:

```sequence
@steps
actor phone: BookShelf App | key: 7f8c-1a2e
actor api: Checkout API @primary
actor db: Orders + Idempotency DB @blue
phone -> api: POST /orders (Idempotency-Key: 7f8c-1a2e)
= The client generates one UUID for this checkout click.
api -> db: Insert key IN_PROGRESS + create order + save 201
= The server processes the order once and stores the exact 201 JSON response under key 7f8c-1a2e.
db --> api: Committed (ord_9941)
= Order and idempotency record commit atomically together.
note api: Response lost in subway tunnel! @red
= The phone times out and never receives the 201 Created reply.
phone -> api: Retry POST /orders (same key: 7f8c-1a2e)
= The app retries with backoff and the exact same Idempotency-Key header.
api -> db: Lookup key 7f8c-1a2e
= The server finds the COMPLETED record instead of charging again.
db --> api: Cached 201 Created (ord_9941)
= Zero duplicate order and zero double charge.
api --> phone: 201 Created (ord_9941) | replayed
= Maya sees her single confirmed order receipt cleanly.
```

## Two subtle edge cases you must handle

1. **Concurrent duplicate while still running (`IN_PROGRESS`):** Maya double-clicks **Pay** 50 ms
   apart. The second request arrives while the first is still talking to the payment gateway.
   Return **`409 Conflict`** (with `Retry-After: 1`) so the second call does not run concurrently.
2. **Same key reused with a *different* payload:** A buggy client reuses `7f8c-1a2e` for a
   different cart total ($99 instead of $38). Compare the saved `request_hash` and reject with
   **`422 Unprocessable Entity`**!

> **You might think:** Generating the idempotency key on the *server* is simpler than trusting
> clients to send one.
>
> **Actually:** A server-generated key defeats the entire point! When the first request's response
> drops in flight, the client never learns the server's key — so the retry would generate a brand-new
> key and double-charge anyway. The **client** must generate the key before sending attempt #1.

## Try it

Define BookShelf's `Idempotency-Key` request contract and PostgreSQL table.

**Step 1. Send the checkout request with a client-generated UUID.**

```http
POST /api/v1/orders HTTP/1.1
Host: api.bookshelf.example
Authorization: Bearer eyJhbGciOi...
Idempotency-Key: 7f8c1a2e-4b6d-4911-b0e7-8c4392a87b12
Content-Type: application/json

{
  "items": [{ "book_id": 42, "quantity": 2 }],
  "currency": "USD"
}
```

**Step 2. Create the PostgreSQL idempotency table with a composite primary key and 24-hour expiry.**

```sql
/* schema/idempotency-keys.sql */
CREATE TABLE idempotency_keys (
  user_id UUID NOT NULL,
  key TEXT NOT NULL,
  request_hash TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('IN_PROGRESS', 'COMPLETED')),
  response_status INT,
  response_body JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL DEFAULT NOW() + INTERVAL '24 hours',
  PRIMARY KEY (user_id, key)
);
```

Scoping the primary key to `(user_id, key)` ensures one user can never collide with or read another
user's cached checkout response. A nightly cleanup job deletes rows past `expires_at` (24 hours is
plenty for retries while keeping the table compact).

**Result:** BookShelf's checkout API safely handles subway disconnects, flaky Wi-Fi retries, and
impatient double-clicks with zero duplicate orders.

## Common mistakes

- **Forgetting to scope keys by `user_id`.** A global key table lets a malicious caller guess or
  reuse someone else's key and read their cached receipt.
- **Skipping `request_hash` verification.** Silently returning an old receipt when a buggy client
  reuses a key for a new cart hides real bugs.
- **Keeping `IN_PROGRESS` keys forever after a crash.** If the server crashes before calling the
  payment provider, delete or time out the lock so the shopper is not permanently locked out of that
  key.

## Recap

- **Idempotency keys** are client-generated UUIDs sent on `POST` requests so retries safely replay
  the original result instead of executing twice.
- Store `(user_id, key, request_hash, status, response)` with a 24-hour TTL in PostgreSQL or Redis.
- Return `409 Conflict` for concurrent `IN_PROGRESS` duplicates and `422 Unprocessable Entity` if a
  key is reused with a different request body.

**You have every Track 2 building block in place.** Next, lesson 13.4 puts Chapters 8–13 together in
a hands-on Design Workshop: **BookShelf's Reliable Order Checkout**.
