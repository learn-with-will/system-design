---
lesson: scaling-strategies
number: "7.1"
title: "Vertical and horizontal scaling"
next: { number: "7.2", title: "Stateless services and session storage" }
url: https://learn-with-will.github.io/system-design/lesson/scaling-strategies
---

# Script: Vertical and horizontal scaling

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Holiday traffic pushes one server to ==95%==

**Say:** BookShelf's catalog cache works well, yet during holiday sales its single API server hits 95 percent CPU. Now you face a choice: buy one bigger machine, or run several normal machines side by side.

**Show:** `HOLIDAY TRAFFIC` -> `BOOKSHELF API` (`Single server`, alert red) + Counter climbing to `95%` (`CPU utilization`), branching to `ONE BIGGER MACHINE` vs `SEVERAL NORMAL MACHINES`.

## Scene 2: Vertical scaling
*Source: Why you need it; Vertical versus horizontal scaling*

**Headline:** ==Vertical== scaling upgrades one bigger server

**Say:** Vertical scaling, or scaling up, upgrades one server with more CPU cores, RAM, or faster disks. Your app runs unchanged, keeping things simple until it hits a hard physical hardware limit.

**Show:** `SINGLE SERVER` (`App runs unchanged`) upgraded by three chips (`MORE CPU CORES`, `MORE RAM`, `FASTER DISKS`) capped by amber/red warning card `HARD HARDWARE LIMIT`.

## Scene 3: Horizontal scaling
*Source: Why you need it; Vertical versus horizontal scaling*

**Headline:** ==Horizontal== scaling spreads traffic across servers

**Say:** Horizontal scaling, or scaling out, spreads traffic across multiple smaller servers working together as a pool. Adding more servers removes the hardware ceiling and expands capacity linearly on standard cloud nodes.

**Show:** `TRAFFIC` fanning to a pool of identical `API SERVER` cards (`Standard cloud nodes`) + green chip `LINEAR EXPANSION · NO HARDWARE CEILING`.

## Scene 4: Trade-offs compared
*Source: Vertical versus horizontal scaling (comparison table)*

**Headline:** Compare ==cost==, faults, elasticity, and code

**Say:** Each choice carries trade-offs. Top-tier single machines cost a fortune, resize slowly, and one reboot takes the store offline. A server pool auto-scales in minutes and shrugs off one dead server, provided your app shares no local user state.

**Show:** Side-by-side comparison: Left `SCALE UP` (`Steep cost · Slow resize · One reboot = full outage · App unchanged`) vs Right `SCALE OUT` (`Linear cost · Auto-scales in minutes · One dead server barely felt · No local user state`).

## Scene 5: Elastic Kubernetes autoscaling
*Source: Vertical versus horizontal scaling (Kubernetes autoscaler rule)*

**Headline:** Auto-scale between ==3 and 30== replicas

**Say:** Cloud platforms adjust server counts automatically as traffic changes. BookShelf's Kubernetes autoscaler runs between 3 and 30 API replicas, triggering scale-out around 70 percent CPU to leave breathing room before queuing delays spike.

**Show:** `KUBERNETES HPA` (`bookshelf-api`) watching a CPU bar reaching `70% CPU` -> `REPLICA POOL` scaling `MIN 3 → MAX 30` + green chip `BREATHING ROOM BEFORE QUEUING SPIKES`.

## Scene 6: The vertical scaling myth
*Source: You might think / Actually*

**Headline:** Scale up ==first== when it is simple

**Say:** You might think vertical scaling is bad practice and every system should start distributed. Actually, scaling a single database vertically buys a small team years of simplicity. Scale up first when cheap and safe; scale out for fault tolerance or when you outgrow one box.

**Show:** Struck-through myth card `YOU MIGHT THINK: "Vertical scaling is bad practice"`; below: `SCALE UP FIRST` (`Larger cloud DB · Years of simplicity`) -> `SCALE OUT WHEN NEEDED` (`Fault tolerance · Outgrow one box`).

## Scene 7: The AKF Scale Cube
*Source: The AKF Scale Cube (key idea, intro)*

