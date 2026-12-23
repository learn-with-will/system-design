// Scenes for lesson 18.4, "Workshop: URL shortener". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  ArrowRight,
  Bot,
  Calculator,
  Check,
  Code2,
  Database,
  Gauge,
  Globe,
  HardDrive,
  Hash,
  KeyRound,
  Layers,
  Link2,
  Radio,
  Route,
  Server,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type Colour, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: 1,000 writes/sec, 100,000 redirects/sec, SLO targets.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={390} y={510} w={470} h={300} variant="outline" tone="blue" icon={Link2} label="1,000 Writes / sec" sub="7-char Base62 short codes" labelSize={22} at={cue(1, 0.1)} />
      <Card x={960} y={510} w={470} h={300} variant="outline" tone="teal" icon={Zap} label="100,000 Redirects / sec" sub="100:1 read-heavy workload" labelSize={22} at={cue(1, 0.8)} />
      <Card x={1530} y={510} w={470} h={300} variant="outline" tone="green" icon={ShieldCheck} label="Target SLOs" sub="< 20 ms p99 · 99.99% · 5-yr" labelSize={22} at={cue(3, 0.1)} badge={{ kind: 'check', at: cue(4, 0.6) }} />

      <Chip x={960} y={810} icon={Globe} text="Zero duplicate short codes · Async click analytics" tone="teal" at={cue(4, 0.2)} />
    </>
  );
};

// 2. Capacity math: volume & 5-year storage.
const CapacityStorage: FC = () => {
  const { cue } = useScene();
  const steps: { x: number; tone: Colour; icon: typeof Calculator; label: string; sub: string; at: number }[] = [
    { x: 280, tone: 'blue', icon: Gauge, label: '1,000 / sec', sub: 'New URLs', at: cue(0, 0.1) },
    { x: 735, tone: 'teal', icon: Calculator, label: '31.536B / yr', sub: '× 86,400 × 365', at: cue(0, 1.0) },
    { x: 1190, tone: 'green', icon: Layers, label: '157.7B / 5 yrs', sub: 'Total mappings', at: cue(1, 0.1) },
    { x: 1645, tone: 'amber', icon: HardDrive, label: '78.84 TB', sub: '500 bytes / row', at: cue(3, 0.1) },
  ];
  return (
    <>
      <Link from={[460, 515]} to={[555, 515]} at={cue(0, 0.7)} tone="slate" arrow />
      <Link from={[915, 515]} to={[1010, 515]} at={cue(1, 0.0)} tone="slate" arrow />
      <Link from={[1370, 515]} to={[1465, 515]} at={cue(3, 0.0)} tone="amber" arrow />

      {steps.map((s) => (
        <Card key={s.label} x={s.x} y={515} w={360} h={255} variant="outline" tone={s.tone} icon={s.icon} label={s.label} sub={s.sub} labelSize={22} at={s.at} />
      ))}
      <Chip x={960} y={810} icon={Database} text="Exceeds one node → hash-shard storage by short_code" tone="amber" at={cue(4, 0.2)} />
    </>
  );
};

// 3. Base62 key space & Redis hot cache sizing.
const Base62AndCache: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={390} y={515} w={470} h={300} variant="outline" tone="red" icon={Hash} label="6 Base62 Chars" sub="56.8B codes · < 2 years" labelSize={22} at={cue(0, 0.1)} badge={{ kind: 'x', at: cue(0, 1.3) }} />
      <Card x={960} y={515} w={470} h={300} variant="outline" tone="green" icon={Hash} label="7 Base62 Chars" sub="3.52T codes · 111 years" labelSize={22} at={cue(1, 0.1)} badge={{ kind: 'check', at: cue(1, 1.4) }} />
      <Card x={1530} y={515} w={470} h={300} variant="outline" tone="teal" icon={Database} label="Hot Cache Sizing" sub="200M links · 100 GB · 6 shards" labelSize={22} at={cue(2, 0.1)} badge={{ kind: 'check', at: cue(3, 0.8) }} />

      <Chip x={960} y={810} icon={Zap} text="Top 20% hot links fit easily in a 6-shard Redis Cluster" tone="teal" at={cue(3, 0.2)} />
    </>
  );
};

