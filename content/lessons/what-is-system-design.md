---
slug: what-is-system-design
title: "What system design is"
topic: foundations
kind: concept
summary: "What system design covers, how a fault differs from a failure, and the three qualities every growing system balances."
goal: "Explain what system design is, tell a fault apart from a failure, and apply reliability, scalability, and maintainability."
requires: []
youtube: 68BTlyaYUmA
youtubeLength: "3:09"
aliases: [reliability-scalability-maintainability]
tags: [fundamentals, architecture, reliability, scalability, maintainability]
related: [requirements-and-trade-offs, latency-and-throughput, availability-and-slos]
---
## Why you need it

> **Key idea:** System design decides how **servers, networks, and data stores** work together so an
> app survives real traffic and real failures.

An independent bookstore called **BookShelf** launches its first online store. On day one, the
whole site runs on one server next to one database. Twenty readers browse at the same time, and
every page loads in a blink.

A month later, a famous author links to BookShelf during a book launch. Five thousand readers arrive
in the same minute. Pages hang, checkouts time out, and the database runs out of memory.

Cleaning up a single function will not save an overloaded machine. You now have a **system design**
problem.

> **System design:** the practice of choosing and connecting servers, data stores, and network paths
> so software stays fast, safe, and easy to change as it grows.

> **Architecture:** the high-level layout of a system's parts, where data lives, and how those parts
> talk to each other.

## From one box to a system

> **Key idea:** Every growing app starts simple and **splits work across parts** only as pressure
> builds.

On day one, one request to BookShelf crosses just three pieces. Step through how a reader loads a
book page:

```sequence
@steps
actor reader: Reader | web browser
actor web: Web server | runs BookShelf code @primary
actor db: Database | stores books and orders @blue
reader -> web: Requests /books/42
= The reader clicks a book title, and the browser sends a request over the internet.
web -> db: Reads book #42
= The web server queries the database for the book's title, price, and stock count.
db --> web: Returns book row
= The database finds the row on disk or in memory and sends it back.
web --> reader: Sends HTML page
= The web server builds the page and returns it to the reader's browser.
```

That single-server setup is easy to build and run. It also has clear limits:

- If the one server crashes, the whole bookstore goes dark.
- If the database slows down under heavy reading, checkout stops too.
- If all readers live across an ocean from the server, every click feels slow.

As BookShelf grows through this course, you will split those jobs into focused parts: separate web
servers, a fast memory layer for popular books, extra database copies, and background workers for
order emails.

## Three qualities of good systems

> **Key idea:** Good systems balance **reliability**, **scalability**, and **maintainability**.

In *Designing Data-Intensive Applications*, Martin Kleppmann frames every data system around three
core qualities.

### Reliability

> **Reliability:** a system keeps working right even when parts go wrong.

Things go wrong in every real system. Hard drives die, network cables get cut, bugs slip past
tests, and engineers push bad settings.

> **Fault:** one part of a system breaking or behaving outside its spec, such as a single server
> crashing.

> **Failure:** the whole system stopping its service to users.

A single BookShelf web server crashing is a **fault**. Customers seeing a broken checkout page is a
**failure**. Reliable systems use backups and automatic health checks so faults stay hidden from
users.

Human mistakes cause more production outages than broken hardware. Reliable teams cut that risk
with automated tests, safe staging copies, and quick rollbacks.

### Scalability

> **Scalability:** a system's ability to handle growing load without breaking down.

> **You might think:** A system is either "scalable" or "not scalable."
>
> **Actually:** Scalability always means scaling for a **specific kind of growth**. A design built
> for ten times more catalog reads looks very different from one built for ten times more orders.

To talk clearly about growth, name the exact numbers that rise: active readers, searches per
second, or total orders stored.

### Maintainability

> **Maintainability:** how easy it is for engineers to run, understand, and change a system over
> time.

Most of a system's lifetime cost happens after launch, not during the first month. Maintainability
has three sides:

| Quality | Plain question to ask | BookShelf example |
|---|---|---|
| **Operability** | Can the team keep it healthy day to day? | Clear logs, easy restarts, safe deploys |
| **Simplicity** | Can a new engineer understand it? | Clean boundaries instead of tangled shortcuts |
| **Evolvability** | Can we add new features later? | Adding gift cards without rewriting checkout |

## How this course is organised

> **Key idea:** You build **BookShelf** step by step across three tracks, adding complexity only
> when a real problem demands it.

- **Foundations (Chapters 1–7):** requirements, rough sizing math, the web and APIs, databases,
  caching, and running multiple servers.
- **Distributed data and communication (Chapters 8–13):** copying and splitting data across
  machines, consistency rules, queues, traffic limits, and safe retries.
- **Resilience, consensus and architecture (Chapters 14–18):** cross-service workflows, consensus,
  surviving outages, monitoring, security, and full end-to-end designs.

## Common mistakes

- **Building for ten million users on day one.** Adding extra databases and dozens of services for
  a twenty-user app wastes months and adds new ways to break. Start simple and leave clean seams to
  grow.
- **Confusing a fault with a failure.** You cannot stop hardware from breaking. Your job is to stop
  a single broken machine from taking down the whole store.
- **Ignoring human error.** Hardware fails less often than bad deployments or typos in config
  files. Always design safe rollbacks and clear error messages.

## Recap

- System design connects servers, networks, and data stores so an app handles growth and faults.
- A **fault** is one broken part; a **failure** is users losing the service.
- Good systems balance **reliability**, **scalability**, and **maintainability**.
- Scalability is never a yes-or-no label; always name the exact load that is growing.

**You now know what system design is for.** Next, lesson 1.2 separates what a system must do from
how well it must do it, and shows why every design choice is a bargain.
