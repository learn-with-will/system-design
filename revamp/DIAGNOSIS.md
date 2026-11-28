# Diagnosis of the Legacy System Design Course

Measured on the live `bites` branch at commit `ba4ad1d` (2026-11-28).

| Metric | Value |
|---|---|
| Lessons | 103, across 12 topics |
| Lesson kinds | `concept` 39, `technique` 32, `pattern` 22, `pitfall` 4, `tool` 4, `api` 2 |
| Average / median length | 590 / 588 words (min 478, max 736; avg 3.3 min) |
| Lessons with `## Go deeper` | 103 / 103 (100%) |
| Lessons with raw LaTeX (`$...$` / `$$...$$`) | **44 / 103 (43%)** — `course-shell` has no KaTeX renderer |
| Code blocks | 119 total (`yaml` 49, `javascript` 15, `json` 14, `bash` 13, `sql` 10, `http` 8, `text` 6, `lua` 3, `typescript` 1) |
| Diagrams | 70 lessons have a diagram; 28 rely on a table alone; 0 use `@steps` |
| Guided callouts (`Key idea`, `You might think`) | 0 |
| Glossary (`content/glossary.json`) | Missing |
| Sentence length | median 15 words; 330 sentences > 25 words; **123 sentences > 30 words** |
| Quiz bank | 150 questions (`single-choice` 118, `multiple-choice` 12, `fill-blank` 11, `match-pair` 9, **`ordering` 0**) |
| Quiz single-choice answer distribution | **`b`: 107 (90.7%)**, `c`: 10, `a`: 1, **`d`: 0** |

## Findings with Quoted Evidence

### 1. A–Z ordering destroys learning sequence
In `bites` format, lessons inside each topic sort alphabetically by slug/title instead of prerequisite order:
- `foundations` starts with `availability-and-the-nines` and puts `what-is-system-design` **last (8th)**.
- `estimation-and-capacity` opens with `estimating-qps-and-bandwidth` before `powers-of-two-and-data-units` or `latency-numbers-every-engineer-should-know`.
- `networking-and-apis` opens with `api-pagination-and-versioning` before `packets-and-the-ip-layer`, `tcp-vs-udp`, `dns-resolution`, and `rest-and-resource-modeling`.
- `consistency-and-tradeoffs` opens with `cap-myths-and-nuance` before `the-cap-theorem-explained` and `linearizability-strong-consistency`.
- `distributed-data` opens with `consistent-hashing` before `sharding-fundamentals`.

### 2. Raw LaTeX renders broken across 44 lessons
`course-shell` renders Markdown via `ngx-markdown` (`marked`) without KaTeX or MathJax, so math formulas display verbatim dollar signs and LaTeX commands:
- `consistent-hashing.md`: `"$$\text{Server} = \text{hash}(key) \pmod N$$"` and `"approximately **$N / (N+1)$** (80%)"`
- `latency-vs-throughput.md`: `"$$\text{Concurrency} = \text{Throughput} \times \text{Latency}$$"` and `"Little's Law ($L = \lambda W$)"`
- `tail-latency-and-percentiles.md`: `"has a $(1 - 0.99^{100}) \approx 63.4\%$ chance"`
- `availability-and-the-nines.md`: `"$$\text{Availability} = \frac{\text{Uptime}}{\text{Uptime} + \text{Downtime}}$$"`
- `end-to-end-architecture-url-shortener.md`: `"$$62^7 = 3,521,614,606,208 \approx 3.5 \text{ Trillion unique URLs}$$"`

### 3. Synthetic YAML blocks fabricated to satisfy the old bite code rule
Because `bites` required at least one code block whenever `codeLanguages` was non-empty, concept lessons invented non-existent YAML formats:
- `what-is-system-design.md`: `# High-level architecture tier configuration` (`tiers: edge: provider: anycast`) — not a real config format of any tool.
- `the-cap-theorem-explained.md`: `# The CAP Decision during the partition:` (`cap_choice: option_cp: ...`) — prose disguised as YAML.
- `availability-and-the-nines.md`: `# SLA calculation reference snippet` (`availability_tiers: tier_1_critical: ...`).

### 4. Mixed-drawer topics and fragmented stubs
- `operations-and-security` mixes 13 lessons across three distinct domains (observability, disaster recovery/SPoFs, and security).
- `asynchronous-systems` mixes messaging/Kafka (4) with rate limiting & API gateways (5).
- `storage-and-caching`, `distributed-data`, `distributed-coordination`, and `system-architecture` each combine two separate chapters while splitting cohesive subjects into 500-word stubs (`cache-read-patterns` / `cache-write-patterns` / `cache-eviction-and-ttl` / `cache-invalidation-and-stampedes`; `the-cap-theorem-explained` / `cap-myths-and-nuance`; `partial-failure-and-blast-radius` duplicated by `failure-domains-and-blast-radius`).

### 5. Jargon-first openings and disconnected toy examples
- `what-is-system-design.md` drops `"Anycast routing"`, `"Layer 7 routing"`, `"Stateless containers"`, `"Redis Cluster"`, and `"ACID transactions"` in Lesson 1.1 with zero definitions.
- `functional-vs-non-functional-requirements.md` mentions `"p99 redirect < 10ms"`, `"Write-ahead logging (WAL) and synchronous replication"`, and `"multi-region active-active clusters"` before any of those concepts are taught.
- `the-nature-of-trade-offs.md` invokes `"Amdahl's Law and queuing theory"` and `"atomic cross-shard joins"` in Chapter 1.
- Every lesson switches to an unrelated example (TinyURL, `checkout-api`, `order-processor`, `user_42`, New York vs London `X = 42`).

### 6. Severe quiz answer-position bias
In `quiz/questions.json`, **107 of 118 single-choice questions (`90.7%`)** have `"answer": "b"` and **0** have `"answer": "d"`. Because `course-shell` displays options in JSON order without shuffling, pressing `2` + `Enter` achieves > 90% on single-choice questions. In addition, there are `0` `ordering` questions despite system design relying heavily on ordered request flows and protocol sequences.
