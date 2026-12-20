// Scenes for lesson 6.1, "Caching fundamentals and tiers". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Cpu,
  Database,
  Gauge,
  Globe,
  HardDrive,
  Lock,
  Monitor,
  RefreshCw,
  Server,
  ShieldAlert,
  Snowflake,
  Terminal,
  TriangleAlert,
  Users,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Bar, Card, Chip, Counter, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: 2,000 catalog reads per order hammer PostgreSQL.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link
        from={[710, 500]}
        to={[1190, 500]}
        at={cue(1, 0.2)}
        tone="amber"
        arrow
        label="Repeated bestseller reads"
        packetEvery={30}
        packetDur={18}
      />
      <Card
        x={440}
        y={500}
        w={540}
        h={210}
        variant="outline"
        tone="cyan"
        icon={BookOpen}
        label="BookShelf catalog"
        sub="2,000 reads : 1 order"
        labelSize={26}
        at={cue(0, 0.2)}
      />
      <Card
        x={1480}
        y={500}
        w={560}
        h={210}
        tone="teal"
        icon={Database}
        label="PostgreSQL"
        sub="Wastes CPU · Slows checkout"
        labelSize={27}
        at={cue(0, 0.5)}
        warnAt={cue(2, 0.0)}
        alertAt={cue(3, 0.2)}
        badge={{ kind: 'warn', at: cue(3, 0.3) }}
      />
      <Chip x={960} y={800} text="Title · Author · Price read repeatedly" tone="red" at={cue(1, 0.5)} />
    </>
  );
};

// 2. Memory is 1,000x faster than disk and exploits locality.
const MemorySpeed: FC = () => {
  const { cue, frame } = useScene();
  return (
    <>
      <Card
        x={540}
        y={420}
        w={620}
        h={210}
        tone="green"
        icon={Zap}
        label="Fast memory"
        sub="< 1 ms · Temporary hot copies"
        labelSize={27}
        at={cue(0, 0.2)}
        badge={{ kind: 'check', at: cue(0, 1.5) }}
      />
      <Card
        x={1380}
        y={420}
        w={620}
        h={210}
        variant="outline"
        tone="amber"
        icon={HardDrive}
        label="Disk storage"
        sub="1,000× slower than memory"
        labelSize={27}
        at={cue(0, 1.8)}
      />
      <Label x={960} y={600} size={22} caps tone="slate" at={cue(1, 0.1)}>
        Read traffic shielded from database
      </Label>
      <div
        style={{
          position: 'absolute',
          left: 460,
          top: 635,
          width: 1000,
          height: 36,
          borderRadius: 18,
          background: '#0f172a',
          border: '1.5px solid #1e293b',
          opacity: ease(frame, cue(1, 0.1), 10),
        }}
      />
      <Bar x={460} y={653} w={920} h={36} tone="green" at={cue(1, 0.3)} dur={32} />
      <Chip x={960} y={745} text="90%+ read traffic shielded" tone="green" size={23} at={cue(1, 0.6)} />
      <Chip x={960} y={860} text="Locality · Viewed now → Viewed again soon" tone="teal" size={24} at={cue(2, 0.3)} />
    </>
  );
};

