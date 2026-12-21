---
lesson: consensus-and-raft
number: "14.4"
title: "Consensus and the Raft algorithm"
next: { number: "14.5", title: "Distributed locks and leases" }
url: https://learn-with-will.github.io/system-design/lesson/consensus-and-raft
---

# Script: Consensus and the Raft algorithm

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Consensus prevents ==split-brain== on network drops

**Say:** If BookShelf's primary loses network for 10 seconds and two replicas promote themselves, split-brain corrupts inventory. Distributed consensus gets independent machines to agree on one leader or committed entry.

**Show:** Left red `10S NETWORK DROP -> SPLIT-BRAIN` (`2 self-promoted primaries · Conflicting orders`, x badge) vs right teal `DISTRIBUTED CONSENSUS` (`Nodes agree on 1 leader & log entry 102`, check).

## Scene 2: Safety, liveness & FLP
*Source: Safety, liveness and majority quorums (intro & FLP)*

**Headline:** Guarantee ==safety always==, liveness via timeouts

**Say:** Consensus balances safety, never two leaders in one term, with liveness, eventually making progress. The 1985 F-L-P result proved deterministic protocols cannot guarantee both asynchronously, so Raft keeps safety always and uses randomized timeouts.

**Show:** Left green `SAFETY (ALWAYS)` (`Never 2 leaders in 1 term · Committed logs stay safe`, check) and right amber `LIVENESS (RANDOMIZED TIMEOUTS)` (`Eventually elects leader & commits once network stabilizes`) + bottom chip `FLP (1985): ASYNC CRASHES PREVENT BOTH DETERMINISTICALLY`.

## Scene 3: Majority quorums
*Source: Safety, liveness and majority quorums (math & table)*

**Headline:** Always run an ==odd number== of nodes

**Say:** Any two majorities overlap in at least one node. Tolerating f crashes takes two f plus one nodes and a quorum of half of N rounded down plus one, so E-T-C-D, ZooKeeper, and Consul run 3 or 5 nodes.

**Show:** Formula chip `N = 2f + 1 · Quorum = floor(N / 2) + 1` above 3 cards: green `3 NODES (Q=2, f=1)` (`Standard minimum`), red `4 NODES (Q=3, f=1)` (`Worse than 3!`, x badge), green `5 NODES (Q=3, f=2)` (`High availability: etcd, ZooKeeper, Consul`, check).

## Scene 4: Raft states & terms
*Source: How Raft works (intro)*

**Headline:** Raft separates election from ==log replication==

**Say:** Designed by Ongaro and Ousterhout in 2014, Raft splits consensus into leader election and log replication. Every node is a Follower, Candidate, or Leader, and logical election epochs count upward in monotonically increasing integer terms.

**Show:** Three state cards: slate `FOLLOWER` (`Expects heartbeats`) -> amber `CANDIDATE` (`Campaigns in new term`) -> green `LEADER` (`Handles client writes & replication`) + bottom chip `ONGARO & OUSTERHOUT (2014) · MONOTONIC TERMS`.

## Scene 5: Leader election
*Source: How Raft works (step 1 & sequence)*

**Headline:** Randomized timeouts elect ==one leader== per term

**Say:** When leader heartbeats stop, a randomized timeout between 150 and 300 milliseconds expires on Node 1 first. It becomes a Term 4 Candidate, votes for itself, broadcasts Request Vote for log 41, and wins 2 of 3 votes.

**Show:** `NODE 1 (TERM 4 CANDIDATE)` (`150-300 ms timeout first`, amber) —`RequestVote (term=4, log=41)`→ `NODE 2 & NODE 3` (`Vote once per term`) —`VoteGranted -> 2 of 3`→ `NODE 1 ELECTED LEADER` (green check).

## Scene 6: Log replication
*Source: How Raft works (step 2 & sequence)*

**Headline:** Commit entries once a ==majority flushes== WAL

**Say:** When BookShelf sets primary to replica 2, Leader Node 1 appends index 42 and sends Append Entries to followers. Once Node 2 flushes its Write-Ahead Log, a majority holds index 42, so the leader commits and replies.

**Show:** `BOOKSHELF APP` —`Set primary = pg-replica-2`→ `NODE 1 (LEADER)` —`AppendEntries (term=4, idx=42)`→ `NODE 2 & NODE 3` (`Node 2 flushes WAL -> 2 of 3 majority`, green check) -> `COMMITTED (idx=42)`.

