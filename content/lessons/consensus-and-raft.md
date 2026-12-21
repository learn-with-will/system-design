---
slug: consensus-and-raft
title: "Consensus and the Raft algorithm"
topic: coordination
kind: concept
summary: "Understand how distributed clusters elect one leader and agree on a replicated log despite crashes and partitions using quorums and Raft."
goal: "Explain quorum math, trace Raft leader election and log replication, and compare Raft with Paxos."
requires: [linearizability, single-leader-replication]
youtube: 6vVHrQHJDVs
youtubeLength: "3:18"
aliases: [distributed-consensus-fundamentals, the-raft-consensus-algorithm, paxos-and-raft-compared]
tags: [consensus, raft, paxos, quorums, distributed-systems]
related: [distributed-locks-and-leases, cap-theorem]
---

## Why you need it

In single-leader replication, someone has to decide which node is the leader. If BookShelf's primary database loses network connectivity for 10 seconds and two replicas both promote themselves, you get **split-brain**: both accept conflicting orders and corrupt inventory.

Avoiding split-brain requires **distributed consensus** — getting a group of independent machines to agree on a single value (such as "Node B is the leader for term 4" or "Entry 102 is committed") even when some machines crash or network links drop packets.

## Safety, liveness and majority quorums

> **Term:** **Consensus** — a protocol that ensures a cluster of nodes agrees on a single sequence of values even if a minority of nodes fail or lose connectivity.

Every consensus protocol balances two formal properties:

- **Safety:** Nothing bad ever happens — two nodes never elect different leaders in the same term, and committed log entries are never overwritten.
- **Liveness:** Something good eventually happens — the cluster eventually elects a leader and commits client requests once the network stabilizes.

In 1985, Fischer, Lynch, and Paterson proved the **FLP impossibility result**: in a purely asynchronous network (where delays have no upper bound), no deterministic protocol can guarantee *both* safety and liveness if even a single node can crash. Practical algorithms like Raft and Paxos resolve this by guaranteeing **safety always** and using randomized timeouts to achieve liveness once network delays calm down.

To guarantee that no two partitions can both decide independently, consensus relies on **majority quorums**. Any two majorities in a cluster of `N` nodes overlap in at least one node. To tolerate `f` crash failures, you need `N = 2f + 1` nodes and a quorum of `⌊N / 2⌋ + 1`:

| Cluster size (`N`) | Quorum (`⌊N / 2⌋ + 1`) | Failures tolerated (`f`) | Practical verdict |
|---|---|---|---|
| 3 nodes | 2 | 1 | Standard minimum for production metadata clusters |
| 4 nodes | 3 | 1 | Worse than 3: higher cost and larger quorum, same fault tolerance (`f = 1`) |
| 5 nodes | 3 | 2 | Standard for high availability (survives 1 planned maintenance + 1 unexpected crash) |
| 7 nodes | 4 | 3 | Rarely needed; slower commits across more replicas |

That is why consensus clusters like **etcd**, **ZooKeeper**, and **Consul** almost always run an **odd number** of voting nodes (3 or 5).

## How Raft works

Designed by Diego Ongaro and John Ousterhout (2014) specifically for understandability, **Raft** breaks consensus into two clean subproblems: **leader election** and **log replication**.

Every Raft node is in one of three states: **Follower**, **Candidate**, or **Leader**. Time is divided into monotonically increasing integers called **terms** (logical election epochs).

1. **Leader election:** Followers expect periodic heartbeats from the leader. If a follower's randomized election timeout expires (typically 150–300 ms — randomized so all nodes do not start campaigning at once), it increments its term, votes for itself, becomes a **Candidate**, and broadcasts `RequestVote`. The first candidate to collect a majority of votes becomes **Leader** for that term.
2. **Log replication:** All client writes go to the leader. The leader appends the command to its local log, sends `AppendEntries` RPCs to followers, and once a **majority** flush the entry to disk, marks it **committed**, applies it to its state machine, and replies to the client.