// 3. The five-tier caching hierarchy from browser to PostgreSQL.
const FiveTiers: FC = () => {
  const { cue, frame } = useScene();
  const top = [
    { x: 380, label: '1. Browser', sub: '0 ms · On device', tone: 'slate', icon: Monitor, at: cue(2, 0.0) },
    { x: 960, label: '2. Edge CDN', sub: '~8 ms · Nearby PoP', tone: 'blue', icon: Globe, at: cue(2, 0.5) },
    { x: 1540, label: '3. HTTP proxy', sub: 'NGINX / gateway', tone: 'blue', icon: Server, at: cue(2, 1.0) },
  ] as const;
  const bottom = [
    { x: 380, label: '4. Local app RAM', sub: 'Inside one server', tone: 'teal', icon: Cpu, at: cue(2, 1.6) },
    { x: 960, label: '5. Shared cache', sub: 'Redis / Memcached', tone: 'green', icon: Zap, at: cue(2, 2.2) },
    { x: 1540, label: 'PostgreSQL', sub: 'Source of truth', tone: 'amber', icon: Database, at: cue(1, 1.2) },
  ] as const;
  const stepO = ease(frame, cue(2, 1.3), 12);
  return (
    <>
      <Link from={[600, 395]} to={[740, 395]} at={cue(2, 0.3)} tone="blue" arrow />
      <Link from={[1180, 395]} to={[1320, 395]} at={cue(2, 0.8)} tone="blue" arrow />
      <svg style={{ position: 'absolute', inset: 0, opacity: stepO }} width={1920} height={1080}>
        <path
          d="M 1540 480 L 1540 538 L 380 538 L 380 595"
          fill="none"
          stroke="#64748b"
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <polygon points="380,602 370,584 390,584" fill="#64748b" />
      </svg>
      <Link from={[600, 685]} to={[740, 685]} at={cue(2, 1.9)} tone="green" arrow />
      <Link from={[1180, 685]} to={[1320, 685]} at={cue(2, 2.5)} tone="amber" arrow />
      {top.map((c) => (
        <Card key={c.label} x={c.x} y={395} w={440} h={165} variant="outline" tone={c.tone} icon={c.icon} label={c.label} sub={c.sub} labelSize={24} at={c.at} />
      ))}
      {bottom.map((c) => (
        <Card
          key={c.label}
          x={c.x}
          y={685}
          w={440}
          h={165}
          variant={c.label === '5. Shared cache' ? 'solid' : 'outline'}
          tone={c.tone}
          icon={c.icon}
          label={c.label}
          sub={c.sub}
          labelSize={24}
          at={c.at}
        />
      ))}
      <Chip x={960} y={870} text="Reader's laptop → Data center" tone="teal" size={24} at={cue(0, 0.4)} />
    </>
  );
};

// 4. Tiers 1 and 2: browser cache and edge CDN.
const BrowserAndCdn: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={530}
        y={505}
        w={720}
        h={290}
        variant="outline"
        tone="cyan"
        icon={Monitor}
        label="1. Browser cache"
        sub="Reader's device · Cover images, CSS, JS, static pages"
        labelSize={28}
        at={cue(0, 0.2)}
        badge={{ kind: 'check', at: cue(1, 1.2) }}
      />
      <Card
        x={1390}
        y={505}
        w={720}
        h={290}
        variant="outline"
        tone="blue"
        icon={Globe}
        label="2. Edge CDN"
        sub="Nearest global PoP · Public images & catalog pages"
        labelSize={28}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 2.5) }}
      />
      <Chip x={530} y={770} text="0 ms · No network" tone="cyan" size={23} at={cue(0, 2.2)} />
      <Chip x={1390} y={770} text="5–15 ms (~8 ms nearby PoP)" tone="blue" size={23} at={cue(2, 1.8)} />
    </>
  );
};

// 5. Tier 3: HTTP proxy at the data center edge.
const HttpProxy: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[570, 500]} to={[710, 500]} at={cue(0, 0.6)} tone="blue" arrow packetEvery={26} packetDur={16} />
      <Link from={[1210, 500]} to={[1350, 500]} at={cue(1, 0.2)} tone="slate" dashed arrow />
      <Card
        x={360}
        y={500}
        w={420}
        h={180}
        variant="outline"
        tone="slate"
        icon={Users}
        label="Readers"
        sub="Requests to data center"
        labelSize={24}
        at={cue(0, 0.1)}
      />
      <Card
        x={960}
        y={500}
        w={500}
        h={205}
        tone="blue"
        icon={Server}
        label="3. HTTP proxy"
        sub="NGINX / gateway · Data center edge"
        labelSize={26}
        at={cue(0, 0.4)}
        badge={{ kind: 'check', at: cue(1, 0.8) }}
      />
      <Card
        x={1560}
        y={500}
        w={420}
        h={180}
        variant="outline"
        tone="slate"
        icon={Cpu}
        label="App servers"
        sub="Bypassed on cache hit"
        labelSize={24}
        at={cue(0, 0.8)}
        downAt={cue(1, 0.5)}
      />
      <Chip x={660} y={760} text="1–5 ms" tone="blue" size={24} at={cue(1, 0.1)} />
      <Chip x={1150} y={760} text="Shared HTTP API responses" tone="teal" size={24} at={cue(1, 1.0)} />
    </>
  );
};

