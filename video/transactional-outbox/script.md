---
lesson: transactional-outbox
number: "14.3"
title: "The transactional outbox"
next: { number: "14.4", title: "Consensus and the Raft algorithm" }
url: https://learn-with-will.github.io/system-design/lesson/transactional-outbox
---

# Script: The transactional outbox

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it (intro)*

**Headline:** Separate DB and Kafka writes ==lose events==

**Say:** In a BookShelf checkout saga, the Orders service inserts a row into PostgreSQL and then publishes an order created event to Kafka. Those are two separate networked systems, creating a classic dual write.

**Show:** `ORDERS SERVICE` —`1. INSERT`→ `POSTGRESQL` (blue) and `ORDERS SERVICE` —`2. PUBLISH OrderCreated`→ `KAFKA` (amber) with red center chip `CLASSIC DUAL WRITE · TWO SEPARATE NETWORKED SYSTEMS`.

## Scene 2: Both orders fail
*Source: Why you need it (bullets)*

**Headline:** Dual writes fail in ==either order==

**Say:** Either order breaks on crashes. Database first means PostgreSQL commits order 8842, then a crash drops the Kafka publish. Kafka first means Kafka accepts order created, then PostgreSQL rolls back on a constraint error.

**Show:** Left red `DB FIRST, KAFKA SECOND` (`order_8842 commits -> crash -> Inventory never hears`, x badge) vs right red `KAFKA FIRST, DB SECOND` (`OrderCreated sent -> DB rolls back -> Ghost shipment`, x badge).

## Scene 3: The transactional outbox pattern
*Source: How the transactional outbox works (term)*

**Headline:** Write order and outbox in ==one transaction==

**Say:** The transactional outbox removes dual writes without 2-P-C. Write both the business state change and an outgoing event record to an outbox events table inside one local ACID transaction, then let a separate relay publish.

**Show:** `ORDERS SERVICE` -> `POSTGRESQL (1 LOCAL ACID TX)` containing `orders` + `outbox_events` (`Committed together`, green check) -> `SEPARATE RELAY` -> `MESSAGE BROKER`.

## Scene 4: Architecture flow
*Source: How the transactional outbox works (flow diagram)*

**Headline:** Debezium tails the WAL ==to publish== events

**Say:** Trace the full outbox pipeline. Orders Service commits orders and outbox events atomically to PostgreSQL. Debezium C-D-C tails the Write-Ahead Log, publishes to the order events Kafka topic, and the Inventory consumer tracks processed events.

**Show:** Flow chain: `ORDERS SERVICE` -> `POSTGRESQL (orders + outbox_events)` -> `DEBEZIUM CDC (WAL)` -> `KAFKA (order-events)` -> `INVENTORY CONSUMER (+ processed_events)`.

## Scene 5: Polling publisher vs CDC
*Source: Polling publisher vs Change Data Capture (CDC)*

**Headline:** Compare polling workers against ==Debezium CDC==

**Say:** Two relay options forward committed rows. A polling publisher runs S-Q-L every 100 to 500 milliseconds, adding database load. Transaction log tailing with Debezium reads the Write-Ahead Log in tens of milliseconds with minimal load.

**Show:** Left blue `POLLING PUBLISHER` (`FOR UPDATE SKIP LOCKED · 100–500 ms · Extra DB load · Low ops complexity`) vs right green `DEBEZIUM CDC (WAL)` (`Logical replication · Tens of ms · Minimal DB load`, check).

## Scene 6: Myth vs fact — At-least-once
*Source: You might think / Actually*

**Headline:** The outbox guarantees ==at-least-once== delivery

**Say:** You might think the outbox delivers every message exactly once. Actually, it guarantees at-least-once publication. If the relay publishes event 901 and crashes before saving its offset, it replays that event, so consumers must deduplicate.

**Show:** Struck-through myth `YOU MIGHT THINK: "Transactional outbox guarantees exactly-once delivery"`. Left amber `RELAY CRASHES BEFORE CHECKPOINT` (`Publishes event_901 again`, warn badge) vs right green `AT-LEAST-ONCE + DEDUPE` (`Consumers deduplicate by event_id`, check).

