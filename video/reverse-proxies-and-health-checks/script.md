---
lesson: reverse-proxies-and-health-checks
number: "7.5"
title: "Reverse proxies, TLS termination and health checks"
next: { number: "8.1", title: "Single-leader replication" }
url: https://learn-with-will.github.io/system-design/lesson/reverse-proxies-and-health-checks
---

# Script: Reverse proxies, TLS termination and health checks

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Keep ==app servers== focused on BookShelf

**Say:** BookShelf's API servers should focus on catalog and checkout logic, not waste CPU on TLS handshakes, compression, or slow mobile downloads. And when you deploy a new version, in-flight checkouts must finish cleanly instead of crashing mid-payment.

**Show:** Three incoming burden cards (`TLS HANDSHAKES`, `COMPRESSION`, `SLOW MOBILE DOWNLOADS`, amber/red) and a `DEPLOY CRASH` warning hitting `BOOKSHELF API` (`Catalog & checkout`), then shielded by a teal `REVERSE PROXY + DRAINING` barrier.

## Scene 2: What a reverse proxy is
*Source: What a reverse proxy does (definition, forward vs reverse)*

**Headline:** A ==reverse proxy== guards your servers

**Say:** Unlike a forward proxy beside client laptops inside a company network, a reverse proxy like Engine X, Envoy, or Caddy sits at your server entrance. It accepts client connections and forwards cleaned requests inward.

**Show:** Top dimmed strip: `CLIENT LAPTOPS` → `FORWARD PROXY` (`Company network`). Main row below: `CLIENTS` → teal `REVERSE PROXY` (`NGINX · Envoy · Caddy`, `Server entrance`) → `BACKEND FLEET` (`Cleaned requests`).

## Scene 3: TLS termination and compression
*Source: What a reverse proxy does (items 1 and 2)*

**Headline:** Offload ==TLS== and response compression

**Say:** First, TLS termination handles certificates and HTTPS decryption in one place so app code stays clean, while TLS bridging re-encrypts internal hops. Second, the proxy compresses JSON, HTML, and CSS with Brotli or G zip.

**Show:** `HTTPS CLIENT` → `REVERSE PROXY` (`TLS certs & decrypt`, `Brotli / Gzip: JSON, HTML, CSS`) → `BOOKSHELF APP` (`Clean app code`), with dashed internal link labelled `Optional TLS bridging (re-encrypt internal hop)`.

## Scene 4: Slow-client buffering
*Source: What a reverse proxy does (item 3)*

**Headline:** ==Buffer== slow phones, free app workers

**Say:** Third, slow-client buffering reads BookShelf's response in 2 milliseconds, frees the app worker immediately, and trickles bytes out to a slow 3G phone over 4 seconds.

**Show:** `BOOKSHELF APP` (`Worker freed immediately`, check badge) —`2 ms fast read`→ `REVERSE PROXY` (`Buffers response`) —`4 s trickle`→ `SLOW 3G PHONE`. Bottom chip: `APP WORKER NEVER BLOCKED BY SLOW NETWORKS`.

## Scene 5: Header forwarding
*Source: What a reverse proxy does (item 4)*

**Headline:** Forward the ==real client== headers

**Say:** Fourth, header forwarding passes X Forwarded For and X Forwarded Proto inward, so backend logs still see the real client IP and original HTTPS scheme.

**Show:** `CLIENT (HTTPS)` → `REVERSE PROXY` (`Appends headers`) → `BACKEND LOGS` with two highlighted header cards below: `X-Forwarded-For` (`Real client IP`) and `X-Forwarded-Proto` (`Original HTTPS scheme`).

## Scene 6: Active vs passive health checks
*Source: Health checks and graceful draining (active and passive bullets)*

**Headline:** Spot sick servers: ==active== and passive

**Say:** Proxies and load balancers detect sick servers two ways. Active checks probe a lightweight health endpoint every 5 seconds and pull failing servers out. Passive checks watch live traffic and sideline HTTP 500 spikes or dropped connections.

**Show:** Two side-by-side panels: `ACTIVE HEALTH CHECKS` (`GET /healthz · every 5 s`, `After N failures → pull from rotation`, teal) and `PASSIVE HEALTH CHECKS` (`Watches live traffic`, `HTTP 500 spikes or drops → sideline`, amber).

## Scene 7: Liveness vs readiness probes
*Source: Health checks and graceful draining (key idea, Kubernetes table)*

**Headline:** Separate ==liveness== from readiness probes

**Say:** Kubernetes separates two probes. Liveness asks if the process is deadlocked or wedged, and restarts the container on failure. Readiness asks if the app is warmed up for traffic, and removes it from the pool without restarting.

