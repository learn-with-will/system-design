---
lesson: ip-tcp-and-udp
number: "3.1"
title: "IP packets, TCP and UDP"
next: { number: "3.2", title: "DNS resolution" }
url: https://learn-with-will.github.io/system-design/lesson/ip-tcp-and-udp
---

# Script: IP packets, TCP and UDP

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Every network call is ==unreliable== by default

**Say:** When a reader opens BookShelf, their request crosses Wi-Fi routers, internet providers, and undersea cables. Every network call is unreliable by default: packets can drop, arrive late, or show up out of order.

**Show:** Left-to-right chain from READER (Browser) through WI-FI ROUTERS, INTERNET PROVIDERS, and UNDERSEA CABLES to BOOKSHELF SERVER with moving packets. Below, three warning chips pop in: CAN DROP, ARRIVE LATE, OUT OF ORDER.

## Scene 2: Packet switching and IP
*Source: Packets and the IP layer (key idea, first paragraph, definition)*

**Headline:** IP slices data into small ==packets==

**Say:** Unlike old telephone lines with one dedicated wire per call, the internet uses packet switching. The Internet Protocol slices data into IP packets, each carrying source and destination addresses plus payload.

**Show:** Top struck-through card OLD TELEPHONE LINE (1 dedicated wire). Below, DATA splits into IP packets, expanding into a 3-part envelope: SOURCE IP, DESTINATION IP, and PAYLOAD.

## Scene 3: Best-effort delivery
*Source: Packets and the IP layer (best-effort list)*

**Headline:** IP offers only ==best-effort== delivery

**Say:** IP routes each packet best-effort, with no promises. Packets can arrive out of order on different paths, drop when a busy router overflows, or duplicate when a link retries.

**Show:** Top chip BEST-EFFORT · NO PROMISES. Three stacked rows: OUT OF ORDER (routers take different paths), DROPPED (busy router queue overflows), DUPLICATED (link retries a frame).

## Scene 4: Maximum Transmission Unit
*Source: Packets and the IP layer (MTU definition and header breakdown)*

**Headline:** One packet fits up to ==1,500== bytes

**Say:** Every link has a Maximum Transmission Unit, typically 1,500 bytes on the public internet. An IP version four header takes 20 bytes, leaving 1,480 bytes for transport headers and data.

**Show:** A 1,500-byte MTU packet split into IPv4 HEADER (20 bytes, amber) and TRANSPORT HEADERS & DATA (up to 1,480 bytes, teal), with a proportional bar and bottom chip PATH MTU DISCOVERY AVOIDS OVERSIZED DROPS.

## Scene 5: TCP builds a reliable stream
*Source: TCP: reliable, ordered byte streams (key idea, definition, paragraph 1)*

**Headline:** TCP turns lossy packets into ==ordered== streams

**Say:** BookShelf's checkout cannot afford a missing price digit or scrambled address. TCP builds a reliable, ordered stream using sequence numbers, acknowledgments, checksums, automatic retries, flow control, and congestion control.

**Show:** LOSSY IP PACKETS (amber) → TCP LAYER 4 (teal) → ORDERED BYTE STREAM (green · BookShelf checkout), with six chips in two rows: SEQUENCE NUMBERS, ACKNOWLEDGMENTS, CHECKSUMS, AUTO RETRIES, FLOW CONTROL, CONGESTION CONTROL.

## Scene 6: The three-way handshake
*Source: TCP: reliable, ordered byte streams (sequence diagram)*

**Headline:** TCP starts with a ==three-way== handshake

**Say:** Before sending web data, TCP runs a three-way handshake. The browser sends Syn, the server replies Syn-Ack, and the browser confirms with Ack. Then it requests book forty-two and gets two hundred OK.

**Show:** Sequence diagram between BROWSER and BOOKSHELF SERVER stepping down five arrows: SYN (Seq = X) →, ← SYN-ACK (Seq = Y, Ack = X + 1), ACK (Ack = Y + 1) →, GET /books/42 →, and ← 200 OK.

## Scene 7: Setup latency
*Source: TCP: reliable, ordered byte streams (cost 1: setup latency)*

**Headline:** Opening TCP costs ==one== full round trip

**Say:** Reliability brings two costs. First, setup latency: a fresh TCP connection costs one full round trip before the server sees your request. Across an ocean, that handshake alone takes about 150 milliseconds.

