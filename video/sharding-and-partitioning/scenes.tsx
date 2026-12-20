// Scenes for lesson 9.1, "Range and hash partitioning". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Clock,
  Copy,
  Crown,
  Database,
  Flame,
  GitBranch,
  HardDrive,
  Hash,
  KeyRound,
  Layers,
  ListOrdered,
  Network,
  Search,
  Server,
  Shuffle,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { Check } from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Counter, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: 10 read replicas, still 1 primary write server and 100% disk per node.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[520, 500]} to={[760, 500]} at={cue(1, 0.6)} tone="amber" arrow label="All writes" packetEvery={16} packetDur={24} />
      <Link from={[1160, 500]} to={[1360, 500]} at={cue(1, 0.2)} tone="slate" dashed arrow label="Reads" />
      <Card x={350} y={500} w={340} h={160} tone="cyan" icon={Server} label="BookShelf app" sub="Orders & event logs" labelSize={23} at={cue(0, 0.4)} />
      <Card
        x={960}
        y={500}
        w={400}
        h={180}
        tone="green"
        icon={Crown}
        label="1 Primary"
        sub="100% of data on disk"
        labelSize={25}
        at={cue(1, 0.2)}
        alertAt={cue(2, 0.5)}
        badge={{ kind: 'warn', at: cue(2, 1.2) }}
      />
      <Card x={1560} y={500} w={400} h={160} variant="outline" tone="slate" icon={Copy} label="10 Read replicas" sub="Still 100% data each" labelSize={23} at={cue(1, 0.0)} />
      <Chip x={960} y={820} text="Write & storage ceiling" tone="red" at={cue(2, 1.8)} />
    </>
  );
};

// 2. Sharding defined: splits a large table into exclusive shards on independent servers.
const ShardingDef: FC = () => {
  const { cue } = useScene();
  const shards = [
    { y: 360, label: 'Shard 1', at: cue(2, 0.6) },
    { y: 580, label: 'Shard 2', at: cue(2, 1.0) },
    { y: 800, label: 'Shard 3', at: cue(2, 1.4) },
  ];
  return (
    <>
      <Chip x={420} y={320} text="Replication · scales reads" tone="slate" at={cue(0, 0.1)} />
      {shards.map((s) => (
        <Link key={s.label} from={[620, 580]} to={[1210, s.y]} at={s.at - 4} tone="green" arrow packetAt={s.at + 4} packetDur={16} />
      ))}
      <Card x={420} y={580} w={400} h={180} variant="outline" tone="teal" icon={Database} label="Large table" sub="Horizontal partitioning" labelSize={26} at={cue(1, 0.2)} />
      {shards.map((s) => (
        <Card key={s.label} x={1440} y={s.y} w={460} h={135} tone="green" icon={HardDrive} label={s.label} sub="Exclusive subset · own server" labelSize={24} at={s.at} />
      ))}
      <Chip x={420} y={830} text="Scales writes + storage" tone="green" at={cue(3, 1.4)} />
    </>
  );
};

// 3. Shard key & replica sets (matches the lesson flow diagram).
const ShardKey: FC = () => {
  const { cue } = useScene();
  const shards = [
    { y: 330, label: 'Shard 1 · Replica Set A', at: cue(2, 0.2) },
    { y: 550, label: 'Shard 2 · Replica Set B', at: cue(2, 0.5) },
    { y: 770, label: 'Shard 3 · Replica Set C', at: cue(2, 0.8) },
  ];
  return (
    <>
      <Link from={[500, 550]} to={[680, 550]} at={cue(0, 0.8)} tone="teal" arrow packetEvery={22} packetDur={16} />
      {shards.map((s) => (
        <Link key={s.label} from={[1080, 550]} to={[1240, s.y]} at={s.at - 4} tone="green" arrow />
      ))}
      <Card x={330} y={550} w={340} h={160} tone="cyan" icon={Server} label="BookShelf app" sub="Queries by user_id" labelSize={23} at={cue(0, 0.2)} />
      <Card x={880} y={550} w={400} h={170} tone="blue" icon={KeyRound} label="Query router" sub="Evaluates shard key" labelSize={24} at={cue(1, 0.0)} />
      {shards.map((s) => (
        <Card key={s.label} x={1490} y={s.y} w={500} h={135} variant="outline" tone="green" icon={Database} label={s.label} sub="1 leader + 2 followers" labelSize={22} at={s.at} />
      ))}
      <Chip x={880} y={880} text="Survives single-node failure" tone="teal" at={cue(3, 0.4)} />
    </>
  );
};

