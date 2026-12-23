---
lesson: auth-and-oauth
number: "17.2"
title: "Authentication, authorization and OAuth 2.0"
next: { number: "17.3", title: "Encryption in transit and at rest" }
url: https://learn-with-will.github.io/system-design/lesson/auth-and-oauth
---

# Script: Authentication, authorization and OAuth 2.0

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Separate ==who you are== from what's allowed

**Say:** BookShelf serves three groups: shoppers, publishers, and support agents. It adds Google sign-in and reading-tracker apps without sharing passwords. Safe identity separates who you are from what you may do.

**Show:** Three slate cards: `SHOPPERS`, `PUBLISHERS`, `SUPPORT AGENTS`. Bottom amber chip: `Google sign-in + third-party apps · Never share passwords`.

## Scene 2: Authentication vs authorization
*Source: Authentication vs authorization*

**Headline:** ==401 means identity==, 403 means permission

**Say:** Authentication proves who a caller is via passkey, M-F-A, an O-I-D-C I-D token, or mutual T-L-S—failing with 401. Authorization decides what they may do on a resource—failing with 403.

**Show:** Left blue card `AUTHENTICATION (AuthN)` (`Who you are · Passkey / MFA / OIDC / mTLS · Failure: HTTP 401`) vs right teal card `AUTHORIZATION (AuthZ)` (`What you may do · Resource permissions · Failure: HTTP 403`).

## Scene 3: Authorization models
*Source: Authentication vs authorization (table)*

**Headline:** Combine ==RBAC roles== with attribute or relationship checks

**Say:** Three common models handle permissions. Role-based access assigns capabilities to named roles. Attribute-based policies inspect user, resource, and region. Policy engines like O-P-A or Cedar evaluate centralized rules. Most systems pair roles with ownership checks.

**Show:** Three cards: `RBAC` (`support_agent → POST /refunds`), `ABAC` (`publisher_id match · region == "EU"`), `POLICY-AS-CODE / ReBAC` (`OPA · AWS Cedar · Zanzibar / OpenFGA`). Bottom teal chip: `Combine RBAC + ownership checks at the data boundary`.

## Scene 4: OAuth 2.0 vs OIDC
*Source: OAuth 2.0 and OpenID Connect (OIDC)*

**Headline:** ==OAuth delegates access==; OIDC proves identity

**Say:** O-Auth 2.0, R-F-C 6749, delegates A-P-I access through a scoped access token without sharing passwords. OpenID Connect layers authentication on top, adding a signed I-D token proving who logged in.

**Show:** Left blue card `OAUTH 2.0 (RFC 6749)` (`Delegated authorization · Access Token · scope: shelf:read`) vs right green card `OPENID CONNECT (OIDC)` (`Authentication layer · Signed ID Token JWT · sub, email, iss`, check).

## Scene 5: PKCE part 1 — authorize
*Source: Authorization Code Flow with PKCE*

**Headline:** Protect redirects using ==Authorization Code plus PKCE==

**Say:** Authorization Code Flow with P-K-C-E stops stolen redirect codes. The app creates a secret verifier, sends its S-H-A 256 challenge to the identity provider, and receives a one-time authorization code after login.

**Show:** `BOOKSHELF APP` (keeps `code_verifier`, sends SHA-256 `code_challenge`) -> `IDENTITY PROVIDER (/authorize)` (`User logs in here · openid scope`) -> returns short-lived `auth_code`. Bottom chip: `RFC 7636 · Mandatory in OAuth 2.1`.

## Scene 6: PKCE part 2 — exchange and API
*Source: Authorization Code Flow with PKCE*

**Headline:** Exchange the code over ==direct TLS POST==

**Say:** The app posts that code and original verifier directly over T-L-S. The provider verifies the hash match and returns an I-D token, 15-minute access token, and refresh token for calling the shelf A-P-I.

**Show:** `BOOKSHELF APP` -> `POST /token (code + verifier)` -> `ID + Access (15m) + Refresh` -> `GET /api/v1/shelf (Bearer)` -> `200 OK` (green check).

