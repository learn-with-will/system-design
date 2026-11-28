# System Design Course Outline (Noun-Based Guided Format)

Source commit: `ba4ad1d` (`system-design` `main`).
Target learner: Knows basic programming and how a web app talks to a database, but has never designed a scalable or distributed system.
Running example setting: **BookShelf** — an online bookstore and order platform that grows from a single web server and PostgreSQL database in Chapter 1 into a multi-region, fault-tolerant distributed system across all 18 chapters (plus two standalone capstone workshops in Chapter 18).

## Principles

- **Noun-based chapters and lesson titles:** Each chapter owns one cohesive domain (no junk drawers); each lesson covers a whole sub-topic ("Single-leader replication", "Consistent hashing", "Circuit breakers").
- **Old pitfall bites fold into `## Common mistakes`** inside their parent lesson so learners see failure modes right next to the right design.
- **No raw LaTeX:** `course-shell` does not render KaTeX. Express formulas cleanly with Unicode and inline code (`hash(key) mod N`, `62^7 ≈ 3.5 trillion`, `⌊N / 2⌋ + 1`).
- **No synthetic YAML:** Code blocks show real, verifiable SQL, HTTP, JSON, CLI commands, NGINX/Prometheus/OpenTelemetry configs, JS/Lua snippets, or worked calculations in `text` fences.
- **Rich guided shell affordances:** `> **Key idea:**`, `> **Term:**`, `> **You might think:** / **Actually:**`, `@steps` diagrams (`sequence` and `flow`), `tree` decision diagrams, and file-tabbed code blocks.
- **Zero broken links or lost progress:** All 103 old bite slugs stay reachable via canonical slugs or `aliases`, and all 24 `content/legacy.json` entries map to canonical new slugs.

**Total: 3 tracks, 18 chapters, 73 lessons** (covering 103 / 103 old bites + 4 `build` Workshops).

---

## Track 1: Foundations (`foundations` · `beginner`)

### 1. System design fundamentals (`foundations`)
_What system design is, requirements and trade-offs, latency and throughput, and availability targets._

| # | Title | Slug | Kind | Aliases / From |
|---|---|---|---|---|
| 1.1 | What system design is | `what-is-system-design` | `concept` | `reliability-scalability-maintainability` |
| 1.2 | Requirements and trade-offs | `requirements-and-trade-offs` | `concept` | `functional-vs-non-functional-requirements`, `the-nature-of-trade-offs` |
| 1.3 | Latency, throughput and percentiles | `latency-and-throughput` | `concept` | `latency-vs-throughput`, `tail-latency-and-percentiles` |
| 1.4 | Availability, SLIs and SLOs | `availability-and-slos` | `task` | `availability-and-the-nines`, `sli-slo-and-sla` |

### 2. Capacity estimation (`estimation`)
_Data units, order-of-magnitude latency numbers, and sizing traffic, bandwidth, storage, and memory._

| # | Title | Slug | Kind | Aliases / From |
|---|---|---|---|---|
| 2.1 | Data units and latency numbers | `units-and-latency-numbers` | `concept` | `powers-of-two-and-data-units`, `latency-numbers-every-engineer-should-know` |
| 2.2 | Traffic and bandwidth estimation | `traffic-and-bandwidth-estimation` | `task` | `estimating-qps-and-bandwidth` |
| 2.3 | Storage and memory estimation | `storage-and-memory-estimation` | `task` | `estimating-storage-and-memory` |

### 3. Networking and the web (`networking`)
_How requests travel across the internet: IP packets, TCP and UDP, DNS, TLS, and CDNs._

| # | Title | Slug | Kind | Aliases / From |
|---|---|---|---|---|
| 3.1 | IP packets, TCP and UDP | `ip-tcp-and-udp` | `concept` | `packets-and-the-ip-layer`, `tcp-vs-udp` |
| 3.2 | DNS resolution | `dns-resolution` | `concept` | *(keeps `dns-resolution`)* |
| 3.3 | TLS and HTTPS | `tls-and-https` | `concept` | *(keeps `tls-and-https`)* |
| 3.4 | Content delivery networks | `content-delivery-networks` | `concept` | *(keeps `content-delivery-networks`)* |

