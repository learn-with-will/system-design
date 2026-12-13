---
slug: tls-and-https
title: "TLS and HTTPS"
topic: networking
kind: concept
summary: "How TLS 1.3 encrypts traffic, proves server identity with certificates, and guarantees forward secrecy in one round trip."
goal: "Explain the three guarantees of TLS, trace the TLS 1.3 handshake, and explain hybrid encryption and forward secrecy."
requires: [dns-resolution]
youtube: "--CqRmvCfl4"
youtubeLength: "3:26"
aliases: []
tags: [tls, https, security, networking, cryptography]
related: [ip-tcp-and-udp, dns-resolution, encryption]
---
## Why you need it

> **Key idea:** Without **TLS**, every router and public Wi-Fi hotspot between your reader and
> BookShelf can read and alter traffic in plain text.

A customer sits at a coffee shop and enters their password and credit card on BookShelf. Plain
HTTP sends those bytes unencrypted across every network hop. Anyone sharing the Wi-Fi network can
snoop on the password or inject fake content into the page.

**HTTPS** is simply HTTP running inside an encrypted **TLS** tunnel.

> **TLS (Transport Layer Security):** the cryptographic protocol that encrypts network connections,
> verifies server identity, and detects tampering in transit.

## The three guarantees of TLS

> **Key idea:** TLS gives you **confidentiality**, **authentication**, and **integrity** together.

1. **Confidentiality (encryption):** Eavesdroppers see only unreadable ciphertext, never passwords,
   cookies, or order details.
2. **Authentication (identity):** The server presents a digital **X.509 certificate** signed by a
   trusted **Certificate Authority (CA)**. The browser checks that the certificate really belongs
   to `bookshelf.example` and has not expired.
3. **Integrity (anti-tampering):** Cryptographic message authentication codes detect if anyone
   modifies even a single bit in flight.

## The TLS 1.3 handshake

> **Key idea:** **TLS 1.3** (RFC 8446) cuts handshake latency to **one round trip (1-RTT)** and
> requires **forward secrecy**.

Older TLS 1.2 needed **two round trips** on top of TCP's 1-RTT handshake before sending the first
HTTP request. TLS 1.3 halves that cost to **1-RTT** by sending key-exchange shares in the very
first message.

Step through a TLS 1.3 handshake after TCP connects:

```sequence
@steps
actor browser: Browser | reader's laptop
actor server: BookShelf server | port 443 @primary
browser -> server: ClientHello | cipher list + key share
= The browser lists supported ciphers and includes a fresh temporary public key share.
server --> browser: ServerHello + Certificate + Finished
= The server picks a cipher, sends its own key share, proves its identity with its certificate, and finishes its side.
note browser..server: Both derive the same symmetric session key @green
= Using ephemeral Diffie-Hellman (ECDHE), both sides compute the exact same secret key without ever sending it over the wire.
browser -> server: Finished + encrypted GET /checkout
= The browser confirms the handshake and immediately sends the encrypted HTTP request.
server --> browser: Encrypted HTTP 200 OK
= All application traffic now flows encrypted with a fast symmetric cipher.
```

You can inspect a server's negotiated TLS version and cipher with OpenSSL:

```bash
openssl s_client -connect api.bookshelf.example:443 -tls1_3
# Protocol : TLSv1.3
# Cipher   : TLS_AES_256_GCM_SHA384
```

## Hybrid encryption and forward secrecy

> **Key idea:** TLS uses **asymmetric** math once to agree on a secret, then switches to fast
> **symmetric** encryption for the rest of the connection.

Public-key (asymmetric) cryptography is great for proving identity and agreeing on a key over a
public network, but it is CPU-heavy. Once the handshake finishes, both sides switch to fast
symmetric encryption (such as **AES-GCM** or **ChaCha20-Poly1305**), which modern CPUs run at
gigabit speeds.

TLS 1.3 also mandates **forward secrecy** via ephemeral (one-time) key exchanges (ECDHE).

> **Forward secrecy:** a property ensuring that even if an attacker steals a server's long-term
> private key years later, they still cannot decrypt previously recorded sessions.

Because every session creates and discards its own temporary key pair, compromising the server's
certificate key later does not unlock past customer traffic.

> **You might think:** Turning on HTTPS protects data everywhere, including inside your database.
>
> **Actually:** TLS encrypts data **only in transit** over the network wire. Once bytes arrive at
> BookShelf's server, they are decrypted; database files and backups need separate encryption at
> rest (Chapter 17).

## Common mistakes

- **Disabling certificate checks in internal services.** Setting `rejectUnauthorized: false` or
  `curl -k` defeats authentication and lets an attacker impersonate your server.
- **Letting TLS certificates expire.** An expired certificate blocks every browser with a scary
  warning page, causing an instant outage. Automate renewals (for example, via ACME / Let's
  Encrypt).
- **Forgetting the handshake latency on cold connections.** Combining a fresh TCP (1-RTT) and TLS
  1.3 (1-RTT) handshake adds **2 full round trips** (~300 ms across an ocean) before the first byte
  of HTML arrives.

## Recap

- **TLS** powers HTTPS and provides confidentiality, certificate-based authentication, and
  tamper-detection integrity.
- **TLS 1.3** (RFC 8446) completes the handshake in **1-RTT**, cutting latency in half compared to
  TLS 1.2.
- Hybrid encryption uses asymmetric math during the handshake and fast symmetric ciphers for data.
- **Forward secrecy** uses ephemeral session keys so past traffic stays safe even if a server's
  private key leaks later.

**Your connection is now addressed and encrypted.** Next, lesson 3.4 shrinks cross-ocean round
trips by placing copies of BookShelf's assets close to every reader.
