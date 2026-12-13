---
slug: content-delivery-networks
title: "Content delivery networks"
topic: networking
kind: concept
summary: "Serve static files and accelerate dynamic requests from edge locations close to users while shielding your origin servers."
goal: "Explain how a CDN cuts latency and origin bandwidth using edge PoPs, cache headers, content hashing, and origin shields."
requires: [tls-and-https]
youtube: O3t5lxBqAXI
youtubeLength: "3:14"
aliases: []
tags: [cdn, edge, caching, networking, performance]
related: [dns-resolution, tls-and-https, caching-fundamentals]
---
## Why you need it

> **Key idea:** Move static files **physically closer to users** so requests finish in 10 ms
> instead of crossing an ocean twice.

In Chapter 2, you calculated that serving BookShelf's 200 KB cover images at peak load consumes
**11.1 Gbps** of outgoing bandwidth. Worse, BookShelf's servers sit in Virginia. A reader in Tokyo
pays ~200 ms per round trip — and TCP + TLS + HTTP takes multiple round trips for every cold
connection.

You cannot make light move faster through fiber. You *can* place copies of your files in Tokyo.
That is what a **Content Delivery Network (CDN)** does.

> **Content Delivery Network (CDN):** a globally distributed network of proxy servers that caches
> assets and terminates connections near end users.

> **Edge PoP (Point of Presence):** a CDN data center located in a major city or internet exchange,
> often 5–15 ms away from nearby users.

> **Origin server:** your own application or object storage server that holds the canonical source
> files behind a CDN.

## How a CDN handles static and dynamic traffic

> **Key idea:** CDNs serve cached **static files** straight from the edge and speed up **dynamic
> API calls** by terminating TCP and TLS nearby.

Step through what happens when a BookShelf reader in Tokyo loads a cover image and then checks
their account profile:

```sequence
@steps
actor reader: Reader | Tokyo
actor edge: Edge PoP | Tokyo (8 ms away) @green
actor origin: Origin server | Virginia (180 ms away) @blue
reader -> edge: GET /covers/book-42.a8f1c2.webp
= Anycast DNS routes the reader to the nearby Tokyo edge PoP, where TCP and TLS finish in ~16 ms.
edge --> reader: 200 OK | Cache HIT (200 KB cover)
= The cover image is already cached in Tokyo. The origin server in Virginia never sees this request.
reader -> edge: GET /api/v1/account
= Next, the reader fetches personal account data that cannot be shared in a public edge cache.
edge -> origin: Forward over warm backbone link
= The edge PoP reuses an already-open, tuned connection to Virginia, skipping fresh handshakes.
origin --> edge: 200 OK | Account JSON
= The origin computes the fresh response and sends it back to Tokyo.
edge --> reader: 200 OK | Account JSON
= Even dynamic calls finish faster because TLS terminated 8 ms from the reader.
```

For static assets (cover images, CSS, JavaScript bundles, fonts), a CDN often absorbs **90%–98%**
of bandwidth and requests before they ever touch your origin.

## Cache headers and cache busting

> **Key idea:** Give static assets a **1-year cache header** and put a **content hash** in the
> filename so updates appear immediately.

CDNs and browsers follow standard HTTP `Cache-Control` response headers (RFC 9111):

```http
HTTP/2 200 OK
content-type: image/webp
cache-control: public, max-age=31536000, immutable
etag: "a8f1c290"
```

- `public` lets shared caches (like a CDN) store the file.
- `max-age=31536000` caches it for one full year (`365 × 86,400` seconds).
- `immutable` tells browsers the file at this exact URL will never change, skipping re-checks.

> **You might think:** Setting `max-age=31536000` traps users on an old stylesheet or image for a
> full year.
>
> **Actually:** Include a hash of the file's contents in its filename — for example,
> `app.a8f1c2.css`. When you deploy a new design, the HTML points to `app.9d4e01.css`, which is a
> brand-new URL that fetches immediately while older cached files stay harmless.

## Origin shields

> **Key idea:** An **origin shield** sits between hundreds of edge PoPs and your origin so a cold
> file is fetched once, not 200 times.

Suppose BookShelf releases a new bestseller cover across 200 global edge PoPs. If every PoP has a
cache miss in the same second, 200 simultaneous requests hit your origin in Virginia.

```flow
pops: 200 Edge PoPs | cache misses worldwide @blue
shield: Origin Shield | 1 regional cache tier @primary
origin: BookShelf Origin | serves file once @green
pops -> shield
shield -> origin
```

An **origin shield** places one central cache tier in front of your origin. The first miss fills
the shield. The other 199 PoPs then fetch from the shield instead of hitting your origin.

## Common mistakes

- **Setting `Cache-Control: public` on personalized pages.** Caching `/api/v1/account` at a shared
  edge PoP can leak one reader's private address to another reader! Use `Cache-Control: private,
  no-store` for sensitive personal responses.
- **Using long `max-age` on unversioned filenames.** Caching `styles.css` for a year without a
  content hash forces slow manual cache purges on every deploy.
- **Forgetting an origin shield during viral launches.** Hundreds of PoPs expiring at the same
  moment can overwhelm a small origin server.

## Recap

- A **CDN** places **edge PoPs** near users to cut physical round-trip latency and offload static
  bandwidth from your **origin server**.
- CDNs accelerate both static files (edge cache hits) and dynamic traffic (nearby TCP/TLS
  termination + warm links to origin).
- Combine `Cache-Control: public, max-age=31536000, immutable` with content-hashed filenames for
  fast caching and instant updates.
- An **origin shield** collapses misses from hundreds of PoPs into a single origin fetch.

**You have finished Chapter 3.** Next, Chapter 4 designs clean API contracts for BookShelf so
browsers, mobile apps, and internal services talk to each other cleanly.
