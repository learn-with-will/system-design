---
lesson: rate-limiting
number: "12.1"
title: "Rate limiting fundamentals"
next: { number: "12.2", title: "Rate limiting algorithms" }
url: https://learn-with-will.github.io/system-design/lesson/rate-limiting
---

# Script: Rate limiting fundamentals

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Bots ==drain== pools before real readers arrive

**Say:** A bot scrapes all 500,000 BookShelf book pages at 3,000 requests per second while another script tries 10,000 passwords per minute against login. Without a front-door cap, database pools dry up and real customers cannot buy books.

**Show:** `PRICE BOT` (`3,000 req/s · 500,000 pages`) and `PASSWORD SCRIPT` (`10,000/min · /api/v1/login`) hitting `DB CONNECTION POOLS` (`Dry up`, red alert, x badge), blocking `REAL CUSTOMERS` (`Cannot buy books`).

## Scene 2: What rate limiting is
*Source: Why you need it (definition and flow diagram)*

**Headline:** Cap request rates with ==HTTP 429==

**Say:** Rate limiting caps requests a client may send within a time window. Sending 100 requests in one second against a 60 requests per minute limit lets 1 through 60 pass, while 61 through 100 get HTTP 429 Too Many Requests.

**Show:** Exact lesson flow: `API CLIENT` (`100 req in 1s`) -> `RATE LIMITER` (`Cap: 60 req/min`, teal) -> `BOOKSHELF API` (`1..60 allowed`, green check) and `HTTP 429` (`61..100 blocked · Retry-After: 30`, red x).

## Scene 3: Protect capacity and slow abuse
*Source: Four jobs of a rate limiter (items 1 and 2)*

**Headline:** Protect ==capacity== and throttle login abuse

**Say:** A rate limiter does four jobs. First, it protects backend capacity so runaway scripts or surges never saturate C-P-Us and database pools. Second, it slows down login credential stuffing, review spam, and catalog scrapers.

**Show:** Side-by-side cards: `1. PROTECT CAPACITY` (`Stop runaway scripts & surges · Save CPUs & DB pools`, green) and `2. SLOW DOWN ABUSE` (`Credential stuffing on /login · Review spam · Scrapers`, amber).

## Scene 4: Ensure fairness and enforce tiers
*Source: Four jobs of a rate limiter (items 3 and 4)*

**Headline:** Stop ==noisy neighbors== and enforce API tiers

**Say:** Third, fair sharing keeps one noisy neighbor partner client from slowing every other partner. Fourth, it enforces product tiers, giving BookShelf's free publisher A-P-I 60 requests per minute and its Pro tier 6,000 requests per minute.

**Show:** Left card `3. FAIR SHARING` (`Stop noisy neighbors · Protect other partners`, blue) and right split `4. PRODUCT TIERS`: `FREE PUBLISHER API` (`60 req/min`, slate) vs `PRO TIER` (`6,000 req/min`, teal check).

## Scene 5: Speaking standard HTTP 429
*Source: Speaking standard HTTP 429*

**Headline:** Tell clients ==when== to retry cleanly

**Say:** Return standard HTTP 429 with clear headers so well-behaved clients pause and retry cleanly. Retry-After from RFC 9110 gives wait seconds, like 30, while X Rate Limit headers expose the 60 quota, 0 remaining, and reset time.

**Show:** Visual HTTP response card: `HTTP/1.1 429 Too Many Requests`, `Retry-After: 30` (RFC 9110), `X-RateLimit-Limit: 60`, `X-RateLimit-Remaining: 0`, `X-RateLimit-Reset: 1764308430`. Chip: `OR EMERGING IETF RATELIMIT-* HEADERS`.

## Scene 6: Rate-limit keys — User ID and IP
*Source: Choosing the right rate-limit key (rows 1 and 2)*

**Headline:** Key limits by ==user ID== or IP

**Say:** User ID or A-P-I key fits authenticated endpoints and tiers, though it misses unauthenticated login. Client IP address covers unauthenticated login and anonymous scrapers, but shared office, university, or carrier NAT addresses complicate IP caps.

