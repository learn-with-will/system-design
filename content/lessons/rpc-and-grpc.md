---
slug: rpc-and-grpc
title: "RPC and gRPC"
topic: apis
kind: concept
summary: "How gRPC pairs binary Protocol Buffers with HTTP/2 streaming for fast, strongly typed internal service calls."
goal: "Explain how RPC and gRPC work, define a Protocol Buffers contract, and decide when gRPC fits better than REST."
requires: [rest-and-http]
youtube: JqutPvJ2qdA
youtubeLength: "3:29"
aliases: []
tags: [rpc, grpc, protobuf, http2, api]
related: [rest-and-http, graphql, monoliths-and-microservices]
---
## Why you need it

> **Key idea:** Text-based JSON over REST is great for public web clients, while **gRPC** gives
> internal backend services strict contracts, compact binary messages, and streaming.

As BookShelf grows, internal backend services talk to each other thousands of times per second:
Checkout calls Inventory, Inventory calls Warehouse, and Shipping calls Notifications. Sending
repeated JSON key names as plain text and writing manual client wrappers in every language adds
overhead and drift.

## What RPC and gRPC are

> **RPC (Remote Procedure Call):** a style where calling a remote service looks like calling a
> regular function in your own code.

> **gRPC:** an open-source RPC framework created by Google that pairs **Protocol Buffers** for
> compact binary encoding with **HTTP/2** as its transport.

> **Protocol Buffers (Protobuf):** a language-neutral schema format (`.proto`) and binary wire
> encoding that generates strongly typed client and server code automatically.

Instead of sending `"order_id": "ord_9912"` as text on every request, Protobuf assigns each field a
small integer tag (`1`, `2`, `3`) and encodes values in compact binary bytes.

Here is a real BookShelf `.proto` contract:

```text
// proto/order.proto
syntax = "proto3";

service OrderService {
  rpc GetOrder (OrderRequest) returns (OrderResponse);              // ①
  rpc WatchOrder (OrderRequest) returns (stream OrderStatus);       // ②
}

message OrderRequest {
  string order_id = 1;                                              // ③
}

message OrderResponse {
  string order_id = 1;
  int64 total_cents = 2;
  string status = 3;
}

message OrderStatus {
  string status = 1;
  string updated_at = 2;
}
```

① A standard request-response call (**unary RPC**).
② A **server-streaming** call that pushes live shipment updates over one open channel.
③ Integer field tags (`1`, `2`, `3`) identify fields on the wire instead of repeating field names.

Running the Protobuf compiler generates native client and server types in Go, Java, Python, C#, or
TypeScript from this one source of truth.

## HTTP/2 transport and four call patterns

> **Key idea:** Because gRPC runs over **HTTP/2**, many parallel calls share one TCP connection and
> both sides can stream data continuously.

HTTP/2 brings built-in multiplexing (many simultaneous calls on one connection) and header
compression. That unlocks four communication patterns:

- **Unary:** one request, one response (like `GetOrder`).
- **Server streaming:** one request, a stream of responses (live order-tracking updates).
- **Client streaming:** a stream of requests, one response (uploading a large batch of catalog rows).
- **Bidirectional streaming:** both sides stream messages independently over the same connection.

## REST versus gRPC

| Dimension | REST (JSON over HTTP) | gRPC (Protobuf over HTTP/2) |
|---|---|---|
| Data format | Human-readable text (JSON) | Compact binary (Protobuf) |
| Contract | Optional (OpenAPI spec) | Mandatory `.proto` schema + generated code |
| Browser support | Native in every browser | Needs a translation proxy (`gRPC-Web`) |
| Streaming | Limited (needs SSE or WebSockets) | Native unary, client, server, and bidirectional |
| Debugging | Easy with `curl` and browser DevTools | Needs gRPC tools (such as `grpcurl`) |
| Best fit | Public APIs, browsers, third-party partners | Internal service-to-service calls |

> **You might think:** gRPC is strictly better than REST, so you should use it everywhere.
>
> **Actually:** Browsers cannot speak raw gRPC directly without a proxy, and binary payloads are
> harder for external developers to inspect. Most teams expose **REST** at the public edge and use
> **gRPC** between internal services.

## Common mistakes

- **Renumbering an existing Protobuf field tag.** Field numbers are the binary keys on the wire.
  Changing `string order_id = 1` to `= 4` breaks every deployed client immediately. Mark removed
  numbers `reserved` instead.
- **Using gRPC for a public third-party API without a clear reason.** External partners expect
  plain JSON over HTTPS they can test with `curl` in ten seconds.
- **Forgetting Layer 7 load balancing for gRPC.** Because HTTP/2 multiplexes thousands of calls
  onto one long-lived TCP connection, a simple connection-level balancer sends all traffic to one
  server (Chapter 7 covers this in detail).

## Recap

- **RPC** models remote calls as functions; **gRPC** combines **Protocol Buffers** with **HTTP/2**.
- A `.proto` file acts as a strict contract that generates typed clients and servers across
  languages.
- gRPC supports unary, server-streaming, client-streaming, and bidirectional streaming calls.
- Prefer **REST** for public browser APIs and **gRPC** for high-volume internal backend calls.

**You now know how REST and gRPC divide public and internal traffic.** Next, lesson 4.4 covers a
third style where clients ask for the exact nested fields they want in one round trip.
