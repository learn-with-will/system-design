---
lesson: latency-and-throughput
number: "1.3"
title: "Latency, throughput and percentiles"
next: { number: "1.4", title: "Availability, SLIs and SLOs" }
url: https://learn-with-will.github.io/system-design/lesson/latency-and-throughput
---

# Script: Latency, throughput and percentiles

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** A fast average can ==hide== pain

**Say:** BookShelf's monitoring chart shows an average book-page load of forty milliseconds. The team thinks the site is blazing fast. Yet support tickets keep arriving: checkout froze for almost a full second.

**Show:** A MONITORING card shows 40 ms AVERAGE with a green check. Below it, red SUPPORT TICKET cards pop in: "Checkout froze for almost a full second!"

## Scene 2: Latency and throughput
*Source: Latency and throughput (key idea, definitions)*

**Headline:** Latency and ==throughput== measure different things

**Say:** To see what customers actually feel, start by telling latency and throughput apart. Latency is how long one request takes. Throughput is how many requests the system finishes per second.

**Show:** Two tall cards side by side: LATENCY ("How long one request takes", chips MS, S) and THROUGHPUT ("Work finished per second", chips RPS, QPS, MB/S).

## Scene 3: The highway
*Source: Latency and throughput (highway analogy)*

**Headline:** Sports car speed, or ==bus== capacity

**Say:** Think of a highway: a sports car gets two people across town in ten minutes, with low latency and low throughput. A city bus takes twenty-five minutes, but carries fifty people at once.

**Show:** Top lane: SPORTS CAR card moves across quickly (2 PEOPLE · 10 MIN, chips LOW LATENCY, LOW THROUGHPUT). Bottom lane: CITY BUS card moves slower (50 PEOPLE · 25 MIN, chips HIGHER LATENCY, HIGHER THROUGHPUT).

## Scene 4: Batching trade-off
*Source: Latency and throughput (batching table and closing paragraph)*

**Headline:** Batching trades ==latency== for throughput

**Say:** Software shows the same trade-off when you batch work. Saving one event takes two milliseconds at five hundred a second. Batch five thousand, and throughput jumps to ten thousand, while wait rises to five hundred milliseconds.

**Show:** Two rows from the lesson's batching table:
- 1 EVENT AT A TIME: ~2 ms latency | ~500 / sec throughput;
- BATCH OF 5,000: ~500 ms latency | ~10,000 / sec throughput.
A chip underneath: SHARE OVERHEAD, WAIT FOR THE BATCH.

## Scene 5: Little's Law
*Source: Concurrency and Little's Law (definition, formula, normal day)*

**Headline:** Slow queries make ==in-flight== work pile up

**Say:** Little's Law links throughput and latency to concurrency: the requests active at the exact same moment. At a thousand requests a second, a hundred-millisecond response means a hundred concurrent requests.

**Show:** Formula card: CONCURRENCY = THROUGHPUT × LATENCY. Below, a green normal-day row animates: 1,000 REQ/S × 0.1 S = 100 CONCURRENT REQUESTS.

## Scene 6: The pile-up
*Source: Concurrency and Little's Law (slow query, saturation)*

**Headline:** Ten times slower, ==ten== times the load

**Say:** When a slow query stretches latency ten times, to one second, the server holds a thousand open requests at once. Memory fills up, connection pools run dry, and waiting time explodes near full load.

**Show:** Latency ticks from 0.1 s to 1.0 s and turns red; CONCURRENT REQUESTS climbs from 100 to 1,000. Three red warning chips pop in: MEMORY FILLS, POOLS RUN DRY, QUEUES EXPLODE. A chip below: SCALE AT 65%–75% LOAD.

## Scene 7: Averages lie
*Source: Why averages lie: percentiles (ten-request example)*

**Headline:** The average matches ==nobody's== experience

