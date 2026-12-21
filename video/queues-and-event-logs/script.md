---
lesson: queues-and-event-logs
number: "11.1"
title: "Message queues and event logs"
next: { number: "11.2", title: "Publish-subscribe messaging" }
url: https://learn-with-will.github.io/system-design/lesson/queues-and-event-logs
---

# Script: Message queues and event logs

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it (BookShelf checkout bottleneck)*

**Headline:** Five checkout tasks ==block== the user

**Say:** When a reader buys a book on BookShelf, five follow-up tasks run: email receipt, warehouse, bestseller stats, fraud checks, and search rankings. Waiting synchronously means one slow email server freezes checkout for everyone.

**Show:** `CHECKOUT` linked synchronously to 5 downstream cards: `EMAIL RECEIPT` (red alert, stalling), `WAREHOUSE`, `BESTSELLERS`, `FRAUD CHECK`, `SEARCH RANKINGS`. Red chip `SLOW EMAIL FREEZES CHECKOUT`.

## Scene 2: Broker decoupling
*Source: Why you need it (broker choice)*

**Headline:** Break coupling with an ==async broker==

**Say:** Moving those tasks behind a broker breaks that coupling immediately. First, choose the right kind of broker: a message queue or a partitioned event log.

**Show:** `CHECKOUT` -> `ASYNC BROKER` splitting into two cards: `MESSAGE QUEUE (RABBITMQ / SQS)` and `EVENT LOG (KAFKA / PULSAR)`.

## Scene 3: Message queues
*Source: Message queues (RabbitMQ, AWS SQS)*

**Headline:** Message queues ==delete== acknowledged tasks

**Say:** In RabbitMQ or A-W-S S-Q-S, producers enqueue tasks and competing workers pull and acknowledge each one. Once a worker acks, the broker deletes the message.

**Show:** `PRODUCER` -> `MESSAGE QUEUE` -> `WORKER 1` & `WORKER 2` (competing pull). `WORKER 1` sends `ACK`, and the processed message fades out with chip `DELETED ON ACK`.

## Scene 4: Queue strengths and DLQs
*Source: Message queues (Strengths)*

**Headline:** Built-in retries and ==dead-letter== queues

**Say:** Message queues offer per-message acknowledgments, flexible routing, and per-task retries. Dead-letter queues park failing poison messages so they never block healthy jobs.

**Show:** Healthy lane `QUEUE` -> `WORKER` (green check). Failed poison message routes down to amber `DEAD-LETTER QUEUE (DLQ)` with chip `HEALTHY JOBS KEEP MOVING`.

## Scene 5: Destructive reads
*Source: Message queues (Limitation)*

**Headline:** Queue reads are ==destructive== forever

**Say:** The trade-off is that reads are destructive. Once the email worker acknowledges a message and removes it, a new analytics service deployed next week cannot go back and replay yesterday's orders.

**Show:** `EMAIL WORKER` ACKs and deletes message (empty queue slot). Below, `NEW ANALYTICS SERVICE` appears with dashed line and red x-badge: `CANNOT REPLAY HISTORY`.

## Scene 6: Partitioned event logs
*Source: Partitioned event logs (Apache Kafka, Apache Pulsar)*

**Headline:** Event logs ==retain== immutable offsets

**Say:** Apache Kafka or Apache Pulsar stores a durable, append-only stream of immutable events on disk. Every event gets an integer offset and stays retained for seven or thirty days regardless of readers.

**Show:** `APPEND-ONLY LOG ON DISK` showing sequential offset slots `[0]` `[1]` `[2]` `[3]` `[4]` `[5]` `[6]`. Green chip `RETAINED 7 OR 30 DAYS`.

## Scene 7: Independent offsets
*Source: Partitioned event logs (flow diagram)*

**Headline:** Each consumer tracks ==its own== offset

**Say:** Order Service appends an order placed event to the Kafka partition log. Each consumer tracks its own integer offset independently: Warehouse sits live at offset six while Analytics Replay catches up from offset two.

