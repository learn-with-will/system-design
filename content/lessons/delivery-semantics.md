---
slug: delivery-semantics
title: "Delivery semantics and deduplication"
topic: messaging
kind: concept
summary: "Compare at-most-once and at-least-once delivery, explain why 'exactly-once delivery' is impossible, and deduplicate consumers."
goal: "Contrast at-most-once, at-least-once, and effectively-once processing, and design an atomic database deduplication table."
requires: [partitioned-logs]
youtube: xzxgLrGKqrw
youtubeLength: "3:19"
aliases: [delivery-semantics-and-deduplication]
tags: [messaging, delivery-semantics, idempotency, deduplication, kafka]
related: [queues-and-event-logs, partitioned-logs, idempotency-keys, transactional-outbox]
---
## Why you need it

> **Key idea:** Over an unreliable network, **true "exactly-once delivery" is impossible** — real
> systems combine **at-least-once delivery** with **idempotent deduplication** to achieve
> **effectively-once processing**.

Suppose BookShelf's Warehouse worker reads `OrderPlaced (evt_4812a)`, schedules a shipment in
PostgreSQL, and crashes one millisecond *before* committing its Kafka offset. When another worker
takes over that partition, Kafka redelivers `evt_4812a`. Without protection, BookShelf ships two
copies of the same book!

## Three delivery semantics

Because network acknowledgments can always drop in flight, brokers offer three options:

| Semantics | Can lose messages? | Can duplicate messages? | How it works |
|---|---|---|---|
| **At-most-once** | **Yes** | No | Commit offset *before* processing (or fire-and-forget); crash drops event |
| **At-least-once** | No | **Yes** | Process first, commit offset *after*; crash before commit replays event |
| **Effectively-once processing** | No | No side-effect duplicates | At-least-once delivery + idempotent / deduplicated consumer |

- **At-most-once** fits only non-critical telemetry (like rough click counters) where dropping a
  tiny percentage of events is harmless.
- **At-least-once** is the default for almost all business workflows because losing a paid BookShelf
  order is unacceptable.
- **Effectively-once processing** accepts that the network *will* deliver duplicates occasionally,
  and guarantees that processing a duplicate produces **zero extra side effects**.

> **You might think:** Turning on Apache Kafka's "Exactly-Once Semantics (EOS)" guarantees
> end-to-end exactly-once execution across BookShelf's entire stack.
>
> **Actually:** Kafka's EOS (idempotent producers + Kafka transactions) applies strictly **inside
> Kafka** (topic → stream processor → topic). The moment a consumer writes to an external PostgreSQL
> database, calls Stripe, or sends an email, **application-level idempotency or deduplication is
> still mandatory**.

## Atomic consumer deduplication

How do you make a PostgreSQL consumer safely ignore duplicate events? Store every processed
`event_id` in a `processed_events` table inside the **exact same local ACID transaction** as your
business update:

```sql
/* schema/deduplication.sql */
CREATE TABLE processed_events (
  event_id TEXT PRIMARY KEY,
  processed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

```sql
/* workers/consume-order-placed.sql */
BEGIN;

-- 1. Claim this event atomically; PRIMARY KEY fails on any duplicate!
INSERT INTO processed_events (event_id)
VALUES ('evt_4812a');

-- 2. Only runs if step 1 succeeded (first time seeing evt_4812a)
INSERT INTO shipments (order_id, status)
VALUES ('ord_9941', 'READY_TO_PACK');

COMMIT;
```

If Kafka redelivers `evt_4812a`, step 1 hits the primary key conflict (`ON CONFLICT DO NOTHING` or
catching unique violation), the consumer skips creating a second shipment, and commits the offset
cleanly.

## Common mistakes

- **Claiming a message queue gives "exactly-once delivery."** Network drops make single-transmission
  guarantees impossible; always say **at-least-once delivery + idempotent consumer (effectively-once
  processing)**.
- **Checking `processed_events` in Redis and updating PostgreSQL in two separate steps.** If the
  worker crashes between them, you can either lose the update or execute it twice. Keep the dedup
  record in the same database transaction as the state change whenever possible.
- **Never pruning `processed_events`.** Partition or expire old dedup rows beyond your broker's
  retention window (for example, 30 days) so the table stays lean.

## Recap

- **At-most-once** risks lost events; **at-least-once** prevents loss but can deliver duplicates.
- True **exactly-once network delivery** is impossible across unreliable networks.
- Real systems achieve **effectively-once processing** by pairing at-least-once delivery with
  atomic consumer deduplication (`processed_events` in the same DB transaction).
- Kafka's built-in EOS stays within Kafka — external databases and APIs still require idempotent
  sinks.

**You have finished Chapter 11.** Next, Chapter 12 puts protective guardrails at BookShelf's front
door with rate limiting algorithms, distributed Redis counters, and API gateways.