// 4. High-level architecture: CDN -> Gateway -> Redirect & Shorten fleets.
const HighLevelArch: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[410, 520]} to={[535, 520]} at={cue(0, 0.2)} tone="blue" arrow />
      <Link from={[805, 520]} to={[930, 520]} at={cue(0, 0.7)} tone="slate" arrow />
      <Link from={[1200, 480]} to={[1360, 405]} at={cue(2, 0.0)} tone="green" arrow label="GET" labelSide="above" packetEvery={48} packetDur={16} />
      <Link from={[1200, 560]} to={[1360, 635]} at={cue(4, 0.0)} tone="teal" arrow label="POST" labelSide="below" packetEvery={56} packetDur={16} />

      <Card x={275} y={520} w={270} h={210} variant="outline" tone="blue" icon={Globe} label="Browser" sub="Client" labelSize={20} at={cue(0, 0.0)} />
      <Card x={670} y={520} w={270} h={210} variant="outline" tone="teal" icon={Zap} label="CDN Edge" sub="Hot 302s" labelSize={20} at={cue(0, 0.3)} />
      <Card x={1065} y={520} w={270} h={210} variant="outline" tone="slate" icon={Route} label="Gateway" sub="Rate limits" labelSize={20} at={cue(0, 0.8)} />

      <Card x={1595} y={395} w={470} h={175} variant="outline" tone="green" icon={Server} label="Redirect Service" sub="Redis · Sharded DB · Kafka" labelSize={21} at={cue(2, 0.1)} />
      <Card x={1595} y={645} w={470} h={175} variant="outline" tone="amber" icon={Server} label="Shorten Service" sub="etcd 1M ranges · Sharded DB" labelSize={21} at={cue(4, 0.1)} />

      <Chip x={960} y={835} icon={Layers} text="Stateless read and write fleets scale independently" tone="teal" at={cue(1, 0.2)} />
    </>
  );
};

// 5. Why hashing & single DB sequences lose to range allocation.
const HashingVsSequence: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={535} y={520} w={650} h={320} variant="outline" tone="red" icon={Hash} label="SHA-256 / MD5 Prefix" sub="Collisions · DB check-and-retry loop" labelSize={22} at={cue(0, 0.1)} badge={{ kind: 'x', at: cue(2, 0.4) }} />
      <Card x={1385} y={520} w={650} h={320} variant="outline" tone="red" icon={Database} label="Single DB Sequence" sub="Network round trip · Write bottleneck" labelSize={22} at={cue(3, 0.1)} badge={{ kind: 'x', at: cue(4, 0.4) }} />

      <Chip x={960} y={815} icon={KeyRound} text="Allocate disjoint ID ranges so writes need zero coordination" tone="green" at={cue(4, 0.7)} />
    </>
  );
};

// 6. Collision-free etcd range allocator.
const EtcdRangeAllocator: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[640, 480]} to={[965, 395]} at={cue(1, 0.2)} tone="blue" arrow label="1M IDs" labelSide="above" packetAt={cue(1, 0.6)} packetDur={16} />
      <Link from={[640, 560]} to={[965, 645]} at={cue(1, 0.7)} tone="green" arrow label="1M IDs" labelSide="below" packetAt={cue(1, 1.0)} packetDur={16} />

      <Card x={400} y={520} w={480} h={260} variant="outline" tone="amber" icon={KeyRound} label="etcd Raft Cluster" sub="3 or 5 nodes · No SPoF" labelSize={22} at={cue(0, 0.1)} />
      <Card x={1310} y={395} w={680} h={175} variant="outline" tone="blue" icon={Server} label="Shorten Pod A" sub="10,000,000 – 10,999,999 (in RAM)" labelSize={21} at={cue(1, 0.4)} badge={{ kind: 'check', at: cue(2, 0.4) }} />
      <Card x={1310} y={645} w={680} h={175} variant="outline" tone="green" icon={Server} label="Shorten Pod B" sub="11,000,000 – 11,999,999 (in RAM)" labelSize={21} at={cue(1, 0.9)} badge={{ kind: 'check', at: cue(2, 0.9) }} />

      <Chip x={960} y={835} icon={Zap} text="Atomic RAM counter · Optional Feistel · Crash wastes harmless slice of 3.52T" tone="teal" at={cue(4, 0.2)} />
    </>
  );
};