// 4. Range-based partitioning: contiguous key intervals & fast monthly range scans.
const RangePartition: FC = () => {
  const { cue } = useScene();
  const vols = [
    { x: 440, label: 'Volumes A–G', at: cue(1, 0.0) },
    { x: 960, label: 'Volumes H–P', at: cue(1, 0.3) },
    { x: 1480, label: 'Volumes Q–Z', at: cue(1, 0.6) },
  ];
  return (
    <>
      {vols.map((v) => (
        <Card key={v.label} x={v.x} y={350} w={420} h={120} variant="outline" tone="slate" icon={ListOrdered} label={v.label} sub="Contiguous key interval" labelSize={22} at={v.at} />
      ))}
      <Link from={[1280, 770]} to={[1280, 680]} at={cue(2, 1.4)} tone="green" arrow />
      <Card x={640} y={590} w={460} h={160} variant="outline" tone="slate" icon={Database} label="order_events_2026_10" sub="Oct 1 – Nov 1" labelSize={22} at={cue(1, 1.2)} />
      <Card
        x={1280}
        y={590}
        w={480}
        h={160}
        tone="green"
        icon={Database}
        label="order_events_2026_11"
        sub="Nov 1 – Dec 1 · Sorted"
        labelSize={22}
        at={cue(1, 1.5)}
        badge={{ kind: 'check', at: cue(3, 0.8) }}
      />
      <Card x={1280} y={850} w={480} h={130} variant="outline" tone="cyan" icon={Search} label="Orders Nov 1 – Nov 7" sub="Hits only 1 partition" labelSize={22} at={cue(2, 0.4)} />
      <Chip x={640} y={850} text="Fast sorted range scans" tone="green" at={cue(3, 1.4)} />
    </>
  );
};

// 5. Write hot spots on sequential keys + compound key fix.
const WriteHotSpot: FC = () => {
  const { cue } = useScene();
  const fixedShards = [
    { y: 630, label: 'Shard 1' },
    { y: 770, label: 'Shard 2' },
    { y: 910, label: 'Shard 3' },
  ];
  return (
    <>
      <Link from={[640, 380]} to={[810, 380]} at={cue(1, 0.2)} tone="red" arrow packetEvery={10} packetDur={14} />
      <Card x={420} y={380} w={440} h={145} tone="amber" icon={Flame} label="Today's writes · 100%" sub="Timestamps / serial IDs" labelSize={22} at={cue(0, 0.4)} />
      <Card
        x={1040}
        y={380}
        w={440}
        h={145}
        tone="red"
        icon={Database}
        label="Newest shard"
        sub="100% of live write load"
        labelSize={23}
        at={cue(1, 0.3)}
        alertAt={cue(1, 0.8)}
        badge={{ kind: 'x', at: cue(1, 1.4) }}
      />
      <Card x={1520} y={310} w={340} h={105} variant="outline" tone="slate" label="Older shard 1" sub="Idle" labelSize={20} at={cue(1, 1.0)} downAt={cue(1, 1.6)} />
      <Card x={1520} y={445} w={340} h={105} variant="outline" tone="slate" label="Older shard 2" sub="Idle" labelSize={20} at={cue(1, 1.1)} downAt={cue(1, 1.6)} />

      {fixedShards.map((s) => (
        <Link key={s.label} from={[760, 770]} to={[1280, s.y]} at={cue(3, 0.2)} tone="green" arrow />
      ))}
      <Card x={480} y={770} w={560} h={160} variant="outline" tone="teal" icon={KeyRound} label="Compound key" sub="(HASH(user_id), created_at)" labelSize={24} at={cue(2, 0.3)} />
      {fixedShards.map((s) => (
        <Card key={s.label} x={1480} y={s.y} w={380} h={105} tone="green" icon={Database} label={s.label} sub="Sorted per user" labelSize={21} at={cue(3, 0.4)} />
      ))}
    </>
  );
};

