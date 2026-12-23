---
slug: system-design-process
title: "The system design process"
topic: architecture
kind: task
summary: "Apply a repeatable four-step framework to scope requirements, separate read and write paths, and stress-test any architecture against real failures."
goal: "Drive an end-to-end system design from requirements and capacity math through read/write path separation and structured failure validation."
requires: [service-boundaries]
youtube: ds3FIzYJNXQ
youtubeLength: "3:27"
aliases: [system-design-interview-framework, identifying-read-and-write-paths, validating-and-iterating-designs]
tags: [system-design-process, cqrs, read-write-paths, architecture-review, interviews]
related: [requirements-and-trade-offs, traffic-and-bandwidth-estimation, workshop-url-shortener, workshop-rate-limiter]
---

## Why you need it

Whether you are writing an RFC for a new BookShelf feature at work or walking up to a whiteboard in a 45-minute system design interview, the blank canvas is intimidating. Without a structured process, engineers jump straight into drawing Kafka and Kubernetes boxes before they even know whether the system handles 50 or 500,000 requests per second.

A repeatable four-step process keeps you anchored to real requirements, numbers, and trade-offs from start to finish.

## The four-step system design framework

```flow
step1: 1. Scope & Math | 5–10 min @blue
step2: 2. High-Level Design | 10–15 min @primary
step3: 3. Deep Dive | 15–20 min @green
step4: 4. Validate & Trade-offs | 5–10 min @amber
step1 -> step2: constraints
step2 -> step3: bottlenecks
step3 -> step4: critique
```

1. **Scope & back-of-the-envelope math:** Nail down 3–5 functional requirements, explicit non-functional targets (latency p99, availability SLO, consistency needs), and order-of-magnitude QPS, storage, and bandwidth estimates.
2. **High-level design:** Define the core API contract and data model, then sketch the end-to-end **write path** and **read path** with only the components justified by Step 1.
3. **Deep dive on the hardest 2–3 bottlenecks:** Don't stay superficial across 15 boxes. Zoom into what makes *this* problem uniquely hard (e.g., hot partitions, idempotent checkout, consistency under failover, or cache stampedes).
4. **Validate & iterate:** Actively attack your own design for single points of failure, cascading failures, operational observability, and 10× growth — stating explicit trade-offs honestly.

## Separating read paths, write paths and CQRS

One of the highest-leverage habits in Step 2 is tracing the **write path** and **read path** separately, because their bottlenecks are almost always asymmetric:

| Workload profile | Typical ratio | Primary bottleneck | Architectural levers |
|---|---|---|---|
| **Read-heavy** (BookShelf catalog, URL shortener) | 100:1 reads to writes | DB CPU & network egress on hot keys | CDN edge caching, Redis cache-aside, read replicas, denormalization |
| **Write-heavy** (clickstream, IoT telemetry, audit logs) | 10:1+ writes to reads | Disk random I/O & lock contention | Partitioned logs (Kafka), LSM-tree stores (Cassandra), write batching |
| **Balanced / conflicting** (checkout, inventory, banking) | ~5:1 or mixed | Correctness, double-spend, race conditions | Relational ACID, idempotency keys, optimistic locking, sagas |

When read queries need completely different shapes from writes — for example, BookShelf writes normalized `orders` in PostgreSQL while shoppers run fuzzy full-text search with faceted author/price filters — apply **CQRS (Command Query Responsibility Segregation)**:

- **Command (Write) model:** Normalized PostgreSQL enforcing strict integrity, emitting domain events via the transactional outbox.
- **Query (Read) model:** Elasticsearch / OpenSearch (or pre-aggregated read tables) updated asynchronously from those events, optimized purely for fast reads.

A classic read/write trade-off is **fan-out on write vs fan-out on read** (e.g., BookShelf's "Followed Authors" activity feed):

- **Fan-out on write (push):** When an author posts a release, push it immediately into every follower's pre-computed feed cache. Reads are instant O(1), *except* a celebrity author with 5 million followers triggers a massive write storm!
- **Fan-out on read (pull):** Merge followed authors' posts at read time. Writes are cheap, but reads slow down if a shopper follows 500 authors.
- **Hybrid solution:** Push for regular authors (< 10,000 followers) and pull-merge at read time for celebrity authors.

> **You might think:** Using CQRS with separate write and read databases is a clean default for every microservice.
>
> **Actually:** CQRS introduces eventual consistency between write and read stores plus extra operational pipelines to monitor and rebuild. Use a single database with good indexes until read and write shapes genuinely fight each other.

## Try it

Practice Step 4 (**Validate & iterate**) by running a five-point self-critique drill on BookShelf's full checkout and catalog architecture before signing off an RFC.

### Step 1: Attack your own diagram with five concrete questions

Walk every arrow on the diagram through this checklist:

```text
1. BOTTLENECK CHECK: What saturates first at 5x holiday traffic?
   -> Catalog reads hit DB? Fixed by CDN + Redis cache-aside + jittered TTL.
   -> Hot bestseller stock row? Fixed by short reservation rows + load shedding.

2. SPOF CHECK: If any single box or Availability Zone vanishes, what breaks?
   -> Multi-AZ stateless API pods + Multi-AZ Postgres standby + 3-node etcd.

3. DURABILITY & CORRECTNESS: What happens on crash mid-request or retry?
   -> Idempotency-Key table + Transactional Outbox (Debezium CDC) + PITR backups.

4. CASCADE PROTECTION: What if Recommendations stalls for 5 seconds?
   -> Strict timeouts + Circuit Breaker (fallback to Top Bestsellers) + Bulkhead.

5. OBSERVABILITY & SECURITY: How will we debug at 2 a.m. and block breaches?
   -> RED/USE PromQL alerts + W3C traceparent + Zero Trust NetworkPolicy + OIDC.
```

### Step 2: Document the deliberate trade-offs

Every strong design RFC closes by stating what you **explicitly chose NOT to build yet** (for example: "We are keeping Catalog and Reviews in one modular monolith with separate schemas until the team exceeds 25 engineers, accepting shared deploy cadence in exchange for faster iteration and zero network hops").

**Result:** Instead of defending a static whiteboard drawing, you finish with a stress-tested architecture whose bottlenecks, failure modes, and deliberate trade-offs are transparent to every reviewer.

## Common mistakes

- **Jumping into components before asking questions:** Drawing Redis, Kafka, and Cassandra in minute 2 without estimating QPS or clarifying consistency needs looks like buzzword bingo.
- **Ignoring the numbers you just calculated:** If your estimation shows 50 GB total storage over 5 years, do *not* propose sharding PostgreSQL across 20 nodes — a single primary with a read replica handles 50 GB effortlessly!
- **Treating every component as equally important:** Spend your deep-dive minutes on the 2–3 genuinely hard constraints of the problem, not on sketching a login form everyone already understands.
- **Claiming your design has "zero downsides":** Every architectural choice trades latency, consistency, cost, or operational complexity. Naming your design's weaknesses proactively shows real engineering judgment.

## Recap

- Follow four disciplined steps: **Scope & Math** → **High-Level Design** → **Deep Dive** → **Validate & Trade-offs**.
- Trace **read paths** and **write paths** separately; introduce **CQRS** or **hybrid fan-out** only when read and write demands genuinely diverge.
- Always stress-test your design against **bottlenecks, SPoFs, crashes/retries, cascading failures, and 10× growth**.

Now put the entire course to work in two standalone end-to-end capstone workshops — starting with **Workshop: URL shortener**.
