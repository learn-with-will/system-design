---
slug: defense-in-depth
title: "Defense in depth"
topic: security
kind: concept
summary: "Layer independent security controls with defense in depth and Zero Trust so one breached firewall or bug never exposes the whole platform."
goal: "Design concentric defense-in-depth layers, apply least privilege and Kubernetes NetworkPolicies, and prevent IDOR at the data layer."
requires: [distributed-tracing]
youtube: wZtlU9okyWs
youtubeLength: "3:23"
aliases: []
tags: [security, defense-in-depth, zero-trust, least-privilege, network-policy]
related: [auth-and-oauth, encryption, secret-management, api-gateways]
---

## Why you need it

Early web deployments used a **castle-and-moat** security model: put a tough firewall at the public internet edge, and trust every server inside the private network. Once an attacker exploits a single server-side vulnerability (like an outdated image-resizing library in BookShelf's Reviews service), they sit *inside* the moat and can connect straight to the Orders database, steal every customer email, and pivot freely across the cluster.

**Defense in depth** assumes any single layer *will* eventually be bypassed, and stacks independent controls so an attacker hits a new wall at every hop.

## Concentric layers and Zero Trust

> **Term:** **Defense in depth** — layering multiple independent security controls (edge, network, identity, application, and data) so a failure in one layer does not compromise the entire system.

> **Term:** **Zero Trust** — an architectural model built on "never trust, always verify": every request is authenticated, authorized, and encrypted even when it originates inside your own private VPC.

```tree
BookShelf Request Path
  Edge Layer | CDN, DDoS mitigation, WAF @blue
    API Gateway | TLS 1.3, rate limits, JWT validation @primary
      Cluster Network | mTLS + Kubernetes NetworkPolicy @green
        Application Code | AuthZ, tenant scoping, input validation @amber
          Data Layer | Least-privilege DB roles + encryption at rest @red
```

Two core principles guide every layer:

- **Principle of Least Privilege:** Give every user, microservice, and database account only the exact permissions needed for its job. BookShelf's Catalog service gets `SELECT` on `books` — never `DELETE` on `orders` or `SUPERUSER` on PostgreSQL.
- **Minimize attack surface:** Close unused ports, strip shells and package managers from production container images (distroless images), and never expose databases, Redis, or Kafka brokers on public IPs.

## Enforcing network isolation in Kubernetes

Inside a Kubernetes cluster, pods can talk to every other pod by default. A **Kubernetes `NetworkPolicy`** enforces least privilege at the network layer so `orders-db` only accepts PostgreSQL traffic on port `5432` from pods labeled `app: checkout-api` — blocking a compromised Reviews pod from ever opening a TCP socket to Orders:

```yaml
# k8s/orders-db-netpol.yaml
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: orders-db-ingress
  namespace: bookshelf-prod
spec:
  podSelector:
    matchLabels:
      app: orders-db
  policyTypes: [Ingress]
  ingress:
    - from:
        - podSelector:
            matchLabels:
              app: checkout-api
      ports:
        - protocol: TCP
          port: 5432
```

## Stopping IDOR at the application layer

Even with a WAF, mTLS, and strict network policies, one sloppy SQL query breaks everything. Suppose a logged-in shopper views their own order at `GET /api/v1/orders/8842`, then changes the URL to `GET /api/v1/orders/8843`.

If the handler fetches `SELECT * FROM orders WHERE id = $1` without verifying ownership, any authenticated shopper can download every customer's home address. That vulnerability — **Broken Object Level Authorization (BOLA / IDOR)** — is consistently **#1 on the OWASP API Security Top 10**.

Always scope queries directly to the authenticated caller's identity (from the verified JWT/session, never from a client-supplied query parameter) and use parameterized queries to prevent SQL injection:

```sql
/* get-order-safe.sql */
-- $1 = requested order_id, $2 = authenticated user_id from verified token
SELECT id, status, total_cents, created_at
FROM orders
WHERE id = $1
  AND customer_id = $2;
```

> **You might think:** Using random UUIDs instead of sequential integer IDs (`8842`, `8843`) fixes IDOR vulnerabilities.
>
> **Actually:** UUIDs only make IDs harder to guess — they are **security through obscurity**, not authorization. If a UUID leaks in a browser URL, support ticket, or analytics log, an unguarded endpoint still hands over another customer's order. Always enforce explicit ownership checks on the server.

## Common mistakes

- **Trusting internal network traffic implicitly:** Assuming "only our pods can reach this internal HTTP port" collapses the moment an SSRF bug or compromised third-party dependency runs inside the cluster. Pair NetworkPolicies with mTLS and service authentication.
- **Sharing one admin DB user across all microservices:** If every service connects as `postgres` or `bookshelf_admin`, a SQL injection in the Reviews service can dump or drop the Payments table.
- **Relying solely on frontend UI hiding:** Hiding the "Refund Order" button in React does nothing against a `curl` request sent directly to `POST /api/v1/refunds`. Every security check must run server-side.
- **Ignoring dependency and image patching:** Unpatched libraries (Log4Shell, OpenSSL CVEs) bypass perimeter firewalls straight into application memory; automate SBOM generation and CVE scanning in CI.

## Recap

- **Defense in depth** stacks independent edge, network, identity, application, and data controls so one flaw never becomes a full breach.
- **Zero Trust** verifies every call — internal or external — using **least privilege**, `NetworkPolicy` isolation, and mTLS.
- Always enforce object-level ownership (`WHERE id = $1 AND customer_id = $2`) on the server to prevent **IDOR**, even when using UUIDs.

Next, you will dive into the identity layer: **authentication, authorization, and OAuth 2.0 with OIDC**.
