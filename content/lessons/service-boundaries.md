---
slug: service-boundaries
title: "Service boundaries and bounded contexts"
topic: architecture
kind: concept
summary: "Draw clean service boundaries with Domain-Driven Design bounded contexts, align teams via Conway's Law, and isolate legacy models with ACLs."
goal: "Apply DDD bounded contexts, Conway's Law, anti-corruption layers, and the Strangler Fig pattern to decompose a growing system safely."
requires: [monoliths-and-microservices]
youtube: bmFUAOmMtAM
youtubeLength: "3:30"
aliases: [bounded-contexts-and-service-boundaries]
tags: [ddd, bounded-contexts, conways-law, architecture, service-boundaries]
related: [monoliths-and-microservices, system-design-process, transactional-outbox]
---

## Why you need it

Every team at BookShelf talks about a **"Book"** — so an architect creates one shared `Book` service and one giant `books` table with 95 columns: `isbn`, `title`, `cover_url`, `warehouse_bin_aisle`, `shipping_weight_grams`, `wholesale_cost`, `eu_vat_rate`, `avg_star_rating`, and `ml_embedding_vector`.

Within months, every single team is fighting over pull requests in the same `Book` repo, database migrations lock the table for everyone, and a typo in warehouse bin formatting breaks the storefront homepage. Trying to force one unified data model across an entire company is the #1 cause of tangled services.

## Bounded contexts in Domain-Driven Design

> **Term:** **Bounded context** — an explicit Domain-Driven Design (DDD) boundary within which a domain model and its vocabulary have one clear, unambiguous meaning.

Coined by Eric Evans (*Domain-Driven Design*, 2003), bounded contexts recognize a liberating truth: **"Book" does NOT mean the same thing to every team**, and you should *not* force them into one table.

```tree
BookShelf Domain (ISBN links contexts by ID only)
  Catalog Context | owned by Discovery Team @blue
    [BOOK] Title, author, synopsis, cover_url, categories
  Warehouse Context | owned by Fulfillment Team @primary
    [SKU] Stock_count, aisle_bin, weight_grams, supplier_lead_days
  Pricing & Orders Context | owned by Commerce Team @green
    [LINE ITEM] List_price_cents, currency, tax_class, promo_rules
```

Each bounded context stores **only the attributes it needs**, owns its private database schema, and references other contexts solely by stable immutable identifiers (`isbn`, `order_id`, `customer_id`). When Catalog updates a book's synopsis, Warehouse does not care; when Warehouse moves a pallet to Aisle 7, Checkout does not redeploy.

## Conway's Law and team topology

In 1967, Melvin Conway observed a rule that shapes every software system at scale:

> **Key idea:** **Conway's Law** — organizations design systems that mirror their own communication structures.

If you split BookShelf into a "Frontend Team", "Backend Team", and "DBA Team", every small feature requires handoffs across three queues, and your architecture calcifies into rigid horizontal layers.

Modern teams apply the **Inverse Conway Maneuver**: intentionally organize small, cross-functional, stream-aligned teams (Discovery Team, Checkout Team, Fulfillment Team) *around* your desired bounded contexts so each team owns its API, database, deployment pipeline, and on-call pager end to end.

## Anti-Corruption Layers and the Strangler Fig

Real systems rarely start from a blank whiteboard. Two battle-tested patterns keep boundaries clean as you evolve:

- **Anti-Corruption Layer (ACL):** BookShelf acquires a legacy textbook distributor whose SOAP API calls books `ITEM_REC_V2` with cryptic 3-letter status codes (`"04"`, `"99"`). Instead of leaking `"04"` throughout BookShelf's Checkout code, build a thin translator module — an **Anti-Corruption Layer** — right at the boundary that converts external payloads into BookShelf's clean domain types.
- **Strangler Fig pattern:** Never do a risky 18-month "big bang rewrite" to extract Checkout from BookShelf's monolith. Place an API Gateway or routing proxy in front of the monolith, build the new Checkout service alongside it, shadow-test it, and migrate routes gradually (`POST /orders` → 1% → 10% → 100%) until the old monolith route can be deleted safely.

| Boundary smell | What it signals | Clean fix |
|---|---|---|
| Two services always deploy together | Wrong cut — split inside one cohesive context | Merge them back into one bounded context |
| Service A queries Service B's database directly | Broken encapsulation | Expose versioned read API or publish domain events via transactional outbox |
| External partner codes (`"ERR_99"`) appear in core business logic | Missing translation boundary | Add an Anti-Corruption Layer at the integration edge |
| One entity service (`UserService`, `BookService`) has 40 callers & 80 columns | CRUD "entity service" instead of capability boundary | Split by business capability / bounded context |

> **You might think:** Microservices should follow strict DRY ("Don't Repeat Yourself") by sharing one giant `common-models` library across every service.
>
> **Actually:** Sharing domain models across bounded contexts couples every service's release cycle together — changing one field in `common-models` forces 12 teams to recompile and redeploy. Share low-level infrastructure helpers (logging, OTel tracing), but let each bounded context own its own small, explicit data types.

## Common mistakes

- **Modeling microservices as thin CRUD wrappers around database tables:** A service per table (`OrdersTableService`, `OrderItemsTableService`) forces callers to orchestrate joins over HTTP. Group tightly related tables that change in one transaction inside the same bounded context.
- **Duplicating *ownership* of writes:** It is completely fine for Search to keep a read-only denormalized copy of book titles synced via Kafka events — as long as **Catalog** remains the single authoritative source of truth for writes.
- **Ignoring organizational ownership when drawing architecture boxes:** Drawing a neat microservice diagram that crosses three competing VP orgs guarantees endless cross-team friction unless team ownership aligns with the boxes.
- **Attempting a big-bang rewrite:** Freezing product features for a year to rebuild everything from scratch almost always stalls or fails. Use the **Strangler Fig** pattern to deliver value incrementally.

## Recap

- Align service boundaries with **DDD bounded contexts** so each domain owns its vocabulary, rules, and private database instead of sharing one bloated entity table.
- Remember **Conway's Law** and organize autonomous teams around bounded contexts (Inverse Conway Maneuver).
- Protect clean domain models from legacy or third-party schemas with an **Anti-Corruption Layer (ACL)**, and extract services safely with the **Strangler Fig** pattern.

Now that you know all the building blocks and how to structure them, Lesson 18.3 teaches a repeatable **system design process** to take any problem from vague requirements to a battle-tested architecture.
