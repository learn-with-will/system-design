---
slug: latency-and-throughput
title: "Latency, throughput and percentiles"
topic: foundations
kind: concept
summary: "Tell latency apart from throughput, apply Little's Law, and use p95 and p99 percentiles instead of misleading averages."
goal: "Distinguish latency from throughput, relate them with Little's Law, and explain why tail percentiles matter more than averages."
requires: [requirements-and-trade-offs]
youtube: Hd4VweA2P4c
youtubeLength: "3:14"
aliases: [latency-vs-throughput, tail-latency-and-percentiles]
tags: [latency, throughput, percentiles, performance]
related: [requirements-and-trade-offs, availability-and-slos, units-and-latency-numbers]
---
## Why you need it

> **Key idea:** A low **average** load time can still hide a miserable experience for your busiest
> users.

BookShelf's monitoring chart shows an average book-page response time of 40 ms. The team thinks the
site is blazing fast. Yet support tickets keep arriving: "Checkout froze for almost a full second!"

To see what customers actually feel, you need three tools: latency, throughput, and percentiles.

## Latency and throughput

> **Key idea:** **Latency** is how long one request takes; **throughput** is how many requests the
> system finishes per second.

> **Latency:** the total time from when a client sends a request until the full response arrives,
> measured in milliseconds (ms) or seconds (s).

> **Throughput:** the rate of work a system completes over time, such as requests per second (RPS),
> queries per second (QPS), or megabytes per second (MB/s).

Think of a highway. A sports car gets two people across town in 10 minutes (low latency, low
throughput). A city bus takes 25 minutes but carries 50 people at once (higher latency, higher
throughput).

Software shows the same trade-off when you group work into batches:

| Approach | Wait per item (latency) | Items per second (throughput) | Fits best for |
|---|---|---|---|
| Save 1 event at a time | ~2 ms | ~500 / sec | Interactive user clicks |
| Micro-batch 100 events | ~25 ms | ~4,000 / sec | Order logs and analytics |
| Large batch of 5,000 events | ~500 ms | ~10,000 / sec | Nightly exports and backups |

Batching boosts throughput because you share setup overhead across many items. It raises latency
because the first item waits for the rest of the batch.

## Concurrency and Little's Law

> **Key idea:** When latency rises at the same request rate, **in-flight work piles up** fast.

> **Concurrency:** the number of requests a system is actively processing at the exact same moment.

A simple rule from queuing theory called **Little's Law** links all three numbers:

```text
Concurrency = Throughput × Latency
```

Suppose BookShelf serves `1,000` requests per second, and each request takes `0.1` seconds (100 ms):

```text
Normal day:  1,000 req/s × 0.1 s =   100 concurrent requests
Slow query:  1,000 req/s × 1.0 s = 1,000 concurrent requests
```

When a slow database query stretches latency by 10×, the server must hold 10× more open requests at
once. Memory fills up, database connection pools run dry, and new requests queue behind old ones.

Near 100% CPU or pool saturation, waiting time explodes rather than growing smoothly. That is why
teams scale servers well before hitting full capacity (often around 65%–75% load).

## Why averages lie: percentiles

> **Key idea:** Use **percentiles** (`p50`, `p95`, `p99`) because averages bury slow outliers.

Imagine ten BookShelf requests finish in these times (in milliseconds), sorted fastest to slowest:

```text
10, 12, 12, 15, 18, 20, 22, 25, 30, 836
```

- **Mean (average):** `(10 + 12 + 12 + 15 + 18 + 20 + 22 + 25 + 30 + 836) / 10 = 100 ms`.
- **Median (`p50`):** `19 ms` — half the requests are faster than 19 ms, and half are slower.
- **Slowest request:** `836 ms` — nearly a full second!

Notice that the average (`100 ms`) matches **nobody's** real experience. Nine requests were under
30 ms, while one customer waited 836 ms.

> **Percentile:** the value below which a given percentage of measurements fall. A `p99` of 320 ms
> means 99% of requests finish in 320 ms or less, and 1% take longer.

> **Tail latency:** the slowest slice of requests at the high end of the distribution, such as `p95`,
> `p99`, or `p99.9`.

| Metric | Meaning | What it tells you |
|---|---|---|
| **p50 (median)** | 50% of requests are faster | The typical user's experience |
| **p95** | 1 in 20 requests is slower | Early warning of slowdowns |
| **p99** | 1 in 100 requests is slower | Experience of active users making many clicks |
| **p99.9** | 1 in 1,000 requests is slower | Worst delays at high scale |

> **You might think:** Only 1% of users feel `p99`, so it barely matters.
>
> **Actually:** Your **best customers** feel `p99` the most. A shopper with 20 items in their cart
> triggers heavier queries and makes dozens of clicks per visit, making a slow tail hit almost
> certain.

## Tail latency amplification

> **Key idea:** When one page waits on **many parallel calls**, the slowest single call sets the
> total wait time.

Suppose rendering BookShelf's homepage calls four backend services in parallel:

```flow
page: Homepage request | waits for all four @primary
auth: Account check | 15 ms @green
cat: Book catalog | 20 ms @green
price: Pricing | 25 ms @green
rev: Reviews | 850 ms (p99 spike) @red
page -> auth
page -> cat
page -> price
page -> rev
```

Three services finish in 25 ms or less. The customer still waits **850 ms** because the page waits
for Reviews.

At larger scale, the math is brutal. Suppose each backend call has a 1% chance of hitting its slow
`p99` tail (so a 99% chance of being fast). If one user request fans out to `50` calls in parallel:

- Chance all 50 are fast: `0.99^50 ≈ 0.605` (60.5%).
- Chance at least one is slow: `1 − 0.605 = 39.5%`.

At `100` parallel calls, `1 − 0.99^100 ≈ 63.4%` of user requests hit the slow tail! Jeff Dean and
Luiz André Barroso called this effect **tail latency amplification** in *The Tail at Scale*.

## Common mistakes

- **Writing a speed goal using the average.** "Average response under 100 ms" can pass while 5% of
  customers wait two seconds. Always write a percentile target such as `p99 < 200 ms`.
- **Averaging `p99` numbers across servers.** The average of ten servers' `p99` values is not the
  cluster's `p99`. Combine raw latency histograms instead.
- **Confusing high throughput with low latency.** A pipeline can move gigabytes per second while
  taking minutes to finish one job.

## Recap

- **Latency** is duration per request; **throughput** is completed requests per unit of time.
- **Little's Law** (`Concurrency = Throughput × Latency`) explains why slow queries quickly exhaust
  server memory and connections.
- **Percentiles** (`p50`, `p95`, `p99`) reveal slow **tail latency** that averages hide.
- Parallel backend calls suffer **tail latency amplification** because the user waits for the
  slowest response.

**You can now read performance numbers accurately.** Next, lesson 1.4 turns reliability into exact
downtime budgets and measurable service targets.
