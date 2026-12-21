---
slug: partitioned-logs
title: "Partitioned logs and consumer groups"
topic: messaging
kind: task
summary: "Scale event streaming across brokers with topic partitions and parallelize processing safely using consumer groups."
goal: "Choose a partition key and partition count, map partitions to consumer groups, and configure manual offset commits."
requires: [publish-subscribe]
youtube: 51Jx4CQWEKs
youtubeLength: "3:13"
aliases: [partitioned-logs-and-consumer-groups]
tags: [kafka, partitions, consumer-groups, streaming, scaling]
related: [queues-and-event-logs, publish-subscribe, delivery-semantics]
---
## Why you need it

> **Key idea:** **Partitions** split one topic across multiple disks and brokers for write scale,
> while **consumer groups** assign each partition to one worker for parallel, in-order reads.

During BookShelf's holiday sale, `orders.placed` spikes to `50,000` events per second. One single
append-only file on one broker disk cannot keep up — and one single consumer worker would fall
hours behind.

## Topic partitions and ordering

> **Topic partition:** one independent, ordered append-only log slice belonging to a topic, hosted
> on a broker (and replicated across follower brokers for durability).

When Order Service publishes an event with a **partition key** (such as `user_id` or `order_id`),
Kafka hashes the key (`hash(key) mod num_partitions`) so every event for that key lands in the
**exact same partition**:

- **Strict order inside one partition:** All lifecycle events for `ord_9941` (`OrderPlaced` →
  `OrderPaid` → `OrderShipped`) arrive in guaranteed chronological order.
- **No global order across partitions:** Events for `ord_9941` (Partition 1) and `ord_9942`
  (Partition 3) process in parallel without waiting on each other.

## Consumer groups and parallelism

> **Consumer group:** a named set of worker instances cooperating to read all partitions of a
> topic, where each partition is owned by **at most one worker** in the group at a time.

```flow
p0: Partition 0 | order hashes @blue
p1: Partition 1 | order hashes @blue
p2: Partition 2 | order hashes @blue
p3: Partition 3 | order hashes @blue
w1: Worker 1 | reads P0 @green
w2: Worker 2 | reads P1 @green
w3: Worker 3 | reads P2 @green
w4: Worker 4 | reads P3 @green
p0 -> w1
p1 -> w2
p2 -> w3
p3 -> w4
```

Remember the **golden rule of consumer-group parallelism**:
- **Max active workers per group = number of partitions.** With 4 partitions and 4 workers, each
  worker owns 1 partition. If you spin up 6 workers in that same group, **2 workers sit completely
  idle** as hot standbys!
- **Multiple independent groups:** Both `warehouse-group` and `analytics-group` can read all 4
  partitions independently, each keeping its own offsets — combining Pub/Sub fan-out *and* parallel
  worker scaling in one abstraction.
- **Rebalancing:** If Worker 2 crashes, Kafka detects the missing heartbeat and triggers a **group
  rebalance**, assigning Partition 1 to a healthy survivor automatically.

> **You might think:** Adding more consumer pods always speeds up a lagging Kafka consumer group.
>
> **Actually:** Once worker count equals the topic's partition count, extra pods sit idle doing
> nothing. To scale beyond that ceiling, you must either increase the topic's partition count (which
> changes key-to-partition mapping for new events!) or make each worker faster.

## Try it

Size and configure BookShelf's `orders.placed` topic and Warehouse consumer group.

**Step 1. Create the topic with enough partitions for peak parallelism and replication factor 3.**

```bash
kafka-topics.sh --bootstrap-server kafka-1:9092 --create \
  --topic orders.placed \
  --partitions 12 \
  --replication-factor 3
```

With `12` partitions, you can scale Warehouse cleanly across `1`, `2`, `3`, `4`, `6`, or `12`
workers evenly. Key every event by `order_id` so each order's state transitions stay strictly
ordered.

**Step 2. Configure the consumer for manual offset commits after processing.**

```text
# conf/warehouse-consumer.properties
bootstrap.servers=kafka-1:9092,kafka-2:9092,kafka-3:9092
group.id=warehouse-fulfillment
enable.auto.commit=false           # ①
auto.offset.reset=earliest
max.poll.records=100               # ②
max.poll.interval.ms=300000
```

① Disable auto-commit so the consumer only commits an offset *after* saving the shipment row to its
database — preventing silent message loss if the worker crashes mid-batch.
② Keep `max.poll.records` small enough that every batch finishes comfortably within
`max.poll.interval.ms`, avoiding false rebalance storms.

**Result:** BookShelf scales order processing up to 12 parallel workers, preserves exact per-order
event order, survives dead workers via automatic rebalancing, and never commits an offset before
durable processing finishes.

## Common mistakes

- **Picking a low-cardinality partition key (like `country` or `currency`).** Almost all orders
  share `"USD"`, piling traffic onto one hot partition while 11 partitions sit idle. Pick high-cardinality
  keys like `order_id` or `user_id`.
- **Leaving `enable.auto.commit=true` on important consumers.** Auto-commit can advance the offset
  before your database write finishes, losing events silently on a crash.
- **Doing slow blocking work inside the Kafka poll loop.** Exceeding `max.poll.interval.ms` kicks
  the worker out of the group and triggers repeated rebalance pauses across all healthy workers.

## Recap

- **Partitions** scale topic throughput horizontally and guarantee strict event order per partition
  key.
- **Consumer groups** assign each partition to at most one worker, capping a group's parallelism at
  the topic's partition count.
- Always pick high-cardinality partition keys (`order_id`, `user_id`) and commit offsets manually
  *after* durable processing.

**Notice what happens if a worker saves an order to PostgreSQL and crashes right before committing
its Kafka offset: the next worker will receive that same event again!** Next, lesson 11.4 explains
delivery semantics and how deduplication makes duplicates harmless.
