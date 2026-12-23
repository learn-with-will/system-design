---
slug: auth-and-oauth
title: "Authentication, authorization and OAuth 2.0"
topic: security
kind: concept
summary: "Separate authentication from authorization, pick RBAC or ABAC models, and trace OAuth 2.0 Authorization Code with PKCE and OIDC."
goal: "Distinguish AuthN from AuthZ, compare RBAC and ABAC, and trace the OAuth 2.0 Authorization Code + PKCE flow with OpenID Connect."
requires: [defense-in-depth, stateless-services]
youtube: 5OZH1gsAvBI
youtubeLength: "3:28"
aliases: [authentication-vs-authorization, oauth-2-and-openid-connect]
tags: [authentication, authorization, oauth2, oidc, pkce, rbac]
related: [defense-in-depth, stateless-services, encryption]
---

## Why you need it

BookShelf has three distinct user groups: shoppers buying books, independent publishers uploading catalog metadata, and internal support agents issuing refunds. Now BookShelf also wants to let shoppers sign in with Google and let third-party reading-tracker apps read a shopper's "Currently Reading" shelf — without ever handing those apps the shopper's password.

Getting identity wrong exposes every account at once. Getting it right starts with separating **who you are** from **what you are allowed to do**.

## Authentication vs authorization

> **Term:** **Authentication (AuthN)** — verifying *who* a caller is (e.g., password + passkey/MFA, signed OIDC ID Token, or mTLS client certificate). Failure returns HTTP **`401 Unauthorized`**.

> **Term:** **Authorization (AuthZ)** — deciding *what* an authenticated caller is permitted to perform on a specific resource. Failure returns HTTP **`403 Forbidden`**.

Once a caller is authenticated, you evaluate permissions using one of three common authorization models:

| Model | How decisions work | BookShelf example | Strengths & limits |
|---|---|---|---|
| **RBAC** (Role-Based) | Permissions attach to named roles (`shopper`, `publisher`, `support_agent`) | `support_agent` can call `POST /refunds` | Simple and auditable; struggles with fine-grained ownership rules |
| **ABAC** (Attribute-Based) | Policies evaluate attributes of user, resource, and environment | Allow `edit` if `user.publisher_id == book.publisher_id` and `request.region == "EU"` | Very expressive; policies can grow complex without tooling |
| **Policy-as-Code / ReBAC** | External engine (OPA, AWS Cedar, Zanzibar/OpenFGA) evaluates rules or relationships | "Can user X view shared reading list Y?" | Centralized, testable, consistent across microservices |

Most real systems combine **RBAC** for broad capabilities with **resource-ownership checks (ABAC/ReBAC)** at the data boundary.

## OAuth 2.0 and OpenID Connect (OIDC)

Engineers constantly conflate OAuth 2.0 and OpenID Connect. Remember the crisp line between them:

- **OAuth 2.0 (RFC 6749)** is a **delegated authorization** protocol. It lets a user grant an application scoped access (an **Access Token** with scopes like `shelf:read`) to an API without sharing their password.
- **OpenID Connect (OIDC)** is an **authentication** layer built *on top* of OAuth 2.0. By requesting the `openid` scope, the app also receives a signed **ID Token** (a JWT containing `sub`, `email`, and `iss`) proving who logged in.

## Authorization Code Flow with PKCE

For modern web SPAs, mobile apps, and backend web apps alike, **Authorization Code Flow with PKCE** (Proof Key for Code Exchange, RFC 7636 — mandatory in OAuth 2.1) is the gold standard. PKCE prevents an attacker who intercepts the redirect `code` from exchanging it for tokens.

```sequence
@steps
actor app: BookShelf App @blue
actor idp: Identity Provider (OIDC) @primary
actor api: BookShelf API @green
note app: Generate secret code_verifier + SHA256 code_challenge @amber
= The app keeps code_verifier in memory and sends only its hash (code_challenge).
app -> idp: Redirect /authorize (code_challenge, scope=openid)
= User logs in directly at the Identity Provider (BookShelf never sees the password).
idp --> app: Redirect back with short-lived auth_code
= Browser receives a one-time authorization code, not the access token.
app -> idp: POST /token (auth_code + original code_verifier)
= IdP hashes code_verifier and verifies it matches the earlier code_challenge.
idp --> app: ID Token (JWT) + Access Token (15m) + Refresh Token
= Tokens arrive securely over a direct TLS POST, never exposed in URL history.
app -> api: GET /api/v1/shelf (Bearer Access Token)
= BookShelf API verifies the token signature, iss, aud, exp, and scope.
api --> app: 200 OK (user's reading list)
= Scoped access succeeds without ever handling user credentials.
```

> **You might think:** Using the OAuth 2.0 Implicit Flow (returning the access token directly in the URL `#fragment`) is simpler and fine for single-page apps.
>
> **Actually:** The Implicit Flow is officially **deprecated** in OAuth 2.1 because access tokens leak via browser history, `Referer` headers, and open-redirect bugs. Always use **Authorization Code + PKCE** (or a Backend-for-Frontend keeping tokens in `HttpOnly`, `Secure`, `SameSite=Lax` cookies).

## Validating JWT access tokens safely

When BookShelf's API Gateway or Checkout service validates an incoming JWT Access Token, verify **all five** claims — never trust a decoded payload blindly:

1. **Cryptographic signature** verified against the IdP's published JWKS public keys (and reject `alg: "none"` or unexpected algorithm switches!).
2. **`exp` (expiration):** Keep access tokens short-lived (5–15 minutes) so a stolen token has a tiny blast radius; rotate **Refresh Tokens** on every use (refresh token rotation with reuse detection).
3. **`iss` (issuer)** matches your exact trusted Identity Provider URL.
4. **`aud` (audience)** matches `https://api.bookshelf.example` so a token minted for another app cannot be replayed here.
5. **`scope` / permissions** explicitly include the action requested (e.g., `orders:write`).

Remember: a standard JWT is **Base64URL-encoded, NOT encrypted**. Anyone holding a JWT can decode its JSON claims in one line — never place passwords, card numbers, or private secrets inside a JWT payload.

## Common mistakes

- **Using an OAuth Access Token as proof of login without OIDC:** OAuth 2.0 alone does not standardize user identity; validate an OIDC **ID Token** (with `nonce` and `aud`) for authentication.
- **Storing long-lived JWTs in `localStorage`:** Any XSS vulnerability on the page can read `localStorage` and exfiltrate tokens silently. Prefer `HttpOnly`, `Secure`, `SameSite` cookies via a Backend-for-Frontend (BFF) when possible.
- **Forgetting to check `aud` (audience):** Accepting any valid JWT signed by Google or Auth0 without checking `aud` lets an attacker take a token issued for an unrelated app and authenticate into BookShelf.
- **Making access tokens last 30 days:** Stateless JWTs cannot be revoked instantly without a blocklist. Short lifetimes (5–15 min) paired with revocable refresh tokens give you both speed and instant logout/revocation.

## Recap

- **Authentication (`401`)** proves who the caller is; **Authorization (`403`)** decides what they may access via **RBAC**, **ABAC**, or policy engines.
- **OAuth 2.0** handles delegated API authorization (Access Tokens); **OpenID Connect (OIDC)** adds user authentication (ID Tokens).
- Always use **Authorization Code Flow with PKCE**, validate `sig`, `exp`, `iss`, `aud`, and `scope`, and keep access tokens short-lived.

Next, you will protect BookShelf's data both on the wire and on disk with **encryption in transit, encryption at rest, and envelope encryption**.
