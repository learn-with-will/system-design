---
lesson: multi-leader-and-leaderless
number: "8.4"
title: "Multi-leader and leaderless replication"
next: { number: "9.1", title: "Range and hash partitioning" }
url: https://learn-with-will.github.io/system-design/lesson/multi-leader-and-leaderless
---

# Script: Multi-leader and leaderless replication

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** One leader in Virginia, staff in ==Tokyo==

**Say:** BookShelf opens warehouses in North America, Europe and Japan. With the primary in Virginia, every write from Tokyo crosses the Pacific, about 180 milliseconds round trip. And a Virginia outage stops all global writes.

**Show:** Three region cards: `NORTH AMERICA` (`Primary · Virginia`), `EUROPE`, `JAPAN` (`Tokyo staff`). A long link `TOKYO → VIRGINIA · ~180 ms` (amber). Then the Virginia card turns red (x badge) and a red chip `ALL GLOBAL WRITES STOP`.

## Scene 2: Multi-leader replication
*Source: Multi-leader replication (definition, Tokyo/Virginia example)*

**Headline:** ==Multi-leader==: one leader per region

**Say:** In multi-leader replication, typically one node per region accepts writes locally, and replicates them asynchronously to the others. Tokyo writes in about 5 milliseconds, and if Virginia goes offline, Tokyo and Frankfurt keep running.

**Show:** Three leader cards `VIRGINIA`, `FRANKFURT`, `TOKYO` (`Local writes · ~5 ms`) joined by dashed async links. Virginia gets an x badge; Tokyo and Frankfurt get check badges with chip `KEEP RUNNING`.

## Scene 3: Write conflicts
*Source: Multi-leader replication (write conflict example)*

**Headline:** Two regions, one book, ==two== titles

**Say:** The big catch is write conflicts. An editor in London renames book forty-two to Clean Systems, while an editor in New York renames it Clean Design. Both accept locally. Seconds later, the updates collide.

**Show:** `LONDON LEADER` (`Book #42 → "Clean Systems"`) and `NEW YORK LEADER` (`Book #42 → "Clean Design"`), each with a check. Arrows cross the middle and meet at a red `CONFLICT` chip with alert.

## Scene 4: Three ways to resolve conflicts
*Source: Multi-leader replication (three resolution strategies)*

**Headline:** Avoid, ==last write wins==, or merge

**Say:** There are three fixes. Avoid conflicts, by routing each user or book to a home region. Last write wins keeps the higher timestamp, but silently drops data when clocks drift. Or merge automatically, or in application code.

**Show:** Three cards in turn: `AVOID` (`Route to a home region`, green), `LAST WRITE WINS` (`Higher timestamp · silently drops data`, red, warn badge), `MERGE` (`CRDTs or app code`, green).

## Scene 5: CRDTs
*Source: Multi-leader replication (CRDTs, Dynamo shopping carts)*

**Headline:** ==CRDTs== merge edits without losing any

**Say:** Conflict-free replicated data types, like sets that union additions, merge concurrent updates without losing edits. Carts in Amazon's Dynamo paper merged concurrent additions instead of overwriting them.

**Show:** Two cart cards `CART · REGION A` (`+ Book A`) and `CART · REGION B` (`+ Book B`) -> `SET UNION` -> `MERGED CART` (`Book A + Book B`, check badge). Chip: `NO EDIT LOST`.

## Scene 6: Leaderless replication
*Source: Leaderless replication and quorum math (definition)*

**Headline:** ==Leaderless==: no primary at all

**Say:** Leaderless replication, the Dynamo style used by Cassandra and Riak, has no primary leader. Clients send reads and writes directly to several replicas in parallel.

**Show:** `CLIENT` with three parallel arrows to `REPLICA 1`, `REPLICA 2`, `REPLICA 3`. A struck-through `PRIMARY LEADER` card sits greyed out above. Chip `CASSANDRA · RIAK`.

## Scene 7: N, W and R
*Source: Leaderless replication and quorum math (N, W, R definitions)*

**Headline:** Three numbers: ==N==, W and R

**Say:** To read fresh data without a leader, it uses quorums. N replicas store each key, commonly 3. W of them must confirm a write. R of them are queried on a read, and the client keeps the highest version.

