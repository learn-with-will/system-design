---
lesson: pacelc-theorem
number: "10.4"
title: "The PACELC theorem"
next: { number: "11.1", title: "Message queues and event logs" }
url: https://learn-with-will.github.io/system-design/lesson/pacelc-theorem
---

# Script: The PACELC theorem

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** The trade-off paid ==every== healthy day

**Say:** Network partitions are rare, so P-A-C-E-L-C captures the trade-off you pay every single day when healthy: Latency versus Consistency. In 2012, Yale professor Daniel Abadi noted that databases run partition-free 99.9 percent of the time, yet strongly consistent stores stay noticeably slower.

**Show:** Left chip `PARTITIONS RARE (99.9% HEALTHY)` -> glowing center card `PACELC (ABADI, 2012)` -> right card `LATENCY VS CONSISTENCY (EVERY DAY)`.

## Scene 2: The PACELC rule
*Source: The PACELC rule (definition & tree)*

**Headline:** Partition: ==A or C==; Else: L or C

**Say:** Here is the rule: if there is a Partition, a distributed system trades Availability versus Consistency; Else, when running normally, it trades Latency versus Consistency.

**Show:** Root `PACELC` branching into top branch `IF PARTITION (P)` (`PA vs PC`) and bottom branch `ELSE · NORMAL OPERATION (E)` (`EL vs EC`).

## Scene 3: If Partition branch
*Source: The PACELC rule (tree PA / PC)*

**Headline:** During a partition: ==PA== or PC

**Say:** When a partition happens, P-A systems stay available and accept local reads and writes with stale risk. P-C systems stay consistent and reject requests on the isolated side.

**Show:** Top green card `PA · STAY AVAILABLE` (`Accept local reads/writes · stale risk`). Bottom blue card `PC · STAY CONSISTENT` (`Reject isolated requests`).

## Scene 4: Why Else exists
*Source: The PACELC rule (paragraph on round trips)*

**Headline:** Strict consistency waits for ==round trips==

**Say:** Why does the Else branch exist? Even on a healthy network, keeping replicas strictly consistent forces cross-node network round trips before confirming writes or reads. Replying immediately from one local node cuts latency dramatically while background replication catches up.

**Show:** Top amber flow `EL · REPLY LOCALLY` (`Local node` -> `Instant reply` + dashed `Async replication`). Bottom blue flow `EC · CROSS-NODE SYNC` (`Node` <-> `Network round trips` -> `Confirm`).

## Scene 5: Apache Cassandra
*Source: Classifying real databases with PACELC (table row 1)*

**Headline:** Apache Cassandra favors ==PA / EL==

**Say:** Look at how real databases fit the framework. Apache Cassandra is P-A E-L: during a partition it keeps accepting local reads and writes, and normally it delivers low latency via asynchronous replication, tunable per query.

**Show:** Header `APACHE CASSANDRA · PA / EL`. Left green card `PARTITION (P): PA` (`Accepts local reads & writes`). Right blue card `ELSE (E): EL` (`Low latency · async replication · tunable`).

## Scene 6: AWS DynamoDB
*Source: Classifying real databases with PACELC (table row 2)*

**Headline:** DynamoDB defaults to ==PA / EL==

**Say:** A-W-S Dynamo D-B defaults to P-A E-L, giving high availability during partitions and fast eventual reads in normal operation, with optional strong E-C reads when needed.

**Show:** Header `AWS DYNAMODB · PA / EL (DEFAULT)`. Left green card `PARTITION (P): PA` (`High availability`). Right card `ELSE (E): EL DEFAULT` (`Fast eventual reads · optional EC`).

## Scene 7: Google Spanner
*Source: Classifying real databases with PACELC (table row 3)*

**Headline:** Google Spanner enforces ==PC / EC==

**Say:** Google Spanner is P-C E-C. Under a partition, it refuses writes without a Paxos quorum. In normal operation, it waits for consensus plus True Time commit-wait to guarantee strong consistency.

