# Chapter 1 Briefs — System Design Fundamentals

Running setting: **BookShelf**, an online bookstore that starts on a single web server and PostgreSQL database.
Track 1 readability target: average sentence ≤ 18 words, zero sentences > 30 words. Define every term the first time it appears and record it in `content/glossary.json`.

---

## 1.1 `what-is-system-design` — What system design is (`concept`)
- **Goal:** Explain what system design is, distinguish a fault from a failure, and apply reliability, scalability, and maintainability to a growing web app.
- **Requires:** `[]`
- **Aliases:** `[reliability-scalability-maintainability]`
- **Sections:**
  1. `## Why you need it`: BookShelf launches on one server with one database. On day one, 20 readers browse fine. During a viral book launch, 5,000 readers arrive at once and the site freezes. Writing cleaner loops won't save one overloaded machine; you need to design how servers, networks, and data stores fit together.
  2. `## From one box to a system`: Define `system design` and `architecture`. Interactive `@steps` `sequence` diagram tracing one BookShelf request (Browser → Web Server → Database → Browser) vs what happens as traffic grows (moving work into separate tiers). Avoid undefined jargon (no Anycast, Layer 7, Redis Cluster, or ACID yet).
  3. `## Three qualities of good systems`: DDIA Ch. 1 pillars — `reliability`, `scalability`, and `maintainability`. Define `fault` vs `failure` (one crashed server = fault; whole bookstore down = failure). Include `> **You might think:**` myth ("A system is either scalable or not scalable") vs `> **Actually:**` (scalability is always about *specific* load parameters, like 10× search traffic vs 10× checkout writes). Table summarizing Reliability, Scalability, Maintainability (operability, simplicity, evolvability).
  4. `## How this course is organised`: Brief roadmap of the 3 tracks using BookShelf.
  5. `## Common mistakes`: Over-engineering day one; confusing a component fault with a system failure; ignoring human error (bad deploys/configs cause more outages than broken hardware).
  6. `## Recap`: 4 bullets + bridge to lesson 1.2.
- **Sources:** Martin Kleppmann, *Designing Data-Intensive Applications* (DDIA), Ch. 1 ("Reliable, Scalable, and Maintainable Applications").
- **Glossary terms defined:** `system design`, `architecture`, `fault`, `failure`, `reliability`, `scalability`, `maintainability`.

---

## 1.2 `requirements-and-trade-offs` — Requirements and trade-offs (`concept`)
- **Goal:** Separate functional from non-functional requirements, identify the active bottleneck, and evaluate engineering choices as trade-offs.
- **Requires:** `[what-is-system-design]`
- **Aliases:** `[functional-vs-non-functional-requirements, the-nature-of-trade-offs]`
- **Sections:**
  1. `## Why you need it`: BookShelf's founder asks to "add book reviews and make the site fast." Without concrete numbers, one engineer builds a simple SQL table while another proposes five extra services.
  2. `## Functional and non-functional requirements`: Define `functional requirement` (what the system does — features) vs `non-functional requirement` (how well it does it — speed, uptime, safety, cost). Table of BookShelf examples showing how NFRs shape architecture far more than features do. `> **You might think:**` myth ("Vague goals like 'fast and reliable' are enough to start designing") vs `> **Actually:**` (unmeasured goals leave every team member building for a different scale).
  3. `## Every choice is a trade-off`: Define `trade-off`. Concrete BookShelf example: keeping book ratings in a pre-computed summary column speeds up reads, but every new review now has to keep that count accurate. Compare 4 everyday trade-offs in a crisp table (speed vs freshness, simplicity vs scale, cost vs redundancy, strict rules vs flexibility) without using future jargon.
  4. `## Bottlenecks shift`: Define `bottleneck`. Simple `flow` diagram showing BookShelf's slowest stage limiting total flow (Web Server 800 req/s → Database 120 req/s → Disk 500 req/s: speeding up the web server doesn't lift 120 req/s). Explain that fixing one bottleneck reveals the next one.
  5. `## Common mistakes`: Skipping NFRs; optimizing a non-bottleneck; claiming a design has "no downsides".
  6. `## Recap`: 4 bullets + bridge to lesson 1.3.
- **Sources:** DDIA Ch. 1; Google SRE Book (quantifying requirements).
- **Glossary terms defined:** `functional requirement`, `non-functional requirement`, `trade-off`, `bottleneck`.

---

