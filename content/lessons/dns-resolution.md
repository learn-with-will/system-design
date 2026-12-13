---
slug: dns-resolution
title: "DNS resolution"
topic: networking
kind: concept
summary: "How DNS translates domain names into IP addresses through a cached hierarchy of recursive, root, TLD, and authoritative servers."
goal: "Trace a DNS lookup from browser to authoritative server and explain how TTL caching and GeoDNS affect traffic and migrations."
requires: [ip-tcp-and-udp]
youtube: Y6TNQnU_ch0
youtubeLength: "3:17"
aliases: []
tags: [dns, networking, caching, ttl, anycast]
related: [ip-tcp-and-udp, tls-and-https, content-delivery-networks]
---
## Why you need it

> **Key idea:** Every web request starts with a **DNS lookup** — and DNS caching controls how fast
> you can move traffic during an outage or migration.

Readers type `bookshelf.example`, not `198.51.100.24`. Routers, however, only understand IP
addresses. The **Domain Name System (DNS)** bridges that gap at global scale.

> **DNS (Domain Name System):** a global, hierarchical directory that maps human-readable domain
> names to IP addresses and other service records.

## How a DNS lookup works

> **Key idea:** When a name is not cached, a **recursive resolver** walks down three tiers:
> **Root → TLD → Authoritative**.

Four players handle a fresh lookup:

1. **Recursive resolver:** run by your ISP or a public provider (such as `1.1.1.1` or `8.8.8.8`).
   Your computer asks it once, and it does all the legwork.
2. **Root name servers:** 13 logical addresses (backed by hundreds of physical servers worldwide)
   that point to the right top-level domain (`.com`, `.org`, `.example`).
3. **TLD (Top-Level Domain) servers:** manage all domains under one suffix and point to your
   domain's authoritative servers.
4. **Authoritative name servers:** the source of truth configured by BookShelf's team. They hold
   the actual records and return the final IP address.

Step through a cache-miss lookup for `api.bookshelf.example`:

```sequence
@steps
actor browser: Browser | reader's laptop
actor resolver: Recursive resolver | e.g. 1.1.1.1 @primary
actor root: Root server | (.) @blue
actor tld: TLD server | .example @blue
actor auth: Authoritative NS | bookshelf.example @green
browser -> resolver: Lookup api.bookshelf.example
= First, the browser and OS check their local caches. On a miss, they ask the recursive resolver.
resolver -> root: Who handles .example?
= The resolver asks a root server where the .example TLD servers live.
root --> resolver: Ask these .example TLD servers
= The root server returns a referral to the TLD servers.
resolver -> tld: Who handles bookshelf.example?
= The resolver asks the TLD server for BookShelf's authoritative servers.
tld --> resolver: Ask ns1.bookshelf.example
= The TLD server points to BookShelf's own DNS provider.
resolver -> auth: What is the A record for api.bookshelf.example?
= The resolver queries the authoritative server for the IPv4 address.
auth --> resolver: 198.51.100.24 (TTL 300s)
= BookShelf's DNS replies with the IP and a 300-second cache lifetime.
resolver --> browser: 198.51.100.24
= The resolver caches the answer for 300 seconds and returns it to the browser.
```

Common DNS record types you will see in system design:

| Record | Maps | BookShelf example |
|---|---|---|
| `A` | Name → IPv4 address | `api.bookshelf.example → 198.51.100.24` |
| `AAAA` | Name → IPv6 address | `api.bookshelf.example → 2001:db8::24` |
| `CNAME` | Alias name → another domain name | `www.bookshelf.example → bookshelf.example` |
| `NS` | Domain → authoritative name servers | `bookshelf.example → ns1.dnsprovider.net` |

You can inspect live DNS records and their remaining cache timers with `dig`:

```bash
# Inspect the A record and TTL from 1.1.1.1
dig @1.1.1.1 api.bookshelf.example A +noall +answer
# api.bookshelf.example.   300   IN   A   198.51.100.24
```

## DNS caching and TTL

> **Key idea:** **TTL** trades lookup speed against how fast an IP change spreads across the world.

> **TTL (Time to Live):** the number of seconds a resolver or cache is allowed to reuse a record
> before asking the source again.

Without caching, every click on the web would hammer the 13 root servers. Instead, browsers,
operating systems, and recursive resolvers cache answers for the record's TTL.

> **You might think:** Changing BookShelf's DNS record moves all users to a new server instantly.
>
> **Actually:** Resolvers keep handing out the **old IP** until their cached TTL expires. With an
> `86,400`-second (24-hour) TTL, users can still hit the old server up to a day later.

Before a planned server move, lower the TTL to `60–300` seconds **days in advance** (longer than
the old TTL), perform the cutover, and raise it back once traffic settles.

## Anycast and GeoDNS

> **Key idea:** DNS can steer users to the **nearest healthy data center** before a TCP connection
> even begins.

- **Anycast:** multiple data centers announce the exact same IP address. Internet routers
  automatically send each user's packets to the closest location. Root DNS servers and large
  providers rely on Anycast.
- **GeoDNS / latency-based routing:** the authoritative server checks where the resolver sits. It
  then returns the nearest BookShelf region, such as Frankfurt for Europe or Virginia for US East.

## Common mistakes

- **Leaving TTL at 24 hours right before a migration.** Traffic splits across old and new servers
  for up to a full day. Lower TTL ahead of time.
- **Setting TTL to `0` permanently.** Zero caching sends every single lookup straight to your
  authoritative DNS servers, adding latency and inflating DNS query bills.
- **Relying solely on DNS for instant failover.** Because some resolvers ignore tiny TTLs and
  browsers cache connections, DNS failover typically takes minutes, not milliseconds.

## Recap

- **DNS** resolves domain names to IP addresses via Recursive Resolver → Root → TLD → Authoritative
  servers.
- Common records include `A` (IPv4), `AAAA` (IPv6), `CNAME` (alias), and `NS` (name server).
- **TTL** controls how long resolvers cache an IP and how quickly DNS updates propagate.
- **Anycast** and **GeoDNS** direct readers to nearby regions before the first TCP packet flies.

**Now the browser has BookShelf's address.** Next, lesson 3.3 encrypts the connection before any
password or credit card leaves the laptop.
