---
slug: load-balancing-algorithms
title: "Load balancing algorithms"
topic: scaling
kind: concept
summary: "Choose how a load balancer picks the next server: Round Robin, Least Connections, Weighted variants, IP Hash, and Power of Two Choices."
goal: "Compare common load balancing algorithms and select the best routing policy for uniform, variable, or mixed-capacity pools."
requires: [load-balancers]
youtube: WDnO1mIToB8
youtubeLength: "3:09"
aliases: []
tags: [load-balancing, algorithms, round-robin, least-connections, routing]
related: [load-balancers, reverse-proxies-and-health-checks, consistent-hashing]
---
## Why you need it

> **Key idea:** Picking the wrong routing algorithm can overload **one struggling server** while
> three healthy servers sit half idle.

When a BookShelf request reaches your load balancer, it has four healthy API servers waiting.
Should it simply take turns in order, check which server is busiest right now, or send the same
customer back to the same machine? The right answer depends on your hardware and your request
durations.

## Five core algorithms

> **Key idea:** Match the algorithm to **request duration variance** and **server size
> differences**.

1. **Round Robin:** Cycles through servers in fixed order (`A → B → C → A`). Simple and fast when
   all servers are identical and requests take similar time.
2. **Weighted Round Robin:** Assigns a weight to each server by capacity. A 16-core server (weight
   `2`) receives twice as many requests as an 8-core server (weight `1`).
3. **Least Connections:** Sends each new request to the server with the **fewest active
   connections** right now. Essential when some BookShelf calls finish in 5 ms (cached book view)
   and others take 4 seconds (generating a large PDF invoice).
4. **Weighted Least Connections:** Combines active connection count with server weights so big
   machines hold proportionally more open connections than small machines.
5. **IP Hash:** Computes `hash(client_ip) mod N` to send requests from the same client IP to the
   same server. Useful when local in-memory caching matters, though risky behind shared networks.

Compare how Round Robin and Least Connections route the exact same next request:

```text
Round Robin (ignores current load):
  Req 1 -> Server A
  Req 2 -> Server B
  Req 3 -> Server C
  Req 4 -> Server A   (even if Server A is still stuck on slow PDF exports!)

Least Connections (tracks active work):
  Server A: 14 active connections
  Server B:  3 active connections  <-- Next request routed here!
  Server C: 11 active connections
```

| Algorithm | Tracks live load? | Handles mixed server sizes? | Best fit |
|---|---|---|---|
| **Round Robin** | No | No | Identical servers, fast uniform requests |
| **Weighted Round Robin** | No | Yes | Mixed server sizes, uniform requests |
| **Least Connections** | Yes | No | Wide mix of fast and slow requests |
| **Weighted Least Connections** | Yes | Yes | Mixed server sizes and varied durations |
| **IP Hash** | No | Poorly | Simple affinity when clients have distinct IPs |
| **Power of Two Choices** | Minimal | Yes (weighted) | High-scale distributed load balancers |

## The Power of Two Random Choices

In a massive fleet with 500 servers and multiple load balancers, tracking exact global connection
counts across every balancer gets expensive.

Computer scientist Michael Mitzenmacher proved a remarkably simple trick: **Power of Two Random
Choices**. For each request, the balancer picks **two servers at random** and routes to whichever
of the two has fewer active connections. That tiny two-node comparison achieves nearly the same
even load as scanning all 500 servers, with almost zero coordination cost. Modern proxies like
NGINX and Envoy support it natively (`random two least_conn`).

> **You might think:** IP Hash spreads traffic evenly across all users automatically.
>
> **Actually:** Thousands of readers inside one office building, university, or mobile carrier
> often share **one single public IP address** via NAT. IP Hash dumps all of them onto the exact
> same backend server!

## Common mistakes

- **Using plain Round Robin when request durations vary 100×.** One server that catches several
  slow report requests keeps receiving its regular share of fast traffic until it runs out of
  threads. Switch to Least Connections.
- **Using IP Hash behind mobile carriers or corporate proxies.** Shared NAT IPs create severe
  hotspots on a single node.
- **Forgetting to adjust weights during mixed hardware rollouts.** Sending equal traffic to older
  4-core servers and newer 16-core servers leaves the big boxes underused while the small boxes
  choke.

## Recap

- **Round Robin** fits uniform, fast requests on identical machines; **Weighted** variants handle
  mixed server sizes.
- **Least Connections** shines when request durations vary widely (mixing quick lookups with slow
  exports).
- **IP Hash** provides simple client affinity but breaks down behind shared NAT gateways.
- **Power of Two Random Choices** picks the less loaded of two random servers, scaling cleanly to
  large fleets.

**Now your load balancer chooses smart destinations.** Next, lesson 7.5 completes Track 1 with edge
TLS offloading, health probes, and zero-downtime deploys.
