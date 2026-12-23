---
lesson: secret-management
number: "17.4"
title: "Secret management and key rotation"
next: { number: "18.1", title: "Monoliths and microservices" }
url: https://learn-with-will.github.io/system-design/lesson/secret-management
---

# Script: Secret management and key rotation

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** One leaked ==dot env file== exposes production

**Say:** A developer commits a dot env file with the Stripe key and Postgres password to GitHub. Deleting it two minutes later is too late—bots scrape commits in seconds, and laptops keep copies. Secret management replaces static passwords with centralized stores, dynamic leases, and keyless O-I-D-C.

**Show:** Flow diagram: `.ENV COMMITTED` -> `FORCE-PUSH (2 MIN LATER)` (amber warn) -> `BOTS & CLONES KEEP COPIES` (red x). Bottom teal chip: `Replace static creds with Vault, dynamic leases & OIDC`.

## Scene 2: Centralized vaults
*Source: Centralized vaults and dynamic credentials*

**Headline:** Fetch short-lived secrets via ==workload identity==

**Say:** Stop baking static database passwords into Kubernetes manifests or Docker images. Instead, workloads prove identity using a Kubernetes service account J-W-T or cloud I-A-M role, then fetch short-lived credentials from HashiCorp Vault, A-W-S Secrets Manager, or G-C-P Secret Manager.

**Show:** Left blue card `WORKLOAD` (`Kubernetes ServiceAccount JWT · Cloud IAM role`) -> arrow labeled `Prove identity` -> right amber card `SECRET MANAGER` (`HashiCorp Vault · AWS Secrets Manager · GCP Secret Manager`, check).

## Scene 3: Dynamic credentials — workload login
*Source: Centralized vaults and dynamic credentials (sequence steps 1–2)*

**Headline:** Authenticate pods ==without static passwords==

**Say:** First, the Checkout pod logs into Vault using its Kubernetes service account J-W-T—zero hardcoded passwords. Vault verifies that token against Kubernetes and issues a short-lived Vault token scoped strictly to the checkout role.

**Show:** `CHECKOUT POD` -> `HASHICORP VAULT` (`Login with Kubernetes ServiceAccount JWT`) -> returns `Short-lived Vault token (checkout-role)` (green check).

## Scene 4: Dynamic credentials — 1-hour Postgres lease
*Source: Centralized vaults and dynamic credentials (sequence steps 3–6)*

**Headline:** Mint unique ==1-hour Postgres users== per pod

**Say:** Next, the pod asks Vault for database credentials. Vault creates a brand-new ephemeral Postgres user with a 1-hour lease. When that lease expires, Vault revokes the role—pinning any leak to one pod.

**Show:** `CHECKOUT POD` -> `HASHICORP VAULT` (`GET /database/creds/checkout-rw`) -> `ORDERS POSTGRES` (`CREATE ROLE v_checkout_9a1f · VALID UNTIL +1h`, check). Bottom amber chip: `Lease expires after 1h · Blast radius = 1 pod`.

## Scene 5: Zero-downtime dual-key rotation
*Source: Zero-downtime dual-key rotation*

**Headline:** Rotate static keys with ==dual-key overlap==

**Say:** Replacing a webhook or H-M-A-C key naively breaks in-flight requests. Use dual-key rotation: generate key V-2 beside V-1, deploy verifiers accepting both tagged by key I-D, switch issuers to V-2, then wait out the grace period and revoke V-1.

**Show:** Four horizontal steps: `1. CREATE KEY V2`, `2. VERIFY V1 + V2 (kid)`, `3. SIGN WITH V2`, `4. WAIT & REVOKE V1` (green check).

## Scene 6: Myth vs fact (Base64 Secrets)
*Source: You might think / Actually*

**Headline:** Kubernetes ==Base64 is not encryption==

**Say:** You might think committing Kubernetes Secret manifests to Git is safe because Base64 encodes the values. Actually, Base64 decodes to plaintext in one millisecond. Keep raw secrets out of Git using External Secrets Operator, Vault Agent Injector, or K-M-S-encrypted manifests.

