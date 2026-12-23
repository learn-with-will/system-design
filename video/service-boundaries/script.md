---
lesson: service-boundaries
number: "18.2"
title: "Service boundaries and bounded contexts"
next: { number: "18.3", title: "The system design process" }
url: https://learn-with-will.github.io/system-design/lesson/service-boundaries
---

# Script: Service boundaries and bounded contexts

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** One giant ==Book table== tangles every team

**Say:** Every team talks about a Book, so an architect builds one shared Book service and a 95-column books table. Teams fight over pull requests, migrations lock everyone, and a bin typo breaks the homepage. Forcing one model is the number 1 cause of tangled services.

**Show:** Central red card `BOOKS TABLE (95 COLUMNS)` (`isbn · cover_url · bin_aisle · vat_rate · ml_embedding`) hit by 3 team arrows (`PR Conflicts · Table Locks · Storefront Breaks`, x). Bottom amber chip: `#1 cause of tangled services`.

## Scene 2: Bounded contexts
*Source: Bounded contexts in Domain-Driven Design*

**Headline:** Give each domain one ==clear vocabulary==

**Say:** In Domain-Driven Design, Eric Evans defined the bounded context in 2003. It is an explicit boundary where a domain model and its vocabulary have one clear, unambiguous meaning—because a Book does not mean the same thing to every team.

**Show:** Teal card `BOUNDED CONTEXT (DDD · 2003)` (`Explicit boundary · One unambiguous vocabulary`). Bottom chip: `A "Book" means different things to different teams`.

## Scene 3: BookShelf's three contexts
*Source: Bounded contexts in Domain-Driven Design (tree)*

**Headline:** Link ==three contexts== by stable IDs only

**Say:** Split BookShelf into three bounded contexts linked only by immutable identifiers like I-S-B-N, order I-D, or customer I-D. Catalog owns title and cover for Discovery. Warehouse owns stock, aisle bin, and weight for Fulfillment. Pricing and Orders owns price, currency, and tax for Commerce.

**Show:** Three cards linked by dashed `ISBN` arrows: `CATALOG` (`BOOK · title, synopsis, cover_url`, blue), `WAREHOUSE` (`SKU · stock, aisle_bin, weight`, teal), `PRICING & ORDERS` (`LINE ITEM · price, currency, tax`, green).

## Scene 4: Independent evolution
*Source: Bounded contexts in Domain-Driven Design*

**Headline:** Evolve each schema ==without cross-team deploys==

**Say:** Each bounded context stores only what it needs in its own private schema. When Catalog updates a synopsis, Warehouse does not care. When Warehouse moves a pallet to Aisle 7, Checkout does not redeploy.

**Show:** Left blue card `CATALOG UPDATES SYNOPSIS` (`Warehouse unaffected`, check) vs right green card `PALLET MOVED TO AISLE 7` (`Checkout does not redeploy`, check). Bottom chip: `Private schemas · ID-only references`.

## Scene 5: Conway's Law
*Source: Conway's Law and team topology*

**Headline:** Architecture mirrors ==team communication structures==

**Say:** In 1967, Melvin Conway observed that organizations design systems mirroring their communication structures. If you silo Frontend, Backend, and D-B-A teams, every feature stalls behind three handoff queues and calcifies into rigid horizontal layers.

**Show:** Stacked horizontal red cards: `FRONTEND TEAM` -> `BACKEND TEAM` -> `DBA TEAM` (`3 handoff queues · Rigid layers`, x). Bottom amber chip: `Conway's Law (1967)`.

## Scene 6: Inverse Conway Maneuver
*Source: Conway's Law and team topology*

**Headline:** Align ==stream-aligned teams== around contexts

**Say:** Modern teams apply the Inverse Conway Maneuver. Organize small, cross-functional teams—Discovery, Checkout, and Fulfillment—around your bounded contexts so each owns its A-P-I, database, deployment pipeline, and on-call pager end to end.

**Show:** Three vertical green/teal/blue pillars: `DISCOVERY TEAM` (`Catalog API + DB + CI`), `CHECKOUT TEAM` (`Orders API + DB + CI`), `FULFILLMENT TEAM` (`Warehouse API + DB + CI`). Bottom green chip: `Inverse Conway Maneuver · End-to-end ownership`.

