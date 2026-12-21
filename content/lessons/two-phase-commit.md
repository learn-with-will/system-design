---
slug: two-phase-commit
title: "Two-phase commit"
topic: coordination
kind: concept
summary: "Coordinate atomic commits across multiple databases with Two-Phase Commit, and see why coordinator crashes leave participants blocked."
goal: "Trace the prepare and commit phases of Two-Phase Commit and explain why coordinator failure makes 2PC a blocking protocol."
requires: [workshop-reliable-checkout]
youtube: ucxKgi9iYeg
youtubeLength: "3:04"
aliases: []
tags: [transactions, two-phase-commit, distributed-systems, databases]
related: [saga-pattern, consensus-and-raft, acid-vs-base]
---

## Why you need it

When BookShelf started on one PostgreSQL server, placing an order was simple. One `BEGIN ... COMMIT` block inserted the order row and decremented `books.stock_count` together. Either both changes persisted or neither did.

Once BookShelf splits `orders` and `inventory` onto separate database servers, local ACID transactions stop at each database boundary. If `orders-db` commits and `inventory-db` crashes a millisecond later, BookShelf has confirmed an order for a book it never reserved. **Two-Phase Commit (2PC)** is the classic protocol for making multiple databases commit or abort as a single atomic unit.

## How two-phase commit works

> **Term:** **Two-Phase Commit (2PC)** — an atomic commit protocol where a central coordinator asks all participating nodes to prepare and vote before issuing a final commit or abort decision.

Every participant still runs its own local transaction, but instead of committing immediately, it splits committing into two distinct rounds managed by a **coordinator** (often an application library or transaction manager).

```sequence
@steps
actor coord: Coordinator @blue
actor orders: Orders DB @primary
actor inv: Inventory DB @primary
coord -> orders: 1. PREPARE tx-8842
= Phase 1 begins: coordinator asks Orders DB if it can safely commit.
coord -> inv: 1. PREPARE tx-8842
= Both databases acquire row locks and verify constraints.
orders --> coord: 2. VOTE YES (WAL flushed)
= Orders DB flushes its prepared state to disk, promising it can commit later.
inv --> coord: 2. VOTE YES (WAL flushed)
= Inventory DB flushes its prepared state to disk too.
note coord: Write COMMIT tx-8842 to WAL @amber
= Point of no return: once the coordinator logs COMMIT, the transaction will commit.
coord -> orders: 3. COMMIT tx-8842
= Phase 2 begins: coordinator broadcasts the final decision.
coord -> inv: 3. COMMIT tx-8842
= Participants apply the commit and release their row locks.
orders --> coord: 4. ACK
= Orders DB confirms completion.
inv --> coord: 4. ACK
= Inventory DB confirms completion; coordinator cleans up tx-8842.
```

Notice the two non-negotiable rules that preserve atomicity:

1. **A `YES` vote is a binding promise.** Before replying `YES`, a participant must verify every constraint, acquire all necessary locks, and flush the prepared transaction to its Write-Ahead Log (WAL). Even if the participant loses power after voting `YES`, it must still be able to commit when it restarts.
2. **If any participant votes `NO` or times out in Phase 1, everyone aborts.** Only unanimous `YES` votes allow the coordinator to log `COMMIT` and enter Phase 2.

PostgreSQL exposes the participant side of 2PC directly with `PREPARE TRANSACTION`:

```sql
/* two-phase-commit.sql */
BEGIN;
UPDATE inventory
SET stock_count = stock_count - 1
WHERE isbn = '978-0134190440' AND stock_count > 0;

-- Phase 1: persist prepared state and keep row locks held
PREPARE TRANSACTION 'order_8842';

-- Phase 2 (after coordinator confirms all participants voted YES):
COMMIT PREPARED 'order_8842';

-- Or, if any other participant voted NO:
-- ROLLBACK PREPARED 'order_8842';
```

## Why coordinator crashes block the system

> **Key idea:** Two-Phase Commit is a **blocking protocol** — if the coordinator crashes after participants vote `YES` and before Phase 2 arrives, participants must hold their locks indefinitely until the coordinator recovers.

Suppose `orders-db` and `inventory-db` both vote `YES` on `order_8842`, and the coordinator dies immediately afterward. Both databases are now **in-doubt**.

Can `inventory-db` simply time out and roll back? No. The coordinator might have already written `COMMIT` to its disk and sent `COMMIT` to `orders-db` right before dying. If `inventory-db` unilaterally aborts, the two databases diverge permanently. Can it unilaterally commit? No, because `orders-db` might have voted `NO`.

While `inventory-db` waits for the coordinator to come back online and replay its log, the row lock on `isbn = '978-0134190440'` stays held. Every other BookShelf shopper trying to buy that bestseller stalls behind an orphaned prepared transaction.

> **You might think:** Three-Phase Commit (3PC) fixes the blocking problem by adding a pre-commit phase so participants can time out and finish safely.
>
> **Actually:** 3PC only avoids blocking in a synchronous network with strictly bounded message delays. On real asynchronous networks, a network partition can cause one side to time out and commit while the other side aborts, breaking atomicity altogether.

## When 2PC fits and when it hurts

| Approach | Scope | Lock duration | Throughput impact | Failure behavior |
|---|---|---|---|---|
| Local ACID transaction | Single database | Microseconds to milliseconds | High | Clean automatic rollback |
| 2PC (XA / `PREPARE TRANSACTION`) | Two or more co-located databases | Multiple network round trips plus disk fsyncs | Moderate to low on hot rows | Blocks in-doubt rows if coordinator dies |
| Saga (async local transactions) | Multiple microservices & external APIs | Only during each local step | High | Compensates on failure; no cross-service isolation |

2PC is practical inside a tightly controlled cluster on a fast local network — for example, coordinating writes across shards of a single distributed SQL database where the coordinator itself is replicated with consensus (such as Google Spanner, which layers 2PC on top of Paxos groups so the coordinator does not become a single point of failure).

Across independent microservices owned by different teams, or across external payment gateways that do not speak XA, 2PC is almost never the right tool.

## Common mistakes

- **Running 2PC across microservice HTTP boundaries:** Every participating service becomes coupled to the slowest peer's lock hold time and uptime, turning a single database hiccup into a site-wide stall.
- **Skipping coordinator WAL persistence:** If the coordinator keeps decisions only in RAM and restarts, in-doubt participants have no authoritative source to resolve their prepared transactions and require manual DBA intervention.
- **Holding prepared transactions on hot rows:** Locking a popular book's `stock_count` row across multiple network round trips creates massive lock contention even when no node crashes.
- **Confusing 2PC with consensus:** 2PC cannot make progress if the coordinator is down; consensus protocols like Raft replicate the decision across a majority so the cluster survives node crashes.

## Recap

- **Two-Phase Commit** coordinates atomic commits across multiple databases using a Prepare (vote) phase followed by a Commit or Abort phase.
- Voting `YES` requires flushing the prepared state to disk and holding locks until Phase 2 finishes.
- If the coordinator fails while participants are in-doubt, 2PC blocks and holds locks until the coordinator recovers.
- Use 2PC sparingly inside tightly coupled storage engines (ideally with a replicated coordinator); across microservices and external APIs, prefer sagas.

Next, you will learn how the **saga pattern** coordinates multi-service workflows without holding cross-service locks.
