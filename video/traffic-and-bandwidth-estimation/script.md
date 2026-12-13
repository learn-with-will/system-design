---
lesson: traffic-and-bandwidth-estimation
number: "2.2"
title: "Traffic and bandwidth estimation"
next: { number: "2.3", title: "Storage and memory estimation" }
url: https://learn-with-will.github.io/system-design/lesson/traffic-and-bandwidth-estimation
---

# Script: Traffic and bandwidth estimation

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Size servers for ==peak==, never average

**Say:** BookShelf has grown to ten million daily active users. Before adding servers or picking a hosting plan, you need to know how many requests hit per second and how much bandwidth they use.

**Show:** A BOOKSHELF card (10 million DAU) at the top branches to two outline question cards: REQUESTS PER SECOND ("How many hit the site?") and NETWORK BANDWIDTH ("How much do they consume?"). Bottom chip: ALWAYS SIZE FOR PEAK TRAFFIC.

## Scene 2: The four-step traffic formula
*Source: The four-step traffic formula (key idea, definition, flow diagram)*

**Headline:** Four steps from ==users== to bandwidth

**Say:** Daily active users counts distinct visitors on a given day. Every estimate follows four steps: start from users, count daily actions, find average and peak QPS, then compute bandwidth in bits per second.

**Show:** Top chip: DAU = DISTINCT USERS ON A GIVEN DAY. Below, four cards linked left to right with moving packets:
- 1. DAILY ACTIVE USERS (stated assumption);
- 2. DAILY OPERATIONS (DAU × actions per user);
- 3. AVERAGE & PEAK QPS (divide by 86,400, multiply by 2×–5×);
- 4. BANDWIDTH (peak QPS × payload × 8).

## Scene 3: Daily actions to average QPS
*Source: The four-step traffic formula (steps 1 and 2)*

**Headline:** Divide daily actions by ==86,400== seconds

**Say:** First, split reads like browsing from writes like placing orders. Divide by eighty-six thousand four hundred seconds in a day, or round to one hundred thousand for quick math within fifteen percent.

**Show:** Top row splits DAILY ACTIONS into READS (browsing, searching) and WRITES (placing orders, posting reviews). Bottom shows exact division (÷ 86,400 s, from 24 × 3,600) beside the mental-math shortcut (÷ 100,000 · 10^5 · within ~15%).

## Scene 4: Peak QPS and the average myth
*Source: The four-step traffic formula (step 3, myth and truth)*

**Headline:** Average load crashes every ==rush== hour

**Say:** You might think average QPS tells you how many servers to buy. Actually, servers sized for average crash every afternoon rush hour. Multiply average by two to three times daily, or five to ten times for flash sales.

**Show:** A struck-through myth card, YOU MIGHT THINK: "BUY SERVERS FOR AVERAGE QPS" (crashes every afternoon rush hour). Below, AVERAGE QPS branches to 2×–3× (normal daily peaks, amber) and 5×–10× (flash sales & viral events, red).

## Scene 5: Read-to-write ratio
*Source: Read-to-write ratio (key idea, table)*

**Headline:** Your ==read-to-write== ratio shapes the design

**Say:** The read-to-write ratio hints at your architecture. Read-heavy catalogs need fast memory copies and edge servers. Balanced chat apps need quick reads and writes, while write-heavy logs batch append-only writes.

**Show:** Three stacked rows lighting up in time:
- READ-HEAVY (50:1 to 2,000:1 · book catalog, news, URL shortener) → fast memory copies, extra read DBs, edge servers;
- BALANCED (5:1 to 10:1 · collaborative docs, chat apps) → fast database writes plus quick reads;
- WRITE-HEAVY (1:1 or more · click tracking, sensor logs) → append-only logs and batched writes.

## Scene 6: BookShelf assumptions
*Source: Try it (Step 1)*

**Headline:** Write your ==assumptions== out loud first

**Say:** Let's size BookShelf at ten million daily active users. Assume twenty page views per user, and one percent placing one order. Pages average fifty kilobytes, cover images two hundred, with three times read peak and five times flash-sale orders.

**Show:** Six assumption cards arranged in a clean 2×3 grid lighting up as spoken:
- 10,000,000 DAU (Daily Active Users);
- 20 READS / USER / DAY (Book-page views);
- 1% PLACE 1 ORDER (100,000 orders/day);
- 50 KB PAGE (HTML/JSON, no images);
- 200 KB COVER IMAGE (Book cover);
- 3× READ · 5× ORDER (Peak multipliers).

## Scene 7: BookShelf read QPS
*Source: Try it (Step 2, reads)*

**Headline:** Reads climb to ==7,000== peak QPS

