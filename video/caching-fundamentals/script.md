---
lesson: caching-fundamentals
number: "6.1"
title: "Caching fundamentals and tiers"
next: { number: "6.2", title: "Cache reading and writing patterns" }
url: https://learn-with-will.github.io/system-design/lesson/caching-fundamentals
---

# Script: Caching fundamentals and tiers

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Popular ==reads== hammer your database

**Say:** BookShelf serves 2,000 catalog reads for every 1 order. Reading the same bestseller's title, author, and price from PostgreSQL wastes CPU and slows down checkout queries sharing that database.

**Show:** Left card `BOOKSHELF CATALOG` (`2,000 reads : 1 order`, cyan) -> pulsing amber arrow (`REPEATED BESTSELLER READS`) -> right card `POSTGRESQL` (amber -> red alert, `Wastes CPU · Slows checkout`), bottom red chip `TITLE · AUTHOR · PRICE READ REPEATEDLY`.

## Scene 2: Memory speed and locality
*Source: Why you need it (key idea, paragraph 2)*

**Headline:** Memory is ==1,000×== faster than disk

**Say:** Reading from memory is roughly 1,000 times faster than disk, shielding your database from over 90 percent of reads. Caching exploits locality: a book viewed now will likely be viewed again soon, serving popular pages in under a millisecond.

**Show:** Side-by-side cards `FAST MEMORY` (green, `< 1 ms`, check badge) vs `DISK` (amber, `1,000× slower`), green progress bar `90%+ READ TRAFFIC SHIELDED`, bottom teal chip `LOCALITY · VIEWED NOW → VIEWED AGAIN SOON`.

## Scene 3: The five-tier hierarchy
*Source: The five tiers of caching (key idea, flow diagram)*

**Headline:** Requests pass through ==five== cache tiers

**Say:** Requests pass through five cache layers from the reader's laptop down to your data center before touching PostgreSQL: browser, edge CDN, HTTP proxy, local app RAM, and a shared cache.

**Show:** Two-row connected flow of 5 cache cards into PostgreSQL: top row `1. BROWSER` (slate) -> `2. EDGE CDN` (blue) -> `3. HTTP PROXY` (blue); bottom row `4. LOCAL RAM` (teal) -> `5. SHARED CACHE` (green) -> `POSTGRESQL` (amber, `Source of truth`), with bottom chip `READER'S LAPTOP → DATA CENTER`.

## Scene 4: Browser and Edge CDN
*Source: The five tiers of caching (flow diagram, table rows 1–2)*

**Headline:** ==Browser== and CDN stop traffic earliest

**Say:** Tier 1 is the browser cache on the reader's device: zero milliseconds, no network, holding cover images, CSS, JavaScript, and static pages. Tier 2 is the edge CDN at a nearby edge pop, answering in 5 to 15 milliseconds.

**Show:** Two side-by-side outline cards: `1. BROWSER CACHE` (cyan, `Reader's device · Cover images, CSS, JS, static pages`) + chip `0 MS · NO NETWORK`; `2. EDGE CDN` (blue, `Nearest global PoP · Public images & catalog pages`) + chip `5–15 MS (~8 MS NEARBY POP)`.

## Scene 5: HTTP proxy
*Source: The five tiers of caching (flow diagram, table row 3)*

**Headline:** ==HTTP proxies== cache shared API responses

**Say:** Tier 3 is an HTTP proxy or gateway at your data center edge. Answering in 1 to 5 milliseconds, it serves shared HTTP API responses directly.

**Show:** `READERS` (slate) -> `3. HTTP PROXY` (blue solid, `NGINX / gateway · Edge of data center`, check badge) -> dimmed `APP SERVERS` (slate). Bottom chips: `1–5 MS` (blue) and `SHARED HTTP API RESPONSES` (teal).

## Scene 6: Local app RAM and coherency
*Source: The five tiers of caching (table row 4, paragraph after table)*

**Headline:** Local ==RAM== is fast but creates drift

**Say:** Tier 4 is local in-process RAM inside each app server, under 0.1 milliseconds for tiny, rarely changing config or feature flags. That creates coherency headaches: if Server A updates book forty-two's price, Server B still holds the old price.

**Show:** Top chip `4. LOCAL IN-PROCESS RAM · < 0.1 MS · CONFIG & FEATURE FLAGS`. Side-by-side: `SERVER A · LOCAL RAM` (teal, `Book #42 → NEW PRICE`) and `SERVER B · LOCAL RAM` (red outline, x badge, `Book #42 → OLD PRICE`). Bottom amber chip `COHERENCY HEADACHE ACROSS SERVERS`.

