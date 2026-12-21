---
slug: timeouts-and-network-uncertainty
title: "Network uncertainty and timeouts"
topic: reliable-communication
kind: concept
summary: "Understand the three states of every remote call (Success, Failure, Unknown), set explicit timeouts, and propagate deadlines across hops."
goal: "Explain the Two Generals Problem, configure connection and read timeouts, and prevent wasted work with deadline propagation."
requires: [api-gateways]
youtube: Z9d6-FDHk58
youtubeLength: "3:27"
aliases: [the-two-generals-and-network-uncertainty, timeout-strategies]
tags: [timeouts, two-generals, deadline-propagation, reliability, networking]
related: [retries-and-jitter, idempotency-keys, circuit-breakers]
---
## Why you need it

> **Key idea:** A slow, hanging dependency is often **worse than a fast error**, and every network
> timeout leaves you in an **Unknown** state — not a confirmed failure.

On one computer, calling a function has two outcomes: it returns a result or throws an error. Over
a network, there is a third outcome that changes everything: **no reply at all**.

## The Two Generals Problem and three RPC states

Imagine two allied generals on opposite hills trying to agree on an attack time using messengers
crossing a hostile valley. Even if General 2 receives the message and sends an acknowledgment,
General 2 cannot be sure the acknowledgment survived the trip back — requiring an infinite chain of
acknowledgments.

Computer scientists proved that **two parties can never reach 100% certainty over an unreliable
channel**. For BookShelf's Checkout calling a Payment Gateway, every network call therefore has
**three** possible states:

1. **Success:** You received `200 OK` / `201 Created`. The card was charged.
2. **Failure:** You received a clear error like `400 Bad Request` or `402 Payment Required`. The
   card was not charged.
3. **Unknown (Timeout):** No response arrived before the deadline. The packet might have dropped on
   the way there, the gateway might have crashed mid-charge, **or the card was already charged and
   the `200 OK` dropped on the way back!**

```sequence
@steps
actor checkout: Checkout Service @primary
actor net: Network @amber
actor pay: Payment Gateway @blue
checkout -> net: POST /charges ($38.00)
= Checkout sends the charge request.
net -> pay: Packet delivered
= The Payment Gateway receives it normally.
note pay: Card charged ($38.00) @green
= The customer's card is genuinely charged.
pay -> net: 200 OK (ch_99)
= The gateway sends the receipt back.
note net: Response packet dropped! @red
= A switch reboot drops the reply in flight.
note checkout: 5s timeout -> State is UNKNOWN! @amber
= Checkout has no way to tell whether the card was charged or never reached the gateway.
```

> **You might think:** A 5-second timeout means the remote server failed to process the request.
>
> **Actually:** A timeout means **only** that you stopped waiting. Blindly retrying a non-idempotent
> `POST /charges` after a timeout can double-charge the customer (lesson 13.3 solves this with
> idempotency keys).

## Setting explicit timeouts

Without explicit timeouts (and many HTTP client libraries default to **no timeout at all**!), one
frozen downstream database holds every caller thread and socket open until BookShelf runs out of
threads and crashes across the entire cluster.

Set two distinct timeouts on every network client (HTTP, gRPC, Redis, PostgreSQL):

- **Connection timeout (`1–3 seconds`):** Max time to complete TCP + TLS handshakes. Fails fast if
  the remote host is unreachable.
- **Read / request timeout (calibrated from `p99` + margin):** Max time to wait for a response
  after connecting.

## Deadline propagation (timeout budgets)

Static per-hop timeouts break down across multi-service call chains. Suppose the browser gives
BookShelf a `3.0 s` total deadline. If Checkout already spent `2.6 s`, Inventory only has `0.4 s`
left — not a fresh `3.0 s`!

> **Deadline propagation:** attaching the absolute remaining time budget to outbound requests
> (`X-Request-Deadline` in HTTP, or native deadlines in gRPC context) so downstream services cancel
> immediately if the caller has already given up.

```flow
browser: Reader (3.0 s budget) @neutral
gw: API Gateway (-0.5 s) @primary
order: Order Service (-2.6 s) @amber
inv: Inventory (Budget expired!) @red
cancel: Canceled immediately | 0 DB work @green
browser -> gw
gw -> order
order -> inv
inv -> cancel
```

```http
GET /api/v1/inventory/books/42 HTTP/1.1
Host: inventory.internal
X-Request-Deadline: 1764308435.500
```

## Common mistakes

- **Leaving HTTP or database clients at default timeouts.** Many languages default to infinite read
  timeouts, letting one stalled peer exhaust all worker threads.
- **Making a downstream timeout longer than the upstream timeout.** If Order times out at 3 s while
  Inventory times out at 10 s, Inventory keeps running expensive queries for 7 seconds after Order
  already hung up.
- **Treating timeouts as confirmed failures.** Never assume a timed-out `POST` did not happen.

## Recap

- The **Two Generals Problem** explains why distributed calls have three states: **Success**,
  **Failure**, and **Unknown**.
- Always configure explicit **connection timeouts** and **read timeouts** on every remote client.
- Use **deadline propagation** so downstream services abort work immediately once the caller's
  overall budget expires.

**Now that calls fail fast instead of hanging forever, how should BookShelf retry transient glitches
without accidentally DDoSing itself?** Next, lesson 13.2 teaches exponential backoff and full jitter.
