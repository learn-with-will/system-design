---
slug: replication-lag
title: "Replication lag and read anomalies"
topic: replication
kind: concept
summary: "Diagnose disappearing updates, time-travel refreshes, and out-of-order replies caused by replication lag — and fix each."
goal: "Identify read-after-write, monotonic read, and consistent prefix anomalies and implement practical mitigations."
requires: [sync-vs-async-replication]
youtube: ZvoTj-kwGto
youtubeLength: "3:09"
aliases: [replication-lag-and-read-anomalies]
tags: [replication-lag, read-your-writes, monotonic-reads, consistency]
related: [single-leader-replication, sync-vs-async-replication, eventual-and-causal-consistency]
---
## Why you need it

> **Key idea:** Even a **200-millisecond** delay on a read replica makes users think BookShelf lost
> their order or made time run backward.

Once BookShelf routes reads to asynchronous followers, followers usually trail the leader by a few
milliseconds — or several seconds during heavy sales or backups. That gap is called **replication
lag**, and it causes three classic, confusing bugs.

## Three anomalies caused by replication lag

### 1. Missing your own write (Read-after-write anomaly)
A shopper updates their shipping address on BookShelf and clicks **Save**. The browser immediately
reloads the profile page, hitting a lagging follower that has not replayed the update yet. The old
address appears! The shopper thinks the save failed and submits it three more times.

```sequence
@steps
actor reader: BookShelf reader
actor leader: Primary leader @primary
actor follower: Lagging follower | 2s behind @red
reader -> leader: PUT /account/address (New address)
= The update commits cleanly on the leader.
leader --> reader: 200 OK (Saved)
= The browser redirects to the account page.
reader -> follower: GET /account (50 ms later)
= The load balancer sends the read to an async follower that has not applied the WAL yet.
follower --> reader: Old address!
= The reader sees stale data and thinks their save disappeared.
```

**How to fix it (Read-Your-Writes consistency):**
- Read a user's **own editable profile or recent order** from the leader for a short window (for
  example, 5–10 seconds) after they write, while letting other users' reads hit followers.
- Or record the write's WAL position (LSN) and route the user's next read only to a follower that
  has caught up to at least that LSN.

```javascript
// src/read-your-writes.js
export async function getAccount(userId, redis, leaderDb, followerPool) {
  const lastWriteMs = Number(await redis.get(`last_write:${userId}`) || 0);
  const justWrote = Date.now() - lastWriteMs < 5000;      // ①

  const db = justWrote ? leaderDb : followerPool;         // ②
  const res = await db.query('SELECT id, name, address FROM users WHERE id = $1', [userId]);
  return res.rows[0];
}
```

① Check whether this reader wrote within the last 5 seconds.
② Only that writer's immediate reloads hit the leader; 99%+ of global traffic still scales on
followers.

### 2. Moving backward in time (Monotonic read anomaly)
A reader refreshes a book's reviews page twice:
- Refresh 1 hits **Follower A** (5 ms lag) → shows a brand-new 5-star review.
- Refresh 2 hits **Follower B** (600 ms lag) → the review vanishes!

To the user, time just jumped backward.

**How to fix it (Monotonic Reads):** Route all of a given user's read queries to the **same
replica** (for example, by hashing `user_id` to pick a follower, failing over only if that follower
dies). Because one replica moves strictly forward through the WAL, the reader never jumps backward.

### 3. Out-of-order cause and effect (Consistent prefix anomaly)
In sharded databases (Chapter 9), two related writes may live on different shards that replicate at
different speeds. If an author posts a question on Shard 1 and a reader posts an answer on Shard 2,
a lagging observer can see the **answer** appear before the **question**!

**How to fix it (Consistent Prefix Reads):** Place causally related records (such as all messages
in one Q&A thread) on the same partition so they follow one ordered replication stream.

| Anomaly | What the user sees | Guarantee that fixes it | Practical fix |
|---|---|---|---|
| Stale own edit | "I saved my address and it vanished!" | **Read-your-writes** | Read from leader briefly after a write, or check LSN |
| Backward refresh | "That review was here a second ago!" | **Monotonic reads** | Pin each user's reads to one replica |
| Answer before question | Reply appears with no question | **Consistent prefix** | Keep causal threads on the same shard |

> **You might think:** Replication lag is always under 10 milliseconds in a fast cloud data center.
>
> **Actually:** A heavy analytical query, a huge bulk `UPDATE`, or a network hiccup can starve a
> follower's WAL apply thread and push lag from 10 ms to **minutes**. Alert on lag bytes (such as
> PostgreSQL's `pg_wal_lsn_diff`) and automatically pull heavily lagging followers out of the read
> pool.

## Common mistakes

- **Running permission or password checks against lagging followers.** If a compromised user resets
  their password or gets banned, an async follower may keep accepting the old credentials until it
  catches up. Route security-sensitive checks to the leader.
- **Pinning monotonic reads by IP address.** Mobile phones switch IPs across cell towers; pin by
  authenticated `user_id` or session ID instead.
- **Sending all reads to the leader to "avoid lag bugs."** That defeats the entire purpose of read
  replicas. Scope leader reads narrowly to recent writers and security checks.

## Recap

- **Replication lag** is the delay between a leader commit and an async follower applying it.
- Lag causes three classic anomalies: missing your own writes, non-monotonic "time travel"
  refreshes, and out-of-order causal events.
- Fix them with **read-your-writes** (short leader window or LSN check), **monotonic reads**
  (per-user replica affinity), and **consistent prefix** partitioning.
- Monitor lag continuously and pull severely lagging replicas out of the read rotation.

**So far, one leader owns all writes.** Next, lesson 8.4 removes the single leader entirely with
multi-leader and leaderless quorum replication.
