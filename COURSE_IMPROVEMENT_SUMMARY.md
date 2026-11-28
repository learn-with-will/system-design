# System Design Course Improvement Summary

**Course updated:** `system-design` (*System Design Learn*, guided format on branch `revamp/topics`)
**Scope implemented:** Full guided curriculum revamp — **3 tracks, 18 noun-based chapters, 73 lessons** (`48 concept`, `21 task`, `4 build` workshops), **168 balanced quiz questions**, **53-term Track 1 glossary**, rebuilt **24-entry `content/legacy.json`**, updated `course.json`, `content/topics.json`, `prompts/system-design-authoring-prompt.md`, `README.md`, and `revamp/` planning records. Zero files inside `course-shell/` were modified.

---

## 1. Major Structural & Pedagogical Upgrades

1. **Guided Noun-Based Curriculum (103 fragmented bites → 73 cohesive lessons across 18 chapters):**
   - Replaced 12 flat topics and 103 standalone micro-bites with 3 clear progression tracks:
     - **Track 1 — Foundations** *(Ch 1–7, 28 lessons)*
     - **Track 2 — Distributed data and communication** *(Ch 8–13, 23 lessons)*
     - **Track 3 — Resilience, consensus and architecture** *(Ch 14–18, 22 lessons)*
   - Folded standalone pitfall bites into `## Common mistakes` inside their parent lessons so learners see failure modes alongside the right design.
   - Added **4 hands-on `build` Design Workshops**:
     - `6.4` *Workshop: scaling the bookstore catalog*
     - `13.4` *Workshop: reliable order checkout*
     - `18.4` *Workshop: URL shortener*
     - `18.5` *Workshop: distributed rate limiter*
2. **Continuous Running Domain (*BookShelf*):**
   - Replaced disconnected toy examples with one evolving online bookstore (**BookShelf**) growing from a single server and PostgreSQL database in Chapter 1 to a multi-region, fault-tolerant, observable, secure distributed platform by Chapter 18.
3. **Rich `course-shell` Guided Affordances:**
   - Authored **64 validated diagrams** (`22 sequence`, `33 flow`, `9 tree`), including interactive `@steps` diagrams for request lifecycles, Raft elections, 2PC, Sagas, OAuth 2.0 + PKCE, and KMS envelope encryption.
   - Added `> **Key idea:**`, `> **Term:**`, and `> **You might think:** / **Actually:**` misconception callouts across the curriculum.
   - Built a **53-term Track 1 glossary** (`content/glossary.json`) with zero forward-reference or readability advisories.

---

## 2. Critical Technical & Content Defects Fixed from Legacy Course

- **Eliminated all raw LaTeX (`$...$` / `$$...$$`):** `course-shell` renders Markdown via `marked` without KaTeX; all formulas were rewritten in clean Unicode and inline code (`hash(key) mod N`, `⌊N / 2⌋ + 1`, `62^7 ≈ 3.52 trillion`, `W + R > N`).
- **Eliminated all synthetic/invented YAML:** Replaced invented pseudocode YAML (`two_phase_commit_properties:`, `step_checklist:`, `system_review_checklist:`, etc.) with real, verifiable production configs (Kubernetes Deployment/HPA/Probes/NetworkPolicy, NGINX, Envoy, Prometheus PromQL, Debezium CDC, OpenTelemetry Collector, Resilience4j, Chaos Mesh, Cassandra, GitHub Actions OIDC) and Markdown tables/diagrams.
- **Fixed legacy rate-limiter Lua bug:** Replaced the old `ZADD key now now` script (which was actually an O(N) Sliding Window Log with same-millisecond member collisions) with a Node-verified, atomic O(1) **two-bucket Sliding Window Counter** Redis Lua script in `workshop-rate-limiter.md`.
- **Fixed SQL file-tab syntax:** Standardized tabbed SQL blocks to `/* filename.sql */` (matching `course-shell`'s `FILE_COMMENT` regex) so adjacent SQL tabs merge cleanly in the lesson UI.
- **Balanced quiz answer positions:** Rebalanced all 96 `single-choice` questions to an exact uniform distribution (`24 a / 24 b / 24 c / 24 d`), with 18 questions each of `multiple-choice`, `fill-blank`, `ordering`, and `match-pair` (`168` total).

---

## 3. Backward Compatibility Preserved

- **103 / 103 legacy bite slugs** resolve cleanly via canonical slugs or front-matter `aliases`, preserving bookmarks and `localStorage['system-design-learning-progress-v2']` completion state automatically.
- **24 / 24 `content/legacy.json` entries** (`lesson-01` through `lesson-24`) were rebuilt to map strictly to deduplicated new canonical slugs with zero slug/alias collisions.

---

## 4. Verification Summary

| Check | Command | Result |
|---|---|---|
| **Strict Course Validation** | `npm --prefix course-shell run validate -- ../system-design-revamp --strict` | **PASSED** (`0` errors, `0` warnings, `0` writing notes — 73 lessons, avg 4.7 min, 168 questions, 24 legacy entries) |
| **Angular Bundle Build** | `$env:NODE_OPTIONS="--use-system-ca"; npm --prefix course-shell run build -- ../system-design-revamp --configuration development` | **PASSED** (clean bundle & manifest) |
| **Course-Shell Script Tests** | `npm --prefix course-shell run test:scripts` | **PASSED** |
| **Live Browser QA** | `course-shell` dev server on `http://localhost:4205` via browser subagent | **PASSED** (home CTA, sequential navigation, prerequisites, redirects & alias progress, quiz types, 375px mobile light/dark) |
