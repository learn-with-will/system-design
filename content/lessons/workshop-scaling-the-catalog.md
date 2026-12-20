---
slug: workshop-scaling-the-catalog
title: "Workshop: scaling the bookstore catalog"
topic: caching
kind: build
summary: "Combine requirements, capacity math, CDN, REST API, PostgreSQL, and Redis caching to design BookShelf's high-read catalog."
goal: "Design BookShelf's read-heavy catalog end to end using capacity estimation, CDN delivery, cursor APIs, SQL, and Redis caching."
requires: [cache-eviction-and-invalidation]
youtube: Az5BSnv8HaA
youtubeLength: "3:31"
aliases: []
tags: [workshop, caching, cdn, estimation, architecture]
related: [traffic-and-bandwidth-estimation, content-delivery-networks, choosing-a-database, cache-patterns]
---
## What you'll build

> **Key idea:** Putting **capacity math, CDN edge caching, clean SQL, and Redis Cache-Aside**
> together lets a single PostgreSQL database handle thousands of catalog reads per second.

BookShelf is growing fast and preparing for a major author launch. Your task is to design the
**Book Catalog service** from scratch, connecting everything you learned in Chapters 1–6:

```text
Target scale & constraints:
- 5,000,000 Daily Active Users (DAU), 20 book-page reads/user/day
- 100,000 books in the catalog (4 KB metadata JSON, 150 KB cover image each)
- Peak traffic multiplier: 3× average
- Non-functional goals: p99 book page load < 150 ms, 99.9% availability
- Budget rule: keep the design simple enough for a 4-engineer team to operate
```

By the end of this workshop, you will have:
1. Back-of-the-envelope QPS, bandwidth, storage, and cache RAM estimates.
2. A clean REST endpoint with cursor pagination for browsing books.
3. A multi-tier storage and caching architecture diagram.
4. A concrete invalidation and stampede-protection plan for price updates and viral launches.

## Steps

**Step 1. Size traffic, bandwidth, storage, and cache memory.** Calculate average read QPS, peak
read QPS (3×), peak cover-image bandwidth in Gbps, total cover storage, and RAM needed for the hot
20% of book metadata.

**Step 2. Choose your storage and delivery tiers.** Decide where book metadata, cover images, and
hot book JSON live. Check whether one PostgreSQL instance can handle the remaining read load if
Redis achieves a 95% cache hit ratio.

**Step 3. Sketch the request flow.** Trace both a **cover image request** (via CDN) and a **book
details API request** (`GET /api/v1/books/{id}` via Redis Cache-Aside + PostgreSQL).

**Step 4. Design the API and database table.** Define a clean REST catalog listing endpoint using
cursor pagination (not `OFFSET`), plus the core PostgreSQL `books` table with `JSONB` for extra
format attributes.

**Step 5. Protect against stale prices and stampedes.** Specify how BookShelf updates a book's
price cleanly (Write-Around + `DEL`), adds TTL jitter, and stops a viral book launch from
stampeding PostgreSQL.

## Check your work

1. Did you compute **peak QPS** (~3,472 QPS) rather than sizing only for average QPS (~1,157 QPS)?
2. Did you multiply bytes by `8` to spot that peak cover-image bandwidth exceeds **4 Gbps** (making
   object storage + CDN mandatory)?
3. Does your hot-20% metadata cache estimate show that **80 MB** of RAM holds the hot catalog (so a
   small Redis instance handles it easily)?
4. With a 95% Redis hit ratio, does PostgreSQL see under **200 QPS** of catalog misses — well
   within one database's comfort zone?
5. Did you use **cursor pagination** with a unique tie-breaker, content-hashed CDN URLs, **TTL
   jitter**, and **mutex locking** for hot misses?

## Solution

### 1. Capacity estimation

```text
Traffic:
  Daily reads         = 5,000,000 × 20           = 100,000,000 reads/day
  Average read QPS    = 100,000,000 / 86,400     ≈ 1,157 QPS
  Peak read QPS (3×)  = 1,157 × 3                ≈ 3,472 QPS

Cover image bandwidth (150 KB each):
  Peak egress         = 3,472 × 150 KB           ≈ 521 MB/s
  In bits (× 8)       = 521 × 8                  ≈ 4.17 Gbps  --> Offload to CDN!

Storage & hot cache memory:
  Cover storage       = 100,000 × 150 KB         = 15 GB (45 GB with 3× copies)
  Hot 20% books RAM   = 20,000 × 4 KB            = 80 MB RAM (provision 2–4 GB Redis)
  DB load at 95% hit  = 3,472 × 5%               ≈ 174 QPS (easy for 1 PostgreSQL node)
```

### 2. High-level architecture

```flow
reader: Reader Browser | Tokyo / NY / London @neutral
cdn: Edge CDN + Shield | serves 150 KB covers @blue
api: BookShelf API | REST + cursor pagination @primary
redis: Redis Cache | 95%+ hits, allkeys-lru @green
db: PostgreSQL | source of truth (~174 QPS) @amber
s3: Object Storage | 15 GB cover images @blue
reader -> cdn
cdn -> s3
reader -> api
api -> redis
api -> db
```

### 3. API contract and SQL schema

```http
GET /api/v1/books?limit=20&cursor=MjAyNi0xMS0yOHxia180Mg== HTTP/1.1
Host: api.bookshelf.example
```

```sql
/* schema/catalog.sql */
CREATE TABLE books (
  id BIGINT PRIMARY KEY,
  title TEXT NOT NULL,
  price_cents INT NOT NULL CHECK (price_cents > 0),
  cover_url TEXT NOT NULL,
  attributes JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_books_created_id ON books (created_at DESC, id DESC);
```

### 4. Freshness and stampede safeguards

- **Cover images:** Named with content hashes (`book-42.a8f1c2.webp`) and served from object
  storage behind a CDN with `Cache-Control: public, max-age=31536000, immutable` and an origin
  shield.
- **Book metadata:** Cache-Aside in Redis (`book:{id}`) with `TTL = 3600 + random(0, 300)` seconds
  (jitter prevents synchronized expiry) and `allkeys-lru` eviction.
- **Price updates:** Write-Around — commit `UPDATE books` in PostgreSQL first, then run `DEL
  book:{id}` in Redis.
- **Viral launch protection:** Wrap misses in a short-TTL Redis mutex lock (`SET lock:book:{id} 1
  NX EX 5`) so only one request queries PostgreSQL if a bestseller's key expires mid-spike.

## Recap

- Rough sizing math immediately reveals what must be offloaded (`4.17 Gbps` of cover images → CDN)
  and what stays tiny (`80 MB` of hot book JSON → small Redis node).
- A 95% cache hit ratio cuts peak catalog database traffic from ~`3,472 QPS` down to ~`174 QPS`.
- Combining PostgreSQL (`JSONB` + composite index), Redis Cache-Aside, TTL jitter, Write-Around
  `DEL`, and mutex locks keeps the design fast, accurate, and simple enough for four engineers.

**You have finished Chapter 6.** Next, Chapter 7 spreads BookShelf's application traffic safely
across multiple servers with automatic failover and health checks.
