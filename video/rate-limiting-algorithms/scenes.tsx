// Scenes for lesson 12.2, "Rate limiting algorithms". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  ArrowRight,
  Ban,
  Bot,
  Calculator,
  Check,
  Clock,
  Code2,
  Coins,
  Database,
  Droplets,
  Gauge,
  Layers,
  ListOrdered,
  MousePointerClick,
  Sliders,
  TriangleAlert,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: 100 req/min behaves differently for idle reader burst vs bot window-edge doubling.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={270} icon={Gauge} text="Search API cap: 100 requests / minute" tone="teal" at={cue(0, 0.1)} />
      <Card
        x={530}
        y={565}
        w={640}
        h={280}
        variant="outline"
        tone="blue"
        icon={MousePointerClick}
        label="Idle 50s → 10 quick clicks"
        sub="Legitimate reader burst — should it pass?"
        labelSize={24}
        at={cue(1, 0.1)}
      />
      <Card
        x={1390}
        y={565}
        w={640}
        h={280}
        variant="outline"
        tone="red"
        icon={Bot}
        label="12:00:59 (100) + 12:01:01 (100)"
        sub="200 bot requests across minute edge!"
        labelSize={23}
        at={cue(2, 0.1)}
        badge={{ kind: 'warn', at: cue(3, 0.1) }}
      />
    </>
  );
};

// 2. Token Bucket: Capacity B, refill R/s, spend 1 token or HTTP 429.
const TokenBucketScene: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[485, 510]} to={[765, 510]} at={cue(1, 0.1)} tone="teal" arrow label="Spend 1 token" packetEvery={18} packetDur={14} />
      <Link from={[1165, 470]} to={[1385, 385]} at={cue(1, 0.4)} tone="green" arrow label="Has token" />
      <Link from={[1165, 550]} to={[1385, 635]} at={cue(1, 0.6)} tone="red" arrow label="Empty" />

      <Card x={315} y={510} w={340} h={175} variant="outline" tone="blue" icon={Zap} label="Request" sub="Burst up to B" labelSize={22} at={cue(0, 0.1)} />
      <Card x={965} y={510} w={400} h={195} tone="teal" icon={Coins} label="Token bucket" sub="Max B · Refill +R/sec" labelSize={23} at={cue(0, 0.3)} />
      <Card x={1580} y={385} w={390} h={155} variant="outline" tone="green" icon={Check} label="Allowed" sub="Token − 1" labelSize={22} at={cue(1, 0.5)} badge={{ kind: 'check', at: cue(1, 0.8) }} />
      <Card x={1580} y={635} w={390} h={155} variant="outline" tone="red" icon={Ban} label="HTTP 429" sub="Wait for refill" labelSize={22} at={cue(1, 0.7)} badge={{ kind: 'x', at: cue(2, 0.1) }} />
      <Chip x={960} y={825} text="2 numbers per client · Standard for web APIs (AWS, Stripe)" tone="teal" at={cue(2, 0.2)} />
    </>
  );
};

// 3. Leaky Bucket: Fixed FIFO queue draining at strictly constant outflow rate R.
const LeakyBucketScene: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[485, 510]} to={[765, 510]} at={cue(0, 0.3)} tone="blue" arrow label="Bursty input" packetEvery={14} packetDur={12} />
      <Link from={[1165, 510]} to={[1415, 510]} at={cue(1, 0.1)} tone="green" arrow label="Constant rate R" packetEvery={28} packetDur={16} />
      <Link from={[965, 610]} to={[965, 720]} at={cue(2, 0.1)} tone="red" dashed arrow />

      <Card x={315} y={510} w={340} h={175} variant="outline" tone="blue" icon={Activity} label="Bursty traffic" sub="Spikes arrive" labelSize={22} at={cue(0, 0.1)} />
      <Card x={965} y={510} w={400} h={195} variant="outline" tone="teal" icon={ListOrdered} label="FIFO queue (size B)" sub="Fixed buffer" labelSize={22} at={cue(0, 0.4)} />
      <Card x={1605} y={510} w={380} h={175} tone="green" icon={Droplets} label="Steady outflow R" sub="Protects writers" labelSize={22} at={cue(1, 0.2)} />
      <Card x={965} y={805} w={360} h={120} variant="outline" tone="red" icon={Ban} label="Queue full → drop" labelSize={20} at={cue(2, 0.2)} badge={{ kind: 'x', at: cue(2, 0.5) }} />
      <Chip x={1605} y={775} text="Queuing adds variable latency" tone="amber" at={cue(3, 0.2)} size={21} />
    </>
  );
};

