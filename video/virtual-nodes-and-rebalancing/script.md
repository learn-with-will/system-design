---
lesson: virtual-nodes-and-rebalancing
number: "9.3"
title: "Virtual nodes and rebalancing"
next: { number: "10.1", title: "Linearizability and strong consistency" }
url: https://learn-with-will.github.io/system-design/lesson/virtual-nodes-and-rebalancing
---

# Script: Virtual nodes and rebalancing

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it (skewed 3-server ring)*

**Headline:** Random hashes leave ==skewed== ring slices

**Say:** Suppose BookShelf places 3 physical cache servers, A, B, and C, at one point each on a hash ring. Because hash outputs are random, A and B can land right next to each other, leaving C owning 65 percent of the circle.

**Show:** Hash ring with `A` and `B` clustered close together (blue) and `C` owning a giant red `65%` arc. Red chip `HOTSPOT ON SERVER C`.

## Scene 2: Crash cascades
*Source: Why you need it (cascading failure)*

**Headline:** One server crash ==topples== its neighbor

**Say:** Worse yet, if Server C crashes, 100 percent of its traffic dumps onto its single clockwise neighbor, Server A. Server A immediately overloads and crashes too, triggering a cascading failure across the cluster.

**Show:** `SERVER C` crashes (red x-badge) -> `100% OF C'S TRAFFIC` floods `SERVER A`, turning `SERVER A` red with x-badge. Red chip `CASCADING FAILURE`.

## Scene 3: Virtual nodes defined
*Source: How virtual nodes work (definition, tokens 0..127)*

**Headline:** ==Virtual nodes== interleave across the ring

**Say:** Virtual nodes fix this. Instead of placing Server A once, you assign each physical server many logical positions, typically 100 to 256 tokens, such as Server A 0 through Server A 127, interleaved with B and C around the ring.

**Show:** `SERVER A` fanning out to tokens `A#0`, `A#1`, ..., `A#127` interleaved with `B#...` and `C#...` dots all around a teal hash ring. Chip `100 TO 256 TOKENS / SERVER`.

## Scene 4: Benefit 1 — Even data spread
*Source: How virtual nodes work (tree diagram and bullet 1)*

**Headline:** Virtual nodes shrink load ==skew==

**Say:** With one token each, C took 65 percent while A got 15 and B got 20. With 128 virtual nodes each, the law of large numbers shrinks skew to a few percent, giving all three roughly 33.3 percent of keys.

**Show:** Top comparison `1 TOKEN EACH`: `A: 15%`, `B: 20%`, `C: 65% (Hotspot)` (red). Bottom `128 TOKENS EACH`: `A: ~33.3%`, `B: ~33.3%`, `C: ~33.3%` (all green).

## Scene 5: Benefit 2 — Mixed hardware sizing
*Source: How virtual nodes work (bullet 2)*

**Headline:** Weight tokens for ==mixed== hardware sizes

**Say:** Virtual nodes also handle mixed hardware cleanly. Give a beefy 32-core server 256 virtual nodes, and an older 16-core server 128 virtual nodes. The bigger machine automatically handles twice the keys.

**Show:** Left card `32-CORE SERVER` (`256 virtual nodes` -> `2× key share`, green) vs right card `16-CORE SERVER` (`128 virtual nodes` -> `1× key share`, blue).

## Scene 6: Benefit 3 — Smooth failure recovery
*Source: How virtual nodes work (bullet 3)*

**Headline:** Failed load spreads across ==all== survivors

**Say:** When Server C crashes now, its 128 virtual arcs sit scattered around the ring. Its traffic spreads evenly across every surviving server instead of crushing one neighbor.

**Show:** `SERVER C` crashes (x-badge), and its scattered arcs fan green arrows evenly across all surviving servers (`SERVER A`, `SERVER B`). Chip `NO SINGLE-NEIGHBOR OVERLOAD`.

## Scene 7: Parallel live rebalancing
*Source: Safe live rebalancing (parallel small chunks)*

**Headline:** New nodes stream ==parallel== small chunks

