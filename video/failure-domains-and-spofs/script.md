---
lesson: failure-domains-and-spofs
number: "15.1"
title: "Partial failure, failure domains and SPoFs"
next: { number: "15.2", title: "Circuit breakers" }
url: https://learn-with-will.github.io/system-design/lesson/failure-domains-and-spofs
---

# Script: Partial failure, failure domains and SPoFs

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** In distributed systems, ==partial failure== is normal

**Say:** On a single laptop, software runs or crashes cleanly. In BookShelf, partial failure is normal: a power supply trips in Rack 14, a switch drops 30 percent of packets, or Recommendations slows to 8 seconds while Checkout stays healthy.

**Show:** Three partial-failure cards: `RACK 14: POWER SUPPLY TRIPPED` (amber warn), `AZ-B SWITCH: 30% PACKET LOSS` (red), `RECS DB: 8s QUERIES` (red) alongside green `CHECKOUT: HEALTHY`.

## Scene 2: Blast radius & tiers
*Source: Partial failure and blast radius (Term & bullets)*

**Headline:** Separate critical flows to shrink ==blast radius==

**Say:** Blast radius is the maximum set of users, features, or data affected when one component fails. Separate Tier 1 flows like catalog, cart, and checkout from Tier 2 enrichment like recommendations, carousels, and loyalty badges.

**Show:** Left green `TIER 1: REVENUE & CORE UX` (`Catalog · Cart · Checkout`, check badge) vs right amber `TIER 2: ENRICHMENT` (`Recommendations · Carousels · Loyalty badges`). Chip: `Blast radius = max users, features, or data affected`.

## Scene 3: Blocking Tier 2 fault
*Source: Partial failure and blast radius (final para)*

**Headline:** Never let Tier 2 ==block Tier 1==

**Say:** If Checkout makes a blocking synchronous call to Recommendations and crashes when it times out, a Tier 2 fault just took down a Tier 1 flow. The page should still load cleanly without optional enrichment.

**Show:** `CHECKOUT (TIER 1)` —`Blocking sync call`→ `RECOMMENDATIONS (TIER 2)` (`Times out!`, red alert, x badge) cascading back to `CHECKOUT CRASHES!` (red x).

## Scene 4: Nested failure domains
*Source: Failure domains and cell-based architecture (Term & tree)*

**Headline:** Spread replicas across ==nested failure domains==

**Say:** A failure domain groups components that share a dependency and fail together. Resilient deployments spread copies across wider boundaries: hosts, racks, availability zones A and B, and separate regions like U-S east one and E-U west one.

**Show:** Nested tree diagram: `Region (us-east-1)` containing `AZ-A · Rack 1 (checkout-a1)` (blue) and `AZ-B · Rack 4 (checkout-b1)` (green), plus `Region (eu-west-1) · Cell 1 (EU 0–49%)` (amber).

## Scene 5: Cell-based architecture
*Source: Failure domains and cell-based architecture (para 2)*

**Headline:** Partition users into ==independent cells==

**Say:** Even a region can suffer a massive blast radius from one bad configuration push. Cell-based architecture, used by A-W-S and Slack, splits users into independent cells with separate fleets and databases so a fault in Cell 1 spares Cells 2 through 10.

**Show:** `CELL ROUTER` -> `CELL 1` (`Bad rollout / poison-pill`, red x) vs `CELL 2 … CELL 10` (`Own fleet, cache & DB shard · Untouched`, green check).

## Scene 6: Kubernetes zone spreading
*Source: Failure domains and cell-based architecture (YAML)*

**Headline:** Enforce ==zone spreading== in Kubernetes

**Say:** In Kubernetes, topology spread constraints keep the scheduler from stacking every pod onto one host or zone. For BookShelf Checkout, 6 replicas spread across zones with a maximum skew of 1, or Kubernetes refuses to schedule them.