### 4. API design (`apis`)
_Designing reliable contracts between clients and services with REST, pagination, gRPC, and GraphQL._

| # | Title | Slug | Kind | Aliases / From |
|---|---|---|---|---|
| 4.1 | REST and HTTP semantics | `rest-and-http` | `task` | `rest-and-resource-modeling` |
| 4.2 | Pagination and versioning | `api-pagination-and-versioning` | `task` | *(keeps `api-pagination-and-versioning`)* |
| 4.3 | RPC and gRPC | `rpc-and-grpc` | `concept` | *(keeps `rpc-and-grpc`)* |
| 4.4 | GraphQL | `graphql` | `concept` | `graphql-principles` |

### 5. Databases and storage (`databases`)
_Relational databases and ACID, NoSQL families, ACID versus BASE, and picking storage by access patterns._

| # | Title | Slug | Kind | Aliases / From |
|---|---|---|---|---|
| 5.1 | Relational databases and ACID | `relational-databases` | `concept` | `relational-databases-and-acid` |
| 5.2 | NoSQL data models | `nosql-data-models` | `concept` | *(keeps `nosql-data-models`)* |
| 5.3 | ACID and BASE | `acid-vs-base` | `concept` | *(keeps `acid-vs-base`)* |
| 5.4 | Choosing a database | `choosing-a-database` | `task` | `choosing-storage-by-access-patterns` |

### 6. Caching (`caching`)
_Keep hot data close to users with cache tiers, read/write strategies, TTLs, and stampede protection._

| # | Title | Slug | Kind | Aliases / From |
|---|---|---|---|---|
| 6.1 | Caching fundamentals and tiers | `caching-fundamentals` | `concept` | `caching-fundamentals-and-tiers` |
| 6.2 | Cache reading and writing patterns | `cache-patterns` | `task` | `cache-read-patterns`, `cache-write-patterns` |
| 6.3 | Eviction, TTL and cache invalidation | `cache-eviction-and-invalidation` | `concept` | `cache-eviction-and-ttl`, `cache-invalidation-and-stampedes` |
| 6.4 | Workshop: scaling the bookstore catalog | `workshop-scaling-the-catalog` | `build` | *(new)* |

### 7. Scaling and load balancing (`scaling`)
_Add servers safely with stateless services, Layer 4 and Layer 7 load balancers, reverse proxies, and health checks._

| # | Title | Slug | Kind | Aliases / From |
|---|---|---|---|---|
| 7.1 | Vertical and horizontal scaling | `scaling-strategies` | `concept` | `vertical-vs-horizontal-scaling`, `the-scale-cube` |
| 7.2 | Stateless services and session storage | `stateless-services` | `task` | `stateless-service-architecture`, `externalizing-session-state` |
| 7.3 | Load balancers: Layer 4 and Layer 7 | `load-balancers` | `concept` | `load-balancing-fundamentals`, `layer-4-vs-layer-7-load-balancing` |
| 7.4 | Load balancing algorithms | `load-balancing-algorithms` | `concept` | *(keeps `load-balancing-algorithms`)* |
| 7.5 | Reverse proxies, TLS termination and health checks | `reverse-proxies-and-health-checks` | `task` | `reverse-proxies-and-ssl-termination`, `health-checks-and-failover` |

---

## Track 2: Distributed data and communication (`distributed-systems` · `intermediate`)

### 8. Database replication (`replication`)
_Copy data across machines for read scale and failover, and handle replication lag and write conflicts._

| # | Title | Slug | Kind | Aliases / From |
|---|---|---|---|---|
| 8.1 | Single-leader replication | `single-leader-replication` | `concept` | `replication-goals-and-topologies` |
| 8.2 | Synchronous and asynchronous replication | `sync-vs-async-replication` | `concept` | *(keeps `sync-vs-async-replication`)* |
| 8.3 | Replication lag and read anomalies | `replication-lag` | `concept` | `replication-lag-and-read-anomalies` |
| 8.4 | Multi-leader and leaderless replication | `multi-leader-and-leaderless` | `concept` | `multi-leader-and-leaderless-replication` |

