---
lesson: requirements-and-trade-offs
number: "1.2"
title: "Requirements and trade-offs"
next: { number: "1.3", title: "Latency, throughput and percentiles" }
url: https://learn-with-will.github.io/system-design/lesson/requirements-and-trade-offs
---

# Script: Requirements and trade-offs

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** One sentence, two different ==worlds==

**Say:** BookShelf's founder says: let's add book reviews, and make sure the store stays fast.
Two engineers hear that sentence and picture two different worlds.

**Show:** A FOUNDER card with a speech bubble: "Add reviews. Keep it fast." Two ENGINEER cards
appear below it, each with an empty thought bubble.

## Scene 2: Two guesses
*Source: Why you need it*

**Headline:** Both engineers are ==guessing==

**Say:** One plans a single database table in an afternoon. The other sketches five extra servers and a
global data network. Both are guessing: nobody wrote down the requirements.

**Show:** The left thought bubble fills with one REVIEWS TABLE card and the chip AN AFTERNOON.
The right one fills with five server cards and a GLOBAL DATA NETWORK card. A "?" badge pops on
each engineer.

## Scene 3: Two lists
*Source: Functional and non-functional requirements (definitions)*

**Headline:** Split requirements into ==two== lists

**Say:** Every design starts with two lists. Functional requirements are features: what the system must
do. Non-functional requirements are targets: how well it runs, like speed, uptime, data safety,
or budget.