// 4. Fixed Window Counter: 100 at 12:00:59 + 100 at 12:01:01 = 200 in 2 seconds!
const FixedWindowScene: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={560}
        y={470}
        w={560}
        h={230}
        variant="outline"
        tone="amber"
        icon={Clock}
        label="Window 12:00"
        sub="100 req at 12:00:59 (Cap: 100)"
        labelSize={24}
        at={cue(0, 0.2)}
      />
      <Card
        x={1360}
        y={470}
        w={560}
        h={230}
        variant="outline"
        tone="amber"
        icon={Clock}
        label="Window 12:01"
        sub="100 req at 12:01:01 (Cap: 100)"
        labelSize={24}
        at={cue(2, 0.1)}
      />
      <Card
        x={960}
        y={775}
        w={900}
        h={165}
        tone="red"
        icon={TriangleAlert}
        label="200 requests pass in 2 seconds!"
        sub="Boundary burst bug · Double the 100/min limit"
        labelSize={24}
        at={cue(3, 0.1)}
        alertAt={cue(3, 0.3)}
        badge={{ kind: 'x', at: cue(3, 0.5) }}
      />
    </>
  );
};

// 5. Sliding Window Log: sorted set of timestamps, drop > 60s old, 100% exact, high memory.
const SlidingLogScene: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[535, 490]} to={[765, 490]} at={cue(1, 0.1)} tone="teal" arrow label="Drop > 60s old" />
      <Link from={[1185, 490]} to={[1405, 490]} at={cue(1, 0.5)} tone="green" arrow label="Count rest" />

      <Card x={335} y={490} w={400} h={195} variant="outline" tone="blue" icon={ListOrdered} label="Sorted timestamp log" sub="t1 · t2 · t3 ... tN" labelSize={22} at={cue(0, 0.1)} />
      <Card x={975} y={490} w={420} h={195} variant="outline" tone="teal" icon={Clock} label="Rolling 60s window" sub="Prune expired entries" labelSize={22} at={cue(1, 0.2)} />
      <Card x={1605} y={490} w={400} h={195} tone="green" icon={Check} label="100% Exact" sub="Zero boundary bursts" labelSize={23} at={cue(2, 0.1)} badge={{ kind: 'check', at: cue(2, 0.4) }} />
      <Chip x={960} y={785} icon={TriangleAlert} text="High memory cost: O(N) timestamps stored per user" tone="amber" at={cue(2, 0.3)} />
    </>
  );
};

// 6. Sliding Window Counter: 2 integers per client + weighted rolling 60s estimate.
const SlidingCounterScene: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[545, 420]} to={[815, 515]} at={cue(2, 0.1)} tone="teal" arrow />
      <Link from={[545, 650]} to={[815, 555]} at={cue(2, 0.1)} tone="teal" arrow />
      <Link from={[1255, 535]} to={[1425, 535]} at={cue(2, 0.4)} tone="green" arrow />

      <Card x={355} y={420} w={380} h={160} variant="outline" tone="blue" icon={Database} label="Previous window" sub="1 integer counter" labelSize={22} at={cue(1, 0.1)} />
      <Card x={355} y={650} w={380} h={160} variant="outline" tone="teal" icon={Database} label="Current window" sub="1 integer counter" labelSize={22} at={cue(1, 0.4)} />
      <Card x={1035} y={535} w={440} h={200} variant="outline" tone="teal" icon={Calculator} label="Weighted overlap" sub="Rolling 60s estimate" labelSize={23} at={cue(2, 0.2)} />
      <Card x={1625} y={535} w={400} h={200} tone="green" icon={Check} label="Tiny + smooth" sub="Only 2 integers / client" labelSize={23} at={cue(2, 0.5)} badge={{ kind: 'check', at: cue(2, 0.8) }} />
    </>
  );
};

