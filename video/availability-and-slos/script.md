---
lesson: availability-and-slos
number: "1.4"
title: "Availability, SLIs and SLOs"
next: { number: "2.1", title: "Data units and latency numbers" }
url: https://learn-with-will.github.io/system-design/lesson/availability-and-slos
---

# Script: Availability, SLIs and SLOs

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** ==100%== uptime is the wrong target

**Say:** BookShelf's executives ask: can we make checkout one hundred percent available? Nothing on the internet stays up one hundred percent of the time. Networks drop packets, data centers lose power, and updates occasionally go wrong.

**Show:** An EXECUTIVES card with a speech bubble: "100% checkout uptime?" Below it, three red fault cards pop in as named: DROPPED PACKETS, POWER LOSS, BAD UPDATES.

## Scene 2: Budget for failure
*Source: Why you need it (key idea, closing paragraphs)*

**Headline:** Pick a target and ==budget== for failure

**Say:** Chasing that last fraction costs a fortune and freezes new features. Instead, smart teams pick a realistic target and manage a budget for failure with availability nines and Google's SRE framework.

**Show:** A struck-through 100% TARGET card tagged COSTS A FORTUNE and FREEZES FEATURES. Beside it, a teal REALISTIC TARGET card links to AVAILABILITY NINES and GOOGLE SRE FRAMEWORK.

## Scene 3: Measuring availability
*Source: Availability and the nines (definition, formula, request-based availability)*

**Headline:** Measure ==valid== requests, not server pings

**Say:** Availability is the share of time, or valid requests, that succeed. In time form, divide uptime by uptime plus downtime. For web services, counting successful requests over valid requests reflects user experience far better than a ping.

**Show:** Two formula cards side by side: TIME-BASED ("UPTIME / (UPTIME + DOWNTIME)", slate) and REQUEST-BASED ("SUCCESSFUL / TOTAL VALID REQUESTS", green, tagged BETTER FOR WEB), with a struck-through PING CHECK chip.

## Scene 4: The nines ladder
*Source: Availability and the nines (key idea, nines table)*

**Headline:** Every extra nine cuts downtime ==tenfold==

**Say:** Every extra nine cuts downtime tenfold and demands a stronger architecture. Two nines allows three point six five days a year. Three nines gives eight point seven seven hours, four nines fifty-two point six minutes, and five nines five point two six minutes.

**Show:** Four stacked tier rows stepping down 10× each:
- 99% (TWO NINES): 3.65 days / yr · single server;
- 99.9% (THREE NINES): 8.77 hours / yr · auto health checks;
- 99.99% (FOUR NINES): 52.6 min / yr · multi-zone redundancy;
- 99.999% (FIVE NINES): 5.26 min / yr · multi-region failover.

## Scene 5: The 0.09% myth
*Source: Availability and the nines (myth and truth)*

**Headline:** Moving one ==nine== is never tiny

**Say:** You might think three nines to four nines is a tiny zero point zero nine percent gain. Actually, it cuts yearly downtime tenfold, to fifty-two point six minutes. One ten-minute bad deploy uses almost a fifth of your year.

**Show:** A myth card, YOU MIGHT THINK: "99.9% → 99.99% IS JUST +0.09%", gets struck through. Below, 8.77 HOURS/YR drops to 52.6 MIN/YR, and a red 10 MIN BAD DEPLOY slice fills nearly a fifth of the bar.

## Scene 6: SLI, SLO, and SLA
*Source: SLIs, SLOs, SLAs and error budgets (key idea, definitions)*

**Headline:** ==SLI== measures, SLO targets, SLA promises

**Say:** An SLI measures user behavior, like checkout succeeding without errors under three hundred milliseconds. An SLO sets your internal target, like ninety-nine point nine percent over thirty days. An SLA is your customer contract, with penalties or credits.

**Show:** Three cards appear in a row, linked left to right:
- SLI ("Measures reality" · chip: < 300 MS, NO 5XX);
- SLO ("Internal goal" · chip: 99.9% / 30 DAYS);
- SLA ("Legal promise" · chip: PENALTIES OR CREDITS).

## Scene 7: Keep a buffer
*Source: SLIs, SLOs, SLAs and error budgets (SLA vs SLO); Common mistakes (second item)*

