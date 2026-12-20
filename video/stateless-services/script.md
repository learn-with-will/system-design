---
lesson: stateless-services
number: "7.2"
title: "Stateless services and session storage"
next: { number: "7.3", title: "Load balancers: Layer 4 and Layer 7" }
url: https://learn-with-will.github.io/system-design/lesson/stateless-services
---

# Script: Stateless services and session storage

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Server 2 ==logs out== your shopper

**Say:** BookShelf now runs three API servers. A reader signs in on Server 1, adds two books to their cart, and clicks Checkout. When that lands on Server 2, local memory loses their session and logs them out.

**Show:** `READER BROWSER` sends `1. SIGN IN + 2 BOOKS` to `SERVER 1` (`Session in local RAM`, teal), then `2. CHECKOUT` to `SERVER 2` (`No session found`, red alert, x badge), plus red bottom chip `LOGGED OUT MID-CHECKOUT`.

## Scene 2: The key idea
*Source: Why you need it (key idea); Stateful traps versus stateless services (definition)*

**Headline:** Any server must answer ==any request==

**Say:** Horizontal scaling works smoothly only when any server can answer any request without remembering past clicks locally. A stateless service keeps no user sessions or mutable files on local memory or disk between requests.

**Show:** Top chip `ANY SERVER → ANY REQUEST`. `READER BROWSER` linked to three teal outline cards `SERVER 1`, `SERVER 2`, and `SERVER 3` (`No local RAM or disk state`, check badges).

## Scene 3: The sticky session trap
*Source: Stateful traps versus stateless services (sticky session)*

**Headline:** ==Sticky sessions== break scaling and deploys

**Say:** Sticky sessions pin a user to the exact same server for their visit. They look tempting, yet break horizontal scaling: if Server 1 crashes or restarts during a deploy, every pinned reader loses their session.

**Show:** `READER A` and `READER B` pinned with amber links (`PINNED`) to `SERVER 1` (`Crash / deploy restart`, alert + down/x badge) while `SERVER 2` sits separate; bottom red chip `ALL PINNED SESSIONS LOST`.

## Scene 4: Externalizing state
*Source: Stateful traps versus stateless services (externalizing state, flow diagram)*

**Headline:** Move state into ==shared stores==

**Say:** Instead, move state into shared stores: Redis for sessions and carts, PostgreSQL for orders, and object storage for uploaded files. Now Request 1 hits Server 1 and Request 2 hits Server 2 seamlessly.

**Show:** Lesson flow diagram: `READER BROWSER` (`Request 1 & Request 2`) -> `SERVER POOL` (`Server 1 & Server 2 · Stateless`, teal) -> three shared store cards: `SHARED REDIS` (green, `Sessions & carts`), `POSTGRESQL` (blue, `Books & orders`), and `OBJECT STORAGE` (violet, `Uploaded files`). Bottom green chip `KILL, UPGRADE, OR AUTO-SCALE IN SECONDS`.

## Scene 5: Two session designs
*Source: Two ways to handle sessions: Redis versus JWTs (intro, JWT definition)*

**Headline:** Two designs: ==Redis== or signed JWTs

**Say:** Once sessions leave local RAM, teams pick between centralized Redis sessions or stateless J-W-T access tokens. A J-W-T is a compact, cryptographically signed token carried by the client containing user ID, roles, and expiration.

**Show:** Top chip `SESSIONS OUTSIDE APP SERVER RAM` branching to `CENTRALIZED REDIS` (green, `Shared session store`) and `SIGNED JWT` (blue, `RFC 7519 · Client-carried · User ID, roles, expiry`).

## Scene 6: Speed versus instant logout
*Source: Two ways to handle sessions: Redis versus JWTs (comparison table rows 1–3)*

**Headline:** Trade ==network speed== for instant logout

**Say:** Redis takes one fast network call of about zero point five milliseconds, and deleting one session key logs a user out immediately. A J-W-T checks signatures locally with zero network calls, yet stays valid until expiry.

**Show:** Side-by-side comparison cards: `REDIS SESSION STORE` (green outline, `1 network call · ~0.5 ms` + green chip `INSTANT LOGOUT · DEL session:<id>`) vs `JWT ACCESS TOKEN` (blue outline, `Local CPU check · 0 network calls` + amber chip `HARD TO REVOKE UNTIL EXPIRY`).

## Scene 7: Size and role freshness
*Source: Two ways to handle sessions: Redis versus JWTs (comparison table rows 4–5)*

**Headline:** Compare ==cookie size== and fresh roles