**Show:** Header `GOOGLE SPANNER · PC / EC`. Left card `PARTITION (P): PC` (`Refuses writes without Paxos quorum`). Right card `ELSE (E): EC` (`Consensus + TrueTime commit-wait`).

## Scene 8: MongoDB
*Source: Classifying real databases with PACELC (table row 4)*

**Headline:** MongoDB majority mode is ==PC / EC==

**Say:** Mongo D-B with default majority concern is also P-C E-C. An isolated minority cannot accept writes during a partition, while the primary serves strong reads and writes during normal operation.

**Show:** Header `MONGODB · PC / EC (DEFAULT MAJORITY)`. Left card `PARTITION (P): PC` (`Isolated minority cannot write`). Right card `ELSE (E): EC` (`Primary serves strong reads & writes`).

## Scene 9: PostgreSQL with async replicas
*Source: Classifying real databases with PACELC (table row 5 & explanation)*

**Headline:** PostgreSQL async replicas: ==PC / EL==

**Say:** PostgreSQL with asynchronous replicas is P-C E-L, showing why P-A-C-E-L-C says more than CAP. Under a partition, the single leader stops split-brain writes. Normally, it skips waiting on async followers so writes stay fast while follower reads may lag.

**Show:** Header `POSTGRESQL (ASYNC REPLICAS) · PC / EL`. Left card `PARTITION (P): PC` (`Single leader stops split-brain writes`). Right card `ELSE (E): EL` (`Fast writes · async followers may lag`).

## Scene 10: Myth vs fact — per-query tuning
*Source: You might think / Actually*

**Headline:** Tune consistency ==per query==, not globally

**Say:** You might think choosing Dynamo D-B or Cassandra freezes behavior forever across the entire database. Actually, BookShelf can run fast, half-cost E-L reads on book reviews and strong E-C reads on gift-card balances in the exact same store.

**Show:** Struck-through myth `"PACELC BEHAVIOR IS FROZEN GLOBALLY"`. Left green card `BOOK REVIEWS · EL` (`ConsistentRead = false · fast, half cost`). Right amber card `GIFT-CARD BALANCES · EC` (`ConsistentRead = true · strong read`).

## Scene 11: Mistakes — CAP alone and physics
*Source: Common mistakes (bullets 1 & 2)*

**Headline:** Physics forbids ==instant== global consistency

**Say:** Evaluating databases with CAP alone brings nasty P 99 latency surprises once synchronous multi-region replication goes live. And never expect sub-millisecond global latency with linearizability: physics forbids it because coordinating across distant regions always costs network round-trip latency.

**Show:** Top red card `CAP ALONE` -> `Nasty p99 surprises under sync replication`. Bottom red card `SUB-MS GLOBAL LINEARIZABILITY` -> `Cross-region round trips forbidden by physics`.

## Scene 12: Mistake — EC on non-critical queries
*Source: Common mistakes (bullet 3); Recap*

**Headline:** Skip ==EC== on non-critical catalog clicks

**Say:** Avoid using E-C on read-heavy non-critical queries. Paying quorum coordination latency on every catalog click wastes speed and cloud read units. Pay consistency latency only where correctness demands it.

**Show:** Left red card `EC ON EVERY CATALOG CLICK` (`Wastes speed & cloud read units`, X badge) -> right green card `PAY EC ONLY WHERE NEEDED` (`Fast catalog · strict balances`, check badge).

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Chapter 10 done: next, ==messaging==

**Say:** You have finished Chapter 10. Next, Chapter 11 moves from databases to asynchronous messaging and partitioned event streams so BookShelf services can work without blocking each other.

**Show:** Recap checklist ticks in:
- `IF P → A OR C · ELSE → L OR C`
- `PA/EL · PC/EC · PC/EL REAL STORES`
- `TUNE CONSISTENCY PER REQUEST`

Then end card: `Next · 11.1 Message queues and event logs` and `learn-with-will.github.io/system-design`.