// 6. Hash partitioning: MurmurHash3 / SHA-256 scrambles sequential IDs uniformly.
const HashPartition: FC = () => {
  const { cue } = useScene();
  const keys = [
    { y: 340, k: 'ID 1001', toY: 540, at: cue(2, 0.0) },
    { y: 540, k: 'ID 1002', toY: 740, at: cue(2, 0.4) },
    { y: 740, k: 'ID 1003', toY: 340, at: cue(2, 0.8) },
  ];
  const shards = [
    { y: 340, label: 'Shard 1' },
    { y: 540, label: 'Shard 2' },
    { y: 740, label: 'Shard 3' },
  ];
  return (
    <>
      {keys.map((k) => (
        <Link key={k.k} from={[520, k.y]} to={[730, 540]} at={k.at + 4} tone="cyan" arrow />
      ))}
      {keys.map((k) => (
        <Link key={`${k.k}-out`} from={[1110, 540]} to={[1310, k.toY]} at={k.at + 12} tone="green" arrow packetAt={k.at + 18} packetDur={16} />
      ))}
      {keys.map((k) => (
        <Card key={k.k} x={380} y={k.y} w={280} h={120} variant="outline" tone="cyan" icon={ListOrdered} label={k.k} labelSize={24} at={k.at} />
      ))}
      <Card x={920} y={540} w={380} h={190} tone="violet" icon={Shuffle} label="Hash function" sub="MurmurHash3 · SHA-256" labelSize={25} at={cue(0, 0.5)} />
      {shards.map((s) => (
        <Card key={s.label} x={1500} y={s.y} w={380} h={125} tone="green" icon={Database} label={s.label} sub="Even write load" labelSize={23} at={cue(2, 0.6)} />
      ))}
      <Chip x={960} y={920} text="Uniform write spread" tone="green" at={cue(3, 0.2)} />
    </>
  );
};

// 7. Scatter-gather range queries under hash partitioning.
const ScatterGather: FC = () => {
  const { cue } = useScene();
  const shards = [
    { y: 340, label: 'Shard 1', sub: 'Partial scan', tone: 'amber' as const, at: cue(2, 0.4) },
    { y: 540, label: 'Shard 2', sub: 'Partial scan', tone: 'amber' as const, at: cue(2, 0.7) },
    { y: 740, label: 'Shard 3 · Slowest', sub: 'Tail latency', tone: 'red' as const, at: cue(2, 1.0) },
  ];
  return (
    <>
      {shards.map((s) => (
        <Link key={s.label} from={[660, 540]} to={[1250, s.y]} at={s.at - 4} tone={s.tone} arrow packetEvery={22} packetDur={18} />
      ))}
      <Card x={420} y={540} w={480} h={180} tone="amber" icon={Network} label="Query router" sub="user_id BETWEEN 1000 AND 1050" labelSize={23} at={cue(1, 0.2)} />
      {shards.map((s, i) => (
        <Card
          key={s.label}
          x={1470}
          y={s.y}
          w={440}
          h={130}
          variant="outline"
          tone={s.tone}
          icon={Database}
          label={s.label}
          sub={s.sub}
          labelSize={23}
          at={s.at}
          alertAt={i === 2 ? cue(3, 0.4) : undefined}
          badge={i === 2 ? { kind: 'warn', at: cue(3, 0.6) } : undefined}
        />
      ))}
      <Chip x={960} y={920} text="Scatter-gather · waits for slowest shard" tone="red" at={cue(3, 0.2)} />
    </>
  );
};

