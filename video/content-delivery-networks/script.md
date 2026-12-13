---
lesson: content-delivery-networks
number: "3.4"
title: "Content delivery networks"
next: { number: "4.1", title: "REST and HTTP semantics" }
url: https://learn-with-will.github.io/system-design/lesson/content-delivery-networks
---

# Script: Content delivery networks

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Move static files ==closer== to users

**Say:** BookShelf's 200 kilobyte cover images consume 11.1 gigabits per second from Virginia at peak load. A reader in Tokyo pays 200 milliseconds per round trip, and every cold connection needs multiple round trips.

**Show:** READER (Tokyo) linked across an ocean to BOOKSHELF ORIGIN (Virginia) with `~200 ms RTT · TCP + TLS + HTTP`. Below: chips `200 KB COVERS`, `11.1 Gbps PEAK BANDWIDTH`, and `~200 ms PER ROUND TRIP`.

## Scene 2: What a CDN is
*Source: Why you need it (paragraphs 2–3, CDN definition)*

**Headline:** Place ==copies== where your readers live

**Say:** You cannot make light move faster through fiber, but you can place copies in Tokyo. A Content Delivery Network is a global network of proxy servers that caches assets and terminates connections near users.

**Show:** Struck-through card `FASTER LIGHT IN FIBER` beside glowing `CONTENT DELIVERY NETWORK (CDN)` card linked to proxy nodes (`TOKYO`, `GLOBAL PROXY SERVERS`), with chips `CACHES ASSETS` and `TERMINATES CONNECTIONS NEAR USERS`.

## Scene 3: Edge PoPs and origin server
*Source: Why you need it (Edge PoP and Origin server definitions, key idea)*

**Headline:** ==Edge PoPs== sit milliseconds from users

**Say:** Each CDN data center is an edge Point of Presence, or edge pop, often 5 to 15 milliseconds from nearby users. Your origin server still holds the canonical source files behind the CDN.

**Show:** Left-to-right chain: `READER` -> (`5–15 ms`) -> `EDGE POP` (Major city · Internet exchange) -> `ORIGIN SERVER` (App or object storage · Canonical source files). Bottom chip: `STATIC REQUESTS FINISH IN ~10 MS`.

## Scene 4: Static files at the edge
*Source: How a CDN handles static and dynamic traffic (key idea, sequence steps 1–2)*

**Headline:** Static files return ==straight== from the edge

**Say:** When a Tokyo reader requests a cover image, Anycast DNS routes them to the Tokyo edge pop, 8 milliseconds away. TCP and TLS finish in 16 milliseconds, and the cached cover returns without touching Virginia.

**Show:** Three actors: `READER (Tokyo)`, `EDGE POP (Tokyo · 8 ms)`, and `ORIGIN (Virginia · 180 ms, dimmed)`. Sequence arrows between Reader and Edge: `GET /covers/book-42.a8f1c2.webp` (Anycast DNS · TCP + TLS ~16 ms) -> and `200 OK · CACHE HIT (200 KB)` <-. Chip under Origin: `ORIGIN NEVER TOUCHED`.

## Scene 5: Offloading static bandwidth
*Source: How a CDN handles static and dynamic traffic (closing paragraph)*

**Headline:** CDNs absorb ==90% to 98%== of static traffic

**Say:** For static assets like cover images, CSS, JavaScript bundles, and fonts, a CDN often absorbs 90 to 98 percent of requests and bandwidth before they ever touch your origin.

**Show:** Four static asset chips (`COVER IMAGES`, `CSS`, `JS BUNDLES`, `FONTS`) -> `CDN EDGE POPS` (highlight `90%–98%` with growing green bar, `BANDWIDTH & REQUESTS ABSORBED`) -> `ORIGIN SERVER` (`SHIELDED FROM STATIC LOAD`).

## Scene 6: Dynamic API calls
*Source: How a CDN handles static and dynamic traffic (sequence steps 3–6)*

**Headline:** CDNs even accelerate ==dynamic== API calls

**Say:** Next, the reader loads personal account data that cannot live in a public cache. Tokyo forwards the request over a warm, already-open backbone link to Virginia. Dynamic calls finish faster because TLS terminated 8 milliseconds away.

**Show:** Three-actor sequence flow: `READER (Tokyo)` -> `EDGE POP (Tokyo · 8 ms)` -> `ORIGIN (Virginia · 180 ms)`. Arrows: Reader -> Edge (`GET /api/v1/account`), Edge -> Origin (`WARM BACKBONE LINK · REUSED CONNECTION`), Origin -> Edge (`200 OK · ACCOUNT JSON`), Edge -> Reader (`200 OK · TLS TERMINATED 8 MS AWAY`).