**Show:** Two comparison cards: `USER ID / API KEY` (`Authenticated endpoints & tiers`, amber warning `Misses unauthenticated /login`) and `CLIENT IP ADDRESS` (`Unauthenticated /login & scrapers`, amber warning `Shared NAT IPs`).

## Scene 7: Rate-limit keys — Route and global caps
*Source: Choosing the right rate-limit key (row 3)*

**Headline:** Guard ==expensive== routes with two caps

**Say:** Use a route or global cap on expensive endpoints such as PDF export and search. Always pair it with a per-user cap too, so one user cannot hog the entire route.

**Show:** `EXPENSIVE ENDPOINTS` (`PDF Export · Search`) -> `ROUTE / GLOBAL CAP` (amber) + `PER-USER CAP` (teal check) -> `SHARED BUDGET PROTECTED` (`One user cannot hog the route`, green).

## Scene 8: Myth vs fact — IP-only limiting
*Source: You might think / Actually*

**Headline:** Shared ==NAT IPs== punish innocent readers

**Say:** You might think rate limiting strictly by client IP works everywhere. Actually, hundreds of campus students or mobile shoppers share one public IP through NAT, so prefer user ID or A-P-I key and reserve loose IP limits for unauthenticated abuse.

**Show:** Struck-through myth `YOU MIGHT THINK: "IP-only limits work for every endpoint"`. Below: `CAMPUS / MOBILE CARRIER` -> `SHARED PUBLIC IP (NAT)` -> `PREFER USER ID / API KEY` (`Loose IP cap for unauthenticated abuse`, green check).

## Scene 9: Mistake 1 — Wrong status codes
*Source: Common mistakes (bullet 1)*

**Headline:** Never return ==500 or 403== on throttling

**Say:** Avoid three common mistakes. First, never return HTTP 500 or 403 when a client exceeds quota. Always return 429 Too Many Requests so monitors distinguish throttling from outages or banned accounts.

**Show:** Two struck-through red cards (`HTTP 500` `Looks like server outage`, `HTTP 403` `Looks like banned account`) -> green card `HTTP 429 TOO MANY REQUESTS` (`Clear throttling signal`, check badge).

## Scene 10: Mistake 2 — Slow hot-path limiter
*Source: Common mistakes (bullet 2)*

**Headline:** Keep hot-path decisions at ==one millisecond==

**Say:** Second, never let the rate limiter add 50 milliseconds to every request. Because it sits on the hot path of every call, it must decide in roughly 1 millisecond or less.

**Show:** `EVERY API CALL (HOT PATH)` -> struck-through red `50 ms SLOW LIMITER` (`Hurts all traffic`) vs green `~1 ms OR LESS` (`Fast allow / block decision`, check badge).

## Scene 11: Mistake 3 — Same cap on every route
*Source: Common mistakes (bullet 3)*

**Headline:** Tighten limits on ==login== and risky routes

**Say:** Third, never forget tighter limits on expensive or sensitive endpoints. Allowing 600 requests per minute on reading book 42 is fine, while allowing 600 per minute on posting to login invites brute-force attacks.

**Show:** Top green card `GET /books/42` (`600 req/min` · `Safe catalog browsing`, check badge). Bottom red card `POST /login` (`600 req/min` · `Invites brute-force attacks`, x badge) -> chip `NEEDS TIGHTER LOGIN CAP`.

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Now you know what ==rate limiting== protects

**Say:** Now you know what rate limiting protects: capacity, abuse prevention, fairness, and A-P-I tiers with HTTP 429 and safe keys. Next, lesson 12.2 compares the five classic algorithms that count requests and handle traffic bursts.

**Show:** Recap checklist ticks in:
- `PREVENT OVERLOAD, ABUSE, NOISY NEIGHBORS & ENFORCE TIERS`
- `REJECT FAST WITH HTTP 429 + RETRY-AFTER`
- `KEY BY USER ID / API KEY OVER SHARED NAT IPS`

Then end card: `Next · 12.2 Rate limiting algorithms` and `learn-with-will.github.io/system-design`.
