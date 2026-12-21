---
slug: retries-and-jitter
title: "Retries, exponential backoff and jitter"
topic: reliable-communication
kind: task
summary: "Recover cleanly from transient network blips while preventing synchronized retry storms with exponential backoff and full jitter."
goal: "Implement bounded retries with exponential backoff and full jitter, and distinguish retryable errors from permanent client errors."
requires: [timeouts-and-network-uncertainty]
youtube: 44vF5I8P8Z0
youtubeLength: "3:31"
aliases: [exponential-backoff-and-jitter]
tags: [retries, exponential-backoff, jitter, resilience, reliability]
related: [timeouts-and-network-uncertainty, idempotency-keys, circuit-breakers]
---
## Why you need it

> **Key idea:** Naive immediate retries turn a 2-second hiccup into a **self-inflicted DDoS** called
> a **retry storm**.

Suppose BookShelf's inventory database blips for 2 seconds while 5,000 shoppers are browsing. If
every client immediately retries every 100 ms in a tight loop, the recovering database gets slammed
with **50,000 requests per second** and never comes back up.

## Exponential backoff and full jitter

Two simple mathematical rules keep retries calm and effective:

### 1. Exponential backoff (with a cap)
Double the ceiling wait time after each consecutive failure, up to a maximum cap (such as `10 s`):

```text
ceiling = min(max_cap, base × 2^attempt)
# With base = 100 ms, max_cap = 10,000 ms:
# Attempt 0 -> 100 ms, Attempt 1 -> 200 ms, Attempt 2 -> 400 ms, Attempt 3 -> 800 ms
```

### 2. Full jitter
Even with exponential backoff, if 5,000 clients fail at the exact same millisecond, all 5,000 sleep
for `100 ms` and slam the server together in synchronized waves (`100 ms`, `200 ms`, `400 ms`)!

In his classic AWS engineering analysis (*Exponential Backoff and Jitter*), Marc Brooker showed
that **Full Jitter** — picking a uniform random wait between `0` and the exponential ceiling —
breaks synchronized waves and delivers the lowest server contention:

```text
sleep_ms = random(0, min(max_cap, base × 2^attempt))
```

```flow
blip: 5,000 Failed Clients at T0 @neutral
no-jit: Backoff WITHOUT Jitter | synchronized 100ms / 200ms / 400ms spikes @red
with-jit: Backoff WITH Full Jitter | smooth spread across 0..800ms @green
blip -> no-jit
blip -> with-jit
```

## What to retry — and what NEVER to retry

| Error / status | Retry? | Why |
|---|---|---|
| Network drop / timeout (on idempotent call) | **Yes** | Transient packet loss or brief restart |
| `429 Too Many Requests` | **Yes** (respect `Retry-After`) | Quota will refill shortly |
| `502`, `503`, `504` | **Yes** | Temporary upstream restart or overload |
| `400`, `401`, `403`, `404`, `422` | **Never** | Permanent client/input error — retrying wastes load |

> **You might think:** Adding 3 retries at *every* microservice layer (Browser → Gateway → Order →
> Inventory) makes checkout extra resilient.
>
> **Actually:** Layered retries **multiply** exponentially! Three retries across 4 layers creates
> `3^4 = 81×` traffic amplification during an outage (**retry amplification**). Retry at **one
> well-chosen layer** (typically near the caller edge) and enforce a tight retry budget (e.g., max
> 10% extra traffic).

## Try it

Write a reusable Node.js retry helper using bounded attempts, transient error filtering, and Full
Jitter.

**Step 1. Implement `retryWithFullJitter`.**

```javascript
// src/retry.js
const RETRYABLE = new Set([429, 502, 503, 504]);

export async function retryWithFullJitter(fn, { maxAttempts = 4, baseMs = 100, capMs = 5000 } = {}) {
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return await fn();
    } catch (err) {
      const transient = err.isNetworkError || RETRYABLE.has(err.status); // ①
      if (attempt === maxAttempts - 1 || !transient) throw err;          // ②

      const ceiling = Math.min(capMs, baseMs * 2 ** attempt);            // ③
      const sleepMs = Math.floor(Math.random() * ceiling);               // ④
      await new Promise((r) => setTimeout(r, sleepMs));
    }
  }
}
```

① Only retry genuine transient failures (`429`, `502`, `503`, `504`, or socket errors).
② Stop immediately on permanent `4xx` errors or once `maxAttempts` is exhausted.
③ Double the wait ceiling each attempt, capped at `capMs`.
④ Apply Full Jitter: sleep a random duration in `[0, ceiling)`.

**Step 2. Check the wait ceilings across attempts (`baseMs = 100`, `capMs = 5000`).**

```text
Attempt 0 fails -> random sleep in [0, 100 ms)
Attempt 1 fails -> random sleep in [0, 200 ms)
Attempt 2 fails -> random sleep in [0, 400 ms)
Attempt 3 fails -> throws error to caller (bounded — never loops forever)
```

**Result:** Transient blips recover automatically in under a second, permanent client mistakes fail
immediately, and recovering BookShelf servers see smooth load instead of synchronized spikes.

## Common mistakes

- **Retrying without a cap on attempts or delay.** Infinite loops pin worker threads forever.
- **Retrying `400 Bad Request` or `404 Not Found`.** Sending invalid input four times produces the
  same error four times and clutters logs.
- **Retrying a `POST /orders` without an idempotency key.** That turns a flaky Wi-Fi connection into
  duplicate customer orders (fixed in the next lesson!).

## Recap

- **Exponential backoff** doubles wait ceilings (`min(cap, base × 2^attempt)`) to relieve pressure
  on struggling backends.
- **Full Jitter** randomizes waits inside `[0, ceiling)` to eliminate synchronized retry waves.
- Only retry transient failures (`429`, `502`, `503`, `504`, network drops), bound max attempts,
  and avoid stacking retries across multiple microservice hops.

**Retries are now smooth — but still unsafe for non-idempotent `POST` checkouts.** Next, lesson
13.3 adds idempotency keys so clients can safely retry payments without ever double-charging.
