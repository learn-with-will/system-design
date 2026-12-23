---
lesson: workshop-url-shortener
number: "18.4"
title: "Workshop: URL shortener"
next: { number: "18.5", title: "Workshop: distributed rate limiter" }
url: https://learn-with-will.github.io/system-design/lesson/workshop-url-shortener
---

# Script: Workshop: URL shortener

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: What you'll build*

**Headline:** Design a ==100,000 RPS== global URL shortener

**Say:** In this capstone workshop, design a global U-R-L shortener from scratch. Handle 1,000 new U-R-Ls and 100,000 redirects per second—a 100 to 1 read-heavy workload. Keep redirect P-99 under 20 milliseconds, availability at 99.99 percent, 5-year retention, and zero duplicate codes.

**Show:** Three cards: `1,000 WRITES/SEC` (`7-char Base62 codes`, blue), `100,000 REDIRECTS/SEC` (`100:1 read-heavy`, teal), `SLOs` (`< 20 ms p99 · 99.99% · 5-yr`, green check).

## Scene 2: Capacity math — volume & storage
*Source: Solution 1 (Capacity estimation)*

**Headline:** ==78.84 terabytes== proves you must shard storage

**Say:** One thousand writes per second equals 31.536 billion U-R-Ls per year, or 157.7 billion over 5 years. At 500 bytes per row, 5-year storage hits 78.84 terabytes—exceeding one node and proving you must hash-shard by short code.

**Show:** Math flow: `1,000 / SEC` -> `31.536B / YEAR` -> `157.7B (5 YRS)` -> `78.84 TB TOTAL` (`500 B/row · Must hash-shard`, amber).

## Scene 3: Base62 key space & hot cache
*Source: Solution 1 (Capacity estimation)*

**Headline:** Seven Base62 characters last ==111 years==

**Say:** Six Base62 characters hold 56.8 billion codes, running out in under 2 years. Seven characters hold 3.52 trillion codes—lasting 111 years at 1,000 per second. The top 20 percent of hot reads—about 200 million links—need 100 gigabytes across a 6-shard Redis Cluster.

**Show:** Left red `6 CHARS` (`56.8B · < 2 years`, x) vs middle green `7 CHARS` (`3.52T · 111 years`, check) vs right teal `HOT CACHE` (`200M links · 100 GB · 6 Redis shards`).

## Scene 4: High-level architecture
*Source: Solution 2 (High-level architecture)*

**Headline:** Separate ==stateless redirect and shorten== fleets

**Say:** Browsers hit the C-D-N edge, then the A-P-I Gateway, splitting into two stateless fleets. Redirect Service reads Redis and sharded storage while sending async click events to Kafka. Shorten Service claims ID ranges from et-see-dee and inserts new codes.

**Show:** Flow diagram: `BROWSER` -> `CDN EDGE` -> `API GATEWAY` branching to `REDIRECT SERVICE` (`Redis · Sharded DB · Kafka`) and `SHORTEN SERVICE` (`etcd 1M ranges · Sharded DB`).

## Scene 5: Why hashing loses to ranges
*Source: Steps (Step 2); Solution 3*

**Headline:** Avoid ==collision retries== and single-node sequences

**Say:** Hashing long U-R-Ls with S-H-A-256 or M-D-5 and slicing 7 characters risks collisions, forcing a database check-and-retry loop on every write. Hitting one shared database sequence on every insert also creates a write bottleneck.

**Show:** Left red card `SHA-256 / MD5 PREFIX` (`Collisions · Check-and-retry loop`, x) vs right red card `SINGLE DB SEQUENCE` (`Bottleneck · Single point of failure`, x).

## Scene 6: Collision-free etcd range allocator
*Source: Solution 3 (Collision-free Base62 key generation)*

**Headline:** Allocate ==1 million IDs== per pod from etcd

**Say:** A 3- or 5-node et-see-dee Raft cluster hands each Shorten pod an exclusive block of 1 million sequential IDs. Pods increment counters in memory with zero round trips and optional Feistel shuffling. A crashed pod wastes a harmless slice of 3.52 trillion codes.

