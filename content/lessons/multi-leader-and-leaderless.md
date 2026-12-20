---
slug: multi-leader-and-leaderless
title: "Multi-leader and leaderless replication"
topic: replication
kind: concept
summary: "Accept writes in multiple regions with multi-leader setups and conflict resolution, or use Dynamo-style leaderless quorums (W + R > N)."
goal: "Explain multi-leader conflict resolution and compute Dynamo-style leaderless quorums (W + R > N) with read repair."
requires: [replication-lag]
youtube: WerJS6v42y0
youtubeLength: "3:19"
aliases: [multi-leader-and-leaderless-replication]
tags: [replication, multi-leader, leaderless, dynamo, quorums, crdt]
related: [single-leader-replication, linearizability, cap-theorem]
---
## Why you need it

> **Key idea:** When one global leader sits too far from international writers — or becomes a write
> bottleneck — **multi-leader** and **leaderless** topologies accept writes on multiple nodes at the
> cost of handling conflicts.

BookShelf opens warehouses in North America, Europe, and Japan. If the single primary database sits
in Virginia, every write from a Tokyo staff member crosses the Pacific (~180 ms round trip), and a
Virginia outage stops all global writes.

## Multi-leader replication

> **Multi-leader replication:** a topology where more than one node (typically one per region)
> accepts writes locally and replicates them asynchronously to the other leaders.

Readers and staff in Tokyo write to the Tokyo leader in ~5 ms; Virginia writes locally in ~5 ms. If
Virginia goes offline, Tokyo and Frankfurt keep running.

The big catch is **write conflicts**. Suppose an editor in London changes book #42's title to
*"Clean Systems"* at the exact same moment an editor in New York changes it to *"Clean Design"*.
Both regional leaders accept their write locally. Seconds later, the updates cross the ocean and
collide!

Three common ways teams resolve write conflicts:

- **Avoid conflicts when possible:** Route all edits for a given user or book to a designated "home"
  region so two regions rarely edit the same row at once.
- **Last Write Wins (LWW):** Keep whichever update has the higher timestamp. Simple, but **silently
  drops data** whenever server clocks drift even a few milliseconds!
- **Merge automatically (CRDTs) or in application code:** **Conflict-Free Replicated Data Types**
  (such as sets that union additions, or counters that sum per-node deltas) merge concurrent updates
  without losing edits. Shopping carts in Amazon's Dynamo paper famously merged concurrent item
  additions instead of overwriting them.

## Leaderless replication and quorum math

> **Leaderless replication:** a Dynamo-style topology (used by Apache Cassandra and Riak) where
> there is no primary leader — clients send reads and writes directly to several replicas in
> parallel.

To read fresh data without a single leader, leaderless clusters use **quorum intersection** from
Amazon's 2007 Dynamo paper:

- `N` = total replicas storing a key (commonly `3`).
- `W` = replicas that must confirm a write before it succeeds.
- `R` = replicas queried on a read (the client picks the highest version number returned).

As long as **`W + R > N`**, the write set and read set are **guaranteed to overlap** on at least
one replica!

```flow
writer: Writer (W = 2) | writes v2 to N1 & N2 @primary
reader: Reader (R = 2) | reads from N2 & N3 @green
n1: Replica 1 | v2 @blue
n2: Replica 2 (Overlap) | v2 @green
n3: Replica 3 | stale v1 @amber
writer -> n1
writer -> n2
reader -> n2
reader -> n3
```

With `N = 3, W = 2, R = 2`: `2 + 2 = 4 > 3`. Even though Replica 3 still has stale `v1`, Replica 2
is in both sets and hands the reader `v2`.

| Quorum setting (`N = 3`) | `W + R > N`? | Trade-off |
|---|---|---|
| `W = 2, R = 2` | Yes (`4 > 3`) | Balanced; tolerates 1 dead node for both reads and writes |
| `W = 3, R = 1` | Yes (`4 > 3`) | Very fast reads, but **1 dead node blocks all writes** |
| `W = 1, R = 3` | Yes (`4 > 3`) | Very fast writes, but **1 dead node blocks all reads** |
| `W = 1, R = 1` | **No** (`2 ≤ 3`) | Fastest & highest uptime, but reads can return stale data |

Here is how you configure a 3-replica keyspace and quorum reads/writes in Apache Cassandra (CQL):

```sql
/* schema/cassandra-carts.sql */
CREATE KEYSPACE bookshelf
WITH replication = {
  'class': 'NetworkTopologyStrategy',
  'us_east': 3,
  'eu_central': 3
};

-- Require majority quorum (⌊3 / 2⌋ + 1 = 2 replicas)
CONSISTENCY QUORUM;
INSERT INTO shopping_carts (user_id, book_id, qty)
VALUES ('usr_482', 'bk_42', 1);
```

How does stale Replica 3 catch up? Two background mechanisms:
1. **Read repair:** When the client reads `v2` from Replica 2 and `v1` from Replica 3, it returns
   `v2` to the user and writes `v2` back to Replica 3.
2. **Anti-entropy:** A background process continuously compares replicas (often using Merkle trees)
   and copies missing keys that rarely get read.

> **You might think:** Setting `W + R > N` guarantees strict linearizability in every situation.
>
> **Actually:** Even with `W + R > N`, edge cases like **sloppy quorums** (writing temporarily to a
> non-home node during an outage), concurrent writes with clock skew, or a failed partial write can
> still return stale reads (DDIA Ch. 5). Quorums give strong overlap in healthy cases, not full
> linearizability by themselves.

## Common mistakes

- **Trusting Last Write Wins (LWW) for important user edits.** Clocks on different servers are never
  perfectly synced, so LWW silently discards valid writes.
- **Choosing multi-leader replication when single-leader works.** Multi-leader conflict resolution
  adds subtle bugs; only take on that cost when multi-region local writes are truly required.
- **Assuming `W = 3, R = 1` is "always available."** Requiring all 3 replicas for a write means a
  single reboot stalls every write.

## Recap

- **Multi-leader** setups give fast local writes across regions, but concurrent updates create
  **write conflicts** that need routing, CRDTs, or merge logic (avoid LWW where data loss hurts).
- **Leaderless** (Dynamo-style) stores send writes and reads directly to replicas and rely on
  quorums where **`W + R > N`** so reads overlap with the latest write.
- **Read repair** and background **anti-entropy** heal stale replicas over time.

**You have finished Chapter 8.** Next, Chapter 9 breaks single-machine storage and write ceilings
by splitting data across independent shards.
