---
lesson: disaster-recovery
number: "15.4"
title: "Disaster recovery: RTO and RPO"
next: { number: "15.5", title: "Chaos engineering and game days" }
url: https://learn-with-will.github.io/system-design/lesson/disaster-recovery
---

# Script: Disaster recovery: RTO and RPO

Every scene has three fields:

- **Headline:** 8 words or fewer; `==word==` is drawn in the highlight colour.
- **Say:** the narration.
- **Show:** what is on screen and what moves.

Every claim comes from the lesson text. The source section is noted on each scene.

---

## Scene 1: Hook
*Source: Why you need it*

**Headline:** Multi-zone replicas cannot ==stop every disaster==

**Say:** Multi-zone replication survives a single data center outage. It does not protect you when an entire cloud region goes dark, a bad migration drops the orders table across every replica, or ransomware encrypts production storage.

**Show:** Three red disaster cards: `FULL REGION OUTAGE` (`Entire cloud region dark`), `BAD MIGRATION` (`DROP TABLE orders replicates everywhere`), `RANSOMWARE` (`Encrypts production storage`). Chip: `Disaster Recovery (DR) = concrete survival plan`.

## Scene 2: RTO and RPO timeline
*Source: RTO and RPO (Terms & flow diagram)*

**Headline:** ==RTO bounds downtime==; RPO bounds data loss

**Say:** Recovery Time Objective, or R-T-O, is your maximum acceptable downtime after a disaster. Recovery Point Objective, or R-P-O, measures maximum data loss backward in time. Here a 5-minute R-P-O and 15-minute R-T-O bound recovery.

**Show:** Timeline flow: `LAST BACKUP / WAL (13:55)` (green) -> `RPO: 5 MIN MAX DATA LOSS` (amber) -> `OUTAGE STRIKES (14:00)` (red) -> `RTO: 15 MIN MAX DOWNTIME` (blue) -> `RESTORED (14:15)` (teal check).

## Scene 3: Tiered targets by business impact
*Source: RTO and RPO (BookShelf bullets & cost)*

**Headline:** Tier targets to avoid ==10x DR costs==

**Say:** BookShelf gives Orders and Payments near-zero R-P-O and under 15 minutes R-T-O. Search and Recommendations allow a 24-hour R-P-O and 1 to 4 hours R-T-O. Buying near-zero everywhere costs 3 to 10 times more.

**Show:** Left green `ORDERS & PAYMENTS (TIER 1)` (`RPO near 0 · RTO < 15 min`, check) vs right blue `SEARCH & RECS (TIER 2)` (`RPO 24 hr · RTO 1–4 hr`). Chip: `Near-zero everywhere multiplies infra cost by 3× to 10×`.

## Scene 4: DR tiers 1 and 2
*Source: The four disaster recovery strategies (rows 1–2)*

**Headline:** ==Backup & Restore== versus Pilot Light

**Say:** Backup and Restore keeps only cross-region backups with no running servers: hours to recover, lowest cost. Pilot Light continuously replicates the core database while app servers stay off, cutting recovery to tens of minutes.

**Show:** Left slate `BACKUP & RESTORE` (`Cross-region storage only · Hours RTO · Lowest cost`) vs right blue `PILOT LIGHT` (`Core DB replicated · Apps off/0 · Tens of min RTO · Low-moderate cost`).

## Scene 5: DR tiers 3 and 4
*Source: The four disaster recovery strategies (rows 3–4)*

**Headline:** ==Warm Standby== versus Active-Active

**Say:** Warm Standby runs a scaled-down live stack in another region for seconds of R-P-O and minutes of R-T-O. Multi-Site Active-Active serves live traffic in 2 or more regions simultaneously for near-zero loss and highest cost.

**Show:** Left amber `WARM STANDBY` (`Scaled-down live stack · Seconds RPO · Minutes RTO · Moderate-high cost`) vs right green `MULTI-SITE ACTIVE-ACTIVE` (`Full live capacity in 2+ regions · Near-zero RPO/RTO · Highest cost`, check).

## Scene 6: Myth vs fact
*Source: You might think / Actually*

**Headline:** Replication faithfully copies ==human mistakes too==

**Say:** You might think cross-region replication replaces backups. Actually, replication faithfully copies mistakes and malware too. An accidental delete without a filter wipes every replica in milliseconds. Only point-in-time backups protect against logical corruption.

