---
lesson: two-phase-commit
number: "14.1"
title: "Two-phase commit"
next: { number: "14.2", title: "The saga pattern" }
url: https://learn-with-will.github.io/system-design/lesson/two-phase-commit
---

# Script: Two-phase commit

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Split databases break ==single-node== transactions

**Say:** On one PostgreSQL server, inserting an order and decrementing stock happen in one transaction. Once BookShelf splits orders and inventory onto separate servers, orders can commit before inventory crashes, confirming an unreserved book.

**Show:** Left blue `SINGLE POSTGRESQL` (`BEGIN ... COMMIT · Atomic`, check) vs right split `ORDERS DB` (commits, green check) and `INVENTORY DB` (crashes a millisecond later, red alert, x badge) -> `CONFIRMED UNRESERVED ORDER`.

## Scene 2: Term & two rounds
*Source: How two-phase commit works (intro)*

**Headline:** Two-Phase Commit splits committing into ==two rounds==

**Say:** Two-Phase Commit makes multiple databases commit or abort as one atomic unit. A central coordinator splits local commits into two rounds: a prepare and vote phase, followed by a commit or abort decision.

**Show:** Central `COORDINATOR` (blue, `Transaction manager`) branching to `ORDERS DB` and `INVENTORY DB` with two labeled steps: `PHASE 1: PREPARE & VOTE` -> `PHASE 2: COMMIT OR ABORT`.

## Scene 3: Sequence Phase 1 — Prepare & Vote
*Source: How two-phase commit works (sequence steps 1–2)*

**Headline:** Phase 1: participants ==lock, flush, and vote==

**Say:** In Phase 1, the coordinator sends prepare for transaction 8842 to both databases. Each acquires row locks, checks constraints, flushes its prepared state to its Write-Ahead Log, and votes yes.

**Show:** `COORDINATOR` —`1. PREPARE tx-8842`→ `ORDERS DB` & `INVENTORY DB` (`Acquire row locks · Check constraints · WAL flushed`) —`2. VOTE YES`→ `COORDINATOR`.

## Scene 4: Sequence Phase 2 — Commit & Ack
*Source: How two-phase commit works (sequence steps 3–4)*

**Headline:** Phase 2: coordinator ==logs and broadcasts== commit

**Say:** Once the coordinator writes commit to its Write-Ahead Log, the point of no return is crossed. It broadcasts commit to both databases, which apply the change, release locks, and reply with acknowledgments.

**Show:** `COORDINATOR` (`Write COMMIT tx-8842 to WAL · Point of no return`, amber) —`3. COMMIT tx-8842`→ `ORDERS DB` & `INVENTORY DB` (`Apply commit · Release locks`, green check) —`4. ACK`→ `COORDINATOR`.

## Scene 5: Two non-negotiable rules
*Source: How two-phase commit works (rules 1–2)*

**Headline:** Yes is ==binding==; any failure aborts all

**Say:** Two non-negotiable rules preserve atomicity. Voting yes is a binding promise that survives power loss on disk. And if any participant votes no or times out in Phase 1, everyone aborts.

**Show:** Left teal card `RULE 1: BINDING YES VOTE` (`Locks held · Prepared WAL survives power loss`, check) and right red card `RULE 2: UNANIMOUS OR ABORT` (`Any NO or timeout aborts all`, x badge).

## Scene 6: PostgreSQL PREPARE TRANSACTION
*Source: How two-phase commit works (SQL snippet)*

**Headline:** PostgreSQL exposes 2PC via ==PREPARE TRANSACTION==

**Say:** PostgreSQL exposes the participant side directly. Inside a transaction, it decrements stock count where stock exceeds zero, calls prepare transaction for order 8842, and later runs commit prepared or rollback prepared.

**Show:** Compact SQL card (`two-phase-commit.sql`): `BEGIN; UPDATE inventory SET stock_count = stock_count - 1 WHERE isbn = '978-0134190440' AND stock_count > 0;`, `PREPARE TRANSACTION 'order_8842';`, `COMMIT PREPARED` / `ROLLBACK PREPARED`.

