---
lesson: tls-and-https
number: "3.3"
title: "TLS and HTTPS"
next: { number: "3.4", title: "Content delivery networks" }
url: https://learn-with-will.github.io/system-design/lesson/tls-and-https
---

# Script: TLS and HTTPS

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Plain HTTP exposes traffic in ==plain text==

**Say:** A customer at a coffee shop enters their password and credit card on BookShelf. Without TLS, plain HTTP sends those bytes unencrypted across every hop, letting anyone snoop or inject fake content.

**Show:** READER (`Coffee shop Wi-Fi`) links through PUBLIC ROUTERS (`Snoop or inject fake content`, red alert) to BOOKSHELF SERVER (`Plain HTTP · unencrypted`). Bottom chip: PLAIN TEXT ACROSS EVERY NETWORK HOP.

## Scene 2: HTTPS and TLS
*Source: Why you need it (HTTPS sentence, TLS definition)*

**Headline:** HTTPS runs HTTP inside a ==TLS== tunnel

**Say:** HTTPS is simply HTTP running inside an encrypted TLS tunnel. Transport Layer Security encrypts connections, verifies server identity, and detects tampering in transit.

**Show:** READER links through a glowing teal TLS TUNNEL (`HTTPS = HTTP inside TLS`) to BOOKSHELF SERVER (`Port 443`). Three chips below: ENCRYPTS CONNECTIONS, VERIFIES IDENTITY, DETECTS TAMPERING.

## Scene 3: Guarantee 1 — Confidentiality
*Source: The three guarantees of TLS (key idea, item 1)*

**Headline:** First guarantee: ==confidentiality== hides your bytes

**Say:** TLS delivers three guarantees together: confidentiality, authentication, and integrity. Confidentiality encrypts traffic so eavesdroppers see only unreadable ciphertext, never passwords, cookies, or order details.

**Show:** Top guarantee strip highlights `1. CONFIDENTIALITY` (teal solid) beside dimmed `2. AUTHENTICATION` and `3. INTEGRITY`. Below, PASSWORDS · COOKIES · ORDERS encrypt into UNREADABLE CIPHERTEXT (green check badge), while EAVESDROPPER sees only scrambled bytes.

## Scene 4: Guarantee 2 — Authentication
*Source: The three guarantees of TLS (item 2)*

**Headline:** Second guarantee: ==authentication== proves identity

**Say:** Authentication proves server identity. BookShelf presents a digital certificate signed by a trusted Certificate Authority, and the browser checks it belongs to bookshelf dot example and has not expired.

**Show:** Top strip highlights `2. AUTHENTICATION`. BOOKSHELF SERVER sends `X.509 certificate` (signed by `Trusted CA`) to BROWSER (`Matches bookshelf.example · not expired`, green check badge).

## Scene 5: Guarantee 3 — Integrity
*Source: The three guarantees of TLS (item 3)*

**Headline:** Third guarantee: ==integrity== catches any tampering

**Say:** Integrity prevents tampering. Cryptographic message authentication codes detect if anyone modifies even a single bit in flight.

**Show:** Top strip highlights `3. INTEGRITY`. BOOKSHELF SERVER sends DATA + MAC (`Message authentication code`) to BROWSER (`Verifies every bit`). ATTACKER card (`Modifies 1 bit in flight`, red alert/strike) triggers TAMPER DETECTED chip.

## Scene 6: TLS 1.3 halves handshake latency
*Source: The TLS 1.3 handshake (key idea, paragraph 1)*

**Headline:** TLS 1.3 cuts handshakes to ==one== round trip

**Say:** Older TLS 1.2 needed two round trips after TCP before sending the first HTTP request. TLS 1.3 halves that to one round trip by sending key shares in its very first message.

**Show:** Side-by-side comparison cards: TLS 1.2 (`2 round trips after TCP`, amber outline) with two bars versus TLS 1.3 (`RFC 8446 · 1-RTT · key share in first message`, teal solid, check badge) with one bar. Bottom chip: HALVES LATENCY & MANDATES FORWARD SECRECY.

## Scene 7: Handshake — ClientHello and ServerHello
*Source: The TLS 1.3 handshake (sequence steps 1–2)*

**Headline:** Both sides swap ==key shares== in one trip

**Say:** After TCP connects on port 443, the browser sends Client Hello with supported ciphers and a temporary public key share. The server replies with Server Hello, its key share, its certificate, and Finished.

**Show:** BROWSER (`Reader's laptop`) and BOOKSHELF SERVER (`Port 443`) exchange two arrows: `ClientHello · cipher list + key share` right, and dashed `ServerHello + Certificate + Finished` left. Bottom chip: 1-RTT HANDSHAKE · IDENTITY + KEY SHARES.

## Scene 8: Handshake — Shared secret and encrypted HTTP
*Source: The TLS 1.3 handshake (sequence steps 3–5)*

