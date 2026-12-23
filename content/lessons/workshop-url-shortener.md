---
slug: workshop-url-shortener
title: "Workshop: URL shortener"
topic: architecture
kind: build
summary: "Design a global URL shortener handling 100,000 redirects/sec end to end: Base62 math, collision-free range IDs, 302 vs 301 caching, and sharding."
goal: "Architect an end-to-end URL shortener from capacity estimation and Base62 key generation to edge caching, sharding, and click analytics."
requires: [system-design-process, sharding-and-partitioning, caching-fundamentals]
youtube: mnT3WBbJ-Co
youtubeLength: "3:46"
aliases: [end-to-end-architecture-url-shortener]
tags: [workshop, url-shortener, base62, caching, sharding, end-to-end]
related: [system-design-process, consistent-hashing, content-delivery-networks, workshop-rate-limiter]
---

## What you'll build

In this capstone workshop, you will design a global **URL Shortener** (like `bs.ly/a8K9pQ2`) from scratch using the full four-step system design process.

Your target requirements:

- **Functional:** `POST /api/v1/urls` creates a short 7-character code for a long URL (with optional expiration); `GET /{code}` redirects the browser to the original URL and counts click analytics asynchronously.
- **Scale:** **1,000 new URLs/sec** (writes) and **100,000 redirects/sec** (reads) — a classic **100:1 read-heavy** workload.
- **SLOs:** Redirect p99 latency **< 20 ms**, availability **99.99%**, links retained for **5 years**, zero duplicate short codes assigned to different URLs.

## Steps

Work through all five architecture decisions before opening the solution below:

1. **Estimate key space, QPS, and 5-year storage:** Verify how many unique codes 7 Base62 characters (`0–9`, `a–z`, `A–Z`) provide, how many years they last at 1,000 writes/sec, and how much storage 5 years of URLs require at ~500 bytes per row.
2. **Design collision-free short-code generation:** Compare random hashing (MD5/SHA-256 prefix) against a **range-based counter allocator** coordinated by etcd/ZooKeeper and Base62 encoding. Why does range allocation beat hitting one database sequence on every write?
3. **Choose HTTP `301 Moved Permanently` vs `302 Found`:** Decide which redirect status code to return, and explain the direct trade-off between origin load and accurate click analytics.
4. **Architect the 100,000 RPS read path and data schema:** Layer CDN edge caching, Redis cache-aside, and hash-sharded storage so hot viral links never melt the database — and decide how to handle requests for nonexistent codes (cache penetration).
5. **Decouple click analytics from the redirect path:** Keep redirect latency under 20 ms while still counting clicks reliably.

## Check your work

Before reading the solution, verify your design against these five criteria:

- [ ] Your math proves 7 Base62 characters hold `62^7 ≈ 3.52 trillion` codes (> 100 years at 1,000 writes/sec) and 5-year storage is ~79 TB (confirming you *do* need sharding!).
- [ ] Write servers generate globally unique codes in memory with **zero** cross-node round trips per write and **zero** hash-collision retries.
- [ ] You explicitly chose `302` (or explained the `301` analytics loss) and protected against cache penetration on fake random codes.
- [ ] Click analytics happen asynchronously via a message log (Kafka) — never as a synchronous `UPDATE urls SET clicks = clicks + 1` on the redirect hot path!
- [ ] No single database node or range allocator is a single point of failure.

## Solution

### 1. Capacity estimation

```text
Write rate:   1,000 URLs/sec
Read rate:    100,000 redirects/sec  (100:1 read/write ratio)
URLs / year:  1,000 × 86,400 × 365 = 31.536 billion URLs/year
5-year total: 31.536B × 5          ≈ 157.7 billion URLs

Base62 key space:
  6 chars: 62^6 =     56,800,235,584  (~56.8B -> exhausted in < 2 years!)
  7 chars: 62^7 = 3,521,614,606,208   (~3.52T -> lasts 111 years at 1,000/s)

5-year storage (500 bytes/row incl. index & metadata):
  157.7B × 500 B = 78.84 TB  (exceeds one node -> shard by short_code)

Hot cache sizing (top 20% of daily reads ≈ 1.7B daily clicks on ~200M hot links):
  200M × 500 B = 100 GB RAM  (fits easily across a 6-shard Redis Cluster)
```

