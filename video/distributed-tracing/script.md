---
lesson: distributed-tracing
number: "16.3"
title: "Distributed tracing"
next: { number: "17.1", title: "Defense in depth" }
url: https://learn-with-will.github.io/system-design/lesson/distributed-tracing
---

# Script: Distributed tracing

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Six disconnected logs ==hide the slow hop==

**Say:** Checkout p99 spiked from 120 to 940 milliseconds across six hops: Gateway, Auth, Inventory, Postgres, Redis, and Payments. Six separate logs hide the stall. Distributed tracing stitches every hop into one timeline called a trace.

**Show:** Six slate service cards (`API GATEWAY`, `AUTH`, `INVENTORY`, `POSTGRES`, `REDIS`, `PAYMENTS`). Bottom amber chip: `p99: 120 ms → 940 ms · Which hop stalled?`.

## Scene 2: Traces and spans waterfall
*Source: Traces, spans and W3C context propagation (Term & flow)*

**Headline:** Nested ==spans== expose the exact bottleneck

**Say:** A trace shares one trace I-D across nested spans with parent links. Inventory takes 18 milliseconds and Postgres 12. The waterfall exposes the culprit immediately: Payments ate 860 of 940 milliseconds.

**Show:** Horizontal waterfall bars: `API Gateway · 940 ms` (blue), `Checkout API · 915 ms` (teal), `Inventory RPC · 18 ms` (green), `Postgres INSERT · 12 ms` (green), `Payments HTTP · 860 ms!` (red), `Kafka OrderCreated · async` (amber).

## Scene 3: W3C traceparent header
*Source: Traces, spans and W3C context propagation (HTTP header & bullets)*

**Headline:** Propagate context with the ==W3C traceparent header==

**Say:** Every H-T-T-P request carries the W-3-C trace parent header. Four fields encode the version, a shared 128-bit trace I-D, a 64-bit parent span I-D, and trace flags where one means sampled.

**Show:** Mono banner `traceparent: 00 - 4bf92f3577b34da6a3ce929d0e0e4736 - 00f067aa0ba902b7 - 01` color-coded into 4 cards: `00 · VERSION`, `128-BIT TRACE_ID`, `64-BIT PARENT_SPAN_ID`, `01 · SAMPLED FLAG`.

## Scene 4: Async queues with Kafka
*Source: Traces, spans and W3C context propagation (async para)*

**Headline:** Carry ==trace context== across async queues

**Say:** On async queues like Kafka, producers inject trace parent into message headers. When a consumer reads it 200 milliseconds later, it extracts that header and starts a child or linked span.

**Show:** `CHECKOUT PRODUCER` -> `KAFKA HEADERS (traceparent)` -> `CONSUMER (+200 ms · Child/Linked Span)` (green check).

## Scene 5: Head-based sampling
*Source: Head-based vs tail-based sampling (para & head row)*

**Headline:** ==Head-based sampling== drops rare failures early

**Say:** At 50,000 requests per second across 15 services, storing every trace costs terabytes daily. Head-based sampling picks 1 percent randomly at the gateway—cheap, but it drops 99 percent of rare 500 errors and slow outliers.

**Show:** Left blue `API GATEWAY (1% RANDOM)` -> top green `1% KEPT` (`Zero buffering · Cheap`) & bottom red `99% DROPPED` (`Drops rare 500 errors & slow p99`, x). Chip: `50,000 RPS · 15 services · Terabytes/day unsampled`.

## Scene 6: Tail-based sampling
*Source: Head-based vs tail-based sampling (tail row)*

**Headline:** ==Tail-based sampling== keeps every error and outlier

**Say:** Tail-based sampling decides at the Collector after a trace finishes. It keeps 100 percent of errors and slow traces over 500 milliseconds, sampling just 1 percent of fast 200 O-K traces—requiring stateful routing and extra memory.

