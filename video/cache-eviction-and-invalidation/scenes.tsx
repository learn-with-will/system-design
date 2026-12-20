// Scenes for lesson 6.3, "Eviction, TTL and cache invalidation". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Database,
  Flame,
  HardDrive,
  Layers,
  ListOrdered,
  Lock,
  RefreshCw,
  Search,
  Server,
  ShieldAlert,
  ShieldCheck,
  Shuffle,
  TriangleAlert,
  Users,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Bar, Card, Chip, Counter, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: finite Redis RAM meets expiring bestseller keys.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[960, 458]} to={[560, 645]} at={cue(1, 0.0)} tone="amber" width={3} arrow />
      <Link from={[960, 458]} to={[1360, 645]} at={cue(2, 0.0)} tone="amber" width={3} arrow />
      <Card x={960} y={380} w={500} h={155} tone="teal" icon={Server} label="Redis cache" sub="16 GB RAM · Finite memory" labelSize={26} at={cue(0, 0.2)} />
      <Card
        x={560}
        y={735}
        w={560}
        h={175}
        variant="outline"
        tone="amber"
        icon={HardDrive}
        label="1. RAM fills up"
        sub="Which old keys get dropped?"
        labelSize={25}
        at={cue(1, 0.2)}
        badge={{ kind: 'warn', at: cue(1, 1.4) }}
      />
      <Card
        x={1360}
        y={735}
        w={560}
        h={175}
        variant="outline"
        tone="amber"
        icon={Database}
        label="2. Viral key expires"
        sub="Flood of identical SQL queries?"
        labelSize={25}
        at={cue(2, 0.2)}
        badge={{ kind: 'warn', at: cue(2, 1.8) }}
      />
    </>
  );
};

// 2. Passive and active TTL expiration.
const TtlExpiration: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={285} text="Every cache entry needs a TTL" tone="teal" at={cue(0, 0.1)} />
      <Card
        x={560}
        y={560}
        w={600}
        h={220}
        variant="outline"
        tone="cyan"
        icon={Search}
        label="Passive expiration"
        sub="On client read · Deletes key · Returns null"
        labelSize={26}
        at={cue(1, 0.1)}
      />
      <Card
        x={1360}
        y={560}
        w={600}
        h={220}
        variant="outline"
        tone="blue"
        icon={RefreshCw}
        label="Active expiration"
        sub="Background loop · Samples TTL keys · Frees memory"
        labelSize={26}
        at={cue(2, 0.1)}
      />
      <Chip x={560} y={765} text="Triggered on read" tone="cyan" size={23} at={cue(1, 1.6)} />
      <Chip x={1360} y={765} text="Periodic background loop" tone="blue" size={23} at={cue(2, 1.4)} />
    </>
  );
};

// 3. Synchronized expiry vs random TTL jitter.
const TtlJitter: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[800, 435]} to={[1170, 435]} at={cue(1, 0.1)} tone="red" arrow label="All expire at 1:00:00 a.m." packetEvery={10} packetDur={14} />
      <Link from={[800, 755]} to={[1170, 755]} at={cue(2, 1.2)} tone="green" arrow label="Spread across 5 minutes" packetAt={cue(2, 1.6)} packetDur={18} />
      <Card
        x={500}
        y={435}
        w={600}
        h={170}
        tone="amber"
        icon={Flame}
        label="100,000 keys warmed"
        sub="Identical 3,600s TTL at midnight"
        labelSize={25}
        at={cue(0, 0.2)}
      />
      <Card
        x={1430}
        y={435}
        w={520}
        h={170}
        tone="blue"
        icon={Database}
        label="PostgreSQL"
        sub="Slammed at 1:00 a.m."
        labelSize={26}
        at={cue(0, 0.8)}
        alertAt={cue(1, 1.0)}
        badge={{ kind: 'x', at: cue(1, 1.8) }}
      />
      <Card
        x={500}
        y={755}
        w={600}
        h={170}
        variant="outline"
        tone="teal"
        icon={Shuffle}
        label="TTL + random jitter"
        sub="3,600 + random(0, 300) seconds"
        labelSize={25}
        at={cue(2, 0.2)}
      />
      <Card
        x={1430}
        y={755}
        w={520}
        h={170}
        variant="outline"
        tone="green"
        icon={Database}
        label="PostgreSQL"
        sub="Smooth, steady load"
        labelSize={26}
        at={cue(2, 1.8)}
        badge={{ kind: 'check', at: cue(2, 3.0) }}
      />
    </>
  );
};

