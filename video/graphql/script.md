---
lesson: graphql
number: "4.4"
title: "GraphQL"
next: { number: "5.1", title: "Relational databases and ACID" }
url: https://learn-with-will.github.io/system-design/lesson/graphql
---

# Script: GraphQL

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** One mobile screen, ==nested== data

**Say:** BookShelf's mobile app wants to render a reader's homepage: the user's name, their two latest orders, and each book's title.

**Show:** A `MOBILE APP` card (`Reader homepage`) linked to three outline cards: `USER NAME`, `2 LATEST ORDERS`, and `BOOK TITLES`.

## Scene 2: Over-fetching
*Source: Why you need it (over-fetching)*

**Headline:** Fixed REST endpoints ==over-fetch== data

**Say:** Standard REST endpoints hit two familiar headaches. First, over-fetching: requesting user 482 returns 40 fields like billing address, preferences, and timestamps when the phone only needs the name.

**Show:** `MOBILE APP` -> `GET /api/v1/users/482` -> `40 FIELDS RETURNED` (`Billing address · Preferences · Timestamps`, amber warning) beside one green chip `ONLY NEEDS NAME` and amber badge `OVER-FETCHING`.

## Scene 3: Under-fetching
*Source: Why you need it (under-fetching)*

**Headline:** Multiple round trips ==under-fetch== data

**Say:** Second, under-fetching: the phone makes three separate trips for user 482, their orders, and book 42. On slow mobile networks, those extra round trips add painful latency.

**Show:** `MOBILE APP` connected to `BOOKSHELF API` by three stacked arrows appearing in order: `1. /users/482`, `2. /users/482/orders`, `3. /books/42`, plus a red chip `3 TRIPS · PAINFUL MOBILE LATENCY`.

## Scene 4: What GraphQL is
*Source: Why you need it (key idea); How GraphQL works (definition)*

**Headline:** Ask for ==exact== nested fields

**Say:** GraphQL is an API query language and runtime created at Facebook in 2012. The server publishes a typed schema, and clients request exact nested fields in one response instead of fixed endpoints.

**Show:** Central `GRAPHQL` card (`Query language & runtime · Facebook, 2012`) linked to `TYPED SCHEMA` (server) and `EXACT NESTED FIELDS` (client), with bottom chip `ONE REQUEST · ONE RESPONSE`.

## Scene 5: One query, exact JSON
*Source: How GraphQL works (example query and response)*

**Headline:** One ==/graphql== call returns exact JSON

**Say:** The client sends one query to a single GraphQL endpoint for Maya Lin's name, two orders, and book titles. The server returns JSON matching that exact shape.

**Show:** Left card `POST /graphql` (`reader usr_482 · name · orders limit 2 · books title`) -> arrow (`1 ROUND TRIP`) -> right card `JSON RESPONSE` (`Maya Lin · ord_9912 · 3800 cents · Designing Data-Intensive Applications`, check badge).

## Scene 6: Flexibility shifts cost
*Source: The trade-offs: caching, N+1 queries, and depth limits (key idea, intro)*

**Headline:** Flexibility shifts ==protection== onto your backend

**Say:** Flexible queries shift caching and performance protection onto your backend. That brings three real engineering costs: harder HTTP caching, the N plus 1 problem, and malicious deep queries.

**Show:** Top card `FLEXIBLE CLIENT QUERIES` -> `BACKEND PROTECTION` branching to three amber outline cards: `1. HARDER HTTP CACHING`, `2. N+1 QUERIES`, and `3. MALICIOUS DEEP QUERIES`.

## Scene 7: Harder HTTP caching
*Source: 1. Harder HTTP caching*

**Headline:** POST /graphql breaks ==URL caching==

**Say:** Most GraphQL clients send queries with HTTP POST to the GraphQL endpoint. Standard CDN and browser caches key off GET URLs, so caching POST needs extra techniques like persisted queries over GET.

**Show:** Top row: `CLIENT` -> `POST /graphql` -> `CDN & BROWSER CACHE` (struck through, x badge, `Keys off GET URLs`). Bottom green card/chip: `PERSISTED QUERIES OVER GET` (check badge).

## Scene 8: The N+1 query problem
*Source: 2. The N+1 query problem (definition, 20 books example)*

**Headline:** Nested resolvers trigger ==N+1== queries

