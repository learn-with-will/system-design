---
slug: choosing-a-database
title: "Choosing a database"
topic: databases
kind: task
summary: "Pick the right database by data shape, access patterns, transaction needs, and write volume — starting simple with SQL."
goal: "Evaluate a workload across four storage criteria and design a clear, practical database plan for a real system."
requires: [acid-vs-base]
youtube: OIsemMBzroU
youtubeLength: "3:27"
aliases: [choosing-storage-by-access-patterns]
tags: [databases, architecture, storage-selection, sql, nosql]
related: [relational-databases, nosql-data-models, acid-vs-base, caching-fundamentals]
---
## Why you need it

> **Key idea:** Pick a database from your **access patterns and safety rules**, never from hype or
> the myth that "SQL does not scale."

Teams often pick three NoSQL databases on day one because they heard SQL is "old." Six months
later, they spend half their week patching, backing up, and syncing three engines.

A disciplined choice starts with four concrete questions.

## Four criteria for choosing storage

> **Key idea:** Default to a proven **relational database** like PostgreSQL, and add a specialized
> store only when a specific workload clearly demands it.

1. **Data shape and links:** Does data have clear tables and relationships (users → orders → books),
   or deeply varying nested documents, or pure key lookups?
2. **Query access patterns:** Do you need flexible filtering and sorting across many columns, or
   only exact lookups by one primary key?
3. **Transaction safety:** Do multiple rows need to succeed or roll back together (ACID)?
4. **Write volume and size:** Are you handling a few hundred writes per second (PostgreSQL handles
   tens of thousands easily), or hundreds of thousands of append-only events per second?

Walk through this decision tree before adding any new database engine:

```tree
Choosing a database
  Need multi-row ACID transactions or flexible joins?
    [SQL] PostgreSQL or MySQL @primary
  Pure lookup by one exact key (sessions, carts, cache)?
    [KV] Redis or DynamoDB @green
  Self-contained nested records with varying fields?
    [Doc] MongoDB (or PostgreSQL JSONB) @blue
  Huge append-only time-series or telemetry writes?
    [Col] Cassandra or ScyllaDB @amber
  Deep multi-hop relationship queries?
    [Graph] Neo4j or Neptune @blue
```

> **You might think:** If BookShelf has a few flexible book attributes (like audiobook runtime or
> paperback page count), you must add MongoDB right away.
>
> **Actually:** Modern PostgreSQL supports indexed binary JSON (`JSONB`) columns right beside
> regular SQL columns. You can store variable book attributes in `JSONB` while keeping ACID
> checkout transactions in one database!

## Try it

Design BookShelf's storage plan for 10 million DAU (using the numbers you sized in Chapter 2).

**Step 1. Map each BookShelf workload to its access pattern and safety requirement.**

| Workload | Access pattern | Needs ACID? | Best storage choice |
|---|---|---|---|
| Users, books, orders, inventory | Linked tables; filter by author, user, status | **Yes** | **PostgreSQL** (`JSONB` for extra book specs) |
| Active shopping carts & sessions | Exact lookup by `session_id` or `user_id` | No | **Redis** (in-memory key-value with TTL) |
| Book cover images (300 GB) | Serve static binary files by URL | No | **Object storage** (S3 / GCS) + CDN |

**Step 2. Write the core relational order schema and the Redis cart command.**

```sql
/* schema/bookshelf.sql */
CREATE TABLE books (
  id BIGINT PRIMARY KEY,
  title TEXT NOT NULL,
  price_cents INT NOT NULL CHECK (price_cents > 0),
  stock_count INT NOT NULL CHECK (stock_count >= 0),
  cover_url TEXT NOT NULL,
  attributes JSONB NOT NULL DEFAULT '{}'
);

CREATE TABLE orders (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL,
  total_cents INT NOT NULL CHECK (total_cents >= 0),
  status TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

```bash
# Store a shopper's active cart in Redis with a 7-day TTL (604,800 seconds)
redis-cli SET cart:usr_482 '[{"bookId":42,"qty":1}]' EX 604800
```

**Result:** BookShelf runs with just **three focused stores**. PostgreSQL owns orders and the
catalog (`JSONB` handles flexible attributes without MongoDB). Redis stores expiring carts, and
object storage serves 300 GB of cover images.

## Common mistakes

- **Adding five databases for a small team.** Every extra database engine requires backups,
  monitoring, upgrades, and on-call expertise.
- **Storing large images or PDFs inside SQL rows.** Large binary blobs bloat database memory and
  slow backups; store files in object storage and keep only the URL in SQL.
- **Choosing NoSQL just to skip schema design.** Unplanned data models create messy bugs in code
  regardless of which engine stores the bytes.

## Recap

- Pick databases by **data shape**, **query patterns**, **ACID needs**, and **write volume**.
- Start with a proven relational database like **PostgreSQL** (which even supports `JSONB` for
  semi-structured fields).
- Add specialized stores only for clear gaps: key-value for fast sessions/carts, object storage for
  media, wide-column for massive write logs, graph for deep relationship hops.
- Keep your total number of database engines small to protect maintainability.

**You have finished Chapter 5.** Next, Chapter 6 puts a fast in-memory layer in front of
BookShelf's database so 7,000 peak catalog reads per second finish in milliseconds.
