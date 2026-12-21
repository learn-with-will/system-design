---
lesson: api-gateways
number: "12.4"
title: "API gateways"
next: { number: "13.1", title: "Network uncertainty and timeouts" }
url: https://learn-with-will.github.io/system-design/lesson/api-gateways
---

# Script: API gateways

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Direct microservice exposure ==duplicates== edge plumbing

**Say:** As BookShelf splits into Catalog, Checkout, Reviews, and Shipping, exposing every service directly causes chaos. Clients track dozens of hostnames that break on refactors, and every team duplicates J-W-T auth, rate limiting, CORS, and TLS across languages.

**Show:** `WEB & MOBILE CLIENTS` tangled across `CATALOG`, `CHECKOUT`, `REVIEWS`, and `SHIPPING` (`Dozens of hostnames · Duplicated JWT, rate limits, CORS, TLS in Go, Node, Python`, red alert).

## Scene 2: What an API gateway is
*Source: Why you need it (definition and key idea)*

**Headline:** Give clients ==one clean== public front door

**Say:** An A-P-I gateway is a specialized Layer 7 reverse proxy like Envoy, Kong, AWS A-P-I Gateway, or Traefik. It gives clients one public front door and handles cross-cutting concerns once instead of duplicating them.

**Show:** `WEB & MOBILE CLIENTS` -> `API GATEWAY (LAYER 7 REVERSE PROXY)` (`Envoy · Kong · AWS API Gateway · Traefik`, teal) -> `INTERNAL SERVICES` (`Catalog · Checkout · Reviews · Shipping`, green check).

## Scene 3: Jobs 1 & 2 — Routing and perimeter auth
*Source: Five cross-cutting jobs of an API gateway (items 1 and 2)*

**Headline:** Route ==public paths== and verify edge auth

**Say:** Gateways handle 5 cross-cutting jobs. First, path routing maps public URLs like orders to internal clusters, hiding backend refactors. Second, perimeter auth validates J-W-T signatures or A-P-I keys once at the edge.

**Show:** Left card `1. PATH ROUTING & REWRITING` (`/api/v1/orders → order-service.internal:8080`, blue) and right card `2. PERIMETER AUTHENTICATION` (`Validate JWT & API keys once at edge`, teal check).

## Scene 4: Jobs 3, 4 & 5 — Limits, translation, aggregation
*Source: Five cross-cutting jobs of an API gateway (items 3, 4 and 5)*

**Headline:** Limit traffic, ==translate== protocols, aggregate replies

**Say:** Third, the gateway runs your distributed Redis rate limiter from lesson 12.3 across routes. Fourth, it translates public REST JSON into fast internal G-RPC and Protobuf. Fifth, it aggregates multiple internal calls into one payload.

**Show:** Three cards: `3. RATE LIMITING` (`Distributed Redis · Lesson 12.3`, amber), `4. PROTOCOL TRANSLATION` (`REST/JSON → gRPC/Protobuf`, teal), and `5. RESPONSE AGGREGATION` (`Combine internal calls`, green).

## Scene 5: Checkout flow — Edge checks
*Source: Sequence diagram (steps 1 and 2)*

**Headline:** Reject invalid tokens and ==bots== at entry

**Say:** Watch a BookShelf checkout call enter the Envoy gateway. The web app sends JSON and a Bearer J-W-T over HTTPS. Envoy verifies the J-W-T and checks Redis rate limits, rejecting invalid tokens with 401 or bots with 429.

**Show:** `BOOKSHELF WEB APP` —`POST /api/v1/orders (JSON + Bearer JWT)`→ `API GATEWAY (ENVOY)` (`Verify JWT + Redis rate limit`, teal check) branching down to red `401 / 429 BLOCKED AT EDGE`.

## Scene 6: Checkout flow — Internal gRPC and reply
*Source: Sequence diagram (steps 3 to 7)*

**Headline:** Translate public ==JSON== into internal gRPC

**Say:** Valid requests pass inward as compact G-RPC over HTTP 2. Order Service calls Inventory Service over private networks to reserve stock, then Envoy translates the Protobuf response back into a 201 Created JSON reply.

