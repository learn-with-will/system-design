---
lesson: chaos-engineering
number: "15.5"
title: "Chaos engineering and game days"
next: { number: "16.1", title: "Monitoring, observability and the three pillars" }
url: https://learn-with-will.github.io/system-design/lesson/chaos-engineering
---

# Script: Chaos engineering and game days

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it (para 1)*

**Headline:** Diagrams look bulletproof until ==two A-M outages==

**Say:** BookShelf has multi-zone replicas, circuit breakers, bulkheads, and Warm Standby. Everything looks bulletproof until a real outage hits at two A-M: a timeout typo fails, the fallback throws an error, and nobody remembers D-N-S failover.

**Show:** Three red surprise cards: `TIMEOUT KEY TYPO` (`Breaker fails silently`, x), `FALLBACK CRASHES` (`Null-pointer exception`, x), `FORGOTTEN DNS FAILOVER` (`2 a.m. zone outage`, x). Chip: `Looks bulletproof on paper ≠ proven in production`.

## Scene 2: Prove resilience experimentally
*Source: Why you need it (para 2) & Term*

**Headline:** Replace hoping with ==controlled chaos experiments==

**Say:** Pioneered by Netflix with Chaos Monkey, chaos engineering terminates or disrupts systems during business hours under control. Instead of hoping resilience defenses work, you prove experimentally that your system survives turbulent production conditions.

**Show:** Left slate `HOPING IT WORKS` (`Untested architecture diagram`, warn badge) vs right teal `CHAOS ENGINEERING` (`Netflix Chaos Monkey · Controlled experiments`, check badge).

## Scene 3: Scientific method steps 1 & 2
*Source: The scientific method of chaos engineering (bullets 1–2)*

**Headline:** Define ==steady state== and form a hypothesis

**Say:** Chaos engineering is not randomly unplugging servers. First, define measurable steady state: checkout success at least 99.9 percent and p99 latency under 300 milliseconds. Next, hypothesize that a 2-second Recommendations stall opens the breaker in 5 seconds.

**Show:** Left blue `1. DEFINE STEADY STATE` (`Checkout ≥ 99.9% · p99 < 300 ms · Not just CPU`) -> right teal `2. FORM HYPOTHESIS` (`2s Recs stall (100% calls) → Breaker opens in 5s · Checkout holds`).

## Scene 4: Scientific method steps 3 & 4
*Source: The scientific method of chaos engineering (bullets 3–4)*

**Headline:** Inject tiny faults, ==measure, and harden==

**Say:** Third, inject a realistic fault with a tiny blast radius: start in staging, then 1 percent of traffic or 1 non-critical pod during working hours. Fourth, compare control versus experiment, abort if needed, and prevent three A-M outages.

**Show:** Left amber `3. INJECT SMALL FAULT` (`Staging → 1% canary or 1 pod · Work hours`) -> right green `4. VERIFY & HARDEN` (`Control vs experiment · Tuesday fix beats 3 a.m. outage`, check badge).

## Scene 5: Myth vs fact
*Source: You might think / Actually*

**Headline:** Never start chaos ==blindly in production==

**Say:** You might think chaos engineering must start in production immediately. Actually, never break a system you cannot observe. Build metrics, automated rollbacks, and kill switches first, fix obvious bugs in staging, then graduate to small production experiments.

**Show:** Struck-through myth `YOU MIGHT THINK: "Run chaos in production right away"`. Left blue `1. BUILD GUARDRAILS & STAGING` (`Metrics · Auto-rollback · Kill switches`, check) -> right green `2. GRADUATE TO PRODUCTION` (`Small blast radius once confident`, check).

## Scene 6: Declarative Chaos Mesh YAML
*Source: Injecting real faults with Chaos Mesh (para & YAML)*

**Headline:** Inject ==version-controlled faults== with Chaos Mesh

**Say:** Tools like Chaos Mesh, LitmusChaos, and A-W-S Fault Injection Service make experiments declarative, time-bounded, and auto-reverting. Here a network delay injects 2,000 milliseconds of latency and 200 milliseconds of jitter into BookShelf's Recommendations service.

