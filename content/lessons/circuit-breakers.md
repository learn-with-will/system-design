---
slug: circuit-breakers
title: "Circuit breakers"
topic: resilience
kind: task
summary: "Stop cascading failures with the Closed, Open, and Half-Open circuit breaker state machine and build a working Node.js implementation."
goal: "Explain the Closed, Open, and Half-Open circuit breaker transitions and implement a fault-tolerant circuit breaker with fallbacks."
requires: [failure-domains-and-spofs, retries-and-jitter]
youtube: yEyMzJ5bbnw
youtubeLength: "3:20"
aliases: [circuit-breaker-pattern]
tags: [circuit-breaker, resilience, cascading-failure, fallbacks, microservices]
related: [bulkheads-and-load-shedding, timeouts-and-network-uncertainty]
---

## Why you need it

During a BookShelf holiday sale, the Recommendations database runs out of CPU and starts hanging for 5 seconds on every query. Every BookShelf web worker waits 5 seconds for Recommendations before timing out, then retries twice. Within 30 seconds, all 200 web worker threads are stuck waiting on a dead Tier 2 service, and even the book detail page and checkout stop responding.

Timeouts and retries handle brief blips. When a downstream service is genuinely sick, repeatedly hammering it makes recovery impossible and drags every caller down with it. A **circuit breaker** detects sustained failure, trips open, and **fails fast** with a fallback until the dependency recovers.

## The three circuit breaker states

> **Term:** **Circuit breaker** — a client-side proxy that tracks downstream failures and switches between **Closed**, **Open**, and **Half-Open** states to prevent cascading failures.

Just like an electrical breaker in your home wiring, a software circuit breaker sits between caller and dependency:

1. **Closed (normal):** Requests pass through to the downstream service while the breaker counts errors and timeouts in a rolling window. When the error rate (or consecutive failures) crosses a threshold *above a minimum request volume*, the breaker trips to **Open**.
2. **Open (fast-fail):** Calls do **not** touch the network at all. The breaker rejects requests immediately in microseconds and returns a **fallback** (such as cached "Top Bestsellers"), giving the struggling dependency breathing room to recover.
3. **Half-Open (probing):** After a cooldown timer (`resetMs`), the breaker lets a small number of probe requests through. If they succeed, the circuit closes and normal traffic resumes; if a probe fails, the breaker snaps straight back to **Open** and resets the cooldown timer.

```sequence
@steps
actor page: Book Page API @blue
actor cb: Circuit Breaker @amber
actor rec: Recommendations API @primary
page -> cb: getRecommendations(isbn)
= Circuit starts CLOSED; normal requests pass straight through.
cb -> rec: HTTP GET /recs
= First calls fail as Recommendations DB saturates.
rec --> cb: 504 Timeout (failures hit threshold)
= Failure count reaches threshold; breaker trips to OPEN state.
note cb: State -> OPEN (cooldown 30s) @red
= Breaker starts its cooldown timer and stops calling Recommendations.
page -> cb: getRecommendations(isbn)
= Next shopper arrives 10 ms later.
cb --> page: Fallback: Top Bestsellers (0 ms)
= Fast-fail protects worker threads and spares the sick service.
note cb: Cooldown expires -> HALF-OPEN @amber
= After 30 seconds, breaker permits a single probe request.
cb -> rec: Probe GET /recs
= Recommendations has recovered and answers cleanly.
rec --> cb: 200 OK
= Probe succeeds; breaker transitions back to CLOSED.
cb --> page: Personalized recs
= Full personalized traffic resumes automatically.
```

> **You might think:** Every non-200 HTTP response should count as a failure that trips the circuit breaker.
>
> **Actually:** Client errors like `400 Bad Request` or `404 Not Found` mean the *caller* sent bad input — the downstream server is healthy. Trip circuit breakers only on infrastructure failures (`5xx`, connection refusals, and timeouts), never on `4xx` responses.

## Try it

Build a compact, runnable circuit breaker in Node.js for BookShelf's Recommendations client and watch it transition through Closed → Open → Half-Open → Closed.

### Step 1: Implement the `CircuitBreaker` state machine