**Show:** `API GATEWAY (ENVOY)` —`gRPC CreateOrder()`→ `ORDER SERVICE` —`gRPC ReserveStock()`→ `INVENTORY SERVICE` -> return path `OrderResponse (Protobuf)` -> `201 Created (JSON)` to `WEB APP` (green check).

## Scene 7: Envoy route config
*Source: conf/envoy-routes.yaml*

**Headline:** Configure ==timeouts, retries,== and auth declaratively

**Say:** An Envoy route file declares prefix matching, the target order cluster, a 3-second timeout, 2 retries on 5-X-X server errors, and J-W-T verification in one place without touching backend service code.

**Show:** Compact YAML card (`conf/envoy-routes.yaml`): `prefix: "/api/v1/orders"`, `cluster: order_service_cluster`, `timeout: 3s`, `retry_on: "5xx", num_retries: 2`, `envoy.filters.http.jwt_authn`. Chip: `DECLARATIVE EDGE POLICY`.

## Scene 8: Backend for Frontend (BFF)
*Source: Backend for Frontend (BFF)*

**Headline:** Split gateways with ==Backend for Frontend==

**Say:** One shared gateway becomes a team bottleneck when mobile wants compact payloads and desktop wants rich tables. The Backend for Frontend pattern deploys separate Web and Mobile B-F-F gateways behind shared TLS, W-A-F, and coarse limits.

**Show:** `SHARED EDGE` (`TLS · WAF · Coarse limits`) -> splitting to `WEB BFF` (`Rich desktop tables`, blue) and `MOBILE BFF` (`Compact payloads · iOS & Android`, teal) -> `INTERNAL SERVICES`.

## Scene 9: Myth vs fact — Business logic in the gateway
*Source: You might think / Actually*

**Headline:** Keep ==business logic== out of the gateway

**Say:** You might think putting pricing, discounts, and order workflows inside the gateway saves deploying another service. Actually, that creates an untestable monolithic bottleneck every team fights over. Stick to routing, auth, rate limiting, and telemetry.

**Show:** Struck-through myth `YOU MIGHT THINK: "Put pricing & order rules in gateway"`. Left red `MONOLITHIC BOTTLENECK` (`Untestable · Tightly coupled`, x badge) vs right green `INFRASTRUCTURE ONLY` (`Routing · Auth · Rate limits · Telemetry`, check badge).

## Scene 10: Mistakes 1 & 2 — Domain logic & single point
*Source: Common mistakes (bullets 1 and 2)*

**Headline:** Deploy ==redundantly== and isolate domain rules

**Say:** Avoid three mistakes. First, keep discounts, inventory checks, and checkout workflows inside domain services, never the gateway. Second, never deploy one un-replicated gateway; run statelessly across multiple availability zones.

**Show:** Left red card `MISTAKE 1: DOMAIN LOGIC IN GATEWAY` (`Keep discounts & checkout in services`, x badge) and right red card `MISTAKE 2: SINGLE GATEWAY` (`Run statelessly across multiple AZs`, x badge).

## Scene 11: Mistake 3 — Blind POST retries
*Source: Common mistakes (bullet 3)*

**Headline:** Never blindly ==retry== POST calls on timeouts

**Say:** Third, never let gateway rules retry non-idempotent POST order calls blindly on a 504 timeout. Without idempotency keys, automatic retries cause double charges, which Chapter 13 solves.

**Show:** `GATEWAY RETRY RULE (504 TIMEOUT)` -> `POST /orders (NO IDEMPOTENCY KEY)` (red) -> `DOUBLE CHARGES!` (`Covered in Chapter 13`, alert, x badge).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Chapter 12 done: next, ==reliable communication==

**Say:** You have finished Chapter 12. Next, Chapter 13 tackles what happens when networks drop responses mid-flight: timeouts, retries with exponential backoff and jitter, idempotency keys, and a hands-on Reliable Checkout Workshop.

**Show:** Recap checklist ticks in:
- `ONE PUBLIC FRONT DOOR FOR ROUTING, AUTH, LIMITS & TRANSLATION`
- `USE WEB & MOBILE BFFS WHEN PAYLOADS DIVERGE`
- `DEPLOY ACROSS ZONES · KEEP DOMAIN LOGIC OUT`

Then end card: `Next · 13.1 Network uncertainty and timeouts` and `learn-with-will.github.io/system-design`.
