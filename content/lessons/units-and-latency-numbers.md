---
slug: units-and-latency-numbers
title: "Data units and latency numbers"
topic: estimation
kind: concept
summary: "Use powers of two for quick size math, convert bits to bytes, and compare hardware and network speeds by order of magnitude."
goal: "Convert data units using powers of two, convert between bits and bytes, and compare memory, disk, and network latencies."
requires: [latency-and-throughput]
youtube: rPOxiba5sJY
youtubeLength: "2:59"
aliases: [powers-of-two-and-data-units, latency-numbers-every-engineer-should-know]
tags: [estimation, units, latency, hardware, powers-of-two]
related: [traffic-and-bandwidth-estimation, storage-and-memory-estimation, caching-fundamentals]
---
## Why you need it

> **Key idea:** Rough mental math lets you spot **impossible designs** in two minutes instead of
> after two months of coding.

Before buying servers for BookShelf, you need quick answers to basic questions. Will five years of
orders fit on one hard drive? Can one network link handle a holiday sale? Why is reading from
memory so much faster than reading across an ocean?

You do not need exact numbers to answer these. You need **back-of-the-envelope estimation** built
on two simple rulers: powers of two and order-of-magnitude latency numbers.

> **Back-of-the-envelope estimation:** a quick, rough calculation using rounded assumptions to check
> whether a design fits real hardware limits.

## Powers of two and data units

> **Key idea:** Every **ten powers of two** (`2^10`) is roughly **one thousand** (`10^3`).

Computers count in binary (`2^n`), while humans and disk labels count in decimal (`10^n`). The two
stay close enough for fast sizing math:

| Power of 2 | Exact value | Quick decimal shortcut | Unit | Everyday BookShelf example |
|---|---|---|---|---|
| `2^10` | `1,024` | `10^3` (thousand) | 1 KB / KiB | One short book review (~1 KB) |
| `2^20` | `1,048,576` | `10^6` (million) | 1 MB / MiB | A handful of cover images (~1 MB) |
| `2^30` | `1,073,741,824` | `10^9` (billion) | 1 GB / GiB | A small server's memory (16–64 GB) |
| `2^40` | `1,099,511,627,776` | `10^12` (trillion) | 1 TB / TiB | A fast SSD holding years of orders |
| `2^50` | `1,125,899,906,842,624` | `10^15` (quadrillion) | 1 PB / PiB | A huge company's analytics archive |

Notice how fast this makes sizing. Suppose BookShelf stores `10 million` (`10^7`) review rows at
`1 KB` (`10^3` bytes) each:

```text
10^7 rows × 10^3 bytes = 10^10 bytes = 10 GB
```

One quick note on prefixes: disk makers sell drives in decimal (`1 TB = 10^12 bytes`), while many
operating systems report binary (`1 TiB = 2^40 bytes`). That is why a brand-new "1 TB" drive shows
up as about `931 GiB` on your computer.

## Bits versus bytes

> **Key idea:** Storage uses **bytes (`B`)**, while network speed uses **bits (`b`)** — and
> **1 byte = 8 bits**.

> **Bandwidth:** the maximum amount of data a network link can move per second, usually written in
> megabits per second (Mbps) or gigabits per second (Gbps).

Mixing up bits and bytes makes your network estimate off by **8×**.

- A `1 Gbps` network card moves at most `1,000 / 8 = 125 MB/s` of raw data.
- Sending `250 MB/s` of book pages needs at least `250 × 8 = 2,000 Mbps = 2 Gbps` of network
  capacity.

> **You might think:** A 1 Gbps link can transfer a 1 GB file in one second.
>
> **Actually:** Because `1 GB` is `8 gigabits`, a `1 Gbps` link takes **at least 8 seconds** to
> move a `1 GB` file (and slightly longer with network headers).

## Latency numbers every engineer should know

> **Key idea:** Reading from memory is roughly **1,000× faster** than an SSD, and an SSD is roughly
> **1,000× faster** than a cross-ocean network trip.

Google engineer Jeff Dean popularized a table of rough hardware speeds ("Latency Numbers Every
Programmer Should Know"). Hardware improves every few years, so treat these figures as
**approximate orders of magnitude**, not fixed specs:

| Operation | Approximate latency | If 1 ns were 1 second |
|---|---|---|
| CPU L1 cache read | ~0.5–1 ns | Less than a heartbeat |
| Main memory (RAM) read | ~100 ns | Under 2 minutes |
| SSD random read | ~10–100 µs | A few hours to a full day |
| Round trip in the same data center | ~0.5 ms (500 µs) | Almost 6 days |
| Mechanical hard drive (HDD) seek | ~5–10 ms | 2 to 4 months |
| Round trip across an ocean (US ↔ Europe) | ~150 ms | Nearly 5 years |

Two physical facts follow straight from this table:

1. **Avoid long-distance round trips.** Light moves at ~`200,000 km/s` inside fiber-optic glass
   (slower than `300,000 km/s` in vacuum). A `15,000 km` round trip takes ~`75 ms` for the light
   alone, before routers even touch the data. Ten sequential cross-ocean calls cannot finish under
   `1.5 seconds`.
2. **Sequential reads beat random reads.** Reading `1 MB` in one smooth chunk from memory or an SSD
   is far faster than jumping around for a hundred tiny scattered pieces.

## Common mistakes

- **Forgetting the factor of 8 between bits and bytes.** Always multiply `MB/s` by `8` to get
  `Mbps`, and divide `Gbps` by `8` to get `GB/s`.
- **Chasing exact digits during rough sizing.** Using `1,048,576` instead of `1,000,000` slows you
  down and adds false precision to rough estimates.
- **Treating latency numbers as exact guarantees.** They shift across cloud hardware generations;
  focus on the 10×–1,000× gaps between RAM, SSD, local network, and cross-ocean calls.

## Recap

- Every `2^10` is roughly `10^3`: `2^10 ≈ 1K`, `2^20 ≈ 1M`, `2^30 ≈ 1G`, `2^40 ≈ 1T`.
- Storage is measured in **bytes (`B`)**, network bandwidth in **bits (`b`)**, and `1 B = 8 b`.
- Approximate hardware latencies jump by orders of magnitude: RAM (~100 ns) ≪ SSD (~10–100 µs) ≪
  same data center (~0.5 ms) ≪ cross-ocean (~150 ms).
- Physics caps cross-ocean speed, so avoid chaining many distant network calls in one request.

**You now have the mental rulers for sizing.** Next, lesson 2.2 uses them to estimate BookShelf's
request rate and network bandwidth.
