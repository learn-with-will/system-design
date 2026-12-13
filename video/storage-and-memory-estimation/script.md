---
lesson: storage-and-memory-estimation
number: "2.3"
title: "Storage and memory estimation"
next: { number: "3.1", title: "IP packets, TCP and UDP" }
url: https://learn-with-will.github.io/system-design/lesson/storage-and-memory-estimation
---

# Script: Storage and memory estimation

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Raw data is ==less than half== the disk

**Say:** BookShelf stores one hundred thousand new orders every day, plus five hundred thousand books and cover images. Count only raw row size, and you will run out of disk space far earlier than planned.

**Show:** A BOOKSHELF card at the top branches to two cards: 100,000 ORDERS / DAY and 500,000 BOOKS & COVERS. Below, a struck-through ORDERS × RAW ROW SIZE card warns DISK FULL EARLY.

## Scene 2: Disk and memory
*Source: Why you need it (key idea, closing paragraph)*

**Headline:** Size both ==multi-year== disk and hot memory

**Say:** Raw user data is often less than half of the disk space you need in production. You also need to know how much expensive RAM keeps popular pages fast.

**Show:** Two cards side by side: DISK STORAGE (Raw data < 50% of total, chip MULTI-YEAR CAPACITY) and HOT MEMORY · RAM (Keep popular pages fast, chip EXPENSIVE RAM).

## Scene 3: Growth and overhead
*Source: Four parts of a storage estimate (key idea, items 1 and 2, table)*

**Headline:** Start with ==raw== growth plus index overhead

**Say:** A storage estimate has four parts. First, daily writes times item size gives raw daily growth. Second, add twenty to fifty percent for row headers, timestamps, and lookup indexes.

**Show:** Top row of a 4-part grid lights up: 1. RAW DAILY GROWTH (Daily writes × average item size) and 2. METADATA & INDEXES (+20% to +50% · 1.2×–1.5×, sub Headers, timestamps, lookup indexes).

## Scene 4: Retention and safety copies
*Source: Four parts of a storage estimate (items 3 and 4, table); Common mistakes (first item)*

**Headline:** Add ==retention== years and three safety copies

**Say:** Third, multiply by three hundred sixty-five times three to five retention years for legal rules and receipts. Fourth, multiply by three copies so a dead disk never loses orders, often tripling or quadrupling raw estimates.

**Show:** Keeps Parts 1 and 2 on top and brings in the bottom row: 3. RETENTION PERIOD (× 365 × 3–5 years · receipts & legal rules) and 4. SAFETY COPIES (× 3 copies · survive a dead server), plus amber chip OFTEN 3×–4× RAW DATA.

## Scene 5: The 80/20 rule for RAM
*Source: Sizing memory with the 80/20 rule (key idea, definition, paragraph 1)*

**Headline:** Fit only the ==hot== working set in RAM

**Say:** You rarely need all data in RAM, only the hot working set read or written frequently. Roughly twenty percent of items get eighty percent of reads, while ten-year-old titles rarely open.

**Show:** A split diagram: 20% HOT WORKING SET (Bestsellers & new releases) feeds an 80% OF READS bar into RAM; below, muted 10-YEAR-OLD TITLES stay on disk. Chip: 80/20 RULE · PARETO PRINCIPLE.

## Scene 6: The 1 TB RAM myth
*Source: Sizing memory with the 80/20 rule (myth and truth)*

**Headline:** One terabyte on disk needs ==far less== RAM

**Say:** You might think one terabyte on disk needs one terabyte of RAM to stay fast. Actually, keeping the hot twenty percent of active data in memory absorbs most reads at a tiny fraction of the cost.

**Show:** A myth card, YOU MIGHT THINK: 1 TB ON DISK → 1 TB OF RAM, gets struck through. Below, 1 TB ON DISK links to HOT 20% IN RAM (green, check badge) with chip MOST READS · TINY FRACTION OF COST.

## Scene 7: Storage tiering
*Source: Storage tiering (key idea, definition, hot/warm/cold bullets)*

**Headline:** Move older data onto ==cheaper== storage tiers

