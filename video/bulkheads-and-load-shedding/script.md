---
lesson: bulkheads-and-load-shedding
number: "15.3"
title: "Bulkheads and load shedding"
next: { number: "15.4", title: "Disaster recovery: RTO and RPO" }
url: https://learn-with-will.github.io/system-design/lesson/bulkheads-and-load-shedding
---

# Script: Bulkheads and load shedding

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Contain overload like ==watertight ship bulkheads==

**Say:** A ship divides its hull into watertight bulkheads so one leak never sinks the vessel. Without bulkheads, slow review searches eat all 50 database connections, starving Place Order while the Orders database sits completely idle.

**Show:** Left red `SHARED POOL: 50 CONNECTIONS` (`Slow Reviews eat all 50 · Place Order queues`, x badge) vs right teal `ORDERS DB: IDLE` (`Healthy but starved behind Reviews`, warn badge).

## Scene 2: BookShelf bulkhead flow
*Source: The bulkhead pattern (flow diagram)*

**Headline:** Split ==60 slots== across isolated feature pools

**Say:** BookShelf divides its 60 server slots into separate bulkheads: 40 for Tier 1 Checkout, 15 for Tier 2 Reviews, and 5 for internal Admin. When the Reviews database stalls, its 15 slots fill up while Checkout stays fast.

**Show:** `API SERVER (60 SLOTS)` -> `CHECKOUT: 40 SLOTS -> ORDERS DB (HEALTHY)` (green check), `REVIEWS: 15 SLOTS (FULL!) -> REVIEWS DB (STALLED)` (red x), `ADMIN: 5 SLOTS` (slate).

## Scene 3: Three bulkhead levels
*Source: The bulkhead pattern (bullets)*

**Headline:** Apply bulkheads at ==three isolation levels==

**Say:** Apply bulkheads at three levels. In-process semaphores cap concurrent calls in async runtimes like Node, Go, and Netty. Dedicated thread or connection pools isolate blocking I-O. Process or cell bulkheads separate containers, autoscaling, and databases completely.

**Show:** Three horizontal cards: `1. SEMAPHORE / CONCURRENCY` (`Node.js, Go, Netty · Atomic counter`, blue), `2. THREAD / CONNECTION POOL` (`Bounded pools isolate blocking I/O`, amber), `3. PROCESS / CELL BULKHEAD` (`Separate containers, scaling & DBs`, green check).

## Scene 4: Resilience4j config
*Source: The bulkhead pattern (YAML config)*

**Headline:** Cap Reviews concurrency with ==zero wait time==

**Say:** In Resilience4j, Checkout gets 40 concurrent calls with a 100-millisecond wait. Reviews gets 15 concurrent calls with zero wait time. Once 15 review calls are in flight, the 16th fails straight into a fallback instead of queueing.

**Show:** Compact YAML card (`config/resilience4j.yaml`): `checkoutService: maxConcurrentCalls: 40, maxWaitDuration: 100ms` vs `reviewsService: maxConcurrentCalls: 15, maxWaitDuration: 0ms` (highlighted). Chip: `16th review call fails straight to fallback`.

## Scene 5: Overload thrashing
*Source: Overload thrashing and load shedding (paras 1–2)*

**Headline:** Unprotected overload collapses ==goodput to zero==

**Say:** What if Checkout receives 3 times its capacity during a celebrity book drop? Queues stretch to seconds, garbage collection burns 100 percent CPU, and clients time out and retry. Useful completed requests, or goodput, collapse to zero.

**Show:** `3× CAPACITY BOOK DROP` -> `MULTI-SECOND QUEUES · 100% GC CPU` (amber warn) -> `GOODPUT COLLAPSES TO 0` (`Timeouts & retries waste every cycle`, red alert, x badge).

## Scene 6: Load shedding idea
*Source: Overload thrashing and load shedding (Key idea & Term)*

**Headline:** Reject excess traffic early to ==protect goodput==

**Say:** When demand exceeds capacity, load shedding intentionally rejects lower-priority requests cheaply at the edge with 503 Service Unavailable. Dropping excess work keeps latency low and preserves peak goodput for the high-priority requests you accept.

**Show:** `EXCESS DEMAND` -> `LOAD SHEDDER` -> top green `ACCEPTED HIGH-PRIORITY` (`Low latency · Peak goodput`, check badge) vs bottom red `503 SERVICE UNAVAILABLE` (`Dropped cheaply at the edge`, x badge).

