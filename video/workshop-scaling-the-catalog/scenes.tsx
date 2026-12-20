// Scenes for lesson 6.4, "Workshop: scaling the bookstore catalog". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  BookOpen,
  Braces,
  Check,
  Clock,
  Code2,
  Cpu,
  Database,
  Flame,
  Gauge,
  Globe,
  HardDrive,
  Image,
  Layers,
  Lock,
  Server,
  ShieldCheck,
  Users,
  Wrench,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Counter, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: combine Chapters 1–6 to design BookShelf's catalog.
const Hook: FC = () => {
  const { cue } = useScene();
  const pillars = [
    { x: 295, label: 'Capacity math', tone: 'teal', at: cue(1, 0.3) },
    { x: 705, label: 'CDN edge caching', tone: 'blue', at: cue(1, 1.1) },
    { x: 1095, label: 'Clean SQL', tone: 'amber', at: cue(1, 1.9) },
    { x: 1530, label: 'Redis Cache-Aside', tone: 'green', at: cue(1, 2.7) },
  ] as const;
  return (
    <>
      {pillars.map((p) => (
        <Link key={p.label} from={[960, 455]} to={[p.x, 608]} at={p.at - 4} tone={p.tone} width={3} arrow />
      ))}
      <Card x={960} y={375} w={540} h={160} icon={BookOpen} label="BookShelf catalog" sub="Major author launch · Chapters 1–6" labelSize={28} at={cue(0, 0.1)} />
      {pillars.map((p) => (
        <Chip key={p.label} x={p.x} y={645} text={p.label} tone={p.tone} size={21} at={p.at} />
      ))}
      <Chip x={960} y={845} text="1 PostgreSQL node · Thousands of reads/s" tone="teal" size={26} at={cue(2, 0.4)} />
    </>
  );
};

// 2. Scale targets and constraints.
const ScaleTargets: FC = () => {
  const { cue } = useScene();
  const cards = [
    { x: 410, y: 425, label: '5,000,000 DAU', sub: 'Daily active users', icon: Users, tone: 'teal', at: cue(0, 1.2) },
    { x: 960, y: 425, label: '20 reads / user / day', sub: 'Book-page views', icon: BookOpen, tone: 'cyan', at: cue(1, 0.0) },
    { x: 1510, y: 425, label: '100,000 books', sub: '4 KB JSON · 150 KB cover', icon: Database, tone: 'blue', at: cue(1, 1.8) },
    { x: 410, y: 705, label: '3× peak · p99 < 150 ms', sub: 'Traffic spike & latency', icon: Gauge, tone: 'amber', at: cue(2, 0.4) },
    { x: 960, y: 705, label: '99.9% availability', sub: 'Uptime target', icon: ShieldCheck, tone: 'green', at: cue(3, 0.0) },
    { x: 1510, y: 705, label: '4 engineers', sub: 'Simple to operate', icon: Wrench, tone: 'violet', at: cue(3, 1.8) },
  ] as const;
  return (
    <>
      {cards.map((c) => (
        <Card
          key={c.label}
          x={c.x}
          y={c.y}
          w={480}
          h={195}
          variant="outline"
          tone={c.tone}
          icon={c.icon}
          label={c.label}
          sub={c.sub}
          labelSize={24}
          at={c.at}
        />
      ))}
    </>
  );
};

// 3. Traffic math: 5M DAU -> 100M reads/day -> 1,157 avg -> 3,472 peak QPS.
const TrafficMath: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[575, 410]} to={[745, 410]} at={cue(1, 0.1)} tone="blue" arrow />
      <Link from={[1175, 410]} to={[1345, 410]} at={cue(2, 0.0)} tone="amber" arrow />
      <Card x={360} y={410} w={430} h={165} variant="outline" tone="teal" label="5,000,000 × 20" sub="100,000,000 reads/day" labelSize={26} at={cue(0, 0.5)} />
      <Card x={960} y={410} w={430} h={165} variant="outline" tone="blue" label="÷ 86,400 seconds" sub="~1,157 average QPS" labelSize={26} at={cue(1, 0.3)} />
      <Card x={1560} y={410} w={430} h={165} variant="outline" tone="amber" label="× 3 peak multiplier" sub="Launch traffic spike" labelSize={26} at={cue(2, 0.2)} />
      <Counter x={960} y={745} from={1157} to={3472} appearAt={cue(1, 2.2)} at={cue(2, 0.4)} dur={40} label="Peak read QPS" suffix=" QPS" tone="teal" w={680} size={112} />
    </>
  );
};

