---
lesson: delivery-semantics
number: "11.4"
title: "Delivery semantics and deduplication"
next: { number: "12.1", title: "Rate limiting fundamentals" }
url: https://learn-with-will.github.io/system-design/lesson/delivery-semantics
---

# Script: Delivery semantics and deduplication

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it (duplicate shipment scenario)*

**Headline:** Crash before commit ==ships== two books

**Say:** Suppose BookShelf's Warehouse worker reads an order placed event, schedules a shipment in PostgreSQL, and crashes one millisecond before committing its Kafka offset. When another worker takes over, Kafka redelivers that event, and BookShelf ships two copies of the same book.

**Show:** `WAREHOUSE WORKER` writes `shipments` -> crashes (`1 ms before commit`, red x-badge) -> Kafka redelivers `evt_4812a` -> `2 COPIES SHIPPED`.

## Scene 2: Exactly-once delivery is impossible
*Source: Why you need it; Three delivery semantics*

**Headline:** True ==exactly-once== delivery is impossible

**Say:** Because network acknowledgments can always drop in flight, true exactly-once delivery is impossible over an unreliable network. Real systems pair at-least-once delivery with idempotent deduplication to achieve effectively-once processing.

**Show:** Struck-through `EXACTLY-ONCE NETWORK DELIVERY`. Below, `AT-LEAST-ONCE DELIVERY` + `IDEMPOTENT DEDUPLICATION` -> green `EFFECTIVELY-ONCE PROCESSING`.

## Scene 3: At-most-once semantics
*Source: Three delivery semantics (row 1 and bullet 1)*

**Headline:** ==At-most-once== trades drops for zero duplicates

**Say:** Brokers offer three semantics. At-most-once commits the offset before processing, or fires and forgets. A crash drops the event with zero duplicates, fitting only non-critical telemetry like rough click counters.

**Show:** `COMMIT OFFSET FIRST` -> `PROCESS` (crashes, amber drop) -> `EVENT LOST, 0 DUPLICATES`. Chip `ONLY FOR ROUGH CLICK COUNTERS`.

## Scene 4: At-least-once semantics
*Source: Three delivery semantics (row 2 and bullet 2)*

**Headline:** ==At-least-once== prevents loss, allows duplicates

**Say:** At-least-once processes the event first and commits the offset afterward. A crash before commit replays the message, so duplicates can happen—making it the default for business workflows where losing a paid order is unacceptable.

**Show:** `PROCESS FIRST` -> `COMMIT OFFSET AFTER` (green check on zero loss, amber `CAN DUPLICATE`). Chip `DEFAULT FOR PAID ORDERS`.

## Scene 5: Effectively-once processing
*Source: Three delivery semantics (row 3 and bullet 3)*

**Headline:** ==Effectively-once== stops duplicate side effects

**Say:** Effectively-once processing accepts that the network will deliver duplicates occasionally. By combining at-least-once delivery with an idempotent or deduplicated consumer, processing a duplicate produces zero extra side effects.

**Show:** `AT-LEAST-ONCE (may redeliver)` -> `DEDUPLICATED CONSUMER` -> `ZERO EXTRA SIDE EFFECTS` (green check).

## Scene 6: Myth vs fact — Kafka EOS
*Source: You might think / Actually*

**Headline:** Kafka EOS stays ==inside== Kafka only

**Say:** You might think turning on Apache Kafka's exactly-once semantics gives end-to-end protection across your whole stack. Actually, Kafka E-O-S stays strictly inside Kafka topics. Writing to PostgreSQL, calling Stripe, or sending email still requires application-level deduplication.

**Show:** Struck-through myth `YOU MIGHT THINK: "Kafka EOS protects the whole stack"`. Left `INSIDE KAFKA` (topic -> stream -> topic, green) vs right `EXTERNAL SINKS` (`PostgreSQL · Stripe · Email`, amber `STILL NEEDS APP DEDUP`).