**Show:** Three tiles appear in turn: `N` (`Replicas storing a key · commonly 3`), `W` (`Must confirm a write`), `R` (`Queried on a read · highest version wins`).

## Scene 8: The overlap rule
*Source: Leaderless replication and quorum math (W + R > N, flow diagram, worked example)*

**Headline:** When W + R > N, sets ==overlap==

**Say:** As long as W plus R is greater than N, the write set and read set must overlap on at least one replica. With W and R of 2, that's 4, more than 3. Replica 3 is stale, but replica 2 is in both sets, and hands the reader version 2.

**Show:** The lesson's flow: `WRITER (W = 2)` -> `REPLICA 1 (v2)` and `REPLICA 2 (v2)`; `READER (R = 2)` -> `REPLICA 2` and `REPLICA 3 (stale v1)`. Replica 2 glows green labelled `OVERLAP`. Chip `2 + 2 = 4 > 3`.

## Scene 9: Tuning W and R
*Source: Leaderless replication and quorum math (quorum settings table)*

**Headline:** Each W and R ==trades== something

**Say:** With 3 replicas: W 2, R 2 is balanced, tolerating one dead node. W 3, R 1 gives fast reads, but one dead node blocks every write. W 1, R 3 is the reverse. W 1, R 1 is fastest, but reads can be stale.

**Show:** Four rows: `W=2, R=2` -> `Balanced · tolerates 1 dead node` (green); `W=3, R=1` -> `Fast reads · 1 dead node blocks writes` (amber); `W=1, R=3` -> `Fast writes · 1 dead node blocks reads` (amber); `W=1, R=1` -> `2 ≤ 3 · stale reads possible` (red).

## Scene 10: Healing stale replicas
*Source: Leaderless replication and quorum math (read repair, anti-entropy)*

**Headline:** ==Read repair== heals stale replicas

**Say:** Read repair: the client returns version 2, and writes it back to stale replica 3. Anti-entropy: a background process compares replicas, often with Merkle trees, and copies missing keys.

**Show:** `CLIENT` reads `v2` from `REPLICA 2` and `v1` from `REPLICA 3`; a green arrow `WRITE BACK v2` turns Replica 3 green. Below, a `ANTI-ENTROPY` card (`Background · Merkle trees · copies missing keys`).

## Scene 11: Quorums are not linearizability
*Source: You might think / Actually*

**Headline:** Quorums are ==not== full linearizability

**Say:** You might think W plus R greater than N guarantees strict linearizability. Actually, sloppy quorums during an outage, concurrent writes with clock skew, or a failed partial write can still return stale reads. Quorums give strong overlap in healthy cases.

**Show:** Struck-through myth card `YOU MIGHT THINK: "W + R > N = strict linearizability"`. Three amber cards: `SLOPPY QUORUMS`, `CLOCK SKEW`, `FAILED PARTIAL WRITE` -> red chip `STALE READS STILL POSSIBLE`.

## Scene 12: Common mistakes
*Source: Common mistakes*

**Headline:** Three replication ==mistakes== to avoid

**Say:** Avoid three mistakes. Don't trust last write wins for important edits; clocks are never perfectly synced. Don't choose multi-leader when single-leader works. And W of 3 isn't always available: one reboot stalls every write.

**Show:** Three rows with red x-badges: `LWW FOR IMPORTANT EDITS` -> `Clocks drift · valid writes discarded`; `MULTI-LEADER BY DEFAULT` -> `Only when multi-region writes are required`; `W = 3 IS "ALWAYS AVAILABLE"` -> `One reboot stalls every write`.

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Chapter 8 done: next, ==sharding==

**Say:** You have finished Chapter 8. Next, Chapter 9 breaks single-machine storage and write ceilings, by splitting data across independent shards.

**Show:** Recap checklist ticks in:
- `MULTI-LEADER: LOCAL WRITES, CONFLICTS`
- `LEADERLESS: W + R > N`
- `READ REPAIR + ANTI-ENTROPY`

Then end card: `Next · 9.1 Range and hash partitioning` and `learn-with-will.github.io/system-design`.
