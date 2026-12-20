---
lesson: replication-lag
number: "8.3"
title: "Replication lag and read anomalies"
next: { number: "8.4", title: "Multi-leader and leaderless replication" }
url: https://learn-with-will.github.io/system-design/lesson/replication-lag
---

# Script: Replication lag and read anomalies

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it (key idea)*

**Headline:** A ==200 ms== delay looks like lost data

**Say:** A 200 millisecond delay on a read replica can make users think BookShelf lost their order, or made time run backward.

**Show:** `LEADER` -> link labelled `200 ms behind` -> `READ REPLICA`. Two user chips appear: `"MY ORDER IS GONE?"` (red) and `"TIME WENT BACKWARD?"` (amber).

## Scene 2: What replication lag is
*Source: Why you need it*

**Headline:** ==Replication lag==: followers trail the leader

**Say:** Asynchronous followers usually trail the leader by a few milliseconds, or several seconds during heavy sales or backups. That gap is replication lag, and it causes three bugs.

**Show:** A `LEADER` timeline bar ahead of a `FOLLOWER` bar; the gap between them is labelled `REPLICATION LAG` with chips `A FEW MS` and `SECONDS DURING SALES OR BACKUPS`. Chip: `3 CLASSIC BUGS`.

## Scene 3: Missing your own write
*Source: 1. Missing your own write (story, sequence diagram)*

**Headline:** Saved the address, then it ==vanished==

**Say:** Bug one: missing your own write. A shopper saves a new shipping address. The leader commits it and replies 200 OK. 50 milliseconds later, the browser reloads the page from a follower 2 seconds behind.

**Show:** The lesson's sequence: `READER` -> `PUT /account/address` -> `PRIMARY LEADER` -> `200 OK (SAVED)`; then `READER` -> `GET /account (50 ms later)` -> `LAGGING FOLLOWER` (`2 s behind`, red).

## Scene 4: The stale reply
*Source: 1. Missing your own write (story, sequence diagram)*

**Headline:** Stale reads cause ==repeat== submissions

**Say:** The follower hasn't replayed the update yet, so the old address appears. The shopper thinks the save failed, and submits it three more times.

**Show:** `LAGGING FOLLOWER` -> `OLD ADDRESS!` (red, x badge) -> `READER`. Then three amber `SAVE` cards stack up with a counter label `3 MORE SUBMITS`.

## Scene 5: Read-your-writes
*Source: 1. How to fix it (Read-Your-Writes consistency)*

**Headline:** ==Read-your-writes==: recent writers read the leader

**Say:** The fix is read-your-writes. For 5 to 10 seconds after a write, read that user's profile from the leader; other users still read followers. Or record the write's log position, and read from a follower caught up to it.

**Show:** `RECENT WRITER` -> `LEADER` (`5–10 s window`, green). `OTHER USERS` -> `FOLLOWERS`. Below, an alternative card: `OR: CHECK THE WAL POSITION (LSN)` -> `CAUGHT-UP FOLLOWER`.

## Scene 6: The code's decision
*Source: 1. read-your-writes.js and notes ① ②*

**Headline:** Wrote in the last ==5 seconds==?

**Say:** The lesson's code checks when this reader last wrote. Within 5 seconds, the read goes to the leader; otherwise, to the follower pool. So over 99 percent of traffic still scales on followers.

**Show:** Short code card (2 lines, first highlighted then second): `const justWrote = Date.now() - lastWriteMs < 5000;` and `const db = justWrote ? leaderDb : followerPool;`. Beside it a decision card `LAST WRITE < 5 s?` branching `YES` -> `LEADER` and `NO` -> `FOLLOWER POOL` (chip `99%+ OF TRAFFIC`).

## Scene 7: Moving backward in time
*Source: 2. Moving backward in time*

**Headline:** Refresh twice, and time runs ==backward==

**Say:** Bug two: moving backward in time. A reader refreshes a book's reviews twice. The first hits follower A, 5 milliseconds behind, showing a new 5-star review. The second hits follower B, 600 milliseconds behind, and the review vanishes.

**Show:** `READER` with two arrows: `REFRESH 1` -> `FOLLOWER A` (`5 ms lag`, green, `★★★★★ new review`); `REFRESH 2` -> `FOLLOWER B` (`600 ms lag`, red, `Review gone`, x badge).

