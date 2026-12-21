---
lesson: rate-limiting-algorithms
number: "12.2"
title: "Rate limiting algorithms"
next: { number: "12.3", title: "Distributed rate limiting" }
url: https://learn-with-will.github.io/system-design/lesson/rate-limiting-algorithms
---

# Script: Rate limiting algorithms

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Same limit, ==different== burst behavior

**Say:** BookShelf enforces 100 requests per minute on search. Should a reader idle for 50 seconds click 10 times quickly? And what happens when a bot fires 100 requests before a minute mark and 100 right after?

**Show:** `100 REQ / MIN` header splitting into two scenarios: `IDLE 50s -> 10 QUICK CLICKS` (reader, teal) and `12:00:59 (100) + 12:01:01 (100)` (bot spike, red).

## Scene 2: Token Bucket
*Source: Five classic rate-limiting algorithms (1. Token Bucket)*

**Headline:** ==Token Bucket== allows controlled short bursts

**Say:** Token Bucket holds up to B tokens and refills at R tokens per second. Each request spends one token or gets 429, allowing short bursts with two numbers per client for web A-P-Is.

**Show:** `BUCKET (CAPACITY B)` refilling at `+R tokens/sec` -> `REQUEST (-1 TOKEN)` -> `PASS` (green check) or `EMPTY -> HTTP 429` (red x). Chip: `2 NUMBERS PER CLIENT · AWS & STRIPE`.

## Scene 3: Leaky Bucket
*Source: Five classic rate-limiting algorithms (2. Leaky Bucket)*

**Headline:** ==Leaky Bucket== smooths bursts to steady flow

**Say:** Leaky Bucket puts requests into a fixed first-in first-out queue that drains at a constant rate R, dropping requests when full. It protects fragile downstream writers, though queuing adds variable latency.

**Show:** `BURSTY INPUT` -> `FIFO QUEUE (SIZE B)` (`Full -> drop`, red) -> `CONSTANT OUTFLOW R` (`Protects fragile writers · Adds queuing latency`, amber).

## Scene 4: Fixed Window Counter
*Source: Five classic rate-limiting algorithms (3. Fixed Window Counter)*

**Headline:** ==Fixed Window== suffers two-times boundary bursts

**Say:** Fixed Window counts inside rigid clock buckets. Under a 100 per minute cap, sending 100 requests right before a minute mark and 100 right after pushes 200 through in 2 seconds, double the limit.

**Show:** Two rigid clock buckets: `12:00` (`100 req at 12:00:59`) + `12:01` (`100 req at 12:01:01`) overlapping a 2-second red bracket: `200 REQ IN 2 SECONDS (2× LIMIT!)` with x badge.

## Scene 5: Sliding Window Log
*Source: Five classic rate-limiting algorithms (4. Sliding Window Log)*

**Headline:** ==Sliding Window Log== is exact, memory heavy

**Say:** Sliding Window Log stores every request timestamp in a sorted set, drops timestamps older than 60 seconds, and counts the rest. It stays 100 percent exact, at high memory cost per user.

**Show:** Sorted timeline strip (`t1 · t2 · t3 ... tN`) dropping `< 60s old` -> `COUNT REMAINING` (`100% exact · 0 boundary bursts`, green check) alongside warning chip `HIGH MEMORY COST: O(N) TIMESTAMPS`.

## Scene 6: Sliding Window Counter
*Source: Five classic rate-limiting algorithms (5. Sliding Window Counter)*

**Headline:** ==Sliding Window Counter== blends accuracy and memory

**Say:** Sliding Window Counter keeps only two integers per client: previous window count and current window count. It estimates the rolling 60-second total using a weighted average of both windows.

**Show:** Two tiny integer boxes: `PREVIOUS COUNT` + `CURRENT COUNT` -> `WEIGHTED ROLLING 60s ESTIMATE` (`Only 2 integers per client · Negligible boundary error`, teal check).

## Scene 7: Worked example
*Source: Five classic rate-limiting algorithms (5. Worked example)*

**Headline:** Weight the ==overlapping== previous window count

**Say:** Suppose the cap is 100 per minute, last minute had 80, this minute has 30, and 18 seconds elapsed. Because 70 percent overlaps the previous minute, 70 percent of 80 is 56, plus 30 gives 86, allowed.

