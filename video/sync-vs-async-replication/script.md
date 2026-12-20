---
lesson: sync-vs-async-replication
number: "8.2"
title: "Synchronous and asynchronous replication"
next: { number: "8.3", title: "Replication lag and read anomalies" }
url: https://learn-with-will.github.io/system-design/lesson/sync-vs-async-replication
---

# Script: Synchronous and asynchronous replication

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Confirm the order ==now==, or wait?

**Say:** A shopper clicks Pay on BookShelf. The leader writes the order to its own disk in 2 milliseconds. Should it confirm right away, or wait until a follower has saved a copy too?

**Show:** `SHOPPER` (`Clicks Pay`) -> `PRIMARY LEADER` (`Order on disk · 2 ms`) with a dashed link to `FOLLOWER` (`Copy saved?`). Two chips: `CONFIRM NOW?` and `OR WAIT?`.

## Scene 2: The trade
*Source: Why you need it (key idea)*

**Headline:** Speed against ==lost== orders

**Say:** When the leader confirms a write is a direct trade. On one side, speed and uptime. On the other, how many seconds of orders you could lose if the leader crashes.

**Show:** A balance: left card `SPEED & UPTIME` (green), right card `SECONDS OF ORDERS LOST` (red), with a central `WHEN TO CONFIRM?` pivot chip.

## Scene 3: Synchronous replication
*Source: 1. Synchronous replication (definition, gain)*

**Headline:** ==Synchronous==: wait for the follower

**Say:** In synchronous replication, the leader sends its changes to the follower and waits for confirmation before telling the client: committed. The gain is zero committed data loss. The follower has every acknowledged order.

**Show:** `LEADER` -> `SHIP WAL & WAIT` -> `FOLLOWER`; return arrow `ACK`; then `LEADER` -> `CLIENT` labelled `COMMITTED`. Green chip `ZERO COMMITTED DATA LOSS`.

## Scene 4: The synchronous cost
*Source: 1. Synchronous replication (cost)*

**Headline:** One frozen follower ==stalls== every write

**Say:** The cost: every write pays the network round trip to the follower. Worse, if that synchronous follower crashes or freezes, all writes stall until it comes back.

**Show:** `LEADER` -> `FOLLOWER` with chip `+ NETWORK ROUND TRIP PER WRITE`. The follower turns red (`Crashed or frozen`, x badge); a stack of `WRITE` cards queues at the leader; red chip `ALL WRITES STALL`.

## Scene 5: Asynchronous replication
*Source: 2. Asynchronous replication (definition, gain)*

**Headline:** ==Asynchronous==: confirm right away

**Say:** In asynchronous replication, the leader commits to its own disk and returns two-oh-one, Created, immediately. Followers apply the log in the background. Writes stay fast, and a dead follower never blocks checkout.

**Show:** `LEADER` -> `CLIENT` labelled `201 CREATED` (fast, check badge). Dashed `IN THE BACKGROUND` link -> `FOLLOWER`. Green chip `FAST WRITES · DEAD FOLLOWER NEVER BLOCKS`.

## Scene 6: The asynchronous cost
*Source: 2. Asynchronous replication (cost)*

**Headline:** Unshipped log means ==vanished== orders

**Say:** The cost: if the leader's hardware dies before the last few seconds of log reach any follower, those confirmed orders vanish permanently on failover.

**Show:** `LEADER` (dies, x badge) holding `LAST FEW SECONDS OF WAL` (unshipped, red), dashed link to `FOLLOWER` that never completes. Red chip `CONFIRMED ORDERS VANISH ON FAILOVER`.

## Scene 7: Semi-synchronous replication
*Source: 3. Semi-synchronous replication*

**Headline:** ==Semi-synchronous==: one sync follower

**Say:** The production sweet spot is semi-synchronous. Configure one follower as synchronous, and keep all the others asynchronous. If the sync follower goes down, another immediately steps into its slot.

**Show:** `LEADER` linked to `SYNC FOLLOWER` (green, solid link) and two `ASYNC FOLLOWER` cards (blue, dashed links). The sync follower gets an x badge; an async follower turns green and is relabelled `NOW SYNC`.

## Scene 8: Waiting for one nearby standby
*Source: 3. Semi-synchronous replication (sequence steps 1–3)*

**Headline:** Wait for ==one== nearby standby

**Say:** Step through a checkout. The leader writes locally, ships the log to a sync follower in the same region, about 1 millisecond away, and waits. The follower confirms the bytes are safely on disk.

