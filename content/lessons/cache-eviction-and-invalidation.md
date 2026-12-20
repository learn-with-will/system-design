---
slug: cache-eviction-and-invalidation
title: "Eviction, TTL and cache invalidation"
topic: caching
kind: concept
summary: "Manage finite RAM with LRU and LFU eviction policies, add TTL jitter, and stop thundering-herd cache stampedes."
goal: "Choose LRU or LFU eviction policies, prevent coordinated TTL expiry with jitter, and protect databases from cache stampedes."
requires: [cache-patterns]
youtube: ohewuf9UdWg
youtubeLength: "3:18"
aliases: [cache-eviction-and-ttl, cache-invalidation-and-stampedes]
tags: [caching, eviction, lru, lfu, ttl, cache-stampede]
related: [caching-fundamentals, cache-patterns, workshop-scaling-the-catalog]
---
## Why you need it

> **Key idea:** Cache memory is finite, and **the exact second a viral key expires** can knock over
> your database if hundreds of readers miss at once.

BookShelf's Redis server has `16 GB` of RAM, not infinite memory. Two questions come up right away:
which old keys get dropped when RAM fills up, and how do you keep a popular book's expiring key
from unleashing a flood of identical SQL queries?

## TTL expiration and jitter

> **Key idea:** Every cache entry needs a **TTL**, plus a small random **jitter** so millions of
> keys never expire at the same second.

Redis removes expired keys in two ways:

- **Passive expiration:** when a client reads an expired key, Redis deletes it and returns `null`.
- **Active expiration:** a background loop periodically samples keys with TTLs and deletes expired
  ones to free memory.

Suppose BookShelf warms `100,000` book pages at midnight with an identical `3600`-second TTL. At
1:00:00 a.m. sharp, all `100,000` keys expire together and slam PostgreSQL!

The simple fix is **TTL jitter**: add a small random offset (`3600 + random(0, 300)` seconds) so
expirations spread smoothly across five minutes.

## Eviction policies

> **Eviction policy:** the rule a cache uses to choose which keys to delete when memory reaches its
> limit (`maxmemory`).

| Policy | Drops which key? | Strength | Watch out for |
|---|---|---|---|
| **LRU** (Least Recently Used) | Longest time since last read | Adapts fast to shifting trends | One big batch scan can push out hot books |
| **LFU** (Least Frequently Used) | Lowest recent access count | Protects steady bestsellers from bursts | Old hot keys can linger if counters decay slowly |
| **FIFO** (First In, First Out) | Oldest inserted key | Minimal bookkeeping | Evicts popular books simply because they loaded early |
| **`noeviction`** | Evicts nothing; returns write errors | Protects critical data from silent loss | App writes fail once RAM hits 100% |

Trace **LRU** with a tiny 3-slot cache:

```text
1. Read [Book A]  -> [A]
2. Read [Book B]  -> [B, A]
3. Read [Book C]  -> [C, B, A]
4. Read [Book A]  -> [A, C, B]   (A moves back to most-recent)
5. Read [Book D]  -> [D, A, C]   (B evicted: least recently used)
```

In Redis, configure `maxmemory` and pick `allkeys-lru` for a pure cache, or `volatile-lru` if the
same Redis instance also holds non-expiring keys that must never be evicted:

```bash
# redis.conf
maxmemory 16gb
maxmemory-policy allkeys-lru
```

Redis uses **approximated LRU**: it samples a few random keys (5 by default) and drops the oldest
one. That avoids the memory cost of tracking a huge linked list across millions of keys.

## Cache stampedes (thundering herds)

> **Key idea:** When one hot key expires under heavy load, let **only one request** rebuild it
> while the rest wait or read a brief stale copy.

> **Cache stampede:** a surge where hundreds or thousands of concurrent requests miss on the exact
> same expired hot key and fire identical queries at the database simultaneously.

Imagine BookShelf's front-page bestseller receives `5,000` reads per second. At 2:00 p.m. its key
expires. Within 50 milliseconds, `250` concurrent requests miss Redis and launch `250` identical SQL
queries at PostgreSQL at once!

```flow
reqs: 250 Missed Requests | hot key just expired @neutral
lock: Redis Lock | SET lock:book:42 1 NX EX 5 @primary
winner: 1 Winning Request | queries DB & refills cache @green
waiters: 249 Waiting Requests | pause 50 ms & retry Redis @amber
db: PostgreSQL | sees 1 query, not 250 @blue
reqs -> lock
lock -> winner
lock -> waiters
winner -> db
```

Two proven defenses stop stampedes:

1. **Mutex locking (single-flight):** The first request acquires a short-lived lock (`SET
   lock:book:42 1 NX EX 5`). Only that winner queries PostgreSQL and refills Redis; the other 249
   wait briefly and read the fresh cache entry. Always set an `EX` timeout on the lock so a crashed
   worker never locks the key forever.
2. **Probabilistic early expiration / background refresh:** Refresh hot keys shortly *before* their
   TTL hits zero so readers never encounter an expired hot key at all.

> **You might think:** Setting a very short TTL like 5 seconds keeps data fresher with no downside.
>
> **Actually:** A tiny TTL on a hot key triggers cache misses and potential stampedes twelve times
> every minute. Prefer longer TTLs with explicit `DEL` invalidation on writes plus mutex locking on
> misses.

## Common mistakes

- **Setting identical TTLs on batch-loaded keys.** Always add random jitter so keys do not expire
  in a synchronized wave.
- **Using `allkeys-lru` on a Redis server shared with durable queues or locks.** Use `volatile-lru`
  or run a separate Redis instance for caches versus locks/sessions.
- **Creating a mutex lock without an expiration timeout.** If the lock holder crashes mid-query,
  every reader hangs until someone manually deletes the lock.

## Recap

- **TTL** limits staleness; adding **random jitter** prevents thousands of keys from expiring
  together.
- **LRU** evicts least recently used keys; **LFU** evicts least frequently used keys; configure
  `volatile-lru` when non-cache keys share Redis.
- A **cache stampede** happens when many concurrent requests miss on the same expired hot key.
- Defend against stampedes with **short-TTL mutex locks** (`SET NX EX`) or early background
  refresh.

**You now have every foundation block from requirements through caching.** Next, lesson 6.4 puts
Chapters 1–6 together in your first end-to-end Design Workshop for BookShelf's catalog.
