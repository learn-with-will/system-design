// Scenes for lesson 6.2, "Cache reading and writing patterns". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  BookOpen,
  Check,
  Database,
  Flame,
  Layers,
  Receipt,
  RefreshCw,
  Server,
  ShieldCheck,
  ShoppingCart,
  Trash2,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: two copies, two practical questions.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[800, 445]} to={[560, 620]} at={cue(0, 1.0)} tone="green" width={3} arrow />
      <Link from={[1120, 445]} to={[1360, 620]} at={cue(0, 1.8)} tone="blue" width={3} arrow />
      <Card x={960} y={370} w={460} h={150} icon={Server} label="BookShelf app" sub="Book lives in two stores" labelSize={26} at={cue(0, 0.0)} />
      <Card x={560} y={705} w={440} h={165} variant="outline" tone="green" icon={Zap} label="Redis cache" sub="Fast memory" labelSize={25} at={cue(0, 1.1)} />
      <Card x={1360} y={705} w={440} h={165} variant="outline" tone="blue" icon={Database} label="PostgreSQL" sub="Source of truth" labelSize={25} at={cue(0, 1.9)} />
      <Chip x={560} y={880} text="Missing on read?" tone="amber" at={cue(1, 0.4)} />
      <Chip x={1360} y={880} text="Price update sync?" tone="teal" at={cue(2, 0.4)} />
    </>
  );
};

// 2. Cache-Aside reads: check cache first, query DB on miss, stay resilient.
const CacheAsideReads: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[790, 445]} to={[560, 625]} at={cue(1, 0.2)} tone="green" arrow />
      <Link from={[1130, 445]} to={[1360, 625]} at={cue(2, 0.2)} tone="blue" arrow />
      <Card
        x={960}
        y={370}
        w={500}
        h={150}
        icon={Server}
        label="BookShelf app"
        sub="Lazy-loading Cache-Aside"
        labelSize={26}
        at={cue(0, 0.2)}
        badge={{ kind: 'check', at: cue(3, 1.4) }}
      />
      <Card x={560} y={710} w={480} h={165} variant="outline" tone="green" icon={Zap} label="Redis cache" sub="Check first · Write back on miss" labelSize={24} at={cue(1, 0.4)} />
      <Card x={1360} y={710} w={480} h={165} variant="outline" tone="blue" icon={Database} label="PostgreSQL" sub="Query on miss · Fallback if down" labelSize={24} at={cue(2, 0.4)} />
      <Chip x={960} y={900} text="App stays resilient if Redis fails" tone="teal" icon={ShieldCheck} at={cue(3, 0.6)} />
    </>
  );
};

// 3. Stepping through a Cache-Aside miss for book #42.
const CacheAsideMiss: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link
        from={[800, 465]}
        to={[435, 465]}
        at={cue(1, 0.2)}
        tone="amber"
        arrow
        label="GET book:42 → null"
        labelSide="above"
        packetAt={cue(1, 0.4)}
        packetDur={14}
      />
      <Link
        from={[1120, 535]}
        to={[1485, 535]}
        at={cue(2, 0.2)}
        tone="blue"
        arrow
        label="SELECT id = 42 → $24.00"
        labelSide="above"
        packetAt={cue(2, 0.5)}
        packetDur={16}
      />
      <Link
        from={[800, 605]}
        to={[435, 605]}
        at={cue(3, 0.2)}
        tone="green"
        arrow
        label="SET book:42 EX 3600"
        labelSide="below"
        packetAt={cue(3, 0.6)}
        packetDur={16}
      />
      <Card x={275} y={535} w={320} h={230} variant="outline" tone="green" icon={Zap} label="Redis cache" sub="Miss → Then cached" labelSize={24} at={cue(0, 0.2)} />
      <Card x={960} y={535} w={320} h={230} tone="teal" icon={Server} label="BookShelf app" sub="Book #42" labelSize={25} at={cue(0, 0.1)} />
      <Card x={1645} y={535} w={320} h={230} variant="outline" tone="blue" icon={Database} label="PostgreSQL" sub="Fresh book row" labelSize={24} at={cue(0, 0.3)} />
      <Chip x={960} y={840} text="1-hour TTL · Next reader gets a fast hit" tone="green" at={cue(3, 1.4)} />
    </>
  );
};