**Headline:** Set your ==SLA== looser than your SLO

**Say:** Always set your SLA looser than your internal SLO, like ninety-nine point five percent versus ninety-nine point nine. That buffer lets your team fix trouble before breaking a customer contract.

**Show:** Two threshold lines on a reliability scale: internal SLO at 99.9% (teal) above external SLA at 99.5% (amber), with a shaded SAFETY BUFFER zone labeled FIX TROUBLE HERE before CONTRACT BREACH.

## Scene 8: The error budget
*Source: SLIs, SLOs, SLAs and error budgets (error budget); Try it (Step 1)*

**Headline:** Your SLO creates an ==error budget==

**Say:** Your error budget is the failure your SLO permits: one hundred percent minus the SLO. At ninety-nine point nine percent, thirty days allow forty-three point two minutes of downtime, or one thousand bad requests per million.

**Show:** Formula card: ERROR BUDGET = 100% − SLO (0.1%). Below it, BookShelf's 30-day budget splits into two result cards: 43.2 MINUTES DOWNTIME and 1,000 BAD REQUESTS / 1M.

## Scene 9: Budget governs releases
*Source: SLIs, SLOs, SLAs and error budgets (flow diagram and closing paragraph)*

**Headline:** Error budgets govern ==release== pace

**Say:** The error budget turns reliability into a clear rule. With over half left, ship features normally; below twenty percent, review risky changes. When it hits zero, pause launches and fix reliability.

**Show:** The lesson's three-branch flow from 30-DAY ERROR BUDGET:
- HEALTHY (> 50% LEFT, green): Ship features normally;
- RUNNING LOW (< 20% LEFT, amber): Extra review on risky changes;
- EXHAUSTED (0% LEFT, red): Pause launches, fix reliability.

## Scene 10: Serial dependencies
*Source: Try it (Step 2); Recap*

**Headline:** Serial dependencies ==multiply== downward

**Say:** Suppose checkout calls Inventory, Payment, and Order storage in series, each at ninety-nine point nine percent. Multiply them together, and composite availability drops to ninety-nine point seven percent: three times more downtime.

**Show:** Three cards in series: INVENTORY (99.9%) → PAYMENT (99.9%) → ORDER STORAGE (99.9%). Below, the equation `0.999 × 0.999 × 0.999 = 99.7%` turns red with chip `26.27 H/YR (3× MORE DOWNTIME)`.

## Scene 11: Protect critical paths
*Source: Try it (Step 2); Common mistakes (first and fourth items)*

**Headline:** Add ==redundancy== or fallbacks on critical paths

**Say:** To hit ninety-nine point nine percent overall, critical dependencies need higher availability or a fallback path. Never set a one hundred percent SLO: zero budget means one dropped packet blocks every release.

**Show:** Top: CRITICAL DEPENDENCY links to two green cards, HIGHER AVAILABILITY and FALLBACK PATH. Bottom: struck-through 100% SLO card linked to ZERO BUDGET → EVERY RELEASE BLOCKED.

## Scene 12: Alert on user pain
*Source: Try it (Step 3); Common mistakes (third item)*

**Headline:** Alert on ==burn rate==, not raw CPU

**Say:** Page on error-budget burn rate, not raw CPU spikes. A server at ninety percent CPU serving fast two hundred responses is not an outage. A server at five percent CPU returning five hundred errors is.

**Show:** Two server cards compared: `90% CPU · FAST 200 OK` (green, tagged NOT AN OUTAGE) vs `5% CPU · 500 ERRORS` (red, tagged REAL OUTAGE). Below, a teal chip: PAGE ON FAST BUDGET BURN.

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** You have finished ==Chapter 1==

**Say:** You have finished Chapter 1. Next, Chapter 2 begins with lesson 2.1, Data units and latency numbers, on back-of-the-envelope estimation to size traffic, storage, and memory before coding.

**Show:** A quick recap list ticks in:
- EACH NINE CUTS DOWNTIME 10×
- SLI, SLO, SLA & ERROR BUDGET
- SERIAL DEPENDENCIES MULTIPLY DOWN
- PAGE ON USER-FACING BURN RATE

Then the end card: "Next: 2.1 Data units and latency numbers", the course logo and learn-with-will.github.io/system-design.