// 7. Worked example: cap 100/min, prev 80, curr 30, 18s elapsed -> 80 * 0.70 + 30 = 86 (allowed).
const WorkedExample: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const boxO = ease(frame, cue(0, 0.2), 10);
  const stepO = ease(frame, cue(2, 0.1), 10);
  const resO = ease(frame, cue(3, 0.2), 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 280,
          top: 295,
          width: 1360,
          borderRadius: 22,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '32px 46px',
          fontFamily: FONT.mono,
          fontSize: 28,
          lineHeight: 1.65,
          color: '#e2e8f0',
          opacity: boxO,
          boxShadow: `0 0 28px ${alpha(theme.tones.teal, 18)}`,
        }}
      >
        <div style={{ color: theme.tones.teal, fontWeight: 700, fontFamily: FONT.sans, fontSize: 20, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
          Limit: 100 / min · Prev: 80 · Curr: 30 · Elapsed: 18s (30%)
        </div>
        <div style={{ opacity: stepO }}>
          Overlap with previous minute = <span style={{ color: theme.tones.amber }}>70%</span> (0.70)
        </div>
        <div style={{ opacity: resO, marginTop: 10, fontSize: 32, fontWeight: 700 }}>
          Estimated = 80 × 0.70 + 30 = 56 + 30 = <span style={{ color: theme.tones.green }}>86</span>{' '}
          <span style={{ color: theme.tones.green, fontSize: 24 }}>(≤ 100 → ALLOWED)</span>
        </div>
      </div>
      <Chip x={960} y={810} text="High-scale edge rate limiting (Cloudflare)" tone="green" at={cue(3, 0.5)} />
    </>
  );
};

// 8. Myth vs fact: Lazy Token Bucket without background setInterval timers.
const MythLazyTimers: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={355}
        w={1040}
        h={100}
        variant="outline"
        tone="slate"
        label="“Run a background setInterval timer for all 10M users”"
        labelSize={22}
        at={cue(0, 0.3)}
        strikeAt={cue(2, 0.1)}
      />
      <Link from={[550, 625]} to={[760, 625]} at={cue(3, 0.1)} tone="teal" arrow />
      <Link from={[1190, 625]} to={[1380, 625]} at={cue(4, 0.1)} tone="green" arrow />
      <Card x={355} y={625} w={390} h={185} variant="outline" tone="blue" icon={Zap} label="Request arrives" sub="Check nowMs" labelSize={22} at={cue(3, 0.0)} />
      <Card x={975} y={625} w={430} h={185} variant="outline" tone="teal" icon={Calculator} label="Lazy refill math" sub="elapsed × refillPerSec" labelSize={22} at={cue(3, 0.4)} />
      <Card x={1580} y={625} w={400} h={185} tone="green" icon={Check} label="Zero timers" sub="Saves massive CPU" labelSize={23} at={cue(4, 0.2)} badge={{ kind: 'check', at: cue(4, 0.5) }} />
    </>
  );
};

