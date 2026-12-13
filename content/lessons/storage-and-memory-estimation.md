---
slug: storage-and-memory-estimation
title: "Storage and memory estimation"
topic: estimation
kind: task
summary: "Estimate multi-year disk needs including index overhead and extra copies, and size memory for the hot 20% working set."
goal: "Calculate multi-year disk storage with overhead and copies, and size memory using the 80/20 rule."
requires: [traffic-and-bandwidth-estimation]
youtube: HgAhq8tz0Ms
youtubeLength: "3:12"
aliases: [estimating-storage-and-memory]
tags: [estimation, storage, memory, capacity, working-set]
related: [units-and-latency-numbers, traffic-and-bandwidth-estimation, caching-fundamentals]
---
## Why you need it

> **Key idea:** Raw user data is often **less than half** of the disk space you actually need in
> production.

BookShelf stores `100,000` new orders every day plus `500,000` book listings and cover images. If
you only multiply `orders × raw row size`, you will run out of disk space far earlier than planned.
You also need to know how much expensive RAM is enough to keep popular pages fast.

## Four parts of a storage estimate

> **Key idea:** Always include **metadata and indexes**, **retention years**, and **extra copies**
> for safety.

1. **Raw daily growth:** `Daily writes × average item size`.
2. **Metadata and index overhead (+20% to +50%):** Databases store extra bytes for row headers,
   timestamps, and lookup indexes. Add 20%–50% on top of raw fields.
3. **Retention period:** Multiply daily storage by `365 × years` (commonly 3 to 5 years).
4. **Safety copies (usually 3×):** Production databases keep multiple copies across machines so a
   dead disk never loses orders. Three copies multiply total disk space by `3×`.

| Cost driver | Typical multiplier | Why it exists |
|---|---|---|
| Indexes & row metadata | `1.2× – 1.5×` | Fast lookups by `user_id`, `order_id`, and `created_at` |
| Multi-year retention | `3 – 5 years` | Legal rules, receipts, and order history |
| Redundant copies | `3×` | Survive a dead server without losing paid orders |

## Sizing memory with the 80/20 rule

> **Key idea:** You rarely need to fit **all** data in RAM — only the **hot working set**.

> **Working set:** the active slice of data that users read or write frequently during a given
> period.

In most consumer apps, traffic is uneven: roughly **20% of items receive 80% of reads** (the Pareto
principle). Bestsellers and new releases get clicked all day, while ten-year-old out-of-print
titles rarely get opened.

> **You might think:** If BookShelf has 1 TB of data on disk, you need 1 TB of RAM to make it fast.
>
> **Actually:** Keeping just the hot 20% of active data in memory absorbs most reads at a tiny
> fraction of the cost.

## Storage tiering

> **Key idea:** Move older, rarely read data onto **cheaper storage tiers** instead of paying for
> fast SSDs forever.

> **Storage tiering:** placing data on different storage classes by age and access frequency —
> fast memory/SSDs for recent data, cheap archive storage for old records.

- **Hot (last 30 days):** active orders and popular books live in RAM and fast NVMe SSDs.
- **Warm (1–12 months):** recent order history stays on standard SSD or cloud object storage.
- **Cold (1+ years):** old tax archives and logs are compressed and moved to low-cost archive
  storage.

## Try it

Let's size 5-year disk storage and hot memory for **BookShelf**.

**Step 1. Estimate 5-year order database storage.**

```text
Assumptions:
- New orders/day:           100,000
- Average order + items:    1.5 KB raw + ~33% index overhead = 2 KB per order
- Retention:                5 years
- Redundant copies:         3 copies

Daily growth      = 100,000 × 2 KB       = 200 MB/day (0.2 GB/day)
Yearly growth     = 0.2 GB × 365         = 73 GB/year
5-year raw data   = 73 GB × 5            = 365 GB
With 3× copies    = 365 GB × 3           = 1,095 GB (≈ 1.1 TB)
```

**Step 2. Estimate book cover image storage.**

```text
Catalog size      = 500,000 books
Cover image size  = 200 KB average
Raw images        = 500,000 × 200 KB     = 100 GB
With 3× copies    = 100 GB × 3           = 300 GB (cloud object storage)
```

**Step 3. Size hot memory (RAM) for the catalog and active carts.**

```text
Hot catalog (top 20% of 500,000 books):
  100,000 books × 4 KB metadata          = 400 MB RAM

Active carts (2,000,000 daily carts):
  2,000,000 carts × 2 KB                 = 4 GB RAM

Total hot working set                    ≈ 4.4 GB RAM
Provisioned memory (with headroom)       = 16 GB RAM
```

**Result:** Five years of BookShelf orders (`~1.1 TB` across 3 copies) fit easily on modest SSD
drives. Cover images (`300 GB`) belong in object storage. The hot catalog plus active carts fit
comfortably in a `16 GB` memory tier.

## Common mistakes

- **Counting only raw JSON or text fields.** Primary keys, secondary indexes, and 3× copies often
  triple or quadruple raw storage estimates.
- **Storing images inside the order database.** Keeping `300 GB` of book covers inside order
  tables bloats backups and slows queries. Store files in object storage and save only the URL in
  the database.
- **Provisioning RAM with zero headroom.** Memory stores overhead, connection buffers, and spikes.
  Leave at least 2× headroom above your working set estimate.

## Recap

- Storage estimates combine daily writes, 20%–50% index overhead, retention years, and 3× copies.
- Separate structured database rows from large media files (store images in object storage).
- Size memory around the **hot working set** (often 20% of active data) plus comfortable headroom.
- Use **storage tiering** (hot, warm, cold) to keep multi-year costs under control.

**You have finished Chapter 2.** Next, Chapter 3 follows a BookShelf request across the internet
from raw network packets and name lookups to encryption and global edge servers.
