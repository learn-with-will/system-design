---
slug: requirements-and-trade-offs
title: "Requirements and trade-offs"
topic: foundations
kind: concept
summary: "Separate features from operational targets, spot the active bottleneck, and weigh every design decision as a trade-off."
goal: "Classify functional and non-functional requirements, identify the active bottleneck, and explain design choices as trade-offs."
requires: [what-is-system-design]
youtube: a2G85v81FpI
youtubeLength: "3:10"
aliases: [functional-vs-non-functional-requirements, the-nature-of-trade-offs]
tags: [requirements, nfr, trade-offs, bottlenecks]
related: [what-is-system-design, latency-and-throughput, choosing-a-database]
---
## Why you need it

> **Key idea:** Clear requirements tell you **what to build** and **how hard the engineering problem
> really is**.

BookShelf's founder walks over and says: "Let's add customer book reviews, and make sure the store
stays fast."

Two engineers hear that sentence and picture two different worlds. One plans a single database
table in an afternoon. The other sketches five extra servers and a global data network.

Both engineers are guessing because nobody wrote down concrete requirements first.

## Functional and non-functional requirements

> **Key idea:** Features decide your **code and tables**; operational targets decide your
> **architecture**.

Every design starts by splitting requirements into two lists.

> **Functional requirement:** a feature or action the system must perform for its users.

> **Non-functional requirement:** a quality target or constraint on how well the system runs, such
> as speed, uptime, data safety, or budget.

Look at how both kinds show up for BookShelf's new review feature:

| Type | Core question | BookShelf example | What it shapes |
|---|---|---|---|
| **Functional** | What can a user do? | A buyer can post a 1–5 star review on a book. | API endpoints, database tables, business rules |
| **Non-functional: speed** | How fast must it feel? | Book pages load in under 200 ms for 99% of visits. | Caching layers, database indexes |
| **Non-functional: safety** | Can we lose data? | Paid orders must never vanish after checkout succeeds. | Database backups and durable writes |
| **Non-functional: scale** | How big is the load? | 200 times more review reads than review writes. | Separate paths for reading and writing |

> **You might think:** Saying "the site should be fast and reliable" is enough to start designing.
>
> **Actually:** Unmeasured adjectives mean different things to different people. A store handling
> 10 orders per minute needs a completely different architecture from one handling 10,000 orders
> per minute.

Spend the first five minutes of any real project or design interview turning vague wishes into
clear numbers.

## Every choice is a trade-off

> **Key idea:** There is **no perfect architecture**; every gain in one quality costs you something
> in another.

> **Trade-off:** a deliberate choice where improving one property makes another property harder,
> slower, or more expensive.

Suppose BookShelf displays the average star rating on every book page. Computing that average from
50,000 individual reviews on every page view makes the database do heavy work.

You can instead store a pre-computed `average_rating` and `review_count` directly on the `books`
row. Compare the two designs:

```sql
/* books-query.sql (Before: calculate on every read) */
SELECT AVG(rating), COUNT(*)
FROM reviews
WHERE book_id = 42;
```

```sql
/* books-summary.sql (After: read a pre-computed summary) */
SELECT average_rating, review_count
FROM books
WHERE id = 42;
```

The second query is much faster for readers. In return, every new, edited, or deleted review must
now update the summary row too. You traded **write simplicity** for **read speed**.

System design is full of bargains like that:

| Choice | What you gain | What you pay |
|---|---|---|
| Pre-compute summaries | Fast reads on popular pages | Extra work to keep numbers fresh on writes |
| Keep extra server copies | Store stays up when one server dies | Higher server bills and setup effort |
| Add a fast memory copy of data | Much quicker page loads | Risk of showing slightly out-of-date prices |
| Split one app into many services | Teams ship changes independently | Network hops and harder debugging |

An engineer who says a design has "no downsides" has not looked closely enough yet.

## Bottlenecks shift

> **Key idea:** Speeding up a part that is **not** the slowest link does not make the system faster.

> **Bottleneck:** the single slowest or most loaded component that caps the whole system's speed.

Look at BookShelf's checkout path during a weekend sale:

```flow
web: Web servers | up to 800 req/s @green
app: Checkout app | up to 600 req/s @green
db: Primary database | max 120 req/s @red
web -> app
app -> db
```

The whole store tops out at 120 checkouts per second because of the database. Doubling the web
servers from 800 to 1,600 req/s buys you **zero** extra checkouts.

Once you fix the database bottleneck (say, raising it to 900 req/s), the bottleneck does not
disappear. It simply moves to the next slowest stage: the checkout app at 600 req/s. Always measure
before optimizing.

## Common mistakes

- **Jumping straight to tools before listing requirements.** Picking databases or extra servers
  before agreeing on scale and safety targets leads to over-engineering.
- **Optimizing a non-bottleneck.** Tuning code that already handles 10× your traffic wastes time
  while the real slowest stage stays jammed.
- **Treating non-functional goals as free.** Ultra-fast speed and zero data loss often pull in
  opposite directions. Write down which one wins when they clash.

## Recap

- **Functional requirements** list user features; **non-functional requirements** set targets for
  speed, scale, safety, and cost.
- Non-functional requirements drive most architectural decisions.
- Every design choice is a **trade-off** — always name both the gain and the cost.
- Find and fix the active **bottleneck** first, and expect a new one to appear after it.

**You can now scope a system and weigh trade-offs.** Next, lesson 1.3 shows how to measure response
speed and request volume without getting fooled by averages.
