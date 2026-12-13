---
slug: ip-tcp-and-udp
title: "IP packets, TCP and UDP"
topic: networking
kind: concept
summary: "How the internet breaks data into best-effort IP packets, and how TCP and UDP trade delivery guarantees for speed."
goal: "Explain best-effort IP packet delivery and choose between reliable TCP streams and lightweight UDP datagrams."
requires: [units-and-latency-numbers]
youtube: 4bcofR9k71Q
youtubeLength: "3:20"
aliases: [packets-and-the-ip-layer, tcp-vs-udp]
tags: [networking, ip, tcp, udp, packets]
related: [dns-resolution, tls-and-https, rest-and-http]
---
## Why you need it

> **Key idea:** Every network call is **unreliable by default** — packets can drop, arrive late, or
> show up out of order.

When a reader opens BookShelf, their browser sends a request across Wi-Fi routers, internet
providers, and undersea cables. Before designing APIs or distributed databases, you need to know
how bytes actually travel across that wire — and why every extra round trip costs real latency.

## Packets and the IP layer

> **Key idea:** The **Internet Protocol (IP)** splits data into small envelopes and routes each one
> on a best-effort basis.

Unlike old telephone lines that reserved one dedicated wire per call, the internet uses packet
switching. Data is sliced into small chunks called **IP packets**. Each packet carries a source IP
address, a destination IP address, and a piece of payload.

> **IP (Internet Protocol):** the Layer 3 networking protocol that addresses hosts (IPv4 or IPv6)
> and routes independent packets across routers toward their destination.

IP offers only **best-effort delivery**. It makes no promises:

- **Packets can arrive out of order** because routers may send two packets along different paths.
- **Packets can be dropped** when a busy router's queue overflows.
- **Packets can be duplicated** when a link retries a frame.

Every network link has a **Maximum Transmission Unit (MTU)** — the largest single packet it can
carry without splitting it apart.

> **MTU (Maximum Transmission Unit):** the maximum packet size a network link accepts in one frame,
> typically `1,500 bytes` on the public internet.

An IPv4 header uses `20 bytes`, leaving up to `1,480 bytes` for transport headers and data. Modern
hosts use Path MTU Discovery to learn the smallest MTU along a route so routers do not silently drop
oversized packets.

## TCP: reliable, ordered byte streams

> **Key idea:** **TCP** turns lossy IP packets into a reliable, in-order stream — at the cost of a
> setup handshake and retry pauses.

> **TCP (Transmission Control Protocol):** a connection-oriented Layer 4 protocol that guarantees
> every byte arrives intact and in order.

BookShelf's checkout cannot afford a missing price digit or a scrambled address. TCP solves IP's
unreliability using sequence numbers, acknowledgments, checksums, and automatic retries. It also
adds **flow control** (preventing a fast sender from flooding a slow receiver) and **congestion
control** (slowing down when the network gets crowded).

Before sending a single byte of web data, TCP opens a connection with a **three-way handshake**:

```sequence
@steps
actor client: Browser | BookShelf reader
actor server: BookShelf server @primary
client -> server: SYN (Seq = X)
= The browser asks to open a connection and picks a starting sequence number.
server --> client: SYN-ACK (Seq = Y, Ack = X + 1)
= The server accepts, acknowledges X, and picks its own starting number Y.
client -> server: ACK (Ack = Y + 1)
= The browser confirms Y. One full round trip has now elapsed.
client -> server: HTTP request | GET /books/42
= The browser can finally send the BookShelf request alongside or right after ACK.
server --> client: HTTP response | 200 OK
= The server replies over the established stream.
```

Reliability comes with two costs:

1. **Setup latency:** Opening a fresh TCP connection costs **1 full round trip (1-RTT)** before the
   server receives your request. Across an ocean (~150 ms), that handshake alone takes ~150 ms.
2. **Head-of-line blocking:** Because TCP delivers bytes strictly in order, one dropped packet
   stalls every later packet behind it until the missing packet is resent.

> **Head-of-line blocking:** a delay where later packets that have already arrived must wait in a
> buffer until one earlier lost packet is retransmitted.

## UDP: lightweight datagrams

> **Key idea:** **UDP** skips handshakes and retries so packets leave immediately with minimal
> overhead.

> **UDP (User Datagram Protocol):** a connectionless Layer 4 protocol that sends independent
> messages (datagrams) with an 8-byte header and no delivery guarantees.

UDP does not shake hands, reorder packets, or retransmit losses. If a packet drops, it is gone.

| Property | TCP | UDP |
|---|---|---|
| Connection setup | Three-way handshake (1-RTT) | None (send immediately) |
| Delivery | Guaranteed via retries | Best-effort (drops stay lost) |
| Ordering | Strict byte order | Unordered datagrams |
| Flow & congestion control | Built in | None (app must manage it) |
| Header size | 20–60 bytes | 8 bytes |
| Typical uses | Web pages (HTTP/1.1, HTTP/2), databases, email | DNS lookups, voice/video calls, live games, HTTP/3 (QUIC) |

> **You might think:** TCP is always better than UDP because losing data sounds bad.
>
> **Actually:** For a live voice call or multiplayer game, resending a 200 ms-old audio slice is
> useless — it only adds lag. Modern **HTTP/3** also runs **QUIC** over UDP to keep reliability
> while removing TCP's head-of-line blocking between independent files.

## Common mistakes

- **Opening a brand-new TCP connection for every request.** Repeating the 1-RTT handshake on every
  call wastes huge latency. Reuse open connections with HTTP keep-alive and connection pools.
- **Using TCP for real-time audio or video.** Waiting to retransmit one dropped video frame freezes
  the entire stream instead of smoothly skipping one frame.
- **Blocking all ICMP packets at a firewall.** Blocking ICMP "Fragmentation Needed" errors breaks
  Path MTU Discovery and causes large responses to hang silently.

## Recap

- **IP** slices data into packets (typically `1,500 B` MTU) and routes them best-effort with no
  order or delivery guarantee.
- **TCP** builds a reliable, ordered byte stream via a 1-RTT three-way handshake, retries, flow
  control, and congestion control, at the cost of head-of-line blocking.
- **UDP** sends lightweight 8-byte-header datagrams with zero setup delay and no retries.
- **HTTP/3 (QUIC)** runs over UDP to deliver reliable, independent streams without TCP
  head-of-line blocking.

**You now know how packets cross the wire.** Next, lesson 3.2 explains how a browser turns a human
domain name like `bookshelf.example` into a numerical address.
