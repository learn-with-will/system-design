---
lesson: acid-vs-base
number: "5.3"
title: "ACID and BASE"
next: { number: "5.4", title: "Choosing a database" }
url: https://learn-with-will.github.io/system-design/lesson/acid-vs-base
---

# Script: ACID and BASE

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it (key idea)*

**Headline:** Two workloads, ==two== safety rules

**Say:** Some BookShelf data, like credit card charges, must be strictly accurate right now. Other data, like review counts, can stay always available and catch up a second later.

**Show:** Top chip `BOOKSHELF DATA` branching to two contrasting cards: left blue card `CREDIT CARD CHARGES` (`Strictly accurate right now`) and right teal card `REVIEW COUNTS` (`Always available · Catch up later`).

## Scene 2: The BookShelf contrast
*Source: Why you need it*

**Headline:** Last ==copy== versus a review

**Say:** BookShelf cannot let two readers buy the exact same last copy of a book. Yet if a reader in London posts a book review and a reader in New York sees it 300 milliseconds later, nobody cares.

**Show:** Left side: `TWO READERS` -> `LAST BOOK COPY` (`Cannot sell twice`, red alert and x badge). Right side: `LONDON READER` -> arrow (`300 MS LATER`) -> `NEW YORK READER` (`Book review · Nobody cares`, green check badge).

## Scene 3: Two philosophies
*Source: Why you need it; Two philosophies of data safety (key idea)*

**Headline:** ==ACID== versus BASE data safety

**Say:** Those two needs capture the classic contrast between ACID and BASE. ACID locks down correctness up front. BASE stays available during network trouble and lets copies catch up afterward.

**Show:** Two large side-by-side outline cards: left blue card `ACID` (`Locks down correctness up front`) and right teal card `BASE` (`Stays available during network trouble · Copies catch up`), with a central `VS` chip between them.

## Scene 4: Pessimistic ACID
*Source: Two philosophies of data safety (ACID paragraph)*

**Headline:** ACID is ==pessimistic== by design

**Say:** In lesson 5.1, you saw ACID: Atomicity, Consistency, Isolation, and Durability. ACID is pessimistic. When two transactions might clash, the database waits or aborts one rather than risk bad data.

**Show:** Top blue card `ACID` (`Atomicity · Consistency · Isolation · Durability`) with amber chip `PESSIMISTIC`. Below: `CLASHING TRANSACTIONS` -> `DATABASE` branching to `WAIT` (amber) and `ABORT ONE` (red), plus bottom green chip `NEVER RISK BAD DATA`.

## Scene 5: Optimistic BASE
*Source: Two philosophies of data safety (BASE definition)*

**Headline:** ==BASE== favors staying online first

**Say:** Coined by Eric Brewer as a chemistry pun opposite acid, BASE describes optimistic distributed stores: Basically Available, Soft state, and Eventual consistency. It prioritizes staying online and responsive over immediate agreement across every copy.

**Show:** Top teal card `BASE` (`Optimistic distributed stores · Eric Brewer`) branching to three outline cards: `BASICALLY AVAILABLE` (green), `SOFT STATE` (amber), and `EVENTUAL CONSISTENCY` (cyan). Bottom chip `ONLINE & RESPONSIVE OVER IMMEDIATE AGREEMENT`.

## Scene 6: Basically Available and Soft state
*Source: Two philosophies of data safety (Basically Available & Soft state bullets)*

**Headline:** Keep ==serving== while state shifts

**Say:** Basically Available means even if one data center loses its network link, remaining nodes keep answering reads and writes. Soft state means stored values can change over time without new clicks as background updates arrive from other nodes.

**Show:** Top row: `DATA CENTER A` (down, greyed, x badge) with dashed link (`LINK LOST`) to `REMAINING NODES` (`Keep answering reads & writes`, green check badge). Bottom row: `OTHER NODES` -> dashed arrow (`BACKGROUND UPDATES`) -> `STORED VALUE` (`Soft state · Changes without new clicks`, amber).

## Scene 7: Eventual consistency
*Source: Two philosophies of data safety (Eventual consistency bullet & definition)*

**Headline:** Copies ==converge== once writes stop

**Say:** Eventual consistency guarantees that if writes stop, all copies eventually converge to the exact same value. Readers may briefly see older data in the meantime.

**Show:** Top chip `WRITES STOP` feeding three outline cards `COPY A`, `COPY B`, and `COPY C` (`Converge to exact same value`, green check badges), plus bottom amber chip `READERS MAY BRIEFLY SEE OLDER DATA`.