**Show:** `CHECKOUT APP` -> `INSERT INTO orders ...` -> `PRIMARY LEADER` -> `SHIP WAL & WAIT` (`~1 ms`) -> `SYNC FOLLOWER` (`Same region`); return arrow `ACK · WAL FLUSHED`.

## Scene 9: Two copies, then confirm
*Source: 3. Semi-synchronous replication (sequence steps 4–5)*

**Headline:** Two machines hold it, ==then== confirm

**Say:** Now at least two independent machines hold the order, so checkout confirms success. Extra read replicas then catch up asynchronously, without slowing checkout down.

**Show:** Chip `2+ COPIES` over `LEADER` and `SYNC FOLLOWER`; `LEADER` -> `CHECKOUT APP` labelled `201 CREATED` (check badge). Then dashed `SHIP WAL IN BACKGROUND` -> `ASYNC FOLLOWER` (`Read pool`).

## Scene 10: Three modes side by side
*Source: Three replication modes (comparison table)*

**Headline:** Three modes, ==side by side==

**Say:** Side by side: fully synchronous is slowest, and one dead follower halts all writes. Fully asynchronous is fastest, but can lose unshipped log. Semi-synchronous adds one local hop, loses virtually nothing, and promotes the next standby.

**Show:** Three columns: `FULLY SYNCHRONOUS` (`Slowest · Data loss: none · 1 dead follower: halts all writes`), `FULLY ASYNCHRONOUS` (`Fastest · Unshipped WAL lost · Zero impact`), `SEMI-SYNCHRONOUS` (`+1 local hop · Virtually none · Promotes next standby`, highlighted).

## Scene 11: FIRST 1 in PostgreSQL
*Source: Three replication modes (postgresql.conf settings and FIRST 1 paragraph)*

**Headline:** ==FIRST 1==: the first replica to answer

**Say:** In PostgreSQL, this takes two settings. First one tells PostgreSQL to wait for whichever healthy replica acknowledges first. Even if replica one reboots, replica two satisfies the commit, so checkout stays fast and durable.

**Show:** Code card `conf/postgresql.conf` with two lines: `synchronous_commit = on` and `synchronous_standby_names = 'FIRST 1 (pg_replica_1, pg_replica_2)'`. Below: `PG_REPLICA_1` (rebooting, x badge) and `PG_REPLICA_2` (`ACK`, check badge).

## Scene 12: The ocean myth
*Source: You might think / Actually*

**Headline:** Never wait ==across an ocean==

**Say:** You might think synchronous replication across two continents is safe with minimal downside. Actually, it adds about 150 milliseconds to every single write. Keep sync standbys in a nearby zone, 1 to 2 milliseconds away, and replicate across regions asynchronously.

**Show:** Struck-through myth card `YOU MIGHT THINK: "Sync across continents is cheap"`. Below: `LEADER` -> ocean link `~150 ms EVERY WRITE` (red, x) -> `FAR REGION`; and `LEADER` -> `NEARBY ZONE` (`~1–2 ms`, green, check) with chip `CROSS-REGION: ASYNC`.

## Scene 13: Common mistakes
*Source: Common mistakes*

**Headline:** Three replication ==mistakes== to avoid

**Say:** Avoid three mistakes. With every follower synchronous, one lagging analytics replica freezes every checkout. Asynchronous replicas can lose committed rows on failover. And unmonitored lag turns a 10 millisecond window into a 10-minute loss.

**Show:** Three rows with red x-badges: `SYNC ON ALL FOLLOWERS` -> `One lagging replica freezes checkout`; `"ASYNC NEVER LOSES ROWS"` -> `Unshipped commits vanish on failover`; `NO LAG MONITORING` -> `10 ms window → 10-minute loss`.

## Scene 14: Close
*Source: Recap; closing line*

**Headline:** Next: bugs from replication ==lag==

**Say:** Now you know how updates reach followers. Next, lesson 8.3 explores the weird user-facing bugs caused by asynchronous replication lag, and how to prevent them.

**Show:** Recap checklist ticks in:
- `SYNC: ZERO LOSS, SLOWER WRITES`
- `ASYNC: FAST, MAY LOSE COMMITS`
- `SEMI-SYNC: FIRST 1 NEARBY`

Then end card: `Next · 8.3 Replication lag and read anomalies` and `learn-with-will.github.io/system-design`.
