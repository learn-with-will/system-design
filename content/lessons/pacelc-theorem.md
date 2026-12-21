---
slug: pacelc-theorem
title: "The PACELC theorem"
topic: consistency
kind: concept
summary: "Extend CAP to normal, healthy networks: if Partition, trade Availability vs Consistency; Else, trade Latency vs Consistency."
goal: "Apply the PACELC framework to classify real databases under both partition failures and everyday healthy operation."
requires: [cap-theorem]
youtube: pweyoYKRdn0
youtubeLength: "3:28"
aliases: [the-pacelc-theorem]
tags: [pacelc, cap-theorem, latency, consistency, databases]
related: [cap-theorem, linearizability, sync-vs-async-replication]
---
## Why you need it

> **Key idea:** Network partitions are rare, so **PACELC** captures the trade-off you pay **every
> single day** when the network is healthy: **Latency versus Consistency**.

In 2012, Yale professor Daniel Abadi noticed a blind spot in CAP. Databases run without network
partitions 99.9% of the time, yet strongly consistent databases are still noticeably slower than
eventually consistent ones even when every fiber cable is intact!

## The PACELC rule

> **PACELC theorem:** If there is a **P**artition, a distributed system trades **A**vailability
> versus **C**onsistency; **E**lse (when running normally), it trades **L**atency versus
> **C**onsistency.

```tree
PACELC Trade-Off
  If Partition (P)
    [PA] Stay available | accept local reads/writes (stale risk) @green
    [PC] Stay consistent | reject requests on isolated side @primary
  Else — Normal Operation (E)
    [EL] Optimize latency | reply locally, replicate async @blue
    [EC] Optimize consistency | wait for quorum / sync replica @amber
```

Why does the **Else** branch exist? Even on a healthy network, keeping replicas strictly consistent
forces nodes to **wait for cross-node network round trips** before confirming a write or read.
Replying immediately from one local node cuts latency dramatically — at the cost of serving
slightly stale data while background replication catches up.

## Classifying real databases with PACELC

| System | PACELC class | During a partition (P) | During normal operation (E) |
|---|---|---|---|
| **Apache Cassandra** | **PA / EL** | Keeps accepting local reads and writes | Low latency via async replication (tunable per query) |
| **AWS DynamoDB** | **PA / EL** (default) | High availability | Fast eventual reads by default; optional strong reads (`EC`) |
| **Google Spanner** | **PC / EC** | Refuses writes without Paxos quorum | Waits for consensus + TrueTime commit-wait for strong consistency |
| **MongoDB** | **PC / EC** (default majority) | Isolated minority cannot accept writes | Primary serves strong reads/writes when using majority concern |
| **PostgreSQL (async replicas)** | **PC / EL** | Single leader stops writes if isolated | Fast writes without waiting on async followers; follower reads may lag |

Look at **PostgreSQL with async replicas (`PC / EL`)**: it shows why PACELC is more expressive than
CAP! Under a partition it refuses split-brain writes (`PC`), yet in everyday operation it skips
waiting on async read replicas to keep writes fast (`EL`).

> **You might think:** Once you pick a database like DynamoDB or Cassandra, its PACELC behavior is
> frozen forever across the entire database.
>
> **Actually:** Modern distributed stores let you tune consistency **per query**. BookShelf can run
> `ConsistentRead = false` (`EL`, fast and half the cost) on book reviews while setting
> `ConsistentRead = true` (`EC`) on gift-card balance checks inside the exact same store.

## Common mistakes

- **Evaluating databases with CAP alone.** Ignoring the `Else` (`L` vs `C`) branch leads to nasty
  p99 latency surprises once synchronous multi-region replication goes live.
- **Expecting both sub-millisecond global latency and linearizability.** Physics forbids it —
  coordinating across distant regions always costs network round-trip latency.
- **Using `EC` on read-heavy non-critical queries.** Paying quorum coordination latency on every
  catalog click wastes speed and cloud read units.

## Recap

- **PACELC** extends CAP with an `Else` clause for healthy networks: **If P → A or C; Else → L or
  C**.
- Everyday **Latency versus Consistency** shapes p99 response times far more often than rare
  partitions.
- Real databases span combinations like **PA/EL** (Cassandra), **PC/EC** (Spanner), and **PC/EL**
  (PostgreSQL with async followers).
- Many cloud databases allow per-request tuning so BookShelf only pays consistency latency where
  correctness demands it.

**You have finished Chapter 10.** Next, Chapter 11 moves from databases to asynchronous messaging
and partitioned event streams so BookShelf services can work without blocking each other.
