---
lesson: nosql-data-models
number: "5.2"
title: "NoSQL data models"
next: { number: "5.3", title: "ACID and BASE" }
url: https://learn-with-will.github.io/system-design/lesson/nosql-data-models
---

# Script: NoSQL data models

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Not all data fits ==relational== tables

**Say:** Not every BookShelf workload fits linked tables. Shopping carts need instant lookup by session ID. Clickstream logs take tens of thousands of appends per second, and recommendations hop across millions of links.

**Show:** Top card `BOOKSHELF WORKLOADS` branching to three outline cards: `SHOPPING CARTS` (`Instant session ID lookup`), `CLICKSTREAM LOGS` (`Tens of thousands of appends/s`), and `RECOMMENDATIONS` (`Hops across millions of links`).

## Scene 2: What NoSQL trades
*Source: Why you need it (key idea, definition)*

**Headline:** ==NoSQL== trades joins for specialized access

**Say:** Relational tables shine for linked transactional records. NoSQL, short for Not Only SQL, trades joins and rigid schemas for specialized access patterns and easy horizontal growth.

**Show:** Left card `RELATIONAL TABLES` (`Linked transactional records`, blue) beside right card `NOSQL · NOT ONLY SQL` (`Non-relational databases`, teal) linking down to two green outline cards `SPECIALIZED ACCESS PATTERNS` and `EASY HORIZONTAL GROWTH`, with bottom amber chip `TRADES JOINS & RIGID SCHEMAS`.

## Scene 3: Four distinct families
*Source: The four NoSQL families (key idea, comparison table)*

**Headline:** NoSQL means ==four== different data models

**Say:** NoSQL is not one technology. It is four very different data models: key-value, document, wide-column, and graph, each built for distinct workloads.

**Show:** Four color-coded outline cards in a 2×2 grid: `1. KEY-VALUE` (`Key → opaque value`, cyan), `2. DOCUMENT` (`Nested JSON / BSON`, teal), `3. WIDE-COLUMN` (`Row key → sorted columns`, blue), and `4. GRAPH` (`Nodes + typed edges`, violet).

## Scene 4: Key-value stores
*Source: 1. Key-value stores; comparison table*

**Headline:** ==Key-value== stores act like hash maps

**Say:** First, key-value stores act like a network hash map. BookShelf fetches carts and login sessions by one exact key, like user 482. Lookups are instant, though you cannot search inside values easily.

**Show:** Left card `EXACT KEY` (`cart:usr_482`, cyan) -> arrow (`O(1) LOOKUP`) -> right card `OPAQUE VALUE` (`Shopping cart · Login session`, teal, check badge). Bottom amber chip `CANNOT SEARCH INSIDE VALUES` and slate chip `REDIS · DYNAMODB`.

## Scene 5: Document stores
*Source: 2. Document stores (intro, JSON example)*

**Headline:** ==Document== stores hold self-contained JSON records

**Say:** Second, document stores like MongoDB hold self-contained JSON-like records. Print books, audiobooks, and e-readers have different attributes. Book 42 stores its 1,140 runtime minutes, narrators, and tags in one record with zero multi-table joins.

**Show:** Left stacked outline cards `PRINT BOOKS`, `AUDIOBOOKS`, `E-READERS` -> right teal card `BOOK DOCUMENT · bk_42` (`format: audiobook · runtime_minutes: 1140 · narrators · tags`, check badge). Bottom green chip `ZERO MULTI-TABLE JOINS` and slate chip `MONGODB · COUCHBASE`.

## Scene 6: Embed versus reference
*Source: 2. Document stores (modeling rule); comparison table*

**Headline:** ==Embed== small data, reference unbounded lists

**Say:** Cross-document joins are weak, so modeling matters. Embed small nested items always read together, like a book's tags. Reference by ID when a list grows without bound, like 50,000 customer reviews.

**Show:** Side-by-side outline cards: left green `EMBED NESTED ITEMS` (`Small & always read together · Book tags`, check badge) versus right blue `REFERENCE BY ID` (`Grows without bound · 50,000 customer reviews`, check badge). Bottom amber chip `WEAK CROSS-DOCUMENT JOINS`.

## Scene 7: Wide-column stores
*Source: 3. Wide-column stores; comparison table*

**Headline:** ==Wide-column== stores sustain huge write rates

**Say:** Third, wide-column stores like Cassandra, inspired by Google's Big Table, sort rows by partition and clustering keys. They sustain massive write rates and range scans, with rigid query patterns planned up front.

**Show:** Left card `ROW KEY` (`Partition + clustering keys`, blue) -> arrow -> right card `SORTED COLUMN FAMILIES` (`Massive write rates · Range scans`, teal, check badge). Bottom amber chip `PLAN QUERY PATTERNS UP FRONT` and slate chip `APACHE CASSANDRA · SCYLLADB`.

