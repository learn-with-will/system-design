---
lesson: publish-subscribe
number: "11.2"
title: "Publish-subscribe messaging"
next: { number: "11.3", title: "Partitioned logs and consumer groups" }
url: https://learn-with-will.github.io/system-design/lesson/publish-subscribe
---

# Script: Publish-subscribe messaging

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it (synchronous HTTP coupling)*

**Headline:** Direct HTTP calls ==couple== every team

**Say:** Suppose BookShelf Checkout calls Inventory, Email, Fraud, and Analytics directly over H-T-T-P on every purchase. If Email hangs, Checkout stalls. Worse, adding a Loyalty Points service means editing Checkout code, and latency sums every downstream call.

**Show:** `CHECKOUT` linked over HTTP to `INVENTORY`, `EMAIL` (red alert, stalling), `FRAUD`, `ANALYTICS`, and dashed `NEW LOYALTY POINTS`. Red chip `LATENCY = SUM OF ALL CALLS`.

## Scene 2: Pub/Sub fan-out
*Source: How Publish-Subscribe works (definition & flow diagram)*

**Headline:** Brokers ==fan out== events to subscribers

**Say:** Publish-subscribe breaks that chain. Order Service publishes an order placed event once to a named topic, and the broker fans out copies to every independent subscriber: Warehouse, Email, Fraud, and Analytics.

**Show:** `ORDER SERVICE` -> `TOPIC: orders.placed` -> 4 green subscriber cards: `WAREHOUSE SERVICE`, `EMAIL SERVICE`, `FRAUD SERVICE`, `ANALYTICS`.

## Scene 3: Zero publisher coupling
*Source: How Publish-Subscribe works (bullet 1)*

**Headline:** Add subscribers with ==zero== publisher edits

**Say:** Pub-sub gives zero publisher coupling. When BookShelf launches a Loyalty Points service six months later, that new service simply subscribes to the orders placed topic. Zero lines change in Order Service.

**Show:** `ORDER SERVICE` (`0 lines changed`, check badge) -> `orders.placed` -> existing subscribers plus new glowing `LOYALTY POINTS SERVICE` (`6 months later`).

## Scene 4: Failure isolation and backpressure
*Source: How Publish-Subscribe works (bullet 2)*

**Headline:** Buffer spikes when a subscriber ==stalls==

**Say:** Pub-sub also isolates failures. If the Email service goes down for twenty minutes, Checkout keeps completing orders at full speed. Undelivered events wait safely in the broker until Email recovers and drains its backlog.

**Show:** `CHECKOUT` -> `BROKER BACKPRESSURE BUFFER` (steady flow, amber) -> `EMAIL SERVICE` (down 20 min, then recovers with green check).

## Scene 5: Topic and content routing
*Source: How Publish-Subscribe works (bullet 3)*

**Headline:** Route by topic wildcards or ==content==

**Say:** Brokers support two flexible routing modes. Topic-based routing matches wildcards such as E-U orders, while content-based filtering lets subscribers listen only for events where total cents is above ten thousand.

**Show:** Left card `TOPIC-BASED ROUTING` (`orders.eu.*`) and right card `CONTENT-BASED FILTERING` (`total_cents > 10000`).

## Scene 6: Past-tense domain events
*Source: Designing clean domain events (naming)*

**Headline:** Name domain events as ==past-tense== facts

**Say:** Name domain events in the past tense, such as order placed, payment captured, or book price changed. An event records an immutable fact that already happened, not a command telling another team what to do.

**Show:** Three green past-tense fact cards (`OrderPlaced`, `PaymentCaptured`, `BookPriceChanged`) with check badges; chip `IMMUTABLE FACTS, NOT COMMANDS`.

## Scene 7: Event payload anatomy
*Source: Designing clean domain events (JSON payload)*

**Headline:** Carry a clean, ==versioned== event payload

