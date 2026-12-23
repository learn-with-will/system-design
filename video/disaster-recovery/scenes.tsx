// Scenes for lesson 15.4, "Disaster recovery: RTO and RPO". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  Archive,
  ArrowRight,
  Clock,
  Check,
  Cloud,
  Database,
  Flame,
  Globe,
  HardDrive,
  Lock,
  RefreshCw,
  Server,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  Trash2,
  TriangleAlert,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: Multi-AZ survives one DC outage — not region outage, bad migration, or ransomware.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={380}
        y={495}
        w={500}
        h={300}
        variant="outline"
        tone="red"
        icon={Cloud}
        label="Full Region Outage"
        sub="Entire cloud region goes dark"
        labelSize={22}
        at={cue(1, 0.2)}
        badge={{ kind: 'x', at: cue(1, 1.2) }}
      />
      <Card
        x={960}
        y={495}
        w={500}
        h={300}
        variant="outline"
        tone="red"
        icon={Trash2}
        label="Bad Migration"
        sub="DROP TABLE orders replicates everywhere"
        labelSize={22}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(2, 1.0) }}
      />
      <Card
        x={1540}
        y={495}
        w={500}
        h={300}
        variant="outline"
        tone="red"
        icon={Lock}
        label="Ransomware"
        sub="Encrypts production storage"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.8) }}
      />
      <Chip
        x={960}
        y={800}
        icon={ShieldCheck}
        text="Disaster Recovery (DR) = concrete plan to survive catastrophic events"
        tone="teal"
        at={cue(0, 0.2)}
      />
    </>
  );
};

// 2. RTO & RPO timeline: 13:55 -> RPO 5 min -> 14:00 outage -> RTO 15 min -> 14:15 restored.
const RtoRpoTimeline: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[410, 505]} to={[490, 505]} at={cue(2, 0.2)} tone="amber" arrow />
      <Link from={[780, 505]} to={[840, 505]} at={cue(3, 0.0)} tone="red" arrow />
      <Link from={[1080, 505]} to={[1140, 505]} at={cue(3, 0.3)} tone="blue" arrow />
      <Link from={[1430, 505]} to={[1510, 505]} at={cue(3, 0.7)} tone="teal" arrow />

      <Card x={265} y={505} w={290} h={235} variant="outline" tone="green" icon={Archive} label="13:55" sub="Last Backup / WAL" labelSize={22} at={cue(2, 0.0)} />
      <Card x={635} y={505} w={290} h={235} variant="outline" tone="amber" icon={Clock} label="RPO Window" sub="5 min max loss" labelSize={20} at={cue(2, 0.3)} />
      <Card x={960} y={505} w={240} h={235} tone="red" icon={Flame} label="14:00" sub="Outage!" labelSize={21} at={cue(1, 0.1)} badge={{ kind: 'x', at: cue(1, 0.6) }} />
      <Card x={1285} y={505} w={290} h={235} variant="outline" tone="blue" icon={RefreshCw} label="RTO Window" sub="15 min max down" labelSize={20} at={cue(0, 0.2)} />
      <Card x={1655} y={505} w={290} h={235} variant="outline" tone="teal" icon={ShieldCheck} label="14:15" sub="Restored" labelSize={22} at={cue(3, 0.9)} badge={{ kind: 'check', at: cue(3, 1.3) }} />

      <Chip x={960} y={805} icon={Clock} text="RPO looks backward (data loss) · RTO looks forward (downtime)" tone="blue" at={cue(3, 0.1)} />
    </>
  );
};

// 3. Tiered targets by business impact.
const TieredTargets: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={495}
        w={640}
        h={310}
        variant="outline"
        tone="green"
        icon={Database}
        label="Orders & Payments (Tier 1)"
        sub="RPO near 0 · RTO < 15 minutes"
        labelSize={22}
        at={cue(0, 0.1)}
        badge={{ kind: 'check', at: cue(0, 1.2) }}
      />
      <Card
        x={1385}
        y={495}
        w={640}
        h={310}
        variant="outline"
        tone="blue"
        icon={Server}
        label="Search & Recs (Tier 2)"
        sub="RPO 24 hours · RTO 1–4 hours"
        labelSize={22}
        at={cue(1, 0.1)}
      />
      <Chip
        x={960}
        y={800}
        icon={TriangleAlert}
        text="Near-zero RTO/RPO everywhere multiplies infra cost by 3× to 10×"
        tone="amber"
        at={cue(2, 0.1)}
      />
    </>
  );
};

// 4. DR strategies 1 & 2: Backup & Restore vs Pilot Light.
const DrTiers12: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={510}
        w={650}
        h={325}
        variant="outline"
        tone="slate"
        icon={Archive}
        label="Backup & Restore"
        sub="Cross-region object storage only · Hours RTO · Lowest cost"
        labelSize={23}
        at={cue(0, 0.1)}
      />
      <Card
        x={1385}
        y={510}
        w={650}
        h={325}
        variant="outline"
        tone="blue"
        icon={Database}
        label="Pilot Light"
        sub="Core DB replicated · Apps off · Tens of min RTO · Low-mod cost"
        labelSize={23}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.3) }}
      />
    </>
  );
};