**Show:** Two split probe cards: `LIVENESS PROBE` (`Deadlocked or wedged?`, `/healthz/live` → red chip `RESTART CONTAINER`) and `READINESS PROBE` (`Warmed up & connected?`, `/healthz/ready` → amber chip `REMOVE FROM POOL · NO RESTART`).

## Scene 8: Stopping flapping with hysteresis
*Source: Try it (Step 2, callout 1)*

**Headline:** Stop server ==flapping== with hysteresis

**Say:** Requiring 3 consecutive successful readiness checks, called hysteresis, stops flapping. Without it, an overloaded server fails, recovers once traffic leaves, gets added back too fast, and crashes again.

**Show:** Top cycle: `OVERLOADED` → `FAILS` → `TRAFFIC LEAVES` → `ADDED BACK TOO FAST` → `CRASHES AGAIN` (red `FLAPPING` chip). Bottom fix: three green check tiles (`1 ✓`, `2 ✓`, `3 ✓` · `3 consecutive successes`) → `REJOIN POOL` (check badge) + teal chip `HYSTERESIS`.

## Scene 9: Connection draining
*Source: Health checks and graceful draining (connection draining definition and flow)*

**Headline:** ==Drain== connections before stopping servers

**Say:** When deploying version 2 of BookShelf, never kill version 1 abruptly. With connection draining, the proxy routes 100 percent of new traffic to version 2 while version 1 finishes in-flight checkouts cleanly before exiting.

**Show:** Exact lesson flow: `NEW REQUESTS` → `REVERSE PROXY / LB` → `BOOKSHELF v2` (`100% of new traffic`, green, check badge). Below: `IN-FLIGHT CHECKOUTS` → `BOOKSHELF v1 · DRAINING` (`Finishes open requests, then exits`, amber).

## Scene 10: Myth — deep health checks
*Source: You might think / Actually*

**Headline:** Keep health checks ==local== and fast

**Say:** You might think your health endpoint should check every database and third-party payment gateway. Actually, if a payment API hiccups for 10 seconds, every server fails and gets ejected at once, causing a total outage.

**Show:** Top `YOU MIGHT THINK` struck-through card `"Check every DB & payment gateway in /healthz"`. Below: `PAYMENT API` (`10 s hiccup`, amber) sending red failure links to three `BOOKSHELF` servers (all x badges) → red chip `TOTAL OUTAGE` + green chip `KEEP LIVENESS LOCAL & FAST`.

## Scene 11: Putting proxy and probes together
*Source: Try it (Steps 1, 2, and Result)*

**Headline:** Wire proxy and ==probes== together

**Say:** Engine X terminates TLS on port 443 with compression and forwarded headers, while Kubernetes separates liveness from readiness probes requiring 3 successes. Broken servers stay isolated before users notice.

**Show:** Left card `NGINX EDGE` (`Port 443 TLS · Gzip · X-Forwarded-*`, teal) linked to right card `KUBERNETES PROBES` (`/healthz/live 10 s · /healthz/ready 5 s · 3 successes`, blue) → green chip `BROKEN SERVERS ISOLATED BEFORE USERS NOTICE`.

## Scene 12: Common mistakes
*Source: Common mistakes*

**Headline:** Three proxy and probe ==mistakes==

**Say:** Avoid three mistakes. Trust X Forwarded For only from your own edge proxy, not untrusted callers. Keep external dependencies out of liveness probes, or healthy pods restart in a crash loop. And never set zero draining delay, or deploys drop active checkouts.

**Show:** Three stacked red x-badge mistake cards linked to amber fix/consequence cards:
- `TRUSTING CALLER X-FORWARDED-FOR` → `Trust only your own edge proxy`
- `EXTERNAL CHECKS IN LIVENESS` → `Healthy pods restart in a crash loop`
- `ZERO DRAINING DELAY` → `Drops active checkouts · triggers retries`

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Track 1 done: next, ==replication==

**Say:** You have finished Track 1: Foundations. BookShelf now runs behind a CDN, reverse proxy, load balancer, stateless API servers, Redis cache, and PostgreSQL. Next, lesson 8.1 opens Track 2 by scaling the database across multiple machines with single-leader replication.

**Show:** Recap checklist ticks in:
- `REVERSE PROXY: TLS, COMPRESSION, BUFFERING`
- `PROBES: LIVENESS, READINESS, HYSTERESIS`
- `CONNECTION DRAINING: ZERO-DOWNTIME DEPLOYS`

Then end card: `Next · 8.1 Single-leader replication` and `learn-with-will.github.io/system-design`.
