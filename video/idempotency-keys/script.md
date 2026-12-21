---
lesson: idempotency-keys
number: "13.3"
title: "Idempotency keys"
next: { number: "13.4", title: "Workshop: reliable order checkout" }
url: https://learn-with-will.github.io/system-design/lesson/idempotency-keys
---

# Script: Idempotency keys

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Dropped checkout replies risk ==double charges==

**Say:** Remember the Two Generals timeout from lesson 13.1. Maya clicks Pay 38 dollars, the server charges her card, and her subway enters a tunnel before 201 Created arrives. Retrying POST orders charges 76 dollars.

**Show:** `MAYA'S PHONE` (`Clicks Pay $38 · Tunnel drops 201`) —`Retry POST /api/v1/orders`→ `UNPROTECTED SERVER` (`2 orders created · $76 charged!`, red alert, x badge).

## Scene 2: Pattern steps 1 & 2 — Generate & look up key
*Source: How the Idempotency Key pattern works (steps 1 and 2)*

**Headline:** Client sends a ==unique key== per checkout

**Say:** Popularized by Stripe's Payments A-P-I, the client generates a unique U-U-I-D token when Maya clicks Pay and reuses it on retries. The server checks its PostgreSQL or Redis table scoped to user I-D and key.

**Show:** Left blue `1. CLIENT APP` (`Generates UUIDv4 · Sends Idempotency-Key · Reuses on retry`) -> right teal `2. SERVER TABLE (POSTGRESQL / REDIS)` (`Lookup scoped to (user_id, key)`).

## Scene 3: Pattern steps 3 & 4 — Record & replay
*Source: How the Idempotency Key pattern works (steps 3 and 4)*

**Headline:** Process once, then ==replay== the saved receipt

**Say:** On first sight, the server marks the key in-progress with a request hash, runs checkout, saves the status and JSON, and marks it completed. Any retry skips business logic and returns the saved response.

**Show:** Left card `3. FIRST TIME SEEN` (`IN_PROGRESS + body hash -> Commit -> Save 201 + COMPLETED`, blue) -> right card `4. RETRY WITH SAME KEY` (`Skip business logic · Return exact saved JSON`, green check).

## Scene 4: Sequence part 1 — Atomic commit, lost reply
*Source: Sequence diagram (steps 1–4)*

**Headline:** Order and key commit ==atomically== together

**Say:** BookShelf App sends POST orders with key 7-F-8-C. The Checkout A-P-I inserts the key in-progress, creates order 9941, and saves 201 atomically in one commit. Then the reply drops inside the subway tunnel.

**Show:** `BOOKSHELF APP` —`POST /orders (7f8c-1a2e)`→ `CHECKOUT API + DB` (`Atomic commit: ord_9941 + 201`, green check) —`201 Created LOST IN TUNNEL`→ `SUBWAY TUNNEL` (red dashed, x badge).

## Scene 5: Sequence part 2 — Safe replay on retry
*Source: Sequence diagram (steps 5–8)*

**Headline:** Retries replay the ==cached 201== safely

**Say:** When signal returns, the app retries with backoff and the exact same Idempotency-Key header. The server finds the completed record and replays the cached 201 Created receipt for order 9941 with zero duplicate charges.

**Show:** `BOOKSHELF APP` —`Retry POST /orders (7f8c-1a2e)`→ `CHECKOUT API` -> `IDEMPOTENCY DB` (`Finds COMPLETED · ord_9941`, teal) -> `REPLAYS CACHED 201 CREATED` (`Zero duplicate order · Zero double charge`, green check).

## Scene 6: Edge case 1 — Concurrent double-clicks
*Source: Two subtle edge cases you must handle (item 1)*

**Headline:** Return ==409 Conflict== on concurrent double-clicks

**Say:** Two subtle edge cases matter. First, Maya double-clicks Pay 50 milliseconds apart. The second request arrives while the first is still running in-progress. Return 409 Conflict with Retry-After 1 so it waits.

