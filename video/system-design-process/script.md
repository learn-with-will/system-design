---
lesson: system-design-process
number: "18.3"
title: "The system design process"
next: { number: "18.4", title: "Workshop: URL shortener" }
url: https://learn-with-will.github.io/system-design/lesson/system-design-process
---

# Script: The system design process

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Stop drawing Kafka before ==sizing the problem==

**Say:** In a BookShelf R-F-C or 45-minute interview, engineers often draw Kafka and Kubernetes before knowing if traffic is 50 or 500,000 requests per second. A four-step process anchors every choice to real requirements.

**Show:** `BLANK CANVAS` (`RFC or 45-min interview`, amber) -> `50 OR 500,000 REQ/S?` (red warn) -> `4-STEP PROCESS` (`Requirements · Math · Trade-offs`, green check).

## Scene 2: The four-step framework
*Source: The four-step system design framework (flow)*

**Headline:** Follow ==four timed steps== from scope to validation

**Say:** Spend 5 to 10 minutes on Scope and Math, 10 to 15 on High-Level Design, 15 to 20 on Deep Dive, and 5 to 10 on Validate and Trade-offs. Each step feeds constraints, bottlenecks, and critiques straight into the next.

**Show:** Four horizontal cards: `1. SCOPE & MATH` (`5–10 min`, blue) -> `2. HIGH-LEVEL DESIGN` (`10–15 min`, teal) -> `3. DEEP DIVE` (`15–20 min`, green) -> `4. VALIDATE` (`5–10 min`, amber).

## Scene 3: Steps 1 & 2
*Source: The four-step system design framework (bullets 1–2)*

**Headline:** Turn ==requirements and math== into justified paths

**Say:** Step 1 captures 3 to 5 functional requirements, P-99 latency, S-L-O, consistency, and Q-P-S, storage, and bandwidth math. Step 2 defines A-P-Is, data models, and justified read and write paths.

**Show:** Left blue card `STEP 1: SCOPE & MATH` (`3–5 reqs · p99 · SLO · QPS · storage`) -> arrow `constraints` -> right teal card `STEP 2: HIGH-LEVEL DESIGN` (`API · Data model · Write & Read paths`).

## Scene 4: Steps 3 & 4
*Source: The four-step system design framework (bullets 3–4)*

**Headline:** Deep-dive the ==hardest bottlenecks==, then attack them

**Say:** Do not stay shallow across 15 boxes. Deep-dive the 2 to 3 hardest bottlenecks—hot partitions, idempotency, failover, or stampedes. Then stress-test single points of failure, cascades, observability, and ten times growth.

**Show:** Left green card `STEP 3: DEEP DIVE` (`2–3 hardest bottlenecks`) -> arrow `critique` -> right amber card `STEP 4: VALIDATE & ITERATE` (`SPoFs · Cascades · 10x growth`, check).

## Scene 5: Read vs write workloads
*Source: Separating read paths, write paths and CQRS (table)*

**Headline:** Match architecture to ==read and write ratios==

**Say:** Read-heavy workloads like 100 to 1 URL shorteners hit database C-P-U—fix with C-D-N, Redis, and read replicas. Write-heavy logs at 10 to 1 hit disk I-O—use Kafka, L-S-M stores, and batching. Balanced checkout paths need ACID, idempotency, and sagas.

**Show:** Three-row table card: `READ-HEAVY (100:1)` (`CDN · Redis · Replicas`, blue), `WRITE-HEAVY (10:1+)` (`Kafka · LSM · Batching`, amber), `BALANCED (~5:1)` (`ACID · Idempotency · Sagas`, green).

## Scene 6: CQRS separation
*Source: Separating read paths, write paths and CQRS*

**Headline:** Split ==command and query models== with CQRS

**Say:** When reads and writes need completely different shapes, apply C-Q-R-S. Normalized PostgreSQL handles strict order writes and emits events through a transactional outbox. Elasticsearch or OpenSearch updates asynchronously from those events purely for fast faceted full-text search.

