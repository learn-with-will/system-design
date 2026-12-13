---
lesson: units-and-latency-numbers
number: "2.1"
title: "Data units and latency numbers"
next: { number: "2.2", title: "Traffic and bandwidth estimation" }
url: https://learn-with-will.github.io/system-design/lesson/units-and-latency-numbers
---

# Script: Data units and latency numbers

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Spot ==impossible== designs in two minutes

**Say:** Before buying servers for BookShelf, you need quick answers. Will five years of orders fit on one hard drive? Can one network link handle a holiday sale?

**Show:** A BOOKSHELF card at the top branches to two question cards: "5 years of orders on 1 hard drive?" and "1 network link for a holiday sale?".

## Scene 2: Two simple rulers
*Source: Why you need it (key idea, definition)*

**Headline:** Two rulers for ==rough== math

**Say:** Rough mental math spots impossible designs in two minutes, not after two months of coding. Back-of-the-envelope estimation uses rounded assumptions and two rulers: powers of two and latency numbers.

**Show:** A green 2 MINUTES chip beats a struck-through red 2 MONTHS OF CODING card. Below, two ruler cards slide in side by side: POWERS OF TWO and LATENCY NUMBERS.

## Scene 3: Powers of two
*Source: Powers of two and data units (key idea, intro)*

**Headline:** Ten powers of two equal one ==thousand==

**Say:** Computers count in powers of two, while humans count in tens. Every ten powers of two is roughly one thousand, making sizing math fast.

**Show:** Two labels above: BINARY (computers) and DECIMAL (humans). Between them, a glowing equation card: 2^10 = 1,024 ≈ 10^3 (one thousand).

## Scene 4: The sizing ladder
*Source: Powers of two and data units (table)*

**Headline:** Climb the ladder from ==kilobytes== to terabytes

**Say:** Two to the ten is a kilobyte, one short book review. Two to the twenty is a megabyte, a few cover images. Thirty is a gigabyte, and forty is a terabyte holding years of orders.

**Show:** Four stacked rows light up in time:
- 2^10 ≈ 1 KB: short book review;
- 2^20 ≈ 1 MB: handful of cover images;
- 2^30 ≈ 1 GB: small server memory (16–64 GB);
- 2^40 ≈ 1 TB: fast SSD holding years of orders.

## Scene 5: Sizing reviews in seconds
*Source: Powers of two and data units (worked example); Common mistakes (second item)*

**Headline:** Multiply powers, skip ==false== precision

**Say:** Say BookShelf stores ten million reviews at one kilobyte each. Multiply ten to the seven by ten to the three to get ten gigabytes. Chasing exact binary digits only slows you down.

**Show:** A clean math strip: 10^7 ROWS × 10^3 BYTES = 10^10 BYTES → glowing 10 GB card. Below, a struck-through 1,048,576 card labelled FALSE PRECISION.

## Scene 6: Bits versus bytes
*Source: Bits versus bytes (key idea, definition)*

**Headline:** Storage uses bytes, networks use ==bits==

**Say:** Next, watch the classic unit trap: storage uses bytes, while network bandwidth uses bits per second. One byte is eight bits. Mixing them up makes your estimate off by eight times.

**Show:** Two cards side by side: STORAGE (Bytes · B) and NETWORK BANDWIDTH (Bits/sec · Mbps, Gbps). Below, 8 small bit tiles group into 1 BYTE, followed by an amber warning chip: 8× OFF.

## Scene 7: The one-gigabit myth
*Source: Bits versus bytes (myth and truth, first example)*

**Headline:** One gigabit does not move ==one== gigabyte

**Say:** You might think a one gigabit link transfers a one gigabyte file in one second. Actually, one gigabyte is eight gigabits, so it takes at least eight seconds, at one hundred twenty-five megabytes a second.

**Show:** A myth card, YOU MIGHT THINK: 1 GB IN 1 SECOND, gets struck through. Below, 1 GB = 8 GIGABITS travels across a 1 Gbps link (chip: 125 MB/s) while a timer counter climbs to 8 SECONDS.

## Scene 8: Hardware speed jumps
*Source: Latency numbers every engineer should know (key idea, intro)*

