---
slug: caching-fundamentals
title: "Caching fundamentals and tiers"
topic: caching
kind: concept
summary: "Speed up reads and protect databases using a five-tier caching hierarchy, measured by cache hit ratio."
goal: "Explain the five caching tiers from browser to Redis, compute cache hit ratio, and spot local cache coherency traps."
requires: [choosing-a-database]
youtube: RlEXTUPHpSI
youtubeLength: "3:16"
aliases: [caching-fundamentals-and-tiers]
tags: [caching, redis, performance, architecture, hit-ratio]
related: [cache-patterns, cache-eviction-and-invalidation, content-delivery-networks, workshop-scaling-the-catalog]
---
## Why you need it

> **Key idea:** Reading from memory is roughly **1,000× faster** than hitting disk, so a well-placed
> cache shields your database from 90%+ of read traffic.

In Chapter 2, you saw that BookShelf serves `2,000` catalog reads for every `1` order. Reading the
same bestseller's title, author, and price from PostgreSQL thousands of times per minute wastes CPU
and slows down checkout queries sharing that same database.

Caching exploits **locality**: a book viewed right now is very likely to be viewed again in the
next minute. Keeping temporary copies in fast memory lets BookShelf serve popular pages in under a
millisecond.

## The five tiers of caching

> **Key idea:** Requests pass through **multiple cache layers** from the reader's laptop down to
> your data center before touching the database.

```flow
browser: 1. Browser | 0 ms (on device) @neutral
cdn: 2. Edge CDN | ~8 ms (nearby PoP) @blue
proxy: 3. HTTP proxy | NGINX / gateway @blue
app: 4. Local app RAM | inside one server @primary
redis: 5. Shared cache | Redis / Memcached @green
db: PostgreSQL | source of truth @amber
browser -> cdn
cdn -> proxy
proxy -> app
app -> redis
redis -> db
```

| Tier | Where it lives | Typical speed | Best used for |
|---|---|---|---|
| **Browser cache** | Reader's device | `0 ms` (no network) | Cover images, CSS, JS, static pages |
| **Edge CDN** | Nearest global PoP | `5–15 ms` | Public images and shared catalog pages |
| **HTTP proxy** | Edge of your data center | `1–5 ms` | Shared HTTP API responses |
| **Local in-process RAM** | Inside each app server | `< 0.1 ms` | Tiny, rarely changing config or feature flags |
| **Distributed cache** | Shared Redis or Memcached | `0.5–1 ms` | Book metadata, sessions, carts shared by all servers |

Local in-process caches are blazing fast, but they create **coherency** headaches. If Server A
updates book #42's price in its own memory, Server B still holds the old price. A **distributed
cache** like Redis gives every BookShelf server one shared memory tier.

## Measuring effectiveness: cache hit ratio

> **Key idea:** **Cache hit ratio** shows what share of reads your cache absorbs before they reach
> the database.

> **Cache hit ratio:** the fraction of lookups found in the cache: `hits / (hits + misses)`.

You can inspect Redis hit statistics directly with `redis-cli`:

```bash
redis-cli info stats
# keyspace_hits: 9548201
# keyspace_misses: 481204
# Hit ratio = 9,548,201 / (9,548,201 + 481,204) = 95.2%
```

A `95%` hit ratio means 19 out of 20 reads never touch PostgreSQL. Still, check the **miss
volume** at peak load: a `5%` miss rate on `10,000 QPS` still sends `500 QPS` to your database!

> **You might think:** Adding Redis lets you ignore slow SQL queries and missing indexes.
>
> **Actually:** Caching speeds up repeated reads, not broken queries. If a book query takes 8
> seconds without a cache, every cold start or cache miss will still choke your database.

## Common mistakes

- **Caching keys with no TTL.** Without an expiration time, forgotten entries pile up until the
  cache runs out of memory or serves months-old prices.
- **Putting user-specific data in a shared public cache.** Always isolate per-user keys by user ID
  and mark private HTTP responses `Cache-Control: private`.
- **Ignoring the miss traffic rate.** Always verify that your database can survive the peak miss
  rate — and a brief spike if the cache restarts empty.

## Recap

- Caching copies hot data into fast memory to cut latency and relieve database read load.
- Web apps cache across five tiers: browser, CDN, HTTP proxy, local app RAM, and a shared
  distributed cache like Redis.
- **Cache hit ratio** (`hits / (hits + misses)`) tracks efficiency, but always size your database
  for peak cache misses too.
- Fix slow database queries and indexes first; a cache amplifies a healthy database rather than
  rescuing a broken one.

**You now know where caches sit in the stack.** Next, lesson 6.2 shows how your application code
coordinates reads and writes between Redis and PostgreSQL.