**Show:** Struck-through myth `YOU MIGHT THINK: "Cross-region replication eliminates the need for backups"`. Flow: `DELETE FROM orders; (NO WHERE)` -> `ALL REPLICAS WIPED IN MS` (red x) vs `POINT-IN-TIME BACKUPS` (green check).

## Scene 7: Point-in-Time Recovery (PITR)
*Source: Point-in-Time Recovery and immutable backups (bullet 1)*

**Headline:** Rewind before bad deploys with ==PITR==

**Say:** BookShelf pairs a full nightly snapshot at two A-M U-T-C with write-ahead logs archived every 60 seconds to another region. If rows drop at 14:03:22, restore the snapshot and replay logs up to 14:03:20.

**Show:** `02:00 UTC BASE SNAPSHOT` -> `WAL ARCHIVED EVERY 60s` -> `REPLAY STOPS AT 14:03:20` (green check) just before `14:03:22 BAD DROP` (red x).

## Scene 8: PostgreSQL PITR config
*Source: Point-in-Time Recovery (bash config)*

**Headline:** Stop PostgreSQL replay ==two seconds early==

**Say:** PostgreSQL configures this recovery cleanly with a restore command pulling archived logs from cross-region S-3 storage. Setting the recovery target time 2 seconds before the bad drop promotes a clean standby right on cue.

**Show:** Compact config card (`postgresql.auto.conf`):
`restore_command = 'aws s3 cp s3://bookshelf-dr-wal/wal/%f %p'`
`recovery_target_time = '2026-11-28 14:03:20 UTC'`
`recovery_target_action = 'promote'`
`touch /var/lib/postgresql/16/main/recovery.signal`

## Scene 9: Immutable backups & restore drills
*Source: Point-in-Time Recovery (bullets 2–3)*

**Headline:** Lock backups and ==drill restores weekly==

**Say:** Store backups in immutable, write-once storage like A-W-S S-3 Object Lock in an isolated account so compromised admin credentials cannot delete them. Run automated weekly restore drills with row-count checks: untested backups are just hope.

**Show:** Left teal `IMMUTABLE WORM STORAGE` (`AWS S3 Object Lock Compliance Mode · Isolated backup account`, check) vs right green `WEEKLY RESTORE DRILLS` (`Stage restore + row-count checks · Proven plan`, check).

## Scene 10: Mistakes 1 & 2
*Source: Common mistakes (bullets 1–2)*

**Headline:** Isolate backups and ==check restore math==

**Say:** Never store backups in the same region or account as production, or one outage wipes both. Also check restore bandwidth math: downloading a 4-terabyte backup at 1 gigabyte per second takes over an hour, breaking a 15-minute R-T-O.

**Show:** Left red `SAME REGION / ACCOUNT BACKUPS` (`Outage or root compromise wipes both`, x badge) vs right red `IGNORING RESTORE MATH` (`4 TB @ 1 GB/s > 1 hr · Breaks 15-min RTO`, x badge).

## Scene 11: Mistakes 3 & 4
*Source: Common mistakes (bullets 3–4)*

**Headline:** Plan ==failover headroom== and non-DB state

**Say:** Active-Active failover is not free: if Region A carries 60 percent of traffic and dies, Region B absorbs 100 percent and crashes without headroom. Also replicate secrets, D-N-S policies, Kafka topics, and Terraform state outside one region.

**Show:** Left red `NO ACTIVE-ACTIVE HEADROOM` (`Region A 60% fails → B hits 100% & crashes`, x badge) vs right red `TRAPPED NON-DB STATE` (`TLS secrets, DNS, Kafka, Terraform state`, x badge).

## Scene 12: Close
*Source: Recap; closing line*

**Headline:** Next: ==chaos engineering and game days==

**Say:** You now know how R-T-O, R-P-O, four recovery tiers, point-in-time recovery, and immutable backups survive catastrophic outages. Next, lesson 15.5 uses chaos engineering and game days to test these defenses before real outages strike.

**Show:** Recap checklist ticks in:
- `RTO BOUNDS DOWNTIME · RPO BOUNDS DATA LOSS`
- `MATCH TIER: BACKUP, PILOT LIGHT, WARM, ACTIVE-ACTIVE`
- `PITR + IMMUTABLE WORM BACKUPS + WEEKLY DRILLS`

Then end card: `Next · 15.5 Chaos engineering and game days` and `learn-with-will.github.io/system-design`.
