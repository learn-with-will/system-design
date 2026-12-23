---
lesson: defense-in-depth
number: "17.1"
title: "Defense in depth"
next: { number: "17.2", title: "Authentication, authorization and OAuth 2.0" }
url: https://learn-with-will.github.io/system-design/lesson/defense-in-depth
---

# Script: Defense in depth

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** One moat fails when ==attackers slip inside==

**Say:** Castle-and-moat trusts every server behind the firewall. One outdated library in Reviews lets an attacker reach Orders and steal emails. Defense in depth stacks independent controls at every hop.

**Show:** Flow diagram: `EDGE FIREWALL` -> `REVIEWS POD (OUTDATED LIB)` (amber alert) -> `ORDERS DB` (red breach chip: `Customer emails exposed`).

## Scene 2: Concentric layers
*Source: Concentric layers and Zero Trust*

**Headline:** Stack ==independent layers== along every request

**Say:** Each request passes through concentric walls: Edge adds a C-D-N, D-Dos mitigation, and W-A-F. The gateway checks T-L-S 1.3, rate limits, and J-W-Ts. Cluster networking applies mutual T-L-S and network policies. App code checks ownership, and data enforces least-privilege roles plus encryption.

**Show:** Five stacked horizontal tier bars from top to bottom: `EDGE · CDN, DDoS, WAF` (blue), `API GATEWAY · TLS 1.3, Rate Limits, JWT` (teal), `CLUSTER · mTLS + NetworkPolicy` (green), `APP CODE · AuthZ, Scoping, Validation` (amber), `DATA · Least-Privilege Roles + Encryption` (red).

## Scene 3: Zero Trust
*Source: Concentric layers and Zero Trust*

**Headline:** Zero Trust means ==never trust, always verify==

**Say:** Zero Trust treats your private V-P-C just like the open internet. Every request must be authenticated, authorized, and encrypted on every hop—even when it originates from another service inside your own cluster.

**Show:** Two cards `SERVICE A` -> `SERVICE B` inside a dashed `PRIVATE VPC` boundary. Link labeled `AuthN + AuthZ + Encrypted`. Bottom teal chip: `Never trust, always verify`.

## Scene 4: Least privilege and attack surface
*Source: Concentric layers and Zero Trust*

**Headline:** Grant ==least privilege== and shrink attack surface

**Say:** Least privilege gives Catalog read-only select on books, never delete on orders or superuser access. Minimize attack surface by closing unused ports, shipping distroless images without shells, and keeping databases, Redis, and Kafka off public I-P addresses.

**Show:** Left green card `LEAST PRIVILEGE` (`Catalog: SELECT books · No DELETE orders · No SUPERUSER`, check). Right blue card `MINIMIZE ATTACK SURFACE` (`Distroless images · Close unused ports · Private IPs only`).

## Scene 5: Kubernetes NetworkPolicy
*Source: Enforcing network isolation in Kubernetes*

**Headline:** Isolate cluster pods with ==Kubernetes NetworkPolicy==

**Say:** By default, Kubernetes pods can reach every other pod. A NetworkPolicy enforces least privilege so orders-db accepts T-C-P port 5432 only from checkout A-P-I pods, blocking a compromised Reviews pod.

**Show:** Left red card `REVIEWS POD (COMPROMISED)` -> blocked link (red X) to `ORDERS DB (:5432)`. Right green card `CHECKOUT API` -> allowed link (green check) to `ORDERS DB (:5432)`.

## Scene 6: NetworkPolicy YAML
*Source: Enforcing network isolation in Kubernetes*

**Headline:** Restrict ingress to ==one pod label==

**Say:** The manifest targets orders-db in the bookshelf production namespace with an ingress policy. It allows traffic only from pods labeled checkout A-P-I on T-C-P port 5432, denying every other caller in the cluster.

**Show:** Compact YAML card `k8s/orders-db-netpol.yaml` showing `kind: NetworkPolicy`, `podSelector: app: orders-db`, `policyTypes: [Ingress]`, `from: podSelector: app: checkout-api`, `ports: TCP 5432`.

