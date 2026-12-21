---
slug: queues-and-event-logs
title: "Message queues and event logs"
topic: messaging
kind: concept
summary: "Compare ephemeral message queues (RabbitMQ, SQS) with persistent, replayable event logs (Apache Kafka, Pulsar)."
goal: "Contrast message queues and partitioned event logs, and choose the right broker model for background jobs versus replayable event streams."
requires: [pacelc-theorem]
youtube: zWLc843wCWM
youtubeLength: "3:05"
aliases: [message-queues-vs-event-logs]
tags: [messaging, kafka, rabbitmq, sqs, event-logs]
related: [publish-subscribe, partitioned-logs, delivery-semantics]
---
## Why you need it

> **Key idea:** Asynchronous messaging **decouples slow work from user checkout** — and choosing
> between a **queue** and an **event log** decides whether messages disappear on read or can be
> replayed later.

When a reader finishes buying a book on BookShelf, five follow-up tasks must happen: email a
receipt, notify the warehouse, update bestseller stats, run fraud checks, and feed search rankings.
If Checkout waits synchronously for all five, a slow email server freezes checkout for everyone.

Moving those tasks behind a broker breaks that coupling. First, choose the right kind of broker: a
**message queue** or a **partitioned event log**.

## Message queues (RabbitMQ, AWS SQS)

> **Message queue:** an asynchronous broker where producers enqueue tasks, competing worker
> processes pull and acknowledge (`ACK`) each task, and the broker **deletes the message** once
> acknowledged.

- **Strengths:** Per-message acknowledgment, flexible routing rules, easy per-task retries, and
  **dead-letter queues (DLQs)** that park poison messages after repeated failures so they do not
  block healthy jobs.
- **Limitation:** Reads are **destructive**. Once the email worker ACKs a message and removes it,
  a new analytics service deployed next week cannot go back and replay yesterday's orders.

## Partitioned event logs (Apache Kafka, Apache Pulsar)

> **Event log:** a durable, append-only stream of immutable events stored on disk, where every
> event gets a sequential integer **offset** and stays retained (for example, 7 or 30 days)
> regardless of who has read it.

Each consumer tracks its own integer offset pointer independently:

```flow
prod: Order Service | appends OrderPlaced @primary
log: Kafka Partition Log | offsets [0][1][2][3][4][5][6] @blue
c1: Warehouse Consumer | offset 6 (live) @green
c2: Analytics Replay | offset 2 (catching up) @amber
prod -> log
log -> c1
log -> c2
```

Because Kafka writes sequentially to disk and uses the OS kernel's `sendfile` (**zero-copy**) to
stream bytes straight from page cache to the network socket, it sustains millions of events per
second. And if a bug corrupts BookShelf's analytics table, you fix the bug, reset the consumer
offset, and replay the last 7 days cleanly:

```bash
kafka-consumer-groups.sh --bootstrap-server kafka-1:9092 \
  --group bookshelf-analytics --topic orders.placed \
  --reset-offsets --to-earliest --execute
```

## Comparing queues and event logs

| Dimension | Message queue (RabbitMQ / SQS) | Event log (Kafka / Pulsar) |
|---|---|---|
| Message lifetime | Deleted right after worker `ACK` | Retained on disk for a configured window (days/forever) |
| Replay history? | No (destructive read) | Yes — reset consumer offset and re-read |
| Who tracks progress? | Broker tracks every in-flight message | Each consumer group tracks its own integer offset |
| Per-message retry / DLQ | Built in; one bad task does not block others | Retrying one message in place blocks its partition |
| Ordering | Loose when many workers pull concurrently | Strictly ordered inside each partition |
| Best fit | Background jobs (PDF receipts, image thumbnails) | Event streams, CDC, analytics, multiple independent readers |

> **You might think:** Kafka replaces every message queue because its throughput is higher.
>
> **Actually:** Kafka is a **poor fit** for arbitrary background job queues that need per-task
> delays, priority lanes, or individual retries without blocking the next task in the partition.
> Use SQS/RabbitMQ for job queues, and Kafka for ordered, multi-consumer event streams.

## Common mistakes

- **Treating a message queue as an audit history.** Acknowledged messages vanish; use an event log
  or database table when you need replayability.
- **Blocking a Kafka partition on one failing event.** Send permanently failing records to a
  separate dead-letter topic after bounded retries so healthy orders keep moving.
- **Forgetting retention disk sizing on event logs.** Retaining 7 days of high-volume events across
  3 broker replicas requires real disk planning (Chapter 2).

## Recap

- **Message queues** delete messages once acknowledged and excel at independent background jobs
  with per-task retries and dead-letter queues.
- **Event logs** retain immutable, offset-indexed streams on disk so multiple consumers read and
  replay history at their own pace.
- Match the broker to the workload: queues for task distribution, event logs for streaming,
  replay, and event-driven integration.

**Now you know the two core broker models.** Next, lesson 11.2 uses Publish-Subscribe fan-out so
one BookShelf order event feeds many independent services with zero tight coupling.
