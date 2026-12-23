---
lesson: monoliths-and-microservices
number: "18.1"
title: "Monoliths and microservices"
next: { number: "18.2", title: "Service boundaries and bounded contexts" }
url: https://learn-with-will.github.io/system-design/lesson/monoliths-and-microservices
---

# Script: Monoliths and microservices

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Should BookShelf rewrite into ==25 microservices==?

**Say:** BookShelf grew from 4 engineers to 60 across Catalog, Checkout, Search, Recommendations, and Payouts. Deploys queue behind 15 pull requests, and a Reviews bug crashes Checkout. Before rewriting into 25 microservices, learn modular monoliths, true microservices, and distributed monoliths.

**Show:** Flow: `4 → 60 ENGINEERS` (`5 domains · 15 queued PRs`, amber) -> `REVIEWS BUG CRASHES CHECKOUT` (red x) -> `REWRITE INTO 25 MICROSERVICES?` (teal question chip).

## Scene 2: Modular monolith
*Source: Modular monolith vs microservices*

**Headline:** Divide one app into ==strict domain modules==

**Say:** A modular monolith is one deployable app divided into encapsulated domain modules with explicit interfaces and separate database schemas. Modules use fast in-process calls, and Shopify processes global commerce traffic on a massive modular monolith.

**Show:** Outer teal box `SINGLE DEPLOYABLE APP` containing `CATALOG`, `CHECKOUT`, and `SEARCH` module cards linked by in-process arrows, each with its own schema label. Bottom chip: `Shopify runs global commerce on a modular monolith`.

## Scene 3: Why modular monoliths shine
*Source: Modular monolith vs microservices*

**Headline:** Keep ==nanosecond calls== and local ACID transactions

**Say:** In-process calls run in nanoseconds with no serialization, network partitions, or retry storms. Checkout and Inventory commit in one local PostgreSQL transaction, and renaming a contract across two modules is one I-D-E refactor and one pull request.

**Show:** Three green check cards: `NANOSECOND CALLS` (`No serialization or retries`), `LOCAL ACID TRANSACTIONS` (`Checkout + Inventory in 1 DB`), `TRIVIAL REFACTORING` (`1 IDE refactor · 1 atomic PR`).

## Scene 4: True microservices
*Source: Modular monolith vs microservices*

**Headline:** Extract services for ==org and scaling needs==

**Say:** True microservices are independently deployable business-capability services, each owning a private database and communicating via network A-P-Is or event streams. They solve organizational scaling and asymmetric technical needs—not code quality.

**Show:** Three independent vertical stacks (`CATALOG + DB`, `CHECKOUT + DB`, `RECS + DB`) linked by dashed teal arrows labeled `APIs & async events`. Bottom chip: `Solves org scaling & asymmetric needs`.

## Scene 5: Extraction decision tree
*Source: Modular monolith vs microservices (decision tree)*

**Headline:** Extract only when ==team or SLA demands==

**Say:** Under 15 engineers, stay a modular monolith and enforce boundaries in C-I. Above 30, split out a service with its own database for scaling, like G-P-U recommendations, or compliance isolation like Payments P-C-I. Otherwise, modularize first.

**Show:** Branching tree: `< 15 ENGINEERS` -> `STAY MODULAR MONOLITH` (green check); `> 30 ENGINEERS / DISTINCT SLA` splits to `GPU ML RECS` -> `SPLIT WITH OWN DB` (teal) and `PAYMENTS PCI` -> `ISOLATED API` (blue), plus `OTHERWISE` -> `MODULARIZE FIRST` (amber).

## Scene 6: The distributed monolith anti-pattern
*Source: The distributed monolith anti-pattern*

**Headline:** Separate containers can hide a ==distributed monolith==

**Say:** Separate repos and containers do not create microservices. Splitting into 12 containers sharing one PostgreSQL database, lock-step Tuesday deploys, and six chained H-T-T-P calls creates a distributed monolith—the worst of both worlds.