## Scene 7: Cache-Control headers
*Source: Cache headers and cache busting (key idea, HTTP example, directives)*

**Headline:** Tell caches to store ==static== files long

**Say:** CDNs and browsers follow HTTP Cache-Control headers. Public lets shared caches store the file. Max-age for one full year keeps it cached, and immutable tells browsers the URL never changes, skipping re-checks.

**Show:** Top response card `HTTP/2 200 OK · cache-control: public, max-age=31536000, immutable` with `RFC 9111` chip. Below, three cards: `PUBLIC` (Shared CDN caches store file), `MAX-AGE=31536000` (1 year · 365 × 86,400 s), and `IMMUTABLE` (URL never changes · skips re-checks).

## Scene 8: Cache busting with content hashes
*Source: Cache headers and cache busting (You might think / Actually)*

**Headline:** Use ==content hashes== for instant updates

**Say:** You might think a one-year cache traps users on an old stylesheet. Actually, put a content hash in the filename. A new deploy points the HTML to a brand-new URL that fetches immediately while older cached files stay harmless.

**Show:** Struck-through myth card `YOU MIGHT THINK: "1-YEAR CACHE TRAPS OLD STYLES"`. Below: `NEW HTML DEPLOY` -> dimmed card `app.a8f1c2.css` (Old cached file · stays harmless) vs bright green card `app.9d4e01.css` (Brand-new URL · fetches immediately, check badge).

## Scene 9: Cold-cache stampede
*Source: Origin shields (paragraph 1)*

**Headline:** Cold files can ==flood== your origin

**Say:** Suppose BookShelf launches a bestseller cover across 200 global edge pops. If every pop misses in the same second, 200 simultaneous requests hit your origin in Virginia.

**Show:** Left fan of edge PoP cards (`200 GLOBAL EDGE POPS · CACHE MISSES WORLDWIDE`) with amber/red arrows converging on `BOOKSHELF ORIGIN (Virginia)` (turns red alert) plus amber counter climbing to `200` (`SIMULTANEOUS ORIGIN REQUESTS`).

## Scene 10: Origin shields
*Source: Origin shields (key idea, flow diagram, paragraph 2)*

**Headline:** ==Origin shields== collapse 200 misses into 1

**Say:** An origin shield places one regional cache tier in front of your origin. The first miss fills the shield, and the other 199 edge pops fetch from the shield so your origin serves the file once.

**Show:** Three-stage flow: `200 EDGE POPS` (First miss + 199 PoPs) -> `ORIGIN SHIELD` (1 regional cache tier · serves 199 PoPs) -> `BOOKSHELF ORIGIN` (Serves file once · green check badge).

## Scene 11: Mistake — Public on private data
*Source: Common mistakes (first item)*

**Headline:** Never mark ==private== pages as public

**Say:** Avoid three common mistakes. First, never set Cache-Control public on personalized account routes, or a shared edge pop can leak one reader's private address to another. Use Cache-Control private and no-store instead.

**Show:** Top struck-through red mistake `CACHE-CONTROL: PUBLIC ON /api/v1/account` -> alert card `SHARED EDGE POP LEAKS PRIVATE ADDRESS` (x badge). Bottom green fix: `CACHE-CONTROL: PRIVATE, NO-STORE` (`Sensitive personal responses`, check badge).

## Scene 12: Mistakes — Unversioned files and missing shields
*Source: Common mistakes (second and third items)*

**Headline:** ==Hash== long-lived files and shield launches

**Say:** Second, caching an unversioned stylesheet for a year forces slow manual purges on every deploy. Third, forgetting an origin shield during a viral launch lets hundreds of expiring pops overwhelm a small origin server.

**Show:** Two mistake-to-fix rows: `styles.css + 1-YEAR MAX-AGE` (Forces slow manual purges) -> `CONTENT-HASHED FILENAME` (Instant deploy updates, check badge); `NO ORIGIN SHIELD ON LAUNCH` (Hundreds of PoPs overwhelm origin) -> `ORIGIN SHIELD TIER` (Absorbs expiring PoP misses, check badge).

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** You have finished ==Chapter 3==

**Say:** You have finished Chapter 3. Next, Chapter 4 begins with REST and HTTP semantics, designing clean API contracts so browsers, mobile apps, and internal services talk to each other cleanly.

**Show:** Four recap ticks (`CDN EDGE POPS: CUT LATENCY & OFFLOAD BANDWIDTH`, `STATIC HITS AT EDGE · WARM LINKS FOR DYNAMIC API`, `1-YEAR CACHE-CONTROL + CONTENT-HASHED FILENAMES`, `ORIGIN SHIELD: 200 POPS COLLAPSED INTO 1 FETCH`), then `Next · 4.1 REST and HTTP semantics` card and `learn-with-will.github.io/system-design`.
