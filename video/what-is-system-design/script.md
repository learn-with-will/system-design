---
lesson: what-is-system-design
number: "1.1"
title: "What system design is"
next: { number: "1.2", title: "Requirements and trade-offs" }
url: https://learn-with-will.github.io/system-design/lesson/what-is-system-design
---

# Script: What system design is

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** One bookstore, one ==server==

**Say:** Meet BookShelf, an independent bookstore opening its first online store. On day
one, the whole site runs on one server, next to one database.

**Show:** A BOOKSHELF card fades in. It slides up, and a WEB SERVER card and a DATABASE card
appear below it, joined by a line.

## Scene 2: Calm day
*Source: Why you need it*

**Headline:** Twenty readers, every page ==fast==

**Say:** Twenty readers browse at the same time, and every page loads in a blink.

**Show:** A counter reads 20 READERS. Small reader icons send quick arrows to the server, and
each arrow comes back with a green tick.

## Scene 3: The spike
*Source: Why you need it*

**Headline:** Then ==5,000== readers in one minute

**Say:** A month later, a famous author links to BookShelf during a book launch. Five thousand
readers arrive in the same minute.

**Show:** The counter ticks from 20 to 5,000+ ("READERS IN ONE MINUTE"). The reader icons
multiply until they crowd the left side of the frame.

## Scene 4: Everything breaks
*Source: Why you need it*

**Headline:** Everything ==breaks== at once

**Say:** Pages hang, checkouts time out, and the database runs out of memory. Cleaning up a
single function will not save an overloaded machine.

**Show:** The server card pulses red. Three red cards drop in one by one: PAGES HANG, CHECKOUT
TIMES OUT, DATABASE OUT OF MEMORY.

## Scene 5: The name for it
*Source: Why you need it (definition of system design)*

**Headline:** This is a system ==design== problem

**Say:** That is a system design problem. System design means choosing and connecting servers,
data stores, and network paths, so software stays fast, safe, and easy to change as it grows.

**Show:** Three cards appear in a row: SERVERS, DATA STORES, NETWORK PATHS. Lines draw between
them. Below, three words light up one by one: FAST, SAFE, EASY TO CHANGE.

## Scene 6: One request
*Source: From one box to a system (the stepped diagram)*

**Headline:** One request crosses ==three== pieces

**Say:** On day one, loading a book page crosses three pieces. The browser asks the web server
for book forty-two. The server reads it from the database, gets the row back, and sends the
reader a page.

**Show:** READER, WEB SERVER and DATABASE in a row, the same three actors as the lesson's
diagram. Four labelled arrows animate in turn, each in time with its words: "Requests
/books/42", "Reads book #42", "Returns book row", "Sends HTML page".

## Scene 7: The limits
*Source: From one box to a system (limits list)*

**Headline:** One box has clear ==limits==

**Say:** It's easy to build, but limited. If the server crashes, the whole store goes dark. If
the database slows down, checkout stops too. And for readers across an ocean, every click feels
slow.

**Show:** The three actors stay. Three warnings appear in turn:
- the server card goes dark, labelled STORE GOES DARK;
- the database card turns amber, labelled CHECKOUT STOPS;
- the reader slides far left with a long dashed line, labelled EVERY CLICK FEELS SLOW.

## Scene 8: Grow on demand
*Source: From one box to a system (closing paragraph); Key idea*

**Headline:** Split the work as ==pressure== builds

**Say:** As BookShelf grows, you'll split those jobs into focused parts: separate web servers, a fast memory layer for popular books, extra database copies, and
background workers for order emails.

**Show:** The single WEB SERVER card splits into four cards, one per job in the narration:
WEB SERVERS, MEMORY LAYER, DATABASE COPIES, BACKGROUND WORKERS.

## Scene 9: Three qualities
*Source: Three qualities of good systems*

**Headline:** Good systems balance ==three== qualities

**Say:** In Designing Data-Intensive Applications, Martin Kleppmann frames every data system
around three qualities: reliability, scalability, and maintainability.

