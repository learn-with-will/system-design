---
lesson: cache-eviction-and-invalidation
number: "6.3"
title: "Eviction, TTL and cache invalidation"
next: { number: "6.4", title: "Workshop: scaling the bookstore catalog" }
url: https://learn-with-will.github.io/system-design/lesson/cache-eviction-and-invalidation
---

# Script: Eviction, TTL and cache invalidation

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Finite ==cache RAM== meets expiring keys

**Say:** BookShelf's Redis server has 16 gigabytes of RAM, not infinite memory. Which old keys get dropped when RAM fills up, and how do you stop one expiring bestseller from flooding PostgreSQL?

**Show:** `REDIS CACHE` (`16 GB RAM · Finite memory`) linked to two amber question cards: `1. RAM FILLS UP` (`Which old keys get dropped?`) and `2. VIRAL KEY EXPIRES` (`Flood of identical SQL queries?`).

## Scene 2: Passive and active TTL expiration
*Source: TTL expiration and jitter (key idea, bullet list)*

**Headline:** Redis clears ==expired== keys two ways

**Say:** Every cache entry needs a time to live, and Redis clears expired keys two ways. Passive expiration deletes a key on read and returns null. Active expiration samples keys in the background.

**Show:** Top chip `EVERY CACHE ENTRY NEEDS A TTL`. Side-by-side outline cards: `PASSIVE EXPIRATION` (cyan, `On client read · Deletes key · Returns null`) and `ACTIVE EXPIRATION` (blue, `Background loop · Samples TTL keys · Frees memory`).

## Scene 3: Synchronized expiry and TTL jitter
*Source: TTL expiration and jitter (midnight example, jitter fix)*

**Headline:** Add random ==TTL jitter== to spread expiry

**Say:** Warm 100,000 book pages at midnight with a 3,600-second expiration, and at 1 a.m. all 100,000 expire together and slam PostgreSQL. Add zero to 300 seconds of jitter to spread expiry across five minutes.

**Show:** Top row: `100,000 KEYS WARMED` (`Identical 3,600s TTL · Expire 1:00 a.m.`) -> pulsing red arrow -> `POSTGRESQL` (alert red, `Slammed at 1:00:00 a.m.`, x badge). Bottom row: `TTL JITTER` (`3,600 + random(0, 300)s`) -> green arrow -> `POSTGRESQL` (`Smooth load across 5 minutes`, check badge).

## Scene 4: Eviction policies: LRU and LFU
*Source: Eviction policies (definition, table rows 1–2)*

**Headline:** Compare ==LRU== and LFU eviction

**Say:** When memory hits its limit, an eviction policy picks which keys to delete. Least Recently Used drops the longest-unread key, adapting fast to trends. Least Frequently Used drops the lowest access count, protecting steady bestsellers.

**Show:** Top chip `MAXMEMORY REACHED · EVICTION POLICY`. Side-by-side cards: `LRU · LEAST RECENTLY USED` (teal, `Drops longest unread · Adapts fast to trends`) + amber chip `WATCH OUT: BIG BATCH SCANS`; `LFU · LEAST FREQUENTLY USED` (blue, `Drops lowest access count · Protects bestsellers`) + amber chip `WATCH OUT: OLD HOT KEYS LINGER`.

## Scene 5: FIFO and noeviction
*Source: Eviction policies (table rows 3–4)*

**Headline:** ==FIFO== and noeviction carry trade-offs

**Say:** First in, first out drops the oldest inserted key with minimal bookkeeping, yet evicts popular books that loaded early. No-eviction deletes nothing to protect critical data, so writes fail once RAM hits 100 percent.

**Show:** Side-by-side outline cards: `FIFO · FIRST IN, FIRST OUT` (amber, `Drops oldest inserted key · Minimal bookkeeping`) + amber chip `EVICTS POPULAR BOOKS LOADED EARLY`; `NOEVICTION` (red, `Evicts nothing · Protects critical data`) + red chip `WRITES FAIL AT 100% RAM`.

## Scene 6: Tracing LRU step by step
*Source: Eviction policies (3-slot LRU trace)*

**Headline:** Tracing ==LRU== on a 3-slot cache

**Say:** Trace Least Recently Used on a 3-slot cache. Reading Books A, B, and C fills the cache. Reading Book A again makes it most recent. When Book D arrives, Book B is evicted.

**Show:** 3-slot cache strip (`MOST RECENT` -> `LEAST RECENT`) stepping cleanly through `[C, B, A]` -> `[A, C, B]` -> `[D, A, C]` with `BOOK B` ejected right (`LEAST RECENT · EVICTED`, struck through, x badge) and step chips across the top.

## Scene 7: Configuring Redis LRU
*Source: Eviction policies (redis.conf, allkeys-lru vs volatile-lru, approximated LRU)*

**Headline:** Configure ==maxmemory== and approximated LRU

