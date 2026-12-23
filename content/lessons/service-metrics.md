---
slug: service-metrics
title: "Service metrics: RED and USE"
topic: observability
kind: task
summary: "Instrument request-driven services with RED metrics and infrastructure with USE metrics, and write PromQL SLO alerts without cardinality blowups."
goal: "Apply the RED, USE, and Four Golden Signals frameworks and write PromQL queries for error rate, p99 latency, and resource saturation."
requires: [observability-fundamentals, latency-and-throughput]
youtube: PgoWIT7nFfc
youtubeLength: "3:32"
aliases: [service-level-metrics-red-and-use]
tags: [metrics, red-method, use-method, prometheus, promql, golden-signals]
related: [observability-fundamentals, distributed-tracing, availability-and-slos]
---

## Why you need it

Once BookShelf connects Prometheus, teams often create dashboards with 80 random graphs — garbage collector counts, Linux kernel interrupts, context switches — while missing the one chart that tells them whether shoppers can actually check out.

Instead of guessing what to graph, SREs rely on two crisp checklists: **RED** for request-driven services and **USE** for underlying infrastructure resources.

## RED, USE and the Four Golden Signals

| Framework | Creator | Target layer | Metrics tracked |
|---|---|---|---|
| **RED** | Tom Wilkie | Request-driven APIs & microservices | **R**ate (req/s), **E**rrors (failed req/s), **D**uration (latency distribution) |
| **USE** | Brendan Gregg | Infrastructure resources (CPU, disk, RAM, DB pools, NICs) | **U**tilization (% busy), **S**aturation (queue length / wait time), **E**rrors (hardware/dropped packets) |
| **Four Golden Signals** | Google SRE Book | End-to-end user-facing services | **Latency**, **Traffic** (rate), **Errors**, **Saturation** |

Notice how cleanly they complement each other: **RED** measures the symptom your users feel (checkout p99 jumped to 1.8 s), while **USE** pinpoints the resource bottleneck causing it (PostgreSQL connection pool utilization hit 100% and saturation queue grew to 95 waiting queries).

> **Key idea:** Put **RED** charts at the top of every service dashboard to detect customer impact immediately, and put **USE** charts underneath to diagnose which physical or pooled resource is saturated.

## Histograms and the cardinality trap

To measure **Duration** accurately across a fleet of 20 BookShelf pods, never export pre-calculated p99 values from each server (remember from Chapter 1: you cannot average p99 across servers!). Instead, record durations in a **histogram** with explicit latency buckets (`le="0.05"`, `le="0.1"`, `le="0.3"`, `le="1.0"`) and compute the fleet-wide percentile centrally with `histogram_quantile()`.

Watch out for **metric cardinality**: every unique combination of label values creates a brand-new time series in Prometheus memory.

- **Safe low-cardinality labels:** `service="checkout"`, `method="POST"`, `route="/api/v1/orders"`, `status_class="5xx"` (a few dozen combinations).
- **Dangerous high-cardinality labels:** `user_id`, `order_id`, `request_id`, or raw un-templated URLs like `/books/978-0134190440` (millions of combinations → instant Prometheus OOM crash).

> **You might think:** Adding `user_id` as a Prometheus label lets you build per-customer latency graphs cheaply.
>
> **Actually:** Prometheus stores every unique label tuple as an active time series in RAM. One million shoppers × 10 histogram buckets creates 10 million series and crashes your monitoring server. Keep high-cardinality IDs in **structured logs and traces**, never in metric labels.

## Try it

Write a real Prometheus alerting rules file for BookShelf's Checkout API covering all three **RED** signals plus **USE** connection-pool saturation.

### Step 1: Compute Rate, Error ratio, Duration (p99), and Saturation in PromQL

Notice how `sum by (service)` aggregates buckets cleanly across all replicas *before* computing `histogram_quantile(0.99, ...)`, and how `for: 5m` suppresses brief transient blips.

```yaml
# alerts/checkout-red-use.yaml
groups:
  - name: bookshelf-checkout
    rules:
      - alert: CheckoutHighErrorRate
        expr: |
          sum(rate(http_requests_total{service="checkout",status=~"5.."}[5m]))
          / sum(rate(http_requests_total{service="checkout"}[5m])) > 0.01
        for: 5m
        labels: { severity: page }
      - alert: CheckoutHighP99Latency
        expr: |
          histogram_quantile(0.99,
            sum by (le) (rate(http_request_duration_seconds_bucket{service="checkout"}[5m]))
          ) > 0.300
        for: 5m
        labels: { severity: page }
      - alert: OrdersDbPoolSaturated
        expr: pg_pool_waiting_clients{service="checkout"} > 10
        for: 2m
        labels: { severity: warning }
```

### Step 2: Verify how each metric drives triage

1. `CheckoutHighErrorRate` fires when 5xx errors exceed 1% of traffic for 5 straight minutes — directly tracking your checkout SLO.
2. `CheckoutHighP99Latency` computes the true fleet-wide 99th percentile across all Checkout pods from histogram buckets and pages if it breaches 300 ms.
3. `OrdersDbPoolSaturated` tracks **USE Saturation** (requests queued waiting for a PostgreSQL connection), giving you an early warning *before* 5xx timeouts cascade.

**Result:** Three concise rules give you high-signal paging on user impact (RED) paired with early bottleneck visibility (USE), using strictly bounded label cardinality.

## Common mistakes

- **Using raw URL paths as a `path` label:** Recording `/books/123` instead of the route template `/books/:isbn` creates unbounded cardinality. Always label with the matched router pattern.
- **Alerting on raw error counts instead of error ratios:** "10 errors per minute" is catastrophic at 12 req/min (83% failure) and harmless noise at 500,000 req/min (0.002% failure). Alert on error *ratio* (with a minimum traffic guard).
- **Measuring utilization without saturation:** A CPU at 85% utilization with zero run-queue latency is healthy; a CPU at 85% with a massive run-queue (high saturation) is already degrading p99 latency.
- **Forgetting zero-traffic alerts (dead man's switch):** If the load balancer breaks and traffic drops to 0 req/s, `0 / 0 = NaN` in PromQL and your error-rate alert stays silent. Pair error ratios with an unexpected-traffic-drop alert or synthetic probe.

## Recap

- Use **RED** (Rate, Errors, Duration) to measure request-driven service health and **USE** (Utilization, Saturation, Errors) to diagnose infrastructure bottlenecks.
- Always record service latency with **histograms** and aggregate buckets before calling `histogram_quantile()` across pods.
- Keep Prometheus labels strictly **low-cardinality**; never put `user_id`, `order_id`, or raw URLs in metric labels.

Metrics tell you *what* is slow across BookShelf; next, you will use **distributed tracing** to follow one slow request across every hop and pinpoint *where* the time went.
