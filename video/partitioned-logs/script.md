---
lesson: partitioned-logs
number: "11.3"
title: "Partitioned logs and consumer groups"
next: { number: "11.4", title: "Delivery semantics and deduplication" }
url: https://learn-with-will.github.io/system-design/lesson/partitioned-logs
---

# Script: Partitioned logs and consumer groups

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it (holiday spike)*

**Headline:** Holiday spikes overwhelm ==one== partition file

**Say:** During BookShelf's holiday sale, orders placed hits fifty thousand events per second. One append-only file on one broker disk cannot keep up, and one consumer worker falls hours behind.

**Show:** `50,000 EVENTS/SEC` counter slamming into `SINGLE LOG ON 1 DISK` (red alert) -> `1 WORKER` (falling behind, x-badge).

## Scene 2: Topic partitions
*Source: Topic partitions and ordering (definition)*

**Headline:** ==Partitions== split one topic across brokers

**Say:** Topic partitions solve write scale. A topic splits into independent, ordered append-only log slices across broker disks, replicated across follower brokers for durability.

**Show:** `TOPIC: orders.placed` splitting into `PARTITION 0 (Broker 1)`, `PARTITION 1 (Broker 2)`, `PARTITION 2 (Broker 3)`, `PARTITION 3 (Broker 1)` with follower replication arrows.

## Scene 3: Partition keys and ordering
*Source: Topic partitions and ordering (hashing and per-key order)*

**Headline:** Partition keys lock ==per-order== sequence

**Say:** Order Service attaches a partition key like user ID or order ID, hashing it modulo the partition count. Events for one order—order placed, order paid, order shipped—stay strictly ordered in one partition, while another order runs in parallel.

**Show:** `hash(order_id) mod N`: `ord_9941` (`OrderPlaced -> OrderPaid -> OrderShipped`) routed strictly in sequence to `PARTITION 1`; `ord_9942` routed in parallel to `PARTITION 3`. Chip `STRICT ORDER PER PARTITION · NO GLOBAL ORDER`.

## Scene 4: Consumer groups
*Source: Consumer groups and parallelism (4-partition diagram)*

**Headline:** ==Consumer groups== assign one worker per slice

**Say:** Inside a consumer group, workers cooperate to read all partitions of a topic. Each partition belongs to at most one worker at a time, giving four workers parallel, in-order reads.

**Show:** `PARTITION 0 -> WORKER 1`, `PARTITION 1 -> WORKER 2`, `PARTITION 2 -> WORKER 3`, `PARTITION 3 -> WORKER 4` inside `WAREHOUSE CONSUMER GROUP`.

## Scene 5: Golden rule of parallelism
*Source: Consumer groups and parallelism (bullet 1)*

**Headline:** Active workers cap at ==partition== count

**Say:** Remember the golden rule of consumer-group parallelism: maximum active workers equal the number of partitions. With four partitions and six workers in one group, two workers sit completely idle as hot standbys.

**Show:** `4 PARTITIONS` (`P0..P3`) mapped to `WORKER 1..4` (green active), while two extra standby workers sit grayed out with amber chip `2 IDLE HOT STANDBYS`.

## Scene 6: Multiple independent groups
*Source: Consumer groups and parallelism (bullet 2)*

**Headline:** Multiple groups combine ==fan-out== and scale

**Say:** Multiple groups read the same topic at once. Both the warehouse group and analytics group read all four partitions with separate offsets, combining pub-sub fan-out and parallel scaling.

**Show:** `4 PARTITIONS` fanning out to both `WAREHOUSE GROUP` (4 green workers, own offsets) and `ANALYTICS GROUP` (4 blue workers, own offsets).

## Scene 7: Automatic rebalancing
*Source: Consumer groups and parallelism (bullet 3)*

**Headline:** Dead workers trigger automatic ==rebalancing==

