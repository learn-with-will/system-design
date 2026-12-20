---
slug: eventual-and-causal-consistency
title: "Eventual, causal and client-centric consistency"
topic: consistency
kind: concept
summary: "Balance availability and intuitive user behavior with eventual consistency, causal ordering via version vectors, and session guarantees."
goal: "Compare eventual, causal, and client-centric consistency models and apply version tokens or vector clocks where appropriate."
requires: [linearizability]
youtube: JEoTdBHYmNg
youtubeLength: "3:19"
aliases: [eventual-consistency, causal-consistency, read-after-write-and-monotonic-reads]
tags: [eventual-consistency, causal-consistency, client-centric, vector-clocks]
related: [linearizability, cap-theorem, replication-lag]
---
## Why you need it

> **Key idea:** Between strict linearizability and chaotic stale reads sit **causal** and
> **client-centric** models that keep BookShelf fast, available, and intuitive for readers.

Linearizability slows down multi-region apps and blocks during partitions. Pure eventual
consistency stays fast and available, but raw eventual reads can look broken to users (missing
their own review or seeing an answer before a question). Understanding the middle ground lets you
pick the exact consistency level each BookShelf feature deserves.

## Eventual consistency

> **Eventual consistency:** if no new updates arrive for a record, all replicas will eventually
> converge to the same value — with no strict bound on how long convergence takes.

In healthy data centers, gossip or async replication converges in tens to hundreds of milliseconds.
During a network cut or heavy queue backlog, "eventually" can stretch to minutes.

Many cloud stores let you choose per query. In AWS DynamoDB, an eventually consistent read costs
half a Read Capacity Unit (`0.5 RCU`) compared to a strongly consistent read (`1.0 RCU`) and often
delivers lower p99 latency. That makes eventual consistency ideal for BookShelf view counts,
bestseller rankings, and product recommendations.

## Causal consistency

> **Causal consistency:** if event A causally led to event B (written `A → B`, Leslie Lamport's
> *happens-before* relation), every node must observe A before B. Unrelated concurrent events may
> appear in different orders on different nodes.

Suppose an author posts a Q&A question on BookShelf (`msg_901`), and a reader replies (`msg_902`).
Because `msg_902` depends on `msg_901`, no replica may display the reply before the question.
Meanwhile, two unrelated shoppers updating their shipping addresses in Tokyo and Berlin have no
causal link, so replicas do not need to coordinate a global clock between them!

Research (Mahajan et al.) proved a landmark result: **causal consistency is the strongest
consistency model that can stay available during a network partition.**

Distributed stores track causality using **version vectors** (logical counters per node):

```json
{
  "message_id": "msg_902",
  "text": "Chapter 9 covers sharding in detail.",
  "caused_by": "msg_901",
  "version_vector": {
    "node_us": 4,
    "node_eu": 2,
    "node_ap": 0
  }
}
```

A replica holds back `msg_902` until it has applied up to `node_us: 4`, guaranteeing readers never
see a floating answer without its question.

## Client-centric (session) consistency

Even when a global cluster is eventually consistent, one individual reader expects their own
session to make sense. Four **client-centric** guarantees cover that experience:

| Guarantee | What the reader expects | How BookShelf enforces it |
|---|---|---|
| **Read-your-writes** | "I see the review I just submitted" | Route the writer to leader for 5s, or pass a version token |
| **Monotonic reads** | "Refreshing never makes seen items disappear" | Pin each user to one read replica by `user_id` |
| **Monotonic writes** | "My updates apply in the order I clicked" | Serialize a user's writes through one leader/partition |
| **Writes-follow-reads** | "My reply appears after the comment I read" | Attach the read version token to the write request |

A clean, scalable way to implement Read-Your-Writes without overloading the primary leader is a
**version token** (the database's Write-Ahead Log LSN):

```javascript
// src/session-consistency.js
export async function postAndReadReview(review) {
  const saved = await fetch('/api/v1/reviews', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(review),
  }).then((r) => r.json());                                // ① Returns { id, minLsn }

  return fetch(`/api/v1/books/${review.bookId}/reviews`, {
    headers: { 'X-Min-Lsn': saved.minLsn },                // ② Router picks a caught-up replica
  }).then((r) => r.json());
}
```

① After committing on the leader, the API returns the commit's WAL position (`minLsn`).
② On the follow-up read, the routing layer sends the query to any follower whose applied LSN is
`≥ minLsn` — preserving Read-Your-Writes while keeping reads off the leader.

> **You might think:** Client-centric consistency makes the whole database globally consistent for
> everyone.
>
> **Actually:** Client-centric guarantees apply to **one user's session**. Maya immediately sees
> her own newly posted review, while another reader in Tokyo may still see it 200 ms later — which
> is completely fine for reviews!

## Common mistakes

- **Using eventual consistency for strict inventory or payments.** Two regions can sell the same
  last signed book before gossip converges.
- **Expecting causal consistency to order unrelated concurrent writes.** Causal order only orders
  linked cause-and-effect chains; concurrent independent edits still need conflict resolution.
- **Letting version vectors grow unbounded across thousands of ephemeral clients.** Track version
  vectors per server/replica node, not per mobile device.

## Recap

- **Eventual consistency** maximizes availability and speed by letting replicas converge
  asynchronously with no strict time bound.
- **Causal consistency** preserves cause-and-effect order (`A → B`) via version vectors and is the
  strongest model that remains available during network partitions.
- **Client-centric guarantees** (read-your-writes, monotonic reads, monotonic writes,
  writes-follow-reads) make eventually consistent systems feel coherent for each user session.

**With consistency models clear, you are ready for the famous theorem that ties them to partitions.**
Next, lesson 10.3 explains what the CAP theorem really says — and debunks the "pick 2 of 3" myth.
