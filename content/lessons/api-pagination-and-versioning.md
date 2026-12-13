---
slug: api-pagination-and-versioning
title: "Pagination and versioning"
topic: apis
kind: task
summary: "Replace slow offset queries with cursor pagination and evolve API contracts safely using URI versioning and expand-and-contract."
goal: "Compare offset and cursor pagination, write a keyset SQL query, and plan non-breaking API version transitions."
requires: [rest-and-http]
youtube: "-ehw_8m_HjI"
youtubeLength: "3:12"
aliases: []
tags: [api, pagination, versioning, sql, cursor]
related: [rest-and-http, relational-databases, graphql]
---
## Why you need it

> **Key idea:** Returning an entire table in one response crashes servers and mobile apps; evolving
> an API without versions breaks older clients overnight.

BookShelf's catalog holds `500,000` books, and a busy account can have hundreds of orders. No
endpoint should return all rows at once. At the same time, older versions of the BookShelf mobile
app stay on readers' phones for months after you change a field name.

## Offset versus cursor pagination

> **Key idea:** **Cursor pagination** stays fast on deep pages and never skips or duplicates rows
> when new items arrive.

> **Pagination:** splitting a large list of records into small, fixed-size pages returned across
> separate requests.

Most teams start with **offset pagination** (`?limit=20&offset=40`), which maps straight to SQL
`LIMIT 20 OFFSET 40`. On small tables it feels effortless. On large, active tables it breaks in two
ways:

1. **Deep pages crawl:** To answer `OFFSET 500000`, the database still scans and discards half a
   million rows before returning 20.
2. **Data drift:** While a reader views page 1, a new book review is inserted at the top. Every row
   shifts down by one, so page 2 repeats the last review from page 1.

**Cursor (keyset) pagination** fixes both problems by remembering the last item you saw instead of
counting rows from the start.

> **Cursor pagination:** fetching the next slice of a sorted list using an opaque bookmark token
> that points to the last returned record's indexed position.

| Feature | Offset pagination | Cursor (keyset) pagination |
|---|---|---|
| Example URL | `/books?limit=20&offset=500000` | `/books?limit=20&cursor=eyJ0...` |
| Deep page speed | Slow — scans and discards offset rows | Fast — direct index seek every time |
| Concurrent inserts | Can duplicate or skip items (data drift) | Stable — no duplicates or skips |
| Jump to page 42 | Supported | Not supported (Next / Previous only) |

> **You might think:** Sorting by `created_at` alone is enough for a cursor.
>
> **Actually:** Two reviews can share the **exact same timestamp**. Always include a unique
> tie-breaker column such as `(created_at, id)` so rows are never silently skipped.

## API versioning and expand-and-contract

> **Key idea:** Never make a breaking change in place — version explicitly and evolve fields using
> **expand and contract**.

Adding a new optional JSON field is usually safe. Removing a field, renaming `price_cents` to
`amount_cents`, or changing a number into a string breaks existing mobile apps.

Two habits keep changes painless:

- **Explicit URI versioning** (`/api/v1/books`, `/api/v2/books`): easy to route, log, cache, and
  deprecate when a major redesign is unavoidable.
- **Expand and contract** (to avoid unnecessary version bumps):
  1. **Expand:** Add the new field alongside the old field (`price_cents` and `amount_cents`).
  2. **Migrate:** Update web and mobile clients to read the new field.
  3. **Contract:** Remove the old field only after metrics show zero clients still read it.

## Try it

Upgrade BookShelf's book-review feed from slow offset pagination to keyset cursor pagination.

**Step 1. Compare the SQL queries.**

```sql
/* offset-reviews.sql (Before: scans and discards 500,000 rows) */
SELECT id, book_id, rating, created_at
FROM reviews
WHERE book_id = 42
ORDER BY created_at DESC, id DESC
LIMIT 20 OFFSET 500000;
```

```sql
/* cursor-reviews.sql (After: seeks straight to the cursor via index) */
SELECT id, book_id, rating, created_at
FROM reviews
WHERE book_id = 42
  AND (created_at, id) < ('2026-11-10 14:22:00Z', 'rev_8819')
ORDER BY created_at DESC, id DESC
LIMIT 20;
```

**Step 2. Return an opaque Base64 cursor in the JSON response.**

```json
{
  "data": [
    { "id": "rev_8818", "rating": 5, "created_at": "2026-11-10T14:21:05Z" }
  ],
  "pagination": {
    "limit": 20,
    "has_more": true,
    "next_cursor": "MjAyNi0xMS0xMFQxNDoyMTowNVp8cmV2Xzg4MTg="
  }
}
```

Encoding the cursor as an opaque token hides your database column names, so you can change internal
sorting later without breaking clients.

**Result:** Page 1 and page 25,000 take the same millisecond index lookup, and new reviews arriving
mid-scroll never cause duplicate cards.

## Common mistakes

- **Exposing raw SQL column names in cursor URLs.** Clients start building cursors by hand and
  break whenever you rename a column. Keep cursors opaque.
- **Allowing unbounded `limit` values.** A client passing `?limit=1000000` can knock over your
  server. Always enforce a server-side maximum (such as `100`).
- **Breaking an existing `/api/v1` response.** Assume old mobile app builds remain active for
  months; use expand-and-contract or release `/api/v2`.

## Recap

- **Offset pagination** is simple and allows page jumps, but slows down on deep pages and suffers
  from data drift on active tables.
- **Cursor pagination** seeks directly via a composite index like `(created_at, id)` for fast,
  drift-free scrolling.
- Keep cursor tokens opaque and always cap `limit` on the server.
- Use **URI versioning** (`/api/v1/`) and **expand-and-contract** to evolve APIs without breaking
  older clients.

**Your public HTTP endpoints now handle scale and change cleanly.** Next, lesson 4.3 looks at fast,
strongly typed binary contracts built for internal service-to-service calls.