**Headline:** Both derive the ==same== secret key independently

**Say:** Using ephemeral Diffie-Hellman, both sides derive the same symmetric session key without sending it over the wire. The browser finishes, sends an encrypted checkout request, and receives an encrypted response.

**Show:** BROWSER and BOOKSHELF SERVER both derive `Identical session key (ECDHE)` (green check badges). Below, arrow right `Finished + encrypted GET /checkout` and dashed arrow left `Encrypted HTTP 200 OK`. Bottom chip: SECRET KEY NEVER CROSSES THE WIRE.

## Scene 9: Hybrid encryption
*Source: Hybrid encryption and forward secrecy (key idea, paragraph 1)*

**Headline:** ==Hybrid== encryption pairs setup with speed

**Say:** Asymmetric math proves identity and agrees on a key over public networks, but it is CPU-heavy. Once the handshake finishes, both sides switch to fast symmetric encryption running at gigabit speeds.

**Show:** Two-stage flow: ASYMMETRIC (HANDSHAKE) (`Proves identity · agrees on key · CPU-heavy`, blue outline) arrowed (`Switch after handshake`) to SYMMETRIC (DATA) (`AES-GCM · ChaCha20-Poly1305 · gigabit speeds`, teal solid, check badge).

## Scene 10: Forward secrecy
*Source: Hybrid encryption and forward secrecy (paragraphs 2–3, definition)*

**Headline:** ==Forward secrecy== protects past sessions from leaks

**Say:** TLS 1.3 mandates forward secrecy with one-time session keys. Every session creates and discards a temporary key pair, so stealing the server's private key years later still cannot unlock recorded traffic.

**Show:** RECORDED PAST SESSIONS (`Temporary ECDHE keys discarded`, green outline, check badge) on the left; STOLEN PRIVATE KEY (`Compromised years later`, red alert/strike) on the right with dashed blocked link `Cannot decrypt past traffic`. Bottom chip: EPHEMERAL KEYS PER SESSION.

## Scene 11: Myth — In transit, not at rest
*Source: Hybrid encryption and forward secrecy (You might think / Actually)*

**Headline:** TLS encrypts data ==only== in transit

**Say:** You might think HTTPS protects data everywhere, including inside your database. Actually, TLS encrypts only in transit over the wire. Once bytes arrive at BookShelf, they are decrypted. Databases and backups need separate encryption at rest.

**Show:** Struck-through myth card YOU MIGHT THINK: `"HTTPS PROTECTS DATA INSIDE THE DATABASE"`. Below: BROWSER → green link (`Encrypted in transit`) → BOOKSHELF SERVER (`Decrypted on arrival`) → amber dashed link → DATABASE & BACKUPS (`Needs encryption at rest · Ch. 17`, amber warn badge).

## Scene 12: Common mistakes — Certificates
*Source: Common mistakes (items 1 and 2)*

**Headline:** Never disable ==certificate== checks or skip renewals

**Say:** Avoid two certificate traps. Disabling certificate checks in internal services defeats authentication and lets attackers impersonate your server. Letting certificates expire blocks every browser with a warning page, so automate renewals with Let's Encrypt.

**Show:** Two struck-through red mistake cards arrowed to green fixes:
- DISABLE CERT CHECKS (`rejectUnauthorized: false · curl -k`) → VERIFY CERTIFICATES (`Stops server impersonation`);
- EXPIRED CERTIFICATES (`Blocks browsers · instant outage`) → AUTOMATE RENEWALS (`ACME · Let's Encrypt`).

## Scene 13: Common mistake — Cold connection latency
*Source: Common mistakes (item 3)*

**Headline:** Cold connections cost ==two== full round trips

**Say:** Also watch cold connection latency. Combining a fresh TCP handshake and TLS 1.3 adds two full round trips, about 300 milliseconds across an ocean, before the first byte of HTML arrives.

**Show:** TCP HANDSHAKE (`1-RTT`, blue) + TLS 1.3 HANDSHAKE (`1-RTT`, teal) linked to an amber Counter climbing to `300 ms` (`2 FULL ROUND TRIPS · ACROSS AN OCEAN · BEFORE FIRST HTML`).

## Scene 14: Close
*Source: Recap; closing line*

**Headline:** Your connection is now ==addressed== and encrypted

**Say:** Your connection is now addressed and encrypted. Next, lesson 3.4, Content delivery networks, shrinks cross-ocean round trips by placing copies of BookShelf's assets close to every reader.

**Show:** Recap ticks:
- CONFIDENTIALITY · AUTHENTICATION · INTEGRITY
- TLS 1.3 HANDSHAKE IN 1-RTT
- HYBRID ENCRYPTION & FORWARD SECRECY
- IN TRANSIT ONLY · AUTOMATE CERT RENEWALS

Then end card: "Next · 3.4 Content delivery networks", the course logo and learn-with-will.github.io/system-design.