### 2. High-level architecture

```flow
client: Browser / Client @blue
cdn: CDN Edge | caches hot 302s @primary
gw: API Gateway | rate limits @neutral
read-svc: Redirect Service | stateless fleet @green
write-svc: Shorten Service | local ID ranges @green
etcd: etcd Cluster | allocates 1M ranges @amber
redis: Redis Cluster | 100 GB hot cache @primary
db: Sharded DB | hash(code) shards @primary
kafka: Kafka | click-events log @amber
client -> cdn
cdn -> gw: cache miss
gw -> read-svc: GET /{code}
gw -> write-svc: POST /urls
read-svc -> redis: lookup
read-svc -> db: miss
read-svc -> kafka: async click
write-svc -> etcd: claim range
write-svc -> db: insert
```

### 3. Collision-free Base62 key generation (range allocator)

Hashing the long URL with SHA-256 and taking the first 7 Base62 characters risks collisions — forcing a `SELECT` check-and-retry loop on every write. Instead, **etcd** (3- or 5-node Raft cluster) hands each `Shorten Service` pod an exclusive block of **1,000,000 sequential integers** (e.g., Pod A owns `10,000,000–10,999,999`; Pod B owns `11,000,000–11,999,999`).

Each pod increments its local atomic counter in RAM (zero network latency, zero collisions!), optionally mixes it with a reversible Feistel permutation so IDs are not sequentially guessable, and encodes to Base62:

```javascript
// src/base62.js
const ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';

export function encodeBase62(num) {
  if (num === 0) return ALPHABET[0];
  let n = BigInt(num);
  let out = '';
  while (n > 0n) {
    out = ALPHABET[Number(n % 62n)] + out;
    n /= 62n;
  }
  return out;
}
```

If a pod crashes halfway through its range, a few hundred thousand unused IDs are discarded — completely harmless out of 3.52 trillion codes.

### 4. Redirect semantics (`302` vs `301`), schema and cache safety

- **`301 Moved Permanently`:** Browsers cache the redirect permanently and bypass your servers on repeat clicks — lowest backend load, **zero** accurate click analytics, and impossible to revoke malicious phishing links later.
- **`302 Found` (recommended here):** Every click hits your edge/service so you capture accurate analytics (via a fire-and-forget Kafka `ClickRecorded` event) and can disable abusive URLs immediately. Pair `302` with a short CDN `Cache-Control: public, max-age=60` (plus CDN edge log shipping for clicks) on viral links so a sudden spike of 500,000 clicks/sec is absorbed at the CDN edge.
- **Preventing cache penetration:** If bots probe millions of random nonexistent codes (`GET /zzzzzzz`), cache negative misses (`"NOT_FOUND"`) in Redis with a short 60-second TTL or check a Bloom filter before touching PostgreSQL/Cassandra shards.

```sql
/* urls-schema.sql */
CREATE TABLE short_urls (
  short_code   VARCHAR(10) PRIMARY KEY, -- Shard key: hash(short_code)
  long_url     TEXT NOT NULL,
  user_id      UUID,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at   TIMESTAMPTZ,
  is_disabled  BOOLEAN NOT NULL DEFAULT FALSE
);
```

## Recap

- Capacity math immediately settles two big decisions: **7 Base62 characters** (`3.52T` codes, 111 years) and **hash sharding** (`78.8 TB` over 5 years).
- **Range-based ID allocation via etcd** delivers collision-free writes in RAM with zero per-write coordination overhead.
- **HTTP `302` + Redis Cluster + CDN edge caching + async Kafka click events** hits `< 20 ms` p99 at 100,000 RPS without losing analytics or security revocation.

For your final capstone workshop, you will design a **1,000,000 QPS multi-region distributed rate limiter** end to end.