**Show:** Left teal `OTEL COLLECTOR (TAIL SAMPLER)` -> top green `100% ERRORS & > 500 MS` (check) & bottom slate `1% FAST 200 OK`. Bottom amber chip: `Needs stateful trace_id routing & extra RAM`.

## Scene 7: Myth vs fact
*Source: You might think / Actually*

**Headline:** One percent head sampling ==misses real incidents==

**Say:** You might think 1 percent random head sampling handles checkout debugging. Actually, if 50 shoppers per hour hit a rare payment bug, it drops nearly all of them—about 49.5 traces. Tail sampling keeps every bad trace while cutting storage around 95 percent.

**Show:** Struck-through myth `YOU MIGHT THINK: "1% random head sampling is enough"`. Left red `HEAD 1%` (`~49.5 of 50 bug traces dropped`, x) vs right green `TAIL SAMPLING` (`100% bad traces kept · ~95% less storage`, check).

## Scene 8: Custom OpenTelemetry span
*Source: Try it (Step 1)*

**Headline:** Wrap ==critical calls== in custom spans

**Say:** Auto-instrumentation handles H-T-T-P and S-Q-L. Wrap payment charges in a manual span to add order I-D, total cents, and provider, record exceptions, and always end the span in finally.

**Show:** Compact code card `src/charge-payment.js`: `tracer.startActiveSpan('payments.charge', ...)`, `bookshelf.order_id`, `bookshelf.total_cents`, `payment.provider: 'stripe'`, `span.recordException(err)`, `finally { span.end(); }`.

## Scene 9: Viewing traces in Jaeger or Tempo
*Source: Try it (Step 2 & Result)*

**Headline:** Inspect the ==full failure waterfall== in one view

**Say:** OpenTelemetry inherits trace parent, nests the payment span under Checkout, and injects its span I-D into outgoing headers. On failure, tail sampling keeps the trace, stack trace, and order I-D in Jaeger or Tempo.

**Show:** Three-step flow: `1. INHERIT TRACEPARENT` -> `2. NEST & INJECT SPAN_ID` -> `3. JAEGER / TEMPO FULL VIEW` (`Stack trace + order_id`, check).

## Scene 10: Mistakes 1 & 2
*Source: Common mistakes (bullets 1–2)*

**Headline:** Never ==leak spans== or strip trace headers

**Say:** Avoid two common mistakes. Forgetting to end a span inside finally leaks memory and drops error exports. And if a gateway or Kafka producer strips trace parent headers, one request fractures into disconnected fragments.

**Show:** Left red `MISSING SPAN.END() IN FINALLY` (`Leaks memory · Never exports on throw`, x) vs right red `DROPPING TRACEPARENT HEADERS` (`Splits trace into disconnected fragments`, x).

## Scene 11: Mistakes 3 & 4
*Source: Common mistakes (bullets 3–4)*

**Headline:** Route Collectors by ==trace ID==, skip tight loops

**Say:** Round-robin Collectors scatter one trace across 5 pods so none sees the whole picture; put a load-balancing exporter keyed by trace I-D in front. And never wrap 10,000 loop iterations in spans—trace network calls, queries, and coarse stages.

**Show:** Left red `ROUND-ROBIN COLLECTORS` (`Scatters trace across 5 pods · Key by trace_id`, x) vs right red `SPANS IN TIGHT LOOPS` (`10,000 iterations explode payload · Trace coarse stages`, x).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next chapter: ==security essentials== in production

**Say:** Now you know how trace parent links spans across services and queues, and why tail sampling keeps every failure. Next, Chapter 17 opens with lesson 17.1: defense in depth.

**Show:** Recap checklist ticks in:
- `TRACE_ID LINKS NESTED SPANS ACROSS SERVICES`
- `PROPAGATE W3C TRACEPARENT OVER HTTP & KAFKA`
- `TAIL-BASED SAMPLING KEEPS 100% OF ERRORS & SLOW TRACES`

Then end card: `Next · 17.1 Defense in depth` and `learn-with-will.github.io/system-design`.
