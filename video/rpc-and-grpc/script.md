---
lesson: rpc-and-grpc
number: "4.3"
title: "RPC and gRPC"
next: { number: "4.4", title: "GraphQL" }
url: https://learn-with-will.github.io/system-design/lesson/rpc-and-grpc
---

# Script: RPC and gRPC

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Internal calls need ==speed== and contracts

**Say:** As BookShelf grows, Checkout calls Inventory, Inventory calls Warehouse, and Shipping calls Notifications thousands of times per second. Sending repeated plain text JSON keys and maintaining manual client wrappers across languages adds overhead and drift.

**Show:** BookShelf internal service chain (`CHECKOUT` -> `INVENTORY` -> `WAREHOUSE`, `SHIPPING` -> `NOTIFICATIONS`), chip `THOUSANDS OF CALLS / SECOND`, and two struck-through/warning cards: `REPEATED TEXT JSON KEYS` (`Wire overhead`) and `MANUAL CLIENT WRAPPERS` (`Drift across languages`).

## Scene 2: REST vs gRPC roles
*Source: Why you need it (key idea)*

**Headline:** REST for public web, ==gRPC== inside

**Say:** Text-based JSON over REST fits public web clients well. Inside the backend, G-RPC gives internal services strict contracts, compact binary messages, and native streaming.

**Show:** Two lanes: `PUBLIC WEB CLIENTS` -> `REST · JSON` (cyan, `Text-based · Public edge`) and `INTERNAL SERVICES` -> `gRPC · BINARY` (teal, `Strict contracts · Compact · Streaming`).

## Scene 3: What RPC and gRPC are
*Source: What RPC and gRPC are (RPC and gRPC definitions)*

**Headline:** ==gRPC== pairs Protocol Buffers with HTTP/2

**Say:** Remote Procedure Call, or RPC, makes calling a remote service look like calling a regular function in your own code. G-RPC is an open-source framework from Google that pairs Protocol Buffers with HTTP 2.

**Show:** `RPC` card (`Remote Procedure Call · Looks like a local function`) feeding into `gRPC` (`Open-source · Created by Google`) powered by `PROTOCOL BUFFERS` (`Compact binary encoding`) + `HTTP/2` (`Transport layer`).

## Scene 4: Protobuf binary wire encoding
*Source: What RPC and gRPC are (Protobuf definition, paragraph 1)*

**Headline:** Protobuf replaces text keys with ==tags==

**Say:** Protocol Buffers is a language-neutral schema and binary wire encoding. Instead of repeating field names like order ID in plain text, it assigns integer tags like 1, 2, and 3 and sends compact binary bytes.

**Show:** Left struck-through/amber card `TEXT JSON` (`"order_id": "ord_9912"` · `Key names repeated every request`) -> arrow -> right green/teal card `BINARY PROTOBUF` (`Tags 1 · 2 · 3` · `Compact binary bytes`).

## Scene 5: The .proto contract
*Source: What RPC and gRPC are (BookShelf .proto contract)*

**Headline:** One ==.proto== contract defines the API

**Say:** A BookShelf dot proto contract defines the Order service in one place. It declares a unary call to fetch an order, a server-streaming call for live shipment updates, and messages with numbered field tags.

**Show:** Compact visual schema panel (`proto/order.proto · proto3`) displaying `service OrderService` (`GetOrder` unary, `WatchOrder` -> `stream OrderStatus`) and `message OrderResponse` (`1: order_id`, `2: total_cents`, `3: status`), with three callout chips: `UNARY RPC`, `SERVER STREAMING`, `INTEGER FIELD TAGS 1, 2, 3`.

## Scene 6: Generated code across languages
*Source: What RPC and gRPC are (Protobuf compiler paragraph)*

**Headline:** Generate typed ==clients== from one schema

**Say:** The Protocol Buffers compiler turns that single source of truth into strongly typed client and server code in Go, Java, Python, C sharp, or TypeScript automatically.

**Show:** `order.proto` (`Single source of truth`) -> `PROTOBUF COMPILER` -> branching arrows to `GO`, `JAVA`, `PYTHON`, `C#`, `TYPESCRIPT`, with bottom chip `STRONGLY TYPED CLIENTS & SERVERS`.

## Scene 7: HTTP/2 transport
*Source: HTTP/2 transport and four call patterns (key idea, paragraph 1)*

**Headline:** ==HTTP/2== shares one TCP connection

**Say:** Running over HTTP 2 brings built-in multiplexing and header compression. Many parallel calls share one TCP connection, and both sides can stream data continuously.

