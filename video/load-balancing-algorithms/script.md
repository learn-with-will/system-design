---
lesson: load-balancing-algorithms
number: "7.4"
title: "Load balancing algorithms"
next: { number: "7.5", title: "Reverse proxies, TLS termination and health checks" }
url: https://learn-with-will.github.io/system-design/lesson/load-balancing-algorithms
---

# Script: Load balancing algorithms

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** The wrong algorithm ==overloads== one server

**Say:** A BookShelf request reaches your load balancer with four healthy API servers waiting. Picking the wrong algorithm can overload one struggling server while three healthy servers sit half idle. Hardware and request durations decide.

**Show:** `LOAD BALANCER` fanning to four `API SERVER` cards: Server 1 turns red/overloaded (`Struggling · Overloaded`), while Servers 2, 3, and 4 stay dimmed (`Healthy · Half idle`). Bottom chip: `HARDWARE & REQUEST DURATIONS DECIDE`.

## Scene 2: Round Robin
*Source: Five core algorithms (1. Round Robin), comparison table*

**Headline:** ==Round Robin== takes turns in order

**Say:** Round Robin cycles through servers in fixed order: A, B, C, then A again. It is simple and fast when all servers are identical and requests take similar time.

**Show:** `LOAD BALANCER` stepping animated packets in order to `SERVER A` (`Req 1, 4`), `SERVER B` (`Req 2`), and `SERVER C` (`Req 3`). Bottom chip: `IDENTICAL SERVERS · FAST UNIFORM REQUESTS`.

## Scene 3: Weighted Round Robin
*Source: Five core algorithms (2. Weighted Round Robin), comparison table*

**Headline:** ==Weighted Round Robin== fits mixed sizes

**Say:** Weighted Round Robin assigns each server a weight by capacity. A sixteen-core server with weight two receives twice as many requests as an eight-core server with weight one.

**Show:** `LOAD BALANCER` sending double traffic (`2x requests`) to `16-CORE SERVER` (`Weight 2`, teal) and single traffic (`1x requests`) to `8-CORE SERVER` (`Weight 1`, blue). Bottom chip: `MIXED SERVER SIZES · UNIFORM REQUESTS`.

## Scene 4: Where Round Robin breaks
*Source: Five core algorithms (comparison diagram), Common mistakes*

**Headline:** Round Robin ignores ==current load==

**Say:** Plain Round Robin ignores current load. If server A is stuck on a four-second PDF export while cached book views finish in five milliseconds, Round Robin still sends request four right back to server A.

**Show:** `LOAD BALANCER` routing `Req 1, 2, 3` across A, B, C, then a pulsing red `Req 4` arrow back onto `SERVER A` (red alert, x badge, `Stuck on 4s PDF export`) while `SERVER B` and `SERVER C` show `5 ms cached book view`.

## Scene 5: Least Connections
*Source: Five core algorithms (3. Least Connections, comparison diagram)*

**Headline:** ==Least Connections== picks the least busy

**Say:** Least Connections routes each new request to the server with the fewest active connections right now. With server A holding fourteen, server C holding eleven, and server B holding three, the next request goes straight to server B.

**Show:** `LOAD BALANCER` checking live active-connection bars on `SERVER A` (`14 active`), `SERVER B` (`3 active`, green, check badge, animated `Next request` arrow), and `SERVER C` (`11 active`).

## Scene 6: Weighted Least Connections
*Source: Five core algorithms (4. Weighted Least Connections), comparison table*

**Headline:** ==Weighted Least Connections== handles both

**Say:** Weighted Least Connections combines active connection counts with server weights. Bigger machines hold proportionally more open connections, handling both mixed server sizes and varied request durations.

**Show:** Inputs `ACTIVE CONNECTIONS` and `SERVER WEIGHTS` feeding `WEIGHTED LEAST CONNECTIONS`, routing proportionally more open connections to `16-CORE SERVER` (`Higher share`) than `8-CORE SERVER` (`Smaller share`). Bottom chip: `MIXED SIZES + VARIED DURATIONS`.

## Scene 7: IP Hash
*Source: Five core algorithms (5. IP Hash), comparison table*

**Headline:** ==IP Hash== pins clients by address

**Say:** IP Hash hashes the client IP address to send repeat requests to the same server. That helps local in-memory caching when clients have distinct IP addresses, though shared networks add risk.