**Show:** BROWSER and BOOKSHELF SERVER linked across an ocean by a 1-RTT round-trip arrow (SYN → / ← SYN-ACK) and an amber counter climbing to 150 ms (HANDSHAKE ALONE · BEFORE DATA).

## Scene 8: Head-of-line blocking
*Source: TCP: reliable, ordered byte streams (cost 2 and definition)*

**Headline:** One lost packet ==stalls== the whole stream

**Say:** Second is head-of-line blocking. Because TCP delivers bytes strictly in order, one dropped packet stalls later arrived packets in a buffer until the missing packet is resent.

**Show:** Packet 1 drops (red, struck through, retry link) while Packet 2 and Packet 3 stall behind a red buffer barrier in front of RECEIVER APP. Bottom chip: HEAD-OF-LINE BLOCKING.

## Scene 9: UDP lightweight datagrams
*Source: UDP: lightweight datagrams (key idea, definition, paragraph 1)*

**Headline:** UDP skips handshakes for ==instant== sends

**Say:** UDP skips handshakes, reordering, and retries. It sends independent datagrams with an 8-byte header so packets leave immediately. If a packet drops, it stays lost.

**Show:** SENDER → RECEIVER with an immediate green packet stream (0 setup delay), one dropped packet stopping halfway (DROPPED · STAYS LOST), and three chips: 8-BYTE HEADER, NO HANDSHAKE, NO RETRIES.

## Scene 10: TCP versus UDP
*Source: UDP: lightweight datagrams (comparison table)*

**Headline:** Choose ==TCP== for accuracy, UDP for speed

**Say:** TCP uses a 20 to 60 byte header for web pages, databases, and email. UDP's 8-byte header powers DNS lookups, voice and video calls, and live games.

**Show:** Side-by-side comparison cards: TCP (1-RTT · retries · 20–60 B header → WEB PAGES, DATABASES, EMAIL) vs UDP (0 setup · best-effort · 8 B header → DNS LOOKUPS, VOICE & VIDEO, LIVE GAMES).

## Scene 11: Live traffic and HTTP/3
*Source: UDP: lightweight datagrams (myth and truth)*

**Headline:** TCP is ==not== always the better choice

**Say:** You might think TCP is always better because losing data sounds bad. Actually, resending a 200 millisecond old audio slice only adds lag. Modern HTTP three runs Quic over UDP to stay reliable without head-of-line blocking between independent files.

**Show:** Struck-through myth card YOU MIGHT THINK: "TCP IS ALWAYS BETTER". Below left: LIVE CALL / GAME (200 ms old audio = lag). Below right: HTTP/3 (QUIC) OVER UDP (reliable · no cross-file blocking).

## Scene 12: Connections and live media
*Source: Common mistakes (first and second items)*

**Headline:** Reuse TCP ==connections==, keep media on UDP

**Say:** Avoid two costly mistakes. Never open a fresh TCP connection per request. Reuse open ones with keep-alive and pools. And never use TCP for live video, or one dropped frame freezes the whole stream.

**Show:** Two struck-through red mistake cards arrowed to green fixes: NEW TCP PER REQUEST (repeats 1-RTT) → KEEP-ALIVE & POOLS; TCP FOR LIVE VIDEO (freezes stream) → UDP SKIPS 1 DROPPED FRAME.

## Scene 13: Blocking ICMP
*Source: Common mistakes (third item)*

**Headline:** Never block all ==ICMP== at your firewall

**Say:** Also avoid blocking all ICMP packets at a firewall. Blocking Fragmentation Needed errors breaks Path MTU Discovery and makes large responses hang silently.

**Show:** SERVER (Large response) → FIREWALL (red alert, BLOCKS ALL ICMP) → BROWSER (HANGS SILENTLY). Below: blocked ICMP FRAGMENTATION NEEDED breaks PATH MTU DISCOVERY.

## Scene 14: Close
*Source: Recap; closing line*

**Headline:** You now know how ==packets== cross the wire

**Say:** You now know how packets cross the wire. Next, lesson 3.2 explains how a browser turns a human domain name like bookshelf dot example into a numerical address.

**Show:** Four recap ticks (IP: BEST-EFFORT PACKETS (1,500 B MTU); TCP: RELIABLE STREAM · 1-RTT · HEAD-OF-LINE BLOCKING; UDP: 8-BYTE DATAGRAMS · ZERO SETUP DELAY; HTTP/3 (QUIC): RELIABLE OVER UDP), then end card "Next · 3.2 DNS resolution" and learn-with-will.github.io/system-design.
