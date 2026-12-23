---
slug: secret-management
title: "Secret management and key rotation"
topic: security
kind: task
summary: "Eliminate hardcoded credentials with centralized secret managers, dynamic short-lived database leases, dual-key rotation, and keyless OIDC CI/CD."
goal: "Provision dynamic short-lived credentials with Vault, perform zero-downtime dual-key rotation, and configure keyless OIDC deploys in CI/CD."
requires: [encryption]
youtube: 9tlKchHgmj0
youtubeLength: "3:33"
aliases: [secret-management-and-key-rotation]
tags: [secrets, vault, key-rotation, oidc, security, devops]
related: [encryption, auth-and-oauth, defense-in-depth]
---

## Why you need it

On a Friday evening, a BookShelf developer commits a `.env` file containing the production Stripe API key and PostgreSQL password to a GitHub repository. Even if they force-push and delete it two minutes later, automated bots scan public commits in seconds, and every developer laptop and CI runner that fetched the commit still holds a copy.

**Secret management** removes long-lived static credentials from code, config files, and developer laptops — replacing them with centralized secret stores, short-lived **dynamic credentials**, and **keyless OIDC identity federation**.

## Centralized vaults and dynamic credentials

Rather than baking a static `DB_PASSWORD` into Kubernetes manifests or Docker images, workloads prove their cryptographic identity at startup (via a Kubernetes ServiceAccount JWT or cloud IAM role) and fetch short-lived credentials from a secret manager (**HashiCorp Vault**, **AWS Secrets Manager**, or **GCP Secret Manager**).

Even better than storing a static password in Vault is letting Vault mint **dynamic credentials**: brand-new, per-pod PostgreSQL usernames and passwords that expire automatically after 1 hour.

```sequence
@steps
actor pod: Checkout Pod @blue
actor vault: HashiCorp Vault @amber
actor pg: Orders PostgreSQL @primary
pod -> vault: Login with Kubernetes ServiceAccount JWT
= Pod proves its workload identity without any baked-in static password.
vault --> pod: Short-lived Vault token (scoped to checkout-role)
= Vault verifies the JWT against Kubernetes and grants least-privilege policy.
pod -> vault: GET /database/creds/checkout-rw
= Pod requests dynamic database credentials for this instance.
vault -> pg: CREATE ROLE v_checkout_9a1f WITH LOGIN PASSWORD ... VALID UNTIL +1h
= Vault creates a unique ephemeral PostgreSQL user just for this pod.
vault --> pod: username=v_checkout_9a1f, password=..., ttl=1h
= If this credential leaks later, it expires automatically and pins the leak to one pod.
pod -> pg: Connect as v_checkout_9a1f
= Checkout queries PostgreSQL cleanly; Vault revokes the role on lease expiry.
```

## Zero-downtime dual-key rotation

When you *do* hold a static external secret (like a Stripe webhook signing secret or an internal HMAC key), rotating it naively breaks every in-flight request. Use **dual-key (overlap) rotation**:

1. **Generate `Key v2`** alongside active `Key v1` in your secret manager.
2. **Deploy verifiers accepting BOTH `v1` and `v2`** (tagged by key ID `kid`), while issuers still sign with `v1`.
3. **Flip issuers to sign with `v2`** once all verifiers accept both.
4. **Wait out the grace period** (at least max token TTL / webhook retry window), verify zero `v1` traffic in metrics, then **revoke `v1`**.

> **You might think:** Storing secrets in Kubernetes `Secret` YAML manifests inside Git is safe because Kubernetes Base64-encodes the values.
>
> **Actually:** Base64 is **encoding, not encryption** — `echo <value> | base64 -d` reveals the plaintext secret in one millisecond. Keep raw Kubernetes Secrets out of Git (use External Secrets Operator, Vault Agent Injector, or SOPS/Sealed Secrets encrypted via KMS).

## Try it

Replace BookShelf's static database password and static CI/CD cloud access keys with **dynamic Vault credentials** and **keyless GitHub Actions OIDC**.

### Step 1: Configure Vault to mint 1-hour dynamic PostgreSQL credentials

Run these real `vault` CLI commands to register a `checkout-rw` role that grants strictly `SELECT, INSERT, UPDATE` on `orders` (least privilege) with a 1-hour default TTL:

```bash
# Enable the PostgreSQL database secrets engine and create a 1-hour dynamic role
vault secrets enable database

vault write database/roles/checkout-rw \
  db_name=bookshelf-orders \
  creation_statements="CREATE ROLE \"{{name}}\" WITH LOGIN PASSWORD '{{password}}' VALID UNTIL '{{expiration}}'; \
    GRANT SELECT, INSERT, UPDATE ON TABLE public.orders TO \"{{name}}\";" \
  default_ttl="1h" \
  max_ttl="24h"

# Fetch a fresh ephemeral credential (unique user + password per call)
vault read database/creds/checkout-rw
```

### Step 2: Eliminate static cloud keys in CI/CD with GitHub Actions OIDC

Instead of pasting a permanent `AWS_SECRET_ACCESS_KEY` into GitHub Secrets, let GitHub issue a signed OIDC token for the deploy job and exchange it directly with AWS STS for 15-minute temporary credentials:

```yaml
# .github/workflows/deploy.yaml
name: Deploy BookShelf Checkout
on:
  push:
    branches: [main]
permissions:
  id-token: write
  contents: read
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: aws-actions/configure-aws-credentials@v4
        with:
          role-to-assume: arn:aws:iam::123456789012:role/bookshelf-gh-deploy
          aws-region: us-east-1
      - run: ./scripts/deploy-checkout.sh
```

**Result:** Zero permanent PostgreSQL passwords live on disk, zero static AWS keys live in GitHub, and automated pre-commit scanners (`gitleaks` / `trufflehog`) block accidental secret commits before code even leaves a laptop.

## Common mistakes

- **Baking secrets into Docker `ENV` or `ARG` instructions:** Image layers are cached and inspectable via `docker history` by anyone with registry pull access. Inject secrets at runtime via memory-backed volumes (`tmpfs`) or API fetch.
- **Skipping secret scanning in pre-commit hooks and CI:** Humans make mistakes; automated scanners (`gitleaks`, GitHub Secret Scanning with push protection) catch accidental key commits in milliseconds.
- **Rotating keys only during an emergency:** If you have never practiced dual-key rotation, rotating a compromised database password at 3 a.m. will cause an outage. Automate routine rotation (every 30–90 days, or hourly via dynamic leases).
- **Leaving leaked keys unrevoked after `git rebase`:** Once a secret touches a remote repository, treat it as permanently compromised and **revoke/rotate it immediately** — rewriting Git history does not un-read a key bots already scraped.

## Recap

- Never hardcode secrets in Git, Docker layers, or plain Kubernetes `Secret` manifests (Base64 is not encryption).
- Use a centralized secret manager (**Vault**, **AWS Secrets Manager**) and prefer **dynamic short-lived credentials** over shared static passwords.
- Rotate keys with zero downtime using **dual-key overlap** (`v1` + `v2`), and replace static CI/CD cloud keys with **OIDC workload identity federation**.

Now that BookShelf is scalable, distributed, resilient, observable, and secure, Chapter 18 brings everything together: **System architecture and end-to-end design**.
