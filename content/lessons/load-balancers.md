---
slug: load-balancers
title: "Load balancers: Layer 4 and Layer 7"
topic: scaling
kind: concept
summary: "Spread incoming traffic across server pools with redundant load balancers, and contrast Layer 4 packet routing with Layer 7 HTTP routing."
goal: "Explain how load balancers prevent single points of failure and choose between Layer 4 and Layer 7 load balancing."
requires: [stateless-services]
youtube: 7TNkUPkYP3I
youtubeLength: "3:18"
aliases: [load-balancing-fundamentals, layer-4-vs-layer-7-load-balancing]
tags: [load-balancing, layer4, layer7, networking, high-availability]
related: [stateless-services, load-balancing-algorithms, reverse-proxies-and-health-checks]
---
## Why you need it

> **Key idea:** Running ten stateless servers does nothing until a **load balancer** gives readers
> one public entry point and spreads requests across healthy machines.

BookShelf now runs four stateless API servers (`10.0.1.11` through `10.0.1.14`). Readers should
never know those four private IP addresses — and if server `.12` crashes, requests must stop going
there automatically.

> **Load balancer:** a network component that accepts incoming client traffic at one entry point
> and distributes it across a pool of healthy backend servers.

## Avoiding a new single point of failure

> **Key idea:** A lone load balancer becomes a **single point of failure** itself — always run
> redundant pairs.

If all traffic flows through one load balancer and that machine dies, all four healthy BookShelf
servers go unreachable together. Production setups deploy load balancers in pairs:

- **Active-passive:** a standby load balancer watches the primary via heartbeats (using VRRP) and
  takes over the virtual IP automatically if the primary stops answering.
- **Active-active:** multiple load balancers share the same Anycast IP or DNS pool and serve live
  traffic simultaneously.

```flow
readers: Incoming Traffic | api.bookshelf.example @neutral
lb1: Primary Load Balancer | active @primary
lb2: Standby Load Balancer | heartbeat backup @blue
s1: App Server 1 | healthy @green
s2: App Server 2 | healthy @green
readers -> lb1
lb1 -> s1
lb1 -> s2
lb1 -> lb2
```

## Layer 4 versus Layer 7 load balancing

> **Key idea:** **Layer 4** routes fast using only IP and port; **Layer 7** decrypts HTTP so it can
> route by URL path, headers, and cookies.

Load balancers work at one of two layers of the network stack:

### Layer 4 (Transport layer: TCP / UDP)
A Layer 4 balancer sees only source IP, source port, destination IP, and destination port. It does
not decrypt TLS or inspect HTTP paths. Because it forwards packets with minimal CPU work (using NAT
or Direct Server Return), Layer 4 balancers push **millions of packets per second**.

### Layer 7 (Application layer: HTTP / gRPC)
A Layer 7 balancer terminates TCP and TLS, reads the actual HTTP request, and makes smart routing
decisions:

- Send `/api/v1/books/*` to the read-optimized catalog pool.
- Send `/api/v1/checkout/*` to the dedicated checkout pool.
- Route requests carrying a beta header (`X-Beta: true`) to a canary server.

| Dimension | Layer 4 load balancer | Layer 7 load balancer |
|---|---|---|
| Network layer | Transport (TCP / UDP) | Application (HTTP / HTTPS / gRPC) |
| Sees | IP addresses and port numbers only | URL paths, HTTP headers, cookies, methods |
| Content-based routing | No (payload is opaque) | Yes (route by path, host, header) |
| TLS handling | Pass-through | Terminates TLS and manages certificates |
| Speed & CPU cost | Extremely fast; very low CPU | Slightly higher latency and CPU for parsing |
| Examples | AWS NLB, Linux IPVS, HAProxy (TCP mode) | AWS ALB, NGINX, Envoy, HAProxy (HTTP mode) |

> **You might think:** You must choose either Layer 4 or Layer 7 for your whole architecture.
>
> **Actually:** Large cloud systems routinely **chain both**. A fast Layer 4 balancer absorbs raw
> internet traffic at the edge. It then spreads connections across Layer 7 proxies (such as Envoy
> or NGINX) that handle TLS and path routing.

Notice one important case from Chapter 4: **gRPC** runs over HTTP/2, multiplexing thousands of
calls onto one long-lived TCP connection. A Layer 4 balancer pins that entire connection to a single
backend server! You need a **Layer 7** balancer (like Envoy) to spread individual gRPC requests
across all servers.

## Common mistakes

- **Running a single load balancer instance.** Always deploy redundant pairs across availability
  zones so the balancer itself is never a single point of failure.
- **Using Layer 4 balancing for HTTP/2 or gRPC traffic.** Connection-level balancing leaves new
  backend servers idle while one server absorbs an entire multiplexed connection.
- **Using Layer 7 HTTP balancers for non-HTTP protocols.** Raw TCP protocols (like PostgreSQL or
  custom binary streams) belong behind a Layer 4 balancer.

## Recap

- A **load balancer** distributes requests across healthy backend servers and hides private server
  IPs from clients.
- Always deploy load balancers in redundant pairs (active-passive or active-active).
- **Layer 4** routes at wire speed on IP and port; **Layer 7** inspects HTTP/gRPC paths, headers,
  and cookies.
- High-scale architectures often put Layer 4 in front of a fleet of Layer 7 proxies.

**Now you know what layer a load balancer operates at.** Next, lesson 7.4 looks inside the balancer
to compare the algorithms that pick which server gets the next request.
