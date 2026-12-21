---
lesson: distributed-rate-limiting
number: "12.3"
title: "Distributed rate limiting"
next: { number: "12.4", title: "API gateways" }
url: https://learn-with-will.github.io/system-design/lesson/distributed-rate-limiting
---

# Script: Distributed rate limiting

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Local counters multiply quotas by ==ten times==

**Say:** BookShelf runs 10 A-P-I gateways behind a load balancer with a 60 requests per minute cap per key. If each gateway counts locally in RAM, a client sends 60 to each and sneaks 600 through.

**Show:** `CLIENT` sending `60 req` to each of `10 GATEWAYS (LOCAL RAM)` -> `600 REQUESTS SNEAK THROUGH (10× QUOTA!)` (red alert, x badge).

## Scene 2: The check-then-act race
*Source: The check-then-act race condition*

**Headline:** Separate read and increment ==leaks== requests

**Say:** Moving counters into shared Redis creates a race condition. At 59 of 60 requests, Gateway A and Gateway B both read 59 in the exact same millisecond, both increment, and both let requests through.

**Show:** `GATEWAY A` and `GATEWAY B` both running `1. GET rl:key_42 → 59 (< 60)` then `2. INCR rl:key_42` against `SHARED REDIS` -> `BOTH ALLOWED! (RACE LEAK)` with red x badge.

## Scene 3: Atomic Redis Lua script
*Source: Fixing the race with an atomic Redis Lua script*

**Headline:** Redis runs ==Lua scripts== atomically single-threaded

**Say:** Redis runs a Lua script atomically on a single thread. It combines reading the counter, checking the limit, incrementing, and setting expiration into one indivisible network round trip.

**Show:** `GATEWAY` -> `1 INDIVISIBLE ROUND TRIP (EVALSHA)` -> `SHARED REDIS · SINGLE-THREADED LUA` (`Read · Check · Increment · TTL`, teal) -> `ZERO RACE LEAKS` (green check).

## Scene 4: Step-through — Zero race
*Source: Fixing the race with an atomic Redis Lua script (sequence diagram)*

**Headline:** One script ==blocks== the racing request cleanly

**Say:** Gateway A invokes the preloaded Lua script first: Redis sees 59, increments to 60, and returns 1 allowed. Gateway B runs strictly after, sees 60, and returns 0 for HTTP 429.

**Show:** Exact sequence: `GATEWAY A` -> `REDIS LUA` (`59 → 60`, green `1 · ALLOWED`) then `GATEWAY B` -> `REDIS LUA` (`60 ≥ 60`, red `0 · HTTP 429`). Chip: `ZERO DISTRIBUTED LOCKS NEEDED`.

## Scene 5: Myth vs fact — Transactions & locks
*Source: You might think / Actually*

**Headline:** Lua beats ==multi-exec== and distributed locks

**Say:** You might think Redis multi-exec transactions or distributed locks beat Lua scripts. Actually, multi-exec cannot branch on a read without optimistic watch retry loops, and distributed locks add extra round trips.

**Show:** Struck-through myth `YOU MIGHT THINK: "MULTI/EXEC or locks are better"`. Left `MULTI/EXEC` (`Needs WATCH retry loops`, red x) + `LOCKS` (`Extra round trips`, red x) vs right `PRELOADED LUA (EVALSHA)` (`1 atomic trip`, green check).

## Scene 6: Sliding Window Lua script
*Source: Try it (Step 1)*

**Headline:** Check ==rolling== weight atomically before incrementing

**Say:** In the Sliding Window Counter Lua script, Redis reads the current and previous window counts, checks the weighted total before writing, then increments and expires each window key after 120 seconds, or 2 windows.

**Show:** Compact 4-line Lua core card (`scripts/sliding-counter.lua`): `read curr & prev counts`, `if prev * weight + curr + 1 > limit: return 0`, `INCR currKey; EXPIRE after 2 windows (120s); return 1`.

