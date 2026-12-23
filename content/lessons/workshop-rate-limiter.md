---
slug: workshop-rate-limiter
title: "Workshop: distributed rate limiter"
topic: architecture
kind: build
summary: "Architect a 1M QPS multi-region rate limiter with Envoy gateways, atomic two-bucket Sliding Window Counter Lua scripts, batching, and fail-open rules."
goal: "Design a low-latency, high-throughput distributed rate limiter covering atomic Redis Lua execution, local token batching, and failure policies."
requires: [system-design-process, distributed-rate-limiting, bulkheads-and-load-shedding]
youtube: O3gwJJaD7Jk
youtubeLength: "3:45"
aliases: [end-to-end-architecture-rate-limiter]
tags: [workshop, rate-limiter, redis, lua, envoy, distributed-systems]
related: [rate-limiting, rate-limiting-algorithms, distributed-rate-limiting, api-gateways]
---

## What you'll build

In this final capstone workshop, you will architect a **multi-region distributed rate limiter** sitting in front of BookShelf's public APIs and partner integrations.

Your target requirements:

- **Functional:** Enforce configurable quotas by `user_id`, `api_key`, `ip`, or `route` (e.g., `100 req/min` on catalog APIs, `5 req/min` on `/auth/login`), returning standard HTTP `429 Too Many Requests` with `RateLimit-*` and `Retry-After` headers.
- **Scale:** **1,000,000 QPS** globally across 3 regions (`us-east`, `eu-central`, `ap-south`).
- **SLOs:** Added rate-limit latency **< 2 ms p99** (never let the limiter become slower than the API it protects!), availability **99.99%**, and no race conditions under concurrent bursts.

## Steps

Work through all five design decisions before opening the solution below:

1. **Place the rate limiter across tiers:** Decide what belongs at the Edge WAF/CDN, at the Regional API Gateway (Envoy), and inside individual backend services.
2. **Pick the algorithm and eliminate race conditions:** Compare Fixed Window, Sliding Window Log, and **Sliding Window Counter**. Write an atomic Redis Lua script for a **two-bucket Sliding Window Counter** (avoiding both the Fixed Window boundary burst and the high memory cost of storing every timestamp in a sorted set).
3. **Scale to 1,000,000 QPS without melting Redis:** Estimate Redis QPS if every gateway request makes a network round trip, then design **local token batching** (or async local counter sync) and consistent-hash sharding across Redis Cluster.
4. **Define fail-open vs fail-closed rules:** Decide what the gateway should do if its regional Redis Cluster goes unreachable for 30 seconds — should `/books` stay open? What about `/auth/login` or `/payments/charge`?
5. **Design rule distribution & observability:** Show how updated quota rules reach 200 Envoy gateway pods in seconds without restarting them, and which metrics alert you to abuse vs false positives.

## Check your work

Before reading the solution, verify your design against these five criteria:

- [ ] Your Redis Lua script is **atomic** (single-threaded execution prevents read-modify-write races) and uses **O(1) memory per key** (two integer counters — *not* a `ZADD key now now` sorted set that stores every timestamp and collides within the same millisecond!).
- [ ] You reduced cross-network Redis traffic via **Redis Cluster sharding** plus **local token batching** for high-quota keys, keeping p99 overhead under 2 ms.
- [ ] You distinguished **fail-open** (public catalog reads) from **fail-closed** (authentication, OTP, and payment abuse routes) when Redis is unreachable.
- [ ] Blocked clients receive `429 Too Many Requests` with `Retry-After` and `RateLimit-Remaining: 0` headers.
- [ ] Quota rules load from a versioned control plane into local gateway RAM — gateways never query PostgreSQL on the hot path.

## Solution

### 1. Multi-tier rate-limiting architecture

```flow
client: API Clients & Bots @blue
waf: Edge WAF / CDN | L4/L7 DDoS & IP floods @amber
envoy: Envoy Gateway Fleet | local batch + Lua @primary
redis: Regional Redis Cluster | sharded by key @green
control: Quota Control Plane | etcd / Config Push @neutral
svc: Backend Services | load shedding @primary
client -> waf
waf -> envoy: clean traffic
envoy -> redis: atomic Lua
envoy -> svc: allowed
control -> envoy: watch rules
```

