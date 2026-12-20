---
lesson: sharding-and-partitioning
number: "9.1"
title: "Range and hash partitioning"
next: { number: "9.2", title: "Consistent hashing" }
url: https://learn-with-will.github.io/system-design/lesson/sharding-and-partitioning
---

# Script: Range and hash partitioning

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Ten replicas, still ==one== write server

**Say:** BookShelf stores tens of terabytes of orders and event logs. Even with ten read replicas, every write still hits one primary server, and every node holds 100 percent of the data on its disk.

**Show:** `APP` sending all writes (amber) to `1 PRIMARY` (`100% of data on disk`) flanked by `10 READ REPLICAS` (slate). Red chip `WRITE & STORAGE CEILING`.

## Scene 2: What sharding is
*Source: Why you need it (key idea, definition)*

**Headline:** ==Sharding== splits writes and storage

**Say:** Replication scales reads. Sharding, or horizontal partitioning, divides a large table into mutually exclusive subsets called shards, each on an independent server, to scale writes and total storage.

**Show:** Left chip `REPLICATION · SCALES READS`. Right `LARGE TABLE` splits into three green cards `SHARD 1`, `SHARD 2`, `SHARD 3` (`Exclusive subsets · independent servers`). Chip `SCALES WRITES + STORAGE`.

## Scene 3: Shard key and replica sets
*Source: Why you need it (shard key, flow diagram, replica set note)*

**Headline:** A ==shard key== routes each row

**Say:** A shard key, like user ID or order ID, tells the query router which shard owns each row. Each shard is typically its own replica set of 1 leader and 2 followers, so losing one machine won't lose a third of orders.

**Show:** Lesson flow: `BOOKSHELF APP` (`Queries by user_id`) -> `QUERY ROUTER` (`Evaluates shard key`) -> `SHARD 1 · REPLICA SET A`, `SHARD 2 · REPLICA SET B`, `SHARD 3 · REPLICA SET C` (`1 leader + 2 followers`).

## Scene 4: Range-based partitioning
*Source: Range-based partitioning (encyclopedia, SQL monthly partitions, strength)*

**Headline:** ==Range== partitioning keeps sorted keys together

**Say:** Range partitioning assigns contiguous key intervals to each shard, like encyclopedia volumes or monthly partitions. Fetching orders between November 1 and November 7 hits only the November partition in sorted order.

**Show:** Range cards: `A–G`, `H–P`, `Q–Z` above monthly partitions `2026-10` and `2026-11` (`Orders Nov 1–7`). Query arrow hits only `2026-11`, glowing green with chip `FAST RANGE SCANS`.

## Scene 5: Write hot spots and compound keys
*Source: Range-based partitioning (vulnerability, compound key fix)*

**Headline:** Sequential keys create ==write hot spots==

**Say:** The trap is sequential keys like timestamps or auto-incrementing IDs: 100 percent of today's writes hammer the newest shard while older shards sit idle. Prefixing with a hashed user ID or warehouse ID spreads writes while keeping timelines sorted.

**Show:** `TODAY'S WRITES · 100%` hammering `SHARD 3 (LATEST)` (red alert), while `SHARD 1` and `SHARD 2` sit idle (dim). Below, fix card: `COMPOUND KEY: (HASH(user_id), created_at)` -> even green arrows to all shards.

## Scene 6: Hash-based partitioning
*Source: Hash-based partitioning (definition, sequential IDs)*

**Headline:** ==Hash== partitioning spreads writes evenly

**Say:** Hash partitioning passes the shard key through a fast, uniform hash function like Murmur Hash 3 or S-H-A 256. Sequential IDs 1001, 1002, and 1003 land on completely different shards, spreading write load evenly.

**Show:** Sequential keys `1001`, `1002`, `1003` entering `HASH (MURMURHASH3 / SHA-256)` and scattering evenly to `SHARD 1`, `SHARD 2`, `SHARD 3` (all green). Chip `UNIFORM WRITE SPREAD`.

## Scene 7: Scatter-gather queries
*Source: Hash-based partitioning (trade-off)*

**Headline:** Range queries trigger ==scatter-gather==