**Show:** YAML card (`k8s/checkout-deploy.yaml`): `name: bookshelf-checkout`, `replicas: 6`, `topologySpreadConstraints:`, `maxSkew: 1`, `topologyKey: topology.kubernetes.io/zone`, `whenUnsatisfiable: DoNotSchedule`.

## Scene 7: Single points of failure
*Source: Eliminating single points of failure (Term & intro)*

**Headline:** Catch obvious and ==hidden single points==

**Say:** A single point of failure is any component with no redundant fallback whose failure stops the whole system. Obvious hardware faults like one web server are easy to spot, while hidden single points often blindside teams.

**Show:** Left blue `OBVIOUS HARDWARE SPoFs` (`Single web server · One un-replicated DB`) vs right red `HIDDEN SPoFs` (`Shared gateways, control planes, certs & ops`, warn badge).

## Scene 8: Hidden SPoFs — network & storage
*Source: Eliminating single points of failure (table rows 1–2)*

**Headline:** Remove ==network and storage== single points

**Say:** A single N-A-T gateway or load balancer needs an active-active fleet across at least 2 availability zones. A single PostgreSQL primary with no standby needs a multi-zone synchronous or semi-synchronous standby with automated failover.

**Show:** Row 1: `1 NAT Gateway / LB` → `Multi-AZ active-active (≥ 2 AZs)` (green check). Row 2: `Single PostgreSQL primary` → `Multi-AZ sync/semi-sync standby + auto failover` (green check).

## Scene 9: Hidden SPoFs — control plane & ops
*Source: Eliminating single points of failure (table rows 3–4)*

**Headline:** Cache shared config and ==automate operations==

**Say:** If every service reads one uncached config database per request, add a local in-memory cache with last-known-good fallback. Replace single D-N-S providers, expiring wildcard T-L-S certificates, and single root engineers with multi-provider D-N-S, automated renewal, and runbooks.

**Show:** Row 1: `Uncached config DB` → `Local in-memory cache + last-known-good` (green check). Row 2: `Single DNS / TLS cert / root engineer` → `Multi-provider DNS · ACME renewal · Runbooks` (green check).

## Scene 10: Myth vs fact
*Source: You might think / Actually*

**Headline:** Three replicas alone do ==not remove SPoFs==

**Say:** You might think 3 web app replicas eliminate single points of failure. Actually, if all 3 land in one availability zone, share one un-replicated PostgreSQL primary, or rely on one brittle config server, hidden single points remain.

**Show:** Struck-through myth `YOU MIGHT THINK: "3 web replicas eliminate single points of failure"`. Three red cards: `SAME AZ`, `1 UN-REPLICATED PRIMARY`, `1 BRITTLE CONFIG SERVER` (each with x badge).

## Scene 11: Common mistakes
*Source: Common mistakes*

**Headline:** Watch ==deploys, cold standbys==, and correlated faults

**Say:** Even 3 data centers share one failure domain if one deployment pipeline pushes broken code everywhere, so use staged canary rollouts. Test standbys regularly instead of leaving them cold for 6 months, and watch shared N-T-P, D-N-S, or certificate expirations.

**Show:** Three red mistake cards: `SHARED CI/CD DEPLOY` (`3 DCs fail together · Use canary rollouts`, x), `UNTESTED COLD STANDBY` (`6 months stale · Fails in real outage`, x), `CORRELATED FAILURES` (`Shared NTP, DNS, TLS cert expiry`, x).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next: stop cascades with ==circuit breakers==

**Say:** You now know how to isolate partial failures across nested failure domains, cells, and redundant components to remove hidden single points of failure. Next, lesson 15.2 builds circuit breakers to stop failing dependencies from dragging healthy callers down.

**Show:** Recap checklist ticks in:
- `ISOLATE TIER 1 FLOWS FROM TIER 2 ENRICHMENT`
- `SPREAD ACROSS HOSTS, RACKS, AZS, REGIONS & CELLS`
- `AUDIT & REMOVE HIDDEN SPoFs BEYOND COMPUTE`

Then end card: `Next · 15.2 Circuit breakers` and `learn-with-will.github.io/system-design`.
