---
slug: observability-fundamentals
title: "Monitoring, observability and the three pillars"
topic: observability
kind: concept
summary: "Distinguish monitoring from observability, combine metrics, structured logs, and traces, and correlate telemetry with OpenTelemetry."
goal: "Explain how observability handles unknown unknowns and correlate metrics, structured logs, and distributed traces using OpenTelemetry."
requires: [chaos-engineering]
youtube: qjGZ1yib7bA
youtubeLength: "3:27"
aliases: [monitoring-vs-observability, the-three-pillars-metrics-logs-traces]
tags: [observability, monitoring, metrics, logs, traces, opentelemetry]
related: [service-metrics, distributed-tracing, availability-and-slos]
---

## Why you need it

At 11:14 a.m., BookShelf's support queue lights up: shoppers in Germany cannot apply promo codes at checkout. You open your dashboard — CPU is 32%, database memory is fine, and overall 5xx error rate is only 0.2%. Every pre-built health check is green, yet real customers are stuck.

**Monitoring** tells you when a failure mode you *already anticipated* crosses a threshold. **Observability** lets you ask brand-new questions about production — like "why are `POST /orders` requests with `region=eu` and `promo_code!=null` returning 422 on release `v4.18.2`?" — without shipping new logging code first.

## Monitoring vs observability

> **Term:** **Observability** — a measure of how well you can infer the internal state of a system solely from its external outputs (metrics, logs, and traces), especially for novel failure modes you did not predict in advance.

| Dimension | Traditional monitoring | Observability |
|---|---|---|
| Core question | "Is the system healthy right now?" | "Why is this specific cohort of requests failing?" |
| Failure types | **Known unknowns** (disk > 85%, error rate > 1%, pod crash) | **Unknown unknowns** (novel bugs across specific users, shards, or versions) |
| Cardinality | Low (grouped by service, region, status code) | High (filterable by `user_id`, `order_id`, `deploy_sha`, `shard_id`) |
| Workflow | Alert fires → check predefined dashboard | Alert fires → slice telemetry interactively to pinpoint root cause |

You need **both**: monitoring wakes you up reliably when an SLO is burning, and observability lets you diagnose *why* in minutes instead of hours.

## The three pillars of telemetry

Production observability rests on three complementary signals, each optimized for a different job:

| Pillar | What it stores | Strengths | Weaknesses | Typical tools |
|---|---|---|---|---|
| **Metrics** | Aggregated numeric measurements over time (counters, gauges, histograms) | Tiny storage footprint, fast math, ideal for SLO alerts and trend graphs | Low cardinality — cannot carry `user_id` or `order_id` safely | Prometheus, Mimir, Datadog Metrics |
| **Logs** | Timestamped discrete event records (ideally structured JSON) | Rich arbitrary context, exact error messages, audit trail | Expensive to ingest, index, and store at high QPS | OpenSearch, Grafana Loki, ClickHouse |
| **Traces** | End-to-end timelines of one request hopping across multiple services | Pinpoints exactly which downstream call or DB query added latency | High volume — requires intelligent sampling in production | Jaeger, Grafana Tempo, Honeycomb |

> **You might think:** Plain-text log lines like `Error processing order for user 42` are just as good as structured logs because you can `grep` them.
>
> **Actually:** Across 80 containers handling 5,000 requests per second, unstructured text breaks dashboards and forces brittle regex parsing. Emit **structured JSON logs** with consistent field names and always include `trace_id` so one click jumps straight from a log line to its full distributed trace.

```json
{
  "timestamp": "2026-11-28T11:14:22.418Z",
  "level": "ERROR",
  "service": "checkout-api",
  "version": "v4.18.2",
  "trace_id": "4bf92f3577b34da6a3ce929d0e0e4736",
  "span_id": "00f067aa0ba902b7",
  "order_id": "ord_8842",
  "region": "eu-central-1",
  "error": "promo_currency_mismatch"
}
```

## Unifying signals with OpenTelemetry

Rather than wiring three vendor-specific SDKs into every BookShelf service, modern teams standardize on **OpenTelemetry (OTel)** — the CNCF open standard for emitting metrics, logs, and traces over one protocol (**OTLP**) to an **OpenTelemetry Collector**.

```flow
services: BookShelf Services | OTel SDK @blue
collector: OTel Collector | batch, scrub PII, sample @primary
prom: Prometheus | Metrics & SLO alerts @green
loki: Loki / ClickHouse | Structured JSON logs @amber
tempo: Tempo / Jaeger | Distributed traces @neutral
services -> collector: OTLP
collector -> prom: metrics
collector -> loki: logs
collector -> tempo: traces
```

The Collector decouples your application code from storage vendors and handles cross-cutting chores (batching, retrying, redacting credit card numbers, and tail-sampling) outside your app processes:

```yaml
# otel/collector.yaml
receivers:
  otlp:
    protocols:
      grpc:
        endpoint: 0.0.0.0:4317
processors:
  batch:
    timeout: 5s
exporters:
  prometheusremotewrite:
    endpoint: http://prometheus:9090/api/v1/write
  otlp/traces:
    endpoint: tempo:4317
service:
  pipelines:
    metrics:
      receivers: [otlp]
      processors: [batch]
      exporters: [prometheusremotewrite]
    traces:
      receivers: [otlp]
      processors: [batch]
      exporters: [otlp/traces]
```

## Common mistakes

- **Collecting all three pillars with zero correlation:** If metrics, logs, and traces live in separate silos without shared `service`, `version`, and `trace_id` fields (plus metric **exemplars** linking latency spikes to sample trace IDs), engineers waste 30 minutes matching timestamps by hand.
- **Logging PII or secrets:** Never dump raw `Authorization` headers, passwords, or full credit card numbers into structured logs — scrub sensitive fields both in the app logger and in the OTel Collector.
- **Logging `DEBUG` in production at 100% volume:** Logging 5 lines per request at 20,000 RPS writes 100,000 log lines/second, making your logging bill bigger than your compute bill. Log concise canonical request summaries (one wide structured event per request) and keep verbose debug traces sampled.
- **Alerting on causes instead of symptoms:** Page humans on user-facing SLO burn (checkout errors or high latency), not on "CPU hit 81% on pod 4" when shoppers are completely unaffected.

## Recap

- **Monitoring** alerts on known failure thresholds; **observability** lets you slice high-cardinality production telemetry to explain unknown unknowns.
- Combine **metrics** (fast alerting and trends), **structured JSON logs** (rich event detail), and **traces** (cross-service latency waterfalls), correlated via `trace_id`.
- Emit telemetry once with **OpenTelemetry (OTLP)** through a Collector to avoid vendor lock-in and scrub sensitive fields centrally.

Next, you will learn exactly *which* metrics to collect for services and infrastructure using the **RED** and **USE** frameworks.