**Say:** The trade-off is losing sorted range scans across shards. A range query for user IDs between 1000 and 1050 cannot target one shard. The router broadcasts to every shard in parallel and waits for the slowest to answer.

**Show:** `QUERY ROUTER` (`user_id BETWEEN 1000 AND 1050`) fanning out amber arrows to `SHARD 1`, `SHARD 2`, and `SHARD 3 (SLOWEST)`. Chip `SCATTER-GATHER · TAIL LATENCY`.

## Scene 8: Range versus hash
*Source: Hash-based partitioning (comparison table)*

**Headline:** ==Range== vs hash at a glance

**Say:** Range partitioning fits time-series archives and prefix scans, but sequential keys cause severe hot spots. Hash partitioning fits user profiles and orders with uniform writes. Cross-shard joins and transactions stay expensive in both.

**Show:** Comparison grid: `RANGE` (`Fast scans · Hotspot on sequential keys · Time-series`) vs `HASH` (`Uniform writes · Scatter-gather scans · User profiles & orders`). Bottom red chip `CROSS-SHARD JOINS & TRANSACTIONS EXPENSIVE`.

## Scene 9: Blending both in Cassandra
*Source: Hash-based partitioning (Cassandra compound primary key)*

**Headline:** Compound keys ==blend== both strategies

**Say:** Apache Cassandra blends both using compound primary keys. Hashing the user ID picks the shard, while the creation date sorts rows locally on that shard, giving uniform writes and fast per-user date scans.

**Show:** `PRIMARY KEY (user_id, created_at)` card splitting into `HASH(user_id)` (`Picks shard · uniform writes`) and `SORT BY created_at` (`Sorted locally · fast per-user scans`). Chip `APACHE CASSANDRA`.

## Scene 10: The naive modulo trap
*Source: The cost of sharding — and the naive modulo trap*

**Headline:** Naive ==modulo== remaps eighty percent

**Say:** Cross-shard transactions need complex distributed coordination, covered in Chapter 14. Worse, naive modulo routing means growing from 4 shards to 5 changes the remainder for roughly 80 percent of all keys, forcing a massive live data migration.

**Show:** `hash(key) mod N` card: `4 SHARDS → 5 SHARDS` with big amber counter `~80% KEYS REMAPPED` and red chip `MASSIVE LIVE MIGRATION`.

## Scene 11: When to shard
*Source: You might think / Actually*

**Headline:** Don't shard PostgreSQL ==too early==

**Say:** You might think you should shard PostgreSQL early to avoid migrating later. Actually, vertical scaling, read replicas, indexing, and Redis caching carry most apps for years. Exhaust simpler scaling before locking in a shard key.

**Show:** Struck-through myth card `YOU MIGHT THINK: "Shard PostgreSQL early"`. Below, four green cards: `VERTICAL SCALING`, `READ REPLICAS`, `INDEXING`, `REDIS CACHING`. Chip `EXHAUST SIMPLER SCALING FIRST`.

## Scene 12: Common mistakes
*Source: Common mistakes*

**Headline:** Three sharding ==mistakes== to avoid

**Say:** Avoid three mistakes. Never partition a high-write table solely by timestamp or serial ID. Never query a hot path without the shard key, causing scatter-gather tail latency. And avoid naive modulo hashing for dynamic clusters.

**Show:** Three rows with red x-badges: `ONLY created_at / SERIAL ID` -> `Hot spot on latest shard`; `QUERY WITHOUT SHARD KEY` -> `Scatter-gather fan-out`; `hash(key) mod N` -> `Remaps ~80% on resize`.

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Next: ==consistent hashing== solves resizing

**Say:** You now know how range and hash sharding work. Next, lesson 9.2 solves the dynamic resizing problem with consistent hashing.

**Show:** Recap checklist ticks in:
- `SHARDING: SCALES WRITES + STORAGE`
- `RANGE: FAST SCANS · HASH: EVEN WRITES`
- `NAIVE MODULO REMAPS MOST KEYS`

Then end card: `Next · 9.2 Consistent hashing` and `learn-with-will.github.io/system-design`.