**Say:** A clean payload pairs metadata with order details: a unique event ID, the event type order placed, schema version one, a timestamp, and the payload holding order ID, user ID, total cents, and book forty-two quantity two.

**Show:** Structured JSON card showing `event_id: "evt_4812a"`, `event_type: "OrderPlaced"`, `schema_version: 1`, `occurred_at: "2026-11-28T10:15:00Z"`, `order_id: "ord_9941"`, `total_cents: 3800`, `book_id: 42, qty: 2`.

## Scene 8: Deduplication IDs and Schema Registry
*Source: Designing clean domain events (Schema Registry)*

**Headline:** Guard schemas with a ==Schema Registry==

**Say:** That unique event ID lets consumers deduplicate retries later. A Schema Registry using Avro, Protobuf, or JSON Schema enforces versioned contracts so publishers never silently break downstream subscribers by renaming a field.

**Show:** Left `event_id` card (`Consumer deduplication · 11.4`) and right `SCHEMA REGISTRY` (`Avro · Protobuf · JSON Schema`, check badge).

## Scene 9: Myth vs fact
*Source: You might think / Actually*

**Headline:** Keep ==synchronous== calls for live replies

**Say:** You might think every service call should become asynchronous pub-sub. Actually, keep synchronous request-response when the user waits for an immediate answer, like checking a login password or verifying a declined payment card. Use pub-sub for side effects.

**Show:** Struck-through myth `YOU MIGHT THINK: "Make every call async Pub/Sub"`. Below, `SYNCHRONOUS HTTP / RPC` (`Login password · Card declined`) vs `ASYNC PUB/SUB` (`Receipts · Stats · Loyalty`).

## Scene 10: Schema and command mistakes
*Source: Common mistakes (bullets 1 and 2)*

**Headline:** Never break schemas or emit ==commands==

**Say:** Avoid two common modeling mistakes. Never rename or remove fields like total cents without backward-compatible, additive versions, or hidden consumers crash. And never publish commands like send email into a shared topic instead of immutable facts.

**Show:** Two red/amber mistake cards: `1. BREAKING SCHEMA CHANGE` (`Renaming total_cents crashes consumers`) and `2. COMMANDS IN SHARED TOPICS` (`SendEmail couples; use OrderPlaced`).

## Scene 11: Cyclic event loops
*Source: Common mistakes (bullet 3)*

**Headline:** Watch out for ==cyclic== event loops

**Say:** Also guard against cyclic event loops. Service A emits an event that triggers Service B, which emits another event that re-triggers Service A, trapping both services in an infinite storm.

**Show:** `SERVICE A` -> `SERVICE B` -> `SERVICE A` in a red glowing loop with warning badge and chip `INFINITE EVENT STORM`.

## Scene 12: Pub/Sub design checklist
*Source: Recap*

**Headline:** Four ==publish-subscribe== rules to keep

**Say:** Keep four design rules in mind. Fan out immutable past-tense facts over named topics. Let brokers buffer slow subscribers. Version every schema with a unique event ID. And save synchronous calls for immediate user replies.

**Show:** Four green rule cards: `1. NAMED TOPICS & FAN-OUT`, `2. BUFFER SLOW SUBSCRIBERS`, `3. PAST-TENSE + VERSIONED SCHEMAS`, `4. SYNC FOR IMMEDIATE REPLIES`.

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Next: scale one topic with ==partitions==

**Say:** Now that events fan out to topics, how does one topic scale to hundreds of thousands of events per second? Next, lesson eleven point three explains Kafka's partitioned logs and consumer groups.

**Show:** Recap checklist ticks in:
- `ZERO PUBLISHER COUPLING · FAILURE ISOLATION`
- `PAST-TENSE EVENTS · VERSIONED SCHEMAS`
- `SYNC FOR LIVE REPLIES · PUB/SUB FOR SIDE EFFECTS`

Then end card: `Next · 11.3 Partitioned logs and consumer groups` and `learn-with-will.github.io/system-design`.
