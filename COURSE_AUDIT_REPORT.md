# System Design Course Audit Report

**Course audited:** `system-design-revamp` (*System Design Learn*, guided format, branch `revamp/topics`)
**Baseline compared against:** `system-design` `main` (`ba4ad1d`, 103 micro-bites across 12 topics, 150 questions, 24 legacy redirects)
**Result:** **PASS** — 0 schema errors, 0 strict warnings, 0 Track 1 writing/readability notes, 0 JSON syntax errors, 0 raw LaTeX blocks, 0 synthetic YAML blocks, 103/103 legacy bite slugs preserved.

---

## 1. Curriculum & Structural Audit

| Dimension | Legacy (`main` @ `ba4ad1d`) | Revamped (`revamp/topics`) | Status |
|---|---|---|---|
| Course format | `bites` (12 flat topics) | `guided` (3 tracks, 18 noun-based chapters) | PASS |
| Lesson count | 103 short bites | **73 whole-topic lessons** (`48 concept`, `21 task`, `4 build` workshops) | PASS |
| Average lesson length | ~3–4 min (fragmented) | **4.7 min** (cohesive, single-pass narrative) | PASS |
| Running domain | Disconnected examples | **BookShelf** online bookstore across Ch 1–18 + 2 standalone capstones | PASS |
| Glossary coverage | None | **53 Track 1 terms** (`content/glossary.json`), 0 forward-ref notes | PASS |
| Structured diagrams | Minimal / ASCII | **64 validated diagrams** (`22 sequence`, `33 flow`, `9 tree`) | PASS |
| Real code & config blocks | Included synthetic YAML | **110 real blocks** (`20 sql`, `31 text`, `15 javascript`, `12 yaml`, `10 json`, `10 bash`, `9 http`, `3 lua`) | PASS |
| Backward compatibility | 103 slugs + 24 `legacy.json` | **103/103 old bite slugs** via canonical slugs or `aliases` + **24/24** rebuilt `legacy.json` entries | PASS |

---

## 2. Technical Accuracy & Primary-Source Review

Every high-risk distributed-systems topic was verified directly against primary references and/or executed in Node.js:

1. **Latency, throughput, percentiles & SLOs (Ch 1–2):** Verified Little's Law (`1,000 req/s × 0.1 s = 100`), 10-sample mean vs median/p90 skew, tail-latency amplification (`1 - 0.99^50 ≈ 39.5%`, `1 - 0.99^100 ≈ 63.4%`), availability nines (365.25-day year / 30-day month), and storage/bandwidth calculations in Node.js; aligned with DDIA Ch. 1, Dean & Barroso (*The Tail at Scale*, 2013), and Google SRE Book Ch. 4.
2. **Networking, HTTP & APIs (Ch 3–4):** Aligned with RFC 9110 (HTTP safe vs idempotent semantics), RFC 8446 (TLS 1.3 1-RTT & Forward Secrecy), RFC 9114 (HTTP/3 over QUIC), and cursor vs offset pagination.
3. **Storage, Caching & Scaling (Ch 5–7):** Verified ACID isolation anomalies, cache-aside/write-through/write-back trade-offs, probabilistic early expiration & jittered TTLs against cache stampedes, and real NGINX / Kubernetes HPA / liveness & readiness probe configs.
4. **Replication, Sharding & Consistency (Ch 8–10):** Verified consistent hashing key movement in Node.js (`79.8%` naive modulo vs `18.9%` consistent hash ring when adding a 5th node); grounded linearizability, causal consistency, Brewer/Gilbert-Lynch CAP theorem (and CAP myths), and Abadi's PACELC theorem in primary papers and DDIA Ch. 5–9.
5. **Messaging, Rate Limiting & Reliable Communication (Ch 11–13):** Verified runnable `TokenBucket` and `slidingWindowCount` implementations in Node.js; aligned delivery semantics (at-most-once / at-least-once / effectively-once via deduplication), AWS Builders' Library exponential backoff + full jitter, and Stripe-style `Idempotency-Key` state machines.
6. **Distributed Transactions, Consensus & Leases (Ch 14):** Verified 2PC blocking in-doubt behavior, 3PC asynchronous partition flaw, Saga isolation trade-offs, Debezium PostgreSQL `EventRouter` CDC outbox config, FLP impossibility, Raft quorum math (`N = 2f + 1`, `⌊N / 2⌋ + 1`), Multi-Raft scaling, and Kleppmann's fencing-token critique of TTL-only / Redlock locks.
7. **Resilience, Observability, Security & End-to-End Workshops (Ch 15–18):**
   - Verified runnable `CircuitBreaker` state machine in Node.js (`Closed → Open → Half-Open → Closed`).
   - Replaced legacy synthetic YAML with real Kubernetes (`topologySpreadConstraints`, `NetworkPolicy`), Resilience4j, Chaos Mesh `NetworkChaos`, OpenTelemetry Collector, Prometheus PromQL RED/USE alerts, and GitHub Actions OIDC configs.
   - Verified RFC 6749 / RFC 7636 (OAuth 2.0 Authorization Code + PKCE, OIDC ID Token vs Access Token), KMS envelope encryption (DEK/KEK), and Argon2id password hashing.
   - Verified URL Shortener Base62 math in Node.js (`62^7 = 3,521,614,606,208 ≈ 3.52T`, 111 years at 1,000 writes/s, 78.84 TB over 5 years) and replaced the legacy buggy `ZADD key now now` rate-limiter script with a Node-verified O(1) **two-bucket Sliding Window Counter** Redis Lua script.

---

## 3. Automated Content & Rendering Checks

| Check | Scope | Result |
|---|---|---|
| Raw LaTeX scan (`$...$` / `$$...$$`) | All 73 lessons | **0 hits** (formulas use Unicode/plain text; dollar signs in DR cost table replaced with plain tier names) |
| JSON syntax validation (`JSON.parse`) | All 10 ```` ```json ```` fences | **0 errors** |
| Synthetic YAML inspection | All 12 ```` ```yaml ```` fences | **0 synthetic blocks** (12/12 real production configs) |
| Internal chapter/lesson cross-refs | All 73 lessons | **0 broken references** |
| Track 1 readability & glossary notes | All 28 Track 1 lessons + 53 terms | **0 writing notes** (`validate-course.mjs` / `writing-notes.mjs`) |
| Legacy slug & alias integrity | 103 old slugs + 24 `legacy.json` | **0 missing slugs, 0 alias collisions, 0 legacy slug collisions** |

---

## 4. Quiz Bank Audit (`quiz/questions.json`)

- **Total questions:** **168** across all 18 chapters (9–11 questions per chapter; meets `≥ 8` per chapter target).
- **Question type distribution:**
  - `single-choice`: **96**
  - `multiple-choice`: **18** (1 per chapter)
  - `fill-blank`: **18** (1 per chapter)
  - `ordering`: **18** (1 per chapter)
  - `match-pair`: **18** (1 per chapter)
- **Single-choice answer position balance:** Because `course-shell`'s quiz UI renders options in authored order without shuffling, the audit checked answer distribution (initially `a: 29, b: 25, c: 21, d: 21`) and deterministically rebalanced 6 questions (`foundations-03`, `foundations-06`, `estimation-05`, `estimation-09`, `networking-04`, `apis-02`) to an exact uniform split: **`a: 24, b: 24, c: 24, d: 24`** (`25.0%` each).
- **Positional explanation wording:** **0** explanations reference option letters or positions.
