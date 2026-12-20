---
lesson: relational-databases
number: "5.1"
title: "Relational databases and ACID"
next: { number: "5.2", title: "NoSQL data models" }
url: https://learn-with-will.github.io/system-design/lesson/relational-databases
---

# Script: Relational databases and ACID

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** One last book, ==two== database writes

**Say:** A customer buys the very last signed copy of a novel on BookShelf. Two things must happen together: subtract one from the books stock count, and insert a paid row into orders.

**Show:** `CUSTOMER` card (`Buys last signed copy`) branching to two outline cards: `UPDATE BOOKS` (`Decrement stock_count`) and `INSERT ORDERS` (`Add paid order row`), with bottom chip `MUST HAPPEN TOGETHER`.

## Scene 2: The crash problem
*Source: Why you need it*

**Headline:** A crash leaves ==half-finished== orders

**Say:** If the server loses power between those two steps, BookShelf either takes money without shipping a book, or loses a book with no order record. Relational databases solve this with ACID transactions.

**Show:** `UPDATE BOOKS` (green check) -> broken dashed link (`POWER LOST`) -> `INSERT ORDERS` (greyed out, red x badge). Below: two amber warning chips `MONEY TAKEN · NO BOOK` and `BOOK LOST · NO ORDER`, then teal chip `SOLVED BY ACID TRANSACTIONS`.

## Scene 3: Tables, schemas, and keys
*Source: Why you need it (definition); Tables, schemas, and joins*

**Headline:** Strict schemas link ==tables== by keys

**Say:** Relational databases like PostgreSQL or MySQL store structured data in tables of rows and columns, queried with SQL. BookShelf keeps users, books, orders, and order items in separate tables linked by foreign keys.

**Show:** Four linked outline cards: `USERS` (`id`), `ORDERS` (`id · user_id`), `ORDER_ITEMS` (`order_id · book_id`), and `BOOKS` (`id · stock_count`), linked with arrows labeled `FOREIGN KEY`, plus bottom chip `POSTGRESQL · MYSQL · SQL`.

## Scene 4: Foreign keys and joins
*Source: Tables, schemas, and joins*

**Headline:** Foreign keys block ==orphan== orders

**Say:** Because every order points to a real user ID, the database refuses orphan orders automatically. When a reader opens order history, SQL joins combine those tables on the fly.

**Show:** Top row: `ORDERS (user_id)` -> `USERS (id)` (green check) beside struck-through `ORPHAN ORDER` (`No matching user`, red x badge). Bottom row: `SQL JOIN` combining `USERS + ORDERS + BOOKS` -> `ORDER HISTORY`.

## Scene 5: Atomicity and Consistency
*Source: ACID transactions*

**Headline:** ==Atomicity== and Consistency protect state

**Say:** ACID stands for four transaction guarantees. Atomicity means all statements succeed together or all roll back, never cutting stock without an order. Consistency enforces schema constraints before and after, keeping stock counts at zero or above.

**Show:** Top chip `ACID · FOUR TRANSACTION GUARANTEES`. Two large outline cards side by side: `A · ATOMICITY` (teal, `All succeed or all roll back · No stock cut without order`, check badge) and `C · CONSISTENCY` (blue, `Valid constraints hold · CHECK (stock_count >= 0)`, check badge).

## Scene 6: Isolation and Durability
*Source: ACID transactions*

**Headline:** ==Isolation== and Durability guard concurrency

**Say:** Isolation keeps concurrent transactions from stepping on each other, stopping two shoppers from buying the same last copy. Durability ensures committed changes survive a crash or power cut, so a confirmed order never vanishes after a reboot.

**Show:** Two large outline cards side by side: `I · ISOLATION` (cyan, `Safe concurrency · Stops two shoppers buying last copy`, check badge) and `D · DURABILITY` (green, `Survives crashes & power cuts · Confirmed order survives reboot`, check badge).

## Scene 7: The C in ACID myth
*Source: ACID transactions (You might think / Actually)*

**Headline:** ACID's C means ==integrity== rules

**Say:** You might think the C in ACID means every copy of a distributed database sees the newest write immediately. Actually, as Martin Kleppmann notes, ACID consistency is about application integrity rules like foreign keys and non-negative balances, unlike the CAP theorem in Chapter 10.

