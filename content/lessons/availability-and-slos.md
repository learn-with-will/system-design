---
slug: availability-and-slos
title: "Availability, SLIs and SLOs"
topic: foundations
kind: task
summary: "Calculate downtime budgets from availability nines, define SLIs, SLOs, SLAs, and error budgets, and compute serial availability."
goal: "Calculate downtime from availability nines, define an SLI, SLO, SLA, and error budget, and compute composite availability."
requires: [latency-and-throughput]
youtube: RDL2x-O5O4Y
youtubeLength: "3:20"
aliases: [availability-and-the-nines, sli-slo-and-sla]
tags: [availability, sre, sli, slo, sla, error-budget]
related: [latency-and-throughput, failure-domains-and-spofs, observability-fundamentals]
---
## Why you need it

> **Key idea:** **100% uptime** is the wrong target for almost every system; smart teams pick a
> realistic target and manage a budget for failure.

BookShelf's executives ask: "Can we make checkout 100% available?"

Nothing on the internet stays up 100% of the time. Networks drop packets, data centers lose power,
and updates occasionally go wrong. Chasing that last fraction of a percent costs a fortune and
freezes new features.

Instead, teams set clear reliability targets using **availability nines** and the Google Site
Reliability Engineering (SRE) framework.

## Availability and the nines

> **Key idea:** Every extra **"nine"** cuts allowed downtime by **10×** and demands a much stronger
> architecture.

> **Availability:** the share of time—or better, the share of valid user requests—for which a
> system responds successfully.

In its simplest time-based form:

```text
Availability = Uptime / (Uptime + Downtime)
```

For web services, measuring **request-based availability** (`successful requests / total valid
requests`) reflects user experience far better than checking whether a server replies to a ping.

Here is how much downtime each "nine" permits in a standard year (`365.25 days = 8,766 hours =
525,960 minutes`) and a 30-day month (`43,200 minutes`):

| Level | Allowed downtime / year | Allowed downtime / 30 days | Typical architecture needed |
|---|---|---|---|
| **99%** (two nines) | 3.65 days | 7.20 hours | Single server with manual restarts |
| **99.9%** (three nines) | 8.77 hours | 43.20 minutes | Multiple servers with automatic health checks |
| **99.99%** (four nines) | 52.6 minutes | 4.32 minutes | Multi-zone redundancy and zero-downtime deploys |
| **99.999%** (five nines) | 5.26 minutes | 25.9 seconds | Multi-region failover with full automation |

> **You might think:** Moving from `99.9%` to `99.99%` is a tiny `0.09%` improvement.
>
> **Actually:** It shrinks your yearly outage allowance tenfold, from **8.77 hours** down to **52.6
> minutes**. A single bad deploy that takes ten minutes to roll back uses almost a fifth of your
> whole year.

## SLIs, SLOs, SLAs and error budgets

> **Key idea:** An **SLI** measures reality, an **SLO** sets your internal goal, and an **SLA**
> makes a legal promise to customers.

Google's SRE Book separates reliability into four practical concepts:

> **SLI (Service Level Indicator):** a concrete, measured metric of user-facing behavior, such as
> the share of checkout requests finishing without a server error in under 300 ms.

> **SLO (Service Level Objective):** the internal reliability target for an SLI over a rolling
> window, such as "99.9% over 30 days."

> **SLA (Service Level Agreement):** an external contract with customers stating the penalties or
> credits if reliability drops below a promised floor.

Always set your **SLA looser than your internal SLO** (for example, `99.5%` SLA vs `99.9%` SLO).
That buffer lets your team spot trouble and fix it before breaking a customer contract.

> **Error budget:** the amount of failure your SLO permits (`100% − SLO`).

```flow
budget: 30-Day Error Budget | 100% − SLO @primary
healthy: Healthy (> 50% left) | Ship features normally @green
low: Running low (< 20% left) | Extra review on risky changes @amber
empty: Exhausted (0% left) | Pause launches; fix reliability @red
budget -> healthy
budget -> low
budget -> empty
```

The error budget turns reliability from a political argument into a clear rule. When budget remains,
teams ship features freely. When it runs dry, the team shifts focus to stability.

## Try it

Let's design a reliability target and alert for BookShelf's checkout API.

**Step 1. Define the SLI, SLO, SLA, and 30-day error budget.**

```text
SLI:    Valid requests to POST /api/orders returning non-5xx within 300 ms
SLO:    99.9% over a rolling 30-day window
SLA:    99.5% (looser external promise)

30-day error budget:
  Allowed downtime     = 0.1% × 43,200 min = 43.2 minutes
  At 1,000,000 req/30d = 0.1% × 1,000,000  = 1,000 failed or slow requests
```

**Step 2. Check serial dependencies.** Suppose checkout must call three separate services in a row
(Inventory, Payment, and Order storage), and each promises `99.9%`:

```text
Composite availability = 0.999 × 0.999 × 0.999
                       = 0.99700 (99.7%)

Yearly allowed downtime = 0.3% × 8,766 hours = 26.27 hours
```

Three `99.9%` services in series deliver only `99.7%` together — three times more downtime than
your `99.9%` checkout SLO! To hit `99.9%` overall, each critical dependency needs higher
availability or a fallback path.

**Step 3. Alert on error-budget burn rate.** Instead of paging on raw CPU spikes, page when errors
are burning the 30-day budget fast:

```yaml
# alerts/checkout-slo.yml
groups:
  - name: bookshelf-checkout-slo
    rules:
      - alert: CheckoutFastBudgetBurn
        expr: |
          (
            sum(rate(http_requests_total{job="checkout",status=~"5.."}[1h]))
            /
            sum(rate(http_requests_total{job="checkout"}[1h]))
          ) > (1 - 0.999) * 14.4    # ①
        for: 2m                     # ②
        labels:
          severity: page
```

① A `14.4×` burn rate consumes `2%` of a 30-day budget in one hour (and exhausts the entire budget
in `30 / 14.4 ≈ 2.08` days).
② Wait 2 minutes before paging so brief blips do not wake an engineer.

**Result:** BookShelf now has a clear `99.9%` checkout target and a 30-day budget of `43.2 minutes`
(or `1,000` bad requests per million). You also caught a serial-dependency gap before launch and
configured alerts that page only when users feel real pain.

## Common mistakes

- **Setting a 100% SLO.** Leaving zero error budget means even one dropped packet breaks the goal
  and blocks every release.
- **Making the SLA equal to the SLO.** With no buffer, every minor SLO miss becomes a contractual
  breach with refunds.
- **Alerting on CPU instead of user-facing SLIs.** A server at 90% CPU serving fast 200 responses is
  not an outage; a server at 5% CPU returning 500 errors is.
- **Forgetting serial dependency math.** Multiplying `99.9%` services in series pulls total
  availability below `99.9%`.

## Recap

- **Availability** measures the share of time or valid requests that succeed.
- Each extra **nine** cuts allowed downtime by 10× (`99.9% ≈ 8.77 h/yr`; `99.99% ≈ 52.6 min/yr`;
  `99.999% ≈ 5.26 min/yr`).
- **SLIs** measure user outcomes, **SLOs** set internal targets, **SLAs** are looser legal
  contracts, and the **error budget** (`100% − SLO`) governs release pace.
- Serial dependencies multiply availability downward, so critical paths need redundancy or
  fallbacks.

**You have finished Chapter 1.** Next, Chapter 2 teaches back-of-the-envelope capacity estimation
so you can size traffic, network volume, storage, and memory before writing a line of code.