**Show:** `ORDER SERVICE` -> `KAFKA PARTITION LOG [0..6]`. Two independent consumers: `WAREHOUSE CONSUMER` pointing to `[6]` (`Offset 6 · live`) and `ANALYTICS REPLAY` pointing to `[2]` (`Offset 2 · catching up`).

## Scene 8: Zero-copy and replay
*Source: Partitioned event logs (throughput and replay)*

**Headline:** Zero-copy streams ==replay== seven days

**Say:** Sequential disk writes and kernel zero-copy stream bytes from page cache to the socket at millions of events per second. Fix an analytics bug, reset the offset, and replay seven days cleanly.

**Show:** `PAGE CACHE` -> `KERNEL ZERO-COPY` -> `NETWORK SOCKET` (`Millions of events/sec`). Below, `RESET OFFSET -> REPLAY 7 DAYS` restoring `ANALYTICS TABLE`.

## Scene 9: Comparing lifetime and tracking
*Source: Comparing queues and event logs (rows 1-3)*

**Headline:** Queues forget; logs ==remember== history

**Say:** Compare their data model directly. Queues delete after acknowledgment, allow no replay, and track in-flight work on the broker. Event logs retain messages for days or forever, replay by resetting offsets, and let each consumer group track its own offset.

**Show:** Two-column comparison: `MESSAGE QUEUE` (`Deleted after ACK`, `No replay`, `Broker tracks in-flight`) vs `EVENT LOG` (`Retained days / forever`, `Reset offset & replay`, `Consumer tracks offset`).

## Scene 10: Comparing retries, ordering, and fit
*Source: Comparing queues and event logs (rows 4-6)*

**Headline:** Pick queues for jobs, ==logs== for streams

**Say:** Queues give per-message retries, dead-letter queues, and loose ordering for background jobs like P-D-F receipts and thumbnails. Event logs enforce strict partition order for streams, C-D-C, analytics, and multiple readers.

**Show:** Left green card `MESSAGE QUEUE` (`Per-task retry & DLQ`, `Loose ordering`, `Best for: PDF receipts, thumbnails`) vs right blue card `EVENT LOG` (`Strict order per partition`, `Retry blocks partition`, `Best for: streams, CDC, analytics`).

## Scene 11: Myth vs fact
*Source: You might think / Actually*

**Headline:** Kafka does not ==replace== every queue

**Say:** You might think Kafka replaces every message queue because its throughput is higher. Actually, Kafka is a poor fit for background job queues needing per-task delays, priority lanes, or individual retries without blocking the partition.

**Show:** Struck-through myth `YOU MIGHT THINK: "Kafka replaces every queue"`. Below, `USE SQS / RABBITMQ` (`Per-task delays · Priority lanes · Individual retries`) vs `USE KAFKA` (`Ordered multi-consumer streams`).

## Scene 12: Common mistakes
*Source: Common mistakes (all three bullets)*

**Headline:** Three ==broker== mistakes to avoid

**Say:** Avoid three mistakes: treating a queue as audit history, blocking a Kafka partition on one bad event instead of using a dead-letter topic, and forgetting disk sizing for seven-day retention across three replicas.

**Show:** Three warning/fix cards: `1. NO AUDIT HISTORY IN QUEUES`, `2. DEAD-LETTER TOPIC FOR BAD EVENTS`, `3. SIZE DISK: 7 DAYS × 3 REPLICAS`.

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Two core brokers: ==queues== and logs

**Say:** Now you know the two core broker models: queues for background jobs, event logs for replayable streams. Next, lesson eleven point two uses publish-subscribe fan-out so one BookShelf order event feeds many independent services with zero tight coupling.

**Show:** Recap checklist ticks in:
- `QUEUES: DELETE ON ACK · JOB RETRIES & DLQ`
- `EVENT LOGS: RETAINED OFFSETS · MULTI-READER REPLAY`
- `MATCH BROKER TO WORKLOAD`

Then end card: `Next · 11.2 Publish-subscribe messaging` and `learn-with-will.github.io/system-design`.
