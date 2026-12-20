---
slug: cache-patterns
title: "Cache reading and writing patterns"
topic: caching
kind: task
summary: "Coordinate caches and databases with Cache-Aside, Read-Through, Write-Through, Write-Around, and Write-Back patterns."
goal: "Implement Cache-Aside reads and Write-Around invalidations, and choose among cache read and write strategies."
requires: [caching-fundamentals]
youtube: Ysk9s8K-1G0
youtubeLength: "3:06"
aliases: [cache-read-patterns, cache-write-patterns]
tags: [caching, cache-aside, write-through, write-back, redis]
related: [caching-fundamentals, cache-eviction-and-invalidation, workshop-scaling-the-catalog]
---
## Why you need it

> **Key idea:** Once a book lives in **both** Redis and PostgreSQL, you must decide which code
> fills the cache on reads and how updates keep them in sync.

Putting Redis in front of PostgreSQL raises two practical questions. First, what happens when a
requested book is missing from Redis? Second, when BookShelf changes a book's price, do you update
Redis, PostgreSQL, or both?

## Reading patterns: Cache-Aside and Read-Through

> **Key idea:** **Cache-Aside** is the industry default because your app stays resilient even if
> the cache restarts or fails.

> **Cache-aside:** a lazy-loading pattern where application code checks the cache first, queries
> the database on a miss, and writes the result back into the cache.

Step through a Cache-Aside miss for book #42:

```sequence
@steps
actor app: BookShelf app @primary
actor redis: Redis cache @green
actor db: PostgreSQL @blue
app -> redis: GET book:42
= The app checks fast memory first.
redis --> app: null (Cache MISS)
= Book #42 is not cached yet.
app -> db: SELECT * FROM books WHERE id = 42
= The app falls back to the source-of-truth database.
db --> app: Book row ($24.00)
= PostgreSQL returns the fresh book record.
app -> redis: SET book:42 {...} EX 3600
= The app stores the JSON copy in Redis with a 1-hour TTL so the next reader gets a fast hit.
```

In **Read-Through** caching, the app talks *only* to the cache, and a cache plugin fetches missing
rows from the database automatically. Read-Through simplifies app code, but couples your cache
closely to database tables. Cache-Aside lets you cache pre-built JSON shapes and fall back smoothly
to PostgreSQL if Redis ever goes down.

## Writing patterns: Write-Through, Write-Around, and Write-Back

> **Key idea:** Write patterns trade **write speed** against **freshness** and **crash safety**.

> **Write-through:** writing new data synchronously to both the cache and the database before
> returning success to the caller.

> **Write-around:** writing directly to the database (and deleting any stale cache key) so the
> cache only fills on future reads.

> **Write-back:** writing immediately to the fast in-memory cache and flushing batched updates to
> the database asynchronously in the background.

| Pattern | Write path | Write speed | Stale read risk | Data loss on cache crash |
|---|---|---|---|---|
| **Write-through** | App → Cache + DB together | Slower (two writes) | Very low | None (saved in DB) |
| **Write-around** | App → DB (+ delete cache key) | Medium (DB only) | Low | None (saved in DB) |
| **Write-back** | App → Cache; async flush to DB | Fastest (RAM speed) | Very low | **High** (unflushed RAM lost) |

Write-Around avoids filling RAM with items written once and rarely read (such as old receipts).
Write-Back shines for ultra-high-volume counters (like page views) where losing a few seconds of
clicks on a crash is acceptable — **never** use Write-Back for paid BookShelf orders!

> **You might think:** On a price update, it is faster to overwrite the cache (`SET`) instead of
> deleting it (`DEL`).
>
> **Actually:** Deleting (`DEL`) is safer. If two price updates race, an older update finishing
> second can overwrite Redis with a stale price. Deleting the key forces the next read to reload
> the true value from PostgreSQL.

## Cold caches and cache warming

When a fresh Redis instance boots up, its memory is empty (a **cold cache**). The first wave of
readers all miss at once. Before big sales or cluster swaps, teams run a **cache warming** script
that pre-loads the top 20% most popular books into Redis.

## Try it

Write BookShelf's Cache-Aside read and Write-Around price update helpers in JavaScript.

**Step 1. Implement Cache-Aside reads with a 1-hour TTL.**

```javascript
// src/catalog-cache.js
export async function getBook(bookId, redis, db) {
  const key = `book:${bookId}`;
  const cached = await redis.get(key);                     // ①
  if (cached) return JSON.parse(cached);

  const res = await db.query('SELECT id, title, price_cents FROM books WHERE id = $1', [bookId]);
  const book = res.rows[0];
  if (!book) return null;

  await redis.set(key, JSON.stringify(book), { EX: 3600 }); // ②
  return book;
}
```

**Step 2. Implement Write-Around updates that update PostgreSQL first, then delete the cache key.**

```javascript
// src/price-update.js
export async function updateBookPrice(bookId, newPriceCents, redis, db) {
  await db.query(
    'UPDATE books SET price_cents = $1 WHERE id = $2',
    [newPriceCents, bookId],                               // ③
  );
  await redis.del(`book:${bookId}`);                       // ④
}
```

① Check Redis first; a hit returns in under 1 ms without touching PostgreSQL.
② On a miss, store the row with an explicit `EX 3600` (1 hour) TTL.
③ Update the source of truth in PostgreSQL first.
④ Delete the cached entry so the next `getBook()` reloads the updated price cleanly.

**Result:** Popular book pages serve straight from Redis, rare books never waste RAM, and price
updates stay safe against concurrent overwrite races.

## Common mistakes

- **Using Write-Back for orders or billing.** A sudden cache reboot wipes out unflushed writes
  permanently.
- **Deleting the cache *before* updating the database.** Another reader arriving between `DEL` and
  `UPDATE` can immediately re-cache the old price. Update the database first, then delete the key.
- **Skipping cache warming before switching to a fresh cluster.** Cold misses can flood PostgreSQL
  the second traffic switches over.

## Recap

- **Cache-Aside** gives your app full control and graceful fallback to the database if Redis fails.
- **Write-Through** keeps caches fresh at higher write latency; **Write-Around** avoids cache
  pollution; **Write-Back** maximizes write speed at the risk of losing unflushed memory.
- On database updates, write to the database first and **delete** (`DEL`) the cache key rather than
  overwriting it.

**Your app now reads and updates Redis cleanly.** Next, lesson 6.3 covers what happens when cache
memory fills up or a hot key expires during a traffic spike.