**Say:** Storage tiering sorts data by age instead of paying for fast SSDs forever. Hot data under thirty days lives in RAM and fast SSDs. Warm history from one to twelve months uses standard SSD or object storage, and cold archives past one year move to cheap storage.

**Show:** Three tiered rows stepping down:
- HOT · LAST 30 DAYS → RAM & NVMe SSD (Active orders & popular books);
- WARM · 1–12 MONTHS → Standard SSD / Object storage (Recent order history);
- COLD · 1+ YEARS → Low-cost archive (Compressed tax archives & logs).

## Scene 8: Sizing BookShelf orders
*Source: Try it (Step 1)*

**Headline:** Size five years of ==BookShelf== orders

**Say:** Now let's size BookShelf's orders. One hundred thousand daily orders at one point five kilobytes raw plus thirty-three percent index overhead equal two kilobytes each: two hundred megabytes a day, or seventy-three gigabytes a year.

**Show:** Math flow: 1.5 KB RAW + ~33% INDEX → 2 KB / ORDER; 100,000 ORDERS/DAY × 2 KB = 200 MB / DAY (0.2 GB) → × 365 = 73 GB / YEAR.

## Scene 9: Five years and three copies
*Source: Try it (Step 1, Result)*

**Headline:** Five years and three copies reach ==1.1 TB==

**Say:** Five years of orders grow to three hundred sixty-five gigabytes. Three copies multiply that to one thousand ninety-five gigabytes, about one point one terabytes, fitting easily on modest SSD drives.

**Show:** Equation strip: 73 GB/YR × 5 YEARS = 365 GB → × 3 COPIES = 1,095 GB → glowing ≈ 1.1 TB card (Fits easily on modest SSD drives, check badge).

## Scene 10: Book cover images
*Source: Try it (Step 2); Common mistakes (second item)*

**Headline:** Keep ==300 GB== of covers in object storage

**Say:** Five hundred thousand covers at two hundred kilobytes each need one hundred gigabytes raw, or three hundred gigabytes with three copies. Storing images in order tables bloats backups and slows queries, so use object storage and save only the URL.

**Show:** Top math: 500,000 BOOKS × 200 KB = 100 GB → × 3 COPIES = 300 GB. Below: OBJECT STORAGE (300 GB covers) linked by URL ONLY to ORDER DATABASE, plus struck-through IMAGES IN ORDER TABLES · BLOATS BACKUPS.

## Scene 11: Sizing hot memory
*Source: Try it (Step 3)*

**Headline:** Size hot RAM for ==catalog== and carts

**Say:** Now size BookShelf's hot memory. The top twenty percent is one hundred thousand books at four kilobytes of metadata, or four hundred megabytes. Add two million active carts at two kilobytes, taking four gigabytes, totaling four point four gigabytes.

**Show:** Two cards added together: HOT CATALOG · TOP 20% (100,000 × 4 KB = 400 MB) + ACTIVE CARTS (2,000,000 × 2 KB = 4 GB) → ≈ 4.4 GB WORKING SET.

## Scene 12: Leave RAM headroom
*Source: Try it (Step 3, Result); Common mistakes (third item)*

**Headline:** Leave at least ==2×== RAM headroom

**Say:** Never provision RAM with zero headroom. Memory holds overhead, connection buffers, and spikes. Leave at least two times headroom above your working set, so BookShelf provisions sixteen gigabytes of RAM.

**Show:** Struck-through ZERO HEADROOM card at top. Below, a 16 GB PROVISIONED RAM card showing 4.4 GB WORKING SET plus ≥ 2× HEADROOM (Overhead · connection buffers · spikes, green check badge).

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** You have finished ==Chapter 2==

**Say:** You have finished Chapter 2. Next, Chapter 3 starts with lesson 3.1, IP packets, TCP and UDP, following a BookShelf request across the internet from network packets and name lookups to encryption and edge servers.

**Show:** A quick recap list ticks in:
- RAW + 20–50% INDEXES + YEARS + 3× COPIES
- IMAGES IN OBJECT STORAGE
- HOT 20% IN RAM + ≥ 2× HEADROOM
- HOT · WARM · COLD TIERING

Then the end card: "Next · 3.1 IP packets, TCP and UDP", the course logo and learn-with-will.github.io/system-design.
