---
slug: saga-pattern
title: "The saga pattern"
topic: coordination
kind: concept
summary: "Replace cross-service locks with local transactions and compensating actions, and compare choreography against orchestration."
goal: "Design a multi-service saga with idempotent compensating actions and choose between choreography and orchestration."
requires: [two-phase-commit]
youtube: j1mzUlr-YPk
youtubeLength: "3:23"
aliases: [the-saga-pattern, saga-orchestration-vs-choreography]
tags: [saga, distributed-transactions, orchestration, choreography, microservices]
related: [transactional-outbox, idempotency-keys, queues-and-event-logs]
---

## Why you need it

BookShelf's checkout flow touches three separate systems: the **Orders** service (PostgreSQL), the **Inventory** service (its own database), and **Payments** (which talks to an external card processor). External payment providers do not support `PREPARE TRANSACTION`, and holding database locks across HTTP calls would crush checkout throughput.

Instead of trying to wrap all three services in one giant distributed lock, you break checkout into a sequence of independent local transactions and define how to undo earlier steps when a later step fails. That is the **saga pattern**.

## Local transactions and compensating actions

> **Term:** **Saga** — a sequence of local transactions where each service updates its own database and triggers the next step; if a step fails, the saga runs **compensating transactions** to undo the preceding steps.

First described by Hector Garcia-Molina and Kenneth Salem (1987) for long-lived database transactions, a saga classifies every step into one of three categories:

1. **Compensatable transactions** happen before the point of no return and have a corresponding undo operation (e.g., `CreateOrder` ↔ `CancelOrder`, `ReserveStock` ↔ `ReleaseStock`).
2. **The pivot transaction** is the go/no-go step (e.g., `ChargeCard`). If it fails, the saga compensates backwards; if it succeeds, the saga moves forward to completion.
3. **Retryable transactions** happen after the pivot and are guaranteed to eventually succeed through retries (e.g., `ConfirmOrder`, `ScheduleShipment`).

```sequence
@steps
actor orch: Orchestrator @blue
actor orders: Orders Service @primary
actor inv: Inventory Service @primary
actor pay: Payments Service @amber
orch -> orders: 1. CreateOrder (PENDING)
= Step 1 creates the order locally in PENDING status.
orders --> orch: order_8842 created
= Local DB commit completes immediately; no cross-service locks are held.
orch -> inv: 2. ReserveStock (qty=1)
= Step 2 reserves stock in the Inventory database.
inv --> orch: reservation_410 confirmed
= Inventory commits locally with a short expiration TTL.
orch -> pay: 3. ChargeCard ($29.99)
= Pivot step attempts to charge the customer's card.
pay --> orch: DECLINED (insufficient funds)
= Pivot fails, triggering backwards compensation.
orch -> inv: 4. ReleaseStock (reservation_410)
= Compensating action restores the reserved book.
inv --> orch: stock released
= Inventory commits the restoration cleanly.
orch -> orders: 5. CancelOrder (order_8842)
= Compensating action marks the order CANCELLED.
orders --> orch: order cancelled
= Saga finishes in a clean, consistent state.
```

> **You might think:** A compensating transaction rolls back the database as if the original write never happened.
>
> **Actually:** Because each local transaction already committed, other users and services may have seen it. A compensating transaction is a **semantic undo** — a brand-new forward transaction (such as issuing a refund record or marking an order `CANCELLED`) that preserves full audit history.

## What you give up: isolation

A saga preserves **Atomicity** (eventually all steps complete or all earlier steps are compensated), **Consistency**, and **Durability**, but it drops **Isolation** across the overall workflow.

Between Step 1 (`CreateOrder`) and Step 3 (`ChargeCard`), the order row already exists in PostgreSQL. Without precautions, another request could read that half-finished order or a customer could try to edit it while payment is still in flight.

Engineers counter missing isolation with **semantic locks**:

- Store an explicit `PENDING` status on the order so readers and downstream jobs know it is not finalized yet.
- Hold stock via a short-lived reservation row (`status = 'RESERVED'`, `expires_at = NOW() + INTERVAL '10 minutes'`) instead of permanently deducting inventory before payment succeeds.
- Design every step and every compensating action to be **idempotent** so retries and duplicate messages never double-refund or double-release stock.

## Choreography vs orchestration

You can coordinate the hand-offs between saga steps in two ways:

| Dimension | Choreography (event-driven) | Orchestration (central workflow) |
|---|---|---|
| Coordination style | Each service publishes an event (`OrderCreated`); downstream services subscribe and react | A central orchestrator commands each service in order and tracks workflow state |
| Coupling | Low runtime coupling, but hidden logical coupling across event contracts | Orchestrator knows participants; participants stay unaware of the overall flow |
| Visibility & debugging | Hard to trace across 5+ services without distributed tracing | Single workflow state machine shows exactly where every order is stuck |
| Failure & compensation | Complex when multiple services must coordinate rollbacks | Straightforward: explicit `Catch` / compensation branches in one definition |
| Best fit | Simple 2–3 step flows (`OrderConfirmed` → send email & award points) | Multi-step business processes with branching, timeouts, and compensations (checkout) |

Durable workflow engines like **Temporal** or **AWS Step Functions** persist the orchestrator's state so a server crash never loses track of an in-flight checkout. Here is how BookShelf models a compensating branch in AWS Step Functions (Amazon States Language):

```json
{
  "StartAt": "ReserveStock",
  "States": {
    "ReserveStock": {
      "Type": "Task",
      "Resource": "arn:aws:lambda:us-east-1:123456789012:function:reserve-stock",
      "Next": "ChargeCard"
    },
    "ChargeCard": {
      "Type": "Task",
      "Resource": "arn:aws:lambda:us-east-1:123456789012:function:charge-card",
      "Catch": [{ "ErrorEquals": ["PaymentDeclined"], "Next": "ReleaseStock" }],
      "Next": "ConfirmOrder"
    },
    "ReleaseStock": {
      "Type": "Task",
      "Resource": "arn:aws:lambda:us-east-1:123456789012:function:release-stock",
      "Next": "CancelOrder"
    },
    "ConfirmOrder": { "Type": "Succeed" },
    "CancelOrder": { "Type": "Fail", "Error": "OrderCancelled" }
  }
}
```

## Common mistakes

- **Non-idempotent compensations:** If `ReleaseStock` runs twice because of a network retry, blindly executing `stock_count = stock_count + 1` creates phantom inventory. Key the compensation by `reservation_id` so it only transitions `RESERVED → RELEASED` once.
- **Forgetting out-of-order cancellation:** In asynchronous choreography, a `CancelReservation` event can arrive before `ReserveStock` finishes processing. Record the cancellation tombstone so a late reservation request sees it and aborts.
- **Stuffing business rules into the orchestrator:** The orchestrator should coordinate steps, timeouts, and compensations — not calculate tax rates or inspect internal tables. Keep domain rules inside each service.
- **Ignoring the dual-write gap inside each step:** Updating `orders` in PostgreSQL and publishing `OrderCreated` to Kafka are still two separate systems; if a pod crashes between them, the saga stalls.

## Recap

- A **saga** replaces distributed locks with a sequence of local transactions paired with **compensating actions** for steps before the pivot.
- Sagas sacrifice cross-service **isolation**, so use `PENDING` states, expiring reservations, and idempotent handlers to prevent anomalies.
- Use **choreography** for short, loosely coupled 2–3 step reactions; use **orchestration** for multi-step workflows with complex compensations and timeouts.
- Every saga step still needs reliable event publication after committing locally.

Next, you will solve that exact reliability gap with the **transactional outbox** pattern.