// 9. Walk-through: TokenBucket(capacity = 3, refillPerSec = 1) at t=0 and t=1500ms.
const WalkthroughTokenBucket: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const codeO = ease(frame, cue(0, 0.2), 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 160,
          top: 325,
          width: 780,
          borderRadius: 22,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '26px 34px',
          fontFamily: FONT.mono,
          fontSize: 22,
          lineHeight: 1.6,
          color: '#e2e8f0',
          opacity: codeO,
        }}
      >
        <div style={{ color: theme.tones.teal, fontWeight: 700, fontFamily: FONT.sans, fontSize: 18, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>
          <Code2 size={18} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 8 }} />
          Lazy refill (capacity = 3, refill = 1/s)
        </div>
        <div>elapsed = (nowMs - lastMs) / 1000</div>
        <div>tokens = min(cap, tokens + elapsed * rate)</div>
        <div style={{ color: theme.tones.green }}>if tokens &gt;= 1: tokens -= 1; return true</div>
        <div style={{ color: theme.tones.red }}>else: return false (HTTP 429)</div>
      </div>

      <Card
        x={1365}
        y={400}
        w={740}
        h={155}
        variant="outline"
        tone="teal"
        icon={Zap}
        label="t = 0 ms · 4 requests"
        sub="[true, true, true, false] (burst 3 ok, 4th blocked)"
        labelSize={22}
        at={cue(1, 0.1)}
      />
      <Card
        x={1365}
        y={605}
        w={740}
        h={155}
        variant="outline"
        tone="green"
        icon={Clock}
        label="t = 1,500 ms · +1.5 tokens"
        sub="[true, false] (1 allowed, 2nd blocked)"
        labelSize={22}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.1) }}
      />
      <Chip x={960} y={830} text="O(1) time and O(1) memory per user" tone="green" at={cue(3, 0.2)} />
    </>
  );
};

// 10. Comparison matrix of all 5 algorithms.
const CompareFive: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const rows = [
    { name: 'Token Bucket', mem: '2 numbers', burst: 'Yes (up to B)', bug: 'No', fit: 'General web APIs', tone: theme.tones.teal },
    { name: 'Leaky Bucket', mem: 'Queue size B', burst: 'No (constant)', bug: 'No', fit: 'Steady shaping', tone: theme.tones.blue },
    { name: 'Fixed Window', mem: '1 integer', burst: 'Yes', bug: 'Yes (up to 2×)', tone: theme.tones.red, fit: 'Rough low-stakes' },
    { name: 'Sliding Window Log', mem: 'O(N) timestamps', burst: 'Controlled', bug: 'No (exact)', fit: 'Strict low-volume', tone: theme.tones.amber },
    { name: 'Sliding Counter', mem: '2 integers', burst: 'Controlled', bug: 'Negligible', fit: 'High-scale edge', tone: theme.tones.green },
  ];
  return (
    <div
      style={{
        position: 'absolute',
        left: 170,
        top: 265,
        width: 1580,
        borderRadius: 22,
        border: `2px solid ${alpha(theme.tones.slate, 40)}`,
        background: `color-mix(in srgb, ${theme.tones.slate} 5%, #050708)`,
        padding: '22px 34px',
        fontFamily: FONT.sans,
      }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.5fr 1.1fr 1.1fr 1fr 1.3fr',
          fontSize: 18,
          fontWeight: 700,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: theme.tones.slate,
          paddingBottom: 14,
          borderBottom: `1px solid ${alpha(theme.tones.slate, 30)}`,
        }}
      >
        <div>Algorithm</div>
        <div>Memory</div>
        <div>Bursts?</div>
        <div>2× Bug?</div>
        <div>Best fit</div>
      </div>
      {rows.map((r, i) => {
        const cueIdx = Math.min(3, Math.floor((i * 4) / 5));
        const o = ease(frame, cue(cueIdx, 0.1) + i * 4, 8);
        return (
          <div
            key={r.name}
            style={{
              display: 'grid',
              gridTemplateColumns: '1.5fr 1.1fr 1.1fr 1fr 1.3fr',
              alignItems: 'center',
              padding: '22px 0',
              fontSize: 24,
              borderBottom: i < 4 ? `1px solid ${alpha(theme.tones.slate, 18)}` : undefined,
              opacity: o,
              transform: `translateY(${(1 - o) * 10}px)`,
            }}
          >
            <div style={{ fontWeight: 700, color: r.tone }}>{r.name}</div>
            <div style={{ color: '#e2e8f0', fontFamily: FONT.mono, fontSize: 21 }}>{r.mem}</div>
            <div style={{ color: '#cbd5e1' }}>{r.burst}</div>
            <div style={{ color: r.bug.startsWith('Yes') ? theme.tones.red : '#cbd5e1', fontWeight: r.bug.startsWith('Yes') ? 700 : 500 }}>{r.bug}</div>
            <div style={{ color: '#f8fafc', fontWeight: 600 }}>{r.fit}</div>
          </div>
        );
      })}
    </div>
  );
};

