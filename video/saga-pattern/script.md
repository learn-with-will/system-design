---
lesson: saga-pattern
number: "14.2"
title: "The saga pattern"
next: { number: "14.3", title: "The transactional outbox" }
url: https://learn-with-will.github.io/system-design/lesson/saga-pattern
---

# Script: The saga pattern

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Replace cross-service locks with ==local sagas==

**Say:** BookShelf's checkout spans Orders in PostgreSQL, Inventory, and an external Payments processor that lacks prepare transaction. Holding locks across H-T-T-P calls crushes throughput, so you use local transactions paired with compensating actions.

**Show:** Left red `DISTRIBUTED LOCK ACROSS HTTP` (`Orders + Inventory + External Card API · Crushes throughput`, x badge) vs right teal `SAGA PATTERN` (`Local transactions + compensating actions`, check).

## Scene 2: Term & three step types
*Source: Local transactions and compensating actions (intro & bullets 1–3)*

**Headline:** Every saga step falls into ==three types==

**Say:** Introduced by Garcia-Molina and Salem in 1987, a saga classifies each step. Compensatable transactions have an undo like create order and cancel order. The pivot step is charge card, followed by retryable steps.

**Show:** Three cards: blue `1. COMPENSATABLE` (`CreateOrder <-> CancelOrder · ReserveStock <-> ReleaseStock`), amber `2. PIVOT` (`ChargeCard · Go or no-go`), green `3. RETRYABLE` (`ConfirmOrder · ScheduleShipment`).

## Scene 3: Sequence forward — Steps 1–3
*Source: Local transactions and compensating actions (sequence steps 1–3)*

**Headline:** Forward steps commit locally ==without locks==

**Say:** Watch the forward flow. The orchestrator creates order 8842 as pending in Orders, reserves stock with a short T-T-L in Inventory as reservation 410, and calls charge card for 29.99 dollars, which declines.

**Show:** `ORCHESTRATOR` -> `1. ORDERS: CreateOrder (PENDING)` (`order_8842`, green check) -> `2. INVENTORY: ReserveStock (qty=1)` (`reservation_410 + TTL`, green check) -> `3. PAYMENTS: ChargeCard ($29.99)` (`DECLINED!`, red alert, x badge).

## Scene 4: Sequence compensate — Steps 4–5
*Source: Local transactions and compensating actions (sequence steps 4–5)*

**Headline:** Pivot failure triggers ==backwards compensation==

**Say:** When the pivot step fails, the saga compensates backwards. It calls release stock for reservation 410 to restore the book, then cancel order for order 8842, finishing in a clean, consistent state.

**Show:** `PAYMENTS: DECLINED` (red) —`Backwards compensation`→ `4. ReleaseStock (reservation_410)` (`Stock restored`, teal check) —`Then`→ `5. CancelOrder (order_8842)` (`Status: CANCELLED · Clean state`, green check).

## Scene 5: Myth vs fact — Semantic undo
*Source: You might think / Actually*

**Headline:** Compensation is a ==semantic undo==, not rollback

**Say:** You might think compensating transactions roll back the database as if nothing happened. Actually, earlier commits are already visible to others. Compensation runs a new forward transaction like a refund, preserving full audit history.

**Show:** Struck-through myth `YOU MIGHT THINK: "Compensation rolls back as if write never happened"`. Left red `INVISIBLE ROLLBACK` (`Impossible after commit`, x badge) vs right green `SEMANTIC UNDO` (`New forward TX · CANCELLED / refund · Full audit history`, check).

## Scene 6: What you give up — Isolation
*Source: What you give up: isolation (intro)*

**Headline:** Sagas keep durability, but drop ==cross-service isolation==

**Say:** A saga preserves atomicity, consistency, and durability, but drops isolation across the workflow. Between create order and charge card, the pending order row already exists in PostgreSQL, so another request could read or edit it.

**Show:** `A · C · D` (green checks) vs `I: ISOLATION` (amber warn) above timeline `1. CreateOrder (row visible in DB)` —`Half-finished state exposed`→ `3. ChargeCard` (`Other request reads or edits`).

