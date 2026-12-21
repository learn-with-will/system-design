---
slug: rate-limiting
title: "Rate limiting fundamentals"
topic: traffic-control
kind: concept
summary: "Protect BookShelf from scrapers, login brute-force, and noisy neighbors using HTTP 429 limits keyed by user, API key, or route."
goal: "Explain the goals of rate limiting, return standard HTTP 429 responses with Retry-After headers, and pick safe rate-limit keys."
requires: [delivery-semantics]
youtube: P2K2uYOMY7c
youtubeLength: "3:19"
aliases: [rate-limiting-fundamentals]
tags: [rate-limiting, http-429, api, security, traffic-control]
related: [rate-limiting-algorithms, distributed-rate-limiting, api-gateways, workshop-rate-limiter]
---
## Why you need it

> **Key idea:** **Rate limiting** caps how fast any single caller can send requests, stopping
> scrapers, buggy loops, and attackers before they starve legitimate readers.

A price-comparison bot begins scraping all 500,000 BookShelf book pages at 3,000 requests per
second. Meanwhile, another script tries 10,000 passwords per minute against `/api/v1/login`.
Without a traffic cap at the front door, your database connection pools dry up and real customers
cannot buy books.

> **Rate limiting:** enforcing a ceiling on the number of requests a client may make within a time
> window, rejecting excess traffic immediately with **`HTTP 429 Too Many Requests`**.

## Four jobs of a rate limiter

1. **Protect backend capacity:** Stop runaway scripts or sudden surges from saturating CPUs and
   database pools.
2. **Slow down abuse:** Throttle credential-stuffing attacks on `/login`, review spam, and
   automated catalog scrapers.
3. **Ensure fair multi-tenant sharing:** Keep one aggressive partner API client ("noisy neighbor")
   from slowing down every other partner.
4. **Enforce product tiers:** Give BookShelf's free publisher API 60 requests/min and its Pro tier
   6,000 requests/min.

```flow
client: API Client | sends 100 req in 1s @neutral
limiter: Rate Limiter | cap: 60 req/min @primary
api: BookShelf API | protected capacity @green
reject: HTTP 429 | Retry-After: 30 @red
client -> limiter
limiter -> api: 1..60 allowed
limiter -> reject: 61..100 blocked
```

## Speaking standard HTTP 429

Always return clear headers so well-behaved clients know when to pause and retry cleanly:

```http
HTTP/1.1 429 Too Many Requests
Content-Type: application/json
Retry-After: 30
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 0
X-RateLimit-Reset: 1764308430

{
  "error": "rate_limit_exceeded",
  "message": "Rate limit exceeded. Try again in 30 seconds."
}
```

- `Retry-After` (RFC 9110) tells the client how many seconds to wait before trying again.
- `X-RateLimit-*` (or the emerging IETF `RateLimit-*` standard headers) expose total quota,
  remaining allowance, and reset time.

## Choosing the right rate-limit key

| Limit key | Works best for | Watch out for |
|---|---|---|
| **User ID / API key** | Authenticated endpoints, SaaS tiers | Does not cover unauthenticated `/login` |
| **Client IP address** | Unauthenticated `/login`, anonymous scrapers | Shared office/university/carrier NAT IPs |
| **Route / global cap** | Expensive endpoints (PDF export, search) | Needs per-user cap too so one user does not hog the route |

> **You might think:** Rate limiting strictly by client IP address is enough for every endpoint.
>
> **Actually:** Hundreds of students on a campus network or shoppers on one mobile carrier share a
> **single public IP** through NAT. An aggressive IP cap blocks innocent readers together. Prefer
> **user ID or API key** for authenticated traffic, and reserve loose IP limits for unauthenticated
> abuse protection.

## Common mistakes

- **Returning HTTP `500` or `403` when a client exceeds quota.** Always return **`429 Too Many
  Requests`** so clients and monitors distinguish throttling from server outages or banned accounts.
- **Letting the rate limiter add 50 ms to every request.** The limiter sits on the hot path of
  every call; it must decide in ~1 ms or less.
- **Forgetting separate, tighter limits on expensive endpoints.** Allowing 600 requests/min on
  `GET /books/42` is fine; allowing 600/min on `POST /login` invites brute-force attacks.

## Recap

- **Rate limiting** caps client request rates to prevent overload, block abuse, ensure fairness,
  and enforce API tiers.
- Reject excess traffic fast with **`HTTP 429 Too Many Requests`** and a **`Retry-After`** header.
- Key limits by **user ID or API key** whenever possible to avoid punishing shared NAT IP
  addresses.

**Now you know what rate limiting protects.** Next, lesson 12.2 compares the five classic
algorithms that count requests and handle traffic bursts.
