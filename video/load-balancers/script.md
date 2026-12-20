---
lesson: load-balancers
number: "7.3"
title: "Load balancers: Layer 4 and Layer 7"
next: { number: "7.4", title: "Load balancing algorithms" }
url: https://learn-with-will.github.io/system-design/lesson/load-balancers
---

# Script: Load balancers: Layer 4 and Layer 7

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** One ==entry point== for stateless servers

**Say:** Running ten stateless servers does nothing on its own. BookShelf runs four API servers with private IP addresses readers should never see. If server 12 crashes, traffic must skip it automatically.

**Show:** `READERS` linked to `ONE PUBLIC ENTRY POINT` branching to four stateless API servers: `10.0.1.11`, `SERVER .12` (turns red/down with x badge, `Crashed · skip`), `API SERVER` (`Private IP`), and `10.0.1.14`.

## Scene 2: What a load balancer does
*Source: Why you need it (definition)*

**Headline:** A ==load balancer== spreads traffic safely

**Say:** A load balancer accepts client traffic at one public entry point and distributes it across healthy backend servers. Readers only know the public domain, while private server addresses stay hidden.

**Show:** `READERS` -> `api.bookshelf.example` -> `LOAD BALANCER` (`One public entry point`, teal) -> green animated links to `APP SERVER 1` (`Healthy`, green) and `APP SERVER 2` (`Healthy`, green). Bottom chip: `HIDES PRIVATE SERVER IPS · SKIPS CRASHED MACHINES`.

## Scene 3: Avoiding a single point of failure
*Source: Avoiding a new single point of failure (key idea, paragraph 1)*

**Headline:** A lone balancer is a ==single point==

**Say:** A lone load balancer becomes a single point of failure itself. If that machine dies, all four healthy BookShelf servers go unreachable together. Production setups always run redundant pairs.

**Show:** `READERS` -> `SINGLE LOAD BALANCER` (turns red/down, struck through, x badge) -> broken dashed red links to dimmed `APP SERVER 1`, `APP SERVER 2`, and `BOOKSHELF POOL` (`All 4 healthy servers unreachable`). Bottom chip: `ALWAYS DEPLOY REDUNDANT PAIRS`.

## Scene 4: Active-passive failover
*Source: Avoiding a new single point of failure (active-passive bullet, flow diagram)*

**Headline:** ==Active-passive== pairs fail over automatically

**Say:** In an active-passive pair, a standby watches the primary via V-R-R-P heartbeats. If the primary stops answering, the standby takes over the virtual IP automatically.

**Show:** Lesson's flow diagram: `INCOMING TRAFFIC` (`api.bookshelf.example`) -> `PRIMARY LOAD BALANCER` (`Active`, teal, then fails) -> `APP SERVER 1` and `APP SERVER 2` (`Healthy`, green); dashed `VRRP heartbeats` link to `STANDBY LOAD BALANCER` (`Takes over virtual IP`, blue, check badge) taking over traffic.

## Scene 5: Active-active load balancers
*Source: Avoiding a new single point of failure (active-active bullet)*

**Headline:** ==Active-active== balancers share live traffic

**Say:** In an active-active setup, multiple load balancers share the same Anycast IP or DNS pool and serve live traffic simultaneously, with every machine active.

**Show:** Top chip `ANYCAST IP OR DNS POOL`. `INCOMING TRAFFIC` splitting live packets simultaneously to `LOAD BALANCER 1` (`Live traffic`, teal, check badge) and `LOAD BALANCER 2` (`Live traffic`, teal, check badge), both forwarding to `HEALTHY BACKEND POOL` (green).

## Scene 6: Two layers of the network stack
*Source: Layer 4 versus Layer 7 load balancing (key idea, intro)*

**Headline:** Balancers work at ==Layer 4== or 7

**Say:** Load balancers work at two layers of the network stack. Layer 4 routes fast using only IP and port. Layer 7 decrypts HTTP to route by URL path, headers, and cookies.

**Show:** Side-by-side outline cards: `LAYER 4 · TRANSPORT` (cyan, `TCP / UDP · Sees IP and port only · Wire-speed forwarding`) vs `LAYER 7 · APPLICATION` (teal, `HTTP / HTTPS / gRPC · Decrypts TLS · Paths, headers & cookies`).

## Scene 7: Layer 4 transport routing
*Source: Layer 4 (Transport layer: TCP / UDP), comparison table*

**Headline:** ==Layer 4== forwards packets at wire speed

**Say:** A Layer 4 transport balancer sees only source and destination IP addresses and ports. It passes TLS straight through, using NAT or Direct Server Return to push millions of packets per second with minimal CPU.

**Show:** `TCP / UDP PACKETS` (`Source & dest IP + port`) -> `LAYER 4 BALANCER` (cyan, `TLS pass-through · NAT or Direct Server Return`) -> fast packets to `BACKEND POOL` (green). Bottom chips: `MILLIONS OF PACKETS / SEC` and `AWS NLB · LINUX IPVS · HAPROXY TCP`.

