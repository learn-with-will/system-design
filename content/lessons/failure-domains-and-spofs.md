---
slug: failure-domains-and-spofs
title: "Partial failure, failure domains and SPoFs"
topic: resilience
kind: concept
summary: "Contain blast radius with nested failure domains, cell-based isolation, and redundant architecture that removes single points of failure."
goal: "Map hardware, zone, region, and software failure domains and eliminate single points of failure across a distributed architecture."
requires: [distributed-locks-and-leases]
youtube: iXdk5Q5eR1A
youtubeLength: "3:23"
aliases: [partial-failure-and-blast-radius, failure-domains-and-blast-radius, single-points-of-failure]
tags: [resilience, failure-domains, blast-radius, spof, high-availability]
related: [availability-and-slos, circuit-breakers, disaster-recovery, reverse-proxies-and-health-checks]
---

## Why you need it

On a single laptop, software fails cleanly: either the process runs or it crashes. In a distributed system like BookShelf, **partial failure** is the norm. A single power supply trips in Rack 14, a network switch drops 30% of packets in Availability Zone B, or the Recommendations database slows to 8 seconds per query while Checkout is healthy.

If you do not isolate components into clear **failure domains** and remove **Single Points of Failure (SPoFs)**, one minor fault ripples outward until the whole bookstore goes dark.

## Partial failure and blast radius

> **Term:** **Blast radius** — the maximum set of users, features, or data affected when a single component fails.

Your first defense against partial failure is deciding which features are critical and separating them cleanly:

- **Tier 1 (revenue & core UX):** Browsing the catalog, adding to cart, and completing checkout. These must stay up even when auxiliary features break.
- **Tier 2 (enrichment):** Personalized recommendations, "readers also bought" carousels, and loyalty badges. If Tier 2 fails, the page should still load without it.

If Checkout makes a blocking synchronous call to Recommendations and crashes when Recommendations times out, you just allowed a Tier 2 fault to take down a Tier 1 flow.

## Failure domains and cell-based architecture

> **Term:** **Failure domain** — a physical or logical boundary of components that can fail together because they share a dependency (power, network switch, data center, or deployment pipeline).

Resilient deployments spread replicas across progressively wider failure domains so no single event takes down every copy:

```tree
BookShelf Global Platform
  Region (us-east-1) | isolated power, weather, and regional control plane
    Availability Zone A | independent data center building @blue
      Rack 1 | shared top-of-rack switch & power strip
        [POD] checkout-a1 @primary
    Availability Zone B | survives AZ-A outage cleanly @green
      Rack 4 | independent switch & power
        [POD] checkout-b1 @primary
  Region (eu-west-1) | survives full regional outage @amber
    Cell 1 (EU shoppers 0–49%) | independent stack + DB shard
      [CELL] Caps blast radius to 50% of EU
```

At very large scale, even a regional deployment can have a massive blast radius if a bad configuration push hits every server in `us-east-1` at once. **Cell-based architecture** (used heavily by AWS and Slack) partitions users into independent, fixed-size **cells** — each with its own app fleet, cache, and database shard — behind a thin cell router. A bad rollout or poison-pill request in Cell 1 impacts only a small slice of traffic while Cells 2 through 10 keep serving untouched.

In Kubernetes, you enforce zone spreading declaratively with `topologySpreadConstraints` so the scheduler never stacks all Checkout pods onto one host or Availability Zone:

```yaml
# k8s/checkout-deploy.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: bookshelf-checkout
spec:
  replicas: 6
  template:
    spec:
      topologySpreadConstraints:
        - maxSkew: 1
          topologyKey: topology.kubernetes.io/zone
          whenUnsatisfiable: DoNotSchedule
          labelSelector:
            matchLabels:
              app: bookshelf-checkout
```

## Eliminating single points of failure (SPoFs)

> **Term:** **Single Point of Failure (SPoF)** — any component whose failure brings down the entire system because no redundant fallback exists.

Engineers are good at spotting obvious hardware SPoFs (a single web server or one un-replicated database), then get blindsided by **hidden SPoFs**:

| SPoF category | Concrete BookShelf example | Fix |
|---|---|---|
| Compute / network | One NAT gateway or one load balancer instance | Multi-AZ active-active fleet across ≥ 2 AZs |
| Storage | Single PostgreSQL primary with no standby | Multi-AZ synchronous/semi-sync standby with automated failover |
| Shared control plane | All microservices read one uncached config database on every request | Local in-memory cache with last-known-good fallback |
| Third-party & operational | Single DNS provider, expiring wildcard TLS cert, or one engineer with root credentials | Automated cert renewal (ACME), multi-provider DNS or long safe TTLs, documented runbooks |

> **You might think:** Deploying three replicas of your web app automatically eliminates single points of failure.
>
> **Actually:** If all three replicas land in the same Availability Zone, share one un-replicated PostgreSQL primary, or fetch live feature flags from one brittle config server, you still have multiple SPoFs hiding behind those three pods.

## Common mistakes

- **Treating Tier 2 services as hard dependencies of Tier 1 flows:** Never let a failed reviews or recommendations service block a shopper from checking out.
- **Forgetting logical failure domains:** Three servers in three separate data centers still share one failure domain if a single CI/CD deploy pushes broken code to all three simultaneously. Use staged canary rollouts.
- **Active-passive standbys that are never tested:** A cold standby that has not handled real traffic in six months often fails during an actual outage due to stale credentials, missing firewall rules, or unapplied migrations.
- **Hidden correlated failures:** Shared NTP servers, shared DNS resolvers, or simultaneous TLS certificate expirations can trip every redundant node at the exact same second.

## Recap

- **Partial failures** are guaranteed in distributed systems; isolate Tier 1 flows from Tier 2 enrichment so small faults stay small.
- Spread workloads across nested **failure domains** (hosts → racks → Availability Zones → regions, and **cells** at large scale) and roll out changes gradually.
- Audit beyond compute replicas to catch **hidden SPoFs** in databases, config stores, NAT gateways, certificates, and deployment pipelines.

Next, you will implement **circuit breakers** to stop a failing downstream dependency from dragging healthy callers down with it.