**Say:** Ten million users times twenty views gives two hundred million daily reads. Divide by eighty-six thousand four hundred for 2,315 average QPS, or two thousand quickly. Times three hits about seven thousand peak reads per second.

**Show:** Top math chain: 10,000,000 × 20 = 200,000,000 READS/DAY → ÷ 86,400 = 2,315 AVG QPS (quick math ÷ 100,000 = 2,000) → × 3 PEAK. Below, a glowing teal counter climbs to 6,944 (~7,000 peak read QPS).

## Scene 8: BookShelf write QPS and ratio
*Source: Try it (Step 2, writes and read-to-write ratio)*

**Headline:** Only ==6== peak order writes per second

**Say:** One hundred thousand daily orders divided by eighty-six thousand four hundred is 1.16 average QPS. Times five for flash sales is 5.8, about six peak writes per second, making BookShelf two thousand to one read-heavy.

**Show:** Top math chain: 100,000 ORDERS/DAY → ÷ 86,400 = 1.16 AVG QPS → × 5 FLASH SALE → 5.8 QPS (~6 peak writes/s). Below, a ratio strip highlights 200,000,000 READS vs 100,000 WRITES with a glowing chip: 2,000 : 1 READ-HEAVY.

## Scene 9: Text-page egress bandwidth
*Source: The four-step traffic formula (step 4); Try it (Step 3, text pages)*

**Headline:** Multiply bytes by ==8== for bandwidth

**Say:** Now compute peak outgoing bandwidth for text pages alone. Multiply 6,944 peak requests per second by fifty kilobytes for 347.2 megabytes per second. Multiply by eight for bits, giving about 2.8 gigabits per second.

**Show:** Two-step calculation:
- 6,944 REQ/S × 50 KB = 347.2 MB/S;
- × 8 BITS PER BYTE = 2,778 Mbps → glowing 2.8 Gbps card (TEXT/JSON PAGES ONLY).

## Scene 10: Cover images change the picture
*Source: Try it (Step 3, cover images, Result)*

**Headline:** Cover images push traffic to ==11.1 Gbps==

**Say:** Serving two hundred kilobyte cover images yourself adds 1.39 gigabytes, or 11.1 gigabits per second. One database easily handles six writes, while heavy reads and image traffic call for a CDN and caching.

**Show:** Top comparison bars: TEXT PAGES (50 KB → 2.8 Gbps, cyan) vs COVER IMAGES (200 KB · 1.39 GB/s × 8 → 11.1 Gbps, red). Bottom architecture cards: ONE DATABASE (~6 peak writes/s, green) and CDN (CHAPTER 3) + CACHING (CHAPTER 6) (offload 11.1 Gbps & ~7,000 reads/s, teal).

## Scene 11: Hidden assumptions and lumped QPS
*Source: Common mistakes (first and third items)*

**Headline:** State ==assumptions==, split reads and writes

**Say:** Avoid two common estimation traps. Never hide assumptions, since different page sizes put two engineers five times apart. Never lump seven thousand reads and six writes into 7,006 QPS, hiding the workload.

**Show:** Two struck-through mistake cards on the left linked to green fixes on the right:
- HIDDEN ASSUMPTIONS (5× apart on page sizes) → WRITE ASSUMPTIONS AT TOP;
- "7,006 QPS" LUMPED (hides 2,000:1 ratio) → 7,000 READS · 6 WRITES.

## Scene 12: Skipping the times-eight conversion
*Source: Common mistakes (second and fourth items)*

**Headline:** Skipping times ==8== underestimates eightfold

**Say:** Never skip multiplying bytes by eight. Reporting 347 megabytes per second as 347 megabits per second underestimates your network eightfold. Always plan for three to five times peak, not the 24-hour average.

**Show:** Top: struck-through "347 MB/S = 347 Mbps" (red) with amber chip 8× UNDERESTIMATE → green 347 MB/S × 8 ≈ 2.8 Gbps. Bottom: struck-through 24-HOUR AVERAGE → green 3×–5× PEAK HEADROOM (daily highs & holiday sales).

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** You can now size ==traffic== and bandwidth

**Say:** You can now size traffic and bandwidth. Next, lesson 2.3 estimates multi-year disk storage and memory needs for BookShelf.

**Show:** A quick recap list ticks in:
- DIVIDE DAILY ACTIONS BY 86,400 (OR 100,000)
- MULTIPLY BY 2×–5× FOR PEAK TRAFFIC
- SEPARATE READ QPS FROM WRITE QPS
- PEAK QPS × PAYLOAD × 8 = BANDWIDTH

Then the end card: "Next · 2.3 Storage and memory estimation", the course logo and learn-with-will.github.io/system-design.