```sequence
@steps
actor client: BookShelf App @blue
actor n1: Node 1 (Leader) @primary
actor n2: Node 2 (Follower) @neutral
actor n3: Node 3 (Follower) @neutral
note n1: Timeout -> Term 4 Candidate @amber
= Randomized timeout expires first on Node 1, avoiding a split vote.
n1 -> n2: RequestVote (term=4, log=41)
= Candidate asks peers for votes and proves its log is up to date.
n1 -> n3: RequestVote (term=4, log=41)
= Each follower votes at most once per term.
n2 --> n1: VoteGranted (term=4)
= Node 1 reaches majority (2 of 3: self + Node 2) and becomes Leader.
client -> n1: Set primary = pg-replica-2
= Client sends a metadata write to the elected Leader.
n1 -> n2: AppendEntries (term=4, idx=42)
= Leader replicates entry 42 to followers.
n1 -> n3: AppendEntries (term=4, idx=42)
= Followers flush the entry to their WAL before replying.
n2 --> n1: Success (idx=42)
= Majority (Node 1 + Node 2) now hold idx=42 durably on disk.
n1 --> client: Committed (idx=42)
= Leader commits and replies; Node 3 catches up asynchronously.
```

Two safety invariants protect committed data across leader changes:

- **Log Matching:** If two logs contain an entry with the same index and term, their logs are identical in every preceding entry.
- **Leader Completeness:** A voter refuses to vote for a candidate whose log is less up-to-date than its own, guaranteeing every newly elected leader already holds all previously committed entries.

> **You might think:** Adding more nodes to a Raft cluster increases write throughput.
>
> **Actually:** Every write still funnels through one leader and must wait for a larger majority to flush to disk, so growing a single Raft group *reduces* write performance. Distributed databases like **CockroachDB** and **TiKV** scale horizontally with **Multi-Raft**: splitting data into thousands of shards, each managed by its own independent 3- or 5-node Raft group.

## Raft and Paxos compared

Both Raft and Multi-Paxos solve the exact same fault-tolerant state machine replication problem and have the same quorum requirements and message complexity. The difference is structural design:

| Dimension | Paxos / Multi-Paxos | Raft |
|---|---|---|
| Core abstraction | Single-decree consensus; Multi-Paxos extends it to a log with extra engineering choices | Built from the start around a replicated log and strong leader |
| Log ordering | Out-of-order log slots allowed; requires extra hole-filling logic | Entries always flow strictly Leader → Followers with no log holes |
| Election constraints | Any node can win election, then must fetch missing committed entries | Only a node with an up-to-date log can win (Leader Completeness) |
| Production examples | Google Chubby, Google Spanner, Apache Cassandra LWT | etcd (Kubernetes), CockroachDB, TiKV, Consul, Kafka KRaft |

## Common mistakes

- **Deploying a 2-node or 4-node Raft cluster:** A 2-node cluster has quorum 2, so losing *one* node takes the whole cluster down — worse availability than a single machine. Always deploy 3 or 5 voting nodes.
- **Using consensus on the hot request path unnecessarily:** Consensus requires disk fsyncs and cross-AZ round trips on every write. Use Raft/etcd for small, critical state (leader leases, cluster membership, shard maps, configuration), not for raw clickstream logging.
- **Disabling disk fsync on Raft WALs:** If a node votes in Term 4, crashes without fsyncing its vote, and reboots with amnesia, it can vote for a *second* leader in Term 4 and break safety.
- **Forgetting clock/network tuning across regions:** Spreading a 3-node Raft cluster across three continents forces every write to wait on intercontinental RTTs and causes frequent spurious election timeouts.

## Recap

- **Consensus** lets a cluster agree on a leader and a replicated log without split-brain, preserving **safety** always and **liveness** via randomized timeouts.
- A cluster of `N = 2f + 1` nodes tolerates `f` crashes with majority quorum `⌊N / 2⌋ + 1`; always pick odd sizes (3 or 5).
- **Raft** separates leader election (terms, randomized timeouts, up-to-date log check) from log replication (leader appends, majority flushes, commit).
- Scale consensus horizontally with **Multi-Raft** (many small Raft groups), not by bloating one group to dozens of nodes.

Next, you will see how consensus-backed coordination powers **distributed locks, leases, and fencing tokens**.