// 6. Tier 4: local in-process RAM is fast but causes coherency drift.
const LocalRam: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={285} text="4. Local in-process RAM · < 0.1 ms · Config & feature flags" tone="teal" size={22} at={cue(0, 0.2)} />
      <Link from={[800, 535]} to={[1120, 535]} at={cue(2, 1.2)} tone="amber" dashed label="No shared state" />
      <Card
        x={490}
        y={535}
        w={620}
        h={240}
        variant="outline"
        tone="teal"
        icon={Cpu}
        label="Server A · Local RAM"
        sub="Book #42 → New price"
        labelSize={26}
        at={cue(2, 0.5)}
        badge={{ kind: 'check', at: cue(2, 2.0) }}
      />
      <Card
        x={1430}
        y={535}
        w={620}
        h={240}
        variant="outline"
        tone="red"
        icon={Cpu}
        label="Server B · Local RAM"
        sub="Book #42 → Old stale price"
        labelSize={26}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.8) }}
      />
      <Chip x={960} y={805} text="Coherency headache across servers" tone="amber" size={24} at={cue(2, 0.1)} />
    </>
  );
};

// 7. Tier 5: distributed cache (Redis / Memcached) shares one memory tier.
const DistributedCache: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[650, 390]} to={[1040, 480]} at={cue(2, 0.3)} tone="green" arrow packetEvery={30} packetDur={16} />
      <Link from={[650, 670]} to={[1040, 580]} at={cue(2, 0.6)} tone="green" arrow packetEvery={30} packetDur={16} />
      <Card
        x={440}
        y={390}
        w={420}
        h={155}
        variant="outline"
        tone="cyan"
        icon={Server}
        label="Server A"
        sub="Updates shared cache"
        labelSize={25}
        at={cue(2, 0.1)}
      />
      <Card
        x={440}
        y={670}
        w={420}
        h={155}
        variant="outline"
        tone="cyan"
        icon={Server}
        label="Server B"
        sub="Reads exact same value"
        labelSize={25}
        at={cue(2, 0.4)}
      />
      <Card
        x={1360}
        y={530}
        w={640}
        h={260}
        tone="green"
        icon={Zap}
        label="5. Shared cache · Redis / Memcached"
        sub="0.5–1 ms · One shared memory tier"
        labelSize={25}
        at={cue(0, 0.3)}
        badge={{ kind: 'check', at: cue(1, 1.2) }}
      />
      <Chip x={960} y={855} text="Book metadata · Sessions · Carts" tone="teal" size={24} at={cue(2, 1.2)} />
    </>
  );
};

// 8. Cache hit ratio = hits / (hits + misses).
const CacheHitRatio: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={285} text="Hit ratio = hits / (hits + misses)" tone="teal" size={24} at={cue(2, 0.0)} />
      <Link from={[820, 540]} to={[1140, 540]} at={cue(3, 0.8)} tone="green" arrow packetAt={cue(3, 1.2)} packetDur={16} />
      <Card
        x={510}
        y={540}
        w={620}
        h={240}
        variant="outline"
        tone="blue"
        icon={Terminal}
        label="redis-cli info stats"
        sub="Hits: 9,548,201 · Misses: 481,204"
        labelSize={25}
        at={cue(3, 0.1)}
      />
      <Card
        x={1430}
        y={540}
        w={580}
        h={240}
        tone="green"
        icon={Gauge}
        label="95.2% hit ratio"
        sub="Absorbed before PostgreSQL"
        labelSize={28}
        at={cue(4, 0.2)}
        badge={{ kind: 'check', at: cue(4, 1.5) }}
      />
      <Chip x={960} y={810} text="95% hit ratio → 19 of 20 reads skip PostgreSQL" tone="teal" size={24} at={cue(4, 0.9)} />
    </>
  );
};

