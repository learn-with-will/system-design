---
lesson: choosing-a-database
number: "5.4"
title: "Choosing a database"
next: { number: "6.1", title: "Caching fundamentals and tiers" }
url: https://learn-with-will.github.io/system-design/lesson/choosing-a-database
---

# Script: Choosing a database

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Picking databases by ==hype== creates pain

**Say:** Teams often pick three NoSQL databases on day one because they heard SQL is old. Six months later, they spend half their week patching, backing up, and syncing three engines.

**Show:** Top card `DAY ONE · 3 NOSQL DATABASES` (amber) -> arrow (`6 MONTHS LATER`) -> three amber outline cards `PATCHING`, `BACKING UP`, `SYNCING 3 ENGINES`, and bottom red chip `HALF THEIR WEEK LOST`.

## Scene 2: Default to SQL
*Source: Why you need it (key idea); Four criteria for choosing storage (key idea)*

**Headline:** Default to ==SQL==, add stores selectively

**Say:** Pick a database from access patterns and safety rules, never from hype or the myth that SQL does not scale. Default to PostgreSQL, and add a specialized store only when a workload demands it.

**Show:** Top struck-through slate card `"SQL does not scale"` (x badge). Below: teal solid card `POSTGRESQL · DEFAULT` (`Proven relational database`, check badge) -> dashed arrow (`ONLY WHEN WORKLOAD DEMANDS IT`) -> blue outline card `SPECIALIZED STORE`. Bottom teal chip `ACCESS PATTERNS & SAFETY RULES`.

## Scene 3: Shape and query patterns
*Source: Four criteria for choosing storage (items 1 and 2)*

**Headline:** Check ==data shape== and query patterns

**Say:** A disciplined choice starts with four questions. First, data shape: linked tables like users, orders, and books, nested documents, or pure keys? Second, query patterns: flexible filtering across columns, or exact lookups by one primary key?

**Show:** Top chip `FOUR STORAGE CRITERIA · 1 & 2 OF 4`. Two side-by-side outline cards: `1. DATA SHAPE & LINKS` (`Users → orders → books · Nested docs · Pure keys`, teal) and `2. QUERY ACCESS PATTERNS` (`Filter & sort columns vs 1 primary key`, cyan).

## Scene 4: Safety and write volume
*Source: Four criteria for choosing storage (items 3 and 4)*

**Headline:** Check ==ACID== safety and write volume

**Say:** Third, transaction safety: do multiple rows need ACID rollbacks together? Fourth, write volume: PostgreSQL handles tens of thousands of writes per second easily, while hundreds of thousands of append-only events per second need specialized storage.

**Show:** Top chip `FOUR STORAGE CRITERIA · 3 & 4 OF 4`. Two side-by-side outline cards: `3. TRANSACTION SAFETY` (`Multi-row ACID · Succeed or roll back together`, blue) and `4. WRITE VOLUME & SIZE` (`Tens of thousands/s in PostgreSQL vs huge append-only streams`, amber).

## Scene 5: Decision tree — core stores
*Source: Four criteria for choosing storage (decision tree)*

**Headline:** Match ==transactions==, keys, or nested docs

**Say:** Walk the decision tree first. Multi-row ACID transactions or flexible joins point to PostgreSQL or MySQL. Exact lookups by one key fit Redis or DynamoDB. Varying nested records fit MongoDB or PostgreSQL JSON-B.

**Show:** Three side-by-side outline cards with matching chips underneath:
- `SQL` (teal): `Multi-row ACID & flexible joins` -> chip `POSTGRESQL · MYSQL`
- `KEY-VALUE` (green): `1 exact key · Sessions, carts, cache` -> chip `REDIS · DYNAMODB`
- `DOCUMENT` (blue): `Self-contained varying nested records` -> chip `MONGODB · PG JSONB`

## Scene 6: Decision tree — specialized stores
*Source: Four criteria for choosing storage (decision tree)*

**Headline:** Specialized stores handle ==massive== writes or hops

**Say:** Two specialized branches handle rarer needs. Huge append-only time-series or telemetry writes point to Cassandra or Scylla DB. Deep multi-hop relationship queries point to graph stores like Neo4j or Neptune.

**Show:** Two wide side-by-side outline cards with chips underneath:
- `WIDE-COLUMN` (amber): `Huge append-only time-series & telemetry` -> chip `CASSANDRA · SCYLLADB`
- `GRAPH` (violet): `Deep multi-hop relationship queries` -> chip `NEO4J · NEPTUNE`

## Scene 7: The JSONB myth
*Source: Four criteria for choosing storage (You might think / Actually)*

**Headline:** PostgreSQL ==JSONB== avoids a second engine

