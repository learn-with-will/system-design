---
lesson: eventual-and-causal-consistency
number: "10.2"
title: "Eventual, causal and client-centric consistency"
next: { number: "10.3", title: "The CAP theorem" }
url: https://learn-with-will.github.io/system-design/lesson/eventual-and-causal-consistency
---

# Script: Eventual, causal and client-centric consistency

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** The ==middle ground== below linearizability

**Say:** Linearizability slows multi-region apps and blocks during partitions. Pure eventual consistency stays fast and available, yet raw reads can look broken. Between them sit causal and client-centric models that keep BookShelf intuitive.

**Show:** Spectrum from `LINEARIZABILITY` (slow / blocks under partition) through glowing center cards `CAUSAL` & `CLIENT-CENTRIC` to `PURE EVENTUAL` (fast / raw reads can look broken).

## Scene 2: Eventual consistency defined
*Source: Eventual consistency (definition)*

**Headline:** All replicas ==eventually== converge

**Say:** Eventual consistency guarantees that if no new updates arrive for a record, all replicas eventually converge to the same value, with no strict bound on how long convergence takes.

**Show:** Three replica cards (`Replica A`, `Replica B`, `Replica C`) catching up via async sync to the same value (`v2`), with chip `NO STRICT TIME BOUND`.

## Scene 3: Convergence speed
*Source: Eventual consistency (healthy vs partition)*

**Headline:** Healthy milliseconds can stretch to ==minutes==

**Say:** In healthy data centers, gossip or asynchronous replication converges in tens to hundreds of milliseconds. During a network cut or heavy queue backlog, eventually can stretch to minutes.

**Show:** Top green lane `HEALTHY DATA CENTERS` (`Gossip / async replication` -> `Tens–hundreds of ms`). Bottom amber lane `NETWORK CUT / BACKLOG` (`Queue delay` -> `Minutes`).

## Scene 4: Cloud cost and right fits
*Source: Eventual consistency (DynamoDB RCU & BookShelf examples)*

**Headline:** Cut read cost for ==non-critical== data

**Say:** In A-W-S Dynamo D-B, an eventual read costs half a Read Capacity Unit versus one full unit for strong consistency, often with lower P 99 latency, ideal for view counts, rankings, and recommendations.

**Show:** Left card `EVENTUAL READ` (`0.5 RCU · lower p99 latency`, green) vs right card `STRONG READ` (`1.0 RCU`, slate). Bottom chips `VIEW COUNTS`, `BESTSELLER RANKINGS`, `RECOMMENDATIONS`.

## Scene 5: Causal consistency defined
*Source: Causal consistency (definition)*

**Headline:** Preserve ==cause-and-effect== order everywhere

**Say:** Causal consistency follows Leslie Lamport's happens-before relation: if event A causally led to event B, every node observes A before B. Unrelated concurrent events may appear in different orders across nodes.

**Show:** Left `A -> B (CAUSAL CHAIN)` enforced on all nodes (`A then B`, green check). Right `CONCURRENT UNRELATED` (`X` and `Y` in different orders, blue).

## Scene 6: Causal example
*Source: Causal consistency (BookShelf Q&A vs shoppers)*

**Headline:** Order ==replies==, ignore unrelated edits

**Say:** An author posts Q and A message 901, and a reader replies with message 902. No replica shows the reply first. Unrelated shoppers in Tokyo and Berlin need no global clock between them.

**Show:** Top: `msg_901 (Question)` -> `msg_902 (Reply)` (`Every replica shows 901 then 902`, green). Bottom: `Tokyo shopper` & `Berlin shopper` (`No causal link · no global clock`, blue).

## Scene 7: Strongest available model
*Source: Causal consistency (Mahajan et al. result)*

**Headline:** Strongest model ==available== during partitions

**Say:** Research proved a landmark result: causal consistency is the strongest consistency model that can stay available during a network partition.

**Show:** Split cluster under `NETWORK PARTITION`: `CAUSAL CONSISTENCY` stays green with check badge `AVAILABLE DURING PARTITIONS`.