**Show:** `CLIENT` and `SERVER` linked by three parallel animated call lanes inside one `ONE TCP CONNECTION · HTTP/2` pipe, with bottom chips `MULTIPLEXING`, `HEADER COMPRESSION`, `CONTINUOUS STREAMING`.

## Scene 8: Four call patterns
*Source: HTTP/2 transport and four call patterns (four bullets)*

**Headline:** HTTP/2 unlocks ==four== call patterns

**Say:** That unlocks four call patterns. Unary is one request and one response. Server streaming pushes live order updates. Client streaming uploads a large catalog batch for one response. Bidirectional streaming lets both sides send messages independently.

**Show:** 2×2 grid of four cards: `UNARY` (`1 request → 1 response · GetOrder`), `SERVER STREAMING` (`1 request → stream · Live order updates`), `CLIENT STREAMING` (`Stream → 1 response · Catalog batch upload`), `BIDIRECTIONAL STREAMING` (`Stream ↔ Stream · Independent both ways`).

## Scene 9: REST versus gRPC
*Source: REST versus gRPC (table)*

**Headline:** Compare ==REST== and gRPC side by side

**Say:** REST uses readable JSON, runs natively in browsers, and debugs easily with curl and browser tools. G-RPC uses binary Protocol Buffers, requires a dot proto contract and generated code, supports native streaming, and needs G-RPC tools to debug.

**Show:** Comparison table: `Data format` (`JSON text` vs `Protobuf binary`), `Contract` (`Optional OpenAPI` vs `Mandatory .proto + codegen`), `Browser` (`Native in every browser` vs `Needs gRPC-Web proxy`), `Streaming` (`Limited · SSE / WebSockets` vs `Native · all 4 patterns`), `Debugging` (`curl & browser DevTools` vs `gRPC tools · grpcurl`).

## Scene 10: Myth vs fact
*Source: REST versus gRPC (You might think / Actually)*

**Headline:** Put ==REST== outside and gRPC inside

**Say:** You might think G-RPC is strictly better and belongs everywhere. Actually, browsers cannot speak raw G-RPC without a proxy, and binary payloads are harder for external developers to inspect. Most teams expose REST publicly and use G-RPC internally.

**Show:** Top struck-through myth card (`YOU MIGHT THINK`: `"gRPC is strictly better — use it everywhere"`). Below: flow `BROWSER / EXTERNAL` --`REST · JSON`--> `PUBLIC EDGE` --`gRPC · HTTP/2`--> `INTERNAL SERVICES`, with bottom chip `REST AT PUBLIC EDGE · gRPC BETWEEN INTERNAL SERVICES`.

## Scene 11: Mistake 1 — Renumbering tags
*Source: Common mistakes (item 1)*

**Headline:** Never ==renumber== a Protobuf field tag

**Say:** Avoid three common mistakes. First, never renumber an existing field tag. Tags are the binary keys on the wire, so changing order ID from 1 to 4 breaks every deployed client immediately. Mark removed numbers reserved instead.

**Show:** Struck-through red card `order_id = 1 → = 4` (`Breaks every deployed client immediately`, x badge) -> green card `reserved 1;` (`Retire removed numbers safely`, check badge), bottom chip `FIELD TAGS ARE BINARY WIRE KEYS`.

## Scene 12: Mistakes 2 & 3 — Public APIs and L7 load balancing
*Source: Common mistakes (items 2 and 3)*

**Headline:** Keep public APIs JSON and balance ==Layer 7==

**Say:** Second, skip G-RPC for public third-party APIs, because partners expect JSON they can test with curl in ten seconds. Third, use Layer 7 load balancing, because HTTP 2 multiplexes calls onto one TCP connection, so a connection-level balancer sends all traffic to one server.

**Show:** Two rows: Row 1 `PUBLIC 3RD-PARTY API` -> `PARTNERS EXPECT JSON + CURL (10s)` (amber/red warning). Row 2 `ONE LONG-LIVED HTTP/2 TCP` -> `CONNECTION BALANCER PINS 1 SERVER` (red, x badge) alongside `USE LAYER 7 BALANCING (CH. 7)` (teal/green, check badge).

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** REST and ==gRPC== divide public and internal

**Say:** You now know how REST and G-RPC divide public and internal traffic. Next, lesson 4.4, GraphQL, covers a third style where clients ask for the exact nested fields they want in one round trip.

**Show:** Three green-checked recap lines (`gRPC COMBINES BINARY PROTOCOL BUFFERS WITH HTTP/2`, `.PROTO CONTRACTS GENERATE TYPED CLIENTS ACROSS LANGUAGES`, `REST FOR PUBLIC BROWSER APIS · gRPC FOR INTERNAL BACKEND CALLS`), then `Next · 4.4 GraphQL` card and `learn-with-will.github.io/system-design`.
