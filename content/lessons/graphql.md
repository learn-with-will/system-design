---
slug: graphql
title: "GraphQL"
topic: apis
kind: concept
summary: "Let clients request exact nested fields in one call, while handling caching, N+1 queries, and query complexity safely."
goal: "Explain how GraphQL solves over-fetching and under-fetching, prevent N+1 queries with DataLoader, and choose among REST, gRPC, and GraphQL."
requires: [rpc-and-grpc]
youtube: pBttOfEVzd8
youtubeLength: "3:19"
aliases: [graphql-principles]
tags: [graphql, api, dataloader, n-plus-one, schema]
related: [rest-and-http, api-pagination-and-versioning, rpc-and-grpc]
---
## Why you need it

> **Key idea:** **GraphQL** lets clients ask for **exact nested fields** in one request instead of
> stitching together several fixed REST endpoints.

BookShelf's mobile app wants to render a reader's homepage: the user's name, their two latest
orders, and each book's title.

With standard REST endpoints, the mobile app hits two familiar headaches:

- **Over-fetching:** `GET /api/v1/users/482` returns 40 fields (billing address, preferences,
  timestamps) when the phone screen only needs `name`.
- **Under-fetching:** The phone must make three separate trips — `/users/482`, then
  `/users/482/orders`, then `/books/42` — adding painful latency on slow mobile networks.

## How GraphQL works

> **GraphQL:** an API query language and runtime (created at Facebook in 2012) where the server
> publishes a typed schema and the client specifies the exact fields to return in one response.

The client sends one query to a single `/graphql` endpoint, and the server returns JSON matching
that exact shape:

```json
{
  "query": "query ReaderHome($id: ID!) { reader(id: $id) { name orders(limit: 2) { id totalCents books { title } } } }",
  "variables": { "id": "usr_482" }
}
```

```json
{
  "data": {
    "reader": {
      "name": "Maya Lin",
      "orders": [
        { "id": "ord_9912", "totalCents": 3800, "books": [{ "title": "Designing Data-Intensive Applications" }] }
      ]
    }
  }
}
```

## The trade-offs: caching, N+1 queries, and depth limits

> **Key idea:** Giving clients flexible queries shifts **caching and performance protection** onto
> your backend.

GraphQL's flexibility comes with three real engineering costs:

### 1. Harder HTTP caching
Most GraphQL clients send queries using `HTTP POST` to `/graphql`. Standard CDN and browser caches
key off `GET` URLs, so they cannot cache `POST /graphql` responses automatically without extra
techniques such as **persisted queries** over `GET`.

### 2. The N+1 query problem
> **N+1 problem:** a performance bug where fetching a list of `N` parent rows triggers `N` separate
> follow-up database queries (one per item) instead of one batched query.

Suppose a GraphQL query asks for `20` books and each book's author. A naive field resolver runs
`1` query for the 20 books, then `20` separate queries for each author (`21` queries total).

The fix is the **DataLoader** pattern: collect all author IDs requested during a single request
tick and fetch them in **one batched query** (`WHERE id IN (...)`).

```flow
q: 1 GraphQL query | 20 books + authors @primary
dl: DataLoader | batches 20 author IDs @green
db: Database | 2 queries total (not 21) @blue
q -> dl
dl -> db
```

### 3. Malicious deep queries
Because clients compose their own nested trees, an attacker can send a circular query (`book →
author → books → author → ...` ten levels deep) that exhausts CPU and database memory. Production
GraphQL servers enforce **maximum query depth** and **query complexity budgets**.

> **You might think:** GraphQL replaces your database or eliminates backend work.
>
> **Actually:** GraphQL is only an **API layer**. Every field still runs resolver code against your
> databases or services, so bad schemas can actually make backend load much worse without
> DataLoader and depth limits.

## Choosing between REST, gRPC, and GraphQL

```tree
Picking an API style
  Internal service-to-service call needing speed or streaming?
    [gRPC] Protobuf over HTTP/2 @blue
  Complex UI with many client screens and nested data?
    [GraphQL] Flexible schema + DataLoader @amber
  Public web API, simple resources, or heavy CDN caching?
    [REST] Noun URLs + HTTP semantics @primary
```

## Common mistakes

- **Shipping GraphQL without DataLoader.** Unbatched nested resolvers turn one harmless page load
  into hundreds of database round trips.
- **Leaving query depth unbounded.** One cyclic query can lock up your entire API tier.
- **Adopting GraphQL for a simple CRUD API.** When clients all need the same resource shapes, plain
  REST is simpler to build, cache, and monitor.

## Recap

- **GraphQL** solves over-fetching and under-fetching by letting clients request exact nested
  fields in one round trip.
- Because GraphQL typically uses `POST /graphql`, standard URL-based HTTP caching is harder.
- Use **DataLoader** batching to prevent **N+1** database queries, and enforce query depth and cost
  limits.
- Pick **REST** for public cacheable APIs, **gRPC** for internal service calls, and **GraphQL**
  for rich, multi-client UI graphs.

**You have finished Chapter 4.** Next, Chapter 5 looks underneath BookShelf's API layer to choose
how books, reviews, and orders are stored safely on disk.