**Show:** `CLIENT IP` -> `HASH(CLIENT_IP) MOD N` pinning repeat packets to `SERVER B` (`Local in-memory cache`), while `SERVER A` and `SERVER C` serve other distinct IPs. Bottom chip: `SIMPLE AFFINITY · DISTINCT CLIENT IPS`.

## Scene 8: The IP Hash NAT trap
*Source: You might think / Actually*

**Headline:** Shared ==NAT== breaks IP Hash balance

**Say:** You might think IP Hash spreads traffic evenly across users automatically. Actually, thousands of readers inside one office, university, or mobile carrier often share one public IP via NAT. IP Hash dumps all of them onto the same backend server.

**Show:** Top struck-through myth card `YOU MIGHT THINK`: `"IP Hash spreads traffic evenly across all users automatically"`. Below: `OFFICE · UNIVERSITY · CARRIER` (`Thousands of readers`) -> `ONE PUBLIC NAT IP` -> red pulsing arrow overloading `SERVER A` (`Hotspot`, x badge) while `SERVER B` and `SERVER C` sit idle.

## Scene 9: Power of Two Random Choices
*Source: The Power of Two Random Choices*

**Headline:** ==Power of Two== scales huge fleets

**Say:** Across five hundred servers and multiple balancers, tracking exact global counts gets expensive. Power of Two Random Choices picks two servers at random for each request and routes to whichever has fewer active connections.

**Show:** `500-SERVER FLEET` -> `PICK 2 AT RANDOM` sampling `RANDOM SERVER 1` (`11 active`) and `RANDOM SERVER 2` (`3 active`, green, check badge, animated arrow `Route here`).

## Scene 10: Why Power of Two works
*Source: The Power of Two Random Choices, comparison table*

**Headline:** Two checks match a ==full scan==

**Say:** That two-node comparison achieves nearly the same even load as scanning all five hundred servers, with almost zero coordination cost. Modern proxies like Engine X and Envoy support it natively.

**Show:** Side-by-side comparison: `SCAN ALL 500 SERVERS` (`Expensive global tracking`, amber outline) vs `COMPARE 2 RANDOM SERVERS` (`Nearly identical load · Zero coordination`, teal, check badge). Bottom chips: `NGINX (random two least_conn) · ENVOY` and `HIGH-SCALE DISTRIBUTED FLEETS`.

## Scene 11: Choosing the right algorithm
*Source: Five core algorithms comparison table*

**Headline:** Match the ==algorithm== to your workload

**Say:** Match the algorithm to your pool. Identical uniform pools fit Round Robin; mixed sizes need weights. Varied durations need Least Connections, and large distributed fleets scale cleanly with Power of Two Choices.

**Show:** Four workload-fit cards in a 2×2 grid: `ROUND ROBIN` (`Identical · Fast uniform`), `WEIGHTED ROUND ROBIN` (`Mixed sizes · Uniform`), `LEAST CONNECTIONS` (`Varied durations · + Weighted`), and `POWER OF TWO CHOICES` (`High-scale distributed fleets`).

## Scene 12: Common mistakes
*Source: Common mistakes*

**Headline:** Routing ==mistakes== that create hotspots

**Say:** Watch for three mistakes. Never use plain Round Robin when durations vary one hundred times; switch to Least Connections. Avoid IP Hash behind shared NAT. And set weights when mixing four-core and sixteen-core servers.

**Show:** Three stacked red x-badge mistake cards linked to green fix cards: `PLAIN ROUND ROBIN (100× VARIANCE)` -> `Switch to Least Connections`; `IP HASH BEHIND SHARED NAT` -> `Avoid single-node hotspots`; `EQUAL WEIGHTS (4-CORE + 16-CORE)` -> `Adjust weights by server capacity`.

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Next: ==reverse proxies== and health checks

**Say:** Now your load balancer chooses smart destinations across your fleet. Next, lesson 7.5 completes Track 1 with edge TLS offloading, health probes, and zero-downtime deploys.

**Show:** Recap checklist (`ROUND ROBIN & WEIGHTED: UNIFORM REQUESTS`, `LEAST CONNECTIONS: VARIED DURATIONS`, `POWER OF TWO: LARGE DISTRIBUTED FLEETS`), end card `Next · 7.5 Reverse proxies, TLS termination and health checks`, and URL `learn-with-will.github.io/system-design`.