**Show:** Visual formula card (`Cap: 100/min · 18s = 30% elapsed · 70% overlap`): `80 × 0.70 + 30 = 56 + 30 = 86` (`≤ 100 -> ALLOWED`, green check). Chip: `HIGH-SCALE EDGE LIMITING (CLOUDFLARE)`.

## Scene 8: Myth vs fact — Lazy Token Bucket
*Source: You might think / Actually*

**Headline:** Refill tokens ==lazily== without background timers

**Say:** You might think Token Bucket needs a background timer refilling every user every second. Actually, timers for 10 million users waste huge C-P-U. Compute earned tokens lazily on request arrival from elapsed seconds times refill rate.

**Show:** Struck-through myth `YOU MIGHT THINK: "Run setInterval for 10M users"`. Below: `REQUEST ARRIVES` -> `ELAPSED × REFILL RATE (CAP B)` (`Zero background timers`, green check).

## Scene 9: Walk-through — Lazy Token Bucket
*Source: Try it (Steps 1 and 3)*

**Headline:** Watch ==lazy== refill step through traffic

**Say:** Picture capacity 3 refilling at 1 token per second. Four requests at 0 milliseconds pass 3 and block the fourth. At 1,500 milliseconds, one point five tokens refill, passing one request and blocking the second.

**Show:** Compact 4-line lazy refill card (`tokens = min(cap, tokens + elapsed * rate)`) alongside trace: `t = 0 ms · 4 req` -> `[✓, ✓, ✓, ✗]` and `t = 1500 ms · +1.5 tokens` -> `[✓, ✗]`. Chip: `O(1) TIME & O(1) MEMORY`.

## Scene 10: Comparing all five
*Source: Comparison table*

**Headline:** Match the ==algorithm== to your traffic shape

**Say:** Pick Token Bucket for web A-P-Is, Leaky Bucket for steady shaping, and Sliding Window Counter for high-scale edge limiting. Reserve Fixed Window for rough caps and Sliding Window Log for strict low-volume limits.

**Show:** Clean 5-row comparison matrix: `Token Bucket` (`2 nums · bursts · Web APIs`), `Leaky Bucket` (`Queue B · steady · Shaping`), `Fixed Window` (`1 int · 2× bug · Low-stakes`), `Sliding Log` (`O(N) · exact · Low-volume`), `Sliding Counter` (`2 ints · smooth · Edge scale`).

## Scene 11: Mistakes 1 & 2 — Fixed Window & Log
*Source: Common mistakes (bullets 1 and 2)*

**Headline:** Avoid ==window doubling== and Redis memory bloat

**Say:** Avoid three mistakes. First, Fixed Window on a tight bottleneck lets bots push double peak across minute marks. Second, Sliding Window Log on high-volume A-P-Is stores millions of timestamps in Redis memory.

**Show:** Left red card `MISTAKE 1: FIXED WINDOW ON BOTTLENECK` (`Bots push 2× peak across minute marks`, x badge) and right amber/red card `MISTAKE 2: SLIDING LOG AT HIGH VOLUME` (`Millions of timestamps eat GBs of Redis RAM`, x badge).

## Scene 12: Mistake 3 — Oversized burst capacity
*Source: Common mistakes (bullet 3)*

**Headline:** Cap burst size to ==downstream== pool limits

**Say:** Third, never set Token Bucket capacity larger than downstream pool limits. Allowing a 1,000-request instant burst can still exhaust a 100-connection database pool before the limiter stops it.

**Show:** `TOKEN BUCKET (CAPACITY = 1,000)` -> `1,000-REQ INSTANT BURST` (red) -> `100-CONN DB POOL` (`Exhausted!`, red alert, x badge).

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** One server solved: next, ==distributed== limits

**Say:** These algorithms work great on one server, yet BookShelf runs 10 A-P-I gateways. Next, lesson 12.3 coordinates counters safely across a distributed fleet using atomic Redis Lua scripts.

**Show:** Recap checklist ticks in:
- `TOKEN BUCKET: BURSTS IN O(1) MEMORY · LEAKY BUCKET: STEADY OUTFLOW`
- `FIXED WINDOW: 2× BOUNDARY BUG · SLIDING LOG: HIGH MEMORY`
- `SLIDING COUNTER: TWO COUNTERS + WEIGHTED OVERLAP`

Then end card: `Next · 12.3 Distributed rate limiting` and `learn-with-will.github.io/system-design`.
