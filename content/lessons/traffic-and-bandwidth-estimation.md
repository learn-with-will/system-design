---
slug: traffic-and-bandwidth-estimation
title: "Traffic and bandwidth estimation"
topic: estimation
kind: task
summary: "Turn daily active users into average QPS, peak QPS, read-to-write ratios, and network bandwidth with clear assumptions."
goal: "Estimate average QPS, peak QPS, read-to-write ratio, and network bandwidth from daily user assumptions."
requires: [units-and-latency-numbers]
youtube: XC2PF5fMDqo
youtubeLength: "3:20"
aliases: [estimating-qps-and-bandwidth]
tags: [estimation, qps, bandwidth, traffic, capacity]
related: [units-and-latency-numbers, storage-and-memory-estimation, content-delivery-networks]
---
## Why you need it

> **Key idea:** Always size servers and networks for **peak traffic**, never for the 24-hour
> average.

BookShelf has grown from a neighborhood shop into a busy store with **10 million Daily Active
Users (DAU)**. Before you add servers or pick a hosting plan, you need to know how many requests
hit the site each second and how much network bandwidth they consume.

## The four-step traffic formula

> **Key idea:** Go from **users** → **daily actions** → **average and peak QPS** → **bandwidth in
> bits per second**.

> **DAU (Daily Active Users):** the count of distinct users who visit or use a system on a given
> day.

Every traffic estimate follows the same four steps:

```flow
dau: Daily Active Users | stated assumption @neutral
ops: Daily operations | DAU × actions per user @blue
qps: Average & peak QPS | divide by 86,400, multiply by 2×–5× @primary
bw: Bandwidth (Gbps) | peak QPS × payload × 8 @green
dau -> ops
ops -> qps
qps -> bw
```

1. **Count daily actions:** Split **reads** (browsing, searching) from **writes** (placing orders,
   posting reviews).
2. **Convert to average QPS:** One day has `24 × 3,600 = 86,400` seconds. For fast mental math,
   many engineers round `86,400` up to `100,000` (`10^5`), which keeps your estimate within ~15%.
3. **Multiply for peak QPS:** Users do not click evenly at 3 a.m. and noon. Multiply average QPS by
   **2× to 3×** for normal daily peaks, or **5× to 10×** for flash sales and viral events.
4. **Compute bandwidth:** Multiply peak QPS by the average response size, then multiply bytes by
   `8` to get bits per second (`Mbps` or `Gbps`).

> **You might think:** Average QPS tells you how many servers to buy.
>
> **Actually:** If your servers barely survive average load, your site will crash every afternoon
> rush hour. Always provision headroom for peak load.

## Read-to-write ratio

> **Key idea:** The **read-to-write ratio** immediately hints at what kind of architecture you
> need.

| Traffic profile | Typical ratio | Example | What matters most |
|---|---|---|---|
| **Read-heavy** | 50:1 to 2,000:1 | Book catalog, news site, URL shortener | Fast memory copies, extra read databases, edge servers |
| **Balanced** | 5:1 to 10:1 | Collaborative docs, chat apps | Fast database writes plus quick reads |
| **Write-heavy** | 1:1 or more writes | Click tracking, sensor logs | Append-only logs and batched writes |

## Try it

Let's size traffic and network bandwidth for **BookShelf** at 10 million DAU.

**Step 1. Write your assumptions out loud.**

```text
Assumptions (BookShelf):
- Daily Active Users (DAU):   10,000,000
- Catalog reads per user/day: 20 book-page views
- Orders per user/day:        1% of DAU place 1 order (100,000 orders/day)
- Average HTML/JSON page:     50 KB (excluding cover images)
- Average book cover image:   200 KB
- Peak multipliers:           3× for reads, 5× for flash-sale orders
```

**Step 2. Compute average and peak QPS.**

```text
Daily reads  = 10,000,000 × 20   = 200,000,000 reads/day
Avg read QPS = 200,000,000 / 86,400 ≈ 2,315 QPS   (quick math ÷ 100,000 = 2,000)
Peak read    = 2,315 × 3         ≈ 6,944 QPS      (~7,000 QPS)

Daily writes = 100,000 orders/day
Avg write    = 100,000 / 86,400  ≈ 1.16 QPS
Peak write   = 1.16 × 5          ≈ 5.8 QPS        (~6 QPS)

Read-to-write ratio = 200,000,000 : 100,000 = 2,000 : 1 (heavily read-dominant)
```

**Step 3. Compute peak outgoing (egress) bandwidth.**

```text
Text/JSON pages only:
  6,944 req/s × 50 KB  = 347.2 MB/s
  347.2 MB/s × 8       = 2,778 Mbps ≈ 2.8 Gbps

If our own servers also serve 200 KB cover images:
  6,944 req/s × 200 KB = 1,389 MB/s (1.39 GB/s)
  1.39 GB/s × 8        ≈ 11.1 Gbps
```

**Result:** BookShelf is **2,000:1 read-heavy**. One database easily handles ~6 peak order writes
per second. Meanwhile, ~7,000 peak reads/s and `11.1 Gbps` of cover images show why we will offload
images to a CDN (Chapter 3) and add caching (Chapter 6).

## Common mistakes

- **Hiding your assumptions.** Two engineers can get numbers 5× apart and both be right if they
  assumed different page sizes. Always write assumptions at the top.
- **Sizing for average instead of peak.** Daily highs and holiday sales routinely hit 3×–5× the
  24-hour average.
- **Forgetting to separate reads from writes.** Lumping 7,000 reads and 6 writes together into
  "7,006 QPS" hides the most important fact about BookShelf's workload.
- **Skipping the `× 8` conversion to bits.** Reporting `347 MB/s` as `347 Mbps` underestimates your
  network needs by 8×.

## Recap

- Divide daily actions by `86,400` (or `100,000` for quick mental math) to get average QPS.
- Multiply average QPS by `2×–5×` to plan for realistic peak traffic.
- Separate read QPS from write QPS so the read-to-write ratio guides your architecture.
- Multiply `peak QPS × payload size × 8` to find required network bandwidth in bits per second.

**You can now size traffic and bandwidth.** Next, lesson 2.3 estimates multi-year disk storage and
memory needs for BookShelf.
