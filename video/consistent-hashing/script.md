---
lesson: consistent-hashing
number: "9.2"
title: "Consistent hashing"
next: { number: "9.3", title: "Virtual nodes and rebalancing" }
url: https://learn-with-will.github.io/system-design/lesson/consistent-hashing
---

# Script: Consistent hashing

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Adding one cache node ==wipes== eighty percent

**Say:** BookShelf runs 4 Redis cache shards holding 100,000 hot books with naive modulo routing. Holiday traffic adds a fifth shard. Roughly 80 percent of books route to the wrong server, slamming PostgreSQL with 80,000 cache misses.

**Show:** `4 REDIS SHARDS` (`100,000 books · mod 4`) -> `+ 5TH SHARD (mod 5)` -> red alert `~80% WRONG SERVER` and `80,000 MISSES SLAM POSTGRESQL`.

## Scene 2: The key idea
*Source: Why you need it (key idea)*

**Headline:** Consistent hashing moves only ==K / N== keys

**Say:** Consistent hashing decouples key placement from the total node count. Adding or losing one server moves only about K divided by N keys, instead of reshuffling almost the entire cache.

**Show:** Left red struck card `NAIVE MODULO · ~80% MOVES` vs right green card `CONSISTENT HASHING · ~K / N MOVES`. Chip `DECOUPLED FROM NODE COUNT`.

## Scene 3: The circular hash ring
*Source: How a consistent hash ring works (origin and range)*

**Headline:** Hash space wraps into a ==circle==

**Say:** Karger and colleagues in 1997, and Amazon's Dynamo paper in 2007, arrange the hash space from 0 to 2 to the 32 minus 1 into a continuous circle called a hash ring.

**Show:** Linear bar `0` to `2^32 − 1` curving into a glowing teal circular ring with `0` / `2^32 − 1` at the top seam. Chip `KARGER 1997 · DYNAMO 2007`.

## Scene 4: Placing servers and keys
*Source: How a consistent hash ring works (steps 1 and 2)*

**Headline:** Servers and keys share ==one== ring

**Say:** Hash each server name or IP to place it on the ring. Then hash each key, like book 42 or book 99, with the same function.

**Show:** Hash ring with servers placed clockwise: `cache-a` (`0x3000`), `cache-b` (`0x8000`), `cache-c` (`0xE000`). Then keys appear on the ring: `book:42` (`0x1200`) and `book:99` (`0x4500`).

## Scene 5: Walking clockwise
*Source: How a consistent hash ring works (step 3 and wraparound)*

**Headline:** Walk ==clockwise== to find the owner

**Say:** From a key, walk clockwise to the first server, wrapping from the end back to 0 if needed. Book 42 hits cache A, and book 99 hits cache B.

**Show:** Same ring: glowing clockwise arcs from `book:42` -> `cache-a`, and `book:99` -> `cache-b`. Wraparound arrow highlighted across `2^32 − 1 → 0`.

## Scene 6: Adding a new server
*Source: How a consistent hash ring works (adding cache-e)*

**Headline:** One new node shifts ==one== short arc

**Say:** Insert cache E between cache A and cache B. Only keys on that short arc shift from cache B to cache E. Roughly 20 percent move from 4 to 5 nodes.

**Show:** `cache-e` drops onto the ring between `cache-a` and `cache-b`. Only the short arc between `cache-a` and `cache-e` highlights green (`MOVES TO cache-e`); the rest stays steady. Chip `~20% MOVE INSTEAD OF 80%`.

## Scene 7: What consistent hashing does not solve alone
*Source: You might think / Actually*

**Headline:** Few nodes leave ==lopsided== ring arcs

**Say:** You might think consistent hashing automatically spreads load evenly. Actually, its main job is minimizing key movement. With only a few physical nodes, random hash positions leave lopsided arcs. Virtual nodes, covered next, smooth the balance.

**Show:** Struck-through myth card `YOU MIGHT THINK: "Automatic even spread"`. Next to a lopsided ring (one giant arc vs two tiny ones), chip `MAIN JOB: MINIMIZE KEY MOVEMENT`.

## Scene 8: Building the ring
*Source: Try it (Step 1: hashing and sorted points)*

**Headline:** Hash nodes and ==sort== ring positions

**Say:** Hash each node with S-H-A 256 into a 32-bit integer, place 100 virtual points per physical node, and sort all ring positions.

**Show:** Flow: `NODES` -> `100 VIRTUAL POINTS / NODE` (`SHA-256 → 32-bit`) -> `SORTED RING POSITIONS` (ascending strip) + short code snippet `points.sort((a, b) => a - b)`.

## Scene 9: Binary search and wraparound
*Source: Try it (Step 1: binary search and modulo wraparound)*

**Headline:** ==Binary search== finds the next server

**Say:** Hash a key, then binary search the sorted ring in logarithmic time for the first point at or past it. Past the end, wrap back to index 0.

**Show:** Sorted ring strip with binary search pointers (`lo`, `hi`, `mid`) homing in on `≥ target` in `O(log P)`. Wraparound arc jumps from last element back to index `0`.

## Scene 10: Comparing 10,000 keys
*Source: Try it (Step 2: benchmark comparison)*

**Headline:** Over ==eighty percent== stay warm on scale

**Say:** Testing 10,000 BookShelf keys when scaling from 4 to 5 nodes tells the story. Naive modulo remaps 79.8 percent of keys. With 100 virtual nodes, the consistent hash ring remaps only 18.9 percent, keeping 81.1 percent warm.

**Show:** Side-by-side bars for `10,000 KEYS (4 → 5 NODES)`: red bar `NAIVE MOD N: 79.8% REMAPPED` vs green bar `CONSISTENT RING: 18.9% REMAPPED`. Big green chip `81.1% STAY WARM`.

## Scene 11: Tracing sample keys
*Source: Try it (Step 2: sample key routes)*

**Headline:** Most keys never ==change== servers

**Say:** Sample routes show why. Book 42 stays on cache D, and book 101 stays on cache C. Only book 999, whose arc landed right behind the new node, moves from cache D to cache E.

**Show:** Three route rows: `book:42` (`cache-d => cache-d · Unchanged`, green check), `book:101` (`cache-c => cache-c · Unchanged`, green check), `book:999` (`cache-d => cache-e · Moved`, teal arrow).

## Scene 12: Common mistakes
*Source: Common mistakes*

**Headline:** Three ring ==mistakes== to avoid

**Say:** Avoid three mistakes. Don't forget wraparound at the end of the ring, or high hashes fail. Don't scan thousands of points linearly; keep lookups logarithmic with binary search. And never use 3 bare physical points, where one server can hold over 60 percent.

**Show:** Three rows with red x-badges: `NO WRAPAROUND` -> `Returns undefined past end`; `LINEAR SCAN` -> `Use sorted O(log P) binary search`; `3 BARE PHYSICAL POINTS` -> `1 server can hold 60%+`.

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Next: ==virtual nodes== and safe rebalancing

**Say:** You now know how consistent hashing limits remapping. Next, lesson 9.3 explains how virtual nodes smooth out uneven rings and how clusters rebalance live data safely.

**Show:** Recap checklist ticks in:
- `RING: WALK CLOCKWISE + WRAP TO 0`
- `RESIZE MOVES ~K / N KEYS`
- `SORTED BINARY SEARCH O(log P)`

Then end card: `Next · 9.3 Virtual nodes and rebalancing` and `learn-with-will.github.io/system-design`.