**Show:** `DOUBLE-CLICK (50 MS APART)` -> `KEY STATUS: IN_PROGRESS` (amber) -> `409 CONFLICT · RETRY-AFTER: 1` (`Prevents concurrent charge`, red/amber warn badge).

## Scene 7: Edge case 2 — Payload mismatch
*Source: Two subtle edge cases you must handle (item 2)*

**Headline:** Reject reused keys with ==mismatched== bodies

**Say:** Second, a buggy client reuses key 7-F-8-C for a 99-dollar cart instead of 38 dollars. Compare the saved request hash and reject mismatches with 422 Unprocessable Entity.

**Show:** `KEY 7f8c-1a2e` (`Saved hash: $38 cart`) vs `NEW BODY: $99 CART` (`Hash mismatch!`) -> `422 UNPROCESSABLE ENTITY` (red alert, x badge).

## Scene 8: Myth vs fact — Who generates the key
*Source: You might think / Actually*

**Headline:** Only the ==client== can generate the key

**Say:** You might think generating the key on the server is simpler. Actually, if the first reply drops, the client never learns the key, generates a new one on retry, and double-charges anyway.

**Show:** Struck-through myth `YOU MIGHT THINK: "Generate the idempotency key on the server"`. Left red `SERVER-GENERATED KEY` (`Lost reply = new key = double charge`, x badge) vs right green `CLIENT-GENERATED UUID` (`Created before attempt #1`, check badge).

## Scene 9: Try it — Contract & PostgreSQL schema
*Source: Try it (Steps 1 and 2)*

**Headline:** Scope keys by ==user ID== with 24-hour TTL

**Say:** Send the client-generated U-U-I-D header for book 42, quantity 2. In PostgreSQL, store a composite primary key on user I-D and key, request hash, status, cached response, and a 24-hour expiry.

**Show:** Left HTTP card (`POST /api/v1/orders`, `Idempotency-Key: 7f8c1a2e...`, `book_id: 42, quantity: 2`, blue) and right SQL card (`schema/idempotency-keys.sql`, `PRIMARY KEY (user_id, key)`, `request_hash · status · response_body`, `expires_at: +24 hours`, teal check).

## Scene 10: Mistakes 1 & 2 — Global keys & skipped hashes
*Source: Common mistakes (bullets 1 and 2)*

**Headline:** Scope by user and ==verify request hashes==

**Say:** Avoid three mistakes. First, omitting user I-D scope lets a caller guess someone else's key and read their receipt. Second, skipping request hash checks hides buggy key reuse on a new cart.

**Show:** Left red card `MISTAKE 1: GLOBAL KEY TABLE` (`Caller reads another user's receipt`, x badge) and right red card `MISTAKE 2: NO REQUEST HASH CHECK` (`Hides buggy key reuse on new cart`, x badge).

## Scene 11: Mistake 3 — Stuck in-progress locks
*Source: Common mistakes (bullet 3)*

**Headline:** Expire ==in-progress locks== after server crashes

**Say:** Third, never keep in-progress keys forever after a crash. If the server dies before calling the payment provider, delete or time out the lock so the shopper is not locked out.

**Show:** `SERVER CRASH MID-CALL` (`Before payment provider`) -> `STUCK IN_PROGRESS LOCK` (red, x badge) -> `TIMEOUT OR DELETE LOCK` (`Shopper not locked out`, green check).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Track 2 blocks ready: next, ==checkout workshop==

**Say:** You now know how client-generated idempotency keys, request hashes, and 409 or 422 guards make retries safe. With Track 2 complete, lesson 13.4 puts Chapters 8 through 13 together in a Design Workshop: Reliable Order Checkout.

**Show:** Recap checklist ticks in:
- `CLIENT-GENERATED UUID IN IDEMPOTENCY-KEY HEADER`
- `STORE (USER_ID, KEY, REQUEST_HASH, STATUS, RESPONSE) FOR 24H`
- `409 ON IN_PROGRESS RACES · 422 ON BODY MISMATCH`

Then end card: `Next · 13.4 Workshop: reliable order checkout` and `learn-with-will.github.io/system-design`.