**Show:** Label `YOU MIGHT THINK`, struck-through slate card `"C syncs every copy of a distributed database"`. Below: two contrasting outline cards: `ACID CONSISTENCY` (green, check badge, `Foreign keys · Non-negative balances · Schema rules`) vs `CAP CONSISTENCY` (amber, `Distributed replicas · Chapter 10`).

## Scene 8: A PostgreSQL transaction
*Source: How transactions work in SQL*

**Headline:** Four SQL steps ==reserve== book #42

**Say:** Inside one PostgreSQL transaction, BookShelf reserves the last copy of book forty-two. Begin starts one atomic unit of work. Update subtracts one only if at least one copy remains. Insert adds the order row, and commit makes both permanent together.

**Show:** Four-step horizontal pipeline linked by arrows: `BEGIN` (`Start atomic unit`), `UPDATE BOOKS` (`id = 42 · stock >= 1`), `INSERT ORDERS` (`ord_9912 · usr_482 · 2400`), `COMMIT` (`Both permanent together`, green check badge).

## Scene 9: Write-Ahead Log and recovery
*Source: How transactions work in SQL (WAL definition & crash rollback)*

**Headline:** The ==Write-Ahead Log== guarantees durability

**Say:** Durability relies on the Write-Ahead Log, an append-only disk file where changes are written sequentially before main tables update. If power fails before commit, PostgreSQL reads that log on restart and rolls back the unfinished stock deduction cleanly.

**Show:** Top flow: `TRANSACTION` -> `WRITE-AHEAD LOG (WAL)` (`Append-only sequential disk log`, teal) -> `MAIN TABLE FILES` (`Updated after WAL`, blue). Bottom recovery flow: `POWER CUT BEFORE COMMIT` (red alert, x badge) -> `RESTART READS WAL` (amber) -> `CLEAN ROLLBACK` (green check badge).

## Scene 10: Four SQL isolation levels
*Source: Isolation levels and their cost*

**Headline:** Four isolation levels, ==fastest== to strictest

**Say:** SQL defines four standard isolation levels, fastest to strictest: Read Uncommitted, Read Committed, which is PostgreSQL's default, Repeatable Read, and Serializable.

**Show:** Four cards left to right: `READ UNCOMMITTED` (slate), `READ COMMITTED` (teal, `PostgreSQL default`, check badge), `REPEATABLE READ` (blue), `SERIALIZABLE` (amber). Spanning arrow underneath labeled `FASTEST → STRICTEST`.

## Scene 11: The isolation trade-off
*Source: Isolation levels and their cost*

**Headline:** Stronger isolation costs ==locks== and retries

**Say:** Stronger isolation stops subtle race conditions like double-booking the last item. The trade-off is more waiting on locks and occasional retries when two transactions collide.

**Show:** Left green card `STRONGER ISOLATION` (`Stops double-booking last item`, check badge) linked to right amber card `HIGHER CONTENTION` (`More lock waits · Retries on collision`, warn badge). Bottom chip `CORRECTNESS VS LOCK CONTENTION`.

## Scene 12: Common mistakes
*Source: Common mistakes*

**Headline:** Relational ==mistakes== to avoid

**Say:** Avoid these common mistakes. Never skip transactions for multi-step writes, or crashes leave half-applied data. Do not enable Serializable everywhere without measuring, since locks cause aborts. And never confuse ACID consistency with synced distributed replicas.

**Show:** Three stacked mistake-to-consequence rows (red outline with x badge -> consequence card):
- `SKIPPING TRANSACTIONS` -> `Half-applied data on crash`
- `SERIALIZABLE EVERYWHERE` -> `Lock contention & transaction aborts`
- `CONFUSING ACID WITH CAP` -> `Integrity rules, not synced replicas`

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Relational databases ==anchor== transactional data

**Say:** You now know why relational databases anchor transactional data. Next, lesson 5.2 explores the four specialized database models built for different shapes and scales of data.

**Show:** Recap checklist ticks in:
- `SCHEMA-ENFORCED TABLES & FOREIGN KEYS`
- `ACID TRANSACTIONS & WRITE-AHEAD LOG`
- `ISOLATION TRADE-OFFS: LOCKS & RETRIES`

Then end card: `Next · 5.2 NoSQL data models` and `learn-with-will.github.io/system-design`.