**Show:** Struck-through myth `YOU MIGHT THINK: "Base64 Kubernetes Secrets in Git are safe"`. Left red `BASE64 ENCODING` (`echo <val> | base64 -d · 1 ms plaintext`, x) vs right green `EXTERNAL SECRETS / SOPS` (`Synced at runtime · Encrypted via KMS`, check).

## Scene 7: Try it step 1 — Vault dynamic role
*Source: Try it (Step 1)*

**Headline:** Configure a ==least-privilege Vault role==

**Say:** In Vault, enable the database engine and register a checkout role granting only select, insert, and update on orders. Set a 1-hour default lease and a 24-hour maximum, then fetch fresh credentials on every call.

**Show:** Compact CLI card `vault write database/roles/checkout-rw`: `db_name=bookshelf-orders`, `GRANT SELECT, INSERT, UPDATE ON public.orders`, `default_ttl="1h"`, `max_ttl="24h"`, `vault read database/creds/checkout-rw`.

## Scene 8: Try it step 2 — Keyless GitHub Actions OIDC
*Source: Try it (Step 2)*

**Headline:** Deploy without static keys using ==OIDC federation==

**Say:** Skip permanent A-W-S secret keys in GitHub. Grant id-token write permission so GitHub issues a signed O-I-D-C token for each deploy job, exchanging it with A-W-S S-T-S for 15-minute temporary credentials.

**Show:** Compact YAML card `.github/workflows/deploy.yaml`: `permissions: { id-token: write, contents: read }`, `aws-actions/configure-aws-credentials@v4`, `role-to-assume: arn:aws:iam::...bookshelf-gh-deploy`. Bottom green chip: `Exchanged via AWS STS · 15-minute temp credentials`.

## Scene 9: Guardrails and result
*Source: Try it (Result)*

**Headline:** Block accidental leaks ==before code leaves laptops==

**Say:** The result is zero permanent Postgres passwords on disk and zero static A-W-S keys in GitHub. Automated pre-commit scanners like gitleaks or trufflehog block accidental key commits before they ever leave a developer's laptop.

**Show:** Three green check cards: `ZERO STATIC DB PASSWORDS` (`1h ephemeral Vault leases`), `ZERO STATIC AWS KEYS` (`15m GitHub OIDC tokens`), `PRE-COMMIT SCANNERS` (`gitleaks · trufflehog`, check).

## Scene 10: Mistakes 1 & 2
*Source: Common mistakes (bullets 1–2)*

**Headline:** Keep secrets out of ==Docker layers and repos==

**Say:** Never bake secrets into Docker E-N-V or A-R-G instructions—anyone with registry access reads them via docker history; inject at runtime via temp F-S or A-P-I. And enable pre-commit and C-I secret scanning so push protection catches leaks in milliseconds.

**Show:** Left red card `SECRETS IN DOCKER ENV / ARG` (`Visible in docker history · Inject via tmpfs`, x) vs right red card `SKIPPING SECRET SCANNING` (`Enable gitleaks & GitHub push protection`, x).

## Scene 11: Mistakes 3 & 4
*Source: Common mistakes (bullets 3–4)*

**Headline:** Automate rotation and ==revoke leaked keys immediately==

**Say:** Rotating only during a 3 A-M emergency causes outages—automate rotation every 30 to 90 days or hourly with dynamic leases. And if a key leaks, revoke it immediately; rewriting Git history never un-reads keys bots already scraped.

**Show:** Left red card `EMERGENCY-ONLY ROTATION` (`Automate 30–90 days or 1h leases`, x) vs right red card `REBASING INSTEAD OF REVOKING` (`Bots already scraped it · Rotate immediately`, x).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next chapter: ==architecture and end-to-end design==

**Say:** Now that BookShelf is scalable, distributed, resilient, observable, and secure, Chapter 18 brings everything together in system architecture and end-to-end design. Next is lesson 18.1: monoliths and microservices.

**Show:** Recap checklist ticks in:
- `Centralized Vault · Dynamic short-lived DB leases`
- `Zero-downtime dual-key rotation (v1 + v2 overlap)`
- `Keyless GitHub Actions OIDC · No Base64 secrets in Git`

Then end card: `Next · 18.1 Monoliths and microservices` and `learn-with-will.github.io/system-design`.