**Say:** Consumer groups self-heal too. If Worker two crashes, Kafka detects the missing heartbeat and triggers a group rebalance, reassigning Partition one to a healthy survivor automatically.

**Show:** `WORKER 2` crashes (red x-badge, missed heartbeat). `PARTITION 1` arrow swings to `WORKER 3 (SURVIVOR)` with chip `AUTOMATIC GROUP REBALANCE`.

## Scene 8: Myth vs fact
*Source: You might think / Actually*

**Headline:** Extra pods past ==partitions== sit idle

**Say:** You might think adding more consumer pods always speeds up a lagging group. Actually, once workers match partition count, extra pods do nothing. Scale further by adding partitions, which shifts key mapping for new events, or making each worker faster.

**Show:** Struck-through myth `YOU MIGHT THINK: "More pods always speeds up lag"`. Two real options: `1. INCREASE PARTITIONS (shifts new key mapping)` and `2. MAKE EACH WORKER FASTER`.

## Scene 9: Sizing BookShelf's topic
*Source: Try it (Step 1)*

**Headline:** Pick a partition count with ==clean== divisors

**Say:** Let us size BookShelf's orders placed topic. Create it with twelve partitions and replication factor three. Twelve lets Warehouse scale evenly across one, two, three, four, six, or twelve workers, keyed by order ID.

**Show:** `kafka-topics.sh --create`: `--topic orders.placed`, `--partitions 12`, `--replication-factor 3`, key `order_id`. Chip `DIVISORS: 1, 2, 3, 4, 6, 12 WORKERS`.

## Scene 10: Manual offset commits
*Source: Try it (Step 2)*

**Headline:** Commit offsets ==after== saving to Postgres

**Say:** Next, disable auto-commit so a worker commits an offset only after saving the shipment row to its database. Keep max poll records small—like one hundred—so every batch finishes well inside the three hundred thousand millisecond poll interval.

**Show:** `warehouse-consumer.properties`: `enable.auto.commit=false` (commit after DB save), `max.poll.records=100`, `max.poll.interval.ms=300000`. Chip `NO SILENT LOSS · NO FALSE REBALANCES`.

## Scene 11: Mistake 1 — Hot partition keys
*Source: Common mistakes (bullet 1)*

**Headline:** Low-cardinality keys create ==hot== partitions

**Say:** Never pick a low-cardinality partition key like country or currency. Almost every order shares U-S-D, piling traffic onto one hot partition while eleven partitions sit idle. Always choose high-cardinality keys like order ID or user ID.

**Show:** Bad key `currency="USD"` -> all arrows slam `PARTITION 0` (red hotspot) while `P1..P11` sit empty. Good key `order_id / user_id` -> even green spread.

## Scene 12: Mistakes 2 and 3 — Auto-commit and slow polls
*Source: Common mistakes (bullets 2 and 3)*

**Headline:** Avoid ==auto-commit== and blocking poll loops

**Say:** Also avoid auto-commit on critical consumers, since offsets advance before database writes finish. And keep slow blocking work out of the poll loop, or missed intervals trigger rebalance storms.

**Show:** Two red-badged mistake cards: `AUTO-COMMIT = TRUE` (`Loses events on mid-batch crash`) and `SLOW BLOCKING POLL LOOP` (`Exceeds interval -> rebalance storm`).

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Crash before ==commit== triggers redelivery

**Say:** Notice what happens if a worker saves an order to PostgreSQL and crashes right before committing its Kafka offset: the next worker receives that same event again. Next, lesson eleven point four explains delivery semantics and how deduplication makes duplicates harmless.

**Show:** Recap checklist ticks in:
- `PARTITIONS SCALE WRITES · STRICT PER-KEY ORDER`
- `MAX GROUP WORKERS = PARTITION COUNT`
- `HIGH-CARDINALITY KEYS · MANUAL OFFSET COMMITS`

Then end card: `Next · 11.4 Delivery semantics and deduplication` and `learn-with-will.github.io/system-design`.
