---
slug: sharding-and-partitioning
title: "Range and hash partitioning"
topic: sharding
kind: concept
summary: "Split huge tables across independent database shards, and weigh range partitioning's fast scans against hash partitioning's even write spread."
goal: "Explain when sharding is needed, contrast range and hash partitioning, and design shard keys that avoid hot spots and scatter-gather queries."
requires: [multi-leader-and-leaderless]
youtube: K1KWqVfBFWs
youtubeLength: "3:23"
aliases: [sharding-fundamentals, range-based-partitioning, hash-based-partitioning]
tags: [sharding, partitioning, databases, hot-spots, scalability]
related: [consistent-hashing, virtual-nodes-and-rebalancing, scaling-strategies]
---
## Why you need it

> **Key idea:** Replication scales **reads**; **sharding** splits a database horizontally across
> independent servers so you can scale **writes and total storage**.

BookShelf has expanded into a global marketplace storing tens of terabytes of orders and event
logs. Even with ten read replicas, every single write still hits one primary server and every node
must hold 100% of the data on its disk.

> **Sharding (horizontal partitioning):** dividing a large table into mutually exclusive subsets
> called **shards**, each hosted on its own independent database server (or replica set).

> **Shard key (partition key):** the column (such as `user_id` or `order_id`) that determines which
> shard owns a given row.

```flow
app: BookShelf App | queries by user_id @primary
router: Query Router | evaluates shard key @blue
s1: Shard 1 | Replica Set A @green
s2: Shard 2 | Replica Set B @green
s3: Shard 3 | Replica Set C @green
app -> router
router -> s1
router -> s2
router -> s3
```

Notice that sharding and replication work **together**: each shard is typically its own replicated
cluster (1 leader + 2 followers) so losing one machine does not lose a third of BookShelf's orders.

## Range-based partitioning

> **Key idea:** **Range partitioning** keeps sorted keys together for fast range scans, but
> sequential keys like timestamps create brutal **write hot spots**.

Range partitioning assigns contiguous key intervals to each shard, like encyclopedia volumes
(`A–G`, `H–P`, `Q–Z`, or one partition per month):

```sql
/* schema/orders-range-partition.sql */
CREATE TABLE order_events (
  id BIGSERIAL,
  created_at DATE NOT NULL,
  user_id UUID NOT NULL,
  event_type TEXT NOT NULL
) PARTITION BY RANGE (created_at);

CREATE TABLE order_events_2026_10 PARTITION OF order_events
  FOR VALUES FROM ('2026-10-01') TO ('2026-11-01');

CREATE TABLE order_events_2026_11 PARTITION OF order_events
  FOR VALUES FROM ('2026-11-01') TO ('2026-12-01');
```

- **Strength:** Fetching `"all orders between Nov 1 and Nov 7"` hits only the November partition
  and reads rows in sorted order.
- **Vulnerability (write hot spots):** If you shard by timestamp or auto-incrementing ID, **100% of
  today's new writes** hammer the single newest shard while every older shard sits idle!

A clever fix is a **compound key**: prefix the timestamp with a hashed `user_id` or `warehouse_id`
so writes spread evenly across shards while each user's timeline stays sorted on one shard.

## Hash-based partitioning

> **Key idea:** **Hash partitioning** scrambles keys uniformly across all shards to stop hot spots,
> at the cost of losing sorted range scans across shards.

Hash partitioning passes the shard key through a fast, uniform hash function (such as MurmurHash3
or SHA-256) and assigns hash ranges to shards:

- Sequential IDs `1001`, `1002`, `1003` hash to completely different shards.
- Write load spreads evenly across every machine in the cluster.
- **Trade-off:** A range query like `WHERE user_id BETWEEN 1000 AND 1050` can no longer target one
  shard. The router must run a **scatter-gather** query — broadcasting to every shard in parallel
  and waiting for the slowest shard to answer!

| Dimension | Range partitioning | Hash partitioning |
|---|---|---|
| Range scans (`BETWEEN a AND b`) | Fast — hits 1 or 2 shards | Slow — scatter-gather across all shards |
| Sequential keys (timestamps, IDs) | **Severe hot spot** on latest shard | Uniform spread across all shards |
| Cross-shard joins & transactions | Expensive | Expensive |
| Best fit | Time-series archives, prefix scans | User profiles, orders keyed by `user_id` |

Databases like Apache Cassandra blend both with **compound primary keys**: `PRIMARY KEY (user_id,
created_at)` hashes `user_id` to pick the shard and sorts `created_at` locally on that shard,
giving uniform writes *and* fast per-user date scans.

## The cost of sharding — and the naive modulo trap

Sharding is a heavy step because **cross-shard joins** are slow and **cross-shard transactions**
need complex distributed coordination (Chapter 14). Even worse, if you assign shards with naive
modulo math (`hash(key) mod N`), growing from `4` shards to `5` changes the remainder for roughly
**80%** of all keys — forcing a massive live data migration!

> **You might think:** You should shard PostgreSQL early so you never have to migrate later.
>
> **Actually:** Vertical scaling, read replicas, indexing, and Redis caching carry most apps for
> years. Picking the wrong shard key early locks you into painful re-sharding later, so exhaust
> simpler scaling first.

## Common mistakes

- **Partitioning a high-write table solely by `created_at` or `SERIAL` ID.** All live writes land
  on one hot shard.
- **Querying without the shard key on a hot path.** Every unkeyed lookup triggers a scatter-gather
  fan-out across every shard, amplifying tail latency.
- **Using `hash(key) mod N` for dynamic clusters.** Adding or removing a single node remaps almost
  the entire dataset.

## Recap

- **Sharding** splits data horizontally across independent replica sets to scale writes and
  storage.
- **Range partitioning** excels at range scans but creates write hot spots on sequential keys.
- **Hash partitioning** distributes writes uniformly across shards but requires scatter-gather for
  global range scans.
- Naive `hash(key) mod N` remaps most keys when cluster size changes — which consistent hashing
  solves next.

**You now know how range and hash sharding work.** Next, lesson 9.2 solves the dynamic resizing
problem with consistent hashing.
