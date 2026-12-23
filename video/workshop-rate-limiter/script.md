---
lesson: workshop-rate-limiter
number: "18.5"
title: "Workshop: distributed rate limiter"
next: { number: "Complete", title: "System Design course complete" }
url: https://learn-with-will.github.io/system-design/lesson/workshop-rate-limiter
---

# Script: Workshop: distributed rate limiter

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: What you'll build*

**Headline:** Design a ==1M QPS== multi-region rate limiter

**Say:** In this final capstone workshop, design a global rate limiter across 3 regions: U-S-east, E-U-central, and A-P-south. Target 1 million queries per second, under 2 milliseconds P-99 overhead, 99.99 percent availability, and zero race conditions.

**Show:** Three cards: `1,000,000 QPS` (`us-east · eu-central · ap-south`, blue), `< 2 ms P99 OVERHEAD` (`Never slower than the API`, teal), `99.99% · NO RACES` (`Atomic under concurrent bursts`, green check).

## Scene 2: Quotas & HTTP 429 contract
*Source: What you'll build; Check your work*

**Headline:** Enforce ==per-route quotas== and return HTTP 429

**Say:** Enforce quotas by user I-D, A-P-I key, I-P, or route—such as 100 requests per minute on catalog A-P-Is and 5 per minute on login. Reject excess traffic with H-T-T-P 429 Too Many Requests plus RateLimit and Retry-After headers.

**Show:** Left blue card `QUOTA DIMENSIONS` (`user_id · api_key · ip · route`) -> middle teal `SAMPLE LIMITS` (`100 req/min catalog · 5 req/min login`) -> right red `HTTP 429 RESPONSE` (`RateLimit-* · Retry-After`).

## Scene 3: Three-tier architecture
*Source: Solution 1 (Multi-tier rate-limiting architecture)*

**Headline:** Layer ==edge, gateway, and backend== protection

**Say:** Combine three defense tiers. Edge W-A-F and C-D-N drop volumetric D-D-O-S and I-P floods before your V-P-C. Regional Envoy gateways check a regional Redis Cluster to avoid cross-continent R-T-T. Backend services protect themselves with 503 load shedding and bulkheads.

**Show:** Horizontal flow: `TIER 1: EDGE WAF / CDN` (`DDoS & IP floods`, amber) -> `TIER 2: ENVOY + REDIS CLUSTER` (`User/key/route quotas`, teal) -> `TIER 3: BACKEND SERVICES` (`503 shedding & bulkheads`, green check).

## Scene 4: Sliding Window Counter vs Log
*Source: Steps (Step 2); Solution 2*

**Headline:** Use ==constant-memory two-bucket== sliding windows

**Say:** Fixed Window allows boundary bursts. Sliding Window Log wastes linear memory storing every timestamp, and same-millisecond requests collide. The two-bucket Sliding Window Counter keeps only previous and current integer counters—giving smooth estimates in constant memory per key.

**Show:** Left red `SLIDING WINDOW LOG` (`ZADD · Linear memory · Collisions`, x) vs right green `TWO-BUCKET COUNTER` (`prev + curr ints · O(1) memory`, check).

## Scene 5: Atomic Redis Lua script
*Source: Solution 2 (sliding-window-counter.lua)*

**Headline:** Run the weighted check ==atomically in Lua==

**Say:** Single-threaded Redis Lua execution eliminates read-modify-write races. Load previous and current buckets, compute the overlap weight, and add the weighted estimate. When under the limit, atomically increment the current bucket and set expiration to twice the window.

**Show:** Compact Lua card `sliding-window-counter.lua`: `prev = GET KEYS[1]`, `curr = GET KEYS[2]`, `weight = (win - elapsed) / win`, `estimate = prev * weight + curr`, `if estimate + 1 > limit return {0}`, `INCR KEYS[2]; EXPIRE win*2`.

## Scene 6: Worked example
*Source: Solution 2 (worked example)*

**Headline:** Trace a ==weighted sliding window== decision

**Say:** Suppose the limit is 100 per 60-second window, with 80 in the previous bucket, 15 in the current bucket, and 15 seconds elapsed. The overlap weight is 0.75, so 80 times 0.75 plus 15 equals 75—request allowed.

