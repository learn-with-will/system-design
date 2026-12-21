---
slug: api-gateways
title: "API gateways"
topic: traffic-control
kind: concept
summary: "Consolidate routing, JWT verification, rate limiting, protocol translation, and BFF aggregation at one edge entry point."
goal: "Explain the cross-cutting responsibilities of an API gateway, compare single gateways with BFFs, and keep business logic out of the gateway."
requires: [distributed-rate-limiting]
youtube: PxsWmMQecrU
youtubeLength: "3:23"
aliases: [api-gateway-pattern]
tags: [api-gateway, envoy, bff, microservices, routing]
related: [rate-limiting, distributed-rate-limiting, reverse-proxies-and-health-checks, monoliths-and-microservices]
---
## Why you need it

> **Key idea:** An **API gateway** gives clients **one clean public front door** while handling
> auth, rate limiting, and routing once instead of duplicating them in every microservice.

As BookShelf splits into focused services (Catalog, Checkout, Reviews, Shipping), exposing every
internal service directly to mobile and web browsers causes chaos:
- Clients must track dozens of hostnames and break whenever a backend service splits or moves.
- Every single team has to re-implement JWT verification, rate limiting, CORS, TLS, and request
  logging in Go, Node, and Python.

> **API gateway:** a specialized Layer 7 reverse proxy (such as Envoy, Kong, AWS API Gateway, or
> Traefik) that acts as the unified entry point for client API calls and handles cross-cutting
> concerns.

## Five cross-cutting jobs of an API gateway

1. **Path routing & rewriting:** Maps public URLs (`/api/v1/orders`) to internal clusters
   (`order-service.internal:8080`) so backend refactors stay invisible to clients.
2. **Perimeter authentication:** Validates JWT signatures or API keys once at the edge, dropping
   unauthenticated junk before it hits internal networks.
3. **Rate limiting:** Runs your distributed Redis limiter (lesson 12.3) uniformly across routes.
4. **Protocol translation:** Accepts plain **REST/JSON** from public web browsers and translates
   calls into fast **gRPC/Protobuf** for internal services.
5. **Response aggregation:** Combines multiple internal calls into one payload when appropriate.

Step through a BookShelf checkout call entering through the API gateway:

```sequence
@steps
actor app: BookShelf Web App | public internet
actor gw: API Gateway | Envoy @primary
actor order: Order Service | internal gRPC @green
actor inv: Inventory Service | internal gRPC @blue
app -> gw: POST /api/v1/orders (JSON + Bearer JWT)
= The browser talks to one public URL using standard REST/JSON over HTTPS.
note gw: Verify JWT + check Redis rate limit @green
= Invalid tokens (401) or over-quota bots (429) stop right here at the edge.
gw -> order: gRPC CreateOrder()
= The gateway translates JSON into compact internal gRPC over HTTP/2.
order -> inv: gRPC ReserveStock()
= Internal services coordinate over private networks.
inv --> order: Stock reserved
= Inventory confirms reservation.
order --> gw: OrderResponse (Protobuf)
= Order Service returns the created order.
gw --> app: 201 Created (JSON)
= The gateway translates the reply back to clean JSON for the browser.
```

Here is a real Envoy route configuration showing prefix matching, timeout, retry policy, and JWT
auth at the gateway:

```yaml
# conf/envoy-routes.yaml
routes:
  - match:
      prefix: "/api/v1/orders"
    route:
      cluster: order_service_cluster
      timeout: 3s
      retry_policy:
        retry_on: "5xx"
        num_retries: 2
    typed_per_filter_config:
      envoy.filters.http.jwt_authn:
        provider_name: "bookshelf_auth"
```

## Backend for Frontend (BFF)

A single shared gateway for web, iOS, Android, and partner APIs can turn into a team bottleneck
when mobile screens want compact payloads while desktop wants rich tables.

The **Backend for Frontend (BFF)** pattern deploys thin, dedicated gateways per client type — one
**Web BFF** and one **Mobile BFF** — owned directly by the frontend teams while keeping shared
edge concerns (TLS, WAF, coarse rate limits) in front of them.

> **You might think:** Putting pricing calculations, discount rules, and order workflows inside the
> API gateway saves deploying another service.
>
> **Actually:** Stuffing business logic into the API gateway turns it into an untestable,
> tightly coupled **monolithic bottleneck** that every team fights over. Keep the gateway strictly
> focused on cross-cutting infrastructure: routing, auth, rate limiting, and telemetry.

## Common mistakes

- **Putting domain business logic inside the gateway.** Keep discounts, inventory checks, and
  checkout workflows inside domain services.
- **Deploying a single un-replicated gateway.** Because all client traffic passes through it, the
  gateway must run statelessly across multiple availability zones.
- **Retrying non-idempotent `POST` calls blindly in gateway retry rules.** Retrying `POST /orders`
  on a `504` timeout without idempotency keys causes double charges (covered in Chapter 13).

## Recap

- An **API gateway** provides one public entry point consolidating routing, auth verification,
  rate limiting, protocol translation, and telemetry.
- Use **Backend for Frontend (BFF)** gateways when mobile and web apps need very different
  aggregated payloads.
- Deploy gateways redundantly across zones and keep domain business logic out of them.

**You have finished Chapter 12.** Next, Chapter 13 tackles what happens when networks drop responses
mid-flight: timeouts, retries with exponential backoff and jitter, idempotency keys, and a hands-on
Reliable Checkout Workshop.