**Show:** Compact YAML card (`chaos/recs-latency.yaml`):
`kind: NetworkChaos`
`action: delay`
`mode: fixed-percent`
`value: "10"`
`latency: "2000ms"  # jitter: "200ms"`
`duration: "2m"`
Chip: `Chaos Mesh · LitmusChaos · AWS Fault Injection Service`.

## Scene 7: Built-in safety guardrails
*Source: Injecting real faults with Chaos Mesh (final para)*

**Headline:** Cap ==blast radius and duration== automatically

**Say:** Notice two built-in guardrails in that manifest. Limiting the fault to 10 percent of Recommendations pods keeps blast radius small. A 2-minute duration guarantees automatic cleanup even if the operator loses laptop connectivity mid-experiment.

**Show:** Left teal `VALUE: "10"` (`Caps fault to 10% of Recs pods · Small blast radius`, check) vs right green `DURATION: "2m"` (`Auto-reverts even if laptop disconnects`, check).

## Scene 8: Game days
*Source: Game days and blameless postmortems (paras 1–2)*

**Headline:** Run ==Game Days== to test people and runbooks

**Say:** Tools test software; Game Days test humans, runbooks, and alert pipelines together. Every quarter, BookShelf runs a 2-hour Game Day simulating a database failover or payment black-hole, timing detection and recovery against R-T-O.

**Show:** `QUARTERLY 2-HOUR GAME DAY` -> `FAILOVER ORDERS-DB / BLACK-HOLE PAYMENTS` -> `MEASURE DETECTION & RECOVERY VS RTO` (green check).

## Scene 9: Comparing three practices
*Source: Game days and blameless postmortems (table)*

**Headline:** Pair fault injection, ==Game Days, and postmortems==

**Say:** Automated fault injection catches bad timeouts and broken fallbacks using an auto-abort trigger. Announced Game Days expose stale runbooks and missing I-A-M permissions during business hours. Blameless postmortems uncover systemic flaws and track concrete action items.

**Show:** Three horizontal cards: `AUTOMATED FAULT INJECTION` (`Bad timeouts & fallbacks · Auto-abort trigger`, blue), `GAME DAY` (`Stale runbooks & IAM · Support notified · Stop button`, amber), `BLAMELESS POSTMORTEM` (`Systemic flaws · Concrete action items`, green check).

## Scene 10: Mistakes 1 & 2
*Source: Common mistakes (bullets 1–2)*

**Headline:** Never skip ==observability or kill switches==

**Say:** Never run chaos without real-time dashboards and alerts on steady-state S-L-I metrics, or you will miss hidden customer harm. And never skip a one-click, automated kill switch that halts injection immediately if checkout errors spike.

**Show:** Left red `NO REAL-TIME OBSERVABILITY` (`Misses hidden customer harm on steady-state SLIs`, x badge) vs right red `NO KILL SWITCH` (`Need one-click & automated abort trigger`, x badge).

## Scene 11: Mistakes 3 & 4
*Source: Common mistakes (bullets 3–4)*

**Headline:** Test ==grey failures==, never surprise unprepared teams

**Say:** Pod crashes are the easiest failure. Also test grey failures like latency, packet loss, D-N-S timeouts, full disks, and expiring T-L-S certificates. And announce collaborative Game Days instead of springing secret surprise attacks on unprepared teams.

**Show:** Left red `ONLY KILLING PODS` (`Test latency, packet loss, DNS, disk-full, TLS expiry`, x badge) vs right red `SECRET SURPRISE ATTACKS` (`Causes outages & burnout · Announce Game Days`, x badge).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next chapter: ==see systems with observability==

**Say:** Chaos experiments only work if you can actually see what your distributed system is doing in real time. Next, Chapter 16 begins with lesson 16.1: monitoring, observability, and the three pillars.

**Show:** Recap checklist ticks in:
- `SCIENTIFIC METHOD: STEADY STATE → HYPOTHESIZE → INJECT → VERIFY`
- `BOUND BLAST RADIUS, DURATION & AUTOMATED ABORT TRIGGERS`
- `TEST GREY FAILURES & RUN ANNOUNCED GAME DAYS`

Then end card: `Next · 16.1 Monitoring, observability and the three pillars` and `learn-with-will.github.io/system-design`.