## Scene 7: Try it Step 1 — Schema & single TX
*Source: Try it (Step 1)*

**Headline:** Use ==aggregate ID== as the Kafka key

**Say:** Step 1 defines an outbox events table with a U-U-I-D primary key, aggregate type, aggregate I-D, event type, and payload. Inserting order 8842 and its event in one commit keeps all order events partitioned together.

**Show:** Compact SQL card (`outbox-schema.sql` + `create-order.sql`): `CREATE TABLE outbox_events (id UUID PRIMARY KEY, aggregate_type, aggregate_id, event_type, payload JSONB)` + `BEGIN; INSERT INTO orders ('order_8842'); INSERT INTO outbox_events ('OrderCreated'); COMMIT;`.

## Scene 8: Try it Step 2 — Debezium EventRouter
*Source: Try it (Step 2)*

**Headline:** EventRouter routes WAL inserts ==straight to Kafka==

**Say:** Step 2 configures Debezium's PostgreSQL connector with the built-in Event Router transform. It reads committed inserts from the Write-Ahead Log, routes them by aggregate type, and keys each Kafka message by order I-D.

**Show:** `POSTGRESQL WAL (outbox_events)` -> `DEBEZIUM EVENTROUTER` (`pgoutput · route.by.field: aggregate_type · event.key: aggregate_id`) -> `KAFKA TOPIC: outbox.event.Order` (green check).

## Scene 9: Try it Step 3 — Consumer deduplication
*Source: Try it (Step 3)*

**Headline:** Deduplicate replays inside the ==consumer transaction==

**Say:** Step 3 makes the Inventory consumer idempotent. It inserts the event I-D into processed events using conflict handling inside the same local transaction that decrements stock count, so crashes never drop or double-apply reservations.

**Show:** Compact SQL card (`inventory-consumer.sql`): `BEGIN; INSERT INTO processed_events (event_id) ON CONFLICT DO NOTHING;`, `UPDATE inventory SET stock_count = stock_count - 1 WHERE stock_count > 0; COMMIT;` + bottom green chip `CRASH ANYWHERE: NO LOST OR DOUBLE-APPLIED ORDERS`.

## Scene 10: Mistakes 1 & 2 — Broker in TX & unbounded table
*Source: Common mistakes (bullets 1 and 2)*

**Headline:** Never call Kafka ==inside open transactions==

**Say:** Avoid two common outbox traps. Never call Kafka inside an open database transaction, because a 5-second stall holds locks and exhausts connections. And clean up outbox events with same-transaction deletes or daily partition drops.

**Show:** Left red card `KAFKA CALL INSIDE DB TX` (`5s stall holds locks & exhausts pool`, x badge) vs right amber card `UNBOUNDED outbox_events` (`Delete in same TX or drop daily partitions — WAL keeps INSERT`, warn badge).

## Scene 11: Mistakes 3 & 4 — Slot alerts & skipped deduplication
*Source: Common mistakes (bullets 3 and 4)*

**Headline:** Monitor replication slots and ==consumer idempotency==

**Say:** Also monitor replication slot lag and disk space, because a stopped Debezium connector forces PostgreSQL to retain Write-Ahead Log files until disk fills. Never skip processed events deduplication, or relay restarts cause double deductions.

**Show:** Left red card `NO REPLICATION SLOT ALERTS` (`Stopped Debezium retains WAL until primary disk fills`, x badge) vs right red card `SKIPPING processed_events` (`Relay restarts cause double deductions`, x badge).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next: elect leaders safely with ==Raft consensus==

**Say:** You now know how the transactional outbox eliminates dual writes using one ACID transaction, a polling or C-D-C relay, and idempotent consumers. Next, lesson 14.4 explores consensus and Raft for electing leaders across unreliable networks.

**Show:** Recap checklist ticks in:
- `WRITE STATE + outbox_events IN ONE LOCAL ACID TX`
- `RELAY VIA POLLING WORKER OR DEBEZIUM CDC (WAL)`
- `PAIR AT-LEAST-ONCE RELAY WITH processed_events DEDUPE`

Then end card: `Next · 14.4 Consensus and the Raft algorithm` and `learn-with-will.github.io/system-design`.
