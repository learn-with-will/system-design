---
lesson: workshop-reliable-checkout
number: "13.4"
title: "Workshop: reliable order checkout"
next: { number: "14.1", title: "Two-phase commit" }
url: https://learn-with-will.github.io/system-design/lesson/workshop-reliable-checkout
---

# Script: Workshop: reliable order checkout

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: What you'll build (key idea, intro)*

**Headline:** Keep the ==synchronous checkout== tiny and ACID

**Say:** BookShelf is launching a limited-edition hardcover with 10,000 copies, surging to 500 requests per second in the first 2 minutes amid flaky mobile networks, bots, and double-clicks. Keep the synchronous path tiny and ACID, guard it with idempotency and rate limits, and offload the rest to Kafka.

**Show:** `10,000 COPIES · 500 REQ/S SURGE` (`Flaky mobile · Bots · Double-clicks`, amber) -> `TINY ACID SYNC PATH` (`Rate limits + Idempotency`, teal) -> `DEDUPLICATED KAFKA EVENTS` (`Warehouse · Email · Analytics`, green check).

## Scene 2: Requirements & constraints
*Source: What you'll build (Requirements & constraints)*

**Headline:** Guarantee ==zero overselling== and zero double charges

**Say:** Four non-functional rules shape this design. Prevent overselling and double charges with C-P behavior. Show shoppers their new order immediately with Read-Your-Writes. Isolate email or analytics outages from checkout, and block bots at 10 attempts per minute across 6 gateways.

**Show:** 2×2 grid of 4 constraint cards: `NO OVERSELLING / DOUBLE CHARGE` (`CP checkout`), `READ-YOUR-WRITES` (`See new order right away`), `ISOLATED OUTAGES` (`Email/Analytics never fail checkout`), `10 ATTEMPTS / MIN BOT CAP` (`Atomic across 6 gateways`).

## Scene 3: Step 1 — Front door rate limiting
*Source: Steps (Step 1); Check your work (item 1); Solution 3 (Bot protection)*

**Headline:** Stop bots atomically across ==6 gateways==

**Say:** Protect the front door across all 6 Envoy gateways with a shared Redis Lua Sliding Window Counter at 10 requests per minute per user I-D. Atomic execution prevents race leaks, and failing closed blocks automated checkout floods.

**Show:** `6 ENVOY GATEWAYS` —`10 req/min per user_id`→ `SHARED REDIS LUA` (`Sliding Window Counter · Atomic`, teal) -> `FAIL-CLOSED ON /CHECKOUT` (`Stops bot floods`, green check).

## Scene 4: Step 2 — Safe client & server retries
*Source: Steps (Step 2); Check your work (item 2); Solution 3 (Mobile disconnects)*

**Headline:** Pair ==Full Jitter== with Idempotency Keys

**Say:** Clients attach a generated Idempotency-Key and retry 502, 503, 504, or timeouts using Full Jitter. The server stores the key alongside orders in PostgreSQL, replaying cached 201 receipts, returning 409 on double-clicks, and rejecting mismatched bodies.

**Show:** `APP: FULL JITTER + IDEMPOTENCY-KEY` (`Retries 502/503/504/timeouts`) -> `ORDER SERVICE + POSTGRESQL` (`201 Replay · 409 Double-click · Reject body mismatch`, green check).

## Scene 5: Step 3a — Semi-synchronous database durability
*Source: Steps (Step 3); Check your work (item 3); Solution 3 (Durability)*

**Headline:** Survive primary crashes with ==semi-sync== replication

**Say:** Use PostgreSQL semi-synchronous replication to one standby in a second availability zone. Paid orders survive a primary crash with zero data loss and only about 1 millisecond of synchronous latency, avoiding slow cross-ocean round trips.

**Show:** `POSTGRESQL PRIMARY` —`~1 ms semi-sync hop`→ `FIRST 1 STANDBY (2ND AZ)` (`Zero lost paid orders`, green check) + bottom chip `AVOIDS CROSS-OCEAN WRITE LATENCY`.

## Scene 6: Step 3b — Read-Your-Writes on reload
*Source: Steps (Step 3); Check your work (item 3); Solution 3 (Order page reload)*

**Headline:** Route immediate reloads using a ==commit LSN==

**Say:** When the shopper reloads the orders page right after checkout, return the commit L-S-N token. Routing that read to the leader or a caught-up replica guarantees Read-Your-Writes without pushing every read onto the primary.