## Scene 7: Distributed cache (Redis)
*Source: The five tiers of caching (flow diagram, table row 5, paragraph after table)*

**Headline:** A ==distributed== cache shares one memory tier

**Say:** Tier 5 solves that with a distributed cache like Redis or Memcached in 0.5 to 1 millisecond. Every BookShelf server shares one memory tier for book metadata, sessions, and carts.

**Show:** `SERVER A` (cyan) and `SERVER B` (cyan) both linked to central solid green card `5. SHARED CACHE · REDIS / MEMCACHED` (`0.5–1 ms · One shared memory tier`, check badge), bottom chip `BOOK METADATA · SESSIONS · CARTS`.

## Scene 8: Cache hit ratio
*Source: Measuring effectiveness: cache hit ratio (key idea, definition, redis-cli example)*

**Headline:** Measure efficiency with ==cache hit ratio==

**Say:** Cache hit ratio tracks what share of reads your cache absorbs before hitting the database: hits divided by hits plus misses. Redis stats report those counters, and a 95 percent hit ratio keeps 19 of 20 reads off PostgreSQL.

**Show:** Top formula chip `HIT RATIO = HITS / (HITS + MISSES)` (teal). Left card `REDIS-CLI INFO STATS` (blue outline, `Hits: 9,548,201 · Misses: 481,204`) -> arrow -> right card `95.2% HIT RATIO` (green solid, check badge). Bottom teal chip `95% HIT RATIO → 19 OF 20 READS SKIP POSTGRESQL`.

## Scene 9: Peak miss traffic
*Source: Measuring effectiveness: cache hit ratio (last paragraph)*

**Headline:** Always size for ==peak miss== traffic

**Say:** Always check miss volume at peak load. Even with a 95 percent hit ratio, a 5 percent miss rate on 10,000 queries per second still sends 500 queries per second to PostgreSQL.

**Show:** `10,000 QPS` (cyan) -> `REDIS CACHE` (`95% hit · 5% miss`, green) -> amber arrow (`5% MISS RATE`) -> `POSTGRESQL` (amber warn) + Counter climbing to `500` (`QPS HITTING POSTGRESQL`).

## Scene 10: The slow-query myth
*Source: Measuring effectiveness (You might think / Actually)*

**Headline:** Caches do not fix ==slow SQL== queries

**Say:** You might think adding Redis lets you ignore slow SQL queries and missing indexes. Actually, caching speeds up repeated reads, not broken queries. If a book query takes 8 seconds without a cache, every cold start or cache miss still chokes your database.

**Show:** `YOU MIGHT THINK` label + struck-through slate card `"Adding Redis lets you ignore slow SQL & missing indexes"` (x badge). Below: `COLD START / CACHE MISS` (amber) -> arrow -> `8-SECOND BOOK QUERY` (red alert) -> `CHOKES POSTGRESQL` (red). Bottom green chip `FIX QUERIES & INDEXES FIRST`.

## Scene 11: Missing TTL and private data
*Source: Common mistakes (items 1 and 2)*

**Headline:** Set ==TTLs== and isolate private data

**Say:** Avoid two common traps. Caching keys with no expiration time fills memory and serves months-old prices. And never put user-specific data in a shared public cache: isolate keys by user ID and mark private responses Cache-Control private.

**Show:** Two mistake-to-fix rows: `KEYS WITH NO TTL` (red outline, x badge) -> `Fills memory · Serves months-old prices` (amber outline); `USER DATA IN SHARED CACHE` (red outline, x badge) -> `Isolate by user ID · Cache-Control: private` (green outline).

## Scene 12: Empty cache restart
*Source: Common mistakes (item 3); Recap*

**Headline:** Size databases for a ==cold== restart

**Say:** Finally, verify your database survives peak miss traffic plus a brief spike if the cache restarts empty. A cache amplifies a healthy database rather than rescuing a broken one.

**Show:** `CACHE RESTARTS EMPTY` (amber warn, `Brief miss spike`) -> arrow (`PEAK MISS TRAFFIC`) -> `HEALTHY POSTGRESQL` (teal solid, `Indexed & sized for misses`, check badge). Bottom green chip `AMPLIFIES A HEALTHY DATABASE`.

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Five tiers cut latency: next, ==cache patterns==

**Say:** You now know where caches sit in the stack. Next, lesson 6.2 shows how your application code coordinates reads and writes between Redis and PostgreSQL.

**Show:** Recap checklist (`FIVE TIERS: BROWSER TO REDIS`, `TRACK HIT RATIO & PEAK MISSES`, `FIX SLOW SQL QUERIES FIRST`), then end card `Next · 6.2 Cache reading and writing patterns` and `learn-with-will.github.io/system-design`.
