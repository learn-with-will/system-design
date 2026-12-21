---
slug: rate-limiting-algorithms
title: "Rate limiting algorithms"
topic: traffic-control
kind: task
summary: "Compare Token Bucket, Leaky Bucket, Fixed Window, Sliding Window Log, and Sliding Window Counter, and code the key algorithms."
goal: "Choose among the five rate limiting algorithms by burst tolerance and memory cost, and implement Token Bucket and Sliding Window Counter."
requires: [rate-limiting]
youtube: lvoWpfCNhrQ
youtubeLength: "3:11"
aliases: [token-bucket-and-leaky-bucket, fixed-and-sliding-window-algorithms]
tags: [rate-limiting, token-bucket, leaky-bucket, sliding-window, algorithms]
related: [rate-limiting, distributed-rate-limiting, workshop-rate-limiter]
---
## Why you need it

> **Key idea:** "100 requests per minute" behaves completely differently depending on whether your
> algorithm **allows short bursts**, **smooths output**, or suffers from **window-edge doubling**.

When BookShelf enforces 100 requests/minute on its search API, should a reader who was idle for 50
seconds be allowed to click 10 times quickly? And what happens if a bot fires 100 requests at
`12:00:59` and 100 more at `12:01:01`?

## Five classic rate-limiting algorithms

### 1. Token Bucket
A bucket holds up to `B` tokens and refills at a steady rate `R` tokens/sec (capped at `B`). Each
request consumes 1 token; if empty, reject with `429`.
- **Key trait:** **Allows short bursts** up to capacity `B`, using only two numbers per client
  (`tokens` and `last_refill_ms`). Standard for web APIs (AWS, Stripe).

### 2. Leaky Bucket
Incoming requests enter a fixed-size FIFO queue and drain out ("leak") at a **strictly constant**
output rate `R`. If the queue is full, new requests drop.
- **Key trait:** Smooths bursty traffic into a perfectly steady outflow — ideal for protecting
  fragile downstream writers, though queuing adds variable latency to interactive APIs.

### 3. Fixed Window Counter
Counts requests inside rigid clock buckets (`12:00`, `12:01`, `12:02`).
- **Fatal flaw (boundary burst bug):** With a limit of 100/min, a bot sends 100 requests at
  `12:00:59` and 100 more at `12:01:01`. Both windows see 100, so **200 requests pass in 2
  seconds** — double the limit!

### 4. Sliding Window Log
Stores the exact timestamp of every request in a sorted set, drops timestamps older than 60s, and
counts the rest.
- **Key trait:** 100% exact with zero boundary bursts, but **high memory cost** (`O(N)` timestamps
  stored per user).

### 5. Sliding Window Counter (the memory-efficient hybrid)
Keeps just **two integers** per client — the previous window count and current window count — and
estimates the rolling 60-second total using a weighted average:

```text
Estimated count = prev_count × ((60 − elapsed_seconds) / 60) + current_count
```

Example: limit is `100/min`. The previous minute had `80` requests, the current minute has `30`,
and `18` seconds (`30%`) have elapsed in the current minute (`70%` of the rolling window overlaps
the previous minute):

```text
Estimated = 80 × 0.70 + 30 = 56 + 30 = 86   (≤ 100 -> Allowed)
```

| Algorithm | Memory per client | Allows bursts? | Boundary burst bug? | Best fit |
|---|---|---|---|---|
| **Token Bucket** | Tiny (2 numbers) | Yes (up to capacity `B`) | No | General web APIs |
| **Leaky Bucket** | Queue of size `B` | No (constant outflow) | No | Steady ingestion / shaping |
| **Fixed Window** | Tiny (1 integer) | Yes | **Yes (up to 2×)** | Rough, low-stakes caps |
| **Sliding Window Log** | High (all timestamps) | Controlled | No (100% exact) | Strict low-volume caps |
| **Sliding Window Counter** | Tiny (2 integers) | Controlled | Negligible | High-scale edge limiting (Cloudflare) |

> **You might think:** Token Bucket needs a background `setInterval` timer refilling every user's
> bucket every second.
>
> **Actually:** Running timers for 10 million users wastes huge CPU. Instead, compute newly earned
> tokens **lazily** on request arrival from `elapsed_seconds × refill_rate`!

## Try it

Implement a lazy `TokenBucket` and a `slidingWindowCount` helper in JavaScript.

**Step 1. Write the lazy Token Bucket (no timers needed).**

```javascript
// src/token-bucket.js
export class TokenBucket {
  constructor(capacity, refillPerSec) {
    this.capacity = capacity;
    this.refillPerSec = refillPerSec;
    this.tokens = capacity;
    this.lastMs = 0;
  }

  allow(nowMs) {
    const elapsed = (nowMs - this.lastMs) / 1000;
    this.tokens = Math.min(this.capacity, this.tokens + elapsed * this.refillPerSec); // ①
    this.lastMs = nowMs;
    if (this.tokens >= 1) {
      this.tokens -= 1;                                                               // ②
      return true;
    }
    return false;
  }
}
```

① Lazily refill tokens based on elapsed time, capped at `capacity`.
② Consume one token if available; otherwise return `false` (`HTTP 429`).

**Step 2. Write the Sliding Window Counter calculation.**

```javascript
// src/sliding-window.js
export function slidingWindowCount(prevCount, currCount, elapsedSec, windowSec = 60) {
  const prevWeight = (windowSec - elapsedSec) / windowSec;
  return prevCount * prevWeight + currCount;
}
```

**Step 3. Check both against sample BookShelf traffic.**

```text
TokenBucket(capacity = 3, refillPerSec = 1):
  4 requests at t = 0 ms:     [true, true, true, false]   (burst of 3 allowed; 4th blocked)
  2 requests at t = 1500 ms:  [true, false]               (+1.5 tokens refilled -> 1 allowed)

slidingWindowCount(prev = 100, curr = 20, elapsedSec = 15, windowSec = 60):
  100 × (45 / 60) + 20 = 75 + 20 = 95   (< 100 -> allowed)
```

**Result:** Both algorithms run in `O(1)` time and `O(1)` memory per user without background timers
or boundary-doubling bugs.

## Common mistakes

- **Shipping a Fixed Window Counter on a tight bottleneck.** Boundary bursts let bots push 2× your
  intended peak right across every minute mark.
- **Using a Sliding Window Log for high-volume APIs.** Storing millions of timestamps eats gigabytes
  of Redis RAM.
- **Setting Token Bucket capacity larger than downstream pool limits.** Allowing a 1,000-request
  instant burst can still exhaust a 100-connection database pool.

## Recap

- **Token Bucket** allows controlled bursts using lazy refill math (`O(1)` memory); **Leaky Bucket**
  smooths traffic to a strict constant rate.
- **Fixed Window** allows 2× boundary bursts; **Sliding Window Log** is exact but memory-heavy.
- **Sliding Window Counter** uses two counters and a weighted overlap to combine low memory with
  smooth accuracy.

**These algorithms work great on one server — but BookShelf runs ten API gateways.** Next, lesson
12.3 coordinates counters safely across a distributed fleet using atomic Redis Lua scripts.
