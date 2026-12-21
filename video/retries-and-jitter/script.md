---
lesson: retries-and-jitter
number: "13.2"
title: "Retries, exponential backoff and jitter"
next: { number: "13.3", title: "Idempotency keys" }
url: https://learn-with-will.github.io/system-design/lesson/retries-and-jitter
---

# Script: Retries, exponential backoff and jitter

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Immediate retries cause a ==self-inflicted DDoS==

**Say:** Suppose BookShelf's inventory database blips for 2 seconds while 5,000 shoppers browse. If every client immediately retries every 100 milliseconds in a tight loop, the recovering database gets slammed with 50,000 requests per second in a retry storm.

**Show:** `5,000 SHOPPERS` (`Retry every 100 ms`, amber) —`50,000 req/s!`→ `RECOVERING INVENTORY DB` (`2s blip · Self-inflicted DDoS`, red alert, x badge).

## Scene 2: Exponential backoff with a cap
*Source: Exponential backoff and full jitter (item 1)*

**Headline:** Double wait ceilings up to a ==maximum cap==

**Say:** Exponential backoff doubles the ceiling wait time after each consecutive failure, up to a maximum cap such as 10 seconds. Starting at 100 milliseconds, the ceiling climbs to 200, 400, and 800 milliseconds across attempts.

**Show:** Formula chip `ceiling = min(max_cap, base × 2^attempt)` (`base = 100 ms · cap = 10,000 ms`, teal) above four stepping cards: `ATTEMPT 0: 100 MS` -> `ATTEMPT 1: 200 MS` -> `ATTEMPT 2: 400 MS` -> `ATTEMPT 3: 800 MS` (blue).

## Scene 3: Why backoff alone still spikes
*Source: Exponential backoff and full jitter (item 2, first paragraph); flow diagram*

**Headline:** Plain backoff still ==slams servers== in waves

**Say:** Even with exponential backoff, if 5,000 clients fail at the same millisecond, every client sleeps for 100 milliseconds and hits the server together in synchronized waves at 100, 200, and 400 milliseconds.

**Show:** `5,000 FAILED CLIENTS AT T0` -> `BACKOFF WITHOUT JITTER` (`Synchronized 100 ms / 200 ms / 400 ms spikes`, red alert, x badge).

## Scene 4: Full jitter breaks waves
*Source: Exponential backoff and full jitter (item 2, Marc Brooker & flow diagram)*

**Headline:** ==Full jitter== spreads retries smoothly across time

**Say:** In his AWS analysis, Marc Brooker showed that Full Jitter breaks synchronized waves. By picking a uniform random wait between 0 and the exponential ceiling, 5,000 clients spread smoothly across 0 to 800 milliseconds with minimal contention.

**Show:** Left red `NO JITTER` (`Synchronized spikes`, x badge) vs right green `FULL JITTER` (`random(0, min(cap, base × 2^attempt)) · Smooth spread 0..800 ms`, check badge) + bottom chip `LOWEST SERVER CONTENTION · MARC BROOKER (AWS)`.

## Scene 5: What to retry
*Source: What to retry — and what NEVER to retry (table rows 1–3)*

**Headline:** Retry only ==transient== network and server errors

**Say:** Retry only genuine transient failures. Retry network drops or timeouts on idempotent calls, 429 Too Many Requests while respecting the Retry-After header, and 502, 503, or 504 errors from temporary upstream restarts or overload.

**Show:** Three green cards with check badges: `NETWORK DROP / TIMEOUT` (`Idempotent calls only`), `429 TOO MANY REQUESTS` (`Respect Retry-After`), and `502 · 503 · 504` (`Temporary upstream overload`).

## Scene 6: What never to retry
*Source: What to retry — and what NEVER to retry (table row 4)*

**Headline:** Never retry ==permanent== client input errors

**Say:** Never retry permanent client errors like 400, 401, 403, 404, or 422. Those inputs are invalid or unauthorized, so sending the exact same request again only wastes server load and clutters logs.

**Show:** Central red card `400 · 401 · 403 · 404 · 422` (`Permanent client / input error · Never retry`, x badge) -> `WASTES LOAD & CLUTTERS LOGS` (amber).

## Scene 7: Myth vs fact — Layered retries
*Source: You might think / Actually*

