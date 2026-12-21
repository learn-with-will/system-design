---
lesson: distributed-locks-and-leases
number: "14.5"
title: "Distributed locks and leases"
next: { number: "15.1", title: "Partial failure, failure domains and SPoFs" }
url: https://learn-with-will.github.io/system-design/lesson/distributed-locks-and-leases
---

# Script: Distributed locks and leases

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Simple locks break when ==workers pause==

**Say:** BookShelf runs 3 publisher payout worker replicas so a crash does not stop royalties, but two replicas running together pay publishers twice. A simple Redis lock helps until a worker pauses or fails over.

**Show:** `3 PAYOUT WORKER REPLICAS` -> `REDIS LOCK` (`SET key`) -> warning `2 RUNNING TOGETHER = PUBLISHERS PAID TWICE` (`Breaks on pause or failover`, red alert, x badge).

## Scene 2: Leases
*Source: Leases and safe lock release (para 1)*

**Headline:** Attach a ==TTL lease== to every lock

**Say:** Never grant a distributed lock without expiration, because a host losing power deadlocks every worker forever. Instead, use a lease: a lock with a time-to-live that the holder renews periodically while healthy.

**Show:** Left red `LOCK WITHOUT EXPIRATION` (`Host loses power -> Deadlock forever`, x badge) vs right teal `LEASE (LOCK WITH TTL)` (`Periodic keepalive renewal while working`, check).

## Scene 3: Atomic compare-and-delete
*Source: Leases and safe lock release (para 2 & Lua)*

**Headline:** Verify ==owner tokens== before deleting locks

**Say:** If Worker A's 30-second lease expires, Worker B acquires the lock, and a late Worker A runs a plain delete, it deletes Worker B's lock. Release safely using an atomic Lua script that verifies the owner token.

**Show:** `WORKER A (EXPIRED 30s)` —`Plain DEL`→ `DELETES WORKER B'S LOCK!` (red x) vs Lua card (`lock-release.lua`): `if redis.call("GET", KEYS[1]) == ARGV[1] then DEL`, green check.

## Scene 4: The GC pause hazard
*Source: The GC pause hazard and fencing tokens (paras 1–2)*

**Headline:** Garbage collection pauses create ==zombie writers==

**Say:** Suppose Worker A gets a 30-second lease and freezes for 40 seconds in a garbage collection pause. Its lease expires, Worker B writes the settlement, and zombie Worker A wakes up and overwrites it.

**Show:** Timeline: `WORKER A: 30s LEASE` -> `40s GC PAUSE (EXPIRED!)` (red) while `WORKER B WRITES SETTLEMENT` (blue) -> `ZOMBIE WORKER A OVERWRITES DATA!` (red alert, x badge).

## Scene 5: Fencing tokens
*Source: The GC pause hazard and fencing tokens (Key idea & Term)*

**Headline:** Storage itself must enforce ==fencing tokens==

**Say:** A lock service alone cannot guarantee mutual exclusion against paused clients. The storage system itself must reject stale writes using a monotonically increasing fencing token issued on every new lease acquisition.

**Show:** `LOCK SERVICE` —`Issues monotonic fencing token`→ `STORAGE SERVER` (`Records highest token seen · Rejects smaller tokens`, green check).

## Scene 6: Sequence with etcd & DB
*Source: The GC pause hazard and fencing tokens (sequence diagram)*

**Headline:** Reject stale tokens ==below high-water mark==

**Say:** Watch E-T-C-D protect the database. Worker A gets token 33 and pauses 40 seconds. Worker B acquires token 34 and commits, saving 34 as the high-water mark. When zombie Worker A sends token 33, storage rejects it.

**Show:** `ETCD`: `Worker A -> token 33 (40s GC pause)` and `Worker B -> token 34` -> `SETTLEMENT DB` (`Commits token 34 · last_token = 34`, green check; `Rejects Worker A token 33 (33 < 34)`, red x).

## Scene 7: PostgreSQL & etcd implementation
*Source: The GC pause hazard (PostgreSQL SQL) & Choosing... (etcd bash)*