// 4. Cache hits and Read-Through caching.
const ReadThroughCompare: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={520}
        y={490}
        w={680}
        h={270}
        variant="outline"
        tone="teal"
        icon={Zap}
        label="Cache-Aside"
        sub="< 1 ms Redis hit · Pre-built JSON · Smooth DB fallback"
        labelSize={28}
        at={cue(0, 0.2)}
        badge={{ kind: 'check', at: cue(0, 2.2) }}
      />
      <Card
        x={1400}
        y={490}
        w={680}
        h={270}
        variant="outline"
        tone="blue"
        icon={Layers}
        label="Read-Through"
        sub="App talks only to cache · Plugin queries DB"
        labelSize={28}
        at={cue(1, 0.2)}
      />
      <Chip x={520} y={760} text="Full app control" tone="green" at={cue(0, 3.0)} />
      <Chip x={1400} y={760} text="Couples cache to DB tables" tone="amber" at={cue(2, 1.2)} />
    </>
  );
};

// 5. Write patterns overview: speed vs freshness and crash safety.
const WriteOverview: FC = () => {
  const { cue } = useScene();
  const patterns = [
    { x: 400, label: 'Write-Through', sub: 'Cache + DB together', tone: 'blue', at: cue(2, 0.2) },
    { x: 960, label: 'Write-Around', sub: 'DB only + delete key', tone: 'green', at: cue(2, 1.2) },
    { x: 1520, label: 'Write-Back', sub: 'RAM first, async flush', tone: 'amber', at: cue(3, 0.1) },
  ] as const;
  return (
    <>
      {patterns.map((p) => (
        <Link key={p.label} from={[960, 455]} to={[p.x, 645]} at={p.at - 4} tone={p.tone} width={3} arrow />
      ))}
      <Card x={960} y={380} w={600} h={150} icon={RefreshCw} label="Write patterns" sub="Speed · Freshness · Crash safety" labelSize={26} at={cue(1, 0.2)} />
      {patterns.map((p) => (
        <Card key={p.label} x={p.x} y={730} w={470} h={170} variant="outline" tone={p.tone} label={p.label} sub={p.sub} labelSize={25} at={p.at} />
      ))}
    </>
  );
};

// 6. Write-Through: synchronous write to both cache and DB.
const WriteThrough: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[620, 460]} to={[1160, 360]} at={cue(0, 0.8)} tone="green" arrow label="Sync write" labelSide="above" packetAt={cue(0, 1.0)} packetDur={16} />
      <Link from={[620, 540]} to={[1160, 640]} at={cue(1, 0.1)} tone="blue" arrow label="Sync write" labelSide="below" packetAt={cue(1, 0.3)} packetDur={16} />
      <Card x={420} y={500} w={400} h={190} tone="teal" icon={Server} label="BookShelf app" sub="Waits for both writes" labelSize={25} at={cue(0, 0.2)} />
      <Card x={1410} y={360} w={500} h={155} variant="outline" tone="green" icon={Zap} label="Redis cache" sub="Updated synchronously" labelSize={24} at={cue(0, 1.0)} />
      <Card x={1410} y={640} w={500} h={155} variant="outline" tone="blue" icon={Database} label="PostgreSQL" sub="Saved before success" labelSize={24} at={cue(1, 0.2)} />
      <Chip x={400} y={845} text="Slower · Two writes" tone="amber" size={23} at={cue(2, 0.2)} />
      <Chip x={960} y={845} text="Very low stale risk" tone="green" size={23} at={cue(3, 0.1)} />
      <Chip x={1520} y={845} text="No crash data loss" tone="blue" size={23} at={cue(3, 1.6)} />
    </>
  );
};

// 7. Write-Around: write DB, delete stale key, avoid wasting RAM.
const WriteAround: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[610, 465]} to={[1150, 370]} at={cue(0, 0.8)} tone="blue" arrow label="Write straight to DB" labelSide="above" packetAt={cue(0, 1.0)} packetDur={15} />
      <Link from={[610, 545]} to={[1150, 650]} at={cue(0, 2.5)} tone="amber" dashed arrow label="DEL stale cache key" labelSide="below" />
      <Card x={410} y={505} w={400} h={190} tone="teal" icon={Server} label="BookShelf app" sub="Skips cache on write" labelSize={25} at={cue(0, 0.2)} />
      <Card
        x={1410}
        y={370}
        w={520}
        h={160}
        variant="outline"
        tone="blue"
        icon={Database}
        label="PostgreSQL"
        sub="Saved safely on disk"
        labelSize={25}
        at={cue(0, 1.0)}
        badge={{ kind: 'check', at: cue(0, 2.0) }}
      />
      <Card x={1410} y={650} w={520} h={160} variant="outline" tone="slate" icon={Zap} label="Redis cache" sub="Fills only on future reads" labelSize={25} at={cue(1, 0.1)} />
      <Chip x={960} y={860} text="Avoids wasting RAM · Old receipts" tone="green" icon={Receipt} at={cue(2, 1.2)} />
    </>
  );
};

