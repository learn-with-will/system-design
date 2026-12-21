---
slug: cap-theorem
title: "The CAP theorem"
topic: consistency
kind: concept
summary: "Understand the exact Gilbert & Lynch proof of CAP: when a network partition happens, choose linearizability or availability — and debunk the 'pick 2 of 3' myth."
goal: "State the CAP theorem accurately using formal C, A, and P definitions, and explain why 'pick 2 of 3' and 'CA' are misleading."
requires: [eventual-and-causal-consistency]
youtube: 8g4zzY2tACA
youtubeLength: "3:24"
aliases: [the-cap-theorem-explained, cap-myths-and-nuance]
tags: [cap-theorem, distributed-systems, linearizability, availability, trade-offs]
related: [linearizability, eventual-and-causal-consistency, pacelc-theorem]
---
## Why you need it

> **Key idea:** When a **network partition** splits your cluster in two, you must choose between
> **linearizability (C)** and **availability (A)** — there is no third option.

The **CAP theorem** — conjectured by Eric Brewer in 2000 and formally proved by Seth Gilbert and
Nancy Lynch in 2002 — is the most cited and most misunderstood rule in system design. Getting its
exact definitions right prevents broken architectural assumptions.

## The exact definitions of C, A, and P

Every word in the proof has a narrow, formal meaning:

- **Consistency (C):** Specifically **linearizability** (lesson 10.1) — every read receives the
  most recent completed write or an error. It is **not** ACID consistency.
- **Availability (A):** Every **non-failing node** must return a **non-error response** for every
  request it receives (even if that node is cut off from other nodes). Returning `503 Service
  Unavailable` or timing out violates CAP availability.
- **Partition tolerance (P):** The cluster keeps operating even when the network drops or delays
  arbitrary messages between nodes.

## What happens during a network partition

Suppose BookShelf runs a node in **US-East** and a node in **EU-West**, and a fiber cut severs the
link between them. Step through what happens when a US shopper buys the last copy (`stock = 0`) and
a London reader immediately asks for the stock count:

```flow
@steps
us-user: US Shopper | writes stock = 0 @primary
us-node: US-East Node | accepts write @blue
cut: Network Partition | US <-> EU link severed @red
eu-node: EU-West Node | cannot reach US-East @amber
eu-user: London Reader | reads stock @green
us-user -> us-node: Set stock = 0
= The US-East node updates stock from 1 to 0.
us-node -> cut: Sync packets dropped
= Because the transatlantic link is cut, EU-West never learns that stock is now 0.
cut -> eu-node: Unreachable
= EU-West is still alive and healthy, but isolated from US-East.
eu-user -> eu-node: Read stock
= Now EU-West faces the inescapable CAP choice.
```

EU-West has only **two** choices:

- **Choose Consistency (CP):** Refuse the request (return `503 Service Unavailable`) because it
  cannot verify whether US-East changed `stock`. Linearizability holds, but availability is
  sacrificed.
- **Choose Availability (AP):** Answer `200 OK` with its local value (`stock = 1`). Every healthy
  node answered, but linearizability is violated because the read returned stale data.

## Debunking the three CAP myths

> **You might think:** CAP means "pick any 2 of 3: CA, CP, or AP."
>
> **Actually:** You **cannot** opt out of network partitions on a real distributed network — cables
> get cut, switches reboot, and servers freeze. As Eric Brewer clarified in *CAP Twelve Years
> Later* (2012), **"CA" is not a meaningful runtime choice** for a networked cluster. The real
> statement is: **when a partition occurs, choose C or A** — and when there is *no* partition, a
> system can offer **both** C and A!

| Common myth | Reality (Gilbert & Lynch 2002; Brewer 2012; DDIA) |
|---|---|
| "Pick 2 of 3 (CA, CP, or AP)" | Partitions happen whether you want them or not; during a partition, choose CP or AP |
| "CAP applies 100% of the time" | CAP only forces a trade-off *while partitioned*; in healthy operation you can have both C and A |
| "The C in CAP is the C in ACID" | CAP's C = linearizability (recency); ACID's C = application data constraints |
| "A whole company picks one letter" | Different BookShelf domains pick differently: Checkout/Inventory = CP; Reviews/Catalog = AP |

Also notice that CAP treats availability as binary (100% of non-failing nodes must respond), while
real engineering manages continuous SLOs (like 99.95%) and graceful fallbacks.

## Common mistakes

- **Calling a distributed database "CA."** Any database spanning multiple machines across a network
  will eventually experience a partition and must behave as either CP or AP when it does.
- **Conflating CAP consistency with ACID consistency.** State clearly that CAP means
  linearizability.
- **Using CAP to explain everyday latency.** CAP says nothing about latency when the network is
  healthy — that is what PACELC (next lesson) adds.

## Recap

- **CAP** states that during a **network partition (P)**, a distributed data store must choose
  between **linearizability (C)** and **availability (A)**.
- Because physical networks always suffer partitions, **"CA"** is not a valid distributed choice.
- When the network is healthy (no partition), a system can provide **both** consistency and
  availability.
- Apply CP (fail closed) to BookShelf checkout and inventory, and AP (stay online, serve slightly
  stale data) to reviews and browsing.

**CAP explains rare network splits.** Next, lesson 10.4 introduces PACELC to capture the trade-off
you pay on *every single request* even when the network is perfectly healthy.