**Say:** You might think flexible attributes like audiobook runtime or page count require adding MongoDB right away. Actually, PostgreSQL supports indexed binary JSON-B beside regular SQL columns, keeping variable specs and ACID checkout in one database.

**Show:** `YOU MIGHT THINK` label + struck-through slate card `"Flexible book attributes require adding MongoDB right away"`. Below: `POSTGRESQL · 1 DATABASE` (teal, check badge) above two outline cards `REGULAR SQL COLUMNS` (`ACID checkout transactions`, green) and `INDEXED JSONB COLUMN` (`Audiobook runtime · Page count`, blue).

## Scene 8: BookShelf plan — PostgreSQL
*Source: Try it (Step 1, Step 2)*

**Headline:** BookShelf's core tables stay in ==PostgreSQL==

**Say:** Now plan BookShelf for 10 million daily active users. Users, books, orders, and inventory need linked tables, multi-column filtering, and ACID safety. PostgreSQL owns them all, with price and stock checks plus JSON-B specs.

**Show:** Top chip `BOOKSHELF · 10 MILLION DAU`. Left outline card `USERS · BOOKS · ORDERS · INVENTORY` (`Linked tables · Filter by author, user, status`, cyan) -> arrow (`NEEDS ACID`) -> right teal card `POSTGRESQL` (`price_cents > 0 · stock_count >= 0 · JSONB`, check badge).

## Scene 9: BookShelf plan — Redis carts
*Source: Try it (Step 1, Step 2)*

**Headline:** Expiring carts live in ==Redis== memory

**Say:** Active shopping carts and sessions only need exact lookups by session or user ID, with no ACID needed. Redis stores them in memory with a 7-day T-T-L, or 604,800 seconds.

**Show:** Left cyan card `CARTS & SESSIONS` (`session_id / user_id · No ACID`) -> arrow (`IN-MEMORY KV`) -> right green card `REDIS` (`cart:usr_482 · book 42, qty 1`, check badge). Bottom amber chip `7-DAY TTL · 604,800 SECONDS`.

## Scene 10: BookShelf plan — three focused stores
*Source: Try it (Step 1, Result)*

**Headline:** ==Three== focused stores run all of BookShelf

**Say:** BookShelf's 300 gigabytes of cover images are static binary files served by URL, handled by object storage and a CDN. Just three focused stores run BookShelf: PostgreSQL, Redis, and object storage.

**Show:** Three side-by-side outline cards with check badges:
- `1. POSTGRESQL` (`Orders & catalog · JSONB specs`, teal)
- `2. REDIS` (`Expiring carts & sessions · 7-day TTL`, green)
- `3. OBJECT STORAGE + CDN` (`300 GB cover images · S3 / GCS`, blue)
Bottom teal chip `JUST 3 FOCUSED STORES · NO MONGODB NEEDED`.

## Scene 11: Mistakes — engine sprawl and blobs
*Source: Common mistakes (items 1 and 2)*

**Headline:** Avoid ==engine sprawl== and SQL binary blobs

**Say:** Watch for two costly mistakes. Adding five databases for a small team multiplies backups, monitoring, upgrades, and on-call work. Storing images or PDFs in SQL rows bloats memory and slows backups, so use object storage and keep only the URL.

**Show:** Two mistake-to-consequence rows:
- `5 DATABASES FOR A SMALL TEAM` (red outline, x badge) -> `Multiplies backups, monitoring, upgrades & on-call` (amber outline)
- `IMAGES OR PDFS IN SQL ROWS` (red outline, x badge) -> `Bloats memory & backups · Keep only URL in SQL` (green outline)

## Scene 12: Mistake — skipping schema design
*Source: Common mistakes (item 3); Recap*

**Headline:** Never pick ==NoSQL== to skip schema design

**Say:** Third, never pick NoSQL to skip schema design. Unplanned data models create messy bugs in code regardless of the engine. Keep your engine count small to protect maintainability.

**Show:** Top red outline card `CHOOSING NOSQL TO SKIP SCHEMA DESIGN` (x badge) -> arrow -> amber outline card `UNPLANNED MODELS → MESSY BUGS IN CODE`. Bottom green chip `KEEP ENGINE COUNT SMALL · PROTECT MAINTAINABILITY`.

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Chapter 5 complete: next, ==caching== tiers

**Say:** You have finished Chapter 5. Next, Chapter 6 starts with lesson 6.1, putting a fast in-memory layer in front of BookShelf's database so 7,000 peak catalog reads per second finish in milliseconds.

**Show:** Recap checklist ticks in:
- `PICK BY SHAPE, QUERIES, ACID & WRITES`
- `DEFAULT TO POSTGRESQL (+ JSONB)`
- `KEEP TOTAL DATABASE ENGINES SMALL`

Then end card: `Next · 6.1 Caching fundamentals and tiers` and `learn-with-will.github.io/system-design`.
