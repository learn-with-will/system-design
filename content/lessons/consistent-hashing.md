---
slug: consistent-hashing
title: "Consistent hashing"
topic: sharding
kind: task
summary: "Map keys and servers onto a circular hash ring so adding or removing a node moves only about K/N keys instead of wiping out the cache."
goal: "Trace clockwise key lookup on a consistent hash ring and implement a ring that minimizes remapping when nodes join or leave."
requires: [sharding-and-partitioning]
youtube: F25Om7Yb_q4
youtubeLength: "3:00"
aliases: []
tags: [consistent-hashing, sharding, caching, algorithms, hash-ring]
related: [sharding-and-partitioning, virtual-nodes-and-rebalancing, caching-fundamentals]
---
## Why you need it

> **Key idea:** **Consistent hashing** decouples key placement from the total node count so adding
> or losing one server moves only about **`K / N`** keys instead of reshuffling almost everything.

Suppose BookShelf runs `4` Redis cache shards (`N = 4`) holding `100,000` hot books, routed with
naive `hash(book_id) mod 4`. Holiday traffic arrives and you add a 5th Redis shard (`N = 5`).

Because `hash(key) mod 5` gives a different answer than `mod 4` for nearly every key, **~80%** of
your cached books suddenly route to the wrong server! Eighty thousand simultaneous cache misses
slam PostgreSQL at once.

## How a consistent hash ring works

Introduced by Karger et al. (1997) and popularized by Amazon's Dynamo paper (2007), **consistent
hashing** arranges the hash output space (`0` to `2^32 − 1`) into a continuous circle called a
**hash ring**:

1. **Place servers on the ring:** Hash each server's name or IP to place it at a point on the ring.
2. **Place keys on the ring:** Hash each key (`book:42`) with the same hash function.
3. **Walk clockwise:** From the key's position, travel **clockwise** until you hit the first server
   (wrapping around from `2^32 − 1` back to `0` if needed). That server owns the key.

```flow
k1: Key "book:42" | 0x1200 @neutral
sa: cache-a | 0x3000 @primary
k2: Key "book:99" | 0x4500 @neutral
sb: cache-b | 0x8000 @blue
sc: cache-c | 0xE000 @green
k1 -> sa: clockwise
k2 -> sb: clockwise
sa -> sb: ring arc
sb -> sc: ring arc
```

Now look what happens when you add a new server `cache-e` between `cache-a` and `cache-b`:
- **Only** the keys lying on the short arc between `cache-a` and `cache-e` shift from `cache-b` to
  `cache-e`.
- Every other key on the entire ring stays on its exact same server!
- On average, adding or removing one node moves only **`K / N`** keys (where `K` is total keys and
  `N` is total nodes) — roughly **20%** when going from 4 to 5 nodes instead of **80%**.

> **You might think:** Consistent hashing automatically spreads load perfectly evenly across every
> physical server.
>
> **Actually:** Consistent hashing's primary purpose is **minimizing key movement** when nodes join
> or leave. With only a few physical nodes, random hash positions leave lopsided arcs on the ring;
> **virtual nodes** (lesson 9.3) are what smooth out the load balance.

## Try it

Build a compact consistent hash ring in Node.js and measure how many of `10,000` BookShelf keys
move when scaling from `4` cache nodes to `5`.

**Step 1. Implement the ring with SHA-256 and binary search (`O(log P)` lookup).**

```javascript
// src/consistent-ring.js
import { createHash } from 'node:crypto';
const hash32 = (s) => createHash('sha256').update(s).digest().readUInt32BE(0);

export class ConsistentHashRing {
  constructor(nodes, vnodes = 100) {
    this.owner = new Map();
    for (const node of nodes) {
      for (let i = 0; i < vnodes; i++) this.owner.set(hash32(`${node}#${i}`), node); // ①
    }
    this.points = [...this.owner.keys()].sort((a, b) => a - b);
  }

  getNode(key) {
    const target = hash32(key);
    let lo = 0, hi = this.points.length;
    while (lo < hi) {                                      // ②
      const mid = (lo + hi) >>> 1;
      if (this.points[mid] < target) lo = mid + 1; else hi = mid;
    }
    return this.owner.get(this.points[lo % this.points.length]); // ③
  }
}
```

① Place `100` virtual points per physical node (covered in lesson 9.3) so arcs stay even.
② Binary search finds the first ring position `≥ target`.
③ `% this.points.length` wraps smoothly past the end of the ring back to index `0`.

**Step 2. Compare `hash(key) mod N` versus `ConsistentHashRing` across 10,000 keys (`4 → 5`
nodes).**

```text
10,000 BookShelf keys (book:0 .. book:9999), scaling 4 -> 5 nodes:
  Naive hash(key) mod N:        79.8% of keys remapped!
  ConsistentHashRing (100 vn):  18.9% of keys remapped (≈ K/N = 20%)

Sample key routes (4 nodes -> 5 nodes):
  book:42   -> cache-d  =>  cache-d   (unchanged)
  book:101  -> cache-c  =>  cache-c   (unchanged)
  book:999  -> cache-d  =>  cache-e   (moved to new node)
```

**Result:** Scaling BookShelf's cache cluster from 4 to 5 nodes keeps **81.1%** of cached books warm
instead of wiping out nearly 80% of the cache.

## Common mistakes

- **Forgetting wraparound at the end of the ring.** If a key's hash is larger than the highest
  server hash on the ring, it must wrap clockwise to `points[0]`, not return `undefined`.
- **Using a linear scan over thousands of ring points.** Always sort ring positions and use binary
  search so lookups stay `O(log P)`.
- **Using consistent hashing with just 3 bare physical points.** Without virtual nodes, one server
  can easily end up holding 60%+ of the ring.

## Recap

- Naive `hash(key) mod N` remaps ~80% of keys when scaling from 4 to 5 nodes, triggering cache
  wipeouts.
- **Consistent hashing** places both servers and keys on a circular hash ring and assigns each key
  to the first server found walking clockwise (with wraparound).
- Adding or removing a node moves only about **`K / N`** keys on average.
- Virtual nodes (next lesson) keep arc sizes uniform across physical machines.

**You now know how consistent hashing limits remapping.** Next, lesson 9.3 explains how virtual
nodes smooth out uneven rings and how clusters rebalance live data safely.