**Headline:** Check tokens in SQL, issue via ==etcd==

**Say:** PostgreSQL checks that the stored fence token is below 34, matching 0 rows when stale. With Raft-backed E-T-C-D, leases are built into the A-P-I and return a monotonic modification revision as your token.

**Show:** Left SQL card (`WHERE batch_id = '2026-04' AND fence_token < 34`, `0 rows = stale -> abort`) and right etcd card (`etcdctl lease grant 30`, `header.revision (34) = fencing token`, `lease keep-alive`, teal check).

## Scene 8: Efficiency vs correctness
*Source: Choosing between Redis locks and consensus-backed leases (table)*

**Headline:** Pick ==Redis for efficiency==, consensus for correctness

**Say:** Ask Martin Kleppmann's question: why want this lock? For efficiency, avoiding duplicate reports, fast single-node Redis with Lua suffices. For correctness, like payouts or primary election, use E-T-C-D or ZooKeeper with storage fencing.

**Show:** Left blue `EFFICIENCY` (`Duplicate report = wasted CPU only -> Single-node Redis SET NX PX + Lua`) vs right green `CORRECTNESS` (`Payouts & primary election -> etcd / ZooKeeper + fencing tokens`, check).

## Scene 9: Myth vs fact — Redlock
*Source: You might think / Actually*

**Headline:** Redlock lacks ==monotonic fencing tokens== for correctness

**Say:** You might think Redlock across 5 independent Redis nodes gives a correctness-grade lock without Raft. Actually, Redlock relies on bounded wall-clock assumptions where N-T-P jumps expire leases prematurely, and it produces no strictly monotonic fencing token.

**Show:** Struck-through myth `YOU MIGHT THINK: "Redlock across 5 Redis nodes gives correctness without Raft"`. Left amber `BOUNDED WALL-CLOCK ASSUMPTIONS` (`NTP jumps expire leases early`, warn badge) vs right red `NO FENCING TOKENS` (`Use Raft/Paxos + storage fencing`, x badge).

## Scene 10: Mistakes 1 & 2 — Blind DEL & start-only check
*Source: Common mistakes (bullets 1 and 2)*

**Headline:** Never release blindly or ==check leases once==

**Say:** Avoid two subtle mistakes. Never release a lock with a blind delete instead of an atomic owner-token check. And never check the lease only at job start, because a pause right before the final write still needs storage fencing.

**Show:** Left red card `BLIND DEL RELEASE` (`Slow worker deletes successor's lock · Check owner token`, x badge) and right red card `CHECK LEASE ONLY AT START` (`Pause can hit right before final DB write`, x badge).

## Scene 11: Mistakes 3 & 4 — Async failover & short TTL
*Source: Common mistakes (bullets 3 and 4)*

**Headline:** Avoid async failover and ==unrenewed short TTLs==

**Say:** Never trust asynchronous Redis failover for correctness, because a primary crash before replication lets the promoted replica grant a duplicate lock. Also keep leases renewed: a 25-second job on an unrenewed 20-second T-T-L overlaps constantly.

**Show:** Left red card `ASYNC REDIS FAILOVER` (`Primary dies before replication -> Replica grants duplicate lock`, x badge) and right red card `SHORT UNRENEWED TTL` (`25s job on 20s lease overlaps without keepalive`, x badge).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next chapter: contain failures with ==failure domains==

**Say:** You now know how leases, atomic release, and consensus-backed fencing tokens stop zombie workers from corrupting storage. Next, Chapter 15 shifts to resilience, starting with lesson 15.1 on partial failure, failure domains, and single points of failure.

**Show:** Recap checklist ticks in:
- `ATTACH TTL LEASES + ATOMIC OWNER-TOKEN RELEASE`
- `STOP ZOMBIE WRITERS WITH MONOTONIC FENCING TOKENS`
- `REDIS FOR EFFICIENCY · ETCD/ZOOKEEPER + FENCING FOR CORRECTNESS`

Then end card: `Next · 15.1 Partial failure, failure domains and SPoFs` and `learn-with-will.github.io/system-design`.