- **Tier 1 (Edge WAF / CDN):** Drops volumetric DDoS and obvious IP-level floods before traffic ever hits your cloud VPC.
- **Tier 2 (Regional Envoy Gateway Fleet):** Enforces authenticated per-user, per-API-key, and per-route quotas close to users (regional Redis Cluster avoids cross-continent RTTs; sticky global routing keeps each user in their nearest region).
- **Tier 3 (Backend Services):** Protects itself against aggregate overload with local **load shedding** (`503`) and **bulkheads** even when every individual user is within quota.

### 2. Atomic two-bucket Sliding Window Counter (Redis Lua)

A naive `ZADD key now now` script is actually a **Sliding Window Log** (O(N) memory per user, and two requests in the same millisecond overwrite each other!). Instead, store only **two integer counters** per key — the previous window (`KEYS[1]`) and current window (`KEYS[2]`) — and compute the weighted sliding estimate atomically in O(1) memory:

```lua
/* sliding-window-counter.lua */
-- KEYS[1]=prev bucket, KEYS[2]=curr bucket
-- ARGV[1]=limit, ARGV[2]=window_sec, ARGV[3]=elapsed_sec
local prev = tonumber(redis.call("GET", KEYS[1]) or "0")
local curr = tonumber(redis.call("GET", KEYS[2]) or "0")
local limit, win, elapsed = tonumber(ARGV[1]), tonumber(ARGV[2]), tonumber(ARGV[3])

local weight = (win - elapsed) / win
local estimate = prev * weight + curr

if estimate + 1 > limit then
  return {0, math.floor(estimate)}
end

local new_curr = redis.call("INCR", KEYS[2])
if new_curr == 1 then
  redis.call("EXPIRE", KEYS[2], win * 2)
end
return {1, math.floor(prev * weight + new_curr)}
```

For example, with `limit = 100`, `window = 60 s`, `prev = 80`, `curr = 15`, and `elapsed = 15 s`: the overlap weight is `(60 − 15) / 60 = 0.75`, so `estimate = 80 × 0.75 + 15 = 75`, and the request is allowed (`75 + 1 ≤ 100`).

### 3. Hitting 1,000,000 QPS at < 2 ms p99

- **Sharded Redis Cluster:** One Redis shard comfortably executes ~80,000–100,000 simple Lua ops/sec. Across 3 regions (~333k QPS/region), a **6- to 8-shard** regional Redis Cluster (with replicas) has generous headroom.
- **Local token batching (for high-volume API keys):** When an enterprise partner has a `10,000 req/min` quota, each Envoy node leases a batch of **50 tokens** from Redis in one call and decrements locally in RAM in microseconds — cutting Redis traffic by **50×**! For strict low-limit endpoints (`5 req/min` on `/auth/login`), skip batching and check Redis directly for exact accuracy.
- **Quota rules in RAM:** A lightweight Control Plane pushes rule changes (`POST /auth/login -> 5/min`) to Envoy pods via gRPC streaming (or etcd watch) so rule lookups take nanoseconds with zero DB queries.

### 4. Failure policy and standard HTTP response

Never pick one blanket failure mode for the entire company — classify routes explicitly:

| Route category | Redis unreachable policy | Why |
|---|---|---|
| Public catalog & search (`GET /books`) | **Fail-open** (+ local in-memory emergency cap per pod) | A Redis hiccup should never take down the storefront |
| Auth, password reset, OTP, payments (`POST /auth/login`) | **Fail-closed** (or strict tight local pod limit) | Failing open invites credential-stuffing and card-testing attacks |

When a request is rejected, return clear machine-readable headers so well-behaved clients back off cleanly:

```http
HTTP/1.1 429 Too Many Requests
Content-Type: application/json
RateLimit-Limit: 100
RateLimit-Remaining: 0
RateLimit-Reset: 18
Retry-After: 18

{"error":"rate_limit_exceeded","retry_after_seconds":18}
```

## Recap

- Combine **Edge WAF**, **Regional Envoy Gateways**, and **Backend Load Shedding** to protect both individual quotas and total fleet capacity.
- Execute a **two-bucket Sliding Window Counter** atomically in Redis Lua for O(1) memory, zero race conditions, and smooth boundary handling.
- Scale cleanly to 1M+ QPS with **regional Redis Cluster sharding**, **local token batching** for high-quota keys, and **route-aware fail-open/fail-closed** policies.

Congratulations — you have completed the entire **System Design** course, taking BookShelf from one server to a resilient, observable, secure, globally distributed architecture!