// 4. Cover image bandwidth: 3,472 * 150 KB * 8 = 4.17 Gbps -> CDN mandatory.
const CoverBandwidth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[550, 415]} to={[720, 415]} at={cue(1, 0.0)} tone="amber" arrow />
      <Link from={[1100, 415]} to={[1270, 415]} at={cue(1, 2.0)} tone="red" arrow />
      <Card x={345} y={415} w={410} h={165} variant="outline" tone="cyan" label="3,472 QPS × 150 KB" sub="~521 MB/s peak egress" labelSize={24} at={cue(0, 0.5)} />
      <Card x={910} y={415} w={380} h={165} variant="outline" tone="amber" label="× 8 bits per byte" sub="Convert bytes to bits" labelSize={24} at={cue(1, 0.2)} />
      <Card
        x={1520}
        y={415}
        w={500}
        h={165}
        tone="amber"
        icon={Gauge}
        label="~4.17 Gbps"
        sub="Exceeds 4 Gbps cover egress"
        labelSize={28}
        at={cue(1, 2.2)}
        alertAt={cue(1, 2.8)}
        badge={{ kind: 'warn', at: cue(1, 3.0) }}
      />
      <Card
        x={960}
        y={760}
        w={760}
        h={175}
        variant="outline"
        tone="green"
        icon={Globe}
        label="Object storage + Edge CDN"
        sub="Mandatory offload for 4.17 Gbps cover traffic"
        labelSize={26}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 1.5) }}
      />
    </>
  );
};

// 5. Storage and hot cache memory: 15 GB covers, 80 MB hot 20% JSON.
const StorageAndMemory: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={520}
        y={490}
        w={640}
        h={240}
        variant="outline"
        tone="blue"
        icon={HardDrive}
        label="Cover storage: 15 GB"
        sub="100,000 × 150 KB · 45 GB with 3× copies"
        labelSize={26}
        at={cue(0, 0.4)}
      />
      <Card
        x={1400}
        y={490}
        w={640}
        h={240}
        variant="outline"
        tone="green"
        icon={Cpu}
        label="Hot 20% metadata: 80 MB"
        sub="20,000 × 4 KB · Fits easily in RAM"
        labelSize={26}
        at={cue(1, 0.4)}
        badge={{ kind: 'check', at: cue(2, 0.8) }}
      />
      <Chip x={960} y={805} text="Provision 2–4 GB Redis node" tone="teal" size={26} at={cue(2, 1.4)} />
    </>
  );
};

// 6. Cache hit ratio saves PostgreSQL: 95% hits cut 3,472 down to 174 QPS.
const CacheHitRatio: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[580, 415]} to={[1090, 345]} at={cue(0, 0.8)} tone="green" arrow label="95% hits" packetEvery={9} packetDur={14} />
      <Link from={[580, 465]} to={[1090, 535]} at={cue(0, 2.2)} tone="blue" arrow label="5% misses" labelSide="below" />
      <Card x={370} y={440} w={420} h={165} tone="teal" icon={Gauge} label="3,472 peak QPS" sub="Incoming catalog reads" labelSize={26} at={cue(0, 0.1)} />
      <Card x={1380} y={345} w={580} h={145} variant="outline" tone="green" icon={Zap} label="Redis cache" sub="95% hit ratio" labelSize={25} at={cue(0, 0.8)} />
      <Card
        x={1380}
        y={535}
        w={580}
        h={145}
        variant="outline"
        tone="blue"
        icon={Database}
        label="PostgreSQL"
        sub="174 QPS · 1 database node"
        labelSize={25}
        at={cue(0, 2.2)}
        badge={{ kind: 'check', at: cue(2, 1.0) }}
      />
      <Counter x={590} y={790} from={3472} to={174} appearAt={cue(1, 0.2)} at={cue(1, 0.9)} dur={42} label="PostgreSQL QPS" suffix=" QPS" tone="green" w={560} size={96} />
      <Chip x={1380} y={790} text="Under 200 QPS · 1 DB node" tone="green" size={25} at={cue(2, 0.2)} />
    </>
  );
};

