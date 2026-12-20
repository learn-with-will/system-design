---
lesson: cache-patterns
number: "6.2"
title: "Cache reading and writing patterns"
next: { number: "6.3", title: "Eviction, TTL and cache invalidation" }
url: https://learn-with-will.github.io/system-design/lesson/cache-patterns
---

# Script: Cache reading and writing patterns

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Two copies, ==two== practical questions

**Say:** Once a book lives in both Redis and PostgreSQL, two questions follow. What happens when a book is missing from Redis? And when a price changes, which store do you update?

**Show:** `BOOKSHELF APP` card linked to `REDIS CACHE` and `POSTGRESQL`, with two question chips below: `MISSING ON READ?` and `PRICE UPDATE SYNC?`.

## Scene 2: Cache-Aside reads
*Source: Reading patterns: Cache-Aside and Read-Through (key idea, definition)*

**Headline:** ==Cache-Aside== is the industry default

**Say:** Cache-Aside is the industry default for reading through a cache. Application code checks Redis first, queries PostgreSQL on a miss, and writes the result back. Even if Redis restarts, your app stays resilient.

**Show:** `BOOKSHELF APP` branching to `REDIS CACHE` (`Check first · Write on miss`, green) and `POSTGRESQL` (`Query on miss`, blue), with bottom chip `APP STAYS RESILIENT IF REDIS FAILS`.

## Scene 3: A Cache-Aside miss
*Source: Reading patterns: Cache-Aside and Read-Through (sequence diagram); Try it (Step 1)*

**Headline:** Stepping through a ==Cache-Aside== miss

**Say:** Follow a Cache-Aside miss for book forty-two. The app checks Redis and gets null. It falls back to PostgreSQL for the fresh book row, then saves a JSON copy with a one-hour time to live.

**Show:** `BOOKSHELF APP`, `REDIS CACHE`, and `POSTGRESQL` cards connected in sequence: `GET book:42 → null (MISS)`, `SELECT books id = 42 → $24.00`, and `SET book:42 EX 3600 (1-hour TTL)`.

## Scene 4: Cache hits and Read-Through
*Source: Reading patterns: Cache-Aside and Read-Through (Read-Through); Try it (note 1)*

**Headline:** Cache-Aside versus ==Read-Through== caching

**Say:** The next reader hits Redis in under one millisecond without touching PostgreSQL. In Read-Through caching, a cache plugin fetches missing rows automatically. That simplifies app code, but couples your cache closely to database tables.

**Show:** Left teal card `CACHE-ASIDE` (`< 1 ms Redis hit · Pre-built JSON · Smooth DB fallback`, check badge) versus right blue outline card `READ-THROUGH` (`App talks only to cache · Plugin queries DB`), with amber chip `COUPLES CACHE TO DB TABLES`.

## Scene 5: Write patterns overview
*Source: Writing patterns: Write-Through, Write-Around, and Write-Back (key idea)*

**Headline:** Write patterns trade speed, ==freshness==, safety

**Say:** Updating data brings harder trade-offs. Write patterns trade write speed against freshness and crash safety. You can pick Write-Through, Write-Around, or Write-Back depending on how reads, writes, and crashes behave.

**Show:** Top card `WRITE PATTERNS` (`Speed · Freshness · Crash safety`) branching to three outline cards: `WRITE-THROUGH`, `WRITE-AROUND`, and `WRITE-BACK`.

## Scene 6: Write-Through
*Source: Writing patterns: Write-Through, Write-Around, and Write-Back (Write-Through definition and table)*

**Headline:** ==Write-Through== updates cache and database together

**Say:** Write-Through writes synchronously to both the cache and database before returning success. Every update makes two writes, so writes are slower, yet stale read risk stays very low with no crash data loss.

**Show:** `BOOKSHELF APP` writing synchronously with dual arrows to `REDIS CACHE` and `POSTGRESQL`, plus three chips underneath: `SLOWER · TWO WRITES`, `VERY LOW STALE RISK`, and `NO DATA LOSS`.

## Scene 7: Write-Around
*Source: Writing patterns: Write-Through, Write-Around, and Write-Back (Write-Around definition, table, receipts)*

**Headline:** ==Write-Around== keeps rare writes out

**Say:** Write-Around writes straight to PostgreSQL and deletes any stale cache key, so Redis fills only on future reads. It avoids wasting RAM on items written once and rarely read, such as old receipts.

