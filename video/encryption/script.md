---
lesson: encryption
number: "17.3"
title: "Encryption in transit and at rest"
next: { number: "17.4", title: "Secret management and key rotation" }
url: https://learn-with-will.github.io/system-design/lesson/encryption
---

# Script: Encryption in transit and at rest

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Protect data ==on wires, disks, and backups==

**Say:** An attacker who taps a fiber switch, steals an old drive, or reads an S-3 backup sees every invoice and tax I-D in plain text. Complete protection combines encryption in transit, encryption at rest, and password hashing—never reversible encryption.

**Show:** Three slate cards: `FIBER SWITCH TAP`, `STOLEN SSD`, `S3 BACKUP SNAPSHOT`. Bottom amber chip: `Without encryption: invoices, addresses & tax IDs exposed`.

## Scene 2: External transit — TLS 1.3
*Source: Encryption in transit: TLS 1.3 and mTLS*

**Headline:** Enforce ==TLS 1.3== with forward secrecy

**Say:** For external browser traffic, enforce T-L-S 1.3 with H-S-T-S so browsers never downgrade to plain H-T-T-P. You get fast one-round-trip handshakes and forward secrecy, so a stolen server private key cannot decrypt past captured traffic.

**Show:** `BROWSER` -> `BOOKSHELF EDGE` (green arrow labeled `HTTPS · TLS 1.3 + HSTS`). Bottom teal chip: `1-RTT handshake · Forward secrecy via ephemeral ECDHE`.

## Scene 3: Internal transit — mTLS
*Source: Encryption in transit: TLS 1.3 and mTLS*

**Headline:** Verify both sides with ==mutual TLS==

**Say:** Inside a Zero Trust cluster, do not drop back to plaintext behind the load balancer. Service meshes like Istio or Linkerd run mutual T-L-S, where both caller and callee present short-lived X.509 certificates to verify identity and encrypt every hop.

**Show:** `CHECKOUT SERVICE` <-> `PAYMENTS SERVICE` (mutual green arrows labeled `mTLS · X.509 certs`). Bottom blue chip: `Istio / Linkerd · Backed by SPIFFE / SPIRE`.

## Scene 4: At rest and envelope encryption
*Source: Encryption at rest and envelope encryption*

**Headline:** Wrap local keys with ==envelope encryption==

**Say:** Databases, Kafka logs, and S-3 use fast authenticated A-E-S 256 G-C-M. Rather than shipping a 500-megabyte backup to your key management service on every write, envelope encryption protects data locally with a data key wrapped by a master key inside an H-S-M.

**Show:** Left teal card `DATA ENCRYPTION KEY (DEK)` (`Fast local AES-256-GCM · 500 MB stays local`) wrapped by right amber card `KEY ENCRYPTION KEY (KEK)` (`Lives inside Cloud KMS HSM`).

## Scene 5: Envelope encryption flow
*Source: Encryption at rest and envelope encryption (sequence)*

**Headline:** Keep the ==master KEK inside KMS==

**Say:** The app asks K-M-S for a fresh 256-bit data key and gets both plaintext and wrapped copies. It encrypts the invoice locally, zeroes the plaintext key from memory, and uploads ciphertext with the wrapped key to S-3. On read, K-M-S unwraps it.

**Show:** `BOOKSHELF SERVICE` -> `CLOUD KMS (GenerateDataKey)` -> returns `DEK + Wrapped DEK` -> `OBJECT STORAGE (S3)` (`invoice.pdf.enc + Wrapped DEK`, green check).

## Scene 6: Three wins of envelope encryption
*Source: Encryption at rest and envelope encryption (numbered list)*

**Headline:** Three wins: ==speed, auditability, and rotation==

**Say:** Envelope encryption solves three problems at once. Bulk encryption runs locally while K-M-S handles tiny 32-byte keys. Every decrypt is I-A-M-checked and logged. Master rotation re-wraps tiny keys, and S-3 Bucket Keys cut bills around 99 percent.

**Show:** Three cards: `SPEED` (`GB/s AES-NI · 32-byte DEKs`), `AUDIT & REVOCATION` (`IAM-authorized Decrypt log`), `KEY ROTATION` (`Re-wrap DEKs · S3 Bucket Keys cut bills ~99%`, check).

