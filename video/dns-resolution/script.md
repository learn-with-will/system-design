---
lesson: dns-resolution
number: "3.2"
title: "DNS resolution"
next: { number: "3.3", title: "TLS and HTTPS" }
url: https://learn-with-will.github.io/system-design/lesson/dns-resolution
---

# Script: DNS resolution

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Every web request starts with ==DNS==

**Say:** Readers type bookshelf dot example, not a raw IP address. Routers only understand IP addresses. DNS, the Domain Name System, bridges that gap as a global, hierarchical directory.

**Show:** A READER card (`bookshelf.example`) links through a glowing DNS card (`Domain Name System · global directory`) to a ROUTER card (`198.51.100.24`). Bottom chip: EVERY WEB REQUEST STARTS WITH A DNS LOOKUP.

## Scene 2: The four players
*Source: How a DNS lookup works (key idea, numbered list)*

**Headline:** Four players resolve an ==uncached== name

**Say:** When a name is not cached, your computer asks a recursive resolver once, and it does the legwork. It walks down three tiers: root, top-level domain, and authoritative servers.

**Show:** A RECURSIVE RESOLVER card (`ISP · 1.1.1.1 · 8.8.8.8`) linked across three tiers:
- 1. ROOT SERVERS (13 logical · hundreds physical);
- 2. TLD SERVERS (.com · .org · .example);
- 3. AUTHORITATIVE NS (BookShelf's source of truth).

## Scene 3: Step 1 — Local cache miss
*Source: How a DNS lookup works (sequence step 1)*

**Headline:** Check local ==caches==, then ask the resolver

**Say:** Trace a cache miss for API dot bookshelf dot example. The browser and operating system check local caches first. On a miss, they ask the recursive resolver.

**Show:** A BROWSER & OS card (`Local cache miss`, amber warn badge) sends `Lookup api.bookshelf.example` to RECURSIVE RESOLVER (`e.g. 1.1.1.1`), while outline ROOT, TLD, and AUTHORITATIVE NS cards wait on the right.

## Scene 4: Step 2 — Root referral
*Source: How a DNS lookup works (list item 2, sequence steps 2–3)*

**Headline:** ==Root== servers point to the top-level domain

**Say:** The resolver asks one of thirteen logical root addresses who handles dot example. Backed by hundreds of physical servers worldwide, root returns a referral to the dot example TLD servers.

**Show:** RECURSIVE RESOLVER queries ROOT SERVER `(.)` (`13 logical · hundreds physical`): `Who handles .example?`. Dashed reply returns `Ask .example TLD servers`, lighting up TLD SERVER (`.example`).

## Scene 5: Step 3 — TLD referral
*Source: How a DNS lookup works (list item 3, sequence steps 4–5)*

**Headline:** ==TLD== servers point to BookShelf's DNS

**Say:** Next, the resolver asks the dot example TLD server, which manages all domains under that suffix. It points straight to BookShelf's own authoritative name servers.

**Show:** RECURSIVE RESOLVER queries TLD SERVER (`.example`) (`All domains under .example`): `Who handles bookshelf.example?`. Dashed reply returns `Ask ns1.bookshelf.example`, lighting up AUTHORITATIVE NS (`BookShelf's DNS provider`).

## Scene 6: Step 4 — Authoritative answer and cache
*Source: How a DNS lookup works (list item 4, sequence steps 6–7)*

**Headline:** The ==authoritative== server returns the IP

**Say:** The resolver queries BookShelf's authoritative server for the A record. It replies with the IP and a three hundred second TTL. The resolver caches that answer and returns it to the browser.

**Show:** RECURSIVE RESOLVER queries AUTHORITATIVE NS (`bookshelf.example`): `A record for api.bookshelf.example?`. Dashed reply returns `198.51.100.24 · TTL 300s`; resolver returns `198.51.100.24` left to BROWSER (`bookshelf.example`), bottom chip `CACHED FOR 300 SECONDS`.

## Scene 7: Common DNS record types
*Source: How a DNS lookup works (record types table)*

**Headline:** Four ==record== types you see everywhere

**Say:** Four DNS records matter most. A maps a name to IP version four, and quad A maps to IP version six. C-name aliases one domain to another, while N S names a domain's authoritative servers.

**Show:** Four stacked rows lighting up in order:
- A (Name → IPv4) → `api.bookshelf.example → 198.51.100.24`;
- AAAA (Name → IPv6) → `api.bookshelf.example → 2001:db8::24`;
- CNAME (Alias → domain) → `www.bookshelf.example → bookshelf.example`;
- NS (Domain → auth NS) → `bookshelf.example → ns1.dnsprovider.net`.

## Scene 8: Why TTL caching matters
*Source: DNS caching and TTL (key idea, definition, paragraph 1)*

**Headline:** ==TTL== trades speed against update propagation

**Say:** Without caching, every click on the web would hammer the thirteen root servers. Browsers, operating systems, and resolvers reuse records for their Time to Live, or TTL, trading speed against how fast updates spread.

**Show:** Top chip: `TTL = SECONDS A CACHE MAY REUSE A RECORD`. Three cache layer cards (`BROWSER CACHE`, `OS CACHE`, `RECURSIVE RESOLVER`) hold `198.51.100.24 · TTL 300s`, shielding `13 ROOT SERVERS`.

## Scene 9: The instant-switch myth
*Source: DNS caching and TTL (You might think / Actually)*

**Headline:** Old ==cached== records outlive your DNS edit

**Say:** You might think editing BookShelf's DNS moves all users instantly. Actually, resolvers hand out the old IP until their TTL expires. With an eighty-six thousand four hundred second, twenty-four hour TTL, old traffic lasts up to a day.

**Show:** A struck-through myth card, YOU MIGHT THINK: `"DNS EDIT MOVES ALL USERS INSTANTLY"`. Below, CACHED RESOLVER (`TTL 86,400s · 24h`) still routes users to OLD SERVER (`Up to 24h later`, red) beside NEW SERVER (`Waiting for TTL expiry`, teal outline).

## Scene 10: Safe migration with TTL
*Source: DNS caching and TTL (final paragraph)*

**Headline:** Lower ==TTL== days before a server move

**Say:** Before a planned server move, lower the TTL to sixty to three hundred seconds days in advance, longer than the old TTL. Cut over, then raise it back once traffic settles.

**Show:** Three linked timeline cards:
- 1. DAYS IN ADVANCE (`Lower TTL to 60–300s · > old TTL`, amber);
- 2. CUTOVER (`Switch record to new IP`, teal);
- 3. TRAFFIC SETTLES (`Raise TTL back up`, green with check badge).

## Scene 11: Anycast routing
*Source: Anycast and GeoDNS (key idea, Anycast bullet)*

**Headline:** ==Anycast== routes one IP to the nearest site

**Say:** DNS steers users to the nearest healthy data center before TCP even begins. With Anycast, multiple data centers announce the exact same IP, and internet routers send packets to the closest site. Root DNS servers rely on it.

**Show:** USER sends packets to INTERNET ROUTERS (`Closest location`), routing with a glowing green arrow to NEAREST DATA CENTER (`Same IP`, green) versus dimmed DISTANT DATA CENTER (`Same IP`, slate outline). Bottom chip: USED BY ROOT DNS SERVERS & LARGE PROVIDERS.

## Scene 12: GeoDNS and latency-based routing
*Source: Anycast and GeoDNS (GeoDNS bullet)*

**Headline:** ==GeoDNS== returns the closest regional IP

**Say:** With Geo DNS, or latency-based routing, the authoritative server checks where the resolver sits and returns the nearest BookShelf region, such as Frankfurt for Europe or Virginia for U S East.

**Show:** AUTHORITATIVE NS (`Checks resolver location`, teal) returns `Frankfurt` to EUROPE RESOLVER (blue) and `Virginia` to US EAST RESOLVER (cyan). Bottom chip: STEERS USERS BEFORE THE FIRST TCP PACKET.

## Scene 13: Common DNS mistakes
*Source: Common mistakes (all 3 items)*

**Headline:** Three ==DNS== mistakes that hurt reliability

**Say:** Watch for three traps. Leaving TTL at twenty-four hours splits migration traffic. Setting TTL to zero permanently adds latency and query bills. And DNS failover takes minutes, not milliseconds, so never rely on DNS alone.

**Show:** Three struck-through red mistake cards on the left linked to green cards on the right:
- 24H TTL BEFORE MIGRATION (`Splits traffic up to a day`) → LOWER TTL DAYS AHEAD (`Longer than the old TTL`);
- TTL = 0 PERMANENTLY (`Adds latency & query bills`) → KEEP SENSIBLE CACHING (`Shield authoritative servers`);
- DNS-ONLY INSTANT FAILOVER (`Ignored tiny TTLs & cached conns`) → TAKES MINUTES, NOT MS (`Never rely on DNS alone`).

## Scene 14: Close
*Source: Recap; closing line*

**Headline:** Now the browser has BookShelf's ==address==

**Say:** Now the browser has BookShelf's address. Next, lesson 3.3, TLS and HTTPS, encrypts the connection before any password or credit card leaves the laptop.

**Show:** A quick recap list ticks in:
- RESOLVER → ROOT → TLD → AUTHORITATIVE
- RECORDS: A · AAAA · CNAME · NS
- TTL TRADES SPEED FOR PROPAGATION
- ANYCAST & GEODNS STEER TO NEARBY REGIONS

Then the end card: "Next · 3.3 TLS and HTTPS", the course logo and learn-with-will.github.io/system-design.
