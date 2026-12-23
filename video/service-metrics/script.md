---
lesson: service-metrics
number: "16.2"
title: "Service metrics: RED and USE"
next: { number: "16.3", title: "Distributed tracing" }
url: https://learn-with-will.github.io/system-design/lesson/service-metrics
---

# Script: Service metrics: RED and USE

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Eighty random graphs still ==hide broken checkouts==

**Say:** After connecting Prometheus, teams often build dashboards with 80 random graphs—garbage collection counts, kernel interrupts, context switches—yet miss whether shoppers can check out. Instead of guessing, S-R-Es use two crisp checklists: R-E-D for services and U-S-E for infrastructure.

**Show:** Left red `80 RANDOM GRAPHS` (`GC counts · Kernel interrupts · Context switches`, x) vs right teal `RED & USE CHECKLISTS` (`RED for services · USE for infrastructure`, check).

## Scene 2: The RED method
*Source: RED, USE and the Four Golden Signals (RED row)*

**Headline:** Track ==RED== for every request-driven service

**Say:** Created by Tom Wilkie, R-E-D targets request-driven A-P-Is and microservices. Track Rate in requests per second, Errors in failed requests per second, and Duration as a latency distribution.

**Show:** Three teal/blue cards: `R · RATE` (`Requests / second`), `E · ERRORS` (`Failed requests / second`), `D · DURATION` (`Latency distribution`). Chip: `Tom Wilkie · APIs & microservices`.

## Scene 3: The USE method
*Source: RED, USE and the Four Golden Signals (USE row)*

**Headline:** Track ==USE== for every infrastructure resource

**Say:** Created by Brendan Gregg, U-S-E targets underlying resources like C-P-U, disk, memory, database pools, and network cards. Track Utilization as percent busy, Saturation as queue length or wait time, and Errors for hardware or dropped packets.

**Show:** Three blue/amber cards: `U · UTILIZATION` (`% busy`), `S · SATURATION` (`Queue length / wait time`), `E · ERRORS` (`Hardware / dropped packets`). Chip: `Brendan Gregg · CPU, disk, RAM, DB pools, NICs`.

## Scene 4: Symptom on top, cause underneath
*Source: RED, USE and the Four Golden Signals (table, para & Key idea)*

**Headline:** Put ==RED above USE== on dashboards

**Say:** Google's Four Golden Signals combine Latency, Traffic, Errors, and Saturation. Put R-E-D on top to spot user impact, like checkout p99 jumping to 1.8 seconds. Put U-S-E underneath to find the cause, like a Postgres pool at 100 percent with 95 waiting queries.

**Show:** Top amber `RED · SYMPTOM` (`Checkout p99 jumped to 1.8 s`) -> bottom blue `USE · CAUSE` (`Postgres pool 100% · 95 waiting queries`). Chip: `Four Golden Signals: Latency · Traffic · Errors · Saturation`.

## Scene 5: Histograms across pods
*Source: Histograms and the cardinality trap (para 1)*

**Headline:** Aggregate ==histogram buckets== across every pod

**Say:** Record durations in histogram buckets—0.05, 0.1, 0.3, and 1.0 seconds—across 20 BookShelf pods. Never average per-server p99; compute the true fleet-wide percentile centrally with histogram quantile.

**Show:** Left blue `20 BOOKSHELF PODS` (`le="0.05", "0.1", "0.3", "1.0" s`) -> right teal `CENTRAL PROMQL` (`histogram_quantile(0.99, ...)` · check badge). Bottom chip: `Never average per-server p99`.

## Scene 6: The cardinality trap
*Source: Histograms and the cardinality trap (para 2 & bullets)*

**Headline:** Watch out for ==metric cardinality blowups==

**Say:** Every unique label combination creates a new time series in Prometheus memory. Keep safe, low-cardinality labels like service, method, route, and status class—just dozens of series. Avoid high-cardinality labels like user I-D, order I-D, request I-D, or raw U-R-Ls.

**Show:** Left green `SAFE LABELS (DOZENS)` (`service · method · route · status_class`, check) vs right red `DANGEROUS LABELS (MILLIONS)` (`user_id · order_id · request_id · raw URLs`, x).

