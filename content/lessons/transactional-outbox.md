---
slug: transactional-outbox
title: "The transactional outbox"
topic: coordination
kind: task
summary: "Eliminate the dual-write problem by writing domain rows and outbox events in one local transaction, then relaying them with CDC."
goal: "Implement the transactional outbox table and a Debezium CDC relay to publish reliable domain events without dual writes."
requires: [saga-pattern, delivery-semantics]
youtube: FcZ6X6JlZvU
youtubeLength: "3:21"
aliases: [transactional-outbox-pattern]
tags: [outbox, cdc, debezium, kafka, distributed-transactions]
related: [publish-subscribe, idempotency-keys]
---

## Why you need it

In a BookShelf checkout saga, the Orders service inserts a new row into PostgreSQL and then publishes an `OrderCreated` event to Kafka so Inventory can reserve the book. Those are two separate networked systems — a classic **dual write**.

Look at what fails in either order:

- **DB first, Kafka second:** PostgreSQL commits `order_8842`, then the Orders container crashes before calling Kafka. The customer paid for an order that Inventory never heard about.
- **Kafka first, DB second:** Kafka accepts `OrderCreated`, then PostgreSQL rolls back on a constraint error. Inventory ships a book for an order that does not exist.

You cannot make two separate systems atomic without 2PC, and you already saw why 2PC hurts across microservices. The **transactional outbox** eliminates the dual write completely by writing both the order and the event to the **same database** in one local ACID transaction.

## How the transactional outbox works

> **Term:** **Transactional outbox** — a pattern where a service writes its business state change and an outgoing event record to an `outbox_events` table inside the same local database transaction, and a separate relay publishes committed outbox rows to the message broker.

```flow
orders-api: Orders Service | 1 local TX @blue
pg: PostgreSQL | orders + outbox_events @primary
cdc: Debezium CDC | tails WAL stream @green
kafka: Kafka | order-events topic @neutral
inv: Inventory Consumer | + processed_events @amber
orders-api -> pg: atomic commit
pg -> cdc: WAL
cdc -> kafka: publish
kafka -> inv: consume
```

Because PostgreSQL commits both inserts atomically, an event is published if and only if the order actually committed. If the Orders service crashes right after commit, the outbox row is already safely on disk waiting for the relay.

## Polling publisher vs Change Data Capture (CDC)

Once events land in `outbox_events`, a separate relay must forward them to Kafka. You have two main relay options:

| Mechanism | How it reads `outbox_events` | Latency | Database load | Operational complexity |
|---|---|---|---|---|
| **Polling publisher** | Background worker runs `SELECT ... FOR UPDATE SKIP LOCKED` every 100–500 ms and marks rows published | Hundreds of ms | Extra read & update queries on primary DB | Low — plain SQL worker |
| **Transaction log tailing (CDC)** | Tool like Debezium reads PostgreSQL's Write-Ahead Log (WAL) via logical replication | Tens of ms | Minimal — reads sequential WAL stream, no table scans | Medium — requires Kafka Connect & replication slot monitoring |

> **You might think:** The transactional outbox guarantees exactly-once message delivery to downstream services.
>
> **Actually:** The outbox guarantees **at-least-once** publication. If the relay publishes `event_901` to Kafka and crashes before recording its checkpoint offset, it will publish `event_901` again after restarting. Every consumer must still deduplicate by `event_id`.

## Try it

Build BookShelf's transactional outbox pipeline from the PostgreSQL schema through the Debezium CDC router and an idempotent Inventory consumer.

### Step 1: Write the order and outbox row in one transaction

Create an `outbox_events` table alongside `orders` and insert both inside a single `BEGIN ... COMMIT` block. Notice that `aggregate_id` (`order_id`) becomes the Kafka partition key so all events for the same order stay in order.

```sql
/* outbox-schema.sql */
CREATE TABLE outbox_events (
  id             UUID PRIMARY KEY,
  aggregate_type TEXT NOT NULL,
  aggregate_id   TEXT NOT NULL,
  event_type     TEXT NOT NULL,
  payload        JSONB NOT NULL,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

```sql
/* create-order.sql */
BEGIN;

