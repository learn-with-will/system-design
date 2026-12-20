---
slug: stateless-services
title: "Stateless services and session storage"
topic: scaling
kind: task
summary: "Move sessions and uploads off app servers into Redis or JWTs so any server can handle any request and deploy safely."
goal: "Refactor stateful login code into a stateless service and choose between centralized Redis sessions and signed JWTs."
requires: [scaling-strategies]
youtube: LjJhK5M97Is
youtubeLength: "3:23"
aliases: [stateless-service-architecture, externalizing-session-state]
tags: [stateless, sessions, redis, jwt, scaling]
related: [scaling-strategies, load-balancers, auth-and-oauth]
---
## Why you need it

> **Key idea:** Horizontal scaling only works smoothly when **any server can answer any request**
> without remembering past clicks in local memory.

BookShelf now runs three API servers. A reader signs in on Server 1, adds two books to their cart,
and clicks **Checkout** — which lands on Server 2. If their login session lives only inside Server
1's RAM, Server 2 suddenly logs them out!

## Stateful traps versus stateless services

> **Stateless service:** a server that stores no user session or mutable files in its own local
> memory or disk between requests.

> **Sticky session:** a workaround that pins a specific user to the exact same backend server for
> their entire visit.

Sticky sessions look tempting, but they break horizontal scaling's biggest benefits. If Server 1
crashes or restarts during a deploy, every reader pinned to Server 1 loses their session.

Instead, move state **out** of app servers into shared stores: Redis for sessions and carts,
PostgreSQL for orders, and object storage for uploaded files.

```flow
reader: Reader Browser | Request 1 & Request 2 @neutral
pool: Server Pool | Server 1 & Server 2 (Stateless) @primary
redis: Shared Redis | Sessions & carts @green
db: PostgreSQL | Books & orders @blue
reader -> pool
pool -> redis
pool -> db
```

Now Request 1 can hit Server 1 and Request 2 can hit Server 2 seamlessly. You can kill, upgrade, or
auto-scale any app server in seconds without dropping a single shopper.

## Two ways to handle sessions: Redis versus JWTs

Once sessions leave local server RAM, teams pick between two main designs:

> **JWT (JSON Web Token):** a compact, cryptographically signed token (RFC 7519) carried by the
> client that embeds claims such as user ID, roles, and expiration time.

| Dimension | Centralized Redis session store | Stateless JWT access token |
|---|---|---|
| Where state lives | Shared Redis cluster | Signed token stored on client |
| Verification cost | 1 fast network call to Redis (~0.5 ms) | Local CPU signature check (0 network calls) |
| Instant logout / revoke | Easy — `DEL session:<id>` logs user out at once | Hard — valid until expiry unless checked against a blocklist |
| Cookie / header size | Tiny (~36-byte random ID) | Larger (hundreds of bytes on every request) |
| Freshness of roles | Always up to date | Stale until the token expires and refreshes |

> **You might think:** JWTs are encrypted, so hiding private user info inside them is safe.
>
> **Actually:** Standard signed JWTs (**JWS**) are only **Base64URL-encoded and signed**, not
> encrypted. Anyone who sees the token can decode and read every field. Never put passwords or
> sensitive secrets inside a JWT payload!

A widely used production compromise combines both: **short-lived JWT access tokens (5–15 minutes)**
for fast API checks, paired with **longer-lived refresh tokens stored in Redis** so you can revoke
compromised accounts immediately.

## Try it

Refactor BookShelf's broken local-memory login into a stateless Redis session handler.

**Step 1. Compare the stateful anti-pattern with the stateless Redis pattern.**

```javascript
// src/stateful-login.js (Before: breaks as soon as you add Server 2)
const sessions = new Map();

app.post('/api/v1/login', (req, res) => {
  const sid = crypto.randomUUID();
  sessions.set(sid, { userId: req.user.id });      // Trapped in this server's RAM!
  res.cookie('sid', sid, { httpOnly: true, secure: true });
  res.sendStatus(204);
});
```

```javascript
// src/stateless-login.js (After: shared across every BookShelf server)
app.post('/api/v1/login', async (req, res) => {
  const sid = crypto.randomUUID();
  const payload = JSON.stringify({ userId: req.user.id, role: 'reader' });

  await redis.set(`session:${sid}`, payload, { EX: 86400 }); // ①
  res.cookie('sid', sid, { httpOnly: true, secure: true, sameSite: 'lax' }); // ②
  res.sendStatus(204);
});
```

① Store the session in shared Redis with a 24-hour TTL (`86400` seconds).
② Set `httpOnly` (blocks JavaScript XSS theft), `secure` (HTTPS only), and `sameSite: 'lax'`.

**Step 2. Inspect what a decoded JWT payload looks like if you choose tokens instead.**

```json
{
  "sub": "usr_482",
  "role": "reader",
  "iat": 1764300000,
  "exp": 1764300900,
  "iss": "auth.bookshelf.example"
}
```

**Result:** Every BookShelf API server is now 100% interchangeable. Deleting `session:<sid>` in
Redis logs out a compromised account globally in under a millisecond.

## Common mistakes

- **Saving uploaded files to local container disk (`/tmp` or `/uploads`).** Container disks vanish
  on restart and are invisible to other servers. Always write uploads straight to object storage.
- **Storing session tokens in browser `localStorage`.** Any cross-site scripting (XSS) bug can read
  `localStorage`; prefer `HttpOnly` + `Secure` cookies.
- **Giving JWTs a 30-day lifetime with no revocation plan.** A stolen token grants a full month of
  unstoppable access. Keep access tokens short-lived.

## Recap

- **Stateless services** keep no user sessions or uploaded files on local server RAM or disk.
- Externalize state into shared Redis (sessions/carts), PostgreSQL (orders), and object storage
  (files) so any server can answer any request.
- **Redis sessions** allow instant logout; **JWTs** skip network lookups per call; pairing
  short-lived JWTs with Redis refresh tokens gives you the best of both.

**Your API servers are now stateless and interchangeable.** Next, lesson 7.3 places a smart traffic
director in front of them to split requests safely across the pool.