## Scene 7: Myth vs fact
*Source: You might think / Actually*

**Headline:** Never put ==user IDs== in Prometheus labels

**Say:** You might think adding user I-D as a Prometheus label builds cheap per-customer latency graphs. Actually, one million shoppers times 10 histogram buckets creates 10 million active series in memory and crashes your server. Keep IDs in structured logs and traces.

**Show:** Struck-through myth `YOU MIGHT THINK: "Add user_id as a Prometheus label"`. Left red `1M × 10 = 10M SERIES` (`Prometheus OOM crash`, x) -> right green `LOGS & TRACES` (`Keep high-cardinality IDs here`, check).

## Scene 8: PromQL RED alerts
*Source: Try it (Step 1 & Step 2, rules 1–2)*

**Headline:** Page on ==error ratio and p99== latency

**Say:** Here are two R-E-D alerts for Checkout. Error rate pages above 1 percent 5-X-X errors for 5 minutes. P99 latency sums histogram buckets across replicas first, paging above 300 milliseconds for 5 minutes.

**Show:** Compact YAML card `alerts/checkout-red-use.yaml`:
`CheckoutHighErrorRate` (`5xx / total > 0.01 · for: 5m · severity: page`)
`CheckoutHighP99Latency` (`histogram_quantile(0.99, sum by (le) ...) > 0.300 · for: 5m · page`).

## Scene 9: PromQL USE saturation alert
*Source: Try it (Step 1 & Step 2, rule 3 & Result)*

**Headline:** Catch ==pool saturation== before timeouts cascade

**Say:** Pair those pages with a U-S-E saturation warning. Orders D-B pool saturated fires when more than 10 clients wait for a Postgres connection for 2 minutes, giving you early warning before 5-X-X timeouts cascade.

**Show:** `OrdersDbPoolSaturated` (`pg_pool_waiting_clients > 10 · for: 2m · warning`) -> `EARLY WARNING` -> prevents red `5XX TIMEOUT CASCADE` (check badge).

## Scene 10: Mistakes 1 & 2
*Source: Common mistakes (bullets 1–2)*

**Headline:** Avoid ==raw URLs== and raw error counts

**Say:** Avoid two common mistakes. Label routes with templates like books slash I-S-B-N, never raw paths like books slash 123. And alert on error ratios: 10 errors per minute is 83 percent at 12 requests per minute, or noise at 500,000.

**Show:** Left red `RAW URL PATHS` (`/books/123 → unbounded · Use /books/:isbn`, x) vs right red `RAW ERROR COUNTS` (`10/min = 83% at 12 req/min vs 0.002% at 500,000`, x).

## Scene 11: Mistakes 3 & 4
*Source: Common mistakes (bullets 3–4)*

**Headline:** Pair utilization with ==saturation and zero-traffic== checks

**Say:** Measure saturation beside utilization: 85 percent C-P-U with no run-queue is healthy; a long queue hurts p99. And add a zero-traffic alert—when traffic hits zero, zero divided by zero stays silent in Prom-Q-L.

**Show:** Left red `UTILIZATION ALONE` (`85% CPU + 0 queue = OK · long queue = degraded`, x) vs right red `NO ZERO-TRAFFIC ALERT` (`0 / 0 = NaN silences error-rate alerts`, x).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next up: follow requests with ==distributed tracing==

**Say:** Now you know how R-E-D tracks service symptoms, U-S-E tracks resource saturation, and low-cardinality histograms keep Prometheus healthy. Metrics show what is slow; next, lesson 16.3 uses distributed tracing to pinpoint where the time went.

**Show:** Recap checklist ticks in:
- `RED FOR SERVICES · USE FOR INFRASTRUCTURE`
- `HISTOGRAMS + HISTOGRAM_QUANTILE() ACROSS PODS`
- `STRICTLY LOW-CARDINALITY PROMETHEUS LABELS`

Then end card: `Next · 16.3 Distributed tracing` and `learn-with-will.github.io/system-design`.
