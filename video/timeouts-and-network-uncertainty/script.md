---
lesson: timeouts-and-network-uncertainty
number: "13.1"
title: "Network uncertainty and timeouts"
next: { number: "13.2", title: "Retries, exponential backoff and jitter" }
url: https://learn-with-will.github.io/system-design/lesson/timeouts-and-network-uncertainty
---

# Script: Network uncertainty and timeouts

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** A hanging call is ==worse than== an error

**Say:** On one computer, calling a function either returns a result or throws an error. Over a network, there is a third outcome: no reply at all. A slow, hanging dependency is often worse than a fast error.

**Show:** Left card `LOCAL FUNCTION` (`Result or error`, blue) vs right card `NETWORK CALL` (`No reply at all · Hanging dependency`, red alert, x badge).

## Scene 2: The Two Generals Problem
*Source: The Two Generals Problem and three RPC states*

**Headline:** Two parties can never reach ==100% certainty==

**Say:** Imagine two allied generals on opposite hills sending messengers across a hostile valley. Even if General 2 sends an acknowledgment, General 2 cannot confirm that reply survived, requiring an infinite chain. Over an unreliable channel, two parties never reach 100 percent certainty.

**Show:** `GENERAL 1` (`Opposite hill`, blue) <-`Infinite ack chain`-> `HOSTILE VALLEY` (`Unreliable channel`, amber) <-> `GENERAL 2` (`Ack lost?`, blue). Chip: `NEVER 100% CERTAINTY`.

## Scene 3: Three RPC states
*Source: The Two Generals Problem and three RPC states (items 1–3)*

**Headline:** Every network call has ==three== possible states

**Say:** For BookShelf Checkout calling the Payment Gateway, every remote call has three states. Success returns 200 OK or 201 Created: card charged. Failure returns 400 or 402: not charged. Unknown means timeout, with no response before the deadline.

**Show:** Left `CHECKOUT SERVICE` -> `PAYMENT GATEWAY` branching into three cards: `1. SUCCESS` (`200 OK / 201 Created · Charged`, green check), `2. FAILURE` (`400 / 402 · Not charged`, amber), `3. UNKNOWN` (`Timeout · No reply`, red alert).

## Scene 4: Timeout sequence walk-through
*Source: The Two Generals Problem and three RPC states (sequence diagram)*

**Headline:** A timeout can hide a ==completed charge==

**Say:** Checkout sends a card charge request, and the Payment Gateway charges the card normally. Then a switch reboot drops the 200 OK reply in flight. After 5 seconds, Checkout times out in the Unknown state.

**Show:** `CHECKOUT SERVICE` —`POST /charges ($38.00)`→ `PAYMENT GATEWAY` (`Card charged $38.00`, green check) —`200 OK (ch_99) DROPPED`→ `SWITCH REBOOT` (red x) -> `CHECKOUT: 5S TIMEOUT · UNKNOWN` (amber warn).

## Scene 5: Myth vs fact — Timeout means failure
*Source: You might think / Actually*

**Headline:** A timeout means you ==stopped waiting==

**Say:** You might think a 5-second timeout means the remote server failed to process the request. Actually, a timeout means only that you stopped waiting. Blindly retrying POST charges can double-charge the customer, which lesson 13.3 solves with idempotency keys.

**Show:** Struck-through myth `YOU MIGHT THINK: "5s timeout = server failed"`. Left red `BLIND POST /CHARGES RETRY` (`Can double-charge!`, x badge) vs right green `STOPPED WAITING ONLY` (`Solved by idempotency keys · 13.3`, check badge).

## Scene 6: Missing timeouts crash clusters
*Source: Setting explicit timeouts (intro)*

**Headline:** Default ==infinite timeouts== exhaust every worker thread

**Say:** Many client libraries default to no timeout at all. Without explicit timeouts, a single frozen downstream database holds every caller thread and socket open until BookShelf runs out of threads and crashes across the entire cluster.

**Show:** `CALLER THREADS & SOCKETS` -> `FROZEN DOWNSTREAM DB` (`No timeout · Held open`, amber) -> `CLUSTER CRASH!` (`All threads exhausted`, red alert, x badge).