**Headline:** The ==AKF Scale Cube== maps three axes

**Say:** In The Art of Scalability, Martin Abbott and Michael Fisher organized scaling into the A-K-F Scale Cube. Systems grow along three distinct axes: cloning on X, splitting by feature on Y, and splitting by data on Z.

**Show:** `AKF SCALE CUBE` (`Abbott & Fisher · The Art of Scalability`) branching to `X-AXIS` (blue, `Horizontal cloning`), `Y-AXIS` (green, `Functional split`), and `Z-AXIS` (amber, `Data partitioning`).

## Scene 8: X-axis horizontal cloning
*Source: The AKF Scale Cube (X-axis)*

**Headline:** ==X-axis== clones servers behind a balancer

**Say:** The X-axis is horizontal cloning: run 4 or 40 identical copies of BookShelf behind a traffic balancer. It is cheap, fast, and fixes compute bottlenecks right away.

**Show:** `TRAFFIC BALANCER` -> 4 identical `BOOKSHELF` clone cards (`4 or 40 identical copies`) + green chip `CHEAP · FAST · FIXES COMPUTE BOTTLENECKS`.

## Scene 9: Y-axis functional split
*Source: The AKF Scale Cube (Y-axis)*

**Headline:** ==Y-axis== splits features into separate services

**Say:** The Y-axis is functional decomposition: separate Catalog, Checkout, and Search into independent services. Busy features scale on their own, and large teams ship without stepping on each other.

**Show:** `BOOKSHELF` splitting via green arrows to `CATALOG`, `CHECKOUT`, and `SEARCH` service cards + bottom chips `INDEPENDENT SCALING` and `TEAMS SHIP WITHOUT COLLISIONS`.

## Scene 10: Z-axis data partitioning
*Source: The AKF Scale Cube (Z-axis)*

**Headline:** ==Z-axis== shards data into isolated clusters

**Say:** The Z-axis is data partitioning, or sharding. Routing slices of customers or regions to separate clusters breaks single-database storage and write ceilings while shrinking outage impact.

**Show:** `ROUTER` (`By customer or region`) -> three isolated amber `DATABASE SHARD` cards + bottom chips `BREAKS STORAGE & WRITE CEILINGS` and `SHRINKS OUTAGE IMPACT`.

## Scene 11: Adoption order
*Source: The AKF Scale Cube (adoption order)*

**Headline:** Start on ==X==, then Y, then Z

**Say:** Start with the X-axis. Add Y-axis services only when team size or independent scaling demands it, and save Z-axis sharding for Chapter 9, when one database cannot keep up.

**Show:** Progressive 3-step ladder linked by arrows: `1. START: X-AXIS` (blue, `Clone servers`) -> `2. THEN: Y-AXIS` (green, `Team size or feature scale`) -> `3. LAST: Z-AXIS` (amber, `Single DB ceiling · Chapter 9`).

## Scene 12: Common mistakes
*Source: Common mistakes*

**Headline:** Three scaling ==mistakes== to avoid

**Say:** Avoid three mistakes. Splitting into Y-axis microservices or Z-axis shards too early adds network hops and distributed bugs. Putting a customer-facing API on one 64-core box means a reboot causes full downtime. And adding five app servers breaks logins and carts if sessions live in local memory.

**Show:** Three red x-badge rows pointing to consequences: `PREMATURE Y OR Z SPLIT` -> `Network hops & distributed bugs`; `ONE 64-CORE API BOX` -> `Hardware reboot = full downtime`; `5 SERVERS + LOCAL STATE` -> `Breaks logins and carts`.

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** You know the ==three axes== of scaling

**Say:** You now know the three axes of scaling. Next, lesson 7.2 shows how to make BookShelf's app servers interchangeable so any server can answer any request.

**Show:** Recap checklist ticks in (`SCALE UP: SIMPLE · SCALE OUT: RESILIENT`, `X CLONING · Y SERVICES · Z SHARDS`, `NO LOCAL STATE BEFORE SCALING OUT`), then end card `Next · 7.2 Stateless services and session storage` and `learn-with-will.github.io/system-design`.