**Show:** `CHECKOUT COMMIT` (`Returns minLsn token`, teal) -> `GET /ORDERS RELOAD` -> `LEADER OR CAUGHT-UP REPLICA` (`Read-Your-Writes guaranteed`, green check).

## Scene 7: Step 4a — Decouple via partitioned Kafka
*Source: Steps (Step 4); Check your work (item 4); Solution 3 (Post-checkout work)*

**Headline:** Offload downstream work to ==partitioned Kafka==

**Say:** Keep Warehouse, Email, and Analytics off the synchronous checkout path. Publish to a Kafka topic named orders-placed with 12 partitions keyed by order I-D so downstream outages never slow down or fail customer checkout.

**Show:** `ORDER SERVICE` —`orders.placed (12 partitions · key = order_id)`→ `KAFKA CLUSTER` (blue) -> `WAREHOUSE · EMAIL · ANALYTICS` (`Off sync path · Isolated`, green check).

## Scene 8: Step 4b — Effectively-once consumer deduplication
*Source: Steps (Step 4); Check your work (item 4); Solution 3 (Post-checkout work)*

**Headline:** Deduplicate Kafka redeliveries with ==processed events==

**Say:** Consumers commit offsets manually and record every event in a processed-events deduplication table. Even when Kafka redelivers a message after a crash, Warehouse guarantees it never ships two boxes for one order, achieving effectively-once fulfillment.

**Show:** `KAFKA REDELIVERY` -> `MANUAL COMMIT + PROCESSED_EVENTS` (`Deduplication check`, teal) -> `WAREHOUSE: 1 BOX PER ORDER` (`Effectively-once fulfillment`, green check).

## Scene 9: End-to-end architecture flow
*Source: Solution 1 (End-to-end checkout architecture); Recap*

**Headline:** Unite ==gateways, Postgres, and Kafka== cleanly

**Say:** Putting Chapters 8 through 13 together gives one clean pipeline. Mobile and web apps hit 6 Envoy gateways backed by Redis Lua, flow into Order Service and semi-sync PostgreSQL, and fan out asynchronously through Kafka.

**Show:** Full flow: `APP` (`Idempotency-Key + Full Jitter`) -> `6 GATEWAYS` (`Envoy + Redis Lua`) -> `ORDER SERVICE` (`ACID + minLsn`) branching to `POSTGRESQL PRIMARY` (`Semi-sync FIRST 1`) and `KAFKA` (`12 parts -> Consumers`).

## Scene 10: Synchronous PostgreSQL transaction
*Source: Solution 2 (Synchronous checkout transaction — checkout/place-order.sql)*

**Headline:** Claim key, check stock, and ==commit atomically==

**Say:** Inside one PostgreSQL transaction, first claim the idempotency key in-progress to block concurrent duplicates. Second, decrement stock only where stock count meets the order quantity. Third, insert the confirmed order and save the cached 201 response.

**Show:** Compact SQL card (`checkout/place-order.sql`): `BEGIN;`, `1. INSERT INTO idempotency_keys ... 'IN_PROGRESS'`, `2. UPDATE books SET stock_count = stock_count - $4 WHERE stock_count >= $4`, `3. INSERT INTO orders ... 'CONFIRMED'; UPDATE idempotency_keys ... 'COMPLETED', 201; COMMIT;`.

## Scene 11: The subtle gap ahead
*Source: Solution 2 (callout note at end)*

**Headline:** Spot the gap between ==Postgres and Kafka==

**Say:** Notice one subtle gap left in this flow: publishing to Kafka happens separately from PostgreSQL committing. Chapter 14 closes that gap by writing the order-placed event into an outbox table inside the exact same transaction.

**Show:** `POSTGRESQL COMMIT` (`Confirmed order`, blue) —`Separate step! Can fail independently`→ `KAFKA PUBLISH` (red warn) -> `CHAPTER 14: OUTBOX TABLE` (`Same transaction`, green check).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Track 2 complete: next, ==Chapter 14==

**Say:** You have finished Track 2: Distributed data and communication! Next, Track 3, starting with Chapter 14, solves multi-service transactions, the transactional outbox, Raft consensus, and distributed locks, beginning with Two-Phase Commit.

**Show:** Recap checklist ticks in:
- `TINY SYNC PATH: ENVOY + REDIS LUA + SEMI-SYNC POSTGRESQL`
- `FULL JITTER RETRIES + IDEMPOTENCY KEYS STOP DUPLICATES`
- `KAFKA + PROCESSED_EVENTS ISOLATES DOWNSTREAM WORK`

Then end card: `Next · 14.1 Two-phase commit` and `learn-with-will.github.io/system-design`.