Save this 23-line class and test driver. Notice how `exec()` skips `fn()` completely while `OPEN` until `resetMs` elapses, then switches to `HALF_OPEN` for a recovery probe.

```javascript
// src/circuit-breaker.js
class CircuitBreaker {
  constructor({ threshold = 3, resetMs = 5000 } = {}) {
    Object.assign(this, { state: 'CLOSED', failures: 0, threshold, resetMs, nextAttemptAt: 0 });
  }
  async exec(fn, fallback) {
    if (this.state === 'OPEN') {
      if (Date.now() < this.nextAttemptAt) return fallback();
      this.state = 'HALF_OPEN';
    }
    try {
      const res = await fn();
      this.failures = 0;
      this.state = 'CLOSED';
      return res;
    } catch {
      if (++this.failures >= this.threshold) {
        this.state = 'OPEN';
        this.nextAttemptAt = Date.now() + this.resetMs;
      }
      return fallback();
    }
  }
}
```

### Step 2: Run the state transitions with a BookShelf fallback

Wire `CircuitBreaker` to a simulated failing dependency, observe the immediate fast-fail in `OPEN`, wait past `resetMs`, and verify recovery:

```javascript
// src/demo-breaker.js
const cb = new CircuitBreaker({ threshold: 2, resetMs: 40 });
const fail = () => Promise.reject(new Error('timeout'));
const ok = () => Promise.resolve({ recs: ['DDIA', 'SRE Book'] });
const fallback = () => ({ recs: ['Top Bestsellers'], degraded: true });

console.log('1:', await cb.exec(fail, fallback), cb.state);
console.log('2:', await cb.exec(fail, fallback), cb.state);
console.log('3 (fast-fail):', await cb.exec(ok, fallback), cb.state);
await new Promise((r) => setTimeout(r, 50));
console.log('4 (recovered):', await cb.exec(ok, fallback), cb.state);
```

**Result:** After two timeouts, `cb.state` switches to `OPEN` and call #3 returns `{ recs: ['Top Bestsellers'], degraded: true }` immediately without invoking the downstream call; after the 40 ms cooldown, call #4 probes, succeeds, and resets the breaker to `CLOSED`.

## Production tuning details

In real libraries (such as **Resilience4j**, **Polly**, or **Envoy** outlier detection), add three production safeguards beyond the minimal counter above:

- **Minimum request volume:** Do not trip at 50% error rate if only 2 requests arrived in the last minute. Require a minimum sample (e.g., `minimumNumberOfCalls: 20`) in a sliding window before evaluating failure percentage.
- **Slow-call threshold:** A dependency returning `200 OK` in 6 seconds still exhausts thread pools. Count calls slower than your latency threshold (e.g., `> 1,500 ms`) as failures too.
- **Half-open concurrency cap:** Allow only a small fixed number of probe requests (e.g., `permittedNumberOfCallsInHalfOpenState: 3`) instead of letting 500 concurrent requests stampede a barely-recovered database.

## Common mistakes

- **Tripping on `4xx` client errors:** A surge of bots requesting nonexistent `/books/9999999` (`404`) should never open the circuit breaker for legitimate shoppers.
- **Sharing one breaker across unrelated dependencies:** Give each downstream service (or even each critical endpoint) its own breaker so a sick Reviews API does not cut off Payments.
- **Using uncached live queries as fallbacks:** A fallback must be cheap and self-contained (in-memory cache, static default list, or omitting an optional widget) — never call another fragile service inside a fallback.
- **Forgetting to emit breaker state metrics:** If a breaker silently opens and stays open for hours serving stale fallbacks, engineers will never know until customers complain. Always alert on `circuit_breaker_state == OPEN`.

## Recap

- A **circuit breaker** prevents cascading failures by failing fast when a downstream service is overloaded or down.
- Requests flow normally in **Closed**, return immediate **fallbacks** in **Open**, and send limited recovery probes in **Half-Open**.
- Tune production breakers with rolling windows, minimum call counts, slow-call thresholds, and `5xx`/timeout-only failure classification.

Next, you will pair circuit breakers with **bulkheads and load shedding** so traffic spikes cannot exhaust shared pools across your services.