// 8. Range vs hash comparison table.
const CompareTable: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={550} y={310} w={680} h={105} tone="amber" icon={ListOrdered} label="Range partitioning" labelSize={26} at={cue(0, 0.1)} />
      <Card x={1370} y={310} w={680} h={105} tone="green" icon={Hash} label="Hash partitioning" labelSize={26} at={cue(2, 0.1)} />

      <Card x={550} y={460} w={680} h={115} variant="outline" tone="green" label="Fast range scans" sub="Hits 1 or 2 shards" labelSize={23} at={cue(0, 0.5)} />
      <Card x={1370} y={460} w={680} h={115} variant="outline" tone="amber" label="Scatter-gather scans" sub="Broadcasts across all shards" labelSize={23} at={cue(2, 0.4)} />

      <Card x={550} y={605} w={680} h={115} variant="outline" tone="red" label="Sequential key hot spot" sub="Latest shard takes all writes" labelSize={23} at={cue(1, 0.2)} badge={{ kind: 'warn', at: cue(1, 0.6) }} />
      <Card x={1370} y={605} w={680} h={115} variant="outline" tone="green" label="Uniform write spread" sub="Even load across all shards" labelSize={23} at={cue(2, 0.8)} badge={{ kind: 'check', at: cue(2, 1.2) }} />

      <Card x={550} y={750} w={680} h={115} variant="outline" tone="slate" label="Best: time-series & prefix scans" labelSize={22} at={cue(0, 0.9)} />
      <Card x={1370} y={750} w={680} h={115} variant="outline" tone="slate" label="Best: user profiles & orders" labelSize={22} at={cue(2, 1.2)} />

      <Chip x={960} y={920} text="Cross-shard joins & transactions: expensive in both" tone="red" at={cue(3, 0.2)} />
    </>
  );
};

// 9. Blending both with Cassandra compound primary keys.
const CassandraBlend: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[760, 425]} to={[560, 565]} at={cue(1, 0.2)} tone="blue" arrow />
      <Link from={[1160, 425]} to={[1360, 565]} at={cue(2, 0.2)} tone="green" arrow />
      <Card x={960} y={350} w={820} h={145} tone="teal" icon={KeyRound} label="PRIMARY KEY (user_id, created_at)" sub="Apache Cassandra compound key" labelSize={25} at={cue(0, 0.3)} />
      <Card x={540} y={670} w={560} h={185} variant="outline" tone="blue" icon={Hash} label="1. Hash(user_id)" sub="Picks the shard · uniform writes" labelSize={25} at={cue(1, 0.3)} />
      <Card x={1380} y={670} w={560} h={185} variant="outline" tone="green" icon={ListOrdered} label="2. Sort created_at" sub="Sorted locally · fast date scans" labelSize={25} at={cue(2, 0.3)} />
      <Chip x={960} y={900} text="Uniform writes + fast per-user scans" tone="green" at={cue(3, 0.5)} />
    </>
  );
};

// 10. Naive modulo trap: 4 -> 5 shards remaps ~80% of keys.
const NaiveModulo: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={275} text="Cross-shard transactions · Chapter 14" tone="slate" at={cue(0, 0.4)} />
      <Link from={[570, 520]} to={[780, 520]} at={cue(2, 1.2)} tone="amber" arrow label="Add 1 shard" />
      <Card x={390} y={520} w={340} h={165} variant="outline" tone="blue" icon={Database} label="4 Shards" sub="hash(key) mod 4" labelSize={25} at={cue(2, 0.4)} />
      <Card x={960} y={520} w={340} h={165} variant="outline" tone="amber" icon={Database} label="5 Shards" sub="hash(key) mod 5" labelSize={25} at={cue(3, 0.0)} />
      <Counter x={1500} y={520} from={0} to={80} suffix="%" label="Keys remapped" tone="red" w={460} size={112} at={cue(3, 0.5)} dur={30} appearAt={cue(3, 0.3)} />
      <Chip x={960} y={830} text="Massive live data migration" tone="red" at={cue(4, 0.1)} />
    </>
  );
};

