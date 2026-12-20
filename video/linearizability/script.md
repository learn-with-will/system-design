---
lesson: linearizability
number: "10.1"
title: "Linearizability and strong consistency"
next: { number: "10.2", title: "Eventual, causal and client-centric consistency" }
url: https://learn-with-will.github.io/system-design/lesson/linearizability
---

# Script: Linearizability and strong consistency

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it (introductory terminology)*

**Headline:** Strong consistency means ==five== different things

**Say:** Engineers casually say strong consistency to mean five different things. In distributed systems theory and Designing Data-Intensive Applications, the precise guarantee most people mean is linearizability, also called atomic consistency.

**Show:** Ambiguous `STRONG CONSISTENCY` banner fanning out into 5 hazy paths, converging onto one highlighted teal card `LINEARIZABILITY (ATOMIC CONSISTENCY)`.

## Scene 2: The single-copy illusion
*Source: Why you need it (Key idea)*

**Headline:** Act like ==one== copy of data

**Say:** Linearizability makes a multi-machine cluster behave as if there were only one copy of the data, updated instantaneously at a single point in real time.

**Show:** Multi-machine cluster (`Node 1`, `Node 2`, `Node 3`) collapsing visually into one glowing teal `SINGLE ATOMIC COPY` card on a real-time axis.

## Scene 3: Recency rule
*Source: Why you need it (definition callout)*

**Headline:** Reads never return an ==older== value

**Say:** It is a real-time recency guarantee on a single object. Once a write finishes, every subsequent read anywhere in the cluster must return that value or a newer one, never an older value.

**Show:** Timeline arrow showing `WRITE FINISHES`, followed by `SUBSEQUENT READS` returning `NEW VALUE` (green check) and rejecting `OLDER VALUE` (red badge).

## Scene 4: Checkout A writes stock zero
*Source: The single-copy illusion (steps 1-2)*

**Headline:** Checkout A writes ==zero== at T one

**Say:** Follow BookShelf's inventory for book forty-two across three clients. Checkout A buys the last copy and writes stock zero to a linearizable store like E-T-C-D with Raft, completing at real-world time T one.

**Show:** `CHECKOUT A (Buys last copy of #42)` sending `Set stock = 0` -> `LINEARIZABLE STORE (etcd / Raft)` -> `OK (Completed at T1)`.

## Scene 5: Reader B after T1
*Source: The single-copy illusion (steps 3-4)*

**Headline:** Reader B starts after ==T one==

**Say:** Reader B starts checking stock strictly after time T one. Because Reader B began after Checkout A finished, the store must return zero, never the stale value one.

**Show:** Timeline marker `T1`, then `READER B (Starts after T1)` querying `LINEARIZABLE STORE` -> returns `0` (green check); struck-through `Stale 1` rejected.

## Scene 6: Reader C after Reader B
*Source: The single-copy illusion (steps 5-6)*

**Headline:** No later reader ==slips== back

**Say:** Next, Reader C checks stock after Reader B already saw zero. Reader C also gets zero. Once any reader observes the new value, no later reader may ever slip back to one.

**Show:** Sequence chain `CHECKOUT A (T1)` -> `READER B (Sees 0)` -> `READER C (After B)` receiving `0` from `LINEARIZABLE STORE`. Chip `NEVER SLIP BACK TO 1`.

## Scene 7: Even reads coordinate
*Source: The single-copy illusion (quorum / lease note)*

**Headline:** Even reads check with a ==quorum==

**Say:** Even a read in a linearizable store like E-T-C-D must check with a quorum, or a lease-verified leader, to be sure a partitioned ex-leader is not serving stale data.

**Show:** `READER` -> `ETCD CLUSTER` verifying `QUORUM / LEASE-VERIFIED LEADER` (green check), while an isolated `PARTITIONED EX-LEADER` is blocked (red x-badge).

## Scene 8: Linearizability vs serializability
*Source: Linearizability versus serializability (Key idea & table)*

**Headline:** Recency on one object, ==not== transactions

**Say:** Linearizability and serializability sound alike, yet describe different properties. Linearizability is a real-time recency guarantee on a single object. Serializability is a multi-object transaction isolation guarantee: concurrent transactions behave as if run one at a time in some serial order.

**Show:** Split comparison: Left `LINEARIZABILITY` (`Single object / key`, `Real-time recency`, `Wall-clock order: YES`) vs Right `SERIALIZABILITY` (`Multi-object transactions`, `Isolation / serial order`, `Real-time order: NO`).

## Scene 9: Strict serializability
*Source: Linearizability versus serializability (table row 3)*

**Headline:** Combine both for ==strict== serializability

**Say:** Serializability does not require wall-clock real time; any valid serial order counts. When a system provides both multi-object serializability and real-time recency together, you get strict serializability.

**Show:** Two outline cards `LINEARIZABILITY (Real-time recency)` + `SERIALIZABILITY (Multi-object isolation)` merging into glowing teal card `STRICT SERIALIZABILITY`.

## Scene 10: Independent properties
*Source: Linearizability versus serializability (async replica vs KV store)*

**Headline:** Neither guarantee implies the ==other==

**Say:** A single-leader database with asynchronous read replicas is not linearizable because stale follower reads violate recency, even if leader transactions run serially. Conversely, a linearizable key-value store does not prevent multi-key race conditions unless it also offers transactions.

**Show:** Top row: `LEADER + ASYNC REPLICAS` (`Serial on leader`, `NOT linearizable: stale follower`). Bottom row: `LINEARIZABLE KV STORE` (`Single-key recency`, `Needs transactions for multi-key`).

## Scene 11: Myth vs fact
*Source: You might think / Actually*

**Headline:** Reserve linearizability for ==critical== checks

**Say:** You might think every BookShelf read and write should be linearizable so bugs never happen. Actually, linearizability requires network coordination like Raft consensus and must reject requests during a partition. Reserve it for leader election, unique username or email claims, and strict lock or inventory checks.

**Show:** Struck-through myth `YOU MIGHT THINK: "Make every read & write linearizable"`. Warning chip `REJECTS REQUESTS DURING PARTITION`. Three green cards: `LEADER ELECTION`, `UNIQUE USERNAME / EMAIL`, `STRICT LOCK / INVENTORY`.

## Scene 12: Common mistakes
*Source: Common mistakes (bullets 2 and 3)*

**Headline:** Two costly ==mistakes== to avoid

**Say:** Never assume PostgreSQL with asynchronous read replicas is linearizable: even 5 milliseconds of lag lets a later reader see an older value. And do not require linearizability for views, feeds, or reviews, where quorum latency hurts P 99 speed for zero benefit.

**Show:** Two red-badged mistake rows: `POSTGRESQL + ASYNC REPLICAS` -> `5 ms lag violates recency`; `LINEARIZABLE VIEWS / FEEDS / REVIEWS` -> `Quorum latency hurts p99 speed`.

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Strongest consistency ==done==: faster models next

**Say:** You now have the strongest end of the consistency spectrum. Next, lesson 10.2 explores the faster, more available models below it: eventual, causal, and client-centric consistency.

**Show:** Recap checklist ticks in:
- `SINGLE-COPY REAL-TIME RECENCY`
- `RECENCY != TRANSACTION ISOLATION`
- `RESERVE FOR LEADERS, UNIQUENESS, LOCKS`

Then end card: `Next · 10.2 Eventual, causal and client-centric consistency` and `learn-with-will.github.io/system-design`.
