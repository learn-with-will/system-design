---
slug: acid-vs-base
title: "ACID and BASE"
topic: databases
kind: concept
summary: "Compare ACID's strict immediate safety with BASE's high-availability, eventually consistent design and polyglot persistence."
goal: "Contrast ACID and BASE properties and decide which workloads in a single system need each model."
requires: [nosql-data-models]
youtube: 3b4MaEDlwpw
youtubeLength: "3:25"
aliases: []
tags: [acid, base, consistency, databases, polyglot-persistence]
related: [relational-databases, nosql-data-models, choosing-a-database, eventual-and-causal-consistency]
---
## Why you need it

> **Key idea:** Some data (like credit card charges) must be **strictly accurate right now**; other
> data (like review counts) can stay **always available** and catch up a second later.

BookShelf cannot let two readers buy the exact same last copy of a book. Yet if a reader in London
posts a book review and a reader in New York sees it 300 milliseconds later, nobody cares.

Those two needs capture the classic contrast between **ACID** and **BASE**.

## Two philosophies of data safety

> **Key idea:** **ACID** locks down correctness up front; **BASE** stays available during network
> trouble and lets copies catch up afterward.

In lesson 5.1, you saw **ACID** (Atomicity, Consistency, Isolation, Durability). ACID is
**pessimistic**: when two transactions might clash, the database waits or aborts one rather than
risk bad data.

Coined by Eric Brewer as a chemistry pun opposite "acid," **BASE** describes optimistic distributed
stores:

> **BASE:** an acronym for **Basically Available**, **Soft state**, and **Eventual consistency** —
> a design philosophy that prioritizes staying online and responsive over immediate agreement across
> every copy.

- **Basically Available:** Even if one data center loses its network link, remaining nodes keep
  answering reads and writes instead of refusing traffic.
- **Soft state:** Stored values on a node can change over time even without new user clicks as
  background updates arrive from other nodes.
- **Eventual consistency:** If writes stop, all copies of the data will eventually converge to the
  exact same value.

> **Eventual consistency:** a guarantee that if writes stop, all copies will eventually agree on
> the same value. Readers may briefly see older data in the meantime.

Step through how a BASE-style review update spreads across two BookShelf regions:

```flow
@steps
writer: Reader in London | posts 5-star review @primary
eu: Europe node | saves review right away @blue
us: US node | receives update ~200 ms later @amber
reader: Reader in New York | checks book page @green
writer -> eu: Save review
= The London reader gets a fast confirmation from the nearby Europe node.
eu -> us: Async sync (~200 ms)
= Europe sends the update across the ocean in the background.
reader -> us: Read reviews
= During that brief 200 ms gap, the New York reader may not see the new review yet.
```

## Comparing ACID and BASE

| Dimension | ACID | BASE |
|---|---|---|
| Top priority | Strict correctness and immediate safety | High uptime and fast local responses |
| Concurrency style | Locks, isolation levels, rollbacks | Asynchronous sync and later conflict merge |
| Behavior during network trouble | May block or reject writes to stay safe | Keeps accepting traffic locally |
| Typical systems | PostgreSQL, MySQL, SQL Server | Apache Cassandra, DynamoDB, Couchbase |
| BookShelf fit | Checkout orders, payments, book inventory | Book reviews, view counters, reading lists |

> **You might think:** Every company must pick either ACID or BASE for its entire platform.
>
> **Actually:** Real systems mix both — a practice called **polyglot persistence**. BookShelf
> uses ACID PostgreSQL for orders and inventory while allowing eventually consistent copies for
> reviews and recommendation counts.

> **Polyglot persistence:** using different database engines for different workloads inside one
> application so each data type gets the guarantees it truly needs.

## Common mistakes

- **Using BASE for money or strict inventory.** Letting two regions decrement the last book copy
  without coordination causes overselling and manual refunds.
- **Assuming "eventually" always means milliseconds.** Under a broken network link or heavy load,
  eventual convergence can take seconds or minutes.
- **Reaching for BASE before you need multiple regions.** A single-region ACID database is simpler
  to reason about and fast enough for many growing apps.

## Recap

- **ACID** favors strict, immediate correctness using transactions and isolation.
- **BASE** (**Basically Available**, **Soft state**, **Eventual consistency**) favors staying
  online and fast while copies catch up asynchronously.
- **Polyglot persistence** applies ACID to financial and inventory cores and BASE to high-volume
  content like reviews and counters.

**You now understand the trade-off between strict transactions and relaxed copies.** Next, lesson
5.4 turns these concepts into a practical checklist for picking BookShelf's databases.