**Show:** Left blue card `COMMAND (WRITE)` (`Normalized Postgres + Outbox`) -> arrow `async events` -> right green card `QUERY (READ)` (`Elasticsearch / OpenSearch · Full-text`).

## Scene 7: Fan-out on write vs read
*Source: Separating read paths, write paths and CQRS*

**Headline:** Combine push and pull with ==hybrid fan-out==

**Say:** For Followed Authors, push fan-out gives instant reads, but a 5 million follower celebrity triggers a write storm. Pull keeps writes cheap, but slows at 500 authors. Go hybrid: push under 10,000, pull celebrities.

**Show:** Left blue `PUSH (WRITE)` (`Instant reads · 5M write storm`, warn) + middle amber `PULL (READ)` (`Cheap writes · Slow at 500 authors`, warn) -> right green `HYBRID` (`Push < 10k · Pull celebrities`, check).

## Scene 8: Myth vs fact (CQRS default)
*Source: You might think / Actually*

**Headline:** Keep ==one indexed database== before adding CQRS

**Say:** You might think C-Q-R-S with separate write and read databases is a clean default for every microservice. Actually, it introduces eventual consistency and extra pipelines to rebuild. Keep one well-indexed database until read and write shapes genuinely fight.

**Show:** Struck-through myth `“CQRS with separate write and read DBs is a clean default”`. Left red `EARLY CQRS` (`Eventual consistency · Extra pipelines`, x) vs right green `ONE INDEXED DB` (`Simple until shapes diverge`, check).

## Scene 9: Try it step 1 — 5-point self-critique
*Source: Try it (Step 1)*

**Headline:** Attack every diagram with ==five hard questions==

**Say:** Stress-test every arrow: what saturates at five times holiday traffic? Which single zone breaks everything? What happens on crashes? If Recommendations stalls 5 seconds, do circuit breakers trip? How do you debug at 2 A-M?

**Show:** Five checklist cards in compact layout: `1. BOTTLENECKS (5x)`, `2. SPOFs (Multi-AZ + etcd)`, `3. DURABILITY (Outbox + PITR)`, `4. CASCADES (5s stall -> CB)`, `5. OBS & SEC (RED/USE · W3C · OIDC)`.

## Scene 10: Try it step 2 — Deliberate trade-offs
*Source: Try it (Step 2)*

**Headline:** Document what you ==chose not to build==

**Say:** Every strong R-F-C closes by naming what you chose not to build yet. For example, keeping Catalog and Reviews in one modular monolith until the team exceeds 25 engineers trades shared deploys for faster iteration and zero network hops.

**Show:** RFC Decision Card: `DEFERRED: SPLIT CATALOG & REVIEWS` (`Until > 25 engineers`) -> `ACCEPTED TRADE-OFF: Shared deploy cadence` vs `GAIN: Fast iteration · Zero network hops` (green check).

## Scene 11: Common mistakes
*Source: Common mistakes*

**Headline:** Respect your ==own capacity numbers== and trade-offs

**Say:** Never draw Redis, Kafka, and Cassandra in minute 2 before asking questions. Do not ignore your own math—50 gigabytes over 5 years never needs 20 Postgres shards. Focus deep dives on hard constraints, and never claim zero downsides.

**Show:** Grid of red mistake cards: `MINUTE-2 BUZZWORD BINGO`, `IGNORING YOUR MATH` (`50 GB ≠ 20 shards`), `TREATING ALL BOXES EQUALLY`, `CLAIMING ZERO DOWNSIDES`.

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next: capstone ==URL shortener workshop==

**Say:** Scope and size first, separate read and write paths, deep-dive real bottlenecks, and stress-test failures honestly. Now put the entire course to work in two standalone capstone workshops, starting with lesson 18.4: Workshop, U-R-L shortener.

**Show:** Recap checklist ticks in:
- `Scope & Math -> High-Level -> Deep Dive -> Validate`
- `Separate read/write paths; CQRS & hybrid fan-out when needed`
- `Attack bottlenecks, SPoFs, crashes, cascades & 10x growth`

Then end card: `Next · 18.4 Workshop: URL shortener` and `learn-with-will.github.io/system-design`.
