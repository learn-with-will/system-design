---
slug: sync-vs-async-replication
title: "Synchronous and asynchronous replication"
topic: replication
kind: concept
summary: "Weigh zero-data-loss durability against write latency across synchronous, asynchronous, and semi-synchronous replication."
goal: "Compare synchronous, asynchronous, and semi-synchronous replication and pick the right durability mode for each workload."
requires: [single-leader-replication]
youtube: yLzBu41nGe8
youtubeLength: "3:14"
aliases: []
tags: [replication, synchronous, asynchronous, semi-synchronous, durability]
related: [single-leader-replication, replication-lag, cap-theorem, pacelc-theorem]
---
## Why you need it

> **Key idea:** Choosing when the leader confirms a write trades **speed and uptime** directly
> against **how many seconds of orders you could lose** if the leader crashes.

A shopper clicks **Pay** on BookShelf. The leader writes the order to its own disk in 2 ms. Should
it immediately send `201 Created` to the shopper, or wait until a follower confirms it saved a copy
too?

## Three replication modes

### 1. Synchronous replication
The leader sends the WAL changes to the follower and **waits** for confirmation before telling the
client "Committed."
- **Gain:** Zero committed data loss if the leader dies suddenly — the follower is guaranteed to
  have every acknowledged order.
- **Cost:** Every write pays the network round trip to the follower. Worse, if that synchronous
  follower crashes or freezes, **all writes stall** until it comes back!

### 2. Asynchronous replication
The leader commits to its own disk and returns `201 Created` immediately. Followers pull and apply
the WAL stream in the background.
- **Gain:** Fast writes regardless of how far away or slow followers are; a dead follower never
  blocks checkout.
- **Cost:** If the leader's hardware dies before the last few seconds of WAL reach any follower,
  those confirmed orders vanish permanently upon failover.

### 3. Semi-synchronous replication (the production sweet spot)
Configure **one** follower as synchronous and keep all other followers asynchronous. If the
synchronous follower goes down, another follower immediately steps into the synchronous slot.

Step through a semi-synchronous BookShelf checkout commit:

```sequence
@steps
actor app: Checkout app
actor leader: Primary leader @primary
actor sync: Sync follower | same region @green
actor async: Async follower | read pool @blue
app -> leader: INSERT INTO orders ...
= Checkout sends the paid order to the leader.
leader -> sync: Ship WAL & wait
= The leader writes locally and waits for at least one standby in the same region (~1 ms away).
sync --> leader: ACK (WAL flushed)
= The sync follower confirms the bytes are safely on disk.
leader --> app: 201 Created
= Now at least two independent machines hold the order, so checkout confirms success.
leader -> async: Ship WAL in background
= Additional read replicas catch up asynchronously without slowing down checkout.
```

| Mode | Blocks on follower? | Write latency | Data loss on leader crash? | Impact of 1 dead follower |
|---|---|---|---|---|
| **Fully synchronous** | All followers | Slowest (waits for slowest node) | None | **Halts all writes** |
| **Fully asynchronous** | None | Fastest (local disk only) | Possible (unshipped WAL lost) | Zero impact on writes |
| **Semi-synchronous** | Exactly 1 standby | Moderate (+1 local network hop) | Virtually none (2+ copies exist) | Promotes next standby |

In PostgreSQL, semi-synchronous replication takes two settings in `postgresql.conf`:

```text
# conf/postgresql.conf
synchronous_commit = on
synchronous_standby_names = 'FIRST 1 (pg_replica_1, pg_replica_2)'
```

`FIRST 1` tells PostgreSQL to wait for whichever healthy replica acknowledges first. Even if
`pg_replica_1` reboots, `pg_replica_2` immediately satisfies the commit so BookShelf checkout stays
both fast and durable.

> **You might think:** Synchronous replication across two continents keeps global data safe with
> minimal downside.
>
> **Actually:** A synchronous write across an ocean adds ~`150 ms` to **every single write
> transaction**, throttling write throughput and stalling the store whenever transoceanic fiber
> hiccups. Keep synchronous standbys in a nearby availability zone (`~1–2 ms` away), and replicate
> across regions asynchronously.

## Common mistakes

- **Running fully synchronous mode across all followers.** One lagging analytics replica will freeze
  every checkout in the entire store.
- **Assuming asynchronous replicas never lose committed rows.** Under failover, unshipped commits
  can vanish — and if the old primary rejoins later, conflicting primary keys can break replication.
- **Not monitoring replication lag.** Silent lag turns a 10 ms async window into a 10-minute data
  loss exposure during a crash.

## Recap

- **Synchronous** replication guarantees zero data loss on failover, but slows writes and stalls if
  a required follower dies.
- **Asynchronous** replication keeps writes fast and resilient to slow followers, at the risk of
  losing unpropagated commits on leader crash.
- **Semi-synchronous** replication (`FIRST 1` standby in a nearby zone) gives BookShelf two-node
  durability without letting one bad replica halt the cluster.

**Now you know how updates reach followers.** Next, lesson 8.3 explores the weird user-facing bugs
caused by asynchronous replication lag — and how to prevent them.