**Show:** `ETCD (3–5 NODES)` -> `POD A: 10,000,000–10,999,999` (blue) and `POD B: 11,000,000–11,999,999` (green check). Bottom chip: `Atomic RAM counter · Optional Feistel · Zero collisions`.

## Scene 7: Base62 encoder & schema
*Source: Solution 3 & 4 (code cards)*

**Headline:** Encode integers to Base62, ==shard by code==

**Say:** Each integer converts cleanly into Base62 using digits and lowercase and uppercase letters. Store the mapping in a short-urls table keyed and hash-sharded by short code, alongside long U-R-L, expiration time, and a disable flag for abuse.

**Show:** Compact dual code card: `encodeBase62` (`ALPHABET = 0-9a-zA-Z`, modulo 62 loop) beside `short_urls` (`short_code PK · long_url · expires_at · is_disabled`).

## Scene 8: HTTP 301 vs 302
*Source: Solution 4 (Redirect semantics)*

**Headline:** Pick ==HTTP 302== for analytics and revocation

**Say:** H-T-T-P 301 Moved Permanently lets browsers cache forever—lowest load, but zero accurate click analytics and no way to revoke phishing links. H-T-T-P 302 Found hits your edge so you count clicks and disable abusive links immediately.

**Show:** Left amber card `301 MOVED PERMANENTLY` (`Lowest load · Zero analytics · Can't revoke`, x) vs right green card `302 FOUND (RECOMMENDED)` (`Accurate clicks · Instant revocation`, check).

## Scene 9: Handling 100k RPS & viral spikes
*Source: Solution 4 (Redirect semantics)*

**Headline:** Absorb ==500,000-RPS viral spikes== at the edge

**Say:** Pair H-T-T-P 302 with a short 60-second C-D-N cache header and edge log shipping. When a link goes viral, a sudden spike of 500,000 clicks per second is absorbed right at the C-D-N edge under 20 milliseconds P-99.

**Show:** `VIRAL SPIKE (500k clicks/s)` -> `CDN EDGE` (`302 · Cache-Control max-age=60`, green check) -> `EDGE LOG SHIPPING` (teal). Bottom chip: `Protects origin · Keeps < 20 ms p99`.

## Scene 10: Cache penetration protection
*Source: Solution 4 (Redirect semantics)*

**Headline:** Block ==random fake-code floods== before storage

**Say:** If bots probe millions of nonexistent codes, naive caches miss straight to the database. Cache negative not-found responses in Redis with a 60-second T-T-L, or check a Bloom filter first before touching database shards.

**Show:** `BOTS: GET /zzzzzzz` (red warn) -> `BLOOM FILTER / NEGATIVE CACHE` (`NOT_FOUND · 60s TTL`, teal check) -> shielded `SHARDED DB` (green).

## Scene 11: Async click analytics
*Source: Steps (Step 5); Check your work; Solution 4*

**Headline:** Count clicks ==asynchronously via Kafka== logs

**Say:** Never run a synchronous click-counter update on the redirect hot path. Instead, emit a fire-and-forget click-recorded event to Kafka so redirect P-99 stays under 20 milliseconds.

**Show:** Top red crossed path: `REDIRECT` -> `UPDATE clicks = clicks + 1` (x). Bottom green path: `REDIRECT` -> `KAFKA: ClickRecorded` (`Fire-and-forget · < 20 ms p99`, check).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next: ==1M QPS rate limiter== workshop

**Say:** Seven Base62 characters, hash sharding, et-see-dee range allocation, and H-T-T-P 302 with C-D-N, Redis, and async Kafka hit under 20 milliseconds at 100,000 redirects per second. Next is the final capstone, lesson 18.5: Workshop, distributed rate limiter.

**Show:** Recap checklist ticks in:
- `7 Base62 chars (3.52T · 111 yrs) & 78.8 TB hash sharding`
- `etcd 1M-range allocator: zero-coordination writes in RAM`
- `HTTP 302 + Redis + CDN + Kafka (< 20 ms p99 @ 100k RPS)`

Then end card: `Next · 18.5 Workshop: distributed rate limiter` and `learn-with-will.github.io/system-design`.