**Headline:** Layered retries ==multiply== into 81x amplification

**Say:** You might think adding 3 retries at Browser, Gateway, Order, and Inventory makes checkout extra resilient. Actually, layered retries multiply exponentially, creating 81 times traffic amplification during an outage. Retry at one edge layer with a tight 10 percent budget.

**Show:** Struck-through myth `YOU MIGHT THINK: "3 retries at every layer = extra resilient"`. Left red `4 LAYERS × 3 RETRIES = 81×` (`Browser → Gateway → Order → Inventory`, x badge) vs right green `ONE LAYER + 10% BUDGET` (`Retry near caller edge`, check badge).

## Scene 8: Try it — Bounded retry helper
*Source: Try it (Step 1, code annotations 1–4)*

**Headline:** Bound attempts and filter ==transient== failures

**Say:** Build a reusable retry helper with 4 maximum attempts. Only retry socket errors or statuses 429, 502, 503, and 504. Stop immediately on permanent client errors or exhausted attempts, double the ceiling, and sleep with Full Jitter.

**Show:** Compact JS card (`src/retry.js`): `RETRYABLE = Set([429, 502, 503, 504])`, `maxAttempts = 4, baseMs = 100, capMs = 5000`, `ceiling = Math.min(capMs, baseMs * 2 ** attempt)`, `sleepMs = Math.floor(Math.random() * ceiling)`. Chip: `BOUNDED · FULL JITTER`.

## Scene 9: Wait ceilings across attempts
*Source: Try it (Step 2 & Result)*

**Headline:** Bounded jitter recovers fast and ==never loops==

**Say:** With a 100-millisecond base and 5,000-millisecond cap, attempt 0 sleeps between 0 and 100 milliseconds, attempt 1 up to 200, and attempt 2 up to 400. If attempt 3 fails, it throws cleanly without looping forever.

**Show:** Four step cards: `ATTEMPT 0 FAILS` (`[0, 100 ms)`, teal) -> `ATTEMPT 1 FAILS` (`[0, 200 ms)`, teal) -> `ATTEMPT 2 FAILS` (`[0, 400 ms)`, amber) -> `ATTEMPT 3 FAILS` (`Throws to caller · Bounded`, green check).

## Scene 10: Mistakes 1 & 2 — Uncapped loops & retrying 4xx
*Source: Common mistakes (bullets 1 and 2)*

**Headline:** Cap attempts and skip ==400 or 404==

**Say:** Avoid two common mistakes. First, retrying without a cap on attempts or delay lets infinite loops pin worker threads forever. Second, retrying 400 Bad Request or 404 Not Found repeats the exact same error 4 times.

**Show:** Left red card `MISTAKE 1: NO ATTEMPT OR DELAY CAP` (`Infinite loops pin worker threads`, x badge) and right red card `MISTAKE 2: RETRYING 400 / 404` (`Same error 4 times · Clutters logs`, x badge).

## Scene 11: Mistake 3 — Retrying POST without idempotency
*Source: Common mistakes (bullet 3)*

**Headline:** Never retry ==POST orders== without idempotency

**Say:** Third, never retry a POST orders call without an idempotency key. Even with smooth exponential backoff and Full Jitter, retrying a non-idempotent checkout over flaky Wi-Fi turns one order into duplicate customer orders.

**Show:** `FLAKY WI-FI` -> `RETRY POST /ORDERS` (`No idempotency key`, red) -> `DUPLICATE CUSTOMER ORDERS!` (red alert, x badge).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Smooth retries ready: next, ==idempotency keys==

**Say:** You now know how exponential backoff, Full Jitter, and bounded transient retries prevent retry storms. Retries are now smooth, but still unsafe for non-idempotent POST checkouts. Next, lesson 13.3 adds idempotency keys so clients never double-charge.

**Show:** Recap checklist ticks in:
- `EXPONENTIAL BACKOFF DOUBLES WAIT CEILINGS UP TO A CAP`
- `FULL JITTER SPREADS RETRIES IN [0, CEILING)`
- `BOUND ATTEMPTS · RETRY TRANSIENT ERRORS AT ONE LAYER`

Then end card: `Next · 13.3 Idempotency keys` and `learn-with-will.github.io/system-design`.
