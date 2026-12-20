---
slug: reverse-proxies-and-health-checks
title: "Reverse proxies, TLS termination and health checks"
topic: scaling
kind: task
summary: "Offload TLS and compression at a reverse proxy, separate liveness from readiness probes, and drain connections for zero-downtime deploys."
goal: "Configure a reverse proxy for TLS termination and compression, separate liveness from readiness checks, and plan connection draining."
requires: [load-balancing-algorithms]
youtube: aICQ1Wd-OBU
youtubeLength: "3:26"
aliases: [reverse-proxies-and-ssl-termination, health-checks-and-failover]
tags: [reverse-proxy, nginx, health-checks, connection-draining, failover]
related: [load-balancers, tls-and-https, api-gateways, failure-domains-and-spofs]
---
## Why you need it

> **Key idea:** A **reverse proxy** shields app servers from TLS work and slow mobile networks,
> while **health checks and connection draining** keep deployments invisible to users.

BookShelf's API servers should focus on catalog and checkout logic. They should not waste CPU on
TLS handshakes, compression, or slow mobile downloads. And when you deploy a new version, in-flight
checkouts must finish cleanly instead of crashing mid-payment.

## What a reverse proxy does

> **Reverse proxy:** a server (such as NGINX, Envoy, or Caddy) sitting in front of your backend
> fleet that accepts client connections on their behalf and forwards cleaned requests inward.

Unlike a *forward proxy* (which sits next to client laptops inside a company network), a reverse
proxy sits at the entrance of your server infrastructure:

1. **TLS termination (or TLS bridging):** Handles certificates and HTTPS decryption in one place so
   app code stays clean. In high-security environments, **TLS bridging** re-encrypts traffic on the
   internal hop too.
2. **Compression:** Compresses JSON, HTML, and CSS with Brotli or Gzip before sending bytes across
   the public internet.
3. **Slow-client buffering:** Reads the fast response from BookShelf's app server in 2 ms, frees the
   app worker immediately, and trickles bytes out to a slow 3G phone over 4 seconds.
4. **Header forwarding:** Passes `X-Forwarded-For` and `X-Forwarded-Proto` so backend logs know the
   real client IP and original HTTPS scheme.

## Health checks and graceful draining

> **Key idea:** Separate **liveness** ("is the process stuck?") from **readiness** ("can it serve
> users right now?"), and **drain** connections before stopping a server.

Load balancers and proxies detect sick servers in two ways:

- **Active health checks:** Periodically call a lightweight endpoint (such as `GET /healthz` every
  5 seconds). After `N` failures in a row, pull the server out of rotation.
- **Passive health checks:** Watch real user traffic; if a server suddenly spikes in HTTP `500`
  errors or dropped connections, sideline it right away.

Kubernetes formalizes two distinct probes:

| Probe | Question it answers | Action when it fails |
|---|---|---|
| **Liveness probe** | Is the process deadlocked or wedged? | Restart the container |
| **Readiness probe** | Is the app ready for traffic (warmed up, connected)? | Remove from load balancer pool (do not restart) |

When deploying version 2 of BookShelf, avoid abruptly killing version 1 containers. Use **connection
draining**:

> **Connection draining:** stopping new traffic to a retiring server while letting its active
> in-flight requests finish cleanly before shutdown.

```flow
new: New Requests | routed to v2 @neutral
old: In-Flight Checkouts | finishing on v1 @neutral
proxy: Reverse Proxy / LB | stops sending new calls to v1 @primary
v2: BookShelf v2 | accepting 100% of new traffic @green
v1: BookShelf v1 (Draining) | finishes open requests, then exits @amber
new -> proxy
proxy -> v2
old -> v1
```

> **You might think:** Your `/healthz` endpoint should run deep checks against every database and
> third-party payment gateway.
>
> **Actually:** Imagine an external payment API hiccups for 10 seconds. If every BookShelf server
> fails its health check because of it, the load balancer ejects **every server at once**, causing
> a total outage. Keep liveness checks local and fast.

## Try it

Configure a reverse proxy and Kubernetes readiness/liveness probes for BookShelf.

**Step 1. Configure NGINX for TLS termination, compression, and forwarding headers.**

```text
# conf/nginx-bookshelf.conf
server {
  listen 443 ssl;
  http2 on;
  server_name api.bookshelf.example;

  ssl_certificate     /etc/ssl/certs/bookshelf.crt;
  ssl_certificate_key /etc/ssl/private/bookshelf.key;

  gzip on;
  gzip_types application/json text/plain text/css;

  location / {
    proxy_pass http://bookshelf_pool;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
  }
}
```

**Step 2. Add separate liveness and readiness probes in Kubernetes.**

```yaml
# k8s/bookshelf-probes.yaml
livenessProbe:
  httpGet:
    path: /healthz/live
    port: 8080
  periodSeconds: 10
  failureThreshold: 3
readinessProbe:
  httpGet:
    path: /healthz/ready
    port: 8080
  periodSeconds: 5
  failureThreshold: 2
  successThreshold: 3    # ①
```

① Requiring `3` consecutive successes (**hysteresis**) stops **flapping**. Without it, an
overloaded server fails, recovers once traffic leaves, gets added back too fast, and crashes again.

**Result:** BookShelf offloads TLS and compression cleanly, isolates broken servers before users
notice, prevents flapping, and deploys new releases without cutting off mid-flight checkouts.

## Common mistakes

- **Trusting `X-Forwarded-For` from untrusted callers.** Anyone can send a fake header; only trust
  the entry appended by your own edge reverse proxy.
- **Checking external dependencies inside a liveness probe.** If a third-party service slows down,
  Kubernetes restarts all your healthy pods in a crash loop.
- **Setting zero connection draining delay.** Killing a container the instant you deploy drops
  active checkout requests and triggers customer retries.

## Recap

- A **reverse proxy** handles TLS termination, response compression, slow-client buffering, and
  `X-Forwarded-*` headers in front of your app servers.
- **Active** checks probe `/healthz` periodically; **passive** checks monitor live error spikes.
- Separate **liveness** (restart deadlocked process) from **readiness** (stop sending traffic), and
  use multi-success thresholds to prevent flapping.
- **Connection draining** lets in-flight requests finish cleanly during deployments.

**You have finished Track 1: Foundations!** BookShelf now runs behind a CDN, reverse proxy, load
balancer, stateless API servers, Redis cache, and PostgreSQL. Next, Track 2 (starting with Chapter
8) scales the database itself across multiple machines.
