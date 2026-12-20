---
slug: scaling-strategies
title: "Vertical and horizontal scaling"
topic: scaling
kind: concept
summary: "Compare scaling up one bigger machine with scaling out across many machines, and map growth along the AKF Scale Cube."
goal: "Compare vertical and horizontal scaling trade-offs and classify scaling strategies along the X, Y, and Z axes of the Scale Cube."
requires: [workshop-scaling-the-catalog]
youtube: RxpSsWAjuWA
youtubeLength: "3:16"
aliases: [vertical-vs-horizontal-scaling, the-scale-cube]
tags: [scalability, vertical-scaling, horizontal-scaling, scale-cube]
related: [stateless-services, load-balancers, sharding-and-partitioning]
---
## Why you need it

> **Key idea:** Upgrading to one bigger server is **simple until it hits a wall**; adding more
> servers removes the ceiling and removes single-machine outages.

BookShelf's catalog cache is working well, but during holiday sales the single BookShelf API server
hits 95% CPU. Now you face a classic choice: buy a much bigger machine, or run several normal
machines side by side.

## Vertical versus horizontal scaling

> **Vertical scaling (scale up):** upgrading a single server with more CPU cores, more RAM, or
> faster disks.

> **Horizontal scaling (scale out):** spreading traffic across multiple smaller servers working
> together as a pool.

| Dimension | Vertical scaling (scale up) | Horizontal scaling (scale out) |
|---|---|---|
| Code impact | None — your app runs unchanged | App must share no local user state |
| Growth ceiling | Hard physical hardware limit | Virtually unlimited linear expansion |
| Cost curve | Steep — top-tier servers cost a fortune | Linear — pay for standard cloud nodes |
| Fault tolerance | One reboot takes the whole store offline | One dead server barely affects users |
| Elasticity | Slow resize or reboot | Auto-scale up and down in minutes |

Horizontal scaling lets cloud platforms adjust server counts automatically when traffic rises and
falls. Here is a real Kubernetes autoscaler rule for BookShelf's API:

```yaml
# k8s/bookshelf-hpa.yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: bookshelf-api
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: bookshelf-api
  minReplicas: 3
  maxReplicas: 30
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
```

Triggering scale-out around `70%` CPU leaves breathing room before queuing delays spike.

> **You might think:** Vertical scaling is "bad practice" and every system should start
> horizontally distributed.
>
> **Actually:** Scaling a single database vertically to a larger cloud instance often buys a small
> team **years** of simplicity. Scale up first when it is cheap and safe; scale out when you need
> fault tolerance or outgrow one box.

## The AKF Scale Cube

> **Key idea:** Systems scale along three distinct directions: **cloning** (X), **splitting by
> feature** (Y), and **splitting by data** (Z).

In *The Art of Scalability*, Martin Abbott and Michael Fisher organized scaling into the **AKF
Scale Cube**:

```tree
AKF Scale Cube
  [X-Axis] Horizontal Cloning
    Run identical copies of BookShelf behind a traffic balancer @blue
  [Y-Axis] Functional Split
    Separate Catalog, Checkout, and Reviews into own services @green
  [Z-Axis] Data Partitioning
    Split customers or regions into isolated database shards @amber
```

- **X-axis (cloning):** Run 4 or 40 identical copies of BookShelf. Cheap, fast, and fixes compute
  bottlenecks right away.
- **Y-axis (functional decomposition):** Separate Catalog, Checkout, and Search into independent
  services so busy features scale on their own and large teams ship without stepping on each other.
- **Z-axis (data partitioning / sharding):** Route different slices of customers or regions to
  separate clusters, breaking single-database storage and write ceilings while shrinking outage
  impact.

Start with the **X-axis**. Introduce Y-axis services only when team size or independent scaling
demands it, and Z-axis sharding only when a single database cannot keep up (Chapter 9).

## Common mistakes

- **Jumping to Y-axis microservices or Z-axis sharding too early.** Premature splitting adds network
  hops, distributed bugs, and heavy operational cost.
- **Running a single giant server for a customer-facing API.** Even if one 64-core box handles peak
  traffic, a hardware reboot causes full downtime.
- **Scaling out without removing local server state.** Adding five app servers breaks logins and
  carts if sessions still live in local server memory.

## Recap

- **Vertical scaling** upgrades one server (simple, but hits hardware limits and creates a single
  point of failure).
- **Horizontal scaling** adds multiple servers for fault tolerance, elasticity, and linear growth.
- The **AKF Scale Cube** maps three orthogonal strategies: **X-axis** cloning, **Y-axis** service
  splitting, and **Z-axis** data partitioning.

**You now know the three axes of scaling.** Next, lesson 7.2 shows how to make BookShelf's app
servers interchangeable so any server can answer any request.