// 4. Eviction policies: LRU vs LFU.
const LruVsLfu: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={285} text="maxmemory reached · Eviction policy" tone="slate" at={cue(0, 0.2)} />
      <Card
        x={550}
        y={540}
        w={640}
        h={220}
        variant="outline"
        tone="teal"
        icon={Clock}
        label="LRU · Least Recently Used"
        sub="Drops longest unread · Adapts fast to trends"
        labelSize={25}
        at={cue(1, 0.1)}
      />
      <Chip x={550} y={745} text="Watch out: big batch scans" tone="amber" size={22} at={cue(1, 2.2)} />
      <Card
        x={1370}
        y={540}
        w={640}
        h={220}
        variant="outline"
        tone="blue"
        icon={Flame}
        label="LFU · Least Frequently Used"
        sub="Drops lowest access count · Protects bestsellers"
        labelSize={25}
        at={cue(2, 0.1)}
      />
      <Chip x={1370} y={745} text="Watch out: old hot keys linger" tone="amber" size={22} at={cue(2, 2.4)} />
    </>
  );
};

// 5. FIFO and noeviction.
const FifoAndNoeviction: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={550}
        y={520}
        w={640}
        h={230}
        variant="outline"
        tone="amber"
        icon={ListOrdered}
        label="FIFO · First In, First Out"
        sub="Drops oldest inserted key · Minimal bookkeeping"
        labelSize={25}
        at={cue(0, 0.2)}
      />
      <Chip x={550} y={735} text="Evicts popular books loaded early" tone="amber" size={22} at={cue(1, 0.2)} />
      <Card
        x={1370}
        y={520}
        w={640}
        h={230}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="noeviction"
        sub="Evicts nothing · Protects critical data"
        labelSize={27}
        at={cue(2, 0.1)}
        badge={{ kind: 'warn', at: cue(3, 0.6) }}
      />
      <Chip x={1370} y={735} text="Writes fail at 100% RAM" tone="red" size={23} at={cue(3, 0.3)} />
    </>
  );
};