INSERT INTO orders (id, customer_id, total_cents, status)
VALUES ('order_8842', 'user_42', 2999, 'PENDING');

INSERT INTO outbox_events (id, aggregate_type, aggregate_id, event_type, payload)
VALUES (
  '0192b1e4-6a21-7c3d-9f0a-123456789abc',
  'Order',
  'order_8842',
  'OrderCreated',
  '{"orderId":"order_8842","isbn":"978-0134190440","qty":1}'::jsonb
);

COMMIT;
```

### Step 2: Route outbox rows to Kafka with Debezium

Configure Debezium's PostgreSQL connector with its built-in `EventRouter` transform. Debezium reads the committed `INSERT` from the WAL, routes it to topic `outbox.event.Order` keyed by `aggregate_id`, and emits `payload` as the message value.

```json
{
  "name": "bookshelf-orders-outbox",
  "config": {
    "connector.class": "io.debezium.connector.postgresql.PostgresConnector",
    "plugin.name": "pgoutput",
    "database.hostname": "orders-db.internal",
    "database.dbname": "bookshelf_orders",
    "table.include.list": "public.outbox_events",
    "transforms": "outbox",
    "transforms.outbox.type": "io.debezium.transforms.outbox.EventRouter",
    "transforms.outbox.table.field.event.id": "id",
    "transforms.outbox.table.field.event.key": "aggregate_id",
    "transforms.outbox.table.field.event.type": "event_type",
    "transforms.outbox.table.field.event.payload": "payload",
    "transforms.outbox.route.by.field": "aggregate_type"
  }
}
```

### Step 3: Deduplicate on the consumer side

In the Inventory database, record each `event_id` in a `processed_events` table inside the same local transaction that reserves stock. If Debezium replays an event after a crash, the `ON CONFLICT DO NOTHING` insert detects the duplicate cleanly.

```sql
/* inventory-consumer.sql */
BEGIN;

INSERT INTO processed_events (event_id)
VALUES ('0192b1e4-6a21-7c3d-9f0a-123456789abc')
ON CONFLICT (event_id) DO NOTHING;

-- Proceed only if the INSERT affected 1 row (new event):
UPDATE inventory
SET stock_count = stock_count - 1
WHERE isbn = '978-0134190440' AND stock_count > 0;

COMMIT;
```

**Result:** BookShelf can crash at any point — before commit, after commit, mid-relay, or mid-consumer — and neither an order nor its inventory reservation will be lost or applied twice.

## Common mistakes

- **Calling Kafka inside an open database transaction:** If Kafka stalls for 5 seconds, your PostgreSQL connection and row locks stay open for 5 seconds, exhausting the connection pool. Never perform network I/O to a broker inside a DB transaction.
- **Letting `outbox_events` grow forever:** With Debezium CDC, you can even `DELETE` the outbox row inside the same transaction or run daily partition drops — the WAL still captures the `INSERT` — keeping the table tiny.
- **Forgetting replication slot alerts:** If Debezium stops for days, PostgreSQL retains WAL files for its logical replication slot until the primary disk fills up. Always monitor replication slot lag and disk free space.
- **Skipping consumer idempotency:** Relying on the outbox without `processed_events` leaves you vulnerable to duplicate charges or double deductions whenever the relay restarts.

## Recap

- Writing to a database and a message broker in separate calls creates the **dual-write problem**, causing silent data drift on crashes.
- The **transactional outbox** stores domain state and outgoing events in one local ACID transaction.
- Relay committed outbox rows with either a simple **polling worker** or low-latency **CDC (Debezium)** reading the database WAL.
- Pair the outbox's at-least-once relay with **idempotent consumers** (`processed_events`) for end-to-end reliability.

Next, you will look inside the coordination engines themselves to see how **consensus and Raft** elect leaders and replicate logs safely across unreliable networks.