// 9. Peak miss traffic: 5% miss rate on 10,000 QPS = 500 QPS to PostgreSQL.
const PeakMissTraffic: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[530, 455]} to={[670, 455]} at={cue(2, 0.3)} tone="cyan" arrow />
      <Link from={[1090, 455]} to={[1260, 455]} at={cue(2, 1.0)} tone="amber" arrow label="5% miss rate" packetEvery={24} packetDur={15} />
      <Card
        x={340}
        y={455}
        w={380}
        h={180}
        variant="outline"
        tone="cyan"
        icon={Activity}
        label="10,000 QPS"
        sub="Peak read load"
        labelSize={26}
        at={cue(2, 0.1)}
      />
      <Card
        x={880}
        y={455}
        w={420}
        h={180}
        tone="green"
        icon={Zap}
        label="Redis cache"
        sub="95% hit · 5% miss"
        labelSize={26}
        at={cue(1, 0.1)}
      />
      <Card
        x={1480}
        y={455}
        w={440}
        h={180}
        variant="outline"
        tone="amber"
        icon={Database}
        label="PostgreSQL"
        sub="Must survive peak misses"
        labelSize={26}
        at={cue(3, 0.1)}
        warnAt={cue(3, 0.8)}
        badge={{ kind: 'warn', at: cue(3, 1.0) }}
      />
      <Counter
        x={960}
        y={765}
        from={0}
        to={500}
        at={cue(3, 0.2)}
        dur={36}
        label="QPS hitting PostgreSQL"
        suffix=" QPS"
        tone="amber"
        w={560}
        size={96}
      />
    </>
  );
};

// 10. Myth: caches do not fix slow SQL queries or missing indexes.
const SlowQueryMyth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={270} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={355}
        w={980}
        h={105}
        variant="outline"
        tone="slate"
        label="“Adding Redis lets you ignore slow SQL & missing indexes”"
        labelSize={22}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.2)}
        badge={{ kind: 'x', at: cue(1, 0.5) }}
      />
      <Link from={[590, 600]} to={[740, 600]} at={cue(2, 0.5)} tone="amber" arrow />
      <Link from={[1180, 600]} to={[1330, 600]} at={cue(3, 0.2)} tone="red" arrow />
      <Card
        x={380}
        y={600}
        w={420}
        h={185}
        variant="outline"
        tone="amber"
        icon={Snowflake}
        label="Cold start / miss"
        sub="Cache empty or miss"
        labelSize={24}
        at={cue(2, 0.2)}
      />
      <Card
        x={960}
        y={600}
        w={440}
        h={185}
        variant="outline"
        tone="red"
        icon={Clock}
        label="8-second query"
        sub="Broken SQL · Missing index"
        labelSize={24}
        at={cue(2, 0.6)}
        alertAt={cue(3, 0.2)}
      />
      <Card
        x={1540}
        y={600}
        w={420}
        h={185}
        tone="red"
        icon={TriangleAlert}
        label="Chokes PostgreSQL"
        sub="Misses pile up fast"
        labelSize={24}
        at={cue(3, 0.4)}
        badge={{ kind: 'warn', at: cue(3, 1.0) }}
      />
      <Chip x={960} y={830} text="Fix slow SQL queries & indexes first" tone="green" size={24} at={cue(1, 1.2)} />
    </>
  );
};

// 11. Common mistakes: missing TTL and user data in shared public cache.
const MissingTtlAndPrivate: FC = () => {
  const { cue } = useScene();
  const rows = [
    {
      y: 455,
      bad: 'Keys with no TTL',
      badSub: 'No expiration time',
      badIcon: Clock,
      fix: 'Fills memory · Months-old prices',
      fixSub: 'Always set an expiration time',
      fixIcon: TriangleAlert,
      tone: 'amber',
      at: cue(1, 0.1),
      xAt: cue(1, 1.0),
      fixAt: cue(1, 1.4),
    },
    {
      y: 720,
      bad: 'User data in shared cache',
      badSub: 'Leaks across readers',
      badIcon: ShieldAlert,
      fix: 'Isolate keys by user ID',
      fixSub: 'Mark private HTTP Cache-Control: private',
      fixIcon: Lock,
      tone: 'green',
      at: cue(2, 0.2),
      xAt: cue(2, 1.2),
      fixAt: cue(3, 0.2),
    },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[810, r.y]} to={[1020, r.y]} at={r.fixAt - 4} tone={r.tone} arrow />
      ))}
      {rows.map((r) => (
        <Card
          key={r.bad}
          x={500}
          y={r.y}
          w={620}
          h={175}
          variant="outline"
          tone="red"
          icon={r.badIcon}
          label={r.bad}
          sub={r.badSub}
          labelSize={23}
          at={r.at}
          badge={{ kind: 'x', at: r.xAt }}
        />
      ))}
      {rows.map((r) => (
        <Card
          key={r.fix}
          x={1390}
          y={r.y}
          w={740}
          h={175}
          variant="outline"
          tone={r.tone}
          icon={r.fixIcon}
          label={r.fix}
          sub={r.fixSub}
          labelSize={23}
          at={r.fixAt}
        />
      ))}
    </>
  );
};