**Say:** Next is the N plus 1 problem, where fetching parent rows triggers separate follow-up queries. Asking for 20 books and each author runs 1 query for books plus 20 author queries, totaling 21 queries.

**Show:** Flow: `1 GRAPHQL QUERY` (`20 books + authors`) -> `NAIVE RESOLVER` -> `DATABASE` (turns red alert), with labels `1 BOOK QUERY + 20 AUTHOR QUERIES` and a red counter ticking to `21` (`DATABASE QUERIES`).

## Scene 9: Batching with DataLoader
*Source: 2. The N+1 query problem (DataLoader fix, flow diagram)*

**Headline:** ==DataLoader== collapses 21 queries into 2

**Say:** The fix is the DataLoader pattern. It collects all 20 author IDs during a single request tick and runs one batched query, turning 21 database queries into 2.

**Show:** The lesson's flow diagram: `1 GRAPHQL QUERY` (`20 books + authors`, teal) -> `DATALOADER` (`Batches 20 author IDs`, green) -> `DATABASE` (`2 queries total, not 21`, blue, check badge). Bottom chip: `ONE BATCHED QUERY · WHERE ID IN (...)`.

## Scene 10: Malicious deep queries
*Source: 3. Malicious deep queries*

**Headline:** Cap query ==depth== and complexity

**Say:** Because clients compose nested trees, an attacker can send a circular query cycling between book and author ten levels deep, exhausting CPU and database memory. Production servers enforce maximum query depth and complexity budgets.

**Show:** Top red/amber loop card `BOOK → AUTHOR → BOOKS → AUTHOR ...` (`10 LEVELS DEEP`) -> `CPU & DB MEMORY` (alert red, x badge). Bottom two green cards: `MAXIMUM QUERY DEPTH` and `QUERY COMPLEXITY BUDGETS` (check badges).

## Scene 11: The backend myth
*Source: You might think / Actually*

**Headline:** GraphQL is only an ==API layer==

**Say:** You might think GraphQL replaces your database or eliminates backend work. Actually, it is only an API layer. Every field still runs resolver code, so bad schemas worsen backend load without DataLoader and depth limits.

**Show:** Struck-through myth card `YOU MIGHT THINK: "GraphQL replaces your database"`. Below: `GRAPHQL API LAYER` -> `FIELD RESOLVERS` -> `DATABASES & SERVICES`, with bottom chips `USE DATALOADER` and `ENFORCE DEPTH LIMITS`.

## Scene 12: REST vs gRPC vs GraphQL
*Source: Choosing between REST, gRPC, and GraphQL*

**Headline:** Pick REST, ==gRPC==, or GraphQL wisely

**Say:** Choose the right style for the job. Pick G-R-P-C over HTTP 2 for fast or streaming internal calls. Pick GraphQL for complex multi-screen user interfaces with nested data. Pick REST for public APIs or heavy CDN caching.

**Show:** Three decision cards side by side: `gRPC` (blue, `Internal service calls · Protobuf over HTTP/2`), `GRAPHQL` (amber, `Complex multi-screen UI · Schema + DataLoader`), and `REST` (teal, `Public web APIs · Heavy CDN caching`).

## Scene 13: Common mistakes
*Source: Common mistakes*

**Headline:** Three GraphQL ==mistakes== to avoid

**Say:** Avoid three common mistakes. Never ship GraphQL without DataLoader, or one page load triggers hundreds of database trips. Never leave query depth unbounded. And skip GraphQL for simple CRUD APIs where plain REST is simpler.

**Show:** Three rows with red x-badges on the left and consequence/fix on the right: `NO DATALOADER` -> `Hundreds of DB round trips`; `UNBOUNDED DEPTH` -> `One cyclic query locks API tier`; `SIMPLE CRUD API` -> `Plain REST is simpler to build & cache`.

## Scene 14: Close
*Source: Recap; closing line*

**Headline:** Chapter 4 complete: next, ==databases==

**Say:** You have finished Chapter 4. Next, Chapter 5 looks underneath BookShelf's API layer to store books, reviews, and orders safely on disk, starting with lesson 5.1.

**Show:** Recap checklist ticks in:
- `EXACT FIELDS IN ONE CALL`
- `DATALOADER + DEPTH LIMITS`
- `REST, GRPC, OR GRAPHQL BY FIT`

Then end card: `Next · 5.1 Relational databases and ACID` and `learn-with-will.github.io/system-design`.
