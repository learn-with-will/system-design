---
slug: linearizability
title: "Linearizability and strong consistency"
topic: consistency
kind: concept
summary: "Understand linearizability's single-copy real-time guarantee, why it costs latency and uptime, and how it differs from serializability."
goal: "Define linearizability precisely, distinguish it from serializability, and identify which system operations truly require it."
requires: [virtual-nodes-and-rebalancing]
youtube: V6QqLXiYP8c
youtubeLength: "3:23"
aliases: [linearizability-strong-consistency]
tags: [linearizability, strong-consistency, serializability, ddia, consistency]
related: [eventual-and-causal-consistency, cap-theorem, pacelc-theorem, consensus-and-raft]
---
## Why you need it

> **Key idea:** **Linearizability** makes a multi-machine cluster behave as if there were **only
> one copy of the data**, updated instantaneously at a single point in real time.

Engineers casually say "strong consistency" to mean five different things. In distributed systems
theory and *Designing Data-Intensive Applications*, the precise guarantee most people have in mind
is **linearizability** (also called atomic consistency).

> **Linearizability:** a real-time recency guarantee on a single object: once a write finishes,
> every subsequent read anywhere in the cluster must return that value or a newer one — never an
> older value.

## The single-copy illusion

Step through how linearizability orders BookShelf's inventory count for book #42 across three
clients:

```sequence
@steps
actor a: Checkout A | buys last copy
actor cluster: Linearizable Store | e.g. etcd / Raft @primary
actor b: Reader B | checks stock
actor c: Reader C | checks stock
a -> cluster: Set stock = 0
= Checkout A starts writing stock = 0.
cluster --> a: OK (completed at T1)
= The write finishes at real-world time T1.
b -> cluster: Get stock (starts after T1)
= Reader B starts reading strictly after T1.
cluster --> b: Returns 0
= Because B began after A finished, B MUST see 0 — never the stale value 1.
c -> cluster: Get stock (starts after B)
= Reader C reads after Reader B saw 0.
cluster --> c: Returns 0
= Once any reader observes the new value, no later reader may ever slip back to 1.
```

Even a *read* in a linearizable store like etcd must check with a quorum (or lease-verified leader)
to be sure a partitioned ex-leader is not serving stale data!

## Linearizability versus serializability

> **Key idea:** **Linearizability** is a **recency guarantee** on single objects; **serializability**
> is an **isolation guarantee** on multi-object transactions.

These two words sound almost identical, yet describe completely different properties (DDIA Ch. 9):

| Property | Scope | What it guarantees | Real-time order required? |
|---|---|---|---|
| **Linearizability** | Single object / key | Reads always see the most recent completed write | **Yes** (wall-clock real time) |
| **Serializability** | Multi-object transactions | Concurrent transactions behave as if run one at a time in *some* serial order | No (any valid serial order) |
| **Strict serializability** | Both | Multi-object serializability **and** real-time recency | **Yes** |

A single-leader database with asynchronous read replicas is **not** linearizable (stale follower
reads violate recency), even if transactions on the leader run serially. Conversely, a linearizable
key-value store does not automatically prevent multi-key race conditions unless it also offers
transactions.

> **You might think:** Every read and write in BookShelf should be linearizable so bugs can never
> happen.
>
> **Actually:** Linearizability requires network coordination (such as Raft consensus) and **must
> reject requests during a network partition** rather than risk stale data. Reserve it for the few
> places that truly demand it: **leader election**, **unique username/email claims**, and **strict
> lock/inventory checks**.

## Common mistakes

- **Conflating linearizability with serializability.** Keep recency (single-object real-time order)
  distinct from transaction isolation (multi-object equivalence to a serial schedule).
- **Assuming PostgreSQL with async read replicas is linearizable.** Even 5 ms of replication lag
  allows a later reader to see an older value.
- **Requiring linearizability for views, feeds, or reviews.** Paying cross-node quorum latency on
  non-critical reads hurts p99 speed for zero business benefit.

## Recap

- **Linearizability** gives the illusion of one atomic copy of data ordered in real time.
- Once a write completes (or any reader sees it), no subsequent read may observe an older value.
- **Linearizability** (recency) differs from **serializability** (transaction isolation); together
  they form **strict serializability**.
- Use linearizability selectively — for leader election, uniqueness constraints, and critical
  inventory/balance checks — because it costs latency and uptime under partitions.

**You now have the strongest end of the consistency spectrum.** Next, lesson 10.2 explores the
faster, more available models below it: eventual, causal, and client-centric consistency.
