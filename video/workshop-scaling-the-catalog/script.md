---
lesson: workshop-scaling-the-catalog
number: "6.4"
title: "Workshop: scaling the bookstore catalog"
next: { number: "7.1", title: "Vertical and horizontal scaling" }
url: https://learn-with-will.github.io/system-design/lesson/workshop-scaling-the-catalog
---

# Script: Workshop: scaling the bookstore catalog

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: What you'll build (key idea, intro)*

**Headline:** Design BookShelf's ==catalog== from scratch

**Say:** BookShelf is preparing for a major author launch. We combine Chapters 1 through 6 to design the Book Catalog service so one PostgreSQL database handles thousands of reads per second.

**Show:** Central `BOOKSHELF CATALOG` (`Major author launch`) connected to four pillar chips (`CAPACITY MATH`, `CDN EDGE CACHING`, `CLEAN SQL`, `REDIS CACHE-ASIDE`) and bottom chip `1 POSTGRESQL NODE · THOUSANDS OF READS/S`.

## Scene 2: Scale targets and constraints
*Source: What you'll build (Target scale & constraints)*

**Headline:** Start from ==scale== targets and limits

**Say:** Start with the targets: five million daily active users, twenty reads per user daily, and one hundred thousand books. Plan for three times peak, P 99 under 150 milliseconds, 99.9 percent availability, and four engineers.

**Show:** 2×3 grid of 6 constraint cards: `5,000,000 DAU` (`20 reads / user / day`), `100,000 BOOKS` (`4 KB JSON · 150 KB cover`), `3× PEAK` (`Traffic multiplier`), `p99 < 150 ms` (`Book page load`), `99.9%` (`Availability goal`), `4 ENGINEERS` (`Simple to operate`).

## Scene 3: Traffic math
*Source: Solution 1 (Capacity estimation — Traffic); Check your work (item 1)*

**Headline:** Size for ==3,472== peak QPS, not average

**Say:** Five million users times twenty reads gives one hundred million daily reads. Divide by 86,400 seconds for 1,157 average QPS. Multiply by three to reach 3,472 peak queries per second.

**Show:** Top math chain `5,000,000 × 20` (`100,000,000 reads/day`) -> `÷ 86,400 s` (`~1,157 avg QPS`) -> `× 3 PEAK`; below, teal Counter climbing from `1157` to `3472` (`PEAK READ QPS`).

## Scene 4: Cover image bandwidth
*Source: Solution 1 (Cover image bandwidth); Check your work (item 2)*

**Headline:** Multiply bytes by ==8== to spot 4.17 Gbps

**Say:** At 150 kilobytes per cover, 3,472 peak reads hit 521 megabytes per second. Multiply by eight for bits: bandwidth exceeds 4.17 gigabits per second, making object storage and a CDN mandatory.

**Show:** Top chain `3,472 QPS × 150 KB` -> `~521 MB/s` -> `× 8 BITS` -> amber/red alert card `~4.17 Gbps` (`Peak cover egress`). Bottom green card `OBJECT STORAGE + CDN` (`Mandatory offload`, check badge).

## Scene 5: Storage and hot cache memory
*Source: Solution 1 (Storage & hot cache memory); Check your work (item 3)*

**Headline:** Hot catalog metadata fits in ==80 MB==

**Say:** One hundred thousand covers take 15 gigabytes, or 45 with three copies. The hot twenty percent, twenty thousand records at four kilobytes, needs only 80 megabytes in a 2 to 4 gigabyte Redis node.

**Show:** Left blue card `COVER STORAGE` (`100,000 × 150 KB = 15 GB · 45 GB with 3× copies`); right green card `HOT 20% METADATA RAM` (`20,000 × 4 KB = 80 MB`, check badge) + bottom chip `PROVISION 2–4 GB REDIS`.

## Scene 6: Cache hit ratio saves PostgreSQL
*Source: Solution 1 (DB load at 95% hit); Check your work (item 4); Recap*

**Headline:** A ==95%== hit ratio cuts DB load

**Say:** With a 95 percent Redis hit ratio, only 5 percent of peak reads miss. That cuts PostgreSQL traffic from 3,472 down to 174 QPS, under 200 and easy for one database node.

**Show:** Top `3,472 PEAK QPS` splitting to green `REDIS CACHE` (`95% hits`) and blue `POSTGRESQL` (`5% misses`); below, green Counter counting down from `3472` to `174` (`POSTGRESQL QPS`) + chip `UNDER 200 QPS · 1 POSTGRESQL NODE`.

## Scene 7: High-level architecture
*Source: Solution 2 (High-level architecture); Steps 2–3*

**Headline:** Two clean paths split ==images== and JSON

**Say:** Two clean paths split the traffic. Readers load 150-kilobyte covers from an edge CDN and origin shield backed by object storage. Book detail API calls hit the BookShelf API, Redis Cache-Aside, and PostgreSQL.