**Show:** Row of 3 red cards labeled `12 CONTAINERS` linked by chained `6 sync HTTP calls` arrows, all pointing down into one shared `1 POSTGRESQL DB` (red x). Bottom chip: `Lock-step Tuesday deploys · Worst of both worlds`.

## Scene 7: Three-way comparison
*Source: The distributed monolith anti-pattern (table)*

**Headline:** Compare ==deployment, data, calls, and reliability==

**Say:** Monoliths offer atomic deploys, schema boundaries, and nanosecond calls. Microservices offer independent deploys, database per service, and isolated blast radius. Distributed monoliths force ordered deploys, shared tables, chatty R-P-C chains, and cascading outages.

**Show:** Clean 3-column comparison card (`MODULAR MONOLITH` green, `MICROSERVICES` teal, `DISTRIBUTED MONOLITH` red) comparing `Deploy`, `Data`, `Calls`, and `Reliability`.

## Scene 8: Myth vs fact (MonolithFirst)
*Source: You might think / Actually*

**Headline:** Start with ==MonolithFirst== while boundaries mature

**Say:** You might think starting with microservices avoids a rewrite later. Actually, Martin Fowler's Monolith First rule warns early boundaries are wrong. Fixing one inside a monolith takes an afternoon; across five services, five databases, and five event schemas, it takes months.

**Show:** Struck-through myth `“Starting with microservices avoids rewriting the monolith later”`. Left green `MODULAR MONOLITH` (`Bad boundary = 1 afternoon`, check) vs right red `5 MICROSERVICES` (`5 DBs · 5 event schemas = months`, x).

## Scene 9: Mistakes 1 & 2
*Source: Common mistakes (bullets 1–2)*

**Headline:** Never share tables or ==split by layer==

**Say:** If Search reads orders line items directly, Orders cannot alter a column without breaking Search—use database per service or event projections. Never split by technical layer; split along business domains like Catalog, Checkout, and Fulfillment.

**Show:** Left red card `SHARED DATABASE TABLES` (`Search reads orders.line_items`, x) vs right red card `TECHNICAL-LAYER SERVICES` (`Database / Validation / Formatting`, x).

## Scene 10: Mistake 3 — Platform tax
*Source: Common mistakes (bullet 3)*

**Headline:** Fund the ==microservice platform tax== first

**Say:** Microservices carry a heavy platform tax: automated C-I C-D, distributed tracing, centralized logging, service discovery, contract testing, and per-team on-call. Build that foundation before splitting.

**Show:** Six prerequisite tiles inside an amber frame: `CI / CD`, `TRACING`, `LOGGING`, `DISCOVERY`, `CONTRACT TESTS`, `ON-CALL`. Bottom amber chip: `Build the platform foundation before splitting`.

## Scene 11: Mistake 4 — Big ball of mud
*Source: Common mistakes (bullet 4)*

**Headline:** A monolith is not a ==ball of mud==

**Say:** A monolith is not a big ball of mud. Modular monoliths enforce strict module imports with ArchUnit, Packwerk, or E-S-Lint boundaries, keeping future extraction clean.

**Show:** Left red card `BIG BALL OF MUD` (`Tangled cross-module imports`, x) vs right green card `MODULAR MONOLITH` (`ArchUnit · Packwerk · ESLint boundaries`, check).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next: ==service boundaries== and bounded contexts

**Say:** Start with a modular monolith, extract microservices only with database per service for real needs, and avoid distributed monoliths. Everything depends on boundaries—next is lesson 18.2, service boundaries and bounded contexts.

**Show:** Recap checklist ticks in:
- `Start Modular Monolith (MonolithFirst) with local ACID`
- `Extract only for org, scaling, or compliance needs`
- `Avoid distributed monolith: no shared DBs or lock-step deploys`

Then end card: `Next · 18.2 Service boundaries and bounded contexts` and `learn-with-will.github.io/system-design`.