## Scene 7: Semantic locks & idempotency
*Source: What you give up: isolation (bullets)*

**Headline:** Guard half-finished orders with ==semantic locks==

**Say:** Engineers counter missing isolation using semantic locks. Mark orders pending, hold stock with a reserved status expiring in 10 minutes, and keep every step and compensation idempotent so retries never double-refund or double-release.

**Show:** Three cards: blue `EXPLICIT PENDING STATUS` (`Signals in-flight order`), amber `EXPIRING RESERVATION` (`status = RESERVED · 10 min TTL`), green `IDEMPOTENT HANDLERS` (`Retries never double-refund or double-release`, check).

## Scene 8: Choreography vs orchestration
*Source: Choreography vs orchestration (table)*

**Headline:** Compare choreography against ==orchestration==

**Say:** Sagas use two coordination styles. Choreography lets services react to events like order created, fitting simple 2 or 3 step flows. Orchestration uses a central state machine, fitting complex multi-step checkouts across 5 or more services.

**Show:** Left blue `CHOREOGRAPHY` (`Event-driven: OrderCreated · Best for 2-3 steps · Hard to trace 5+`) vs right teal `ORCHESTRATION` (`Central state machine · Explicit Catch branches · Best for checkout`).

## Scene 9: Durable workflow engine
*Source: Choreography vs orchestration (AWS Step Functions example)*

**Headline:** Durable orchestrators ==persist state== across crashes

**Say:** Engines like Temporal or A-W-S Step Functions persist orchestrator state so crashes never lose in-flight checkouts. In Step Functions, reserve stock runs charge card, and a payment declined catch block triggers release stock then cancel order.

**Show:** Compact Step Functions flow (`Temporal / AWS Step Functions`): `ReserveStock` -> `ChargeCard` (`Success` -> `ConfirmOrder`; `Catch PaymentDeclined` -> `ReleaseStock` -> `CancelOrder`).

## Scene 10: Mistakes 1 & 2 — Idempotency & ordering
*Source: Common mistakes (bullets 1 and 2)*

**Headline:** Key compensations by ID and ==guard ordering==

**Say:** Avoid two subtle bugs. First, if release stock retries blindly and adds 1 to stock count twice, it creates phantom inventory; key it by reservation I-D. Second, record tombstones when cancel reservation arrives before reserve stock.

**Show:** Left red card `MISTAKE 1: BLIND +1 RETRY` (`Phantom inventory · Key by reservation_id`, x badge) and right red card `MISTAKE 2: OUT-OF-ORDER CANCEL` (`Cancel arrives first -> Record tombstone`, x badge).

## Scene 11: Mistakes 3 & 4 — Thin orchestrator & dual writes
*Source: Common mistakes (bullets 3 and 4)*

**Headline:** Keep domain logic ==out of orchestrators==

**Say:** Also avoid stuffing business rules like tax rates into the orchestrator instead of each service. And remember the dual-write gap: updating orders in PostgreSQL and publishing order created to Kafka are still two separate systems.

**Show:** Left red card `MISTAKE 3: FAT ORCHESTRATOR` (`Don't calculate tax rates inside orchestrator`, x badge) and right amber card `MISTAKE 4: DUAL-WRITE GAP` (`PostgreSQL commit != Kafka publish`, warn badge).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next: eliminate dual writes with ==transactional outbox==

**Say:** You now know how sagas replace distributed locks with local transactions, semantic locks, and idempotent compensations, choosing between choreography and orchestration. Next, lesson 14.3 solves reliable event publishing with the transactional outbox.

**Show:** Recap checklist ticks in:
- `LOCAL TRANSACTIONS + COMPENSATIONS BEFORE THE PIVOT`
- `GUARD MISSING ISOLATION WITH PENDING STATES & EXPIRING RESERVATIONS`
- `CHOREOGRAPHY FOR 2–3 STEPS · ORCHESTRATION FOR COMPLEX FLOWS`

Then end card: `Next · 14.3 The transactional outbox` and `learn-with-will.github.io/system-design`.