**Show:** Two tall cards side by side: FUNCTIONAL ("What it does") and NON-FUNCTIONAL ("How well
it runs"). Under the second, four chips light up in time: SPEED, UPTIME, DATA SAFETY, BUDGET.

## Scene 4: Features shape code
*Source: Functional and non-functional requirements (table, functional row; key idea)*

**Headline:** Features shape your ==code== and tables

**Say:** For reviews, the functional part is simple: a buyer can post a one-to-five star review. That
shapes the API, the tables, and the business rules.

**Show:** A card "Post a 1–5 star review" with five stars filling in. Three arrows lead from it to
API ENDPOINTS, DATABASE TABLES and BUSINESS RULES.

## Scene 5: Targets need numbers
*Source: Functional and non-functional requirements (table, non-functional rows)*

**Headline:** Targets shape the ==architecture==

**Say:** The non-functional parts are numbers. Pages load in under two hundred milliseconds for ninety-
nine percent of visits. Paid orders never vanish. And reviews are read two hundred times more
often than written.

**Show:** Three rows, each a target card with an arrow to what it shapes:
- SPEED: under 200 ms for 99% of visits → CACHING, INDEXES;
- SAFETY: paid orders never vanish → BACKUPS, DURABLE WRITES;
- SCALE: 200× more reads than writes → SEPARATE READ AND WRITE PATHS.

## Scene 6: Adjectives are not numbers
*Source: Functional and non-functional requirements (myth and truth, closing line)*

**Headline:** "Fast and reliable" is not a ==number==

**Say:** You might think "fast and reliable" is enough to start. Actually, those words mean different
things to different people. Ten orders a minute and ten thousand need completely different
designs. So turn wishes into numbers first.

**Show:** A myth card, YOU MIGHT THINK: "FAST AND RELIABLE", gets struck through. Two counters
appear: 10 ORDERS / MINUTE and 10,000 ORDERS / MINUTE, with a "≠" between them.

## Scene 7: Trade-offs
*Source: Every choice is a trade-off (key idea, definition)*

**Headline:** Every choice is a ==trade-off==

**Say:** There is no perfect architecture. A trade-off is a deliberate choice where improving one
property makes another harder, slower, or more expensive.

**Show:** A balance beam. A green GAIN card drops on one side and it tips; an amber COST card
drops on the other and it levels out.

## Scene 8: The average rating
*Source: Every choice is a trade-off (worked example)*

**Headline:** Don't recompute the ==average== every time

**Say:** Say every book page shows its average rating. Computing it from fifty thousand reviews on every
view makes the database work hard. Instead, store the average and the count right on the book's
row.

**Show:** A counter ticks to 50,000 REVIEWS. Arrows from it pile into a DATABASE card, which turns
amber. Then a BOOKS ROW card appears with two fields lit: AVERAGE_RATING and REVIEW_COUNT.

## Scene 9: The bargain
*Source: Every choice is a trade-off (after the queries)*

**Headline:** Faster reads, more work on ==writes==

**Say:** Reads get much faster. In return, every new, edited, or deleted review must update that
summary too. You traded write simplicity for read speed.

**Show:** Top: READER → BOOKS ROW, a quick green arrow with a check. Bottom: NEW REVIEW → REVIEWS
and → BOOKS ROW, two arrows where there used to be one. A chip at the end: WRITE SIMPLICITY ⇄
READ SPEED.

## Scene 10: More bargains
*Source: Every choice is a trade-off (bargains table)*

**Headline:** System design is full of ==bargains==

**Say:** Extra server copies keep the store up, but raise the bills. A fast memory copy speeds up pages,
but can show slightly old prices. Splitting into services lets teams ship alone, but adds
network hops and harder debugging.

**Show:** Three rows appear in time, each a green GAIN chip and an amber PAY chip:
- EXTRA SERVER COPIES: stays up when one dies | higher bills;
- FAST MEMORY COPY: quicker pages | slightly old prices;
- MANY SERVICES: teams ship alone | network hops, harder debugging.

## Scene 11: The bottleneck
*Source: Bottlenecks shift (definition, flow diagram)*

**Headline:** The slowest part sets the ==speed==

**Say:** A bottleneck is the slowest or most loaded part, and it caps the whole system. In a
weekend sale, BookShelf's web servers handle eight hundred requests a second, the checkout app six
hundred, but the database only a hundred and twenty.

**Show:** The lesson's flow: WEB SERVERS (800 req/s, green) → CHECKOUT APP (600 req/s, green) →
PRIMARY DATABASE (120 req/s, red), each number appearing as it is said.

## Scene 12: Zero extra checkouts
*Source: Bottlenecks shift (after the diagram)*

**Headline:** Double the web servers, ==zero== gain

**Say:** So the whole store tops out at a hundred and twenty checkouts a second. Double the web
servers to sixteen hundred, and you get zero extra checkouts.

**Show:** The same flow. The web servers' number ticks from 800 to 1,600. A CHECKOUTS / SECOND
counter beside the database stays at 120.

## Scene 13: Bottlenecks move
*Source: Bottlenecks shift (closing paragraph)*

**Headline:** Fix one bottleneck, and it ==moves==

**Say:** Raise the database to nine hundred, and the bottleneck doesn't disappear. It moves to the
next slowest stage: the checkout app, at six hundred. Always measure before optimizing.

**Show:** The database ticks from 120 to 900 and turns green. The checkout app turns red. A chip
appears: MEASURE FIRST.

## Scene 14: Speed and safety clash
*Source: Common mistakes (third item)*

**Headline:** Speed and safety can ==clash==

**Say:** A common mistake: treating these targets as free. Ultra-fast speed and zero data loss often pull
in opposite directions. Write down which one wins.

**Show:** ULTRA-FAST (green) and ZERO DATA LOSS (blue) cards pull a rope in opposite directions. A
WHICH ONE WINS? note card is pinned between them.

## Scene 15: Close
*Source: Recap; closing line*

**Headline:** You can now ==scope== a system

**Say:** You can now scope a system and weigh trade-offs. Next, lesson 1.3 shows how to measure speed and
request volume without being fooled by averages.

**Show:** A quick recap list ticks in:
- FUNCTIONAL VS NON-FUNCTIONAL
- NAME THE GAIN AND THE COST
- FIX THE ACTIVE BOTTLENECK

Then the end card: "Next: 1.3 Latency, throughput and percentiles", the course logo and
learn-with-will.github.io/system-design.
