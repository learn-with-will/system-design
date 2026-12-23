---
slug: encryption
title: "Encryption in transit and at rest"
topic: security
kind: concept
summary: "Protect data on the wire with TLS 1.3 and mTLS, encrypt storage at rest using envelope encryption with KMS, and hash passwords with Argon2id."
goal: "Trace envelope encryption with DEKs and KEKs, distinguish mTLS from standard TLS, and apply field-level encryption and Argon2id hashing correctly."
requires: [defense-in-depth, tls-and-https]
youtube: i71bKeIj9_0
youtubeLength: "3:40"
aliases: [encryption-in-transit-and-at-rest]
tags: [encryption, tls, mtls, kms, envelope-encryption, security]
related: [tls-and-https, secret-management, defense-in-depth]
---

## Why you need it

Suppose an attacker taps a fiber switch between two cloud racks, steals a decommissioned SSD from a data center, or reads an S3 backup snapshot. Without encryption, every BookShelf invoice, shipping address, and publisher tax ID is readable in plain text.

Protecting data completely requires two complementary shields — **encryption in transit** (on the wire) and **encryption at rest** (on disk and in backups) — plus knowing the one thing you must **hash**, never encrypt: user passwords.

## Encryption in transit: TLS 1.3 and mTLS

- **External traffic (Browser → BookShelf Edge):** Enforce **TLS 1.3** (`HTTPS`) with HSTS (`Strict-Transport-Security`) so browsers never downgrade to plain HTTP. TLS 1.3 gives you 1-RTT handshakes and **Forward Secrecy** (ephemeral ECDHE key exchange ensures a stolen server private key cannot decrypt past captured traffic).
- **Internal service-to-service traffic (Checkout → Payments):** Inside a Zero Trust cluster, do not revert to plaintext HTTP behind the load balancer. Use **mutual TLS (mTLS)** — typically automated by a service mesh like **Istio** or **Linkerd** (backed by SPIFFE/SPIRE) — where *both* client and server present short-lived X.509 certificates to verify each other's workload identity and encrypt every internal hop.

## Encryption at rest and envelope encryption

Data written to PostgreSQL disks, EBS volumes, Kafka logs, and S3 buckets is encrypted with fast symmetric authenticated encryption — standardly **AES-256-GCM** (which guarantees both confidentiality and tamper detection).

But how do you encrypt a 500 MB database backup or millions of BookShelf PDF invoices without sending 500 MB across the network to your Key Management Service (KMS) on every write? You use **envelope encryption**.

> **Term:** **Envelope encryption** — encrypting data locally with a unique symmetric **Data Encryption Key (DEK)**, then encrypting that small DEK with a master **Key Encryption Key (KEK)** stored inside a Hardware Security Module (HSM / KMS), and storing the encrypted DEK alongside the ciphertext.

```sequence
@steps
actor app: BookShelf Service @blue
actor kms: Cloud KMS (HSM) @amber
actor s3: Object Storage (S3) @primary
app -> kms: GenerateDataKey(keyId = bookshelf-kek)
= App asks KMS to mint a fresh 256-bit symmetric Data Encryption Key (DEK).
kms --> app: Plaintext DEK + Encrypted DEK (wrapped by KEK)
= The master KEK never leaves the tamper-resistant KMS HSM.
note app: Encrypt invoice PDF locally with AES-256-GCM using Plaintext DEK @green
= Fast local CPU encryption handles megabytes without sending payload over the network.
note app: Zero out Plaintext DEK from memory @neutral
= Plaintext DEK is never written to disk.
app -> s3: PUT invoice.pdf.enc + Encrypted DEK metadata
= Ciphertext and its wrapped DEK travel and rest together safely.
note app: Later, on read: fetch object, ask KMS Decrypt(Encrypted DEK), decrypt locally @blue
= KMS enforces IAM permissions and logs every decrypt call in an audit trail.
```

Envelope encryption solves three hard problems at once:

1. **Speed:** Bulk data is encrypted at gigabytes/second locally using AES-NI CPU instructions; KMS only encrypts/decrypts tiny 32-byte DEKs.
2. **Auditability & revocation:** Every `Decrypt` call to KMS is IAM-authorized and logged; revoking access to a KEK immediately renders stolen ciphertext unreadable.
3. **Key rotation & blast radius:** Rotating the master KEK re-wraps only small DEKs (or new objects) rather than re-encrypting petabytes of historical backups. (Tip: on high-QPS S3 buckets, enable **S3 Bucket Keys** to derive short-lived bucket-level DEKs locally and slash KMS API bills by ~99%.)

## Field-level encryption and password hashing

> **You might think:** Turning on transparent disk encryption (EBS/RDS AES-256) protects customer PII against SQL injection and compromised database admins.
>
> **Actually:** Disk encryption decrypts data automatically whenever PostgreSQL reads a page — so any attacker with a valid DB connection or SQL injection sees plaintext rows immediately. For ultra-sensitive PII (such as publisher tax IDs or bank routing numbers), add **application-layer field-level encryption** so the database server itself only ever stores ciphertext.

Finally, **never encrypt user passwords** (encrypted values can be decrypted if the key leaks) and **never hash passwords with fast hashes like SHA-256 or MD5** (modern GPUs crack billions of unsalted/fast hashes per second). Hash passwords using a memory-hard, salted password hashing algorithm:

| Data type | Right cryptographic primitive | Why |
|---|---|---|
| Network transport | **TLS 1.3 / mTLS** | Confidentiality, integrity, forward secrecy on the wire |
| Files, DB disks, PII fields | **AES-256-GCM** (via KMS envelope encryption) | Fast authenticated symmetric encryption (confidentiality + integrity) |
| User passwords | **Argon2id** (or `scrypt` / `bcrypt`) + unique per-user random salt | Intentionally slow and memory-hard to defeat GPU/ASIC brute force |
| Webhook & API integrity | **HMAC-SHA256** | Proves message authenticity without reversible decryption |

## Common mistakes

- **Rolling your own cryptography or reusing AES-GCM nonces:** Never invent custom ciphers, and never reuse the same `(key, nonce/IV)` pair in AES-GCM — nonce reuse completely breaks both confidentiality and authenticity. Use vetted libraries (libsodium, Tink, WebCrypto, AWS Encryption SDK).
- **Logging plaintext DEKs or decrypted PII:** Encrypting a field in PostgreSQL is pointless if your application logger prints the decrypted `tax_id` into plaintext CloudWatch logs.
- **Using ECB mode or unauthenticated AES-CBC without a MAC:** Unauthenticated cipher modes allow padding-oracle and ciphertext-tampering attacks. Always use authenticated encryption (**AEAD**: AES-256-GCM or ChaCha20-Poly1305).
- **Using SHA-256 for passwords:** SHA-256 is designed to be blazingly fast for checksums, which makes it terrible for passwords. Always use **Argon2id** with a unique random salt per user.

## Recap

- Encrypt external links with **TLS 1.3** and internal service-to-service traffic with **mTLS**.
- Protect storage and backups at rest using **AES-256-GCM** paired with **KMS envelope encryption** (DEK encrypts data locally; KEK inside KMS wraps the DEK).
- Add **application-layer field encryption** for high-sensitivity PII so database compromises still yield only ciphertext, and always hash user passwords with **Argon2id**.

Encryption is only as strong as how you store and rotate the keys behind it — which leads directly to Lesson 17.4: **Secret management and key rotation**.