### 9. Partitioning and sharding (`sharding`)
_Split large datasets across shards with range partitioning, hash partitioning, consistent hashing, and virtual nodes._

| # | Title | Slug | Kind | Aliases / From |
|---|---|---|---|---|
| 9.1 | Range and hash partitioning | `sharding-and-partitioning` | `concept` | `sharding-fundamentals`, `range-based-partitioning`, `hash-based-partitioning` |
| 9.2 | Consistent hashing | `consistent-hashing` | `task` | *(keeps `consistent-hashing`)* |
| 9.3 | Virtual nodes and rebalancing | `virtual-nodes-and-rebalancing` | `concept` | *(keeps `virtual-nodes-and-rebalancing`)* |

### 10. Consistency models and trade-offs (`consistency`)
_Linearizability, eventual and causal consistency, the true meaning of CAP, and PACELC trade-offs._

| # | Title | Slug | Kind | Aliases / From |
|---|---|---|---|---|
| 10.1 | Linearizability and strong consistency | `linearizability` | `concept` | `linearizability-strong-consistency` |
| 10.2 | Eventual, causal and client-centric consistency | `eventual-and-causal-consistency` | `concept` | `eventual-consistency`, `causal-consistency`, `read-after-write-and-monotonic-reads` |
| 10.3 | The CAP theorem | `cap-theorem` | `concept` | `the-cap-theorem-explained`, `cap-myths-and-nuance` |
| 10.4 | The PACELC theorem | `pacelc-theorem` | `concept` | `the-pacelc-theorem` |

### 11. Messaging and event streaming (`messaging`)
_Decouple services with message queues, pub/sub, partitioned event logs, consumer groups, and deduplication._

| # | Title | Slug | Kind | Aliases / From |
|---|---|---|---|---|
| 11.1 | Message queues and event logs | `queues-and-event-logs` | `concept` | `message-queues-vs-event-logs` |
| 11.2 | Publish-subscribe messaging | `publish-subscribe` | `concept` | `publish-subscribe-pattern` |
| 11.3 | Partitioned logs and consumer groups | `partitioned-logs` | `task` | `partitioned-logs-and-consumer-groups` |
| 11.4 | Delivery semantics and deduplication | `delivery-semantics` | `concept` | `delivery-semantics-and-deduplication` |

### 12. Rate limiting and API gateways (`traffic-control`)
_Protect services from bursts and abuse with rate limiting algorithms, distributed counters, and API gateways._

| # | Title | Slug | Kind | Aliases / From |
|---|---|---|---|---|
| 12.1 | Rate limiting fundamentals | `rate-limiting` | `concept` | `rate-limiting-fundamentals` |
| 12.2 | Rate limiting algorithms | `rate-limiting-algorithms` | `task` | `token-bucket-and-leaky-bucket`, `fixed-and-sliding-window-algorithms` |
| 12.3 | Distributed rate limiting | `distributed-rate-limiting` | `task` | *(keeps `distributed-rate-limiting`)* |
| 12.4 | API gateways | `api-gateways` | `concept` | `api-gateway-pattern` |

### 13. Reliable communication (`reliable-communication`)
_Handle flaky networks safely with timeouts, exponential backoff and jitter, and idempotency keys._

| # | Title | Slug | Kind | Aliases / From |
|---|---|---|---|---|
| 13.1 | Network uncertainty and timeouts | `timeouts-and-network-uncertainty` | `concept` | `the-two-generals-and-network-uncertainty`, `timeout-strategies` |
| 13.2 | Retries, exponential backoff and jitter | `retries-and-jitter` | `task` | `exponential-backoff-and-jitter` |
| 13.3 | Idempotency keys | `idempotency-keys` | `task` | *(keeps `idempotency-keys`)* |
| 13.4 | Workshop: reliable order checkout | `workshop-reliable-checkout` | `build` | *(new)* |

---

## Track 3: Resilience, consensus and architecture (`architecture-and-scale` · `advanced`)

### 14. Distributed transactions and consensus (`coordination`)
_Coordinate multi-service state and leader election with 2PC, sagas, the transactional outbox, Raft, and leases._

