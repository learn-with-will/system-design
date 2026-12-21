---
lesson: cap-theorem
number: "10.3"
title: "The CAP theorem"
next: { number: "10.4", title: "The PACELC theorem" }
url: https://learn-with-will.github.io/system-design/lesson/cap-theorem
---

# Script: The CAP theorem

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Partition splits cluster: choose ==C or A==

**Say:** Conjectured by Eric Brewer in 2000 and proved by Seth Gilbert and Nancy Lynch in 2002, the CAP theorem is the most cited and misunderstood rule in system design. When a network partition splits your cluster in two, choose between linearizability and availability.

**Show:** Split cluster (`NODE A` | `NETWORK PARTITION` | `NODE B`), leading to binary fork `LINEARIZABILITY (C)` vs `AVAILABILITY (A)`.

## Scene 2: Consistency defined
*Source: The exact definitions of C, A, and P (Consistency)*

**Headline:** C means ==linearizability==, not ACID

**Say:** Every word in the proof has a narrow, formal meaning. Consistency means linearizability from lesson 10.1: every read receives the most recent completed write or an error. It does not mean ACID data constraints.

**Show:** Left teal card `CAP CONSISTENCY (C)` (`Linearizability · latest write or error`) vs struck-through slate card `ACID CONSISTENCY` (`Application data constraints`).

## Scene 3: Availability defined
*Source: The exact definitions of C, A, and P (Availability)*

**Headline:** Every ==healthy== node must answer

**Say:** Availability means every non-failing node must return a non-error response for every request it receives, even when cut off from other nodes. Returning 503 Service Unavailable or timing out violates CAP availability.

**Show:** Isolated `NON-FAILING NODE` returning `NON-ERROR RESPONSE` (green check) vs `503 SERVICE UNAVAILABLE / TIMEOUT` (red X).

## Scene 4: Partition tolerance defined
*Source: The exact definitions of C, A, and P (Partition tolerance)*

**Headline:** Networks ==drop== and delay messages

**Say:** Partition tolerance means the cluster keeps operating even when the network drops or delays arbitrary messages between nodes. Real distributed networks cannot opt out of partitions.

**Show:** `NODE 1` and `NODE 2` connected by dashed red link `DROPPED / DELAYED MESSAGES`, both nodes still running (`CLUSTER KEEPS OPERATING`).

## Scene 5: BookShelf partition setup
*Source: What happens during a network partition (steps 1–3)*

**Headline:** A ==fiber cut== splits US and EU

**Say:** Suppose BookShelf runs nodes in U-S East and E-U West, and a fiber cut severs the link. A U-S shopper buys the last copy, updating stock from 1 to 0, while sync packets drop.

**Show:** Flow: `US SHOPPER` -> `US-EAST NODE (stock = 0)` -> red X `FIBER CUT` -> `EU-WEST NODE (stale stock = 1)`.

## Scene 6: The inescapable choice
*Source: What happens during a network partition (step 4)*

**Headline:** London reader forces the ==CAP== choice

**Say:** The E-U West node is still alive and healthy, yet completely isolated from U-S East. When a London reader immediately asks for the stock count, E-U West faces an inescapable choice.

**Show:** `LONDON READER` -> `Read stock` -> isolated `EU-WEST NODE` (`Alive & healthy · unreachable from US-East`), branching to `CP` or `AP`.

## Scene 7: CP vs AP
*Source: What happens during a network partition (CP vs AP)*

**Headline:** Fail closed for ==CP==, serve stale for AP

**Say:** To choose C-P, E-U West refuses with 503 Service Unavailable, keeping linearizability while sacrificing availability. To choose A-P, it returns 200 OK with local stock 1, staying available while serving stale data.

**Show:** Top card `CHOOSE CONSISTENCY (CP)` (`503 Service Unavailable · linearizable`, blue check). Bottom card `CHOOSE AVAILABILITY (AP)` (`200 OK · stale stock = 1`, amber warn).

## Scene 8: Myth 1 — Pick 2 of 3 and CA
*Source: Debunking the three CAP myths (You might think / Actually; table row 1)*

**Headline:** You ==cannot== opt out of partitions

**Say:** You might think CAP means pick any 2 of 3: C-A, C-P, or A-P. Actually, cables get cut, switches reboot, and servers freeze. As Eric Brewer clarified in 2012, C-A is not a meaningful runtime choice for a networked cluster.

**Show:** Struck-through myth `"PICK 2 OF 3: CA, CP, OR AP"` and struck-through badge `CA`. Below: `CABLES CUT · SWITCHES REBOOT · SERVERS FREEZE` -> `DURING PARTITION: CP OR AP`.

## Scene 9: Myth 2 — Healthy clusters
*Source: Debunking the three CAP myths (Actually; table row 2)*

**Headline:** Healthy clusters offer ==both== C and A

**Say:** CAP does not apply 100 percent of the time. It only forces a trade-off while partitioned. When there is no partition and the network is healthy, a system can offer both consistency and availability.

**Show:** Left amber card `WHILE PARTITIONED` (`Choose C or A`). Right green card `NO PARTITION (HEALTHY)` (`Both C and A possible`, check badge).

## Scene 10: Per-domain choices
*Source: Debunking the three CAP myths (table row 4); Recap*

**Headline:** Different domains pick ==different== letters

**Say:** A whole company does not pick one letter. On BookShelf, checkout and inventory use C-P and fail closed, while reviews and catalog use A-P and serve slightly stale data.

**Show:** Left teal card `CHECKOUT & INVENTORY` (`CP · fail closed`, shield). Right green card `REVIEWS & CATALOG` (`AP · stay online, slightly stale`).

## Scene 11: Continuous SLOs
*Source: Debunking the three CAP myths (final paragraph)*

**Headline:** Real systems manage ==continuous== SLOs

**Say:** Notice also that CAP treats availability as binary, requiring 100 percent of non-failing nodes to respond. Real engineering manages continuous SLOs like 99.95 percent alongside graceful fallbacks.

**Show:** Left slate card `CAP AVAILABILITY` (`Binary · 100% of healthy nodes`). Right teal card `REAL ENGINEERING` (`Continuous SLOs · e.g. 99.95% + fallbacks`).

## Scene 12: Common mistakes
*Source: Common mistakes*

**Headline:** Three CAP ==mistakes== to avoid

**Say:** Avoid these common mistakes. Never call a distributed database C-A, because networked clusters eventually partition. Never conflate CAP consistency with ACID consistency, and never use CAP to explain everyday healthy latency.

**Show:** Three red-badged mistake cards: `DISTRIBUTED DB AS "CA"` (`Eventually partitions`), `CAP C = ACID C` (`CAP C = linearizability`), `CAP FOR HEALTHY LATENCY` (`That is PACELC`).

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** CAP explains rare ==splits==: next, PACELC

**Say:** CAP explains rare network splits: during a partition, choose linearizability or availability, while healthy networks allow both. Next, lesson 10.4 introduces P-A-C-E-L-C to capture the trade-off you pay on every single request even when the network is perfectly healthy.

**Show:** Recap checklist ticks in:
- `PARTITION: CHOOSE C (CP) OR A (AP)`
- `NO "CA" FOR DISTRIBUTED CLUSTERS`
- `CP CHECKOUT/INVENTORY · AP REVIEWS`

Then end card: `Next · 10.4 The PACELC theorem` and `learn-with-will.github.io/system-design`.
