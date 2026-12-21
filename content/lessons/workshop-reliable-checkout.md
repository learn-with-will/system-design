---
slug: workshop-reliable-checkout
title: "Workshop: reliable order checkout"
topic: reliable-communication
kind: build
summary: "Combine replication, rate limiting, idempotency keys, retries with jitter, and partitioned Kafka events to design BookShelf's checkout."
goal: "Design a fault-tolerant, duplicate-safe BookShelf checkout pipeline uniting Track 2 replication, rate limiting, retries, and Kafka streams."
requires: [idempotency-keys]
youtube: 7_z8_Qm7vv8
youtubeLength: "3:27"
aliases: []
tags: [workshop, checkout, idempotency, kafka, replication, rate-limiting]
related: [sync-vs-async-replication, delivery-semantics, distributed-rate-limiting, idempotency-keys]
---
## What you'll build

> **Key idea:** A reliable checkout keeps the **synchronous path tiny and ACID**, protects it with
> **idempotency keys and rate limits**, and offloads everything else to **deduplicated Kafka
> events**.

BookShelf is launching a limited-edition hardcover with `10,000` copies. During the first two
minutes of the sale, checkout surges to `500` requests/second — full of flaky mobile connections,
bot scripts, and double-clicks.

Your task is to design the **Reliable Order Checkout** pipeline uniting Chapters 8–13:

```text
Requirements & constraints:
- Functional: Place paid order, decrement stock accurately, view your new order immediately,
  and send receipt email + warehouse shipment notice.
- Non-functional:
  * Zero overselling and zero double charges on retries (CP behavior for checkout)
  * Shoppers must see their own new order right away (Read-Your-Writes)
  * Email or Analytics outages must NEVER slow down or fail checkout
  * Block checkout bots at 10 attempts/minute per user without race leaks across 6 gateways
```

## Steps

**Step 1. Protect the front door (Gateway + Rate Limiting).** Choose how the 6 API gateways
enforce the 10 req/min checkout limit per `user_id` without check-then-act leaks, and pick
fail-open vs fail-closed behavior.

**Step 2. Make checkout retries safe (Timeouts + Backoff + Idempotency).** Specify client retry
behavior (`Idempotency-Key`, Full Jitter, retryable status codes) and server handling of `IN_PROGRESS`
double-clicks and mismatched bodies.

**Step 3. Design database durability and read consistency.** Pick the PostgreSQL replication mode
(sync, async, or semi-sync) so a primary crash does not lose paid orders, and ensure shoppers see
their brand-new order on the `/orders` page immediately after checkout.

**Step 4. Decouple Warehouse, Email, and Analytics.** Choose a Kafka topic design (partition count,
partition key, manual offset commit) and show how Warehouse guarantees it never ships two boxes for
one order even when Kafka redelivers an event.

## Check your work

1. Did you put the `10 req/min` checkout limit in **shared Redis using an atomic Lua script** (not
   local gateway memory), keyed by `user_id`?
2. Did you require a client-generated **`Idempotency-Key`** persisted inside the same PostgreSQL
   database alongside `orders`, returning cached `201` on replay and `409` on concurrent double-clicks?
3. Did you choose **semi-synchronous replication** (`FIRST 1` standby in a nearby AZ) so paid orders
   survive a primary crash without cross-ocean write latency, plus **Read-Your-Writes** (leader read
   or `minLsn` token) for the shopper's immediate `/orders` reload?
4. Did you keep Email, Warehouse, and Analytics **off** the synchronous checkout path via Kafka
   `orders.placed` keyed by `order_id`, with **`processed_events`** deduplication in each consumer?

## Solution

### 1. End-to-end checkout architecture

```flow
app: Mobile / Web App | Idempotency-Key + Full Jitter @neutral
gw: 6 API Gateways | Envoy + Redis Lua (10/min) @primary
order: Order Service | ACID checkout + minLsn @green
pg: PostgreSQL Primary | semi-sync FIRST 1 standby @blue
kafka: Kafka orders.placed | 12 partitions, key=order_id @blue
cons: Warehouse / Email / Analytics | processed_events dedup @green
app -> gw
gw -> order
order -> pg
order -> kafka
kafka -> cons
```

### 2. Synchronous checkout transaction (PostgreSQL)

```sql
/* checkout/place-order.sql */
BEGIN;

-- 1. Claim idempotency key (rejects concurrent or mismatched duplicates)
INSERT INTO idempotency_keys (user_id, key, request_hash, status)
VALUES ($1, $2, $3, 'IN_PROGRESS');

-- 2. Reserve stock safely (CHECK stock_count >= 0 prevents overselling)
UPDATE books SET stock_count = stock_count - $4
WHERE id = $5 AND stock_count >= $4;

-- 3. Save order and mark idempotency key COMPLETED with cached 201 payload
INSERT INTO orders (id, user_id, book_id, qty, total_cents, status)
VALUES ($6, $1, $5, $4, $7, 'CONFIRMED');

UPDATE idempotency_keys
SET status = 'COMPLETED', response_status = 201, response_body = $8
WHERE user_id = $1 AND key = $2;

COMMIT;
```

*(In Chapter 14, you will also write the `OrderPlaced` event into an `outbox` table inside this
exact same transaction so publishing to Kafka cannot fail independently of PostgreSQL!)*

### 3. Key Track 2 decisions summary

| Concern | Chosen pattern | Why |
|---|---|---|
| Bot protection | Redis Lua Sliding Window Counter (`10/min` per `user_id`, fail-closed on `/checkout`) | Atomic across all 6 gateways; stops automated checkout floods |
| Mobile disconnects | `Idempotency-Key` + Full Jitter retries on `502`/`503`/`504`/timeouts | Replays original `201 Created`; zero double charges or retry storms |
| Durability | Semi-sync PostgreSQL (`FIRST 1` standby in a second AZ) | Survives primary crash with zero lost paid orders and ~1 ms sync hop |
| Order page reload | Return commit LSN (`minLsn`); route reader to leader or caught-up replica | Guarantees Read-Your-Writes without pushing all reads onto primary |
| Post-checkout work | Kafka `orders.placed` (12 partitions, key `order_id`, manual commit + `processed_events`) | Email/Analytics outages never impact checkout; consumers are effectively-once |

## Recap

- Keeping the synchronous checkout path narrow (Gateway → Order Service → semi-sync PostgreSQL)
  keeps latency low and failure domains tiny.
- Combining **Redis Lua rate limiting**, **Full Jitter retries**, and **Idempotency Keys** makes
  checkout safe under bots, double-clicks, and flaky mobile networks.
- Offloading Warehouse, Email, and Analytics to **Kafka with consumer deduplication** achieves
  effectively-once fulfillment while isolating checkout from downstream outages.

**You have finished Track 2: Distributed data and communication!** Next, Track 3 (starting with
Chapter 14) solves the final subtle gap you just spotted above — atomic multi-service transactions,
the transactional outbox, Raft consensus, and distributed locks.