**Say:** Averages bury slow outliers. Take ten BookShelf requests: nine finish in thirty milliseconds or less, while one customer waits eight hundred thirty-six. The average is a hundred milliseconds, matching nobody's real experience.

**Show:** Ten sorted timing pills: nine green (10 to 30 ms) and one tall red outlier (836 ms). A dashed line at 100 ms AVERAGE sits in empty space between them, tagged MATCHES NOBODY.

## Scene 8: Percentiles
*Source: Why averages lie: percentiles (median, definitions, table)*

**Headline:** Read ==percentiles== instead of averages

**Say:** Percentiles tell the truth. The median, p50, is nineteen milliseconds: half faster, half slower. Both p95 and p99 show tail latency, the slowest slice. A p99 of three hundred twenty milliseconds means one percent of requests take longer.

**Show:** Three cards light up in order:
- P50 MEDIAN ("19 ms · typical user", green);
- P95 ("1 in 20 slower · early warning", amber);
- P99 TAIL ("1 in 100 slower · e.g. 320 ms", red).

## Scene 9: Who feels p99
*Source: Why averages lie: percentiles (myth and truth)*

**Headline:** Your ==best== customers feel p99 most

**Say:** You might think only one percent of users feel p99. Actually, your best customers feel it most. A shopper with twenty items in their cart triggers heavier queries and dozens of clicks, making a slow hit almost certain.

**Show:** A myth card, YOU MIGHT THINK: "ONLY 1% OF USERS FEEL P99", gets struck through. Below, a SHOPPER card with 20 ITEMS IN CART and DOZENS OF CLICKS sends arrows into a red P99 TAIL card.

## Scene 10: Parallel calls
*Source: Tail latency amplification (key idea, homepage flow diagram)*

**Headline:** One slow call ==delays== the whole page

**Say:** Parallel calls make tail latency worse. BookShelf's homepage calls four services at once: account, catalog, pricing, and reviews. Three finish in twenty-five milliseconds or less, yet the customer waits eight hundred fifty for reviews.

**Show:** The lesson's flow diagram: HOMEPAGE REQUEST fans out to ACCOUNT CHECK (15 ms, green), BOOK CATALOG (20 ms, green), PRICING (25 ms, green), and REVIEWS (850 ms p99 spike, red). A counter locks at 850 MS WAIT.

## Scene 11: The brutal math
*Source: Tail latency amplification (50-call and 100-call math)*

**Headline:** Fan-out ==amplifies== the slow tail

**Say:** At larger scale, the math is brutal. If each call has a one percent chance of hitting its slow tail, fifty parallel calls hit it thirty-nine point five percent of the time. At a hundred calls, sixty-three point four percent do.

**Show:** Two counters step in: 50 PARALLEL CALLS → 39.5% SLOW (amber), and 100 PARALLEL CALLS → 63.4% SLOW (red). Underneath, a chip: TAIL LATENCY AMPLIFICATION.

## Scene 12: Common mistakes
*Source: Common mistakes (first and second items)*

**Headline:** Never ==average== p99 across servers

**Say:** Watch out for two common mistakes. Don't set speed goals using averages; write a percentile target like p99 under two hundred milliseconds. And never average p99 values across servers; combine raw latency histograms instead.

**Show:** Two struck-through mistake cards on the left ("AVG < 100 MS", "AVERAGE SERVER P99S") linked to green fixes on the right ("P99 < 200 MS", "COMBINE RAW HISTOGRAMS").

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** You can now read ==performance== numbers

**Say:** You can now read performance numbers accurately. Next, lesson 1.4 turns reliability into exact downtime budgets and measurable service targets.

**Show:** A quick recap list ticks in:
- LATENCY VS THROUGHPUT
- CONCURRENCY = THROUGHPUT × LATENCY
- MEASURE P50, P95, P99
- WATCH PARALLEL FAN-OUT

Then the end card: "Next: 1.4 Availability, SLIs and SLOs", the course logo and learn-with-will.github.io/system-design.