// 5. DR strategies 3 & 4: Warm Standby vs Multi-Site Active-Active.
const DrTiers34: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={510}
        w={650}
        h={325}
        variant="outline"
        tone="amber"
        icon={Server}
        label="Warm Standby"
        sub="Scaled-down live stack · Secs RPO · Min RTO · Mod-high cost"
        labelSize={23}
        at={cue(0, 0.1)}
      />
      <Card
        x={1385}
        y={510}
        w={650}
        h={325}
        variant="outline"
        tone="green"
        icon={Globe}
        label="Multi-Site Active-Active"
        sub="Live in 2+ regions · Near-zero RPO/RTO · Highest cost"
        labelSize={23}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.4) }}
      />
    </>
  );
};

// 6. Myth vs fact: replication copies human mistakes too.
const MythReplication: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={355}
        w={1180}
        h={100}
        variant="outline"
        tone="slate"
        label="“Cross-region replication eliminates the need for backups”"
        labelSize={22}
        at={cue(0, 0.2)}
        strikeAt={cue(1, 0.0)}
      />
      <Link from={[640, 640]} to={[760, 640]} at={cue(2, 0.2)} tone="red" arrow packetAt={cue(2, 0.3)} packetDur={12} />
      <Card
        x={405}
        y={640}
        w={470}
        h={245}
        variant="outline"
        tone="red"
        icon={Trash2}
        label="DELETE FROM orders;"
        sub="No WHERE clause · Human error"
        labelSize={21}
        at={cue(2, 0.0)}
      />
      <Card
        x={995}
        y={640}
        w={470}
        h={245}
        tone="red"
        icon={ShieldAlert}
        label="Every Replica Wiped"
        sub="Copied in milliseconds"
        labelSize={21}
        at={cue(2, 0.5)}
        badge={{ kind: 'x', at: cue(2, 1.0) }}
      />
      <Card
        x={1560}
        y={640}
        w={440}
        h={245}
        variant="outline"
        tone="green"
        icon={Archive}
        label="PITR Backups"
        sub="Stops logical corruption"
        labelSize={21}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.7) }}
      />
    </>
  );
};

// 7. Point-in-Time Recovery (PITR) flow.
const PitrFlow: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[485, 505]} to={[565, 505]} at={cue(1, 0.0)} tone="blue" arrow />
      <Link from={[945, 505]} to={[1025, 505]} at={cue(2, 0.2)} tone="green" arrow />
      <Link from={[1385, 505]} to={[1465, 505]} at={cue(2, 1.2)} tone="red" dashed />

      <Card x={295} y={505} w={380} h={245} variant="outline" tone="blue" icon={Archive} label="02:00 UTC Snapshot" sub="Nightly full physical backup" labelSize={20} at={cue(0, 0.1)} />
      <Card x={755} y={505} w={380} h={245} variant="outline" tone="teal" icon={RefreshCw} label="WAL Every 60s" sub="Shipped to another region" labelSize={20} at={cue(1, 0.0)} />
      <Card x={1205} y={505} w={360} h={245} variant="outline" tone="green" icon={ShieldCheck} label="Replay to 14:03:20" sub="Clean recovery point" labelSize={20} at={cue(2, 0.6)} badge={{ kind: 'check', at: cue(2, 1.5) }} />
      <Card x={1645} y={505} w={360} h={245} tone="red" icon={Trash2} label="14:03:22 Bad Drop" sub="Stopped 2s earlier!" labelSize={20} at={cue(2, 0.0)} badge={{ kind: 'x', at: cue(2, 0.8) }} />
    </>
  );
};

// 8. PostgreSQL PITR config card.
const PostgresPitrConfig: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const codeO = ease(frame, cue(0, 0.1), 10);
  const hlTarget = frame >= cue(2, 0.0);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 165,
          top: 300,
          width: 1590,
          height: 430,
          borderRadius: 24,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '32px 44px',
          boxSizing: 'border-box',
          fontFamily: FONT.mono,
          fontSize: 25,
          lineHeight: 1.82,
          color: '#e2e8f0',
          opacity: codeO,
          boxShadow: `0 0 28px ${alpha(theme.tones.teal, 18)}`,
        }}
      >
        <div
          style={{
            color: theme.tones.teal,
            fontWeight: 700,
            fontFamily: FONT.sans,
            fontSize: 20,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 18,
          }}
        >
          <Terminal size={20} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          postgresql.auto.conf (PITR Recovery)
        </div>
        <div>restore_command = 'aws s3 cp s3://bookshelf-dr-wal/wal/%f %p'</div>
        <div
          style={{
            background: hlTarget ? alpha(theme.tones.amber, 18) : 'transparent',
            borderRadius: 8,
            padding: '2px 10px',
            margin: '4px -10px',
            color: theme.tones.amber,
          }}
        >
          recovery_target_time = '2026-11-28 14:03:20 UTC'
        </div>
        <div style={{ color: theme.tones.green }}>recovery_target_action = 'promote'</div>
        <div style={{ color: theme.tones.blue }}>touch /var/lib/postgresql/16/main/recovery.signal</div>
      </div>
      <Chip x={960} y={830} icon={ShieldCheck} text="Replays WAL strictly up to 2 seconds before the bad DROP" tone="green" at={cue(2, 0.2)} />
    </>
  );
};