// 6. Tracing LRU step by step on a 3-slot cache.
const LruTrace: FC = () => {
  const { cue } = useScene();
  const p2 = cue(2, 0.0);
  const p3 = cue(3, 0.0);
  return (
    <>
      <Label x={960} y={265} caps size={22} tone="slate" at={cue(0, 0.1)}>
        3-slot LRU cache
      </Label>
      <Label x={450} y={365} caps size={20} tone="teal" w={340} at={cue(0, 0.3)}>
        Most recent
      </Label>
      <Label x={1150} y={365} caps size={20} tone="amber" w={340} at={cue(0, 0.3)}>
        Least recent
      </Label>

      {/* Phase 1: Read A, B, C -> [C, B, A] */}
      <Card x={450} y={540} w={290} h={200} tone="teal" icon={BookOpen} label="Book C" sub="Slot 1" labelSize={26} at={cue(1, 0.2)} outAt={p2} />
      <Card x={800} y={540} w={290} h={200} tone="blue" icon={BookOpen} label="Book B" sub="Slot 2" labelSize={26} at={cue(1, 0.6)} outAt={p2} />
      <Card x={1150} y={540} w={290} h={200} variant="outline" tone="slate" icon={BookOpen} label="Book A" sub="Slot 3" labelSize={26} at={cue(1, 1.0)} outAt={p2} />
      <Chip x={960} y={810} text="1–3. Read A, B, C → [C, B, A]" tone="teal" at={cue(1, 0.2)} outAt={p2} />

      {/* Phase 2: Read A again -> [A, C, B] */}
      <Card
        x={450}
        y={540}
        w={290}
        h={200}
        tone="green"
        icon={BookOpen}
        label="Book A"
        sub="Moved to front"
        labelSize={26}
        at={p2 + 3}
        outAt={p3}
        badge={{ kind: 'check', at: cue(2, 1.0) }}
      />
      <Card x={800} y={540} w={290} h={200} tone="teal" icon={BookOpen} label="Book C" sub="Slot 2" labelSize={26} at={p2 + 3} outAt={p3} />
      <Card x={1150} y={540} w={290} h={200} variant="outline" tone="amber" icon={BookOpen} label="Book B" sub="Slot 3" labelSize={26} at={p2 + 3} outAt={p3} />
      <Chip x={960} y={810} text="4. Read Book A again → [A, C, B]" tone="green" at={p2 + 3} outAt={p3} />

      {/* Phase 3: Read D -> [D, A, C], B evicted */}
      <Link from={[1295, 540]} to={[1400, 540]} at={cue(3, 0.5)} tone="red" arrow />
      <Card x={450} y={540} w={290} h={200} tone="green" icon={BookOpen} label="Book D" sub="New entry" labelSize={26} at={p3 + 3} />
      <Card x={800} y={540} w={290} h={200} tone="teal" icon={BookOpen} label="Book A" sub="Slot 2" labelSize={26} at={p3 + 3} />
      <Card x={1150} y={540} w={290} h={200} tone="blue" icon={BookOpen} label="Book C" sub="Slot 3" labelSize={26} at={p3 + 3} />
      <Card
        x={1555}
        y={540}
        w={280}
        h={200}
        variant="outline"
        tone="red"
        icon={BookOpen}
        label="Book B"
        sub="Evicted · LRU"
        labelSize={26}
        at={p3 + 3}
        strikeAt={cue(3, 1.0)}
        badge={{ kind: 'x', at: cue(3, 1.1) }}
      />
      <Chip x={960} y={810} text="5. Read Book D → Book B evicted" tone="amber" at={p3 + 3} />
    </>
  );
};

// 7. Configuring Redis maxmemory and approximated LRU.
const ConfiguringRedisLru: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={280} text="redis.conf · maxmemory 16gb" tone="slate" at={cue(0, 0.1)} />
      <Card
        x={560}
        y={490}
        w={580}
        h={180}
        variant="outline"
        tone="teal"
        icon={Layers}
        label="allkeys-lru"
        sub="Pure cache instances"
        labelSize={27}
        at={cue(0, 0.4)}
        badge={{ kind: 'check', at: cue(0, 1.8) }}
      />
      <Card
        x={1360}
        y={490}
        w={580}
        h={180}
        variant="outline"
        tone="blue"
        icon={ShieldCheck}
        label="volatile-lru"
        sub="Protects non-expiring keys"
        labelSize={27}
        at={cue(1, 0.2)}
        badge={{ kind: 'check', at: cue(1, 1.8) }}
      />
      <Card
        x={960}
        y={790}
        w={1200}
        h={180}
        variant="outline"
        tone="green"
        icon={HardDrive}
        label="Approximated LRU"
        sub="Samples 5 random keys by default · Drops oldest · Avoids huge linked list"
        labelSize={26}
        at={cue(2, 0.2)}
      />
    </>
  );
};

// 8. Cache stampedes (thundering herds).
const CacheStampede: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[595, 445]} to={[745, 445]} at={cue(1, 0.8)} tone="amber" arrow />
      <Link from={[1175, 445]} to={[1330, 445]} at={cue(3, 0.2)} tone="red" arrow packetEvery={6} packetDur={10} />
      <Card
        x={370}
        y={445}
        w={450}
        h={170}
        tone="amber"
        icon={BookOpen}
        label="Front-page bestseller"
        sub="5,000 reads/s · Expires 2:00 p.m."
        labelSize={24}
        at={cue(1, 0.1)}
      />
      <Card
        x={960}
        y={445}
        w={430}
        h={170}
        variant="outline"
        tone="red"
        icon={Clock}
        label="Redis cache"
        sub="Key expired · 50 ms window"
        labelSize={25}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(2, 1.2) }}
      />
      <Card
        x={1550}
        y={445}
        w={440}
        h={170}
        tone="blue"
        icon={Database}
        label="PostgreSQL"
        sub="Identical SQL flood"
        labelSize={26}
        at={cue(0, 0.4)}
        alertAt={cue(3, 1.2)}
      />
      <Counter x={960} y={795} from={1} to={250} at={cue(3, 0.5)} dur={45} label="Identical SQL queries in 50 ms" tone="red" w={640} size={108} />
    </>
  );
};

