---
slug: disaster-recovery
title: "Disaster recovery: RTO and RPO"
topic: resilience
kind: concept
summary: "Define RTO and RPO targets, compare the four disaster recovery tiers, and protect data with point-in-time recovery and immutable backups."
goal: "Set realistic RTO and RPO objectives, choose the right disaster recovery topology for cost vs downtime, and design verifiable backups."
requires: [failure-domains-and-spofs, single-leader-replication]
youtube: yqJI3yIpBPg
youtubeLength: "3:25"
aliases: [disaster-recovery-rto-and-rpo]
tags: [disaster-recovery, rto, rpo, backups, pitr, multi-region]
related: [failure-domains-and-spofs, sync-vs-async-replication, chaos-engineering]
---

## Why you need it

Multi-AZ replication protects BookShelf when one server or one data center loses power. It does **not** protect you when an entire cloud region goes dark, a bad migration runs `DROP TABLE orders;` across the primary and replicates instantly to every replica, or ransomware encrypts production storage.

**Disaster Recovery (DR)** is your concrete plan for surviving catastrophic events and bringing the business back online within agreed time and data-loss limits.

## RTO and RPO

Every disaster recovery architecture starts with two business numbers — **not** technical jargon:

> **Term:** **Recovery Time Objective (RTO)** — the maximum acceptable downtime between a disaster striking and the system serving users again.

> **Term:** **Recovery Point Objective (RPO)** — the maximum acceptable window of data loss measured backward in time from the disaster (how old the latest recoverable data can be).

```flow
last-backup: Last Backup / WAL | 13:55 @green
rpo-gap: RPO Window | 5 min max data loss @amber
disaster: Outage Strikes | 14:00 @red
rto-gap: RTO Window | 15 min max downtime @blue
recovered: Service Restored | 14:15 @primary
last-backup -> rpo-gap
rpo-gap -> disaster
disaster -> rto-gap
rto-gap -> recovered
```

For BookShelf:

- **Orders & Payments (`orders-db`):** RPO near **0** (losing paid customer orders is unacceptable), RTO **< 15 minutes**.
- **Search Index & Recommendations:** RPO **24 hours** (can be rebuilt from the primary catalog), RTO **1–4 hours**.

Trying to buy `RTO ≈ 0, RPO ≈ 0` for every service multiplies infrastructure cost by 3× to 10×. Tier your targets by business impact.

## The four disaster recovery strategies

Cloud and enterprise DR designs fall into four well-established tiers trading off cost against speed of recovery:

| Strategy | Standby footprint in DR region | Typical RPO | Typical RTO | Relative cost |
|---|---|---|---|---|
| **Backup & Restore** | Backups in cross-region object storage only; no running servers | Hours (or minutes with WAL) | Hours | Lowest |
| **Pilot Light** | Core database replicated continuously; app servers off or scaled to 0 | Seconds to minutes | Tens of minutes | Low-Moderate |
| **Warm Standby** | Scaled-down live copy of full stack running in DR region | Seconds | Minutes | Moderate-High |
| **Multi-Site Active-Active** | Full capacity serving live traffic in 2+ regions simultaneously | Near-zero (or zero with sync quorum) | Near-zero (DNS/Anycast reroute) | Highest |

> **You might think:** Cross-region database replication eliminates the need for backups.
>
> **Actually:** Replication faithfully copies **human mistakes and malware** too. If an engineer accidentally runs `DELETE FROM orders;` without a `WHERE` clause, every replica deletes the table within milliseconds. Only point-in-time backups protect against logical corruption.

## Point-in-Time Recovery (PITR) and immutable backups

To survive accidental deletes and ransomware, BookShelf combines **daily base backups** with **continuous Write-Ahead Log (WAL) archiving** shipped to a separate cloud account in another region:

1. **Point-in-Time Recovery (PITR):** Take a full physical snapshot every night at 02:00 UTC and archive every closed WAL segment every 60 seconds to cross-region object storage. If a bad deploy drops rows at `14:03:22`, restore the 02:00 snapshot and replay WAL logs strictly up to `14:03:20` — giving an RPO of seconds even against accidental deletion!
2. **Immutable / air-gapped storage (WORM):** Store backups in a locked bucket (such as AWS S3 Object Lock in Compliance Mode) inside an isolated backup account so even a compromised production admin credential cannot delete or encrypt your backups.
3. **Automated restore drills:** Schedule an automated job every week that restores the latest backup into an isolated staging database and runs integrity row-count checks. An untested backup is merely a hope, not a recovery plan.

PostgreSQL's PITR target is configured cleanly during recovery:

```bash
# Restore base backup into a fresh standby, then stop replay 2 seconds before the bad DROP
cat >> /var/lib/postgresql/16/main/postgresql.auto.conf <<'EOF'
restore_command = 'aws s3 cp s3://bookshelf-dr-wal/wal/%f %p'
recovery_target_time = '2026-11-28 14:03:20 UTC'
recovery_target_action = 'promote'
EOF
touch /var/lib/postgresql/16/main/recovery.signal
```

## Common mistakes

- **Storing backups in the same region or AWS account as production:** A regional outage or compromised root account wipes out production and backups together. Always replicate backups cross-region and cross-account with immutability locks.
- **Ignoring restore bandwidth math:** A 4 TB PostgreSQL backup takes over an hour just to download and replay at 1 GB/s — making a promised "15-minute RTO" with Backup & Restore physically impossible. Measure actual restore times.
- **Assuming Active-Active is "free" failover:** If Region A handles 60% of global traffic and fails, Region B immediately absorbs 100% — which crashes Region B unless you continuously maintain headroom (or load-shed aggressively).
- **Forgetting non-database state:** Restoring `orders-db` in `us-west-2` fails if your TLS secrets, DNS failover policies, Kafka topics, or Terraform state are still trapped in the failed `us-east-1` region.

## Recap

- **RTO** bounds maximum acceptable downtime; **RPO** bounds maximum acceptable data loss. Assign different targets to Tier 1 and Tier 2 systems.
- Choose among **Backup & Restore**, **Pilot Light**, **Warm Standby**, and **Active-Active** based on your business RTO/RPO budget.
- Replication protects against hardware and region loss, while **Point-in-Time Recovery (PITR)** and **immutable cross-account backups** protect against human error and ransomware.
- Test full restores regularly so you know your real RTO before an emergency hits.

Next, you will learn how **chaos engineering and game days** verify these resilience defenses proactively before real outages find the gaps for you.