**Show:** The lesson's flow diagram: left `READER BROWSER` (`Tokyo · NY · London`); upper row -> `EDGE CDN + SHIELD` (`150 KB covers`, blue) -> `OBJECT STORAGE` (`15 GB covers`, blue); lower row -> `BOOKSHELF API` (`REST + cursor pagination`, teal) branching to `REDIS CACHE` (`95%+ hits · allkeys-lru`, green) and `POSTGRESQL` (`Source of truth · ~174 QPS`, amber).

## Scene 8: REST API and cursor pagination
*Source: Steps 3–4; Solution 3 (API contract); Check your work (item 5)*

**Headline:** Browse catalogs with ==cursor== pagination, not OFFSET

**Say:** For catalog browsing, expose a clean REST listing endpoint using cursor pagination with a unique tie-breaker instead of offset. Individual book lookups call the details endpoint backed by Redis and PostgreSQL.

**Show:** Top green/teal card `GET /api/v1/books?limit=20&cursor=...` (`Cursor pagination · Unique tie-breaker`, check badge) beside struck-through red card `OFFSET PAGINATION` (x badge). Bottom blue card `GET /api/v1/books/{id}` (`Book details via Cache-Aside + PostgreSQL`).

## Scene 9: PostgreSQL schema and composite index
*Source: Step 4; Solution 3 (SQL schema); Recap*

**Headline:** Pair ==JSONB== attributes with a composite index

**Say:** PostgreSQL's books table holds core columns like title, positive price in cents, and cover URL, plus JSON B for extra format attributes. A composite index on creation time and ID keeps cursor queries fast.

**Show:** Left blue card `BOOKS TABLE (POSTGRESQL)` (`id · title · price_cents > 0 · cover_url · created_at`) linked to teal card `ATTRIBUTES · JSONB` (`Extra format attributes`) and green card `COMPOSITE INDEX` (`created_at DESC, id DESC`, check badge).

## Scene 10: Cover image caching
*Source: Solution 4 (Cover images); Check your work (item 5)*

**Headline:** ==Content-hashed== covers cache for a year

**Say:** Give cover images content-hashed filenames and serve them from object storage behind a CDN with a one-year immutable cache header and an origin shield.

**Show:** Flow `book-42.a8f1c2.webp` (`Content-hashed filename`, teal) -> `OBJECT STORAGE + SHIELD` (`15 GB covers`, blue) -> `EDGE CDN` (`public, max-age=31536000, immutable`, green, check badge).

## Scene 11: Redis Cache-Aside and TTL jitter
*Source: Solution 4 (Book metadata); Step 5; Check your work (item 5)*

**Headline:** Add ==TTL jitter== to avoid synchronized expiry

**Say:** Cache book metadata in Redis with a time to live of 3,600 seconds plus random jitter from zero to 300 seconds. Jitter prevents synchronized expiry, while least-recently-used eviction keeps hot books cached.

**Show:** Top green card `REDIS · book:{id}` (`Cache-Aside metadata`) branching to two cards: `TTL = 3600 + RANDOM(0, 300) s` (`Jitter stops synchronized expiry`, teal, check badge) and `ALLKEYS-LRU EVICTION` (`Keeps hot books in RAM`, blue).

## Scene 12: Price updates with Write-Around
*Source: Step 5; Solution 4 (Price updates); Recap*

**Headline:** Update ==PostgreSQL== first, then delete Redis

**Say:** For price updates, use Write-Around: commit the book update in PostgreSQL first, then delete the Redis key. The next read reloads the fresh price cleanly.

**Show:** Left-to-right flow `BOOKSHELF API` -> (`1. COMMIT UPDATE`) -> `POSTGRESQL` (`Source of truth updated`, blue, check badge) -> (`2. DEL book:{id}`) -> `REDIS CACHE` (`Stale key removed`, green, check badge) + bottom chip `WRITE-AROUND · NEXT READ RELOADS FRESH PRICE`.

## Scene 13: Viral launch stampede protection
*Source: Step 5; Solution 4 (Viral launch protection); Check your work (item 5)*

**Headline:** Guard hot misses with a ==mutex== lock

**Say:** If a bestseller's key expires mid-spike during the launch, wrap misses in a short five-second Redis mutex lock. Only one request queries PostgreSQL, stopping a stampede.

**Show:** Left amber/red card `VIRAL LAUNCH SPIKE` (`Bestseller key expires`, high-rate packets) -> central green card `REDIS MUTEX LOCK` (`SET lock:book:{id} 1 NX EX 5`, check badge) -> single arrow `ONLY 1 REQUEST` -> `POSTGRESQL` (`Protected from stampede`, blue, check badge).

## Scene 14: Close
*Source: Recap; closing line*

**Headline:** Chapter 6 complete: next, ==scaling== servers

**Say:** You have finished Chapter 6. Next, Chapter 7 spreads BookShelf's application traffic safely across multiple servers with automatic failover and health checks, starting with lesson 7.1.

**Show:** Recap checklist ticks in:
- `4.17 GBPS COVERS → CDN · 80 MB HOT JSON → REDIS`
- `95% CACHE HITS CUT DB LOAD TO ~174 QPS`
- `POSTGRESQL + JITTER + WRITE-AROUND + MUTEX LOCKS`

Then end card `Next · 7.1 Vertical and horizontal scaling` and `learn-with-will.github.io/system-design`.
