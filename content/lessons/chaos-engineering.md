---
slug: chaos-engineering
title: "Chaos engineering and game days"
topic: resilience
kind: concept
summary: "Verify resilience defenses before outages strike using controlled chaos experiments, blast-radius guardrails, and team game days."
goal: "Design a hypothesis-driven chaos experiment with steady-state metrics and abort conditions, and run effective team game days."
requires: [bulkheads-and-load-shedding, disaster-recovery]
youtube: "-kwaYSHAiJw"
youtubeLength: "3:30"
aliases: [chaos-engineering-and-game-days]
tags: [chaos-engineering, game-days, resilience, reliability, testing]
related: [circuit-breakers, disaster-recovery, observability-fundamentals]
---

## Why you need it

BookShelf now has multi-AZ replicas, circuit breakers, bulkheads, and a Warm Standby database. Everything looks bulletproof on the architecture diagram — until a real Availability Zone outage hits at 2 a.m. and you discover the circuit breaker had a typo in its timeout key, the fallback threw a null-pointer exception, and nobody remembers how to trigger DNS failover.

Pioneered by Netflix (famous for **Chaos Monkey**, which randomly terminates production instances during business hours), **chaos engineering** replaces *hoping* your resilience works with *proving* it experimentally.

## The scientific method of chaos engineering

> **Term:** **Chaos engineering** — the discipline of experimenting on a distributed system in a controlled way to build confidence in its capability to withstand turbulent production conditions.

Chaos engineering is **not** randomly unplugging servers to see what breaks. It follows four disciplined scientific steps:

```flow
steady: 1. Define Steady State | checkout p99 < 300ms @blue
hypo: 2. Form Hypothesis | steady state holds on fault @primary
inject: 3. Inject Controlled Fault | +2s latency on Recs @amber
verify: 4. Measure & Learn | fix gaps or expand scope @green
steady -> hypo
hypo -> inject
inject -> verify
```

1. **Define steady state:** Pick measurable business/SLI outputs — e.g., BookShelf checkout success rate ≥ 99.9% and checkout p99 latency < 300 ms — not just CPU percentages.
2. **Hypothesize steady state continues:** State explicitly what *should* happen: "If Recommendations stalls for 2 seconds on 100% of calls, its circuit breaker opens within 5 seconds and Checkout steady state remains unaffected."
3. **Inject a realistic fault with a tiny blast radius:** Start in staging, then graduate to a small canary slice (e.g., 1% of production traffic or one non-critical pod) during working hours when the team is awake.
4. **Verify, abort if needed, and harden:** Compare control vs experiment groups. Every broken assumption you find during a Tuesday afternoon experiment is a 3 a.m. outage you just prevented.

> **You might think:** You should run chaos experiments in production right away — otherwise it is not real chaos engineering.
>
> **Actually:** Never inject chaos into a system you already know will break or cannot observe. First build reliable metrics, automated rollbacks, and kill switches; start in staging, fix every obvious bug there, and only graduate to small-blast-radius production experiments once you have genuine confidence the system will survive them.

## Injecting real faults with Chaos Mesh

Modern Kubernetes platforms use declarative tools like **Chaos Mesh** (CNCF), **LitmusChaos**, or **AWS Fault Injection Service** so experiments are version-controlled, time-bounded, and auto-revert when finished. Here is a real Chaos Mesh experiment injecting 2,000 ms latency into BookShelf's Recommendations service for 2 minutes:

```yaml
# chaos/recs-latency.yaml
apiVersion: chaos-mesh.org/v1alpha1
kind: NetworkChaos
metadata:
  name: recs-2s-delay
  namespace: bookshelf-prod
spec:
  action: delay
  mode: fixed-percent
  value: "10"
  selector:
    labelSelectors:
      app: bookshelf-recommendations
  delay:
    latency: "2000ms"
    jitter: "200ms"
  duration: "2m"
```

Notice two built-in safety guardrails: `value: "10"` limits the fault to 10% of Recommendations pods, and `duration: "2m"` guarantees automatic cleanup even if the operator loses laptop connectivity.

## Game days and blameless postmortems

Tools test software; **Game Days** test *humans, runbooks, and alert pipelines* together.

During a quarterly BookShelf Game Day, engineers gather in a dedicated incident channel for two hours and simulate a realistic disaster — such as failing over `orders-db` to another Availability Zone or black-holing the primary payment gateway — while measuring actual detection time and recovery time against your RTO target.

| Practice | What it uncovers | Key rule for success |
|---|---|---|
| **Automated fault injection** | Misconfigured timeouts, broken fallbacks, missing retry budgets | Always wire an automatic abort trigger if Tier 1 error rate spikes |
| **Game Day** | Stale runbooks, missing IAM permissions, alert noise, unclear incident roles | Run during business hours with customer support notified and a clear stop button |
| **Blameless postmortem** | Systemic design flaws rather than individual blame | Focus on *how* the system let the failure happen and track concrete action items |

## Common mistakes

- **Running chaos without observability:** If you do not have real-time dashboards and alerting on your steady-state SLIs, you will not even notice whether your experiment caused hidden customer harm.
- **Skipping the kill switch:** Every experiment must have a one-click (and ideally automated) abort condition that immediately halts fault injection if checkout errors rise above threshold.
- **Only killing pods:** Pod crashes are the easiest failure mode. Also test **grey failures** — added network latency, packet loss, DNS timeouts, disk-full errors, and expiring TLS certificates — which trigger far nastier cascading bugs.
- **Turning Game Days into secret surprise attacks on unprepared teams:** Announced, collaborative Game Days build skill and trust; unannounced chaos on an immature system just causes customer outages and burnout.

## Recap

- **Chaos engineering** applies the scientific method (steady state → hypothesis → controlled fault injection → verify & harden) to uncover resilience bugs proactively.
- Always bound **blast radius** (small traffic slice, fixed duration, automated abort triggers) and verify observability before running experiments in production.
- Test **grey failures** (latency, packet loss, partial degradation), not just clean crashes.
- Run scheduled **Game Days** to exercise people, runbooks, and failover mechanics alongside automated tests.

Chaos experiments only work if you can actually *see* what your distributed system is doing in real time — which brings us to Chapter 16: **Observability**.