**Show:** Equation cards: `LIMIT: 100 / 60s` (`prev=80 · curr=15 · elapsed=15s`), `WEIGHT: (60 − 15) / 60 = 0.75`, `ESTIMATE: 80 × 0.75 + 15 = 75` -> `75 + 1 ≤ 100 ALLOWED` (green check).

## Scene 7: Regional Redis Cluster sharding
*Source: Solution 3 (Sharded Redis Cluster)*

**Headline:** Shard Redis to serve ==333k QPS per region==

**Say:** One Redis shard handles 80,000 to 100,000 simple Lua operations per second. At roughly 333,000 queries per second per region across 3 regions, a 6 to 8 shard regional Redis Cluster with replicas leaves generous headroom.

**Show:** `1 REDIS SHARD` (`80k–100k Lua ops/s`, blue) -> `3 REGIONS (~333k QPS EACH)` (teal) -> `6–8 SHARDS + REPLICAS` (`Generous headroom`, green check).

## Scene 8: Local token batching
*Source: Solution 3 (Local token batching)*

**Headline:** Cut Redis traffic ==50 times== with batching

**Say:** For high-quota enterprise keys like 10,000 requests per minute, each Envoy node leases a batch of 50 tokens in one Redis call and decrements locally in memory—cutting Redis traffic 50 times. Strict 5 per minute login routes skip batching for exact accuracy.

**Show:** Left green `HIGH QUOTA (10,000/min)` (`Lease 50 tokens · 50x less Redis`, check) vs right amber `STRICT LOGIN (5/min)` (`Direct Redis Lua · Exact count`, check).

## Scene 9: Control plane rule push
*Source: Steps (Step 5); Solution 3 (Quota rules in RAM)*

**Headline:** Push ==quota rules to RAM== without restarts

**Say:** A versioned control plane streams updated quota rules to 200 Envoy pods in seconds using G-R-P-C streaming or et-see-dee watch. Gateways look up rules in local memory in nanoseconds—never querying PostgreSQL on the hot path.

**Show:** `CONTROL PLANE (ETCD / GRPC)` —`stream rules`→ `200 ENVOY PODS` (`Local RAM lookup · Nanoseconds`, green check). Bottom red chip crossed idea: `Zero PostgreSQL queries on the hot path`.

## Scene 10: Route-aware failure policies
*Source: Solution 4 (Failure policy table)*

**Headline:** Split ==fail-open and fail-closed== by route risk

**Say:** If regional Redis goes unreachable for 30 seconds, do not use one blanket rule. Public catalog reads fail open with a local emergency pod cap so the storefront stays up. Login, O-T-P, and payments fail closed to block credential stuffing and card testing.

**Show:** Left green `PUBLIC CATALOG (GET /books)` (`FAIL-OPEN + emergency pod cap`, check) vs right red `AUTH / OTP / PAYMENTS` (`FAIL-CLOSED · Stop abuse`, check).

## Scene 11: HTTP 429 response headers
*Source: Solution 4 (HTTP 429 response card)*

**Headline:** Return clear ==RateLimit and Retry-After== headers

**Say:** When rejecting a client, return H-T-T-P 429 headers so callers back off cleanly: limit 100, remaining 0, reset 18, and Retry-After 18 seconds, plus alerts for abuse versus false positives.

**Show:** Compact HTTP card: `HTTP/1.1 429 Too Many Requests`, `RateLimit-Limit: 100`, `RateLimit-Remaining: 0`, `RateLimit-Reset: 18`, `Retry-After: 18`, `{"error":"rate_limit_exceeded"}`.

## Scene 12: Close — Course complete
*Source: Recap; closing line*

**Headline:** Congratulations: ==System Design course complete==

**Say:** Combine Edge W-A-F, Envoy gateways, atomic two-bucket Redis Lua, token batching, and route-aware failure policies to hit 1 million queries per second. Congratulations—you completed System Design, taking BookShelf from one server to a resilient, observable, secure, globally distributed architecture!

**Show:** Recap checklist ticks in:
- `Edge WAF + Regional Envoy + Backend 503 Load Shedding`
- `Atomic 2-bucket Sliding Window Counter in Redis Lua`
- `1M QPS: shard Redis, batch 50 tokens, route-aware failover`

Then end card: `Course Complete · System Design` and `learn-with-will.github.io/system-design`.