## Scene 7: Gateway middleware call
*Source: Try it (Step 2)*

**Headline:** Share ==one global quota== across ten gateways

**Say:** Each gateway computes the current bucket, previous bucket, and overlap weight, then calls the script in one trip. Every gateway shares one global quota for key 42 with sub-millisecond latency and automatic key cleanup.

**Show:** `10 GATEWAYS (checkLimit)` (`Compute bucket, prev & weight`) -> `REDIS LUA` -> `1 (ALLOW)` or `0 (HTTP 429)`. Chips: `SUB-MILLISECOND LATENCY` and `AUTO KEY CLEANUP`.

## Scene 8: Fail-open vs fail-closed
*Source: Fail-open versus fail-closed*

**Headline:** Pick ==fail-open== or fail-closed per endpoint

**Say:** What if Redis times out? Define the failure policy up front. Fail-open allows browsing and catalog calls while logging alerts to protect revenue. Fail-closed rejects with 503 or 429 on login, password resets, and gift cards.

**Show:** Two split policy cards when `REDIS UNREACHABLE`: left `FAIL-OPEN` (`Allow & alert · Browsing & catalog APIs`, green check) vs right `FAIL-CLOSED` (`Reject 503 / 429 · /login, resets, gift cards`, amber shield).

## Scene 9: Local token batching
*Source: Fail-open versus fail-closed — and local batching*

**Headline:** Batch ==twenty tokens== locally at extreme scale

**Say:** At one million queries per second across regions, calling central Redis every request adds network overhead. Gateways check out batches of 20 tokens, serve locally in microseconds, and sync asynchronously for massive throughput.

**Show:** `CENTRAL REDIS` —`Checkout 20 tokens`→ `GATEWAY LOCAL BATCH` (`Serves 20 req in microseconds` + `Async sync`, teal check). Chip: `1,000,000+ QPS · TRADES TINY OVERSHOOT FOR THROUGHPUT`.

## Scene 10: Mistakes 1 & 2 — Split calls & slow Lua
*Source: Common mistakes (bullets 1 and 2)*

**Headline:** Keep Lua ==constant time== and skip split calls

**Say:** Avoid three mistakes. First, running separate read and increment calls from app code lets concurrent requests slip between them. Second, putting slow loops inside Lua blocks Redis's main thread for every client; keep scripts constant time.

**Show:** Left red card `MISTAKE 1: SEPARATE GET + INCR` (`Concurrent requests race through gap`, x badge) and right red card `MISTAKE 2: SLOW LUA LOOPS` (`Blocks Redis main thread · Keep scripts O(1)`, x badge).

## Scene 11: Mistake 3 — Undefined failure policy
*Source: Common mistakes (bullet 3)*

**Headline:** Never leave ==Redis timeout== behavior undefined

**Say:** Third, never leave Redis timeout behavior undefined. An unhandled Redis hiccup or brief failover can turn a small cache blip into an unexpected site-wide outage across BookShelf.

**Show:** `BRIEF REDIS FAILOVER` -> `UNDEFINED TIMEOUT POLICY` (red alert, x badge) -> `SITE-WIDE OUTAGE` (`Choose fail-open or fail-closed up front`, amber).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Fleet limits solved: next, ==API gateways==

**Say:** Now you know how rate limits run across a fleet: shared Redis counters, atomic Lua scripts, failure policies, and local batching. Next, lesson 12.4 introduces the A-P-I gateway at BookShelf's front door.

**Show:** Recap checklist ticks in:
- `SHARED REDIS ENFORCES ONE GLOBAL QUOTA ACROSS GATEWAYS`
- `ATOMIC LUA SCRIPTS STOP CHECK-THEN-ACT RACES`
- `PICK FAIL-OPEN VS FAIL-CLOSED · BATCH AT 1M+ QPS`

Then end card: `Next · 12.4 API gateways` and `learn-with-will.github.io/system-design`.