// 9. Immutable WORM backups & weekly restore drills.
const ImmutableAndDrills: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={505}
        w={650}
        h={315}
        variant="outline"
        tone="teal"
        icon={Lock}
        label="Immutable WORM Storage"
        sub="AWS S3 Object Lock Compliance Mode · Isolated account"
        labelSize={22}
        at={cue(0, 0.2)}
        badge={{ kind: 'check', at: cue(2, 0.4) }}
      />
      <Card
        x={1385}
        y={505}
        w={650}
        h={315}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Weekly Restore Drills"
        sub="Restore to staging + automated row-count checks"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(4, 0.2) }}
      />
      <Chip x={960} y={810} icon={Activity} text="An untested backup is merely a hope, not a recovery plan" tone="amber" at={cue(4, 0.0)} />
    </>
  );
};

// 10. Mistakes 1 & 2: co-located backups & restore bandwidth math.
const MistakesBackupsAndMath: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={515}
        w={650}
        h={315}
        variant="outline"
        tone="red"
        icon={Cloud}
        label="Same Region / Account"
        sub="Regional outage or compromised root wipes both"
        labelSize={23}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(1, 0.2) }}
      />
      <Card
        x={1385}
        y={515}
        w={650}
        h={315}
        variant="outline"
        tone="red"
        icon={HardDrive}
        label="Ignoring Restore Math"
        sub="4 TB @ 1 GB/s > 1 hr · Breaks 15-min RTO target"
        labelSize={23}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(4, 0.2) }}
      />
    </>
  );
};

// 11. Mistakes 3 & 4: Active-Active headroom & non-DB state.
const MistakesHeadroomAndState: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={515}
        w={650}
        h={315}
        variant="outline"
        tone="red"
        icon={Flame}
        label="No Active-Active Headroom"
        sub="Region A (60%) fails → B absorbs 100% & crashes"
        labelSize={22}
        at={cue(0, 0.2)}
        badge={{ kind: 'x', at: cue(2, 0.4) }}
      />
      <Card
        x={1385}
        y={515}
        w={650}
        h={315}
        variant="outline"
        tone="red"
        icon={Globe}
        label="Trapped Non-DB State"
        sub="TLS secrets, DNS failover, Kafka & Terraform state"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(4, 0.4) }}
      />
    </>
  );
};

// 12. Close: Recap + Next 15.5 Chaos engineering and game days.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'RTO bounds downtime · RPO bounds data loss',
    'Match tier: Backup, Pilot Light, Warm, Active-Active',
    'PITR + immutable WORM backups + weekly drills',
  ];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.1) + i * 12, 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 255,
              top: 325 + i * 92,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 28,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}
          >
            <span style={{ width: 50, height: 50, borderRadius: 50, background: theme.tones.green, color: '#04131a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Check size={32} strokeWidth={3.2} />
            </span>
            {r}
          </div>
        );
      })}
      <Card x={960} y={785} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 15.5 Chaos engineering and game days" labelSize={26} at={cue(2, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: RPO gap -> Outage -> RTO gap -> Restored. */
const ThumbArt: FC = () => {
  return (
    <>
      <Link from={[1415, 385]} to={[1575, 385]} at={-1} tone="amber" arrow />
      <Link from={[1695, 465]} to={[1695, 580]} at={-1} tone="teal" arrow />
      <Card x={1295} y={385} w={240} h={155} variant="outline" tone="amber" icon={Archive} label="RPO" sub="Max data loss" labelSize={20} at={-1} />
      <Card x={1695} y={385} w={240} h={155} tone="red" icon={Flame} label="Outage" sub="Disaster hits" labelSize={20} at={-1} badge={{ kind: 'x', at: -1 }} />
      <Card x={1695} y={660} w={285} h={155} variant="outline" tone="teal" icon={ShieldCheck} label="RTO Restored" sub="Back online" labelSize={20} at={-1} badge={{ kind: 'check', at: -1 }} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 15.4', title: 'Disaster ==recovery==', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 15.2 },
  { Scene: RtoRpoTimeline, still: 17.5 },
  { Scene: TieredTargets, still: 15.8 },
  { Scene: DrTiers12, still: 14.4 },
  { Scene: DrTiers34, still: 15.5 },
  { Scene: MythReplication, still: 18.0 },
  { Scene: PitrFlow, still: 17.1 },
  { Scene: PostgresPitrConfig, still: 15.1 },
  { Scene: ImmutableAndDrills, still: 16.6 },
  { Scene: MistakesBackupsAndMath, still: 15.3 },
  { Scene: MistakesHeadroomAndState, still: 17.0 },
  { Scene: Close, still: 17.1 },
];