// 8. Write-Back: RAM speed vs crash data loss.
const WriteBack: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[530, 440]} to={[760, 440]} at={cue(0, 0.5)} tone="amber" arrow label="RAM write" labelSide="above" packetAt={cue(0, 0.7)} packetDur={12} />
      <Link from={[1160, 440]} to={[1410, 440]} at={cue(1, 0.1)} tone="slate" dashed arrow label="Async flush" labelSide="above" packetEvery={16} packetDur={14} />
      <Card x={350} y={440} w={360} h={165} tone="teal" icon={Server} label="BookShelf app" sub="Fastest write" labelSize={24} at={cue(0, 0.1)} />
      <Card x={960} y={440} w={400} h={165} tone="amber" icon={Zap} label="Redis cache" sub="RAM speed" labelSize={25} at={cue(0, 0.8)} />
      <Card x={1590} y={440} w={360} h={165} variant="outline" tone="blue" icon={Database} label="PostgreSQL" sub="Batched updates" labelSize={24} at={cue(1, 0.4)} />
      <Card
        x={580}
        y={765}
        w={560}
        h={165}
        variant="outline"
        tone="green"
        icon={BookOpen}
        label="Page view counters"
        sub="Losing a few seconds on crash is fine"
        labelSize={24}
        at={cue(2, 0.6)}
        badge={{ kind: 'check', at: cue(3, 0.8) }}
      />
      <Card
        x={1340}
        y={765}
        w={560}
        h={165}
        variant="outline"
        tone="red"
        icon={ShoppingCart}
        label="Paid BookShelf orders"
        sub="Unflushed RAM lost on crash"
        labelSize={24}
        at={cue(4, 0.2)}
        alertAt={cue(4, 1.0)}
        badge={{ kind: 'x', at: cue(4, 1.5) }}
      />
    </>
  );
};

// 9. Myth: delete vs overwrite on price update.
const DeleteVsOverwrite: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={275} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={365}
        w={860}
        h={110}
        variant="outline"
        tone="slate"
        label="“Overwrite Redis with SET on price update”"
        labelSize={25}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.1)}
      />
      <Card
        x={570}
        y={670}
        w={640}
        h={210}
        variant="outline"
        tone="amber"
        icon={RefreshCw}
        label="Racing SET updates"
        sub="Older update finishes second → Stale price"
        labelSize={25}
        at={cue(2, 0.1)}
        alertAt={cue(3, 1.0)}
        badge={{ kind: 'x', at: cue(3, 1.6) }}
      />
      <Card
        x={1350}
        y={670}
        w={640}
        h={210}
        variant="outline"
        tone="green"
        icon={Trash2}
        label="DEL book:42"
        sub="Next read reloads true value from PostgreSQL"
        labelSize={26}
        at={cue(1, 0.4)}
        badge={{ kind: 'check', at: cue(1, 1.2) }}
      />
    </>
  );
};

// 10. Update DB first, then delete Redis.
const UpdateDbFirst: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={345} y={320} caps size={20} tone="green" at={cue(0, 0.1)}>
        Safe order
      </Label>
      <Link from={[800, 440]} to={[1120, 440]} at={cue(1, 0.1)} tone="green" arrow label="Then" labelSide="above" />
      <Card x={540} y={440} w={520} h={150} tone="blue" icon={Database} label="1. Update PostgreSQL" sub="Source of truth first" labelSize={24} at={cue(0, 0.2)} />
      <Card
        x={1380}
        y={440}
        w={520}
        h={150}
        variant="outline"
        tone="green"
        icon={Trash2}
        label="2. DEL Redis key"
        sub="Next read reloads cleanly"
        labelSize={24}
        at={cue(1, 0.2)}
        badge={{ kind: 'check', at: cue(1, 1.6) }}
      />
      <Label x={255} y={635} caps size={20} tone="red" at={cue(2, 0.1)}>
        Race window
      </Label>
      <Link from={[555, 760]} to={[715, 760]} at={cue(2, 1.0)} tone="amber" arrow />
      <Link from={[1205, 760]} to={[1365, 760]} at={cue(3, 1.2)} tone="red" arrow />
      <Card x={365} y={760} w={380} h={150} variant="outline" tone="amber" icon={Trash2} label="DEL Redis first" labelSize={23} at={cue(2, 0.3)} />
      <Card
        x={960}
        y={760}
        w={490}
        h={150}
        variant="outline"
        tone="red"
        icon={Zap}
        label="Reader caches old price"
        sub="Arrives between DEL & UPDATE"
        labelSize={23}
        at={cue(3, 0.2)}
        alertAt={cue(3, 1.2)}
        badge={{ kind: 'x', at: cue(3, 1.8) }}
      />
      <Card x={1555} y={760} w={380} h={150} variant="outline" tone="slate" icon={Database} label="Update DB" labelSize={23} at={cue(3, 1.3)} />
    </>
  );
};