**Say:** Adding a new shard to a persistent database like Cassandra or sharded PostgreSQL requires streaming existing rows. With virtual nodes enabled, the new node pulls small token slices from every existing node in parallel instead of draining one hot server.

**Show:** `EXISTING NODES` (`Server A`, `Server B`, `Server C`) streaming parallel green small-chunk links to `NEW SHARD NODE`. Chip `NO SINGLE HOT SOURCE`.

## Scene 8: Bandwidth throttling
*Source: Safe live rebalancing (bandwidth throttling)*

**Headline:** ==Throttle== streaming to protect live traffic

**Say:** Moving terabytes across a live network can saturate disks and network interfaces. Production clusters cap background streaming speed so rebalancing never steals disk or network I-O from live BookShelf checkouts.

**Show:** `REBALANCE STREAM` passing through amber `BANDWIDTH CAP` gate alongside an untouched green lane `LIVE BOOKSHELF CHECKOUTS`. Chip `PROTECT DISK & NETWORK I/O`.

## Scene 9: Real Cassandra config
*Source: Safe live rebalancing (cassandra.yaml excerpt)*

**Headline:** Cap tokens and throughput in ==config==

**Say:** Here is a real Apache Cassandra config. It sets num tokens to 128 per machine, caps outbound streaming at 200 megabits per second, and caps cross-datacenter streaming at 50 megabits per second.

**Show:** `conf/cassandra.yaml` card showing `cluster_name: 'bookshelf-cluster'`, `num_tokens: 128`, `stream_throughput_outbound_megabits_per_sec: 200`, `inter_dc_stream_throughput_outbound_megabits_per_sec: 50`.

## Scene 10: Too many virtual nodes hurt
*Source: You might think / Actually*

**Headline:** Extreme token counts ==bloat== the cluster

**Say:** You might think setting 4,096 virtual nodes makes balance perfect. Actually, extreme counts bloat cluster metadata, slow down repair jobs, and raise the risk of correlated dual-node failures. Databases like Cassandra now recommend moderate counts like 16 to 128.

**Show:** Struck-through myth card `YOU MIGHT THINK: "num_tokens: 4096 = perfect"`. Three amber warning cards: `BLOATS METADATA`, `SLOWS REPAIRS`, `CORRELATED FAILURES`. Green chip `MODERATE: 16 TO 128 TOKENS`.

## Scene 11: Avoid unthrottled and premature moves
*Source: Common mistakes (bullets 1 and 2)*

**Headline:** Never rebalance on a ==5-second== blip

**Say:** Avoid rushing live moves. Unthrottled rebalancing during peak hours spikes checkout P 99 latency. And never trigger automatic rebalancing after a 5-second network hiccup: copying 500 gigabytes off a rebooting node worsens the outage.

**Show:** Two red-badged mistake rows: `UNTHROTTLED AT PEAK` -> `Spikes checkout p99 latency`; `REBALANCE AFTER 5s HICCUP` -> `Copies 500 GB off rebooting node`.

## Scene 12: Safe rebalancing checklist
*Source: Common mistakes (all three bullets)*

**Headline:** Three virtual node ==rules== to follow

**Say:** Follow these three rules. Enforce streaming bandwidth caps during live moves. Wait with a generous delay or human check before moving persistent shard data. And avoid extreme token counts of 1,000 or more.

**Show:** Three green safeguard cards: `1. THROTTLE STREAMING`, `2. DELAY / HUMAN CHECK`, `3. KEEP TOKENS < 1,000`.

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Chapter 9 done: next, ==consistency== models

**Say:** You have finished Chapter 9. Next, Chapter 10 tackles the hardest theoretical questions of distributed systems: consistency models, the real CAP theorem, and P-A-C-E-L-C.

**Show:** Recap checklist ticks in:
- `VNODES: SMOOTH SKEW + WEIGHT HARDWARE`
- `CRASH LOAD SPREADS ACROSS SURVIVORS`
- `THROTTLE & DELAY LIVE REBALANCING`

Then end card: `Next · 10.1 Linearizability and strong consistency` and `learn-with-will.github.io/system-design`.