## 1.3 `latency-and-throughput` — Latency, throughput and percentiles (`concept`)
- **Goal:** Distinguish latency from throughput, apply Little's Law, and explain why tail percentiles (p95, p99) matter more than averages.
- **Requires:** `[requirements-and-trade-offs]`
- **Aliases:** `[latency-vs-throughput, tail-latency-and-percentiles]`
- **Sections:**
  1. `## Why you need it`: BookShelf's dashboard reports an average page load time of 40 ms, yet customers complain that checkout feels sluggish. Average latency hid a slow tail.
  2. `## Latency and throughput`: Define `latency` (duration of one request) and `throughput` (requests completed per second, RPS/QPS). Contrast a fast sports car carrying 2 people vs a bus carrying 50 people. Introduce `concurrency` and Little's Law in plain text (`Concurrency = Throughput × Latency`): verified example `1,000 req/s × 0.1 s = 100 concurrent requests`; if latency jumps to `1.0 s`, concurrency jumps to `1,000` and exhausts connections! Table showing single writes vs micro-batching vs large batches.
  3. `## Why averages lie: percentiles`: Define `percentile` and `tail latency`. Concrete 10-request BookShelf sample (`[10, 12, 12, 15, 18, 20, 22, 25, 30, 836]` ms → mean = `100 ms`, median p50 = `19 ms`, p90/max = `836 ms` — verify exact math in Node!). Explain `p50`, `p95`, `p99`, `p99.9`. `> **You might think:**` myth ("A low average latency means almost every user gets a fast page") vs `> **Actually:**` (outliers get buried in averages, and power users with heavy carts hit the slow tail most often).
  4. `## Tail latency amplification`: When one BookShelf page calls 50 backend pieces in parallel, the page waits for the slowest one. Verified math: if each call has a 1% chance of being slow (`p99`), probability that all 50 are fast is `0.99^50 ≈ 0.605`, so `39.5%` of pages hit the slow tail (for 100 calls: `1 - 0.99^100 ≈ 63.4%`). `flow` diagram showing 4 parallel calls where 3 take 15–25 ms and 1 takes 850 ms → page waits 850 ms.
  5. `## Common mistakes`: Writing an average-latency target; averaging p99 values across servers (mathematically invalid); waiting until 100% CPU to scale (queuing delay explodes near saturation).
  6. `## Recap`: 4 bullets + bridge to lesson 1.4.
- **Sources:** DDIA Ch. 1 (Describing Performance); Jeff Dean & Luiz André Barroso, *"The Tail at Scale"* (Communications of the ACM, 2013); Little's Law (John Little, 1961).
- **Glossary terms defined:** `latency`, `throughput`, `concurrency`, `percentile`, `tail latency`.

---

## 1.4 `availability-and-slos` — Availability, SLIs and SLOs (`task`)
- **Goal:** Compute allowed downtime from availability nines, define an SLI, SLO, SLA, and error budget, and calculate composite availability.
- **Requires:** `[latency-and-throughput]`
- **Aliases:** `[availability-and-the-nines, sli-slo-and-sla]`
- **Sections:**
  1. `## Why you need it`: BookShelf's leadership asks for "100% uptime" for the bookstore. Why 100% is impossible (and wasteful), and how real teams set measurable reliability targets.
  2. `## Availability and the nines`: Define `availability` (`Uptime / (Uptime + Downtime)` — or better, successful requests / total valid requests). Verified table for 365.25-day year (8,766 hours = 525,960 minutes) and 30-day month (43,200 minutes):
     - `99%`: 3.65 days/yr · 7.2 hours/30d
     - `99.9%`: 8.77 hours/yr · 43.2 min/30d
     - `99.99%`: 52.6 min/yr · 4.32 min/30d
     - `99.999%`: 5.26 min/yr · 25.9 sec/30d
     `> **You might think:**` myth ("Going from 99.9% to 99.99% is a tiny 0.09% improvement") vs `> **Actually:**` (it cuts allowed downtime by 10× and requires fundamentally different redundancy and deployment automation).
  3. `## SLIs, SLOs, SLAs and error budgets`: Define `SLI`, `SLO`, `SLA`, `error budget` (`100% − SLO`). Keep SLA looser than SLO. `flow` diagram showing error budget health (Healthy → Ship features; Low → Careful review; Exhausted → Reliability focus).
  4. `## Try it`: Step-by-step worked task for BookShelf's checkout API:
     - Step 1: Pick the SLI (ratio of valid HTTP requests returning non-5xx within 300 ms).
     - Step 2: Set the 30-day SLO (`99.9%`), looser SLA (`99.5%`), and compute the 30-day error budget (`43.2 minutes`, or `1,000` failed requests per `1,000,000` valid requests) in a clean `text` calculation block.
     - Step 3: Compute composite availability when checkout depends on 3 services in series (`0.999 × 0.999 × 0.999 ≈ 99.7%` — 26.3 hours/year downtime instead of 8.77 hours!).
     - Step 4: Inspect a real Prometheus alerting rule (`yaml`, file-tabbed `# alerts/checkout-slo.yml`) that pages on a fast burn rate (14.4× burns 2% of a 30-day budget in 1 hour).
     - Explicit `**Result:**`.
  5. `## Common mistakes`: Aiming for 100% SLO; setting SLA equal to SLO; measuring server ping uptime instead of user-facing request success; ignoring serial dependency math.
  6. `## Recap`: 4 bullets + bridge to Chapter 2.
- **Sources:** Google SRE Book Ch. 4 ("Service Level Objectives"); Google SRE Workbook Ch. 5 ("Alerting on SLOs").
- **Glossary terms defined:** `availability`, `SLI`, `SLO`, `SLA`, `error budget`.
