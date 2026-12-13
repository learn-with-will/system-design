---
lesson: rest-and-http
number: "4.1"
title: "REST and HTTP semantics"
next: { number: "4.2", title: "Pagination and versioning" }
url: https://learn-with-will.github.io/system-design/lesson/rest-and-http
---

# Script: REST and HTTP semantics

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Ad-hoc APIs break ==caches== and monitoring

**Say:** BookShelf needs an API for its web storefront and mobile app. Ad-hoc GET deletes or errors wrapped in 200 OK let browsers prefetch deletes and make monitoring miss outages.

**Show:** `WEB STOREFRONT` and `MOBILE APP` linked to `BOOKSHELF API`, branching to two struck-through bad examples: `GET /deleteBook?id=42` (`Browsers prefetch deletes`) and `200 OK · {"error": "failed"}` (`Monitoring misses outages`).

## Scene 2: What REST is
*Source: Why you need it (key idea, REST definition)*

**Headline:** REST speaks standard ==HTTP== everywhere

**Say:** Standard REST conventions over HTTP, defined in RFC 9110, prevent those bugs from day one. REST models addressable resources at stable URLs, so browsers, caches, and proxies know what to cache or retry.

**Show:** `REST OVER HTTP` (`RFC 9110 · Representational State Transfer`) linked to `BROWSERS`, `CACHES`, and `PROXIES` (`Know what is safe to cache or retry`), with chips `ADDRESSABLE RESOURCES`, `STABLE URLS`, and `STANDARD METHODS & CODES`.

## Scene 3: Plural nouns, not verbs
*Source: Resources and HTTP methods (key idea, paragraph 1)*

**Headline:** Put ==plural nouns== in the URL

**Say:** Put plural nouns in the URL and let the HTTP method express the action. Use API version one books or users and orders instead of verb endpoints like get books.

**Show:** Struck-through red cards `/getBooks` and `/createOrder` on the left versus green cards `GET /api/v1/books` and `POST /api/v1/users/482/orders` (with check badges) on the right.

## Scene 4: Safe vs idempotent
*Source: Resources and HTTP methods (Safe and Idempotent definitions)*

**Headline:** Two guarantees: ==safe== and idempotent

**Say:** RFC 9110 defines two method guarantees that infrastructure relies on. A safe method never changes server state, so clients and crawlers call it freely. An idempotent operation leaves the exact same final state once or ten times.

**Show:** Side-by-side cards: `SAFE METHOD` (cyan: `No server state change · Clients & crawlers call freely`) and `IDEMPOTENT` (teal: `Sent 1× or 10× → exact same final state`), with bottom chip `RFC 9110 INFRASTRUCTURE GUARANTEES`.

## Scene 5: The five HTTP methods
*Source: Resources and HTTP methods (method table)*

**Headline:** Know the ==five== core HTTP methods

**Say:** GET is safe and idempotent for reading book 42 with 200 OK. PUT replaces a book and DELETE removes a review, both idempotent. POST creates an order with 201 Created, neither safe nor idempotent.

**Show:** Five-row table of `GET`, `POST`, `PUT`, `PATCH`, and `DELETE` showing Safe?, Idempotent?, BookShelf action, and Typical success code (`200 OK`, `201 Created`, `200 / 204`).

## Scene 6: DELETE vs POST retries
*Source: Resources and HTTP methods (paragraphs after table)*

**Headline:** ==DELETE== repeats cleanly, POST doubles orders

**Say:** Deleting review 7 twice still leaves it gone, so DELETE is idempotent. Sending POST to orders twice creates two orders and can charge a reader twice, which Chapter 13 fixes with idempotency keys.

**Show:** Top green flow: `DELETE review #7 (2×)` -> `REVIEW #7 GONE · IDENTICAL STATE` (check badge). Bottom red flow: `POST /api/v1/orders (2×)` -> `2 ORDERS · CHARGED TWICE` (red alert, x badge). Bottom chip: `CHAPTER 13 · IDEMPOTENCY KEYS MAKE POST RETRIES SAFE`.

## Scene 7: The PATCH myth
*Source: Resources and HTTP methods (You might think / Actually)*

**Headline:** ==PATCH== is not guaranteed idempotent

**Say:** You might think PATCH is always idempotent because it updates one field. Setting a price to 1,999 cents is idempotent, but appending a tag or incrementing a counter is not, so RFC 9110 marks PATCH as not guaranteed idempotent.

