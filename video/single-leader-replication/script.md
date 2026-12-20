---
lesson: single-leader-replication
number: "8.1"
title: "Single-leader replication"
next: { number: "8.2", title: "Synchronous and asynchronous replication" }
url: https://learn-with-will.github.io/system-design/lesson/single-leader-replication
---

# Script: Single-leader replication

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** All of BookShelf on ==one== database

**Say:** BookShelf now has stateless web servers behind load balancers. Yet every order and every book still lives on one single PostgreSQL machine.

**Show:** `LOAD BALANCER` -> three `WEB SERVER` cards (`Stateless`) -> one `POSTGRESQL` card (`All orders & books`), with chip `ONE MACHINE`.

## Scene 2: One machine, two risks
*Source: Why you need it*

**Headline:** One machine means ==offline== and overloaded

**Say:** If that server's SSD fails, or it needs a kernel reboot, the whole bookstore goes offline. And as catalog queries keep climbing, that one CPU will eventually saturate.

**Show:** Central `POSTGRESQL` card turns red (alert, x badge). Left: `SSD FAILS · KERNEL REBOOT` -> red chip `WHOLE STORE OFFLINE`. Right: `CATALOG QUERIES CLIMBING` -> amber chip `ONE CPU SATURATES`.

## Scene 3: What replication is
*Source: Why you need it (key idea, definition)*

**Headline:** ==Replication== keeps copies on many machines

**Say:** Replication means keeping copies of the same data on multiple separate machines, connected over a network. It buys three things: fault tolerance, read scaling, and lower geographic latency.

**Show:** Three `DATABASE` cards (`Same data`) joined by network links. Below, three chips appear in turn: `FAULT TOLERANCE`, `READ SCALING`, `LOWER GEOGRAPHIC LATENCY`.

## Scene 4: Three topologies
*Source: Three replication topologies (table)*

**Headline:** Three ways to arrange ==replicas==

**Say:** Databases arrange replicas in three ways. In single-leader, one primary accepts every write. In multi-leader, several regional leaders accept writes. In leaderless, any replica accepts writes, through quorums.

**Show:** Three columns appear in turn: `SINGLE-LEADER` (`One primary accepts writes · PostgreSQL, MySQL, MongoDB`), `MULTI-LEADER` (`Several regional leaders · Multi-region Aurora, Couchbase`), `LEADERLESS` (`Any replica, via quorums · Cassandra, DynamoDB, Riak`).

## Scene 5: Why single-leader is the default
*Source: Three replication topologies (write conflicts column, closing paragraph)*

**Headline:** One leader means ==zero== merge conflicts

**Say:** Multi-leader and leaderless setups get write conflicts they must resolve. Single-leader is the default for transactional apps like BookShelf, because one leader gives every write a single, clean order.

**Show:** Two amber outline cards `MULTI-LEADER` (`Conflicts · must resolve`) and `LEADERLESS` (`Conflicts · versions & quorums`), each with a warn badge. Below, a green card `SINGLE-LEADER` (`One clean write order · zero merge conflicts`) with a check badge.

## Scene 6: Every write goes to the leader
*Source: How single-leader replication works (key idea, sequence steps 1–2)*

**Headline:** Every write goes to the ==leader==

**Say:** Here is how it works. A checkout write, an insert into the orders table, must go to the single leader. PostgreSQL appends the transaction sequentially to its write-ahead log, and commits.

**Show:** `CHECKOUT APP` -> arrow labelled `INSERT INTO orders ...` -> `PRIMARY LEADER` (`Read + write`). Below the leader, a `WRITE-AHEAD LOG (WAL)` card with chip `APPEND & COMMIT`.

## Scene 7: Streaming the WAL
*Source: How single-leader replication works (sequence steps 3–5)*

**Headline:** The leader ==streams== its log to followers

**Say:** The leader then ships that exact log stream to each connected follower. Each follower replays the changes in order, so its tables stay in sync. And checkout receives its confirmation: two-oh-one, Created.

**Show:** `PRIMARY LEADER` -> link labelled `STREAM WAL BYTES` with moving packets -> `FOLLOWER REPLICA` (`Read-only · replay WAL in order`, green). A return arrow to `CHECKOUT APP` labelled `201 CREATED` with a check badge.