// 7. High-level architecture: two clean paths split covers and JSON.
const HighLevelArchitecture: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[460, 510]} to={[640, 390]} at={cue(1, 0.2)} tone="blue" arrow packetAt={cue(1, 0.4)} packetDur={16} />
      <Link from={[1040, 370]} to={[1270, 370]} at={cue(2, 0.5)} tone="blue" arrow />
      <Link from={[460, 625]} to={[640, 720]} at={cue(3, 0.0)} tone="teal" arrow packetAt={cue(3, 0.2)} packetDur={16} />
      <Link from={[1040, 695]} to={[1270, 620]} at={cue(3, 1.2)} tone="green" arrow />
      <Link from={[1040, 750]} to={[1270, 820]} at={cue(3, 2.4)} tone="amber" arrow />
      <Card x={300} y={565} w={320} h={200} variant="outline" tone="slate" icon={Globe} label="Reader browser" sub="Tokyo · NY · London" labelSize={23} at={cue(0, 0.2)} />
      <Card x={840} y={370} w={400} h={145} tone="blue" icon={Zap} label="Edge CDN + shield" sub="Serves 150 KB covers" labelSize={24} at={cue(1, 0.4)} />
      <Card x={1480} y={370} w={420} h={145} variant="outline" tone="blue" icon={HardDrive} label="Object storage" sub="15 GB cover images" labelSize={24} at={cue(2, 0.7)} />
      <Card x={840} y={725} w={400} h={155} tone="teal" icon={Server} label="BookShelf API" sub="REST + cursor pagination" labelSize={24} at={cue(3, 0.2)} />
      <Card x={1480} y={620} w={420} h={140} variant="outline" tone="green" icon={Zap} label="Redis cache" sub="95%+ hits · allkeys-lru" labelSize={24} at={cue(3, 1.4)} />
      <Card x={1480} y={820} w={420} h={140} variant="outline" tone="amber" icon={Database} label="PostgreSQL" sub="Source of truth · ~174 QPS" labelSize={24} at={cue(3, 2.6)} />
    </>
  );
};

// 8. REST API and cursor pagination (not OFFSET).
const RestApiAndCursors: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={630}
        y={425}
        w={780}
        h={180}
        variant="outline"
        tone="teal"
        icon={Code2}
        label="GET /api/v1/books?limit=20&cursor=..."
        sub="Cursor pagination · Unique tie-breaker"
        labelSize={23}
        at={cue(1, 0.2)}
        badge={{ kind: 'check', at: cue(2, 0.8) }}
      />
      <Card
        x={1420}
        y={425}
        w={500}
        h={180}
        variant="outline"
        tone="red"
        label="OFFSET pagination"
        sub="Avoid for catalog browsing"
        labelSize={24}
        at={cue(2, 1.4)}
        strikeAt={cue(2, 2.0)}
        badge={{ kind: 'x', at: cue(2, 2.2) }}
      />
      <Card
        x={960}
        y={750}
        w={900}
        h={175}
        variant="outline"
        tone="blue"
        icon={Server}
        label="GET /api/v1/books/{id}"
        sub="Individual book details via Redis Cache-Aside + PostgreSQL"
        labelSize={26}
        at={cue(3, 0.3)}
      />
    </>
  );
};

// 9. PostgreSQL schema: books table + JSONB + composite index.
const PostgresSchema: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[840, 500]} to={[1070, 425]} at={cue(1, 1.8)} tone="teal" arrow />
      <Link from={[840, 620]} to={[1070, 695]} at={cue(2, 0.0)} tone="green" arrow />
      <Card
        x={520}
        y={560}
        w={640}
        h={310}
        variant="outline"
        tone="blue"
        icon={Database}
        label="books table (PostgreSQL)"
        sub="id · title · price_cents > 0 · cover_url · created_at"
        labelSize={25}
        at={cue(0, 0.4)}
      />
      <Card
        x={1380}
        y={425}
        w={620}
        h={175}
        variant="outline"
        tone="teal"
        icon={Braces}
        label="attributes · JSONB"
        sub="Extra format attributes"
        labelSize={25}
        at={cue(1, 2.0)}
      />
      <Card
        x={1380}
        y={695}
        w={620}
        h={175}
        variant="outline"
        tone="green"
        icon={Zap}
        label="Composite index"
        sub="(created_at DESC, id DESC)"
        labelSize={25}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 2.0) }}
      />
    </>
  );
};

