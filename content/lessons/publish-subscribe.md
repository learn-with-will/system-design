---
slug: publish-subscribe
title: "Publish-subscribe messaging"
topic: messaging
kind: concept
summary: "Broadcast domain events to named topics so multiple downstream services subscribe, scale, and evolve without coupling to the publisher."
goal: "Design decoupled publish-subscribe event flows, name immutable domain events clearly, and decide when synchronous calls still fit better."
requires: [queues-and-event-logs]
youtube: nUXFG-A0eCM
youtubeLength: "3:23"
aliases: [publish-subscribe-pattern]
tags: [pub-sub, event-driven, messaging, decoupling, architecture]
related: [queues-and-event-logs, partitioned-logs, transactional-outbox]
---
## Why you need it

> **Key idea:** **Publish-Subscribe (Pub/Sub)** lets BookShelf's Checkout announce *"an order was
> placed"* once, while any number of downstream teams subscribe independently without ever editing
> Checkout's code.

Suppose Checkout directly calls Inventory, Email, Fraud, and Analytics over HTTP during every
purchase:
- If the Email server hangs, Checkout stalls.
- Adding a new Loyalty Points service next quarter requires modifying and redeploying Checkout.
- Total checkout latency equals the sum of every downstream call.

## How Publish-Subscribe works

> **Publish-Subscribe (Pub/Sub):** a messaging pattern where **publishers** emit events to named
> **topics** without knowing who listens, and the broker **fans out** copies to every independent
> **subscriber**.

```flow
pub: Order Service | publishes OrderPlaced @primary
topic: Topic: orders.placed | broker fan-out @blue
s1: Warehouse Service | reserves shipment @green
s2: Email Service | sends receipt @green
s3: Fraud Service | scores risk @green
s4: Analytics | updates bestseller stats @green
pub -> topic
topic -> s1
topic -> s2
topic -> s3
topic -> s4
```

Pub/Sub buys you three major architectural properties:

1. **Zero publisher coupling:** When BookShelf launches a Loyalty Points service six months later,
   it simply subscribes to `orders.placed`. Zero lines change in Order Service.
2. **Failure isolation:** If the Email service goes down for 20 minutes, Checkout keeps completing
   orders at full speed. Undelivered events sit safely in the broker until Email recovers and drains
   its backlog (**backpressure buffering**).
3. **Flexible routing:** Brokers support both **topic-based** routing (wildcards like
   `orders.eu.*`) and **content-based** filtering (subscribing only to events where
   `total_cents > 10000`).

## Designing clean domain events

Name events in the **past tense** (`OrderPlaced`, `PaymentCaptured`, `BookPriceChanged`) because an
event records an immutable fact that already happened — not a command asking someone else what to
do.

```json
{
  "event_id": "evt_4812a",
  "event_type": "OrderPlaced",
  "schema_version": 1,
  "occurred_at": "2026-11-28T10:15:00Z",
  "payload": {
    "order_id": "ord_9941",
    "user_id": "usr_482",
    "total_cents": 3800,
    "items": [{ "book_id": 42, "qty": 2 }]
  }
}
```

Include a globally unique `event_id` (for consumer deduplication in lesson 11.4) and a versioned
schema managed in a Schema Registry (Avro, Protobuf, or JSON Schema) so publishers never silently
break downstream subscribers by renaming a field.

> **You might think:** Every call between services should become asynchronous Pub/Sub to maximize
> decoupling.
>
> **Actually:** Keep **synchronous** request-response when the user is actively waiting for an
> immediate answer (like checking a password at login or verifying whether a payment card was
> declined). Use Pub/Sub for side effects and downstream reactions that do not block the user's
> immediate reply.

## Common mistakes

- **Breaking event schemas without versioning.** Removing or renaming `total_cents` crashes
  downstream Analytics and Email consumers you may not even know exist. Use additive, backward-compatible
  schema changes.
- **Putting commands instead of facts in a shared topic.** Publishing `SendEmail` couples the
  Order service to Email's internals; publishing `OrderPlaced` lets every consumer decide its own
  reaction.
- **Creating cyclic event loops.** Service A emits an event that triggers Service B, which emits an
  event that re-triggers Service A in an infinite storm.

## Recap

- **Pub/Sub** decouples publishers from subscribers via named **topics** and broker fan-out.
- Adding new subscribers requires zero changes to the publishing service, and the broker buffers
  spikes when a subscriber slows down.
- Name domain events in the past tense, include a unique `event_id`, and protect schemas with
  backward-compatible versioning.
- Keep synchronous RPC/HTTP for immediate user-facing decisions; use Pub/Sub for asynchronous
  follow-up work.

**Now that events fan out to topics, how does one topic scale to hundreds of thousands of events per
second?** Next, lesson 11.3 explains Kafka's partitioned logs and consumer groups.