**Say:** A Redis cookie carries only a 36-byte random ID and reads fresh roles every time. A J-W-T adds hundreds of bytes to every request, and its roles stay stale until it expires and refreshes.

**Show:** Two side-by-side columns (`REDIS SESSION` green vs `JWT ACCESS TOKEN` amber/blue) across two rows: `SIZE` (`~36-byte random ID` vs `Hundreds of bytes per request`) and `ROLES` (`Always up to date` with check badge vs `Stale until refresh` with warn badge).

## Scene 8: The JWT encryption myth
*Source: Two ways to handle sessions: Redis versus JWTs (You might think / Actually)*

**Headline:** Signed JWTs are ==not encrypted==

**Say:** You might think J-W-T tokens are encrypted and safe for private data. Actually, standard signed J-W-S tokens are only base 64 URL encoded and signed. Anyone can decode every field, so never store passwords or secrets inside.

**Show:** Struck-through myth card `YOU MIGHT THINK: "JWTs are encrypted"`. Below: `SIGNED JWT (JWS)` -> `BASE64URL DECODED` -> `READABLE PAYLOAD` (`sub: usr_482 · role: reader · exp`), plus red chip `NEVER STORE PASSWORDS OR SECRETS`.

## Scene 9: The hybrid compromise
*Source: Two ways to handle sessions: Redis versus JWTs (production compromise)*

**Headline:** Pair short ==JWTs== with Redis refresh

**Say:** Many production teams combine both: short-lived J-W-T access tokens lasting 5 to 15 minutes for fast API checks, paired with longer-lived refresh tokens in Redis so compromised accounts can be revoked immediately.

**Show:** `CLIENT` branching to `SHORT-LIVED JWT` (teal, `5–15 min · Fast local API checks`) and `REDIS REFRESH TOKEN` (green, `Longer-lived · Instant revocation`, check badge), with bottom green chip `FAST CHECKS + IMMEDIATE LOGOUT`.

## Scene 10: Try it — Refactoring login to Redis
*Source: Try it (Step 1, Result)*

**Headline:** Refactor login from ==RAM to Redis==

**Say:** To make BookShelf's login stateless, replace the local memory map with shared Redis using a 24-hour TTL, and store the ID in an HTTP-only, secure, same-site lax cookie. Deleting that key logs out compromised accounts globally in under a millisecond.

**Show:** Left card `LOCAL RAM MAP` (red outline, `sessions = new Map()`, struck through, x badge) -> arrow (`REFACTOR`) -> right card `SHARED REDIS SESSION` (green, `EX 86400 · 24-hour TTL`, check badge). Below: cookie chip `HttpOnly · Secure · SameSite=Lax` and result chip `GLOBAL LOGOUT < 1 MS`.

## Scene 11: Common mistakes — disk and local storage
*Source: Common mistakes (bullets 1–2)*

**Headline:** Avoid ==local disk== and local storage

**Say:** Avoid three common mistakes. First, never save uploads to local container disk, which vanishes on restart; write directly to object storage. Second, never put tokens in browser local storage, where cross-site scripting bugs can read them.

**Show:** Two mistake -> fix rows: Row 1 `LOCAL CONTAINER DISK` (`/tmp or /uploads`, red outline, x badge) -> `OBJECT STORAGE` (`Survives restarts · Shared`, green outline, check badge); Row 2 `BROWSER LOCALSTORAGE` (`Readable by XSS bugs`, red outline, x badge) -> `HTTPONLY + SECURE COOKIE` (`Blocks JavaScript theft`, green outline, check badge).

## Scene 12: Common mistake — 30-day JWTs
*Source: Common mistakes (bullet 3)*

**Headline:** Never ship ==30-day== unstoppable JWTs

**Say:** Third, never give J-W-T access tokens a 30-day lifetime with no revocation plan. A stolen token grants a full month of unstoppable access, so always keep access tokens short-lived.

**Show:** Left red card `30-DAY JWT` (`No revocation plan · Full month of access`, alert + x badge) -> `KEEP SHORT-LIVED` -> right green card `5–15 MIN ACCESS JWT` (`Paired with Redis refresh`, check badge).

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Stateless servers, ready for ==load balancing==

**Say:** Your API servers are now stateless and interchangeable. Next, lesson 7.3 places a smart traffic director in front of them to split requests safely across the pool.

**Show:** Recap checklist ticks in:
- `NO LOCAL SESSIONS OR UPLOADS`
- `REDIS, POSTGRESQL, AND OBJECT STORAGE`
- `SHORT-LIVED JWTS + REDIS REFRESH`

Then end card: `Next · 7.3 Load balancers: Layer 4 and Layer 7` and `learn-with-will.github.io/system-design`.