## Scene 7: Stopping IDOR
*Source: Stopping IDOR at the application layer*

**Headline:** Missing ownership checks create ==IDOR breaches==

**Say:** A shopper opens order 8842 and changes the U-R-L to 8843. Without an ownership check, any logged-in user reads others' addresses. That broken object level authorization, or I-D-O-R, is number 1 on the O-W-A-S-P A-P-I security list.

**Show:** Browser card `GET /api/v1/orders/8842 → 8843` -> red `ORDERS API` (`No owner check · Leaks address`, x). Bottom red chip: `BOLA / IDOR · #1 on OWASP API Security Top 10`.

## Scene 8: Ownership-scoped SQL
*Source: Stopping IDOR at the application layer*

**Headline:** Scope every query to ==the verified caller==

**Say:** Always bind queries to the authenticated customer I-D taken from the verified J-W-T or session—never from a client query parameter. Pair the order I-D check with parameterized S-Q-L so attackers cannot inject queries or peek across accounts.

**Show:** Compact SQL card `get-order-safe.sql`: `SELECT id, status, total_cents, created_at FROM orders WHERE id = $1 AND customer_id = $2;` with highlighted `AND customer_id = $2`. Bottom green chip: `$2 from verified JWT · Parameterized against SQLi`.

## Scene 9: Myth vs fact (UUIDs)
*Source: You might think / Actually*

**Headline:** Random ==UUIDs do not fix== broken authorization

**Say:** You might think random U-U-I-Ds fix I-D-O-R. Actually, that is security through obscurity. If a U-U-I-D leaks in a U-R-L, support ticket, or log, an unguarded endpoint still exposes someone else's order.

**Show:** Struck-through myth `YOU MIGHT THINK: "Random UUIDs fix IDOR"`. Left red `UUID ALONE` (`Obscurity · Leaks in URL, ticket, log`, x) vs right green `SERVER OWNER CHECK` (`WHERE id = $1 AND customer_id = $2`, check).

## Scene 10: Mistakes 1 & 2
*Source: Common mistakes*

**Headline:** Never trust ==internal traffic== or shared admins

**Say:** Do not trust internal traffic implicitly—S-S-R-F runs inside the cluster, so pair network policies with mutual T-L-S. And never share one admin database user, or S-Q-L injection in Reviews can drop Payments.

**Show:** Left red card `IMPLICIT INTERNAL TRUST` (`SSRF runs inside cluster · Add mTLS`, x) vs right red card `ONE SHARED ADMIN DB USER` (`SQLi in Reviews dumps Payments`, x).

## Scene 11: Mistakes 3 & 4
*Source: Common mistakes*

**Headline:** Enforce security ==server-side== and patch dependencies

**Say:** Hiding the Refund Order button in React cannot stop a direct request—enforce every check server-side. And unpatched libraries like Log4Shell or OpenSSL bypass firewalls, so automate vulnerability scanning in C-I.

**Show:** Left red card `UI-ONLY BUTTON HIDING` (`curl hits POST /api/v1/refunds`, x) vs right red card `UNPATCHED LIBRARIES & IMAGES` (`Log4Shell & OpenSSL CVEs · Automate SBOM in CI`, x).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next up: ==identity and OAuth 2.0==

**Say:** Now you know how defense in depth, Zero Trust, network policies, and ownership checks protect every layer. Next, lesson 17.2 dives into the identity layer: authentication, authorization, and O-Auth 2.0 with O-I-D-C.

**Show:** Recap checklist ticks in:
- `Stack edge, gateway, cluster, app & data controls`
- `Zero Trust: least privilege, NetworkPolicy & mTLS`
- `Enforce ownership checks on the server to stop IDOR`

Then end card: `Next · 17.2 Authentication, authorization and OAuth 2.0` and `learn-with-will.github.io/system-design`.