// 10. Cover image caching: content hashes + 1-year immutable + origin shield.
const CoverImageCaching: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[560, 500]} to={[760, 500]} at={cue(0, 2.2)} tone="teal" arrow />
      <Link from={[1160, 500]} to={[1350, 500]} at={cue(1, 0.1)} tone="blue" arrow />
      <Card x={360} y={500} w={400} h={185} tone="teal" icon={Image} label="book-42.a8f1c2.webp" sub="Content-hashed filename" labelSize={23} at={cue(0, 0.4)} />
      <Card x={960} y={500} w={400} h={185} variant="outline" tone="blue" icon={HardDrive} label="Object storage + shield" sub="15 GB covers behind shield" labelSize={23} at={cue(0, 2.4)} />
      <Card
        x={1560}
        y={500}
        w={420}
        h={185}
        variant="outline"
        tone="green"
        icon={Globe}
        label="Edge CDN"
        sub="max-age=31536000, immutable"
        labelSize={24}
        at={cue(1, 0.3)}
        badge={{ kind: 'check', at: cue(1, 2.2) }}
      />
      <Chip x={960} y={800} text="Cache-Control: public, max-age=31536000, immutable" tone="green" size={22} at={cue(1, 1.0)} />
    </>
  );
};

// 11. Redis Cache-Aside: TTL jitter + allkeys-lru eviction.
const RedisTtlAndEviction: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[820, 458]} to={[580, 615]} at={cue(1, 0.1)} tone="teal" arrow />
      <Link from={[1100, 458]} to={[1340, 615]} at={cue(3, 0.0)} tone="blue" arrow />
      <Card x={960} y={380} w={560} h={155} tone="green" icon={Zap} label="Redis · book:{id}" sub="Cache-Aside book metadata" labelSize={26} at={cue(0, 0.3)} />
      <Card
        x={580}
        y={710}
        w={600}
        h={190}
        variant="outline"
        tone="teal"
        icon={Clock}
        label="TTL = 3600 + random(0, 300) s"
        sub="Jitter prevents synchronized expiry"
        labelSize={23}
        at={cue(1, 0.3)}
        badge={{ kind: 'check', at: cue(2, 0.8) }}
      />
      <Card
        x={1340}
        y={710}
        w={600}
        h={190}
        variant="outline"
        tone="blue"
        icon={Layers}
        label="allkeys-lru eviction"
        sub="Keeps hot books cached"
        labelSize={24}
        at={cue(3, 0.2)}
        badge={{ kind: 'check', at: cue(3, 1.6) }}
      />
    </>
  );
};

// 12. Price updates with Write-Around: UPDATE PostgreSQL first, then DEL Redis.
const PriceUpdates: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[500, 490]} to={[760, 490]} at={cue(1, 0.2)} tone="blue" arrow label="1. UPDATE books" packetAt={cue(1, 0.4)} packetDur={14} />
      <Link from={[1160, 490]} to={[1400, 490]} at={cue(1, 2.2)} tone="green" arrow label="2. DEL book:{id}" packetAt={cue(1, 2.4)} packetDur={14} />
      <Card x={330} y={490} w={340} h={175} tone="teal" icon={Server} label="BookShelf API" sub="Price update" labelSize={24} at={cue(0, 0.3)} />
      <Card
        x={960}
        y={490}
        w={400}
        h={175}
        variant="outline"
        tone="blue"
        icon={Database}
        label="PostgreSQL"
        sub="Commit update first"
        labelSize={25}
        at={cue(1, 0.4)}
        badge={{ kind: 'check', at: cue(1, 1.5) }}
      />
      <Card
        x={1590}
        y={490}
        w={380}
        h={175}
        variant="outline"
        tone="green"
        icon={Zap}
        label="Redis cache"
        sub="Delete stale key"
        labelSize={25}
        at={cue(1, 2.4)}
        badge={{ kind: 'check', at: cue(1, 3.2) }}
      />
      <Chip x={960} y={785} text="Write-Around · Next read reloads fresh price" tone="green" size={24} at={cue(2, 0.2)} />
    </>
  );
};

