---
lesson: circuit-breakers
number: "15.2"
title: "Circuit breakers"
next: { number: "15.3", title: "Bulkheads and load shedding" }
url: https://learn-with-will.github.io/system-design/lesson/circuit-breakers
---

# Script: Circuit breakers

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it (para 1)*

**Headline:** One slow service ==exhausts every worker==

**Say:** During a BookShelf holiday sale, the Recommendations database runs out of CPU and hangs for 5 seconds per query. Every web worker waits and retries twice. Within 30 seconds, all 200 worker threads freeze, and even checkout stops responding.

**Show:** `RECS DB (0% CPU)` (`Hangs 5s · Workers retry 2x`, red) -> `30s LATER: ALL 200 WORKERS STUCK` (amber warn) -> `CHECKOUT STOPS RESPONDING!` (red alert, x badge).

## Scene 2: Why circuit breakers exist
*Source: Why you need it (para 2)*

**Headline:** Fail fast instead of ==hammering sick services==

**Say:** Timeouts and retries handle brief blips. When a downstream service is genuinely sick, hammering it blocks recovery and drags callers down. A circuit breaker detects sustained failure, trips open, and fails fast with a fallback.

**Show:** Left red `RETRIES ON SICK SERVICE` (`Prevents recovery · Cascading failure`, x badge) vs right teal `CIRCUIT BREAKER` (`Trips open · Fast-fail with fallback`, check badge).

## Scene 3: Closed state
*Source: The three circuit breaker states (bullet 1)*

**Headline:** ==Closed== passes traffic while counting failures

**Say:** Just like an electrical breaker, a software circuit breaker sits between caller and dependency. In Closed state, normal requests pass through while it tracks errors and timeouts in a rolling window, tripping Open past a threshold and minimum volume.

**Show:** `CALLER` -> `BREAKER: CLOSED` (`Counts errors & timeouts in rolling window`, green check) -> `DEPENDENCY`. Arrow: `Crosses threshold > min volume -> OPEN` (amber).

## Scene 4: Open and Half-Open states
*Source: The three circuit breaker states (bullets 2–3)*

**Headline:** Open fails fast, ==Half-Open probes== recovery

**Say:** In Open state, calls skip the network, returning a fallback like Top Bestsellers in microseconds. After a cooldown, Half-Open lets a few probes through: success closes it, failure snaps it Open.

**Show:** Left red `OPEN (FAST-FAIL)` (`No network call · Microseconds · Fallback: Top Bestsellers`, x badge) -> `Cooldown timer` -> right amber `HALF-OPEN (PROBING)` (`Probe OK -> CLOSED · Fail -> OPEN`).

## Scene 5: Sequence walkthrough
*Source: The three circuit breaker states (sequence diagram)*

**Headline:** Watch a ==30-second cooldown== recover traffic

**Say:** When timeouts hit the threshold, the breaker opens for a 30-second cooldown. A shopper arriving 10 milliseconds later gets Top Bestsellers in 0 milliseconds. After 30 seconds, one probe receives 200 OK, and personalized traffic resumes automatically.

**Show:** Sequence flow: `504 Timeout -> OPEN (30s cooldown)` -> `10 ms later: Fallback Top Bestsellers (0 ms)` (green) -> `30s -> HALF-OPEN Probe` -> `200 OK -> CLOSED` (teal check).

## Scene 6: Myth vs fact
*Source: You might think / Actually*

**Headline:** Trip on ==server errors==, never client errors

**Say:** You might think every non-200 response should trip the breaker. Actually, client errors like 400 Bad Request or 404 Not Found mean the caller sent bad input while the server is healthy. Trip only on five-X-X errors, refusals, and timeouts.

**Show:** Struck-through myth `YOU MIGHT THINK: "Every non-200 response should trip the breaker"`. Left green `4xx (400, 404): CALLER ERROR` (`Server healthy · Do NOT trip`) vs right red `5xx, REFUSALS, TIMEOUTS` (`Infra failure · Trip breaker`, x badge).

## Scene 7: State machine code idea
*Source: Try it — Step 1*