## Scene 8: Cross-region review flow
*Source: Two philosophies of data safety (flow diagram steps 1 and 2)*

**Headline:** How a ==BASE== review spreads globally

**Say:** Watch a BASE review spread across two BookShelf regions. A London reader posts a 5-star review, and the nearby Europe node saves it right away with a fast confirmation. Europe then syncs it asynchronously across the ocean to the U.S. node about 200 milliseconds later.

**Show:** Left-to-right flow: `LONDON READER` (`Posts 5-star review`, teal) -> `EUROPE NODE` (`Saves right away · Fast confirmation`, blue, check badge) -> dashed arrow (`ASYNC SYNC ~200 MS`) -> `US NODE` (`Receives update`, amber).

## Scene 9: The brief stale window
*Source: Two philosophies of data safety (flow diagram step 3)*

**Headline:** A brief ==200 ms== stale window

**Say:** During that brief 200 millisecond gap, a reader in New York checking that book page from the U.S. node may not see the new review yet. Once the background update arrives, both regions agree.

**Show:** Left flow: `NEW YORK READER` (`Checks book page`, green) -> `US NODE` (`200 ms gap · May miss new review`, amber warn badge). Right node `EUROPE NODE` (`Has 5-star review`, blue) -> dashed arrow (`SYNC COMPLETES`) -> `US NODE`. Bottom green chip `BOTH REGIONS AGREE`.

## Scene 10: Comparing ACID and BASE
*Source: Comparing ACID and BASE (table)*

**Headline:** Comparing ==ACID== and BASE trade-offs

**Say:** ACID uses locks, isolation levels, and rollbacks, and may block or reject writes during network trouble, as in PostgreSQL, MySQL, and SQL Server. BASE uses asynchronous sync and conflict merges, keeping local traffic flowing in Apache Cassandra, DynamoDB, and Couchbase.

**Show:** Two tall side-by-side comparison cards:
- Left blue card `ACID` (`Locks · Isolation · Rollbacks · May block on trouble`), chip underneath `POSTGRESQL · MYSQL · SQL SERVER`
- Right teal card `BASE` (`Async sync · Conflict merge · Accepts local traffic`), chip underneath `CASSANDRA · DYNAMODB · COUCHBASE`

## Scene 11: Polyglot persistence
*Source: Comparing ACID and BASE (You might think / Actually; Polyglot persistence definition; table BookShelf fit)*

**Headline:** ==Polyglot persistence== mixes both models

**Say:** You might think every company must pick ACID or BASE for its entire platform. Actually, real systems mix both with polyglot persistence: ACID PostgreSQL for orders, payments, and inventory, and eventually consistent copies for reviews, view counters, and reading lists.

**Show:** Top label `YOU MIGHT THINK` + struck-through slate card `"Pick ACID or BASE for the entire platform"`. Below: `BOOKSHELF` branching to left blue card `ACID · POSTGRESQL` (`Orders · Payments · Inventory`, check badge) and right teal card `BASE · EVENTUAL COPIES` (`Reviews · View counters · Reading lists`, check badge).

## Scene 12: Common mistakes
*Source: Common mistakes*

**Headline:** ACID and BASE ==mistakes== to avoid

**Say:** Avoid these mistakes. Using BASE for money or strict inventory lets two regions oversell the last copy, causing manual refunds. Under a broken link or heavy load, eventual convergence can take seconds or minutes. Start with simpler single-region ACID until you need multiple regions.

**Show:** Three stacked mistake-to-consequence rows (red outline with x badge -> right consequence/fix card):
- `BASE FOR MONEY OR INVENTORY` -> `Oversells last copy · Manual refunds` (amber)
- `ASSUMING MILLISECOND SYNC` -> `Broken links take seconds or minutes` (amber)
- `BASE BEFORE MULTI-REGION` -> `Single-region ACID is simpler & fast` (green)

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Match each ==workload== to its guarantee

**Say:** You now understand the trade-off between strict transactions and relaxed copies. Next, lesson 5.4 turns these concepts into a practical checklist for picking BookShelf's databases.

**Show:** Recap checklist ticks in:
- `ACID: STRICT IMMEDIATE CORRECTNESS`
- `BASE: AVAILABLE & EVENTUALLY CONSISTENT`
- `POLYGLOT PERSISTENCE: MIX BOTH BY WORKLOAD`

Then end card: `Next · 5.4 Choosing a database` and `learn-with-will.github.io/system-design`.