// 13. Viral launch stampede protection: 5s Redis mutex lock.
const StampedeProtection: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[540, 520]} to={[735, 520]} at={cue(0, 1.2)} tone="amber" arrow packetEvery={6} packetDur={10} />
      <Link from={[1185, 520]} to={[1390, 520]} at={cue(2, 0.0)} tone="green" arrow label="Only 1 request" packetAt={cue(2, 0.3)} packetDur={14} />
      <Card x={350} y={520} w={380} h={185} tone="amber" icon={Flame} label="Viral launch spike" sub="Bestseller key expires" labelSize={24} at={cue(0, 0.3)} />
      <Card
        x={960}
        y={520}
        w={450}
        h={185}
        variant="outline"
        tone="green"
        icon={Lock}
        label="Redis mutex lock"
        sub="SET lock:book:{id} 1 NX EX 5"
        labelSize={24}
        at={cue(1, 0.4)}
        badge={{ kind: 'check', at: cue(1, 2.0) }}
      />
      <Card
        x={1580}
        y={520}
        w={380}
        h={185}
        variant="outline"
        tone="blue"
        icon={Database}
        label="PostgreSQL"
        sub="Protected from stampede"
        labelSize={24}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 1.4) }}
      />
    </>
  );
};

// 14. Close: Chapter 6 complete, next Chapter 7.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    '4.17 Gbps covers → CDN · 80 MB hot JSON → Redis',
    '95% cache hits cut DB load to ~174 QPS',
    'PostgreSQL + jitter + Write-Around + mutex locks',
  ];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.3 + i * 0.55), 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 380,
              top: 330 + i * 92,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 32,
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
      <Card x={960} y={790} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 7.1 Vertical and horizontal scaling" labelSize={26} at={cue(1, 0.8)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.6)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: the two-path catalog architecture. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1460, 285]} to={[1340, 430]} at={-1} tone="blue" arrow />
    <Link from={[1560, 285]} to={[1680, 430]} at={-1} tone="green" arrow />
    <Link from={[1340, 570]} to={[1340, 720]} at={-1} tone="blue" arrow />
    <Link from={[1680, 570]} to={[1680, 720]} at={-1} tone="amber" arrow />
    <Card x={1510} y={220} w={280} h={130} variant="outline" tone="slate" icon={Globe} label="Reader" sub="5,000,000 DAU" labelSize={22} at={-1} />
    <Card x={1340} y={500} w={280} h={140} tone="blue" icon={Zap} label="Edge CDN" sub="4.17 Gbps covers" labelSize={22} at={-1} />
    <Card x={1340} y={790} w={280} h={140} variant="outline" tone="blue" icon={HardDrive} label="Object storage" sub="15 GB covers" labelSize={21} at={-1} />
    <Card x={1680} y={500} w={280} h={140} tone="green" icon={Zap} label="Redis cache" sub="95% hits · 80 MB" labelSize={22} at={-1} />
    <Card x={1680} y={790} w={280} h={140} variant="outline" tone="amber" icon={Database} label="PostgreSQL" sub="~174 QPS" labelSize={22} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 6.4', title: 'Scaling the ==bookstore== catalog', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 12.0 },
  { Scene: ScaleTargets, still: 16.4 },
  { Scene: TrafficMath, still: 17.5 },
  { Scene: CoverBandwidth, still: 17.0 },
  { Scene: StorageAndMemory, still: 13.5 },
  { Scene: CacheHitRatio, still: 15.5 },
  { Scene: HighLevelArchitecture, still: 16.0 },
  { Scene: RestApiAndCursors, still: 13.8 },
  { Scene: PostgresSchema, still: 15.0 },
  { Scene: CoverImageCaching, still: 9.6 },
  { Scene: RedisTtlAndEviction, still: 14.5 },
  { Scene: PriceUpdates, still: 10.0 },
  { Scene: StampedeProtection, still: 11.2 },
  { Scene: Close, still: 12.8 },
];