## Scene 7: Atomic deduplication table
*Source: Atomic consumer deduplication (schema)*

**Headline:** Track seen IDs in a ==primary key== table

**Say:** How do you make a PostgreSQL consumer ignore duplicates safely? Store every processed event ID as the primary key in a processed events table inside the same database as your business tables.

**Show:** `schema/deduplication.sql`: `CREATE TABLE processed_events (event_id TEXT PRIMARY KEY, processed_at TIMESTAMPTZ NOT NULL DEFAULT NOW())`.

## Scene 8: First delivery — one ACID transaction
*Source: Atomic consumer deduplication (first delivery SQL)*

**Headline:** Claim event and write state ==atomically==

**Say:** Wrap both writes in one local ACID transaction. Step one atomically claims the event ID in processed events. Only when step one succeeds does step two insert the new shipment row before committing.

**Show:** `BEGIN`: `1. INSERT INTO processed_events ('evt_4812a')` -> `2. INSERT INTO shipments ('ord_9941', 'READY_TO_PACK')` -> `COMMIT` (green check).

## Scene 9: Duplicate delivery — conflict skips work
*Source: Atomic consumer deduplication (duplicate replay)*

**Headline:** Primary key ==conflict== skips duplicate work

**Say:** If Kafka redelivers that event later, step one hits the primary key conflict and does nothing. The consumer skips creating a second shipment and commits the offset cleanly.

**Show:** Redelivered `evt_4812a` -> `PRIMARY KEY CONFLICT` (amber shield) -> `SKIP SHIPMENT INSERT` -> `COMMIT OFFSET CLEANLY` (green check).

## Scene 10: Mistake 1 — Wrong terminology
*Source: Common mistakes (bullet 1)*

**Headline:** Never promise ==exactly-once== queue delivery

**Say:** Avoid three common mistakes. First, never claim a message queue delivers events exactly once. Network drops make single-transmission guarantees impossible; say at-least-once delivery plus an idempotent consumer for effectively-once processing.

**Show:** Struck-through `“OUR QUEUE GIVES EXACTLY-ONCE DELIVERY”`. Below, green formula: `AT-LEAST-ONCE DELIVERY + IDEMPOTENT CONSUMER = EFFECTIVELY-ONCE PROCESSING`.

## Scene 11: Mistake 2 — Split Redis and Postgres dedup
*Source: Common mistakes (bullet 2)*

**Headline:** Keep dedup inside the ==same== transaction

**Say:** Second, never check deduplication in Redis and update PostgreSQL in two separate steps. A crash between them can drop the update or run it twice. Keep the deduplication record inside the same database transaction.

**Show:** Red x-badged `CHECK REDIS` -> crash gap -> `UPDATE POSTGRES` (`Lost update or double run`). Green check `SINGLE ACID DB TRANSACTION`.

## Scene 12: Mistake 3 — Unbounded dedup table
*Source: Common mistakes (bullet 3)*

**Headline:** Prune ==expired== dedup rows past retention

**Say:** Third, never let the processed events table grow forever. Partition or expire old rows beyond your broker retention window, such as thirty days, so the table stays lean.

**Show:** `processed_events` table partitioned by time -> `EXPIRE ROWS > 30 DAYS (retention window)` -> green `LEAN TABLE`.

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Chapter 11 done: next, ==rate limiting==

**Say:** You have finished Chapter eleven. Next, Chapter twelve puts protective guardrails at BookShelf's front door with rate limiting algorithms, distributed Redis counters, and A-P-I gateways.

**Show:** Recap checklist ticks in:
- `TRUE EXACTLY-ONCE DELIVERY IS IMPOSSIBLE`
- `AT-LEAST-ONCE + ATOMIC DB DEDUP = EFFECTIVELY-ONCE`
- `EXTERNAL SINKS STILL NEED IDEMPOTENCY`

Then end card: `Next · 12.1 Rate limiting fundamentals` and `learn-with-will.github.io/system-design`.