**Show:** Three tall cards rise one by one: RELIABILITY (shield icon), SCALABILITY (arrows
growing outward), MAINTAINABILITY (wrench). They shrink into a header strip that stays on
screen through scenes 10–14, with the current quality lit up.

## Scene 10: Reliability
*Source: Reliability*

**Headline:** ==Reliability==: working even when parts break

**Say:** Reliability means a system keeps working right even when parts go wrong. And things
always go wrong: drives die, cables get cut, bugs slip past tests, and engineers push bad
settings.

**Show:** Four small cards flash amber in time with the narration: DRIVE DIES, CABLE CUT,
BUG SLIPS PAST TESTS, BAD SETTINGS.

## Scene 11: Fault versus failure
*Source: Reliability (fault and failure definitions)*

**Headline:** A ==fault== is not a failure

**Say:** One web server crashing is a fault: a single part breaking. Customers seeing a broken
checkout is a failure: users lose the service. Reliable systems use backups and automatic
health checks, so faults stay hidden.

**Show:** A split screen.
- **Left, FAULT:** three web server cards; one turns red with an X while a reader still
  reaches the other two (green tick).
- **Right, FAILURE:** the reader gets a broken CHECKOUT card.

A HEALTH CHECK pulse then sweeps the left side.

## Scene 12: People, not hardware
*Source: Reliability (human error); Common mistakes*

**Headline:** People cause more outages than ==hardware==

**Say:** Human mistakes cause more outages than broken hardware. Reliable teams cut that risk
with automated tests, safe staging copies, and quick rollbacks.

**Show:** A person icon and a hard-drive icon, each with a bar for outages. The person's bar
is the longer one. The bars are qualitative, with no numbers on them. Three green cards
follow: AUTOMATED TESTS, STAGING COPY, QUICK ROLLBACK.

## Scene 13: Scalability
*Source: Scalability (myth and truth)*

**Headline:** Scale for a ==specific== kind of growth

**Say:** Scalability is handling growing load, and it's never a yes-or-no label. A design for
ten times more catalog reads looks very different from one for ten times more orders. So name
the exact number that grows.

**Show:** A myth/fact split. The myth card, SCALABLE: YES / NO, gets struck through. Two
arrows labelled 10× CATALOG READS and 10× ORDERS lead to two differently shaped diagrams.
Three counters fade in last: ACTIVE READERS, SEARCHES / SECOND, ORDERS STORED.

## Scene 14: Maintainability
*Source: Maintainability (table)*

**Headline:** ==Maintainability==: easy to run, understand, change

**Say:** Maintainability is how easy a system is to run, understand, and change, because most
of its cost comes after launch. Can the team keep it healthy? Can a new engineer follow it?
Can you add gift cards without rewriting checkout?

**Show:** Three cards in turn, each with its plain question:
- OPERABILITY: keep it healthy?
- SIMPLICITY: easy to understand?
- EVOLVABILITY: add features later?

The last one shows a GIFT CARDS card snapping onto CHECKOUT without moving it.

## Scene 15: The classic mistake
*Source: Common mistakes*

**Headline:** Don't build for ==ten million== on day one

**Say:** A classic mistake: building for ten million users on day one. For a twenty-user app,
that wastes months and adds new ways to break. Start simple, and leave clean seams to grow.

**Show:** A huge tangled diagram assembles itself, then collapses back into the simple
three-piece BookShelf, with dashed "seam" lines where it could split later.

## Scene 16: Close
*Source: Recap; closing line*

**Headline:** You now know what system design is ==for==

**Say:** You now know what system design is for. Next, lesson 1.2 separates what a system must
do from how well it must do it.

**Show:** A quick recap list ticks in:
- FAULT ≠ FAILURE
- RELIABILITY · SCALABILITY · MAINTAINABILITY
- NAME THE GROWTH

Then the end card: "Next: 1.2 Requirements and trade-offs", the course logo and
learn-with-will.github.io/system-design.
