---
slug: rest-and-http
title: "REST and HTTP semantics"
topic: apis
kind: task
summary: "Model resources with noun URLs, pick accurate HTTP status codes, and respect RFC 9110 safe and idempotent method rules."
goal: "Design noun-based REST endpoints, choose accurate HTTP status codes, and classify safe versus idempotent HTTP methods."
requires: [content-delivery-networks]
youtube: V3RqjZElDMU
youtubeLength: "3:19"
aliases: [rest-and-resource-modeling]
tags: [api, rest, http, idempotency, rfc-9110]
related: [api-pagination-and-versioning, rpc-and-grpc, graphql, idempotency-keys]
---
## Why you need it

> **Key idea:** Clean HTTP APIs let browsers, caches, and proxies understand **what is safe to
> cache or retry** without custom rules.

BookShelf now needs an API for its web storefront and mobile app. If every engineer invents ad-hoc
endpoints like `GET /deleteBook?id=42` or returns `200 OK` with `{"error": "failed"}`, browsers
prefetch deletes by mistake and monitoring tools miss real outages.

Standard **REST** conventions over HTTP (defined in **RFC 9110**) prevent those bugs from day one.

> **REST (Representational State Transfer):** an API style that models data as addressable
> resources at stable URLs and manipulates them with standard HTTP methods and status codes.

## Resources and HTTP methods

> **Key idea:** Put **plural nouns** in the URL and let the **HTTP method** express the action.

Use `/api/v1/books` and `/api/v1/users/482/orders` instead of `/getBooks` or `/createOrder`.

RFC 9110 defines two crucial method guarantees that infrastructure relies on:

> **Safe method:** an HTTP method that does not change server state, so clients and crawlers can
> call it repeatedly without side effects.

> **Idempotent:** an operation where sending the same request once or ten times leaves the server
> in the exact same final state.

| Method | Safe? | Idempotent? | BookShelf action | Typical success code |
|---|---|---|---|---|
| `GET` | Yes | Yes | Read book #42 or list orders | `200 OK` |
| `POST` | No | No | Create a new order | `201 Created` |
| `PUT` | No | Yes | Replace a book's full record | `200 OK` or `204 No Content` |
| `PATCH` | No | Not guaranteed | Apply a partial update | `200 OK` |
| `DELETE` | No | Yes | Remove a review | `200 OK` or `204 No Content` |

Deleting review #7 once removes it. Deleting review #7 a second time still leaves review #7 gone —
the final state is identical, so `DELETE` is idempotent.

By contrast, sending `POST /api/v1/orders` twice creates **two orders** and can charge a reader
twice. Chapter 13 shows how idempotency keys make retries safe for `POST`.

> **You might think:** `PATCH` is always idempotent because it just updates one field.
>
> **Actually:** Setting `price_cents = 1999` is idempotent, but a `PATCH` that appends a tag to an
> array or increments a counter is **not**. RFC 9110 therefore classifies `PATCH` as not
> guaranteed idempotent.

## HTTP status codes

> **Key idea:** Status codes are a shared language for clients, caches, and alerts — never wrap
> errors inside `200 OK`.

| Family | Meaning | Key codes to know |
|---|---|---|
| `2xx` | Success | `200 OK`, `201 Created`, `204 No Content` |
| `3xx` | Redirect | `301 Moved Permanently`, `302 Found`, `304 Not Modified` |
| `4xx` | Client error (do not blindly retry) | `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found`, `409 Conflict`, `429 Too Many Requests` |
| `5xx` | Server error (often retryable) | `500 Internal Server Error`, `502 Bad Gateway`, `503 Service Unavailable`, `504 Gateway Timeout` |

## Try it

Design BookShelf's endpoint for creating a customer order.

**Step 1. Send a `POST` request to the plural orders collection.**

```http
POST /api/v1/users/usr_482/orders HTTP/1.1
Host: api.bookshelf.example
Content-Type: application/json

{
  "items": [{ "book_id": "bk_42", "quantity": 2 }],
  "currency": "USD"
}
```

**Step 2. Return `201 Created` with a `Location` header pointing to the new resource.**

```http
HTTP/1.1 201 Created
Location: /api/v1/users/usr_482/orders/ord_9912
Content-Type: application/json

{
  "id": "ord_9912",
  "status": "pending",
  "total_cents": 3800
}
```

**Step 3. Return a clear `4xx` status when input is invalid** — for example, `400 Bad Request` for
a negative quantity or `404 Not Found` if `bk_42` does not exist.

**Result:** Clients know the exact URL of the new order from `Location`, monitoring distinguishes
client mistakes (`4xx`) from server outages (`5xx`), and proxies never accidentally cache a `POST`.

## Common mistakes

- **Changing data with `GET`.** Search bots and browser link pre-fetchers follow `GET` links
  automatically, which can delete data or trigger charges.
- **Returning `200 OK` with `{"error": "Not found"}`.** Dashboards count the call as healthy, and
  shared caches may store the error as a valid page.
- **Mixing up `401` and `403`.** Return `401 Unauthorized` when the reader is not signed in, and
  `403 Forbidden` when they are signed in but lack permission.

## Recap

- **REST** models data as plural noun URLs manipulated with standard HTTP verbs.
- Under **RFC 9110**, `GET` is safe and idempotent; `PUT` and `DELETE` are idempotent; `POST` is
  neither safe nor idempotent.
- Accurate `2xx`, `4xx`, and `5xx` status codes keep clients, caches, and alerting honest.

**You can now model clean HTTP endpoints.** Next, lesson 4.2 handles large lists safely and
evolves API contracts without breaking older apps.
