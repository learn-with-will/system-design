---
lesson: observability-fundamentals
number: "16.1"
title: "Monitoring, observability and the three pillars"
next: { number: "16.2", title: "Service metrics: RED and USE" }
url: https://learn-with-will.github.io/system-design/lesson/observability-fundamentals
---

# Script: Monitoring, observability and the three pillars

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it (para 1)*

**Headline:** Green dashboards can still ==hide broken checkouts==

**Say:** At eleven fourteen A-M, German shoppers cannot apply promo codes at BookShelf checkout. Your dashboard looks fine: C-P-U is 32 percent, database memory is healthy, and 5-X-X errors are 0.2 percent. Every check is green, yet customers are stuck.

**Show:** Three green cards: `CPU 32%` (`Normal`, check), `DB MEMORY` (`Healthy`, check), `5XX ERRORS 0.2%` (`Below threshold`, check). Bottom red card: `11:14 A.M. · GERMANY PROMO CODES STUCK` (`Customers failing checkout`, x).

## Scene 2: Monitoring vs observability
*Source: Why you need it (para 2) & Term*

**Headline:** Ask ==brand-new questions== without shipping code

**Say:** Monitoring flags anticipated failures that cross a threshold. Observability infers internal state from external outputs, letting you ask why E-U promo orders return 422 on version 4.18.2 without shipping new logging code first.

**Show:** Left slate `MONITORING` (`Flags anticipated thresholds`) vs right teal `OBSERVABILITY` (`Infers internal state from outputs · Asks why E-U promo = 422 on v4.18.2`, check badge).

## Scene 3: Known vs unknown unknowns
*Source: Monitoring vs observability (table & para)*

**Headline:** Pair ==known alerts== with high-cardinality diagnosis

**Say:** Monitoring watches low-cardinality known unknowns: disk over 85 percent, errors over 1 percent, or pod crashes. Observability slices high-cardinality unknown unknowns by user I-D, order I-D, or shard I-D. Monitoring wakes you; observability explains why in minutes.

**Show:** Left blue `KNOWN UNKNOWNS` (`Low cardinality · Disk > 85% · Error > 1% · Pod crash`) vs right teal `UNKNOWN UNKNOWNS` (`High cardinality · user_id · order_id · deploy_sha · shard_id`). Chip: `Need both: monitoring wakes you · observability explains why`.

## Scene 4: Pillar 1 — Metrics
*Source: The three pillars of telemetry (Metrics row)*

**Headline:** ==Metrics== power fast alerts and trends

**Say:** Observability rests on three pillars. Metrics store aggregated numbers over time: counters, gauges, and histograms. They use tiny storage and drive S-L-O alerts, but stay low cardinality, so they cannot hold user I-D or order I-D.

**Show:** Left green `STRENGTHS` (`Counters, gauges, histograms · Tiny storage · Fast math · SLO alerts`, check) vs right amber `LIMITS` (`Low cardinality · Cannot store user_id or order_id`, warn). Chip: `Prometheus · Mimir · Datadog Metrics`.

## Scene 5: Pillar 2 — Logs
*Source: The three pillars of telemetry (Logs row)*

**Headline:** ==Logs== capture rich discrete event detail

**Say:** Logs record timestamped discrete events, ideally as structured JSON. They carry rich context, exact errors, and an audit trail. The trade-off: ingesting, indexing, and storing logs gets expensive at high Q-P-S.

**Show:** Left green `STRENGTHS` (`Structured JSON · Rich context · Exact errors · Audit trail`, check) vs right amber `LIMITS` (`Expensive to ingest, index & store at high QPS`, warn). Chip: `OpenSearch · Grafana Loki · ClickHouse`.

## Scene 6: Pillar 3 — Traces
*Source: The three pillars of telemetry (Traces row)*

**Headline:** ==Traces== follow one request across services

**Say:** Traces stitch one request's end-to-end timeline across services. They pinpoint which downstream call or database query added latency. Because volume is high, production requires intelligent sampling.

**Show:** Three-hop trace flow: `CHECKOUT API` -> `DOWNSTREAM CALL` -> `DB QUERY` (`Pinpoints latency`), bottom amber chip `High volume requires intelligent sampling · Jaeger · Grafana Tempo · Honeycomb`.

## Scene 7: Structured JSON logs myth vs fact
*Source: You might think / Actually & JSON example*