// 9. Defense 1: Mutex locking (single-flight).
const MutexLocking: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[410, 540]} to={[515, 540]} at={cue(1, 0.1)} tone="slate" arrow />
      <Link from={[885, 510]} to={[1005, 385]} at={cue(1, 1.3)} tone="green" arrow />
      <Link from={[885, 570]} to={[1005, 700]} at={cue(3, 0.1)} tone="amber" arrow />
      <Link from={[1395, 385]} to={[1495, 385]} at={cue(2, 0.1)} tone="blue" arrow />
      <Card x={250} y={540} w={320} h={160} tone="slate" icon={Users} label="250 missed reads" sub="Hot key expired" labelSize={22} at={cue(0, 0.2)} />
      <Card x={700} y={540} w={370} h={165} tone="teal" icon={Lock} label="Redis lock" sub="SET lock:book:42 1 NX EX 5" labelSize={24} at={cue(1, 0.2)} />
      <Card
        x={1200}
        y={385}
        w={390}
        h={155}
        variant="outline"
        tone="green"
        icon={Zap}
        label="1 winning request"
        sub="Queries DB & refills Redis"
        labelSize={23}
        at={cue(1, 1.5)}
      />
      <Card
        x={1665}
        y={385}
        w={340}
        h={155}
        tone="blue"
        icon={Database}
        label="PostgreSQL"
        sub="1 query, not 250"
        labelSize={24}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 1.4) }}
      />
      <Card
        x={1200}
        y={700}
        w={390}
        h={155}
        variant="outline"
        tone="amber"
        icon={Clock}
        label="249 waiting requests"
        sub="Pause 50 ms & retry Redis"
        labelSize={22}
        at={cue(3, 0.2)}
      />
      <Chip x={960} y={895} text="Always set EX timeout so crashed workers never lock forever" tone="teal" size={22} at={cue(3, 1.8)} />
    </>
  );
};

// 10. Defense 2: Probabilistic early expiration / background refresh.
const EarlyBackgroundRefresh: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={370} y={310} caps size={20} tone="slate" w={300} at={cue(0, 0.2)}>
        TTL remaining
      </Label>
      <Bar x={530} y={310} w={760} h={34} tone="green" at={cue(0, 0.4)} dur={45} />
      <Chip x={1520} y={310} text="Refresh before 0" tone="green" size={22} at={cue(1, 0.4)} />

      <Link from={[540, 560]} to={[740, 560]} at={cue(1, 0.6)} tone="green" arrow label="Reset TTL" />
      <Link from={[1380, 560]} to={[1180, 560]} at={cue(2, 0.1)} tone="cyan" arrow label="Always hit" />
      <Card x={340} y={560} w={400} h={175} tone="teal" icon={RefreshCw} label="Background worker" sub="Refreshes hot key early" labelSize={24} at={cue(1, 0.1)} />
      <Card
        x={960}
        y={560}
        w={440}
        h={185}
        variant="outline"
        tone="green"
        icon={Flame}
        label="Redis hot key"
        sub="Stays warm · Never hits 0"
        labelSize={25}
        at={cue(0, 0.5)}
        badge={{ kind: 'check', at: cue(1, 2.2) }}
      />
      <Card x={1580} y={560} w={400} h={175} tone="cyan" icon={Users} label="Readers" sub="Never see expired key" labelSize={25} at={cue(2, 0.1)} />
      <Chip x={960} y={820} text="Probabilistic early expiration · Zero stampedes" tone="green" at={cue(0, 1.4)} />
    </>
  );
};

