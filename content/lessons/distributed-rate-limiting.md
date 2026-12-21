---
slug: distributed-rate-limiting
title: "Distributed rate limiting"
topic: traffic-control
kind: task
summary: "Enforce global quotas across multiple gateway servers using shared Redis counters, atomic Lua scripts, local batching, and fail-open rules."
goal: "Eliminate distributed rate-limit race conditions with atomic Redis Lua scripts and choose fail-open versus fail-closed behavior."
requires: [rate-limiting-algorithms]
youtube: Prd0y5uzLj4
youtubeLength: "2:59"
aliases: []
tags: [rate-limiting, redis, lua, distributed-systems, concurrency]
related: [rate-limiting, rate-limiting-algorithms, api-gateways, workshop-rate-limiter]
---
## Why you need it

> **Key idea:** Across ten API gateway servers, local memory counters let a client multiply their
> quota by **10×** — and naive `GET` + `INCR` calls to shared Redis still leak requests under
> **race conditions**.

BookShelf runs ten API gateway instances behind a load balancer, with a global cap of `60`
requests/min per API key. If each gateway counts locally in its own RAM, a client sending 60
requests to each gateway sneaks `600` requests through!

Moving the counter into a shared **Redis** cluster solves the visibility problem — and immediately
exposes a concurrency race.

## The check-then-act race condition

Suppose a client sits at `59 / 60` requests, and fires two calls that land on Gateway A and Gateway
B at the exact same millisecond:
1. Gateway A runs `GET rl:key_42` → sees `59` (< 60).
2. Gateway B runs `GET rl:key_42` → **also** sees `59` (< 60).
3. Both gateways run `INCR rl:key_42` and allow the request through!

Under heavy bursts, dozens of concurrent requests can race past the limit together.

## Fixing the race with an atomic Redis Lua script

> **Key idea:** Redis runs a **Lua script atomically on a single thread**, combining read, check,
> increment, and TTL into **one indivisible network round trip**.

Step through two simultaneous gateway checks hitting Redis:

```sequence
@steps
actor g1: Gateway A
actor redis: Shared Redis | single-threaded Lua @primary
actor g2: Gateway B
g1 -> redis: EVALSHA rate_limit.lua (limit = 60)
= Gateway A invokes the preloaded Lua script in one round trip.
note redis: Current = 59 -> INCR to 60 (Atomic!) @green
= No other command can interleave while Lua executes.
redis --> g1: 1 (Allowed, remaining = 0)
= Gateway A forwards request #60 to BookShelf.
g2 -> redis: EVALSHA rate_limit.lua (limit = 60)
= Gateway B's script runs strictly after Gateway A's finishes.
note redis: Current = 60 >= 60 (Rejected!) @red
= Gateway B sees the updated count 60 and rejects cleanly.
redis --> g2: 0 (Reject -> HTTP 429)
= Zero race leaks and zero distributed locks needed.
```

## Fail-open versus fail-closed — and local batching

What happens if the Redis rate-limit cluster hiccups or times out? Define the failure policy per
endpoint up front:

| Policy | Behavior if Redis is unreachable | Best fit |
|---|---|---|
| **Fail-open** | Allow the request through and log an alert | General browsing/catalog APIs (avoid taking down revenue on a Redis blip) |
| **Fail-closed** | Reject with `503` or `429` | Security-critical endpoints (`/login`, password resets, gift-card redemption) |

At extreme scale (1,000,000+ QPS across regions), calling central Redis on *every* single request
adds network overhead. Gateways solve this with **local token batching**: each gateway checks out
a small batch of tokens (say, 20 tokens) from Redis at once, serves those 20 requests locally in
microseconds, and syncs asynchronously — trading tiny temporary overshoot for massive throughput.

> **You might think:** Using `MULTI / EXEC` or distributed locks in Redis is better than a Lua
> script.
>
> **Actually:** `MULTI / EXEC` cannot branch on a `GET` result inside the same round trip without
> optimistic `WATCH` retry loops, and distributed locks add extra round trips. A tiny Lua script
> (loaded once with `SCRIPT LOAD` and called via `EVALSHA`) executes atomically in a single trip.

## Try it

Write and invoke an atomic Sliding Window Counter Lua script in Redis for BookShelf.

**Step 1. Write the atomic Lua script (tracks current + previous window counters).**

```lua
-- scripts/sliding-counter.lua
local currKey = KEYS[1]
local prevKey = KEYS[2]
local limit   = tonumber(ARGV[1])
local ttlSec  = tonumber(ARGV[2])
local weight  = tonumber(ARGV[3])       -- (window - elapsed) / window

local curr = tonumber(redis.call('GET', currKey) or '0')
local prev = tonumber(redis.call('GET', prevKey) or '0')
if (prev * weight + curr + 1) > limit then
  return 0                              -- ① Over quota: reject
end

local updated = redis.call('INCR', currKey)
if updated == 1 then
  redis.call('EXPIRE', currKey, ttlSec) -- ② Expire after 2 windows
end
return 1                                -- ③ Allowed
```

① Evaluate the weighted rolling total atomically before modifying any counter.
② Keep each window key alive for `2 × windowSec` (e.g. `120` seconds) so the next window can read
it as `prevKey`.
③ Return `1` (allowed) or `0` (reject with `HTTP 429`).

**Step 2. Call the script from a Node.js gateway middleware.**

```javascript
// src/rate-limit-middleware.js
export async function checkLimit(redis, clientId, limit = 60, windowSec = 60) {
  const nowSec = Math.floor(Date.now() / 1000);
  const bucket = Math.floor(nowSec / windowSec);
  const weight = (windowSec - (nowSec % windowSec)) / windowSec;
  const keys = [`rl:${clientId}:${bucket}`, `rl:${clientId}:${bucket - 1}`];

  const allowed = await redis.eval(SLIDING_LUA, {
    keys,
    arguments: [String(limit), String(windowSec * 2), weight.toFixed(4)],
  });
  return allowed === 1;
}
```

**Result:** All ten BookShelf gateways share one consistent global quota per API key with zero
check-then-act leaks, sub-millisecond Redis latency, and automatic key cleanup.

## Common mistakes

- **Running separate `redis.get` and `redis.incr` calls from app code.** Concurrent requests slip
  right through the gap between them.
- **Putting slow loops inside a Redis Lua script.** Because Redis runs Lua on its main thread, a
  heavy script blocks every other client talking to that Redis shard. Keep scripts `O(1)`.
- **Forgetting a fail-open/fail-closed decision.** Leaving Redis timeout behavior undefined turns a
  brief Redis failover into an unexpected site-wide outage.

## Recap

- Sharing counters in **Redis** enforces one global quota across horizontally scaled gateways.
- **Atomic Redis Lua scripts** eliminate check-then-act race conditions in a single round trip.
- Choose **fail-open** for general revenue APIs and **fail-closed** for sensitive auth endpoints.
- At massive multi-region scale, **local token batching** trades tiny accuracy variance for huge
  throughput.

**Now you know how rate limits run across a fleet — where in your architecture do they live?** Next,
lesson 12.4 introduces the API Gateway that unifies routing, auth, rate limiting, and protocol
translation at BookShelf's front door.
