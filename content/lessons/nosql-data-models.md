---
slug: nosql-data-models
title: "NoSQL data models"
topic: databases
kind: concept
summary: "Compare the four NoSQL families — key-value, document, wide-column, and graph — and see which BookShelf workloads fit each."
goal: "Contrast key-value, document, wide-column, and graph databases and match each family to its ideal workload."
requires: [relational-databases]
youtube: "-nWwa3xn8mQ"
youtubeLength: "3:32"
aliases: []
tags: [nosql, databases, key-value, document, wide-column, graph]
related: [relational-databases, acid-vs-base, choosing-a-database]
---
## Why you need it

> **Key idea:** Relational tables shine for linked transactional records, while **NoSQL** families
> trade joins and rigid schemas for specialized access patterns and easy horizontal growth.

Not every piece of BookShelf data looks like a neat spreadsheet of linked tables. Shopping carts
only need instant lookup by session ID. Clickstream logs receive tens of thousands of appends per
second. A "readers who liked X also liked Y" recommendation graph hops across millions of links.

> **NoSQL:** a broad family of non-relational databases ("Not Only SQL") organized around
> key-value, document, wide-column, or graph models rather than fixed relational tables.

## The four NoSQL families

> **Key idea:** "NoSQL" is not one technology — it is **four very different data models**.

| Family | Core shape | Strengths | Trade-offs | Examples |
|---|---|---|---|---|
| **Key-value** | `key → opaque value` | Instant `O(1)` lookup by exact key | Cannot search inside values easily | Redis, DynamoDB |
| **Document** | Nested JSON/BSON object | Flexible per-item attributes; fewer joins | Weak cross-document joins | MongoDB, Couchbase |
| **Wide-column** | Row key → sorted column families | Massive write rates and range scans | Rigid query patterns planned up front | Apache Cassandra, ScyllaDB |
| **Graph** | Nodes + typed edges | Fast multi-hop relationship traversal | Hard to split across many servers | Neo4j, Amazon Neptune |

### 1. Key-value stores
Think of a giant hash map over the network. BookShelf uses a key-value store for fast shopping
carts and login sessions where you always fetch by one exact ID (`cart:usr_482`).

### 2. Document stores
A document database stores self-contained JSON-like records. Suppose BookShelf sells print books,
audiobooks, and e-readers — each with completely different attributes:

```json
{
  "_id": "bk_42",
  "title": "Designing Data-Intensive Applications",
  "format": "audiobook",
  "runtime_minutes": 1140,
  "narrators": ["Martin Kleppmann"],
  "tags": ["distributed-systems", "databases"]
}
```

Everything needed to draw one book card lives in one record, with zero multi-table `JOIN`s.

A helpful modeling rule: **embed** nested items when they are small and always read together, such
as a book's tags. **Reference** by ID when the child list can grow without bound, such as 50,000
customer reviews.

### 3. Wide-column stores
Inspired by Google's Bigtable, wide-column databases store rows sorted by partition and clustering
keys. Engines like Cassandra use **log-structured merge-trees (LSM-trees)** that append writes
sequentially in memory and flush sorted files to disk, sustaining huge write throughput for
time-series logs and telemetry.

### 4. Graph databases
Graph stores treat entities as **nodes** (readers, books, authors) and links as **edges**
(`BOUGHT`, `RATED`, `WROTE`). Following three or four hops ("friends of friends who rated this
author 5 stars") runs in milliseconds, whereas deep recursive SQL joins slow down quickly.

> **You might think:** Document databases are "schemaless," so you never have to worry about data
> structure.
>
> **Actually:** The schema still exists — it simply moves from the database into your **application
> code** (schema-on-read). Without strict app validation, old and new document shapes pile up and
> cause subtle runtime crashes.

## Common mistakes

- **Embedding unbounded lists inside one document.** Putting 100,000 book reviews inside a single
  book document hits document size limits and slows every read.
- **Picking a graph database without checking total size.** Graphs with millions of tightly linked
  nodes are hard to partition across machines without expensive cross-network hops.
- **Assuming NoSQL always means "no transactions."** Many modern systems (such as MongoDB and
  DynamoDB) support scoped transactions, though usually with narrower limits than PostgreSQL.

## Recap

- **NoSQL** covers four distinct families: **key-value**, **document**, **wide-column**, and
  **graph**.
- Key-value fits exact-key lookups; document fits nested, varying records; wide-column fits
  write-heavy logs; graph fits multi-hop relationships.
- Schema-on-read moves validation into application code rather than removing schemas altogether.

**You now know both relational and NoSQL data models.** Next, lesson 5.3 compares their two
consistency philosophies: strict immediate transactions versus optimistic, always-available copies.