**Say:** In Redis, pick all-keys L-R-U for a pure cache, or volatile L-R-U when non-expiring keys share the server. Redis uses approximated L-R-U, sampling 5 random keys by default and dropping the oldest.

**Show:** Top chip `redis.conf · maxmemory 16gb`. Side-by-side cards: `ALLKEYS-LRU` (teal, `Pure cache instances`, check badge) vs `VOLATILE-LRU` (blue, `Protects non-expiring keys`, check badge). Bottom green outline card: `APPROXIMATED LRU` (`Samples 5 random keys by default · Drops oldest · Avoids huge linked list`).

## Scene 8: Cache stampedes (thundering herds)
*Source: Cache stampedes (key idea, definition, bestseller example)*

**Headline:** One expired hot key triggers a ==stampede==

**Say:** A cache stampede hits when an expired hot key draws concurrent misses. BookShelf's bestseller takes 5,000 reads per second. When it expires at 2 p.m., 250 misses inside 50 milliseconds slam PostgreSQL simultaneously.

**Show:** `FRONT-PAGE BESTSELLER` (`5,000 reads/s · Expires 2:00 p.m.`, amber) -> `REDIS CACHE` (`Key expired · 50 ms window`, red outline, x badge) -> pulsing red arrow -> `POSTGRESQL` (turns red alert), plus red `Counter` ticking `1` -> `250` (`IDENTICAL SQL QUERIES`).

## Scene 9: Defense 1 — Mutex locking
*Source: Cache stampedes (flow diagram, defense 1)*

**Headline:** A ==mutex lock== lets one request rebuild

**Say:** Single-flight mutex locking lets one reader rebuild the key. The first request grabs a 5-second lock for book 42, queries PostgreSQL, and refills Redis. The other 249 pause 50 milliseconds and retry.

**Show:** Lesson's exact flow diagram: `250 MISSED READS` -> `REDIS LOCK` (`SET lock:book:42 1 NX EX 5`, teal) branching to `1 WINNING REQUEST` (green, `Queries DB & refills Redis`) -> `POSTGRESQL` (blue, `1 query, not 250`, check badge), and `249 WAITING REQUESTS` (amber, `Pause 50 ms & retry Redis`). Bottom chip: `ALWAYS SET EX TIMEOUT SO CRASHED WORKERS NEVER LOCK FOREVER`.

## Scene 10: Defense 2 — Early background refresh
*Source: Cache stampedes (defense 2)*

**Headline:** Refresh hot keys ==before== they expire

**Say:** A second defense is probabilistic early expiration or background refresh. A worker refreshes hot keys shortly before their time to live hits zero, so readers never meet an expired key.

**Show:** Top TTL bar with early-refresh trigger before `0`. Below: `BACKGROUND WORKER` -> `RESET TTL` -> `REDIS HOT KEY` (`Stays warm · Never hits 0`, green, check badge) <- `ALWAYS HIT` <- `READERS` (`Never see expired key`, cyan). Bottom green chip: `PROBABILISTIC EARLY EXPIRATION · ZERO STAMPEDES`.

## Scene 11: The tiny-TTL myth
*Source: You might think / Actually*

**Headline:** A ==5-second TTL== invites repeated stampedes

**Say:** You might think a 5-second time to live keeps data fresher with no downside. Actually, it risks stampedes twelve times every minute. Prefer longer expirations with explicit delete invalidation plus mutex locking.

**Show:** `YOU MIGHT THINK` + struck-through slate card `"A 5-second TTL keeps data fresher with no downside"`. Below: left amber/red card `5-SECOND TTL ON HOT KEY` (`12 misses & stampede risks / min`, x badge) vs right green card `LONGER TTL + DEL + MUTEX` (`Explicit DEL on writes · Mutex lock on misses`, check badge).

## Scene 12: Common mistakes
*Source: Common mistakes*

**Headline:** Three cache ==invalidation== mistakes to avoid

**Say:** Avoid three common mistakes. Never set identical expirations on batch-loaded keys without jitter. Never run all-keys L-R-U on Redis shared with durable locks. And never omit lock timeouts, or a crashed worker hangs every reader.

**Show:** Three red x-badge rows linked to fix/consequence: `IDENTICAL BATCH TTLS` -> `Add random jitter to spread expiry` (green); `ALLKEYS-LRU ON SHARED REDIS` -> `Use volatile-lru or separate instance` (green); `MUTEX LOCK WITH NO TIMEOUT` -> `Crashed worker hangs every reader` (amber).

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Foundations done: next, ==Design Workshop==

**Say:** You now have every foundation block from requirements through caching. Next, lesson 6.4 puts Chapters 1 through 6 together in your first end-to-end Design Workshop for BookShelf's catalog.

**Show:** Recap checklist (`TTL + RANDOM JITTER`, `LRU / LFU + VOLATILE-LRU`, `MUTEX LOCKS (SET NX EX) OR EARLY REFRESH`), end card `Next · 6.4 Workshop: scaling the bookstore catalog`, and URL `learn-with-will.github.io/system-design`.