## Scene 7: Two safety invariants
*Source: How Raft works (safety invariants)*

**Headline:** Two invariants ==protect committed logs== across elections

**Say:** Two invariants protect committed data across leader changes. Log Matching guarantees identical prefixes for matching index and term. Leader Completeness ensures voters reject candidates with staler logs, so every new leader already holds all committed entries.

**Show:** Left teal `LOG MATCHING` (`Same index + term = identical preceding log`, check) and right green `LEADER COMPLETENESS` (`Voters reject staler logs -> New leader holds all commits`, check).

## Scene 8: Myth vs fact — Multi-Raft
*Source: You might think / Actually*

**Headline:** Scale consensus with ==Multi-Raft==, not giant groups

**Say:** You might think adding nodes to one Raft group increases write throughput. Actually, one leader still handles every write and waits on a larger majority flush, slowing writes. CockroachDB and T-I-K-V scale using Multi-Raft shards.

**Show:** Struck-through myth `YOU MIGHT THINK: "Adding nodes to a Raft group increases write throughput"`. Left red `1 BIG RAFT GROUP` (`1 leader + larger quorum slows writes`, x badge) vs right green `MULTI-RAFT SHARDS` (`Thousands of 3- or 5-node groups · CockroachDB, TiKV`, check).

## Scene 9: Raft and Paxos compared
*Source: Raft and Paxos compared*

**Headline:** Raft enforces ==strict ordering== over Multi-Paxos

**Say:** Raft and Multi-Paxos share the same quorums and message complexity. Paxos allows out-of-order log slots and powers Chubby, Spanner, and Cassandra L-W-T. Raft enforces strict leader-to-follower ordering and powers E-T-C-D, CockroachDB, Consul, and Kafka K-Raft.

**Show:** Left blue `PAXOS / MULTI-PAXOS` (`Out-of-order log slots · Hole-filling · Chubby, Spanner, Cassandra LWT`) vs right teal `RAFT` (`Strict Leader -> Followers order · Leader Completeness · etcd, CockroachDB, TiKV, Consul, KRaft`, check).

## Scene 10: Mistakes 1 & 2 — Even clusters & hot path
*Source: Common mistakes (bullets 1 and 2)*

**Headline:** Keep consensus for ==small critical state== only

**Say:** Never deploy 2 or 4 voting nodes, because a 2-node cluster has quorum 2 and dies on one crash. And reserve consensus for critical metadata like leases and shard maps, not hot clickstreams.

**Show:** Left red card `2- OR 4-NODE CLUSTERS` (`2-node quorum = 2 -> 1 crash kills cluster`, x badge) and right red card `CONSENSUS ON HOT PATH` (`Use for leases, membership, shard maps — not clickstream logs`, x badge).

## Scene 11: Mistakes 3 & 4 — No fsync & cross-continent
*Source: Common mistakes (bullets 3 and 4)*

**Headline:** Fsync Raft WALs inside ==low-latency regions==

**Say:** Never disable Write-Ahead Log fsync, or a rebooting node can vote twice in Term 4 and break safety. Keep clusters regional, because cross-continent round-trip times slow writes and trigger spurious timeouts.

**Show:** Left red card `DISABLING WAL FSYNC` (`Reboot amnesia -> votes twice in Term 4 -> breaks safety`, x badge) and right red card `CROSS-CONTINENT CLUSTER` (`High RTTs slow commits & cause spurious elections`, x badge).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next: power ==locks and fencing== with consensus

**Say:** You now know how consensus prevents split-brain with odd quorums, how Raft elects leaders and replicates logs, and how Multi-Raft scales. Next, lesson 14.5 builds distributed locks, leases, and fencing tokens on consensus.

**Show:** Recap checklist ticks in:
- `ODD QUORUMS (3 OR 5): SAFETY ALWAYS, LIVENESS VIA TIMEOUTS`
- `RAFT: LEADER ELECTION + MAJORITY-FLUSH LOG REPLICATION`
- `SCALE HORIZONTALLY WITH MULTI-RAFT SHARDS`

Then end card: `Next · 14.5 Distributed locks and leases` and `learn-with-will.github.io/system-design`.