## Scene 7: Priority tiers
*Source: Effective load shedding (bullet 1)*

**Headline:** Tag requests into ==four priority tiers==

**Say:** Google's S-R-E Book tags every request by priority. Drop Sheddable analytics and recommendations first, then Sheddable Plus reviews and autocomplete. Keep Critical catalog and cart running, and protect Critical Plus checkout above 99.9 percent success.

**Show:** Four stacked tier bars from top (keep) to bottom (drop first): `CRITICAL_PLUS: Checkout & Payments (99.9%+)` (green), `CRITICAL: Catalog & Cart` (blue), `SHEDDABLE_PLUS: Reviews & Autocomplete` (amber), `SHEDDABLE: Analytics & Recs — DROP FIRST` (red).

## Scene 8: Bounded queues & degradation
*Source: Effective load shedding (bullets 2–3)*

**Headline:** Serve fresh requests with ==LIFO and CoDel==

**Say:** If a request has a 500-millisecond timeout and already waited 550 milliseconds in a FIFO queue, processing it is wasted work. CoDel and LIFO queues serve fresh requests, while graceful degradation drops costly features for static bestsellers.

**Show:** Left red `FIFO: 550ms WAIT > 500ms TIMEOUT` (`Expired request wastes CPU`, x badge) vs right green `LIFO + CoDel + DEGRADE` (`Fresh work · Static bestsellers · Cached inventory`, check badge).

## Scene 9: Rate limiting vs load shedding
*Source: Rate limiting vs Load shedding (table)*

**Headline:** Rate limits enforce fairness; ==shedding stops collapse==

**Say:** Rate limiting triggers on per-client quotas, returns 429 Too Many Requests, and prevents abuse. Load shedding triggers on the server's own CPU, queue depth, or p99 latency, returning 503 with Retry-After to stop collapse.

**Show:** Two comparison cards: left blue `RATE LIMITING` (`Per-client quota · 429 Too Many Requests · Fairness & abuse prevention`) vs right teal `LOAD SHEDDING` (`Server saturation (CPU/queue/p99) · 503 + Retry-After · Stops collapse`, check).

## Scene 10: Myth vs fact
*Source: You might think / Actually*

**Headline:** Per-user limits cannot ==stop crowd meltdowns==

**Say:** You might think strict per-user rate limits remove the need for load shedding. Actually, 10,000 legitimate shoppers making 1 allowed request per second still hit 10,000 requests per second, overwhelming a 6,000-request backend without tripping user limits.

**Show:** Struck-through myth `YOU MIGHT THINK: "Strict per-user rate limits replace load shedding"`. Math flow: `10,000 SHOPPERS × 1 REQ/S = 10,000 RPS` -> `6,000 RPS CAPACITY = MELTDOWN!` (red x).

## Scene 11: Common mistakes
*Source: Common mistakes*

**Headline:** Never shed ==health checks or metrics==

**Say:** Never return 503 to health check or metrics probes, or the load balancer ejects overloaded nodes and collapses the fleet. Cap queues well below 100,000 requests, avoid oversubscribing four 40-call bulkheads on 60 slots, and back off on 503 retries.

**Show:** Four compact red mistake cards: `SHEDDING /healthz & /metrics` (`Cascading LB node ejection`), `UNBOUNDED 100K QUEUES` (`Multi-second lag & OOM crashes`), `4 × 40 ON 60 SLOTS` (`Bulkheads oversubscribe total host`), `BLIND 503 RETRIES` (`Honor Retry-After + backoff/jitter`).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next: ==disaster recovery, RTO and RPO==

**Say:** You now know how bulkheads isolate pools and priority load shedding with bounded queues preserves critical paths under spikes. Next, lesson 15.4 prepares for catastrophic outages using disaster recovery, R-T-O, and R-P-O.

**Show:** Recap checklist ticks in:
- `BULKHEADS ISOLATE THREADS, CONNECTIONS & PROCESSES`
- `LOAD SHEDDING RETURNS 503 TO PROTECT CRITICAL_PLUS`
- `BOUNDED QUEUES (LIFO/CoDel) · NEVER SHED /healthz`

Then end card: `Next · 15.4 Disaster recovery: RTO and RPO` and `learn-with-will.github.io/system-design`.