## Scene 8: Monotonic reads
*Source: 2. How to fix it (Monotonic Reads)*

**Headline:** Pin each user to ==one== replica

**Say:** The fix is monotonic reads. Route all of one user's reads to one replica, for example by hashing their user ID. That replica only moves forward through the log, so the reader never jumps backward.

**Show:** `READER` -> `HASH(user_id)` -> `FOLLOWER A` (pinned, check badge), with `FOLLOWER B` greyed out. Chip `STRICTLY FORWARD THROUGH THE WAL`.

## Scene 9: Answer before question
*Source: 3. Out-of-order cause and effect*

**Headline:** The answer appears ==before== the question

**Say:** Bug three: out-of-order cause and effect. With shards, an author posts a question on shard 1, and a reader answers on shard 2. The shards replicate at different speeds, so a lagging observer sees the answer first.

**Show:** `SHARD 1` (`Question`, slow replication) and `SHARD 2` (`Answer`, fast replication) feeding an `OBSERVER` timeline where `ANSWER` lands before `QUESTION` (red alert).

## Scene 10: Consistent prefix reads
*Source: 3. How to fix it (Consistent Prefix Reads)*

**Headline:** Keep a thread on ==one== partition

**Say:** The fix is consistent prefix reads. Place causally related records, like every message in one Q and A thread, on the same partition, so they follow one ordered stream.

**Show:** One `PARTITION` card holding `QUESTION` then `ANSWER` in order, linked by a single `ONE ORDERED STREAM` arrow to the `OBSERVER`, who sees `QUESTION → ANSWER` (check badge).

## Scene 11: Three anomalies, three guarantees
*Source: Three anomalies (summary table)*

**Headline:** Three anomalies, three ==guarantees==

**Say:** Side by side: a vanished edit needs read-your-writes. A backward refresh needs monotonic reads. An answer before its question needs consistent prefix.

**Show:** Three rows: `STALE OWN EDIT` -> `READ-YOUR-WRITES` (`Leader briefly, or LSN`); `BACKWARD REFRESH` -> `MONOTONIC READS` (`One replica per user`); `ANSWER BEFORE QUESTION` -> `CONSISTENT PREFIX` (`Thread on one shard`).

## Scene 12: Lag is not always small
*Source: You might think / Actually*

**Headline:** Lag can jump from 10 ms to ==minutes==

**Say:** You might think lag always stays under 10 milliseconds in a fast data center. Actually, a heavy analytical query, a bulk update, or a network hiccup can push it to minutes. Alert on lag bytes, and pull heavily lagging followers out of the read pool.

**Show:** Struck-through myth card `YOU MIGHT THINK: "Lag is always under 10 ms"`. Three amber causes (`HEAVY ANALYTICAL QUERY`, `BULK UPDATE`, `NETWORK HICCUP`) -> follower lag counter `10 ms → MINUTES` (red). Green chips `ALERT ON LAG BYTES` and `PULL LAGGING FOLLOWERS`.

## Scene 13: Common mistakes
*Source: Common mistakes*

**Headline:** Three lag ==mistakes== to avoid

**Say:** Avoid three mistakes. Run password and permission checks on the leader, not lagging followers. Pin reads by user or session, not IP address, since phones change addresses. And don't send every read to the leader; that defeats read replicas.

**Show:** Three rows with red x-badges: `SECURITY CHECKS ON FOLLOWERS` -> `Route them to the leader`; `PIN BY IP ADDRESS` -> `Pin by user_id or session ID`; `ALL READS TO THE LEADER` -> `Scope leader reads narrowly`.

## Scene 14: Close
*Source: Recap; closing line*

**Headline:** Next: ==no single leader== at all

**Say:** So far, one leader owns all writes. Next, lesson 8.4 removes the single leader entirely, with multi-leader and leaderless quorum replication.

**Show:** Recap checklist ticks in:
- `READ-YOUR-WRITES`
- `MONOTONIC READS`
- `CONSISTENT PREFIX`

Then end card: `Next · 8.4 Multi-leader and leaderless replication` and `learn-with-will.github.io/system-design`.