| # | Title | Slug | Kind | Aliases / From |
|---|---|---|---|---|
| 14.1 | Two-phase commit | `two-phase-commit` | `concept` | *(keeps `two-phase-commit`)* |
| 14.2 | The saga pattern | `saga-pattern` | `concept` | `the-saga-pattern`, `saga-orchestration-vs-choreography` |
| 14.3 | The transactional outbox | `transactional-outbox` | `task` | `transactional-outbox-pattern` |
| 14.4 | Consensus and the Raft algorithm | `consensus-and-raft` | `concept` | `distributed-consensus-fundamentals`, `the-raft-consensus-algorithm`, `paxos-and-raft-compared` |
| 14.5 | Distributed locks and leases | `distributed-locks-and-leases` | `concept` | *(keeps `distributed-locks-and-leases`)* |

### 15. Resilience and failure design (`resilience`)
_Contain partial failures with failure domains, circuit breakers, bulkheads, disaster recovery, and game days._

| # | Title | Slug | Kind | Aliases / From |
|---|---|---|---|---|
| 15.1 | Partial failure, failure domains and SPoFs | `failure-domains-and-spofs` | `concept` | `partial-failure-and-blast-radius`, `failure-domains-and-blast-radius`, `single-points-of-failure` |
| 15.2 | Circuit breakers | `circuit-breakers` | `task` | `circuit-breaker-pattern` |
| 15.3 | Bulkheads and load shedding | `bulkheads-and-load-shedding` | `concept` | `bulkhead-pattern`, `load-shedding-and-graceful-degradation` |
| 15.4 | Disaster recovery: RTO and RPO | `disaster-recovery` | `concept` | `disaster-recovery-rto-and-rpo` |
| 15.5 | Chaos engineering and game days | `chaos-engineering` | `concept` | `chaos-engineering-and-game-days` |

### 16. Observability (`observability`)
_Understand what production is doing with metrics, structured logs, RED and USE dashboards, and distributed traces._

| # | Title | Slug | Kind | Aliases / From |
|---|---|---|---|---|
| 16.1 | Monitoring, observability and the three pillars | `observability-fundamentals` | `concept` | `monitoring-vs-observability`, `the-three-pillars-metrics-logs-traces` |
| 16.2 | Service metrics: RED and USE | `service-metrics` | `task` | `service-level-metrics-red-and-use` |
| 16.3 | Distributed tracing | `distributed-tracing` | `task` | `distributed-tracing-and-correlation` |

### 17. Security essentials (`security`)
_Protect users and data with defense in depth, authentication and OAuth 2.0, encryption, and secret rotation._

| # | Title | Slug | Kind | Aliases / From |
|---|---|---|---|---|
| 17.1 | Defense in depth | `defense-in-depth` | `concept` | *(keeps `defense-in-depth`)* |
| 17.2 | Authentication, authorization and OAuth 2.0 | `auth-and-oauth` | `concept` | `authentication-vs-authorization`, `oauth-2-and-openid-connect` |
| 17.3 | Encryption in transit and at rest | `encryption` | `concept` | `encryption-in-transit-and-at-rest` |
| 17.4 | Secret management and key rotation | `secret-management` | `task` | `secret-management-and-key-rotation` |

### 18. System architecture and end-to-end design (`architecture`)
_Choose monoliths or microservices, draw service boundaries, and design complete systems end to end._

| # | Title | Slug | Kind | Aliases / From |
|---|---|---|---|---|
| 18.1 | Monoliths and microservices | `monoliths-and-microservices` | `concept` | `the-modular-monolith`, `microservices-architecture`, `the-distributed-monolith` |
| 18.2 | Service boundaries and bounded contexts | `service-boundaries` | `concept` | `bounded-contexts-and-service-boundaries` |
| 18.3 | The system design process | `system-design-process` | `task` | `system-design-interview-framework`, `identifying-read-and-write-paths`, `validating-and-iterating-designs` |
| 18.4 | Workshop: URL shortener | `workshop-url-shortener` | `build` | `end-to-end-architecture-url-shortener` |
| 18.5 | Workshop: distributed rate limiter | `workshop-rate-limiter` | `build` | `end-to-end-architecture-rate-limiter` |