## Scene 8: How LSM-trees write fast
*Source: 3. Wide-column stores (LSM-trees)*

**Headline:** ==LSM-trees== append writes sequentially for throughput

**Say:** Engines like Cassandra use log-structured merge-trees, or L-S-M trees. Writes append sequentially in memory and flush sorted files to disk, sustaining huge throughput for time-series logs and telemetry.

**Show:** Three-stage flow: `TIME-SERIES & TELEMETRY` (cyan) -> arrow (`SEQUENTIAL APPEND`) -> `IN-MEMORY BUFFER` (`LSM-tree`, teal) -> arrow (`FLUSH SORTED FILES`) -> `DISK STORAGE` (blue, check badge). Bottom green chip `HUGE WRITE THROUGHPUT`.

## Scene 9: Graph databases
*Source: 4. Graph databases; comparison table*

**Headline:** ==Graph== databases follow multi-hop links fast

**Say:** Fourth, graph stores like Neo4j model entities as nodes and links like bought, rated, and wrote as typed edges. Following three or four hops runs in milliseconds, while deep recursive SQL joins slow down quickly.

**Show:** Three connected nodes (`READER` cyan, `BOOK` teal, `AUTHOR` violet) linked by labeled arrows (`BOUGHT · RATED`, `WROTE`), plus bottom green chip `3–4 HOPS IN MILLISECONDS` and slate chip `NEO4J · AMAZON NEPTUNE`.

## Scene 10: Graph queries and scale limits
*Source: 4. Graph databases; comparison table; Common mistakes*

**Headline:** Tightly linked graphs resist ==server== splits

**Say:** Finding friends of friends who rated an author 5 stars flies on a graph store. Yet graphs with millions of tightly linked nodes are hard to split across servers without expensive cross-network hops.

**Show:** Top green outline card `FRIENDS OF FRIENDS · RATED 5 STARS` (check badge). Below: two server cards `SERVER 1` and `SERVER 2` joined by red dashed arrows (`EXPENSIVE CROSS-NETWORK HOPS`, warn badge). Bottom amber chip `CHECK TOTAL SIZE FIRST`.

## Scene 11: The schemaless myth
*Source: You might think / Actually*

**Headline:** ==Schema-on-read== moves structure into your app

**Say:** You might think document databases are schemaless, so structure never matters. Actually, the schema moves into your application code as schema-on-read. Without strict validation, old and new document shapes pile up and cause runtime crashes.

**Show:** Top `YOU MIGHT THINK` label + struck-through card `"Document databases are schemaless"`. Below: `DATABASE` (`Flexible documents`, slate) -> `APPLICATION CODE` (`Schema-on-read · Strict validation`, teal, check badge), and bottom red chip `NO VALIDATION → MIXED SHAPES & RUNTIME CRASHES`.

## Scene 12: Common mistakes
*Source: Common mistakes*

**Headline:** Avoid ==unbounded== documents and transaction myths

**Say:** Avoid two more mistakes. Embedding 100,000 reviews inside one book document hits size limits and slows every read. And NoSQL does not mean no transactions: MongoDB and DynamoDB support scoped transactions, with narrower limits than PostgreSQL.

**Show:** Two comparison rows:
- `100,000 REVIEWS IN 1 DOCUMENT` (red outline, x badge) -> `HITS SIZE LIMITS · SLOWS EVERY READ` (amber outline)
- `"NOSQL MEANS NO TRANSACTIONS"` (red outline, x badge) -> `SCOPED TRANSACTIONS · MONGODB & DYNAMODB` (`Narrower than PostgreSQL`, green outline)

## Scene 13: Matching workloads to families
*Source: Recap; comparison table*

**Headline:** Match each ==workload== to its model

**Say:** Match each workload to its family. Key-value fits exact-key lookups. Document fits nested, varying records. Wide-column fits write-heavy logs. And graph fits multi-hop relationships.

**Show:** Four matched outline cards in a 2×2 grid with check badges: `KEY-VALUE` (`Exact-key lookups · Carts & sessions`, cyan), `DOCUMENT` (`Nested, varying records · Book catalog`, teal), `WIDE-COLUMN` (`Write-heavy logs · Clickstreams`, blue), `GRAPH` (`Multi-hop relationships · Recommendations`, violet).

## Scene 14: Close
*Source: Recap; closing line*

**Headline:** Next: strict ==ACID== versus optimistic BASE

**Say:** You now know both relational and NoSQL data models. Next, lesson 5.3, ACID and BASE, compares their two consistency philosophies: strict immediate transactions versus optimistic, always-available copies.

**Show:** Recap checklist ticks in:
- `FOUR DISTINCT NOSQL FAMILIES`
- `PICK BY ACCESS PATTERN & SCALE`
- `SCHEMA-ON-READ NEEDS APP VALIDATION`

Then end card: `Next · 5.3 ACID and BASE` and `learn-with-will.github.io/system-design`.