## Scene 7: Myth vs fact (disk encryption)
*Source: You might think / Actually*

**Headline:** Disk encryption ==does not stop SQL injection==

**Say:** You might think turning on transparent disk encryption protects customer data against S-Q-L injection. Actually, the database decrypts pages automatically for any valid query. For publisher tax I-Ds or bank routing numbers, add application-layer field encryption so disk stores only ciphertext.

**Show:** Struck-through myth `YOU MIGHT THINK: "EBS/RDS AES-256 stops SQL injection"`. Left red `DISK ENCRYPTION ONLY` (`DB decrypts pages on read · SQLi sees plaintext`, x) vs right green `FIELD-LEVEL ENCRYPTION` (`App encrypts tax_id before DB write`, check).

## Scene 8: Password hashing with Argon2id
*Source: Field-level encryption and password hashing*

**Headline:** Hash passwords with ==salted Argon2id==

**Say:** Never encrypt user passwords, and never use fast hashes like S-H-A 256 or M-D-5—modern graphics cards crack billions per second. Hash passwords with memory-hard Argon 2 I-D, or bcrypt, plus a unique random salt per user.

**Show:** Left red card `ENCRYPT OR SHA-256 / MD5` (`Reversible or GPU-crackable · Billions/sec`, x) vs right green card `ARGON2ID + RANDOM SALT` (`Memory-hard · Intentionally slow · Unique per user`, check).

## Scene 9: Right cryptographic primitive
*Source: Field-level encryption and password hashing (table)*

**Headline:** Match ==each data type== to the right tool

**Say:** Pick the primitive that fits the job: T-L-S 1.3 and mutual T-L-S for network traffic, A-E-S 256 G-C-M with K-M-S envelopes for files and fields, Argon 2 I-D for passwords, and H-M-A-C S-H-A 256 for webhook authenticity.

**Show:** 2x2 grid: `NETWORK` (`TLS 1.3 / mTLS`), `FILES, DB & PII` (`AES-256-GCM + KMS`), `USER PASSWORDS` (`Argon2id + salt`), `WEBHOOKS & APIS` (`HMAC-SHA256`).

## Scene 10: Mistakes 1 & 2
*Source: Common mistakes (bullets 1–2)*

**Headline:** Never ==reuse nonces== or log decrypted keys

**Say:** Never invent custom crypto or reuse an A-E-S G-C-M nonce—reuse breaks confidentiality and authenticity. Use libsodium or Tink, and never log plaintext data keys or tax I-Ds into CloudWatch.

**Show:** Left red card `REUSING AES-GCM NONCES` (`Breaks confidentiality & auth · Use libsodium / Tink`, x) vs right red card `LOGGING DEKS OR PII` (`Decrypted tax_id leaked into CloudWatch`, x).

## Scene 11: Mistakes 3 & 4
*Source: Common mistakes (bullets 3–4)*

**Headline:** Always use ==authenticated encryption==, skip fast hashes

**Say:** Avoid E-C-B mode or unauthenticated C-B-C, which invite padding-oracle and tampering attacks—always pick authenticated encryption like A-E-S 256 G-C-M or ChaCha 20. And keep S-H-A 256 for checksums, never passwords.

**Show:** Left red card `ECB OR UNAUTHENTICATED CBC` (`Tampering & padding oracles · Use AEAD`, x) vs right red card `SHA-256 FOR PASSWORDS` (`Built for speed · Always use Argon2id`, x).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next up: ==secret management and rotation==

**Say:** Now you know how T-L-S 1.3, mutual T-L-S, K-M-S envelopes, field encryption, and Argon 2 I-D protect data. Next, lesson 17.4 covers secret management and key rotation.

**Show:** Recap checklist ticks in:
- `TLS 1.3 externally · mTLS internally`
- `AES-256-GCM + KMS envelope encryption at rest`
- `Field encryption for PII · Argon2id for passwords`

Then end card: `Next · 17.4 Secret management and key rotation` and `learn-with-will.github.io/system-design`.