**Headline:** How the ==breaker state machine== works

**Say:** Our Node circuit breaker tracks state, failure count, and when to retry. While Open, it skips the remote call completely until cooldown expires, then switches to Half-Open. Success resets failures and closes it; repeated errors trip it Open again.

**Show:** Compact code card (`src/circuit-breaker.js`, 6 lines):
`if (this.state === 'OPEN') {`
`  if (Date.now() < this.nextAttemptAt) return fallback();`
`  this.state = 'HALF_OPEN';`
`}`
`// ok -> failures = 0; state = 'CLOSED'`
`// catch -> if (++failures >= threshold) state = 'OPEN';`

## Scene 8: Tracing four calls
*Source: Try it — Step 2*

**Headline:** Trace ==four calls== through every state

**Say:** Run the breaker with a threshold of 2 and a 40-millisecond cooldown. Two timeouts trip it Open. Call three fast-fails straight into Top Bestsellers without calling the service. After 50 milliseconds, call four probes, succeeds, and resets Closed.

**Show:** Four step cards: `1: FAIL -> CLOSED (1)` (amber), `2: FAIL -> OPEN` (red x), `3: FAST-FAIL -> Top Bestsellers` (`Skips remote call`, amber), `50ms later · 4: PROBE OK -> CLOSED` (green check).

## Scene 9: Production volume & slow calls
*Source: Production tuning details (bullets 1–2)*

**Headline:** Add ==minimum volume== and slow-call limits

**Say:** Real libraries like Resilience4j, Polly, and Envoy add safeguards beyond a bare counter. Never trip on a 50 percent error rate from 2 requests; require at least 20 calls. Also count 200 responses slower than 1,500 milliseconds as failures.

**Show:** Left blue `MIN REQUEST VOLUME` (`2 calls = noisy 50% · Require >= 20 calls`, check) vs right amber `SLOW-CALL THRESHOLD` (`200 OK in 6s stalls threads · > 1,500 ms = failure`, warn). Chip: `Resilience4j · Polly · Envoy`.

## Scene 10: Half-Open concurrency cap
*Source: Production tuning details (bullet 3)*

**Headline:** Cap ==Half-Open probes== to prevent stampedes

**Say:** When the cooldown timer expires, do not unleash 500 concurrent requests onto a barely-recovered database. Cap Half-Open probing at a small fixed number, like 3 probe calls, so recovery stays smooth and safe.

**Show:** Left red `500 CONCURRENT REQUESTS` (`Stampedes barely-recovered DB`, x badge) vs right green `CAP HALF-OPEN: 3 PROBES` (`Verifies recovery gently before closing`, check badge).

## Scene 11: Common mistakes
*Source: Common mistakes*

**Headline:** Avoid ==shared breakers== and silent trips

**Say:** Never let bots causing 404 errors open the breaker for real shoppers. Give each dependency its own breaker so Reviews cannot cut off Payments. Keep fallbacks cheap and local, and alert whenever a breaker silently stays Open.

**Show:** Four compact red mistake cards: `TRIPPING ON 4xx` (`Bots 404 /books/9999999`), `SHARED BREAKER` (`Reviews cuts off Payments`), `LIVE FALLBACK QUERY` (`Use local cache/static list`), `NO STATE ALERTS` (`Alert: state == OPEN`).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next: ==bulkheads and load shedding==

**Say:** You now know how Closed, Open, and Half-Open circuit breakers stop cascading failures with cheap fallbacks. Next, lesson 15.3 adds bulkheads and load shedding so traffic spikes cannot exhaust shared pools.

**Show:** Recap checklist ticks in:
- `CLOSED -> OPEN (FAST-FAIL) -> HALF-OPEN (PROBE)`
- `CHEAP FALLBACKS & 5xx / TIMEOUT-ONLY CLASSIFICATION`
- `TUNE WITH MIN VOLUME, SLOW-CALL LIMITS & PROBE CAPS`

Then end card: `Next · 15.3 Bulkheads and load shedding` and `learn-with-will.github.io/system-design`.
