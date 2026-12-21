---
slug: distributed-locks-and-leases
title: "Distributed locks and leases"
topic: coordination
kind: concept
summary: "Use leases and fencing tokens to prevent zombie workers from corrupting shared state after pauses or network delays."
goal: "Explain why TTL locks alone cannot guarantee mutual exclusion and how fencing tokens and consensus-backed leases protect shared storage."
requires: [consensus-and-raft]
youtube: Dbxd9Xood2c
youtubeLength: "3:13"
aliases: []
tags: [distributed-locks, leases, fencing-tokens, etcd, redis]
related: [idempotency-keys, sync-vs-async-replication]
---

## Why you need it

Every night, BookShelf runs a publisher payout worker that calculates royalties and writes settlement records. You deploy three worker replicas so a single crash does not stop payouts — but if two replicas run the same settlement batch at once, publishers get paid twice.

Your first instinct is a **distributed lock**: acquire a key in Redis before running the job, and delete it when done. That works for simple coordination, until a worker pauses or fails over at the worst possible moment.

## Leases and safe lock release

Never grant a distributed lock without an expiration time. If Worker A acquires a lock and its host loses power, no other worker could ever make progress. Instead, distributed systems use a **lease**: a lock with a Time-To-Live (TTL) that the holder must periodically renew (keepalive) while working.

Even with a lease, releasing a lock safely requires an atomic compare-and-delete. Suppose Worker A's lease expires after 30 seconds, Worker B acquires the lock with a new owner token, and then Worker A finishes late and runs a plain `DEL payout:2026-04`. Worker A just deleted **Worker B's** lock!

In Redis, you acquire atomically with `SET key token NX PX 30000` and release with an atomic Lua script that verifies the owner token first:

```lua
/* lock-release.lua */
-- KEYS[1]: lock key (e.g. "lock:payout:2026-04")
-- ARGV[1]: unique token owned by the releasing worker
if redis.call("GET", KEYS[1]) == ARGV[1] then
  return redis.call("DEL", KEYS[1])
else
  return 0
end
```

## The GC pause hazard and fencing tokens

Safe release still does not stop a subtle failure: **client pauses**. Suppose Worker A acquires the lease, then freezes for 40 seconds during a stop-the-world garbage collection pause (or a long disk stall, or delayed packets).

While Worker A is frozen, its 30-second lease expires. Worker B legitimately acquires the lease and writes the settlement file. Then Worker A wakes up, unaware that 40 seconds elapsed, and writes its stale settlement right on top of Worker B's data.

> **Key idea:** A lock service alone cannot guarantee mutual exclusion against paused clients. The **storage system itself** must reject stale writes using a monotonically increasing **fencing token**.

> **Term:** **Fencing token** — a strictly increasing number issued by the lock service on every new lease acquisition; the downstream storage server records the highest token it has seen and rejects any write carrying a smaller token.

```sequence
@steps
actor wa: Worker A @amber
actor wb: Worker B @primary
actor etcd: Lock Service (etcd) @blue
actor db: Settlement DB @neutral
wa -> etcd: Acquire lease
= Worker A requests the payout lease.
etcd --> wa: Lease granted (token = 33)
= Raft issues monotonically increasing fencing token 33.
note wa: 40s GC pause; lease expires! @red
= Worker A freezes unaware that its 30-second TTL expired.
wb -> etcd: Acquire lease
= After expiry, Worker B acquires the lock cleanly.
etcd --> wb: Lease granted (token = 34)
= Lock service issues higher fencing token 34.
wb -> db: Write payout (token = 34)
= Storage checks 34 > last_seen and commits Worker B's payout.
db --> wb: OK (last_token = 34)
= Settlement DB records 34 as the new high-water mark.
wa -> db: Write payout (token = 33)
= Zombie Worker A wakes up and sends its stale write.
db --> wa: REJECTED (33 < 34)
= Storage rejects the lower token, preventing data corruption.
```

In PostgreSQL, checking a fencing token is a single conditional update: `UPDATE settlements SET status = 'PAID', fence_token = 34 WHERE batch_id = '2026-04' AND fence_token < 34`. If `0` rows match, the worker knows it lost leadership and aborts.

## Choosing between Redis locks and consensus-backed leases

Before picking a lock backend, ask Martin Kleppmann's foundational question: **why do you want this lock?**

| Lock purpose | What breaks if two workers overlap? | Recommended backend |
|---|---|---|
| **Efficiency** (e.g., avoid regenerating the same expensive bestseller report twice) | Wasted CPU or duplicate external API call — no data corruption | Single-node Redis (`SET NX PX` + Lua release) is fast and simple |
| **Correctness** (e.g., publisher payouts, database primary election, file writes) | Corrupted data, double charges, or split-brain | Consensus-backed store (**etcd** or **ZooKeeper**) issuing monotonic **fencing tokens** checked by storage |

> **You might think:** Using the Redlock algorithm across five independent Redis nodes gives you a correctness-grade distributed lock without needing Raft.
>
> **Actually:** As Martin Kleppmann demonstrated, Redlock still depends on bounded wall-clock assumptions across nodes (NTP jumps can expire leases prematurely) and does **not** produce a strictly monotonic fencing token. For correctness-critical mutual exclusion, use a Raft/Paxos store like etcd plus storage-side fencing.

With **etcd** (backed by Raft), leases are built directly into the API, and every key modification receives a cluster-wide monotonic `mod_revision` you can pass downstream as your fencing token:

```bash
# Create a 30-second lease and attach a lock key to it
LEASE_ID=$(etcdctl lease grant 30 | awk '{print $2}')
etcdctl put /locks/payout-2026-04 worker-a --lease=$LEASE_ID --write-out=json
# Response header.revision (e.g. 34) serves as your monotonic fencing token

# Keep the lease alive while the worker is healthy
etcdctl lease keep-alive $LEASE_ID
```

## Common mistakes

- **Using blind `DEL` to release a lock:** Always compare the unique owner token atomically (via Lua in Redis or compare-and-swap in etcd) so a slow worker never deletes a successor's lock.
- **Checking the lease once at job start and assuming safety:** A process can pause for seconds at *any* line of code — right before sending the final database write. Only storage-side fencing closes that window.
- **Relying on asynchronous Redis failover for correctness locks:** If a Redis primary grants a lock and crashes before replicating the key to its replica, the promoted replica grants the exact same lock to a second worker.
- **Setting a lease TTL too short without renewal:** If a job takes 25 seconds and the lease expires in 20 seconds without a background keepalive, legitimate work overlaps constantly.

## Recap

- Always attach a **TTL (lease)** to distributed locks so crashed workers never hold resources forever, and release locks with an atomic owner-token check.
- Process pauses (GC, swap, network delays) let a slow worker wake up after its lease expires and overwrite newer state.
- Defend correctness-critical storage with monotonically increasing **fencing tokens** issued by a consensus-backed store (**etcd** / **ZooKeeper**) and validated by the database on every write.
- Use simple Redis locks for **efficiency**; use consensus leases plus fencing tokens for **correctness**.

With multi-service coordination and consensus in place, Chapter 15 shifts to **resilience and failure design** — containing partial failures before they take down the entire bookstore.