## Scene 7: Myth vs fact (Implicit Flow)
*Source: You might think / Actually*

**Headline:** Skip the deprecated ==OAuth Implicit Flow==

**Say:** You might think the Implicit Flow is simpler for single-page apps. Actually, O-Auth 2.1 deprecated it—tokens in U-R-L fragments leak via history, referrers, and open redirects. Use Authorization Code with P-K-C-E or backend-for-frontend cookies.

**Show:** Struck-through myth `YOU MIGHT THINK: "Implicit Flow in URL #fragment is fine"`. Left red `IMPLICIT FLOW` (`Deprecated in OAuth 2.1 · Leaks in history & Referer`, x) vs right green `CODE + PKCE / BFF` (`HttpOnly · Secure · SameSite=Lax cookies`, check).

## Scene 8: Validating JWTs
*Source: Validating JWT access tokens safely*

**Headline:** Verify ==all five claims== on every JWT

**Say:** When validating an incoming J-W-T access token, check all five claims. Verify the cryptographic signature against published keys and reject unsigned tokens. Enforce a 5 to 15 minute expiration with rotating refresh tokens. Match the exact issuer, your A-P-I audience, and the required scope.

**Show:** Five stacked teal/green check rows: `1. SIGNATURE (JWKS · reject alg: none)`, `2. EXP (5–15 min + rotating refresh)`, `3. ISS (exact trusted IdP URL)`, `4. AUD (https://api.bookshelf.example)`, `5. SCOPE (e.g., orders:write)`.

## Scene 9: JWTs are encoded, not encrypted
*Source: Validating JWT access tokens safely*

**Headline:** Standard JWTs are ==encoded, never encrypted==

**Say:** Remember that a standard J-W-T is simply Base64URL-encoded text, not encrypted ciphertext. Anyone holding the token can decode its JSON claims in one line—so never store passwords, card numbers, or private secrets inside a J-W-T payload.

**Show:** Left blue card `SIGNED JWT` (`header.payload.signature`) -> arrow labeled `Base64URL decode` -> right amber card `READABLE JSON` (`No passwords · No card numbers · No secrets`, warn).

## Scene 10: Mistakes 1 & 2
*Source: Common mistakes (bullets 1–2)*

**Headline:** Never trust ==access tokens or local storage==

**Say:** Never accept an O-Auth access token alone as login proof—validate an O-I-D-C I-D token. And avoid browser local storage, where X-S-S steals J-W-Ts; use H-T-T-P-only cookies via a backend-for-frontend.

**Show:** Left red card `ACCESS TOKEN AS LOGIN PROOF` (`Validate OIDC ID Token + nonce + aud`, x) vs right red card `JWTS IN LOCALSTORAGE` (`XSS steals tokens · Use HttpOnly BFF cookies`, x).

## Scene 11: Mistakes 3 & 4
*Source: Common mistakes (bullets 3–4)*

**Headline:** Check ==audience claims== and shorten token lifetimes

**Say:** Forgetting to check audience lets an attacker replay a valid token minted for another app straight into BookShelf. And 30-day access tokens cannot be revoked immediately without a blocklist—keep them to 5 to 15 minutes paired with revocable refresh tokens.

**Show:** Left red card `MISSING AUD CHECK` (`Token from another app accepted`, x) vs right red card `30-DAY ACCESS TOKENS` (`Cannot revoke instantly · Use 5–15 min + refresh`, x).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next up: ==encryption in transit and rest==

**Say:** Now you know how authentication, authorization, O-Auth 2.0, O-I-D-C, and P-K-C-E protect user identity safely. Next, lesson 17.3 covers encryption in transit, encryption at rest, and envelope encryption.

**Show:** Recap checklist ticks in:
- `AuthN (401) proves identity · AuthZ (403) checks access`
- `OAuth 2.0 delegates access · OIDC proves login`
- `Use Auth Code + PKCE & verify sig, exp, iss, aud, scope`

Then end card: `Next · 17.3 Encryption in transit and at rest` and `learn-with-will.github.io/system-design`.