## Scene 8: Layer 7 application routing
*Source: Layer 7 (Application layer: HTTP / gRPC)*

**Headline:** ==Layer 7== routes by path and header

**Say:** A Layer 7 balancer terminates TCP and TLS, reads the HTTP request, and routes by content. It sends books requests to the catalog pool, checkout requests to checkout, and beta headers to a canary server.

**Show:** `HTTPS REQUEST` -> `LAYER 7 BALANCER` (teal, `Terminates TCP & TLS · Reads HTTP`) fanning out to labeled routes: `/api/v1/books/*` -> `CATALOG POOL` (blue, `Read-optimized`), `/api/v1/checkout/*` -> `CHECKOUT POOL` (green, `Dedicated checkout`), and `X-Beta: true` -> `CANARY SERVER` (amber, `Beta traffic`).

## Scene 9: Layer 4 versus Layer 7 trade-offs
*Source: Layer 4 versus Layer 7 comparison table*

**Headline:** Trade ==raw speed== for smart routing

**Say:** Layer 4 stays extremely fast with very low CPU because payloads stay opaque, like AWS N-L-B or Linux I-P-V-S. Layer 7 adds slight CPU and latency for parsing, like AWS A-L-B, Engine X, and Envoy.

**Show:** Structured side-by-side comparison cards: Left `LAYER 4 · TRANSPORT` (cyan: `IP & port only · Opaque payload`, `TLS pass-through`, `Extremely fast · Very low CPU`, `AWS NLB · Linux IPVS · HAProxy TCP`) vs Right `LAYER 7 · APPLICATION` (teal: `Paths, headers, cookies`, `Terminates TLS & certificates`, `Slight CPU & latency cost`, `AWS ALB · NGINX · Envoy · HAProxy HTTP`).

## Scene 10: Chaining Layer 4 and Layer 7
*Source: You might think / Actually*

**Headline:** Large systems ==chain== Layer 4 and 7

**Say:** You might think you must pick Layer 4 or Layer 7 for everything. Actually, large cloud systems chain both. Fast Layer 4 edge balancers absorb raw internet traffic and spread connections across Layer 7 proxies like Envoy or Engine X.

**Show:** Top struck-through myth card `YOU MIGHT THINK`: `"Pick either Layer 4 or Layer 7 for your whole architecture"`. Below: chain `RAW INTERNET TRAFFIC` -> `LAYER 4 EDGE` (cyan, `Absorbs raw traffic`) -> `LAYER 7 PROXIES` (teal, `Envoy / NGINX · TLS & path routing`) -> `BACKEND POOLS` (green, check badge).

## Scene 11: The HTTP/2 and gRPC catch
*Source: Layer 4 vs Layer 7 (HTTP/2 and gRPC paragraph)*

**Headline:** ==gRPC== multiplexing needs Layer 7 balancing

**Say:** Remember G-RPC from Chapter 4. It multiplexes thousands of calls onto one long-lived HTTP 2 connection. Layer 4 pins that connection to one backend server, so you need Layer 7 like Envoy to spread individual calls across servers.

**Show:** Top row: `gRPC OVER HTTP/2` (`Thousands of calls · 1 TCP connection`) -> `LAYER 4` (red outline, x badge) -> heavy pulsing red arrow pinning `SERVER 1` (red alert, `All traffic pinned`) while `SERVER 2` stays dimmed (`Idle`). Bottom row: `LAYER 7 (ENVOY)` (teal, check badge) -> balanced green arrows to `SERVER 1` and `SERVER 2` (`Calls spread evenly`).

## Scene 12: Common mistakes
*Source: Common mistakes*

**Headline:** Load balancing ==mistakes== to avoid

**Say:** Avoid these mistakes. Never run a single load balancer; deploy redundant pairs across availability zones. Never balance HTTP 2 or G-RPC at Layer 4 alone. And keep raw TCP protocols like PostgreSQL behind Layer 4, not Layer 7.

**Show:** Stacked red x-badge mistake cards linked to green fix cards: `SINGLE LOAD BALANCER` -> `Redundant pairs across availability zones`; `LAYER 4 FOR HTTP/2 OR gRPC` -> `Use Layer 7 to spread individual calls`; `LAYER 7 FOR RAW TCP (POSTGRESQL)` -> `Keep non-HTTP streams behind Layer 4`.

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Next: inside ==load balancing algorithms==

**Say:** Now you know what layer a load balancer operates at, why pairs prevent single points of failure, and when to chain Layer 4 and Layer 7. Next, lesson 7.4 compares the algorithms that pick which server gets the next request.

**Show:** Recap checklist (`REDUNDANT PAIRS: ACTIVE-PASSIVE OR ACTIVE-ACTIVE`, `LAYER 4: WIRE-SPEED IP & PORT`, `LAYER 7: TLS, PATHS, HEADERS & GRPC`), end card `Next · 7.4 Load balancing algorithms`, and URL `learn-with-will.github.io/system-design`.