## Scene 7: Why coordinator crashes block
*Source: Why coordinator crashes block the system*

**Headline:** Coordinator crashes leave participants ==blocked in-doubt==

**Say:** Here is why Two-Phase Commit is a blocking protocol. If both databases vote yes and the coordinator dies before Phase 2, both become in-doubt. Neither can safely abort or commit because their peer might diverge.

**Show:** `COORDINATOR CRASHES` (`After YES votes, before Phase 2`, red x) above `ORDERS DB (IN-DOUBT)` and `INVENTORY DB (IN-DOUBT)` (`Cannot abort: peer may commit · Cannot commit: peer may abort`, amber warn).

## Scene 8: Hot row lock stall
*Source: Why coordinator crashes block the system (shopper stall)*

**Headline:** Orphaned transactions ==stall shoppers== on hot rows

**Say:** While waiting for the coordinator to recover and replay its log, the inventory database keeps its row lock held. Every shopper buying that bestselling book stalls behind an orphaned prepared transaction.

**Show:** `INVENTORY DB` (`Row lock held: isbn 978-0134190440 · Waiting for coordinator`, amber) <- `BOOKSHELF SHOPPERS` (`Buying bestseller -> STALLED!`, red alert, x badge).

## Scene 9: Myth vs fact — Three-Phase Commit
*Source: You might think / Actually*

**Headline:** Three-Phase Commit still ==breaks under partitions==

**Say:** You might think Three-Phase Commit fixes blocking with a pre-commit phase. Actually, it only avoids blocking when network delays are strictly bounded. Under real asynchronous partitions, one side can commit while the other aborts.

**Show:** Struck-through myth `YOU MIGHT THINK: "3PC fixes blocking with pre-commit"`. Left amber `SYNCHRONOUS NETWORK ONLY` (`Needs bounded delays`) vs right red `ASYNC NETWORK PARTITION` (`One side commits, other aborts -> breaks atomicity!`, x badge).

## Scene 10: When 2PC fits and when it hurts
*Source: When 2PC fits and when it hurts*

**Headline:** Keep 2PC inside ==tightly coupled== storage clusters

**Say:** Two-Phase Commit works inside a fast local cluster when the coordinator itself uses consensus, like Google Spanner layering it over Paxos groups. Across independent microservices or external payment gateways, it hurts availability and throughput.

**Show:** Left green `FITS: STORAGE CLUSTERS` (`Fast local net + Paxos coordinator e.g. Spanner`, check) vs right red `HURTS: MICROSERVICES & APIS` (`Slow locks · External gateways lack XA`, x badge).

## Scene 11: Common mistakes
*Source: Common mistakes*

**Headline:** Never run 2PC across ==microservice HTTP calls==

**Say:** Avoid four mistakes. Never run 2-P-C across microservice H-T-T-P boundaries, skip coordinator log persistence requiring manual D-B-A recovery, lock hot stock rows across round trips, or confuse 2-P-C with consensus like Raft.

**Show:** 2×2 grid of red mistake cards: `HTTP MICROSERVICE 2PC` (`Couples uptime`), `NO COORDINATOR WAL` (`Needs manual DBA fix`), `LOCKING HOT ROWS` (`Contention on stock_count`), `CONFUSING 2PC & RAFT` (`2PC stalls if coordinator dies`).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next: coordinate services ==without locks== using sagas

**Say:** You now know how Two-Phase Commit coordinates atomic commits, why coordinator crashes block locks, and when to avoid it. Next, lesson 14.2 covers the saga pattern for multi-service workflows without cross-service locks.

**Show:** Recap checklist ticks in:
- `PREPARE (FLUSH WAL + VOTE) THEN COMMIT OR ABORT`
- `COORDINATOR CRASHES LEAVE IN-DOUBT LOCKS BLOCKED`
- `USE IN TIGHT CLUSTERS; PREFER SAGAS ACROSS SERVICES`

Then end card: `Next · 14.2 The saga pattern` and `learn-with-will.github.io/system-design`.
