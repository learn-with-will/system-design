---
lesson: api-pagination-and-versioning
number: "4.2"
title: "Pagination and versioning"
next: { number: "4.3", title: "RPC and gRPC" }
url: https://learn-with-will.github.io/system-design/lesson/api-pagination-and-versioning
---

# Script: Pagination and versioning

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Large tables and ==breaking== changes hurt clients

**Say:** BookShelf's catalog holds 500,000 books, so returning an entire table in one response crashes servers and mobile apps. Meanwhile, older mobile apps stay on phones for months and break overnight if fields change.

**Show:** BOOKSHELF CATALOG (`500,000 books`) linked with red alert arrow (`All rows at once`) to SERVERS & MOBILE APPS (`Crash under huge responses`, x badge); below, OLD MOBILE APPS (`On phones for months`, warn badge) and bottom chip PAGINATE LISTS · VERSION CHANGES.

## Scene 2: Offset pagination and deep pages
*Source: Offset versus cursor pagination (definition, paragraph 1, item 1)*

**Headline:** Deep ==offset== pages scan and discard rows

**Say:** Pagination splits large lists into fixed-size pages across requests. Offset pagination starts simple with limit 20 and offset 40, but at offset 500,000 the database scans and discards half a million rows first.

**Show:** REQUEST (`?limit=20&offset=500000`) -> DATABASE (`LIMIT 20 OFFSET 500000`) -> amber Counter climbing to `500,000` (`ROWS SCANNED & DISCARDED`), with bottom chip RETURNS ONLY 20 ROWS.

## Scene 3: Data drift under concurrent inserts
*Source: Offset versus cursor pagination (item 2)*

**Headline:** New inserts cause ==data drift== in offsets

**Say:** Active tables also hit data drift. While a reader views page 1, a new review arrives at the top. Every row shifts down by one, so page 2 repeats page 1's last review.

**Show:** PAGE 1 (`Review A · B · C`) and green card NEW REVIEW AT TOP pushing rows down into PAGE 2 (`Review C repeated · D · E`, red alert and warn badge). Bottom chip: DATA DRIFT DUPLICATES OR SKIPS ITEMS.

## Scene 4: Cursor pagination
*Source: Offset versus cursor pagination (paragraphs 2–3, definition)*

**Headline:** ==Cursor== pagination seeks straight through an index

**Say:** Cursor pagination fixes both problems by remembering the last item seen instead of counting from the start. An opaque bookmark points to that record's indexed position for fast, drift-free pages.

**Show:** CLIENT -> `GET /books?limit=20&cursor=eyJ0...` -> BOOKSHELF DB (`Direct index seek · no row discard`, teal solid, check badge) -> NEXT 20 ITEMS (`Stable · no duplicates or skips`). Bottom chip: OPAQUE BOOKMARK TOKEN TO INDEXED POSITION.

## Scene 5: Offset versus cursor trade-off
*Source: Offset versus cursor pagination (comparison table)*

**Headline:** Offsets jump pages, ==cursors== stay fast

**Say:** Each approach trades off one capability. Offset pagination lets readers jump straight to page 42, while cursor pagination trades page jumps for next and previous navigation that stays fast and stable at any depth.

**Show:** Side-by-side comparison cards: OFFSET PAGINATION (amber outline: `/books?limit=20&offset=500000` · `Jump to page 42 · Slow deep pages · Data drift`) versus CURSOR (KEYSET) (teal solid, check badge: `/books?limit=20&cursor=eyJ0...` · `Direct index seek · Stable · Next / Previous only`).

## Scene 6: Myth — Unique tie-breaker
*Source: Offset versus cursor pagination (You might think / Actually)*

**Headline:** Add a unique ==tie-breaker== to every cursor

**Say:** You might think sorting by timestamp alone is enough for a cursor. Actually, two reviews can share the exact same timestamp. Always include a unique tie-breaker like the record ID so rows are never skipped.

**Show:** Struck-through myth card YOU MIGHT THINK: `"Sorting by created_at alone is enough"` (`Actually: two reviews can share the exact same timestamp`). Below: two review cards sharing `2026-11-10 14:22:00Z` arrowed to green card `(created_at, id)` (`Unique tie-breaker · no rows skipped`, check badge).

## Scene 7: Try it — Keyset SQL and Base64 cursor
*Source: Try it (Steps 1, 2, Result)*

**Headline:** ==Keyset== queries make page 25,000 instant

