# System Design Learn

A self-paced, guided course on modern distributed system design, built on the shared [course-shell](https://github.com/learn-with-will/course-shell).
**3 tracks · 18 chapters · 73 lessons** (48 concepts, 21 hands-on tasks, and 4 end-to-end design workshops) with **168 interactive practice questions** across all five question types and a 53-term Track 1 glossary.

**Live:** <https://learn-with-will.github.io/system-design/>

> Follow **BookShelf** — an online bookstore and order platform — as it grows from a single web server and PostgreSQL database in Chapter 1 into a multi-region, fault-tolerant, observable, secure distributed system by Chapter 18, capped off with standalone **URL Shortener** and **Distributed Rate Limiter** design workshops. Every lesson is grounded in primary distributed systems literature (DDIA, Google SRE Book, Raft, CAP/PACELC, RFC 9110/8446/6749/7636) — see [`prompts/system-design-authoring-prompt.md`](prompts/system-design-authoring-prompt.md).

## Curriculum

1. **Track 1 — Foundations** *(Chapters 1–7, 28 lessons)*: System design fundamentals, capacity estimation, networking & the web, API design, databases & storage, caching (plus *Workshop: scaling the bookstore catalog*), and scaling & load balancing.
2. **Track 2 — Distributed data and communication** *(Chapters 8–13, 23 lessons)*: Database replication, partitioning & sharding, consistency models & CAP/PACELC, messaging & event streaming, rate limiting & API gateways, and reliable communication (plus *Workshop: reliable order checkout*).
3. **Track 3 — Resilience, consensus and architecture** *(Chapters 14–18, 22 lessons)*: Distributed transactions & consensus (2PC, sagas, outbox, Raft, leases), resilience & failure design, observability, security essentials, and system architecture & end-to-end design (plus *Workshop: URL shortener* and *Workshop: distributed rate limiter*).

## Course layout

```text
course.json                    course metadata, 3 tracks, 4 lesson kinds, brand styling
content/topics.json            the 18 noun-based chapters in guided order
content/lessons/*.md           73 guided lessons (concepts, tasks, and 4 build workshops)
content/glossary.json          53 foundational Track 1 terms with hover definitions
content/legacy.json            backward-compatibility redirect map for all 24 legacy lessons
quiz/questions.json            168 practice questions across all 5 question types
prompts/                       authoring prompt and domain guidelines
revamp/                        diagnosis, outline, pilot briefs, and feedback log
.github/workflows/deploy.yml   thin deployment workflow invoking course-shell
```

## Develop and validate

This repository contains content only. Development, validation, and builds run through `course-shell`:

```bash
# Validate content strictly against guided rules, diagrams, and schema
npm --prefix ../course-shell run validate -- ../system-design --strict

# Run dev server with hot reload
npm --prefix ../course-shell run dev -- ../system-design

# Build static production bundle
npm --prefix ../course-shell run build -- ../system-design
```

## Deploy

Pushing to `main` runs [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which uses the shared [`deploy-course.yml`](https://github.com/learn-with-will/course-shell/blob/main/.github/workflows/deploy-course.yml) workflow from `course-shell` to validate, build, and deploy to GitHub Pages.
