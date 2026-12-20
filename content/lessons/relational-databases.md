---
slug: relational-databases
title: "Relational databases and ACID"
topic: databases
kind: concept
summary: "How relational databases model linked tables and protect orders and payments with ACID transactions and Write-Ahead Logs."
goal: "Explain relational tables, foreign keys, ACID guarantees, Write-Ahead Logs, and transaction isolation trade-offs."
requires: [api-pagination-and-versioning]
youtube: y4FDX-cAMdc
youtubeLength: "3:20"
aliases: [relational-databases-and-acid]
tags: [databases, sql, relational, acid, transactions]
related: [nosql-data-models, acid-vs-base, choosing-a-database]
---
## Why you need it

> **Key idea:** When money or inventory changes across multiple rows, you need **all-or-nothing**
> database guarantees so crashes never leave half-finished orders.

A customer buys the very last signed copy of a novel on BookShelf. Two things must happen together:
decrement `stock_count` on the `books` table, and insert a new paid row into `orders`.

If the server loses power between those two steps, BookShelf either takes money without shipping a
book or loses a book with no order record. **Relational databases** solve this with **ACID
transactions**.

> **Relational database:** a database (such as PostgreSQL or MySQL) that stores structured data in
> tables of rows and columns, connected by keys and queried with SQL.

## Tables, schemas, and joins

> **Key idea:** Relational databases enforce a **strict schema** up front and connect related tables
> with **foreign keys**.

In BookShelf, `users`, `books`, `orders`, and `order_items` live in separate tables linked by IDs.
Because every `order.user_id` points to a real `users.id`, the database refuses orphan orders
automatically. When a reader opens their order history, SQL `JOIN` queries combine those tables on
the fly.

## ACID transactions

> **ACID:** four properties of reliable database transactions: **Atomicity**, **Consistency**,
> **Isolation**, and **Durability**.

| Property | Plain meaning | What it prevents on BookShelf |
|---|---|---|
| **Atomicity** | All statements succeed together, or all roll back | Deducting stock without creating the order row |
| **Consistency** | Valid data rules (constraints) hold before and after | Negative stock counts (`CHECK (stock_count >= 0)`) |
| **Isolation** | Concurrent transactions do not step on each other | Two shoppers buying the exact same last copy at once |
| **Durability** | Committed changes survive a crash or power cut | A confirmed order vanishing after a server reboot |

> **You might think:** The "C" in ACID guarantees every copy of a distributed database sees the
> newest write immediately.
>
> **Actually:** Per Martin Kleppmann in *Designing Data-Intensive Applications*, the "C" in ACID is
> about **application integrity rules** (like non-negative balances and foreign keys), largely
> defined by your schema and code. It is completely different from consistency in the CAP theorem
> (Chapter 10).

## How transactions work in SQL

Look at BookShelf reserving the last copy of book #42 inside a single PostgreSQL transaction:

```sql
/* checkout.sql */
BEGIN;                                                       -- ①

UPDATE books
SET stock_count = stock_count - 1
WHERE id = 42 AND stock_count >= 1;                          -- ②

INSERT INTO orders (id, user_id, book_id, total_cents)
VALUES ('ord_9912', 'usr_482', 42, 2400);                    -- ③

COMMIT;                                                      -- ④
```

① Start one atomic unit of work.
② Only subtract stock if at least 1 copy remains.
③ Insert the matching order row.
④ Flush the change to the Write-Ahead Log and make both steps permanent together.

> **Write-Ahead Log (WAL):** an append-only log file on disk where a database writes every change
> sequentially before updating main table files, guaranteeing durability across crashes.

If the power cord is pulled right before `COMMIT`, PostgreSQL reads its WAL on restart and rolls
back the unfinished stock deduction cleanly.

## Isolation levels and their cost

SQL defines four standard isolation levels, from fastest to strictest: **Read Uncommitted**, **Read
Committed** (PostgreSQL's default), **Repeatable Read**, and **Serializable**.

Stronger isolation stops subtle race conditions like double-booking the last item. The trade-off is
more waiting on locks and occasional retries when two transactions collide.

## Common mistakes

- **Skipping transactions for multi-step writes.** Running two separate `UPDATE` and `INSERT` calls
  without `BEGIN ... COMMIT` leaves half-applied data whenever a crash occurs between them.
- **Turning on `SERIALIZABLE` everywhere without measuring.** Strict isolation adds lock contention
  and transaction aborts; use it where correctness demands it and retry aborted transactions.
- **Confusing ACID consistency with distributed consistency.** Remember that ACID's "C" means
  invariants and constraints, not synced network replicas.

## Recap

- **Relational databases** organize structured data into schema-enforced tables linked by foreign
  keys.
- **ACID** transactions guarantee **Atomicity** (all or nothing), **Consistency** (integrity rules),
  **Isolation** (safe concurrency), and **Durability** (crash survival).
- A **Write-Ahead Log (WAL)** records commits sequentially to disk so committed data survives power
  loss.
- Stronger SQL isolation levels prevent concurrency bugs at the cost of extra locking and retries.

**You now know why relational databases anchor transactional data.** Next, lesson 5.2 explores the
four specialized database models built for different shapes and scales of data.