**Show:** Struck-through myth card (`YOU MIGHT THINK`: `"PATCH is always idempotent"`). Below: green card `price_cents = 1999` (`Same result every time · Idempotent`, check badge) versus red outline card `Append tag / Increment counter` (`Changes state every call · Not idempotent`, x badge).

## Scene 8: HTTP status code families
*Source: HTTP status codes (key idea, table)*

**Headline:** ==Status codes== are a shared language

**Say:** Status codes are a shared language for clients, caches, and alerts. Two-hundreds signal success and three-hundreds redirect. Four-hundreds are client errors you should not blindly retry, while five-hundreds are server errors that are often retryable.

**Show:** Four status family cards: `2xx SUCCESS` (green: `200 OK · 201 Created · 204 No Content`), `3xx REDIRECT` (cyan: `301 · 302 · 304 Not Modified`), `4xx CLIENT ERROR` (amber: `400 · 401 · 403 · 404 · 409 · 429 · Do not blindly retry`), and `5xx SERVER ERROR` (red: `500 · 502 · 503 · 504 · Often retryable`).

## Scene 9: Try it — Creating an order
*Source: Try it (Steps 1 and 2)*

**Headline:** Return ==201 Created== with a Location header

**Say:** To create a BookShelf order, send a POST request to the plural orders collection for book 42. Return 201 Created with a Location header pointing straight to the new order URL.

**Show:** `CLIENT` -> `BOOKSHELF API` with top request arrow `POST /api/v1/users/usr_482/orders` (`bk_42 · quantity 2 · USD`) and bottom dashed response arrow `201 Created` (`Location: .../orders/ord_9912 · total_cents: 3800`, check badge).

## Scene 10: Try it — Clear 4xx errors
*Source: Try it (Step 3 and Result)*

**Headline:** Return clear ==4xx== codes for bad input

**Say:** Return clear client errors for invalid input: 400 Bad Request for a negative quantity, or 404 Not Found if book 42 is missing. Monitoring separates client mistakes from server outages, and proxies never cache POST.

**Show:** Top two pairs: `NEGATIVE QUANTITY` -> `400 BAD REQUEST` (amber) and `MISSING bk_42` -> `404 NOT FOUND` (amber). Bottom three result chips: `EXACT URL IN LOCATION`, `4XX VS 5XX MONITORING`, and `PROXIES NEVER CACHE POST`.

## Scene 11: Mistakes — GET mutations and fake 200 OK
*Source: Common mistakes (items 1 and 2)*

**Headline:** Never mutate with ==GET== or fake 200

**Say:** Avoid three common mistakes. First, never change data with GET, because search bots and browser pre-fetchers follow GET links automatically. Second, never wrap errors inside 200 OK, or dashboards look healthy and caches store failures.

**Show:** Row 1: struck-through `GET /deleteBook?id=42` -> `BOTS & PRE-FETCHERS DELETE DATA` (x badge). Row 2: struck-through `200 OK · {"error": "Not found"}` -> `DASHBOARDS HEALTHY · CACHES STORE ERROR` (x badge).

## Scene 12: Mistake — 401 vs 403
*Source: Common mistakes (item 3)*

**Headline:** Know ==401 Unauthorized== versus 403 Forbidden

**Say:** Third, never mix up 401 and 403. Return 401 Unauthorized when a reader is not signed in, and 403 Forbidden when they are signed in but lack permission.

**Show:** Side-by-side cards: `401 UNAUTHORIZED` (amber: `Reader is not signed in · Identity missing`) versus `403 FORBIDDEN` (red: `Signed in, but lacks permission · Access denied`).

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** You can now model clean ==HTTP== endpoints

**Say:** You can now model clean HTTP endpoints. Next, lesson 4.2, Pagination and versioning, handles large lists safely and evolves API contracts without breaking older apps.

**Show:** Three green-checked recap lines (`REST: PLURAL NOUN URLS + STANDARD HTTP VERBS`, `RFC 9110: GET SAFE & IDEMPOTENT · PUT & DELETE IDEMPOTENT · POST NEITHER`, `ACCURATE 2XX, 4XX & 5XX CODES KEEP CLIENTS, CACHES & ALERTS HONEST`), then `Next · 4.2 Pagination and versioning` card and `learn-with-will.github.io/system-design`.