**Headline:** Hardware speeds jump by ==a thousand==

**Say:** Your second ruler is Jeff Dean's latency table of rough hardware speeds. Memory is roughly a thousand times faster than an SSD, and an SSD is a thousand times faster than crossing an ocean.

**Show:** Three cards left to right with ~1,000× arrows between them: RAM (~100 ns, green) → SSD (~10–100 µs, amber) → CROSS-OCEAN (~150 ms, red).

## Scene 9: Stretch one nanosecond
*Source: Latency numbers every engineer should know (table, first three rows)*

**Headline:** Stretch one nanosecond to ==one== second

**Say:** Nanoseconds feel abstract until you stretch one nanosecond into one second. At that scale, a CPU cache read is less than a heartbeat, main memory is under two minutes, and an SSD takes hours to a day.

**Show:** A scale header: IF 1 NS = 1 SECOND. Three horizontal rows light up in time:
- CPU L1 CACHE (~0.5–1 ns) → Less than a heartbeat;
- MAIN MEMORY / RAM (~100 ns) → Under 2 minutes;
- SSD RANDOM READ (~10–100 µs) → Hours to a full day.

## Scene 10: From data center to ocean
*Source: Latency numbers every engineer should know (table, last three rows)*

**Headline:** Across an ocean feels like ==five== years

**Say:** Keep stretching that scale. A round trip in the same data center takes almost six days. A hard drive seek takes months, and a round trip across an ocean stretches to nearly five years.

**Show:** Three wider rows continuing the same scale, shifting from cyan to amber to red:
- SAME DATA CENTER (~0.5 ms) → Almost 6 days;
- HDD SEEK (~5–10 ms) → 2 to 4 months;
- CROSS-OCEAN US ↔ EUROPE (~150 ms) → Nearly 5 years.

## Scene 11: Physics sets the floor
*Source: Latency numbers every engineer should know (physical fact 1)*

**Headline:** Light in fiber sets a ==hard== floor

**Say:** You cannot optimize away physics. Light moves at two hundred thousand kilometers a second in fiber glass. A fifteen thousand kilometer round trip takes seventy-five milliseconds before routers touch the data.

**Show:** US and EUROPE cards linked by a fiber line (15,000 km round trip). A light pulse travels across and back; a chip shows ~200,000 km/s IN FIBER and a counter ticks to 75 ms (BEFORE ROUTERS).

## Scene 12: Chaining calls and sequential reads
*Source: Latency numbers every engineer should know (physical facts 1 and 2)*

**Headline:** Ten ocean trips lock in ==1.5 seconds==

**Say:** So ten sequential cross-ocean calls cannot finish under one and a half seconds. And reading one megabyte in a smooth sequential chunk beats jumping for a hundred scattered pieces.

**Show:** Top: 10 chained hops between US and EUROPE drive a red counter to 1.5 s. Bottom: ONE 1 MB CHUNK (smooth green bar) beats 100 SCATTERED PIECES (jagged amber hops).

## Scene 13: Gaps, not exact guarantees
*Source: Common mistakes (third item)*

**Headline:** Focus on the ==gaps==, not exact numbers

**Say:** One last mistake: treating latency numbers as fixed guarantees. Hardware shifts across cloud generations. Focus on the ten to a thousand times gaps between RAM, disk, and network.

**Show:** A struck-through EXACT GUARANTEE card, replaced by a stepped ladder highlighting 10×–1,000× GAPS across RAM, SSD, LOCAL NETWORK, and CROSS-OCEAN.

## Scene 14: Close
*Source: Recap; closing line*

**Headline:** You now have the ==rulers== for sizing

**Say:** You now have the mental rulers for sizing. Next, lesson 2.2 uses them to estimate BookShelf's request rate and network bandwidth.

**Show:** A quick recap list ticks in:
- 2^10 ≈ 10^3 FOR FAST SIZING
- 1 BYTE = 8 BITS
- RAM ≪ SSD ≪ DATA CENTER ≪ OCEAN

Then the end card: "Next · 2.2 Traffic and bandwidth estimation", the course logo and learn-with-will.github.io/system-design.
