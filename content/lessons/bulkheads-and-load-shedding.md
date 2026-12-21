---
slug: bulkheads-and-load-shedding
title: "Bulkheads and load shedding"
topic: resilience
kind: concept
summary: "Isolate thread and connection pools with bulkheads, shed low-priority traffic before thrashing, and degrade gracefully under overload."
goal: "Apply bulkhead isolation, priority-based load shedding, and graceful degradation to keep critical paths responsive during traffic spikes."
requires: [circuit-breakers]
youtube: K9iNXoIAn5s
youtubeLength: "3:31"
aliases: [bulkhead-pattern, load-shedding-and-graceful-degradation]
tags: [bulkheads, load-shedding, graceful-degradation, resilience, overload]
related: [rate-limiting, failure-domains-and-spofs, circuit-breakers]
---

## Why you need it

A ship's hull is divided into watertight compartments called **bulkheads**. If a reef punctures one compartment, water floods only that section and the ship stays afloat.

Without bulkheads in BookShelf's API gateway or backend server, every endpoint shares one global thread pool and one database connection pool. When a sudden storm of slow book-review searches eats all 50 connections, shoppers clicking **Place Order** queue behind reviews and time out — even though the Orders database is sitting completely idle.

## The bulkhead pattern

> **Term:** **Bulkhead** — isolating resources (thread pools, connection pools, memory budgets, or dedicated service instances) by caller or feature so an overload in one area cannot starve others.

```flow
gateway: BookShelf API Server | 60 total slots @blue
checkout-pool: Checkout Bulkhead | 40 slots @green
recs-pool: Reviews Bulkhead | 15 slots (full!) @red
admin-pool: Admin Bulkhead | 5 slots @neutral
orders-db: Orders DB | healthy @primary
reviews-db: Reviews DB | stalled @red
gateway -> checkout-pool: Tier 1
gateway -> recs-pool: Tier 2
gateway -> admin-pool: Internal
checkout-pool -> orders-db: fast
recs-pool -> reviews-db: capped
```

You can apply bulkheads at three levels of granularity:

- **Semaphore / concurrency bulkhead (in-process):** Cap the number of concurrent in-flight calls to each downstream service (e.g., max 15 concurrent calls to Reviews) using an atomic counter. Cheap and lightweight for async/non-blocking runtimes (Node.js, Go, Netty).
- **Thread-pool / connection-pool bulkhead:** Give each dependency its own bounded pool of threads and DB connections so slow blocking I/O cannot steal threads from Checkout.
- **Process / cell bulkhead:** Run Tier 1 (`checkout-service`) and Tier 2 (`reviews-service`) on completely separate containers, autoscaling groups, and databases.

Here is how a Spring/JVM service configures separate concurrency bulkheads in **Resilience4j**:

```yaml
# config/resilience4j.yaml
resilience4j:
  bulkhead:
    instances:
      checkoutService:
        maxConcurrentCalls: 40
        maxWaitDuration: 100ms
      reviewsService:
        maxConcurrentCalls: 15
        maxWaitDuration: 0ms
```

Notice `maxWaitDuration: 0ms` on `reviewsService`: once 15 reviews calls are in flight, the 16th fails immediately into a fallback instead of piling up a queue.

## Overload thrashing and load shedding

What if BookShelf's **Checkout** service itself receives 3× its maximum capacity during a surprise celebrity book drop?

Without protection, servers enter **overload thrashing**: queues grow to seconds, garbage collectors burn 100% CPU scanning queued request objects, and by the time a response finishes, the client has already timed out and retried — so **goodput** (useful completed requests per second) collapses to zero.

> **Key idea:** When demand exceeds capacity, rejecting excess requests cheaply at the edge (**load shedding**) keeps the server running at peak goodput for the requests it *does* accept.

> **Term:** **Load shedding** — intentionally dropping or rejecting lower-priority incoming requests with `503 Service Unavailable` when a service approaches saturation, preserving latency and availability for high-priority traffic.

Effective load shedding combines three techniques (documented in Google's SRE Book):

1. **Priority tiers (criticality):** Tag every request at the gateway with a criticality level — e.g., `CRITICAL_PLUS` (checkout & payments), `CRITICAL` (catalog & cart), `SHEDDABLE_PLUS` (reviews & search autocomplete), and `SHEDDABLE` (analytics pings & personalized recommendations). Under load, drop `SHEDDABLE` first, then `SHEDDABLE_PLUS`, keeping `CRITICAL_PLUS` at 99.9%+ success.
2. **Bounded queues with LIFO + deadline propagation:** If a request has a 500 ms client timeout and has already waited 550 ms in a FIFO queue, processing it is pure wasted work. **CoDel** (Controlled Delay) and **LIFO** (Last-In, First-Out) queues serve fresh requests that still have budget left and drop expired ones immediately.
3. **Graceful degradation:** Instead of returning a blank error page when load shedding activates, strip expensive non-essential features — serve static bestsellers instead of ML recommendations, disable real-time spell-check, or show cached inventory counts.

| Rate limiting vs Load shedding | Rate limiting | Load shedding |
|---|---|---|
| Primary trigger | Per-client or per-API-key quota exceeded | Server's *own* saturation (CPU, queue depth, p99 latency) |
| HTTP status code | `429 Too Many Requests` | `503 Service Unavailable` (with `Retry-After`) |
| Main goal | Fairness and abuse prevention | Preventing server collapse and overload thrashing |

> **You might think:** If every client has a strict per-user rate limit, you do not need load shedding.
>
> **Actually:** Ten thousand legitimate shoppers each making 1 allowed request per second still sum to 10,000 RPS. If your backend can only serve 6,000 RPS, per-user rate limits will not trigger — only server-side load shedding prevents a total meltdown.

## Common mistakes

- **Shedding `/healthz` or `/metrics` endpoints:** If load shedding returns `503` to the load balancer's health check probe, the load balancer ejects the overloaded node, dumping its traffic onto the remaining nodes and triggering a cascading collapse across the entire fleet. Always exempt health and observability endpoints.
- **Unbounded in-memory queues:** Letting an internal queue grow to 100,000 requests trades fast `503`s for multi-second latency and Out-Of-Memory crashes. Cap queue depth tightly.
- **Setting bulkhead limits to 100% of total capacity:** If four bulkheads each allow 40 concurrent calls on a server that handles 60 total, simultaneous bursts still overwhelm the host. Budget capacities intentionally (allowing modest controlled oversubscription only when workloads are uncorrelated).
- **Retrying `503` aggressively without backoff:** Clients that slam a load-shedding server with instant retries amplify the overload. Honor `Retry-After` and apply exponential backoff with jitter.

## Recap

- **Bulkheads** partition threads, connections, and processes so one slow dependency or noisy feature cannot starve critical paths.
- **Load shedding** detects local saturation and rejects excess work early with `503 Service Unavailable`, prioritizing `CRITICAL_PLUS` checkout traffic over `SHEDDABLE` features.
- Pair bounded queues (with deadline checks / CoDel) and **graceful degradation** so the site stays fast and useful under extreme spikes.
- Never shed health checks (`/healthz`) or metrics endpoints.

Next, you will prepare for catastrophic outages — whole data centers or corrupted databases — with **disaster recovery (RTO and RPO)**.