**Say:** For book 42's reviews, replace the offset scan with a keyset filter on timestamp and ID, returning an opaque base 64 cursor. Page 1 and page 25,000 take the same millisecond lookup.

**Show:** Struck-through red `OFFSET 500000` (`book_id = 42 · scans 500,000 rows`) -> teal `(created_at, id) < cursor` (`LIMIT 20 · direct index seek`) -> green `next_cursor (Base64)` (`has_more: true · hides DB column names`, check badge). Bottom chip: PAGE 1 = PAGE 25,000 · MILLISECOND LOOKUP.

## Scene 8: Safe versus breaking API changes
*Source: API versioning and expand-and-contract (key idea, paragraph 1)*

**Headline:** Never make a ==breaking== change in place

**Say:** Evolving API contracts requires the same care. Adding a new optional JSON field is usually safe. Removing a field, renaming price cents to amount cents, or changing a number into a string breaks existing mobile apps.

**Show:** Side-by-side cards: SAFE CHANGE (green, check badge: `Add optional JSON field`) versus BREAKING CHANGES (red outline, alert, x badge: `Remove field · Rename price_cents → amount_cents · Number → string`).

## Scene 9: Explicit URI versioning
*Source: API versioning and expand-and-contract (bullet 1)*

**Headline:** Use ==URI versioning== for major redesigns

**Say:** When a major redesign is unavoidable, version explicitly in the path, like API version 1 books and version 2 books. Explicit paths are easy to route, log, cache, and deprecate.

**Show:** API ROUTER branching to `/api/v1/books` (blue outline: `Existing mobile clients`) and `/api/v2/books` (teal solid, check badge: `Major redesign`). Four bottom chips: ROUTE, LOG, CACHE, DEPRECATE.

## Scene 10: Expand and contract
*Source: API versioning and expand-and-contract (bullet 2)*

**Headline:** Evolve fields with ==expand and contract==

**Say:** To avoid unnecessary version bumps, use expand and contract. First expand by adding the new field alongside the old one. Next migrate clients to the new field. Finally contract once zero clients read the old field.

**Show:** Three linked stage cards: `1. EXPAND` (`price_cents + amount_cents`, blue) -> `2. MIGRATE` (`Web & mobile read amount_cents`, teal) -> `3. CONTRACT` (`Remove price_cents · 0 clients reading`, green, check badge).

## Scene 11: Mistakes — Raw cursors and unbounded limits
*Source: Common mistakes (items 1 and 2)*

**Headline:** Keep cursors ==opaque== and cap every limit

**Say:** Avoid two pagination mistakes. Never expose raw SQL columns in cursor URLs, or clients craft cursors and break on renames. Never allow unbounded limits like one million. Instead, cap limits on the server, such as 100.

**Show:** Two struck-through red mistake cards arrowed to green fixes:
- RAW SQL COLUMNS IN CURSOR (`Clients hand-craft · breaks on rename`) -> OPAQUE BASE64 CURSOR (`Internal sorting stays hidden`);
- UNBOUNDED `?limit=1000000` (`Can knock over your server`) -> SERVER-SIDE MAX (`100`) (`Safe, bounded page size`).

## Scene 12: Mistake — Breaking v1 in place
*Source: Common mistakes (item 3)*

**Headline:** Assume old ==mobile apps== live for months

**Say:** And never break an existing version 1 response in place. Old mobile app builds stay active for months, so evolve fields with expand and contract or release version 2.

**Show:** Struck-through red card BREAKING `/api/v1` IN PLACE (`Old mobile builds active for months`, x badge) branching to green EXPAND & CONTRACT (`Safe field evolution`, check badge) and green RELEASE `/api/v2` (`Clean major redesign`, check badge).

## Scene 13: Close
*Source: Recap; closing line*

**Headline:** Your endpoints handle ==scale== and change cleanly

**Say:** Your public HTTP endpoints now handle scale and change cleanly. Next, lesson 4.3, RPC and G-R-P-C, looks at fast, strongly typed binary contracts built for internal service-to-service calls.

**Show:** Recap ticks:
- CURSOR PAGINATION · COMPOSITE (created_at, id) INDEX
- OPAQUE BASE64 CURSORS · SERVER-SIDE LIMIT CAP (100)
- EXPLICIT /api/v1/ URI VERSIONING
- EXPAND · MIGRATE · CONTRACT FOR SAFE FIELD CHANGES

Then end card: "Next · 4.3 RPC and gRPC", the course logo and learn-with-will.github.io/system-design.
