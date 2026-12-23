---
slug: monoliths-and-microservices
title: "Monoliths and microservices"
topic: architecture
kind: concept
summary: "Compare modular monoliths, microservices, and the distributed monolith anti-pattern, and know when splitting services actually pays off."
goal: "Distinguish a modular monolith from microservices and a distributed monolith, and decide when organizational or scaling needs justify extracting a service."
requires: [secret-management]
youtube: ox1V67o-PVs
youtubeLength: "3:30"
aliases: [the-modular-monolith, microservices-architecture, the-distributed-monolith]
tags: [architecture, monolith, modular-monolith, microservices, distributed-monolith]
related: [service-boundaries, system-design-process, api-gateways, rpc-and-grpc]
---

## Why you need it

BookShelf started with four engineers building one codebase and one PostgreSQL database. Three years later, 60 engineers work across Catalog, Checkout, Search, Recommendations, and Publisher Payouts. Every deploy now queues behind 15 other pull requests, and a bug in Reviews occasionally crashes Checkout.

Leadership asks: "Should we rewrite BookShelf into 25 microservices?" Jumping straight to microservices is one of the costliest mistakes in software architecture — yet letting a monolith dissolve into tangled spaghetti is just as painful. The key is knowing the difference between a **modular monolith**, true **microservices**, and the dreaded **distributed monolith**.

## Modular monolith vs microservices

> **Term:** **Modular monolith** — a single deployable application divided internally into strictly encapsulated domain modules with explicit public interfaces and separate database schemas, communicating via fast in-process calls.

> **Term:** **Microservices architecture** — a suite of independently deployable, small services organized around business capabilities, each owning its own private database and communicating over network APIs or event streams.

Notice what makes a **modular monolith** surprisingly powerful (Shopify famously processes massive global commerce traffic on one of the largest modular monoliths in the world):

- **Nanosecond in-process calls:** No serialization, no network partitions, no retry storms between Catalog and Cart.
- **Simple local ACID transactions:** Checkout and Inventory can commit atomically inside one PostgreSQL transaction until genuine scale forces a split.
- **Trivial refactoring:** Renaming a contract across two modules is one IDE refactor and one atomic PR instead of coordinating three cross-team deployments.

True **microservices** are primarily a solution to **organizational scaling** and **asymmetric technical needs** — not a prerequisite for good code:

```tree
Should you extract a microservice?
  Team < 15 engineers, shared release cadence
    [KEEP] Stay Modular Monolith | enforce module boundaries in CI @green
  Team > 30 engineers, deploy bottlenecks, or distinct SLA
    Independent scaling or hardware (e.g. GPU ML Recs)?
      [SPLIT] Extract dedicated service with its own DB @primary
    Needs strict blast-radius or compliance isolation (e.g. Payments PCI)?
      [SPLIT] Extract isolated service behind versioned API @blue
    Otherwise
      [MODULARIZE] Clarify boundaries inside the monolith first @amber
```

## The distributed monolith anti-pattern

Splitting code into separate Git repositories and Docker containers does **not** magically create microservices. If you break BookShelf into 12 containers that still share one PostgreSQL database, require lock-step deployments every Tuesday, and chain six synchronous HTTP calls to render one page, you built a **distributed monolith** — combining the worst disadvantages of both worlds.

| Dimension | Modular monolith | True microservices | Distributed monolith (anti-pattern) |
|---|---|---|---|
| Deployment | One fast, atomic build & deploy | Independent per-team deploys any time | Must deploy 6 services together in exact order |
| Data ownership | One DB with strict schema boundaries | Strict **database-per-service** | Multiple services read/write each other's tables directly |
| Inter-module calls | In-process function calls (nanoseconds) | Coarse-grained APIs + async events | Chatty synchronous RPC chains across many hops |
| Reliability | Single failure domain, simple debugging | Isolated blast radius, circuit breakers | Network failures *plus* coupled cascading outages |
| Best suited for | Startups to mid-size teams; unclear domains | Large orgs (50+ engineers); distinct SLAs/compliance | Never — refactor boundaries immediately |

> **You might think:** Starting a brand-new product with microservices saves you from rewriting the monolith later.
>
> **Actually:** Martin Fowler's **MonolithFirst** rule captures decades of industry evidence: early on, your domain boundaries are still wrong. Fixing a bad boundary inside a modular monolith takes an afternoon; fixing a bad boundary baked into five microservices, five databases, and five event schemas takes months.

## Common mistakes

- **Allowing services to share database tables:** If Search reads straight from `orders.line_items`, the Orders team can never alter a column without breaking Search in production. Enforce database-per-service (or strict read-only event projections).
- **Splitting by technical layer instead of business domain:** Creating a "Database Service", "Validation Service", and "Formatting Service" guarantees every feature change touches every repo. Split along business domains (Catalog, Checkout, Fulfillment).
- **Underestimating microservice platform tax:** True microservices require automated CI/CD, distributed tracing, centralized logging, service discovery, contract testing, and an on-call rotation per team. Do not adopt them before investing in that platform foundation.
- **Confusing a monolith with a "big ball of mud":** A modular monolith still enforces strict module imports (using tools like ArchUnit, Packwerk, or ESLint boundaries) so future extraction is clean when you actually need it.

## Recap

- Start with a well-structured **modular monolith** (Fowler's *MonolithFirst*) to get local ACID transactions, nanosecond calls, and painless refactoring while boundaries mature.
- Extract **microservices** to solve real organizational bottlenecks, independent scaling/hardware profiles, or strict compliance/blast-radius isolation — always with **database-per-service**.
- Guard relentlessly against the **distributed monolith**: shared tables, lock-step releases, and deep synchronous call chains.

Whether you keep modules inside one process or split them into services, everything depends on drawing the right boundaries — which is the subject of Lesson 18.2: **Service boundaries and bounded contexts**.