**Show:** `BOOKSHELF APP` -> solid arrow `1. WRITE TO DB` -> `POSTGRESQL` (check badge) and dashed arrow `2. DEL STALE KEY` -> `REDIS CACHE`; bottom chip `AVOIDS WASTING RAM · OLD RECEIPTS`.

## Scene 8: Write-Back
*Source: Writing patterns: Write-Through, Write-Around, and Write-Back (Write-Back definition, table, counters vs orders)*

**Headline:** ==Write-Back== trades crash safety for speed

**Say:** Write-Back writes to RAM immediately and flushes batched updates to PostgreSQL asynchronously. That RAM speed fits high-volume counters like page views where losing a few seconds is fine. Never use Write-Back for paid BookShelf orders.

**Show:** `BOOKSHELF APP` -> `REDIS CACHE` (`RAM speed`) -> dashed arrow `ASYNC BATCH FLUSH` -> `POSTGRESQL`; below: green chip `PAGE VIEW COUNTERS` versus red alert card `PAID BOOKSHELF ORDERS` (`Unflushed RAM lost on crash`, x badge).

## Scene 9: Delete vs overwrite myth
*Source: You might think / Actually*

**Headline:** ==Delete== the cache key, never overwrite

**Say:** You might think overwriting Redis on a price update is faster than deleting the key. Actually, deleting is safer. If two price updates race, an older update finishing second overwrites Redis with a stale price.

**Show:** Label `YOU MIGHT THINK` + struck-through slate card `"Overwrite Redis with SET on price update"`. Below: left amber/red card `RACING SET UPDATES` (`Older update finishes second → Stale price`, x badge) versus right green card `DEL book:42` (`Next read reloads from PostgreSQL`, check badge).

## Scene 10: Database first, then delete
*Source: Try it (Step 2, notes 3 and 4); Common mistakes (second item)*

**Headline:** Update ==PostgreSQL== first, then delete Redis

**Say:** Always update PostgreSQL first, then delete the cache key so the next read reloads cleanly. If you delete Redis before updating PostgreSQL, a reader arriving in between immediately re-caches the old price.

**Show:** Top green row (`SAFE ORDER`): `1. UPDATE POSTGRESQL` -> `2. DEL REDIS KEY` (check badge); bottom red row (`RACE WINDOW`): `DEL FIRST` -> `READER RE-CACHES OLD PRICE` -> `UPDATE DB` (x badge).

## Scene 11: Cold caches and warming
*Source: Cold caches and cache warming; Common mistakes (third item)*

**Headline:** ==Warm== a cold cache before traffic

**Say:** A fresh Redis instance boots with empty memory, a cold cache where the first wave of readers all miss at once. Before big sales or cluster swaps, teams pre-load the top twenty percent most popular books.

**Show:** Left red/amber flow `COLD REDIS CACHE` (`Empty memory · First wave misses`) -> `POSTGRESQL FLOODED`; right green flow `CACHE WARMING SCRIPT` -> `REDIS` (`Pre-loads top 20% popular books`, check badge); bottom chip `BEFORE BIG SALES & CLUSTER SWAPS`.

## Scene 12: Common mistakes
*Source: Common mistakes*

**Headline:** Common cache pattern ==mistakes== to avoid

**Say:** Avoid these costly mistakes. Never use Write-Back for orders or billing, where a reboot wipes unflushed writes. Never delete the cache before the database update. And never skip cache warming before switching clusters.

**Show:** Three rows with red x-badges on the left and consequence on the right: `WRITE-BACK FOR BILLING` -> `Reboot wipes unflushed writes`; `DEL BEFORE DB UPDATE` -> `Reader re-caches old price`; `SKIPPING CACHE WARMING` -> `Cold misses flood PostgreSQL`.

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Read and update ==Redis== cleanly

**Say:** Your app now reads and updates Redis cleanly. Next, lesson 6.3 covers what happens when cache memory fills up or a hot key expires during a traffic spike.

**Show:** Recap checklist ticks in:
- `CACHE-ASIDE FOR RESILIENT READS`
- `WRITE-THROUGH, AROUND, OR BACK`
- `UPDATE DB FIRST, THEN DEL KEY`

Then end card: `Next · 6.3 Eviction, TTL and cache invalidation` and `learn-with-will.github.io/system-design`.