// 7. Base62 encoder & short_urls schema (compact dual code card).
const EncoderAndSchema: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const leftO = ease(frame, cue(0, 0.0), 10);
  const rightO = ease(frame, cue(2, 0.0), 10);
  const cardBase = {
    position: 'absolute' as const,
    top: 300,
    height: 410,
    borderRadius: 24,
    padding: '28px 36px',
    boxSizing: 'border-box' as const,
    fontFamily: FONT.mono,
    fontVariantLigatures: 'none' as const,
    fontSize: 21,
    lineHeight: 1.65,
    color: '#e2e8f0',
  };
  return (
    <>
      <div
        style={{
          ...cardBase,
          left: 140,
          width: 790,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          boxShadow: `0 0 26px ${alpha(theme.tones.teal, 16)}`,
          opacity: leftO,
        }}
      >
        <div style={{ color: theme.tones.teal, fontWeight: 700, fontFamily: FONT.sans, fontSize: 19, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
          <Code2 size={19} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          src/base62.js
        </div>
        <div style={{ color: '#94a3b8' }}>ALPHABET = &apos;0-9a-zA-Z&apos;</div>
        <div style={{ color: theme.tones.blue }}>encodeBase62(num):</div>
        <div>&nbsp;&nbsp;while n &gt; 0:</div>
        <div style={{ color: theme.tones.green }}>&nbsp;&nbsp;&nbsp;&nbsp;out = ALPHABET[n % 62] + out</div>
        <div style={{ color: theme.tones.amber }}>&nbsp;&nbsp;&nbsp;&nbsp;n /= 62</div>
        <div>&nbsp;&nbsp;return out</div>
      </div>

      <div
        style={{
          ...cardBase,
          left: 990,
          width: 790,
          border: `2.5px solid ${theme.tones.blue}`,
          background: `color-mix(in srgb, ${theme.tones.blue} 7%, #050708)`,
          boxShadow: `0 0 26px ${alpha(theme.tones.blue, 16)}`,
          opacity: rightO,
        }}
      >
        <div style={{ color: theme.tones.blue, fontWeight: 700, fontFamily: FONT.sans, fontSize: 19, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
          <Database size={19} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          urls-schema.sql
        </div>
        <div style={{ color: '#94a3b8' }}>CREATE TABLE short_urls (</div>
        <div style={{ color: theme.tones.green }}>&nbsp;&nbsp;short_code&nbsp;&nbsp;VARCHAR(10) PK,</div>
        <div>&nbsp;&nbsp;long_url&nbsp;&nbsp;&nbsp;&nbsp;TEXT NOT NULL,</div>
        <div>&nbsp;&nbsp;expires_at&nbsp;&nbsp;TIMESTAMPTZ,</div>
        <div style={{ color: theme.tones.amber }}>&nbsp;&nbsp;is_disabled BOOLEAN DEFAULT FALSE</div>
        <div style={{ color: '#94a3b8' }}>); -- Shard key: hash(short_code)</div>
      </div>

      <Chip x={960} y={810} icon={ShieldCheck} text="Hash-sharded by short_code for even read & write distribution" tone="teal" at={cue(2, 0.6)} />
    </>
  );
};

// 8. HTTP 301 vs 302 semantics.
const Redirect301Vs302: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={535} y={520} w={650} h={320} variant="outline" tone="amber" icon={Globe} label="HTTP 301 Permanent" sub="Lowest load · Zero analytics · Can't revoke" labelSize={22} at={cue(0, 0.1)} badge={{ kind: 'x', at: cue(1, 0.8) }} />
      <Card x={1385} y={520} w={650} h={320} variant="outline" tone="green" icon={ShieldCheck} label="HTTP 302 Found" sub="Accurate clicks · Instant revocation" labelSize={22} at={cue(2, 0.1)} badge={{ kind: 'check', at: cue(3, 0.6) }} />

      <Chip x={960} y={815} icon={Check} text="302 Recommended — disable phishing links immediately" tone="green" at={cue(3, 0.2)} />
    </>
  );
};

// 9. Viral spikes absorbed at the CDN edge.
const ViralSpikesEdge: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[550, 515]} to={[790, 515]} at={cue(2, 0.0)} tone="amber" arrow label="500k/s spike" labelSide="above" packetEvery={32} packetDur={12} />
      <Link from={[1130, 515]} to={[1370, 515]} at={cue(3, 0.0)} tone="teal" arrow label="Edge logs" labelSide="above" packetEvery={48} packetDur={16} />

      <Card x={380} y={515} w={340} h={265} variant="outline" tone="amber" icon={Zap} label="Viral Link Spike" sub="500,000 clicks / sec" labelSize={21} at={cue(1, 0.1)} />
      <Card x={960} y={515} w={340} h={265} variant="outline" tone="green" icon={Globe} label="CDN Edge Cache" sub="302 · max-age=60" labelSize={21} at={cue(0, 0.1)} badge={{ kind: 'check', at: cue(3, 0.6) }} />
      <Card x={1540} y={515} w={340} h={265} variant="outline" tone="teal" icon={Activity} label="Edge Log Shipping" sub="Still counts clicks" labelSize={21} at={cue(0, 0.8)} />

      <Chip x={960} y={810} icon={ShieldCheck} text="Absorbs spikes at the edge while keeping < 20 ms p99" tone="green" at={cue(3, 0.2)} />
    </>
  );
};