## Scene 8: Followers absorb reads
*Source: How single-leader replication works (sequence steps 6–7, pg_stat_replication query)*

**Headline:** Followers ==absorb== the read traffic

**Say:** Meanwhile, read-heavy catalog queries spread across the read-only followers, while the leader focuses on writes. On the leader, PostgreSQL can list every connected follower and its live lag.

**Show:** `CATALOG APP` -> arrows labelled `SELECT * FROM books ...` to two `FOLLOWER` cards (`Read-only`); `PRIMARY LEADER` (`Focuses on writes`) beside them. Bottom chip: `pg_stat_replication · write_lag · replay_lag`.

## Scene 9: Reads scale, writes do not
*Source: How single-leader replication works (closing paragraph); Common mistakes (heavy writes)*

**Headline:** More followers scale reads, ==not writes==

**Say:** Notice what this scales, and what it does not. Adding five followers multiplies read capacity. But write throughput is still bounded by the single leader, because every follower must replay every write.

**Show:** Five `FOLLOWER` cards pop in a row; a green bar `READ CAPACITY` grows. Above, one `LEADER` card with an amber bar `WRITE THROUGHPUT` that stays short, and chip `STILL ONE LEADER`.

## Scene 10: Failover
*Source: Failover and the split-brain hazard (steps 1–3)*

**Headline:** Failover: detect, elect, ==reconfigure==

**Say:** When the leader dies, the cluster runs a failover. Health checks notice it stopped replying, for a window of, say, 15 to 30 seconds. The follower with the most up-to-date log is promoted. Then proxies and DNS route new writes to it.

**Show:** Three numbered cards left to right: `1. DETECT` (`No reply for 15–30 s`), `2. ELECT` (`Freshest WAL · Raft or Patroni + etcd`), `3. RECONFIGURE` (`Proxies & DNS → new leader`), linked by arrows.

## Scene 11: Split-brain
*Source: Failover and the split-brain hazard (split-brain paragraph)*

**Headline:** ==Split-brain==: two leaders at once

**Say:** The scariest failover bug is split-brain. A brief network cut isolates the old leader. The followers promote a new one, but the old leader keeps accepting writes. Now two active leaders write conflicting orders.

**Show:** A red dashed `NETWORK CUT` line down the middle. Left: `OLD LEADER` (`Still accepting writes`). Right: `NEW LEADER` (`Promoted by followers`). Both receive `APP` write arrows; red chip `CONFLICTING ORDERS` with alert.

## Scene 12: Quorums and fencing
*Source: Failover and the split-brain hazard (prevention); Common mistakes (failover without fencing)*

**Headline:** Quorums and ==fencing== stop split-brain

**Say:** Production clusters prevent split-brain two ways. Majority quorums: only the side with more than half the nodes may elect a leader. And fencing: forcibly disconnecting or powering off the old leader.

**Show:** Two green cards with check badges: `MAJORITY QUORUMS` (`Only the side with more than half may elect`) and `FENCING` (`Disconnect or power off the old leader`). The old leader card greys out with an x badge.

## Scene 13: Replicas are not backups
*Source: You might think / Actually; Common mistakes (replicas as backups)*

**Headline:** Replicas copy ==mistakes== too

**Say:** You might think three replicas mean you need no backups. Actually, replication copies mistakes just as fast. Delete every order by accident, and each follower replays it in milliseconds. Point-in-time backups are what protect against human error.

**Show:** Struck-through myth card `YOU MIGHT THINK: "3 replicas = no backups"`. Below: `DELETE FROM orders;` (red) -> three `FOLLOWER` cards turning red. Green card `POINT-IN-TIME BACKUPS` (`Separate object storage`) with check badge.

## Scene 14: Close
*Source: Recap; closing line*

**Headline:** Next: confirm now, or ==wait==?

**Say:** You now know how single-leader clusters copy data. Next, lesson 8.2 tackles the hardest knob on every replica: waiting for followers before confirming a write, or confirming immediately.

**Show:** Recap checklist ticks in:
- `ONE LEADER STREAMS ITS WAL`
- `FAILOVER WITH QUORUMS + FENCING`
- `REPLICAS ARE NOT BACKUPS`

Then end card: `Next · 8.2 Synchronous and asynchronous replication` and `learn-with-will.github.io/system-design`.