// 12. Size databases to survive peak misses and empty cache restarts.
const EmptyCacheRestart: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[780, 505]} to={[1130, 505]} at={cue(0, 0.8)} tone="amber" arrow label="Peak miss traffic" packetEvery={26} packetDur={16} />
      <Card
        x={490}
        y={505}
        w={580}
        h={220}
        variant="outline"
        tone="amber"
        icon={RefreshCw}
        label="Cache restarts empty"
        sub="Brief miss spike on cold start"
        labelSize={26}
        at={cue(0, 0.3)}
        warnAt={cue(1, 0.2)}
        badge={{ kind: 'warn', at: cue(1, 0.5) }}
      />
      <Card
        x={1430}
        y={505}
        w={600}
        h={220}
        tone="teal"
        icon={Database}
        label="Healthy PostgreSQL"
        sub="Indexed & sized for peak misses"
        labelSize={26}
        at={cue(1, 0.8)}
        badge={{ kind: 'check', at: cue(2, 1.0) }}
      />
      <Chip x={960} y={790} text="Amplifies a healthy database · Never rescues a broken one" tone="green" size={23} at={cue(2, 0.2)} />
    </>
  );
};

// 13. Close: recap and hand-off to lesson 6.2.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['Five tiers: browser to Redis', 'Track hit ratio & peak misses', 'Fix slow SQL queries first'];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.3 + i * 0.55), 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 420,
              top: 325 + i * 92,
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
      <Card x={960} y={785} w={1120} h={140} variant="outline" icon={ArrowRight} label="Next · 6.2 Cache reading and writing patterns" labelSize={26} at={cue(1, 0.2)} />
      <Label x={960} y={930} size={26} font="mono" tone="slate" at={cue(2, 0.2)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: browser & edge CDN -> shared Redis cache -> PostgreSQL. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1500, 350]} to={[1500, 470]} at={-1} tone="slate" arrow />
    <Link from={[1500, 610]} to={[1500, 730]} at={-1} tone="slate" arrow />
    <Card x={1500} y={280} w={460} h={140} tone="blue" icon={Globe} label="Browser & Edge CDN" sub="0–15 ms · Nearest to reader" labelSize={24} at={-1} />
    <Card x={1500} y={540} w={460} h={140} tone="green" icon={Zap} label="Shared Redis cache" sub="0.5–1 ms · 95% hit ratio" labelSize={24} at={-1} />
    <Card x={1500} y={800} w={460} h={140} tone="amber" icon={Database} label="PostgreSQL" sub="Source of truth · Shielded" labelSize={24} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 6.1', title: '==Caching== fundamentals & tiers', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 13.0 },
  { Scene: MemorySpeed, still: 15.2 },
  { Scene: FiveTiers, still: 12.2 },
  { Scene: BrowserAndCdn, still: 15.8 },
  { Scene: HttpProxy, still: 11.2 },
  { Scene: LocalRam, still: 16.3 },
  { Scene: DistributedCache, still: 12.4 },
  { Scene: CacheHitRatio, still: 15.6 },
  { Scene: PeakMissTraffic, still: 13.2 },
  { Scene: SlowQueryMyth, still: 15.8 },
  { Scene: MissingTtlAndPrivate, still: 16.5 },
  { Scene: EmptyCacheRestart, still: 11.4 },
  { Scene: Close, still: 10.6 },
];