## Scene 8: Version vectors
*Source: Causal consistency (version vectors JSON example)*

**Headline:** Track causality with ==version vectors==

**Say:** Distributed stores track causality using version vectors, logical counters per node. Message 902 carries U-S counter 4 and Europe counter 2. A replica holds message 902 until it applies U-S version 4, preventing floating answers.

**Show:** `msg_902` card (`caused_by: msg_901`, `node_us: 4, node_eu: 2, node_ap: 0`) -> `REPLICA HOLD-BACK` (`Wait for node_us: 4` -> `No floating reply`, green check).

## Scene 9: Four client-centric guarantees
*Source: Client-centric (session) consistency (table)*

**Headline:** Four guarantees for ==one== user session

**Say:** Even in an eventually consistent cluster, one reader expects their own session to make sense: read-your-writes, monotonic reads, monotonic writes, and writes-follow-reads.

**Show:** Four cards for `ONE USER SESSION`: `READ-YOUR-WRITES`, `MONOTONIC READS`, `MONOTONIC WRITES`, `WRITES-FOLLOW-READS`.

## Scene 10: Enforcing session guarantees
*Source: Client-centric (session) consistency (how BookShelf enforces)*

**Headline:** Pin replicas or pass ==version tokens==

**Say:** BookShelf enforces them: route the writer to the leader for 5 seconds or pass a version token; pin each user to one replica; serialize a user's writes through one leader; and attach read tokens to replies.

**Show:** Four enforcement cards matching Scene 9: `Leader 5s / Version token`, `Pin user_id to replica`, `Serialize via 1 leader/partition`, `Attach read version token`.

## Scene 11: Version token flow
*Source: Client-centric (session) consistency (WAL LSN code)*

**Headline:** Keep session reads off the ==leader==

**Say:** To enforce read-your-writes without overloading the leader, return the Write-Ahead Log position on commit. Then the router sends the follow-up read to any follower caught up to that position.

**Show:** Flow: `POST /reviews` -> `Leader returns minLsn` -> `GET (X-Min-Lsn)` -> `Follower (LSN >= minLsn)`. Chip `READ-YOUR-WRITES OFF LEADER`.

## Scene 12: Myth vs fact
*Source: You might think / Actually*

**Headline:** Session guarantees cover ==one== user

**Say:** You might think client-centric consistency makes the database globally consistent. Actually, it covers one user's session: Maya sees her new review immediately, while a Tokyo reader sees it 200 milliseconds later.

**Show:** Struck-through myth `YOU MIGHT THINK: "Globally consistent for everyone"`. Left green card `MAYA'S SESSION` (`Sees own review immediately`) vs right blue card `TOKYO READER` (`Sees it 200 ms later`).

## Scene 13: Common mistakes
*Source: Common mistakes (all three bullets)*

**Headline:** Three consistency ==mistakes== to avoid

**Say:** Never use eventual consistency for strict inventory or payments, where two regions could oversell. Do not expect causal order on unrelated concurrent edits. And track version vectors per server node, not per ephemeral mobile device.

**Show:** Three red-badged mistake cards: `EVENTUAL FOR INVENTORY / PAYMENTS`, `CAUSAL FOR UNRELATED EDITS`, `VECTORS PER MOBILE DEVICE`.

## Scene 14: Close
*Source: Recap; closing line*

**Headline:** Consistency models clear: next, ==CAP==

**Say:** With consistency models clear, you are ready for the famous theorem that ties them to partitions. Next, lesson 10.3 explains what the CAP theorem really says, and debunks the pick 2 of 3 myth.

**Show:** Recap checklist ticks in:
- `EVENTUAL: FAST & AVAILABLE`
- `CAUSAL: ORDER PRESERVED UNDER PARTITIONS`
- `SESSION GUARANTEES: COHERENT PER USER`

Then end card: `Next · 10.3 The CAP theorem` and `learn-with-will.github.io/system-design`.