// 11. Cold caches and cache warming.
const ColdCacheWarming: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[830, 425]} to={[1090, 425]} at={cue(1, 0.6)} tone="red" arrow label="All miss at once" labelSide="above" packetEvery={8} packetDur={12} />
      <Card x={560} y={425} w={540} h={160} variant="outline" tone="amber" icon={Zap} label="Cold Redis cache" sub="Empty memory on boot" labelSize={24} at={cue(0, 0.2)} />
      <Card
        x={1360}
        y={425}
        w={540}
        h={160}
        variant="outline"
        tone="blue"
        icon={Database}
        label="PostgreSQL flooded"
        sub="First wave hits DB"
        labelSize={24}
        at={cue(1, 0.6)}
        alertAt={cue(1, 1.6)}
        badge={{ kind: 'x', at: cue(1, 2.2) }}
      />
      <Link from={[830, 710]} to={[1090, 710]} at={cue(3, 0.1)} tone="green" arrow label="Pre-loads" labelSide="above" packetAt={cue(3, 0.2)} packetDur={15} />
      <Card x={560} y={710} w={540} h={160} tone="teal" icon={Flame} label="Cache warming script" sub="Runs ahead of traffic" labelSize={24} at={cue(2, 0.4)} />
      <Card
        x={1360}
        y={710}
        w={540}
        h={160}
        variant="outline"
        tone="green"
        icon={Zap}
        label="Redis warmed"
        sub="Top 20% most popular books"
        labelSize={24}
        at={cue(3, 0.2)}
        badge={{ kind: 'check', at: cue(3, 1.4) }}
      />
      <Chip x={960} y={895} text="Before big sales & cluster swaps" tone="teal" at={cue(2, 0.2)} />
    </>
  );
};

// 12. Common mistakes.
const Mistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 390, bad: 'Write-Back for billing', fix: 'Reboot wipes unflushed writes', tone: 'amber', at: cue(1, 0.2), xAt: cue(1, 1.4), fixAt: cue(1, 2.2) },
    { y: 590, bad: 'DEL before DB update', fix: 'Reader re-caches old price', tone: 'amber', at: cue(2, 0.2), xAt: cue(2, 1.2), fixAt: cue(2, 1.6) },
    { y: 790, bad: 'Skipping cache warming', fix: 'Cold misses flood PostgreSQL', tone: 'green', at: cue(3, 0.2), xAt: cue(3, 1.2), fixAt: cue(3, 1.6) },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[790, r.y]} to={[1000, r.y]} at={r.fixAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.bad} x={510} y={r.y} w={560} h={135} variant="outline" tone="red" label={r.bad} labelSize={23} at={r.at} badge={{ kind: 'x', at: r.xAt }} />
      ))}
      {rows.map((r) => (
        <Card key={r.fix} x={1350} y={r.y} w={700} h={135} variant="outline" tone={r.tone} label={r.fix} labelSize={23} at={r.fixAt} />
      ))}
    </>
  );
};

// 13. Close: recap + next lesson 6.3.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['Cache-Aside for resilient reads', 'Write-Through, Around, or Back', 'Update DB first, then DEL key'];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.25 + i * 0.55), 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 440,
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
      <Card x={960} y={790} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 6.3 Eviction, TTL and cache invalidation" labelSize={26} at={cue(1, 0.5)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(1, 1.3)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: Cache-Aside read & write stack on the right half. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1460, 345]} to={[1460, 465]} at={-1} tone="green" arrow />
    <Link from={[1460, 615]} to={[1460, 735]} at={-1} tone="blue" arrow />
    <Card x={1460} y={270} w={460} h={150} tone="teal" icon={Server} label="BookShelf app" sub="Checks cache first" labelSize={26} at={-1} />
    <Card x={1460} y={540} w={460} h={150} tone="green" icon={Zap} label="Redis cache" sub="Hit < 1 ms · Miss fills" labelSize={26} at={-1} />
    <Card x={1460} y={810} w={460} h={150} tone="blue" icon={Database} label="PostgreSQL" sub="Source of truth" labelSize={26} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 6.2', title: '==Cache== reading & writing', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 10.6 },
  { Scene: CacheAsideReads, still: 13.5 },
  { Scene: CacheAsideMiss, still: 12.6 },
  { Scene: ReadThroughCompare, still: 14.5 },
  { Scene: WriteOverview, still: 12.6 },
  { Scene: WriteThrough, still: 12.2 },
  { Scene: WriteAround, still: 12.4 },
  { Scene: WriteBack, still: 15.2 },
  { Scene: DeleteVsOverwrite, still: 13.8 },
  { Scene: UpdateDbFirst, still: 13.7 },
  { Scene: ColdCacheWarming, still: 12.5 },
  { Scene: Mistakes, still: 13.8 },
  { Scene: Close, still: 10.5 },
];
