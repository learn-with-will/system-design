---
slug: virtual-nodes-and-rebalancing
title: "Virtual nodes and rebalancing"
topic: sharding
kind: concept
summary: "Smooth skewed hash rings with virtual nodes, weight mixed hardware sizes, and throttle live partition rebalancing safely."
goal: "Explain how virtual nodes fix ring skew and failure hotspots, and plan safe, throttled shard rebalancing."
requires: [consistent-hashing]
youtube: iNaImlgBKdM
youtubeLength: "3:29"
aliases: []
tags: [vnodes, consistent-hashing, rebalancing, cassandra, sharding]
related: [sharding-and-partitioning, consistent-hashing, multi-leader-and-leaderless]
---
## Why you need it

> **Key idea:** Plain consistent hashing limits key movement, while **virtual nodes** stop uneven
> ring slices and single-neighbor crash cascades.

Suppose BookShelf places just three physical cache servers (`A`, `B`, `C`) at one point each on a
hash ring. Because hash outputs are random, `A` and `B` might land right next to each other,
leaving `C` owning **65%** of the entire circle!

Worse yet, if Server `C` crashes, **100% of `C`'s traffic** dumps onto its single clockwise
neighbor (`A`). Server `A` immediately overloads and crashes too, triggering a cascading failure.

## How virtual nodes (vnodes) work

> **Virtual node (vnode):** one of many logical positions (typically `100` to `256` tokens)
> assigned to a single physical server around a consistent hash ring.

Instead of placing `Server A` once on the ring, you place `Server A#0`, `Server A#1`, ...,
`Server A#127` interleaved with `Server B`'s and `Server C`'s tokens.

```tree
Hash Ring Distribution (3 Physical Servers)
  Without virtual nodes (1 token each)
    Server A: 15% of keys @blue
    Server B: 20% of keys @blue
    Server C: 65% of keys (Hotspot!) @red
  With virtual nodes (128 tokens each)
    Server A: ~33.3% of keys @green
    Server B: ~33.3% of keys @green
    Server C: ~33.3% of keys @green
```

Virtual nodes unlock three huge operational benefits:

1. **Even data spread:** With 128+ random positions per server, the law of large numbers shrinks
   load skew to just a few percent.
2. **Mixed hardware sizing:** Give a beefy 32-core server `256` virtual nodes and an older 16-core
   server `128` virtual nodes. The bigger machine automatically handles twice the keys.
3. **Smooth failure recovery:** When Server `C` crashes, its 128 virtual arcs sit scattered around
   the ring, so its load spreads **evenly across all surviving servers** instead of crushing one
   neighbor.

## Safe live rebalancing

> **Key idea:** Moving terabytes of shard data across a live network can saturate disks and NICs
> unless you **throttle rebalancing** and avoid fully automatic split-storms.

Adding a new shard node to a persistent database (like Cassandra or a sharded PostgreSQL cluster)
requires streaming existing rows from old owners to the new node:

- **Parallel small chunks:** With vnodes, a new node pulls small token slices from *every* existing
  node in parallel instead of draining one hot server.
- **Bandwidth throttling:** Production clusters cap background streaming speed so rebalancing
  never steals network or disk I/O from live BookShelf checkouts.

Here is a real Apache Cassandra `cassandra.yaml` excerpt setting 128 virtual nodes per machine and
capping background rebalance streaming:

```yaml
# conf/cassandra.yaml
cluster_name: 'bookshelf-cluster'
num_tokens: 128
stream_throughput_outbound_megabits_per_sec: 200
inter_dc_stream_throughput_outbound_megabits_per_sec: 50
```

> **You might think:** More virtual nodes is always better, so setting `num_tokens: 4096` makes the
> cluster perfectly balanced.
>
> **Actually:** Too many virtual nodes bloat cluster metadata, slow down repair jobs, and raise
> the chance that any two machines share replicas (making correlated dual-node failures riskier).
> Production databases like Cassandra now recommend moderate counts (often `16` to `128` depending
> on cluster size and allocation algorithm).

## Common mistakes

- **Running unthrottled shard rebalancing during peak hours.** Uncapped disk and network streaming
  spikes checkout p99 latency. Always enforce streaming bandwidth caps.
- **Triggering automatic rebalancing after a 5-second network hiccup.** If a node merely rebooted
  briefly, immediately copying 500 GB of data off it makes the outage far worse. Use a human-in-the-loop
  or generous delay before moving persistent shard data.
- **Setting extreme `num_tokens` values (1,000+).** Keep vnode counts moderate to avoid metadata
  and repair overhead.

## Recap

- **Virtual nodes** map each physical server to many interleaved tokens on the hash ring.
- Vnodes smooth out skewed partitions, let you weight mixed server hardware, and spread failed-node
  load evenly across all survivors.
- Live database **rebalancing** must throttle network streaming and avoid knee-jerk reactions to
  brief node restarts.

**You have finished Chapter 9.** Next, Chapter 10 tackles the hardest theoretical questions of
distributed systems: consistency models, the real CAP theorem, and PACELC.
