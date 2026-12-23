---
slug: distributed-tracing
title: "Distributed tracing"
topic: observability
kind: task
summary: "Follow requests across microservices and message queues using W3C traceparent headers, parent-child spans, OpenTelemetry, and tail-based sampling."
goal: "Propagate W3C traceparent context across HTTP and async boundaries, instrument custom spans, and choose between head-based and tail-based sampling."
requires: [service-metrics]
youtube: 0midKYL9YLo
youtubeLength: "3:14"
aliases: [distributed-tracing-and-correlation]
tags: [distributed-tracing, opentelemetry, spans, traceparent, sampling]
related: [observability-fundamentals, service-metrics, publish-subscribe]
---

## Why you need it

Your RED alert just fired: BookShelf checkout p99 latency spiked from 120 ms to 940 ms. Checkout talks to the API Gateway, Auth, Inventory, PostgreSQL, Redis, and the Payments gateway. Looking at six separate service logs gives you six disconnected timestamps with no easy way to tell which downstream hop stalled a single slow checkout.

**Distributed tracing** stitches every hop of one user request into a single causal timeline called a **trace**, built out of nested units of work called **spans**.

## Traces, spans and W3C context propagation

> **Term:** **Trace and span** — a **trace** represents the complete journey of one request identified by a globally unique `trace_id`; each operation along that journey (an HTTP handler, a SQL query, a Kafka publish) is a **span** with its own `span_id`, start/end timestamps, and a `parent_span_id` linking it to its caller.

```flow
gw: API Gateway | span A (940 ms) @blue
checkout: Checkout API | span B (915 ms) @primary
inv: Inventory RPC | span C (18 ms) @green
pg: Postgres INSERT | span D (12 ms) @green
stripe: Payments HTTP | span E (860 ms!) @red
kafka: Kafka OrderCreated | span F (async) @amber
gw -> checkout: traceparent
checkout -> inv: traceparent
checkout -> pg: db span
checkout -> stripe: traceparent
checkout -> kafka: header
```

One glance at that waterfall exposes the culprit: Inventory (18 ms) and PostgreSQL (12 ms) are healthy — `span E` (the Payments call) consumed 860 ms of the 940 ms total.

To stitch spans across different processes and programming languages, every service propagates the **W3C Trace Context** HTTP header (`traceparent`):

```http
POST /api/v1/inventory/reserve HTTP/1.1
Host: inventory.internal
Content-Type: application/json
traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01
```

Those four hyphen-separated fields have an exact standard meaning:

- `00` — specification version.
- `4bf92f3577b34da6a3ce929d0e0e4736` — 128-bit `trace_id` (shared across *every* service in this checkout).
- `00f067aa0ba902b7` — 64-bit `parent_span_id` (the caller's span ID; Inventory generates its own new `span_id` and records this as its parent).
- `01` — trace flags (`01` means sampled).

What about **asynchronous queues** like Kafka? The producer injects `traceparent` into the Kafka message **headers** before producing; when a consumer reads the record 200 ms later, it extracts `traceparent` and creates a child (or linked) span so the trace continues seamlessly across async boundaries.

## Head-based vs tail-based sampling

At 50,000 requests per second across 15 services, storing 100% of traces generates terabytes per day. You must **sample** traces — and *when* you decide to keep or drop a trace matters hugely:

| Strategy | Where decision happens | Pros | Cons |
|---|---|---|---|
| **Head-based sampling** | At the entry point (API Gateway) before the request runs (e.g., keep 1% randomly) | Zero buffering overhead; cheap and simple | Drops 99% of rare 500 errors and slow p99 outliers before anyone knows they failed |
| **Tail-based sampling** | At the OpenTelemetry Collector *after* the trace completes | Keeps **100% of errors** and **100% of slow traces (> 500 ms)** while sampling only 1% of fast `200 OK` traces | Requires stateful Collector routing (all spans of one `trace_id` must land on the same Collector node) and extra RAM |

> **You might think:** Random 1% head-based sampling is good enough for debugging checkout failures.
>
> **Actually:** If only 50 shoppers per hour hit a rare payment bug, 1% head sampling drops ~49.5 of those traces — leaving you empty-handed during an incident. **Tail-based sampling** retains every single slow or errored trace while still cutting storage costs by ~95%.

## Try it

Instrument a custom OpenTelemetry span around BookShelf's payment call in Node.js so `order_id`, `payment_provider`, and any exception appear cleanly inside the trace waterfall.

### Step 1: Wrap the critical call with `tracer.startActiveSpan()`

Auto-instrumentation captures HTTP and SQL spans automatically, while manual spans add high-cardinality domain attributes (`bookshelf.order_id`, `bookshelf.total_cents`) and record errors explicitly.

```javascript
// src/charge-payment.js
import { trace, SpanStatusCode } from '@opentelemetry/api';

const tracer = trace.getTracer('bookshelf-checkout');

export async function chargePayment(order, chargeFn) {
  return tracer.startActiveSpan('payments.charge', async (span) => {
    span.setAttributes({
      'bookshelf.order_id': order.id,
      'bookshelf.total_cents': order.totalCents,
      'payment.provider': 'stripe',
    });
    try {
      const receipt = await chargeFn(order);
      span.setStatus({ code: SpanStatusCode.OK });
      return receipt;
    } catch (err) {
      span.recordException(err);
      span.setStatus({ code: SpanStatusCode.ERROR, message: err.message });
      throw err;
    } finally {
      span.end();
    }
  });
}
```

### Step 2: Check what appears in Jaeger / Tempo

When `chargePayment()` runs inside an active HTTP request, OpenTelemetry automatically inherits the incoming `traceparent`, sets `payments.charge` as a child of the Checkout HTTP span, and injects the new `span_id` into outgoing `fetch` headers to the payment gateway.

**Result:** If the payment gateway stalls or throws an error, the Collector's tail sampler keeps the entire trace, highlighting the exact `payments.charge` span, stack trace, and `bookshelf.order_id` in one view.

## Common mistakes

- **Forgetting to call `span.end()` in a `finally` block:** Unended spans leak memory and never get exported when an exception is thrown.
- **Dropping `traceparent` across background workers or queues:** If an API gateway or Kafka producer strips unknown headers, traces split into disconnected fragments right where you need them most.
- **Assuming tail-based sampling works with round-robin Collectors:** If spans for `trace_id=abc` get scattered across five different Collector pods, none of them sees the full trace. Use a load-balancing exporter keyed by `trace_id` in front of tail-sampling Collectors.
- **Creating a span inside a tight loop:** Wrapping 10,000 individual array iterations in spans explodes payload size and slows down your service. Trace network calls, DB queries, and coarse business stages — not inner loops.

## Recap

- A **trace** (`trace_id`) links nested **spans** (`span_id`, `parent_span_id`) across services to expose exactly where latency and errors originate.
- Propagate context using the W3C **`traceparent`** header across HTTP/gRPC calls and inside message headers for Kafka/SQS consumers.
- Prefer **tail-based sampling** over pure head-based sampling so you retain 100% of errors and slow outliers while keeping storage bills manageable.

With observability letting you see inside production, Chapter 17 turns to **security essentials** — protecting BookShelf's users, APIs, and secrets from attack.