// 11. Mistakes 1 & 2: Fixed Window on bottleneck & Sliding Log at high volume.
const MistakesWindowLog: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={530}
        y={530}
        w={640}
        h={300}
        variant="outline"
        tone="red"
        icon={Clock}
        label="Mistake 1: Fixed Window"
        sub="On tight bottlenecks, bots push 2× peak across minute marks"
        labelSize={24}
        at={cue(1, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.2) }}
      />
      <Card
        x={1390}
        y={530}
        w={640}
        h={300}
        variant="outline"
        tone="amber"
        icon={Database}
        label="Mistake 2: Sliding Log"
        sub="High-volume APIs store millions of timestamps in Redis RAM"
        labelSize={24}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(4, 0.2) }}
      />
    </>
  );
};

// 12. Mistake 3: Token Bucket capacity 1,000 exhausting 100-conn DB pool.
const MistakeOversizedBurst: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        Mistake 3 · Uncapped burst capacity
      </Label>
      <Link from={[640, 540]} to={[1165, 540]} at={cue(1, 0.1)} tone="red" arrow label="1,000-req instant burst" packetEvery={12} packetDur={12} />

      <Card
        x={420}
        y={540}
        w={440}
        h={210}
        variant="outline"
        tone="amber"
        icon={Sliders}
        label="Token Bucket"
        sub="Capacity = 1,000"
        labelSize={24}
        at={cue(0, 0.2)}
      />
      <Card
        x={1435}
        y={540}
        w={540}
        h={210}
        tone="red"
        icon={Database}
        label="100-conn DB pool"
        sub="Exhausted before limiter stops burst!"
        labelSize={24}
        at={cue(2, 0.1)}
        alertAt={cue(2, 0.3)}
        badge={{ kind: 'x', at: cue(2, 0.5) }}
      />
    </>
  );
};

// 13. Close: Recap + next lesson 12.3.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Token Bucket: bursts in O(1) · Leaky Bucket: steady rate',
    'Fixed Window: 2× boundary bug · Sliding Log: high RAM',
    'Sliding Counter: two counters + weighted overlap',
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
              left: 340,
              top: 325 + i * 92,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 30,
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
      <Card x={960} y={785} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 12.3 Distributed rate limiting" labelSize={26} at={cue(1, 0.3)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.2)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: Token Bucket (bursts OK) vs Fixed Window (2× spike) + Sliding Counter. */
const ThumbArt: FC = () => {
  return (
    <>
      <Card x={1440} y={345} w={520} h={145} tone="teal" icon={Coins} label="Token Bucket" sub="Bursts allowed · O(1) memory" labelSize={21} at={-1} badge={{ kind: 'check', at: -1 }} />
      <Card x={1440} y={540} w={520} h={145} variant="outline" tone="red" icon={Clock} label="Fixed Window" sub="2× boundary burst bug" labelSize={21} at={-1} badge={{ kind: 'x', at: -1 }} />
      <Card x={1440} y={735} w={520} h={145} variant="outline" tone="green" icon={Layers} label="Sliding Counter" sub="2 ints + weighted overlap" labelSize={21} at={-1} badge={{ kind: 'check', at: -1 }} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 12.2', title: 'Rate limiting ==algorithms==', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 13.5 },
  { Scene: TokenBucketScene, still: 12.6 },
  { Scene: LeakyBucketScene, still: 12.4 },
  { Scene: FixedWindowScene, still: 12.8 },
  { Scene: SlidingLogScene, still: 12.6 },
  { Scene: SlidingCounterScene, still: 11.8 },
  { Scene: WorkedExample, still: 14.8 },
  { Scene: MythLazyTimers, still: 15.2 },
  { Scene: WalkthroughTokenBucket, still: 15.1 },
  { Scene: CompareFive, still: 12.6 },
  { Scene: MistakesWindowLog, still: 14.0 },
  { Scene: MistakeOversizedBurst, still: 12.8 },
  { Scene: Close, still: 13.0 },
];