**Headline:** Emit ==structured JSON logs== with trace IDs

**Say:** You might think plain-text logs for user 42 are fine with grep. Actually, across 80 containers at 5,000 requests per second, plain text breaks dashboards. Emit structured JSON and attach trace I-D to jump straight to its trace.

**Show:** Struck-through myth `YOU MIGHT THINK: "Plain-text logs for user 42 work fine"`. Compact dark JSON card: `"level": "ERROR"`, `"service": "checkout-api"`, `"version": "v4.18.2"`, `"trace_id": "4bf92f3577b34da6a3ce929d0e0e4736"`, `"order_id": "ord_8842"`, `"region": "eu-central-1"`, `"error": "promo_currency_mismatch"`. Chip: `80 containers · 5,000 RPS · Always include trace_id`.

## Scene 8: Unifying signals with OpenTelemetry
*Source: Unifying signals with OpenTelemetry (para 1 & flow)*

**Headline:** Unify all three pillars with ==OpenTelemetry==

**Say:** Instead of wiring three vendor S-D-Ks into every service, standardize on OpenTelemetry for metrics, logs, and traces. Services emit over O-T-L-P to an OpenTelemetry Collector, which exports to Prometheus, Loki, and Tempo.

**Show:** Left blue `BOOKSHELF SERVICES` (`OTel SDK`) -> `OTLP` -> center teal `OTEL COLLECTOR` -> three right cards: green `PROMETHEUS` (`Metrics & SLO alerts`), amber `LOKI / CLICKHOUSE` (`Structured JSON logs`), slate `TEMPO / JAEGER` (`Distributed traces`).

## Scene 9: Collector responsibilities
*Source: Unifying signals with OpenTelemetry (para 2 & YAML)*

**Headline:** Offload ==batching and scrubbing== to the Collector

**Say:** The Collector decouples app code from vendors. Outside your app processes, it batches every 5 seconds on port 4317, retries exports, redacts credit card numbers, and tail-samples traces.

**Show:** Compact YAML card `otel/collector.yaml` (`otlp grpc: 0.0.0.0:4317`, `batch timeout: 5s`, `prometheusremotewrite`, `otlp/traces`), plus bottom chip `Decouples vendors · Batch · Retry · Scrub PII · Tail-sample`.

## Scene 10: Mistakes 1 & 2
*Source: Common mistakes (bullets 1–2)*

**Headline:** Never leave ==pillars siloed== or log secrets

**Say:** Avoid two common mistakes. Siloed pillars missing shared service, version, trace I-D, and exemplars waste 30 minutes matching timestamps by hand. And never log Authorization headers, passwords, or credit card numbers; scrub them centrally.

**Show:** Left red `SILOED PILLARS` (`No shared service, version, trace_id or exemplars · 30 min wasted`, x) vs right red `LOGGING PII OR SECRETS` (`Authorization headers · Passwords · Credit cards · Scrub in Collector`, x).

## Scene 11: Mistakes 3 & 4
*Source: Common mistakes (bullets 3–4)*

**Headline:** Skip ==debug floods== and cause-based paging

**Say:** Debug logs at 100 percent write 5 lines per request—100,000 lines per second at 20,000 requests per second—outpricing compute. Emit one request summary instead. And page on S-L-O burn, not C-P-U hitting 81 percent on pod 4.

**Show:** Left red `100% DEBUG LOGS` (`5 lines × 20,000 RPS = 100,000 lines/s · Use 1 summary event`, x) vs right red `ALERTING ON CAUSES` (`Page on SLO burn, not CPU 81% on pod 4`, x).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next up: ==RED and USE== service metrics

**Say:** Now you can tell monitoring from observability and combine metrics, structured logs, and traces with OpenTelemetry. Next, lesson 16.2 covers which metrics to collect using the R-E-D and U-S-E frameworks.

**Show:** Recap checklist ticks in:
- `MONITORING ALERTS · OBSERVABILITY EXPLAINS UNKNOWN UNKNOWNS`
- `METRICS + STRUCTURED JSON LOGS + TRACES VIA TRACE_ID`
- `UNIFY WITH OPENTELEMETRY (OTLP) & A COLLECTOR`

Then end card: `Next · 16.2 Service metrics: RED and USE` and `learn-with-will.github.io/system-design`.