// 11. The tiny-TTL myth.
const TinyTtlMyth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={285} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={380}
        w={980}
        h={115}
        variant="outline"
        tone="slate"
        label="“A 5-second TTL keeps data fresher with no downside”"
        labelSize={24}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.2)}
      />
      <Card
        x={560}
        y={685}
        w={620}
        h={205}
        variant="outline"
        tone="amber"
        icon={TriangleAlert}
        label="5-second TTL on hot key"
        sub="12 misses & stampede risks / min"
        labelSize={24}
        at={cue(1, 0.4)}
        alertAt={cue(1, 1.6)}
        badge={{ kind: 'x', at: cue(1, 2.0) }}
      />
      <Card
        x={1360}
        y={685}
        w={620}
        h={205}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Longer TTL + DEL + mutex"
        sub="Explicit DEL on writes · Mutex lock on misses"
        labelSize={24}
        at={cue(2, 0.3)}
        badge={{ kind: 'check', at: cue(2, 2.2) }}
      />
    </>
  );
};

// 12. Common cache invalidation mistakes.
const CommonMistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 390, bad: 'Identical batch TTLs', fix: 'Add random jitter to spread expiry', tone: 'green', at: cue(1, 0.2), xAt: cue(1, 1.5), fixAt: cue(1, 2.2) },
    { y: 590, bad: 'allkeys-lru on shared Redis', fix: 'Use volatile-lru or separate instance', tone: 'green', at: cue(2, 0.2), xAt: cue(2, 1.4), fixAt: cue(2, 2.0) },
    { y: 790, bad: 'Mutex lock with no timeout', fix: 'Crashed worker hangs every reader', tone: 'amber', at: cue(3, 0.2), xAt: cue(3, 1.4), fixAt: cue(3, 2.2) },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[790, r.y]} to={[990, r.y]} at={r.fixAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.bad} x={500} y={r.y} w={580} h={135} variant="outline" tone="red" label={r.bad} labelSize={23} at={r.at} badge={{ kind: 'x', at: r.xAt }} />
      ))}
      {rows.map((r) => (
        <Card key={r.fix} x={1350} y={r.y} w={720} h={135} variant="outline" tone={r.tone} label={r.fix} labelSize={23} at={r.fixAt} />
      ))}
    </>
  );
};

// 13. Close: foundations done, next Design Workshop.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['TTL + random jitter', 'LRU / LFU + volatile-lru', 'Mutex locks (SET NX EX) or early refresh'];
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
              top: 330 + i * 92,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 33,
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
      <Card x={960} y={790} w={1160} h={140} variant="outline" icon={ArrowRight} label="Next · 6.4 Workshop: scaling the bookstore catalog" labelSize={25} at={cue(1, 0.6)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.4)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: the lesson's mutex lock stampede defense. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1520, 330]} to={[1520, 470]} at={-1} tone="slate" arrow />
    <Link from={[1520, 610]} to={[1520, 750]} at={-1} tone="slate" arrow />
    <Card x={1520} y={260} w={450} h={140} tone="amber" icon={Users} label="250 missed reads" sub="Hot key expired" labelSize={25} at={-1} />
    <Card x={1520} y={540} w={450} h={140} tone="teal" icon={Lock} label="Redis mutex lock" sub="1 winner · 249 wait" labelSize={25} at={-1} />
    <Card
      x={1520}
      y={820}
      w={450}
      h={140}
      tone="blue"
      icon={Database}
      label="PostgreSQL"
      sub="1 query (not 250)"
      labelSize={25}
      at={-1}
      badge={{ kind: 'check', at: 0 }}
    />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 6.3', title: 'Cache ==eviction== & TTL', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 11.2 },
  { Scene: TtlExpiration, still: 12.0 },
  { Scene: TtlJitter, still: 15.8 },
  { Scene: LruVsLfu, still: 14.0 },
  { Scene: FifoAndNoeviction, still: 13.0 },
  { Scene: LruTrace, still: 11.8 },
  { Scene: ConfiguringRedisLru, still: 12.8 },
  { Scene: CacheStampede, still: 15.6 },
  { Scene: MutexLocking, still: 14.8 },
  { Scene: EarlyBackgroundRefresh, still: 11.8 },
  { Scene: TinyTtlMyth, still: 13.6 },
  { Scene: CommonMistakes, still: 14.8 },
  { Scene: Close, still: 11.4 },
];