// 10. Cache penetration protection (Bloom filter / negative caching).
const CachePenetration: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[550, 515]} to={[790, 515]} at={cue(1, 0.0)} tone="red" arrow label="Random codes" labelSide="above" packetEvery={36} packetDur={12} />
      <Link from={[1130, 515]} to={[1370, 515]} at={cue(2, 0.2)} tone="green" dashed arrow label="Blocked" labelSide="above" />

      <Card x={380} y={515} w={340} h={265} variant="outline" tone="red" icon={Bot} label="Bot Probes" sub="GET /zzzzzzz" labelSize={21} at={cue(0, 0.1)} badge={{ kind: 'warn', at: cue(1, 0.6) }} />
      <Card x={960} y={515} w={340} h={265} variant="outline" tone="teal" icon={ShieldCheck} label="Bloom / Neg Cache" sub="NOT_FOUND · 60s TTL" labelSize={20} at={cue(2, 0.1)} badge={{ kind: 'check', at: cue(3, 0.6) }} />
      <Card x={1540} y={515} w={340} h={265} variant="outline" tone="green" icon={Database} label="Sharded DB" sub="Protected from misses" labelSize={21} at={cue(3, 0.2)} />

      <Chip x={960} y={810} icon={Database} text="Never let nonexistent random codes hammer storage shards" tone="teal" at={cue(3, 0.4)} />
    </>
  );
};

// 11. Async click analytics via Kafka.
const AsyncClickAnalytics: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[660, 395]} to={[1030, 395]} at={cue(0, 0.2)} tone="red" arrow label="Sync DB write" labelSide="above" />
      <Card x={440} y={395} w={440} h={165} variant="outline" tone="slate" icon={Server} label="Redirect Service" sub="Hot path" labelSize={21} at={cue(0, 0.0)} />
      <Card x={1310} y={395} w={560} h={165} variant="outline" tone="red" icon={Database} label="UPDATE clicks = clicks + 1" sub="Blocks redirect hot path" labelSize={20} at={cue(0, 0.4)} badge={{ kind: 'x', at: cue(0, 1.4) }} />

      <Link from={[660, 650]} to={[1030, 650]} at={cue(1, 0.2)} tone="green" arrow label="Fire & forget" labelSide="above" packetEvery={42} packetDur={14} />
      <Card x={440} y={650} w={440} h={165} variant="outline" tone="green" icon={Server} label="Redirect Service" sub="< 20 ms p99" labelSize={21} at={cue(1, 0.0)} />
      <Card x={1310} y={650} w={560} h={165} variant="outline" tone="green" icon={Radio} label="Kafka: ClickRecorded" sub="Async analytics pipeline" labelSize={21} at={cue(1, 0.4)} badge={{ kind: 'check', at: cue(2, 0.5) }} />
    </>
  );
};

// 12. Close: recap + next lesson 18.5.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    '7 Base62 chars (3.52T · 111 yrs) & 78.8 TB hash sharding',
    'etcd 1M-range allocator: zero-coordination writes in RAM',
    'HTTP 302 + Redis + CDN + Kafka (< 20 ms p99 @ 100k RPS)',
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
              left: 205,
              top: 325 + i * 92,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 26,
              letterSpacing: '0.03em',
              textTransform: 'uppercase',
            }}
          >
            <span style={{ width: 50, height: 50, borderRadius: 50, background: theme.tones.green, color: '#04131a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Check size={32} strokeWidth={3.2} />
            </span>
            {r}
          </div>
        );
      })}
      <Card x={960} y={785} w={1220} h={140} variant="outline" icon={ArrowRight} label="Next · 18.5 Workshop: distributed rate limiter" labelSize={24} at={cue(3, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(3, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: Base62 7-char codes, etcd 1M ranges, 302 + CDN + Kafka. */
const ThumbArt: FC = () => {
  return (
    <>
      <Card x={1520} y={535} w={600} h={460} variant="outline" tone="teal" label="" at={-1} />
      <Card x={1380} y={440} w={250} h={150} variant="outline" tone="blue" icon={Hash} label="Base62" sub="3.52T codes" labelSize={20} at={-1} />
      <Card x={1660} y={440} w={250} h={150} variant="outline" tone="amber" icon={KeyRound} label="etcd" sub="1M ID ranges" labelSize={20} at={-1} />
      <Card x={1520} y={645} w={530} h={135} variant="outline" tone="green" icon={Zap} label="302 + CDN + Redis + Kafka" sub="100k RPS · < 20 ms p99" labelSize={20} at={-1} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 18.4', title: 'Workshop: ==URL shortener==', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 22.8 },
  { Scene: CapacityStorage, still: 19.4 },
  { Scene: Base62AndCache, still: 22.0 },
  { Scene: HighLevelArch, still: 16.4 },
  { Scene: HashingVsSequence, still: 17.0 },
  { Scene: EtcdRangeAllocator, still: 18.4 },
  { Scene: EncoderAndSchema, still: 15.8 },
  { Scene: Redirect301Vs302, still: 17.2 },
  { Scene: ViralSpikesEdge, still: 16.6 },
  { Scene: CachePenetration, still: 14.5 },
  { Scene: AsyncClickAnalytics, still: 12.4 },
  { Scene: Close, still: 19.8 },
];