## Scene 7: Anti-Corruption Layer
*Source: Anti-Corruption Layers and the Strangler Fig (bullet 1)*

**Headline:** Isolate legacy schemas with an ==Anti-Corruption Layer==

**Say:** When BookShelf acquires a legacy distributor whose S-O-A-P A-P-I returns cryptic codes like 04 and 99, do not leak them into Checkout. Place a thin Anti-Corruption Layer at the boundary to translate external payloads into clean BookShelf types.

**Show:** `LEGACY SOAP API` (`ITEM_REC_V2 · "04" / "99"`, amber) -> `ANTI-CORRUPTION LAYER` (`Thin translator module`, teal) -> `BOOKSHELF CHECKOUT` (`Clean domain types`, green check).

## Scene 8: Strangler Fig pattern
*Source: Anti-Corruption Layers and the Strangler Fig (bullet 2)*

**Headline:** Replace monolith routes ==gradually with Strangler Fig==

**Say:** Avoid risky 18-month big-bang rewrites. Put an A-P-I Gateway in front of the monolith, build new Checkout beside it, shadow-test, and shift traffic from 1 percent to 10 percent to 100 percent before deleting the old route.

**Show:** `API GATEWAY` splitting `POST /orders` between `OLD MONOLITH` (fading slate) and `NEW CHECKOUT SERVICE` (green check) via traffic chips `1% → 10% → 100%`.

## Scene 9: Boundary smells
*Source: Anti-Corruption Layers and the Strangler Fig (table)*

**Headline:** Catch ==boundary smells== before coupling spreads

**Say:** Watch for these smells. Services that always deploy together should merge. Direct database queries need an A-P-I or transactional outbox. Partner codes inside core logic need an Anti-Corruption Layer. A 40-caller, 80-column entity service should split by capability.

**Show:** Compact 2-column table card (`SMELL` -> `CLEAN FIX`): Co-deploy together -> Merge context; Direct DB query -> API / outbox; Partner code `ERR_99` -> Add ACL; 40-caller entity service -> Split by capability.

## Scene 10: Myth vs fact (shared models)
*Source: You might think / Actually*

**Headline:** Avoid sharing one giant ==common-models library==

**Say:** You might think strict D-R-Y means sharing one giant common models library across services. Actually, changing one field forces 12 teams to recompile and redeploy. Share logging and O-Tel helpers, but keep domain types separate per context.

**Show:** Struck-through myth `“Share one giant common-models library across every service”`. Left red `SHARED DOMAIN MODELS` (`1 field change → 12 teams redeploy`, x) vs right green `SHARE INFRA ONLY` (`Logging · OTel · Own domain types`, check).

## Scene 11: Common mistakes
*Source: Common mistakes*

**Headline:** Own writes once and ==skip table wrappers==

**Say:** Never wrap single tables as C-R-U-D services that force joins over H-T-T-P. Search may keep a read-only copy via Kafka, but Catalog remains the single write owner. Respect org boundaries, and skip year-long big-bang freezes for Strangler Fig.

**Show:** Grid of mistake cards: `CRUD TABLE WRAPPERS` (red x), `DUPLICATING WRITE OWNERSHIP` (`Catalog writes · Search reads`, amber), `IGNORING VP ORG LINES` (red x), `1-YEAR BIG-BANG FREEZE` (`Use Strangler Fig`, red x).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next: the repeatable ==system design process==

**Say:** Align boundaries with D-D-D bounded contexts, organize autonomous teams around them, isolate legacy payloads with an Anti-Corruption Layer, and migrate with Strangler Fig. Next is lesson 18.3: the system design process.

**Show:** Recap checklist ticks in:
- `DDD bounded contexts · Private schemas · ID links only`
- `Inverse Conway Maneuver: autonomous stream-aligned teams`
- `Anti-Corruption Layers (ACL) & Strangler Fig migrations`

Then end card: `Next · 18.3 The system design process` and `learn-with-will.github.io/system-design`.
