---
slug: single-leader-replication
title: "Single-leader replication"
topic: replication
kind: concept
summary: "Scale reads and survive database crashes with single-leader replication, WAL streaming, and safe failover."
goal: "Explain the goals and three topologies of database replication, trace WAL streaming in single-leader setups, and explain split-brain during failover."
requires: [reverse-proxies-and-health-checks]
youtube: j9MndHOZxpk
youtubeLength: "3:16"
aliases: [replication-goals-and-topologies]
tags: [replication, single-leader, postgresql, failover, split-brain]
related: [sync-vs-async-replication, replication-lag, multi-leader-and-leaderless]
---
## Why you need it

> **Key idea:** Keeping copies of your database on **multiple machines** lets BookShelf survive a
> dead database server and spread heavy read traffic across replicas.

At the end of Track 1, BookShelf has stateless web servers behind load balancers — yet all orders
and books still live on **one single PostgreSQL machine**. If that server's SSD fails or it needs a
kernel reboot, the whole bookstore goes offline. And as catalog queries keep climbing, that one CPU
will eventually saturate.

> **Replication:** keeping copies of the same data on multiple separate machines connected over a
> network for fault tolerance, read scaling, and lower geographic latency.

## Three replication topologies

Before diving into the most common setup, compare the three ways distributed databases arrange
replicas:

| Topology | Who accepts writes? | Who serves reads? | Write conflicts? | Examples |
|---|---|---|---|---|
| **Single-leader** | One primary (leader) node | Leader or any follower | None (single write order) | PostgreSQL, MySQL, MongoDB |
| **Multi-leader** | Several regional leaders | Local leader or followers | Yes — must resolve | Multi-region Aurora, Couchbase |
| **Leaderless** | Any replica (via quorums) | Any replica (via quorums) | Yes — resolved via versions/quorums | Cassandra, DynamoDB, Riak |

Single-leader replication is the default for transactional apps like BookShelf because one leader
gives every write a single clean order with zero merge conflicts.

## How single-leader replication works

> **Key idea:** All writes go to the **leader**, which streams its **Write-Ahead Log (WAL)** to
> read-only **followers** that replay every change in order.

Step through a BookShelf checkout write followed by a catalog read:

```sequence
@steps
actor checkout: Checkout app
actor leader: Primary leader | read + write @primary
actor follower: Follower replica | read-only @green
actor catalog: Catalog app
checkout -> leader: INSERT INTO orders ...
= Every write must go to the single leader.
note leader: Append to WAL & commit
= PostgreSQL writes the transaction sequentially to its Write-Ahead Log.
leader -> follower: Stream WAL bytes
= The leader ships the exact WAL log stream to each connected follower.
note follower: Replay WAL in order
= The follower applies the exact same changes locally so its tables stay in sync.
leader --> checkout: 201 Created
= Checkout receives confirmation.
catalog -> follower: SELECT * FROM books ...
= Read-heavy catalog queries spread across read-only followers, relieving the leader.
follower --> catalog: Book rows
= Followers absorb read traffic while the leader focuses on writes.
```

In PostgreSQL, you can inspect connected followers and their live lag directly on the leader:

```sql
/* ops/check-replication.sql */
SELECT client_addr, state, sync_state, write_lag, replay_lag
FROM pg_stat_replication;
```

Notice what single-leader replication scales — and what it does **not** scale: adding five followers
multiplies **read capacity**, but **write throughput** is still bounded by the single leader.

## Failover and the split-brain hazard

When the leader dies, the cluster runs a **failover**:
1. **Detect:** Health checks notice the leader stopped replying for a timeout window (for example,
   15–30 seconds).
2. **Elect:** Remaining followers promote the follower with the most up-to-date WAL (using a
   consensus coordinator such as Raft or Patroni + etcd).
3. **Reconfigure:** Connection proxies and DNS route new writes to the new leader.

The scariest failover bug is **split-brain**: a temporary network cut isolates the old leader,
followers promote a new leader, and the old leader keeps accepting writes from part of the app! Two
active leaders now write conflicting orders. Production clusters prevent split-brain with **majority
quorums** (only the side with more than half the nodes may elect a leader) and **fencing** (forcibly
disconnecting or powering off the old leader).

> **You might think:** Having three database replicas means you do not need backups.
>
> **Actually:** Replication copies **mistakes** just as fast as valid orders! If an engineer
> accidentally runs `DELETE FROM orders;` without a `WHERE` clause, every follower replays that
> delete in milliseconds. Replication protects against hardware crashes; point-in-time **backups**
> protect against human error.

## Common mistakes

- **Treating replicas as backups.** Always keep automated, isolated point-in-time backups in separate
  object storage.
- **Expecting single-leader replicas to scale heavy writes.** Every follower must still replay every
  single write from the leader; write scaling requires sharding (Chapter 9).
- **Running automatic failover without fencing.** Without majority quorums and fencing, a brief
  network hiccup can produce two live leaders and corrupt data.

## Recap

- **Replication** copies data across machines for fault tolerance, read scaling, and regional speed.
- In **single-leader replication**, one leader accepts all writes and ships its WAL stream to
  read-only followers.
- Failover detects a dead leader, promotes the freshest follower, and must guard against
  **split-brain** with quorums and fencing.
- Replication survives broken hardware; separate backups survive accidental deletes and bugs.

**You now know how single-leader clusters copy data.** Next, lesson 8.2 tackles the hardest knob on
every replica: waiting for followers before confirming a write versus confirming immediately.