## Scene 7: Two explicit timeouts
*Source: Setting explicit timeouts (bullets)*

**Headline:** Set ==connection== and read timeouts everywhere

**Say:** Configure two distinct timeouts on every H-T-T-P, G-RPC, Redis, and PostgreSQL client. Set a connection timeout of 1 to 3 seconds for T-C-P and T-L-S handshakes, and a read timeout calibrated from P 99 plus margin.

**Show:** Left blue card `CONNECTION TIMEOUT` (`1–3 seconds · TCP + TLS handshake · Fail fast`) and right teal card `READ / REQUEST TIMEOUT` (`Calibrated from p99 + margin · Wait limit`), plus bottom chip `HTTP · GRPC · REDIS · POSTGRESQL`.

## Scene 8: Multi-hop timeout budget problem
*Source: Deadline propagation (timeout budgets)*

**Headline:** Static timeouts ==break down== across hops

**Say:** Static per-hop timeouts break down across multi-service call chains. Suppose the browser gives BookShelf a 3.0-second total deadline. If Checkout already spent 2.6 seconds, Inventory only has 0.4 seconds left, not a fresh 3.0 seconds.

**Show:** `BROWSER` (`3.0 s total deadline`, blue) -> `CHECKOUT` (`Spent 2.6 s`, amber) -> `INVENTORY` (`Only 0.4 s left · NOT fresh 3.0 s!`, red, warn badge).

## Scene 9: Deadline propagation in action
*Source: Deadline propagation (flow diagram and HTTP header)*

**Headline:** Propagate remaining ==deadlines== across every hop

**Say:** Attach the remaining time budget using X-Request-Deadline in H-T-T-P or native deadlines in G-RPC context. When Reader's 3.0-second budget loses 0.5 seconds at the gateway and 2.6 at Order, Inventory sees an expired deadline and cancels with zero database work.

**Show:** Flow `READER (3.0s)` -> `API GATEWAY (-0.5s)` -> `ORDER SERVICE (-2.6s)` -> `INVENTORY (EXPIRED)` -> green `CANCELED · 0 DB WORK` (check badge) + chip `X-REQUEST-DEADLINE / GRPC CONTEXT`.

## Scene 10: Mistakes 1 & 2 — Defaults & downstream mismatch
*Source: Common mistakes (bullets 1 and 2)*

**Headline:** Avoid ==infinite defaults== and longer downstream waits

**Say:** Avoid three common mistakes. First, leaving H-T-T-P or database clients at infinite default timeouts. Second, making Inventory's timeout 10 seconds while Order times out at 3 seconds, wasting 7 seconds of expensive queries after Order hung up.

**Show:** Left red card `MISTAKE 1: DEFAULT TIMEOUTS` (`Infinite waits exhaust threads`, x badge) and right red card `MISTAKE 2: 10S DOWNSTREAM > 3S UPSTREAM` (`Wastes 7s after caller hung up`, x badge).

## Scene 11: Mistake 3 — Treating timeouts as failures
*Source: Common mistakes (bullet 3)*

**Headline:** Never treat a ==POST timeout== as failure

**Say:** Third, never treat timeouts as confirmed failures. On a state-changing POST request, a timeout only leaves you in the Unknown state, so never assume the work did not happen before retrying.

**Show:** `POST REQUEST` (`5s timeout`) -> `ASSUME IT FAILED` (red, struck through, x badge) vs `STATE IS UNKNOWN` (`Work may have committed!`, amber warn).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Fail fast, then ==retry without== a storm

**Say:** You now understand the Two Generals Problem, explicit connection and read timeouts, and deadline propagation. Now that calls fail fast instead of hanging forever, lesson 13.2 teaches exponential backoff and full jitter to retry transient glitches without flooding BookShelf.

**Show:** Recap checklist ticks in:
- `THREE RPC STATES: SUCCESS, FAILURE & UNKNOWN`
- `SET CONNECTION (1–3S) & READ (P99+) TIMEOUTS`
- `PROPAGATE DEADLINES SO HOPS CANCEL ON EXPIRY`

Then end card: `Next · 13.2 Retries, exponential backoff and jitter` and `learn-with-will.github.io/system-design`.