// 11. Myth vs fact: don't shard PostgreSQL early.
const WhenToShard: FC = () => {
  const { cue } = useScene();
  const simpler = [
    { x: 300, label: 'Vertical scaling', icon: TrendingUp, at: cue(1, 0.4) },
    { x: 740, label: 'Read replicas', icon: Copy, at: cue(1, 1.1) },
    { x: 1180, label: 'Indexing', icon: Search, at: cue(1, 1.8) },
    { x: 1620, label: 'Redis caching', icon: Zap, at: cue(2, 0.2) },
  ];
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card x={960} y={350} w={760} h={105} variant="outline" tone="slate" label="“Shard PostgreSQL early”" labelSize={26} at={cue(0, 0.3)} strikeAt={cue(1, 0.1)} />
      {simpler.map((s) => (
        <Card key={s.label} x={s.x} y={590} w={380} h={180} tone="green" icon={s.icon} label={s.label} sub="Simpler scaling" labelSize={23} at={s.at} />
      ))}
      <Chip x={960} y={840} text="Exhaust simpler scaling first" tone="green" at={cue(3, 0.3)} />
    </>
  );
};

// 12. Three common mistakes.
const Mistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 390, bad: 'Only created_at / SERIAL ID', fix: 'Hot spot on newest shard', icon: Clock, at: cue(1, 0.2), xAt: cue(1, 1.0), fixAt: cue(1, 2.0) },
    { y: 590, bad: 'Query without shard key', fix: 'Scatter-gather fan-out & tail latency', icon: Network, at: cue(2, 0.2), xAt: cue(2, 1.0), fixAt: cue(2, 2.0) },
    { y: 790, bad: 'hash(key) mod N', fix: 'Remaps ~80% of keys on resize', icon: Hash, at: cue(3, 0.2), xAt: cue(3, 1.0), fixAt: cue(3, 1.8) },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[790, r.y]} to={[960, r.y]} at={r.fixAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.bad} x={510} y={r.y} w={560} h={135} variant="outline" tone="red" icon={r.icon} label={r.bad} labelSize={22} at={r.at} badge={{ kind: 'x', at: r.xAt }} />
      ))}
      {rows.map((r) => (
        <Card key={r.fix} x={1340} y={r.y} w={740} h={135} variant="outline" tone="amber" label={r.fix} labelSize={23} at={r.fixAt} />
      ))}
    </>
  );
};

// 13. Close: recap and next lesson 9.2.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['Sharding scales writes + storage', 'Range: fast scans · Hash: even writes', 'Naive modulo remaps ~80% on resize'];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.25 + i * 0.5), 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 460,
              top: 330 + i * 92,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 34,
              letterSpacing: '0.06em',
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
      <Card x={960} y={790} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 9.2 Consistent hashing" labelSize={26} at={cue(1, 0.6)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(1, 1.2)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: query router splitting across three shards. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1480, 320]} to={[1290, 620]} at={-1} tone="teal" arrow />
    <Link from={[1480, 320]} to={[1480, 620]} at={-1} tone="green" arrow />
    <Link from={[1480, 320]} to={[1670, 620]} at={-1} tone="blue" arrow />
    <Card x={1480} y={245} w={420} h={140} tone="teal" icon={GitBranch} label="Query router" sub="Shard key" labelSize={24} at={-1} />
    <Card x={1260} y={700} w={175} h={160} variant="outline" tone="teal" icon={Database} label="S1" labelSize={24} at={-1} />
    <Card x={1480} y={700} w={175} h={160} variant="outline" tone="green" icon={Database} label="S2" labelSize={24} at={-1} />
    <Card x={1700} y={700} w={175} h={160} variant="outline" tone="blue" icon={Database} label="S3" labelSize={24} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 9.1', title: 'Range and ==hash== partitioning', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 12.2 },
  { Scene: ShardingDef, still: 13.0 },
  { Scene: ShardKey, still: 13.5 },
  { Scene: RangePartition, still: 14.0 },
  { Scene: WriteHotSpot, still: 15.8 },
  { Scene: HashPartition, still: 16.5 },
  { Scene: ScatterGather, still: 14.5 },
  { Scene: CompareTable, still: 15.0 },
  { Scene: CassandraBlend, still: 13.0 },
  { Scene: NaiveModulo, still: 16.0 },
  { Scene: WhenToShard, still: 14.5 },
  { Scene: Mistakes, still: 15.5 },
  { Scene: Close, still: 8.8 },
];
