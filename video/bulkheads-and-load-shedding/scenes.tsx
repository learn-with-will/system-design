// Scenes for lesson 15.3, "Bulkheads and load shedding". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  ArrowRight,
  Ban,
  Check,
  Clock,
  Cpu,
  Database,
  FileCode2,
  Filter,
  Gauge,
  HeartPulse,
  Layers,
  RefreshCw,
  Server,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  TriangleAlert,
  Users,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: watertight ship bulkheads vs shared 50-connection pool starving Place Order.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={495}
        w={640}
        h={310}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="Shared Pool: 50 Connections"
        sub="Slow Reviews eat all 50 · Place Order queues & times out"
        labelSize={22}
        at={cue(2, 0.1)}
        alertAt={cue(2, 0.8)}
        badge={{ kind: 'x', at: cue(2, 1.1) }}
      />
      <Card
        x={1385}
        y={495}
        w={640}
        h={310}
        variant="outline"
        tone="teal"
        icon={Database}
        label="Orders DB: Idle"
        sub="Healthy capacity starved behind slow Reviews"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'warn', at: cue(3, 0.7) }}
      />
      <Chip
        x={960}
        y={800}
        icon={Layers}
        text="Like watertight hull compartments, bulkheads isolate leaks"
        tone="blue"
        at={cue(0, 0.2)}
      />
    </>
  );
};

// 2. BookShelf bulkhead flow: 60 total slots -> Checkout 40, Reviews 15 (full!), Admin 5.
const BulkheadFlow: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[515, 515]} to={[715, 345]} at={cue(1, 0.0)} tone="green" arrow label="Tier 1" />
      <Link from={[515, 515]} to={[715, 530]} at={cue(1, 0.4)} tone="red" arrow label="Tier 2" />
      <Link from={[515, 515]} to={[715, 715]} at={cue(1, 0.8)} tone="slate" arrow label="Internal" />
      <Link from={[1205, 345]} to={[1385, 345]} at={cue(2, 0.5)} tone="green" arrow packetEvery={22} packetDur={14} />
      <Link from={[1205, 530]} to={[1385, 530]} at={cue(2, 0.1)} tone="red" arrow />

      <Card
        x={320}
        y={515}
        w={390}
        h={250}
        variant="outline"
        tone="blue"
        icon={Server}
        label="API Server"
        sub="60 total slots"
        labelSize={22}
        at={cue(0, 0.1)}
      />
      <Card
        x={960}
        y={345}
        w={490}
        h={155}
        variant="outline"
        tone="green"
        icon={ShoppingCart}
        label="Checkout: 40 Slots"
        sub="Isolated Tier 1 bulkhead"
        labelSize={20}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(2, 1.0) }}
      />
      <Card
        x={960}
        y={530}
        w={490}
        h={155}
        tone="red"
        icon={ShieldAlert}
        label="Reviews: 15 Slots (Full!)"
        sub="Contained Tier 2 bulkhead"
        labelSize={20}
        at={cue(1, 0.5)}
        badge={{ kind: 'x', at: cue(2, 0.3) }}
      />
      <Card
        x={960}
        y={715}
        w={490}
        h={155}
        variant="outline"
        tone="slate"
        icon={Users}
        label="Admin: 5 Slots"
        sub="Internal traffic"
        labelSize={20}
        at={cue(1, 0.9)}
      />
      <Card x={1595} y={345} w={420} h={155} variant="outline" tone="teal" icon={Database} label="Orders DB" sub="Healthy & fast" labelSize={20} at={cue(2, 0.6)} />
      <Card x={1595} y={530} w={420} h={155} variant="outline" tone="red" icon={Database} label="Reviews DB" sub="Stalled · Capped" labelSize={20} at={cue(2, 0.1)} />
    </>
  );
};

// 3. Three bulkhead isolation levels.
const ThreeLevels: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={380}
        y={520}
        w={500}
        h={320}
        variant="outline"
        tone="blue"
        icon={Gauge}
        label="1. Semaphore"
        sub="In-process atomic counter · Node.js, Go, Netty"
        labelSize={22}
        at={cue(1, 0.1)}
      />
      <Card
        x={960}
        y={520}
        w={500}
        h={320}
        variant="outline"
        tone="amber"
        icon={Cpu}
        label="2. Thread / Conn Pool"
        sub="Bounded pools isolate slow blocking I/O"
        labelSize={22}
        at={cue(3, 0.1)}
      />
      <Card
        x={1540}
        y={520}
        w={500}
        h={320}
        variant="outline"
        tone="green"
        icon={Layers}
        label="3. Process / Cell"
        sub="Separate containers, autoscaling & DBs"
        labelSize={22}
        at={cue(4, 0.1)}
        badge={{ kind: 'check', at: cue(5, 0.3) }}
      />
    </>
  );
};

// 4. Resilience4j YAML config card.
const Resilience4jConfig: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const codeO = ease(frame, cue(0, 0.1), 10);
  const hlReviews = frame >= cue(1, 0.0);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 240,
          top: 295,
          width: 1440,
          height: 445,
          borderRadius: 24,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '32px 44px',
          boxSizing: 'border-box',
          fontFamily: FONT.mono,
          fontSize: 27,
          lineHeight: 1.72,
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
            marginBottom: 14,
          }}
        >
          <FileCode2 size={20} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          config/resilience4j.yaml
        </div>
        <div style={{ color: theme.tones.green }}>checkoutService:</div>
        <div>&nbsp;&nbsp;maxConcurrentCalls: 40</div>
        <div>&nbsp;&nbsp;maxWaitDuration: 100ms</div>
        <div
          style={{
            background: hlReviews ? alpha(theme.tones.amber, 16) : 'transparent',
            borderRadius: 8,
            padding: '2px 10px',
            margin: '10px -10px 0',
          }}
        >
          <div style={{ color: theme.tones.red }}>reviewsService:</div>
          <div>&nbsp;&nbsp;maxConcurrentCalls: 15</div>
          <div style={{ color: theme.tones.amber }}>&nbsp;&nbsp;maxWaitDuration: 0ms</div>
        </div>
      </div>
      <Chip
        x={960}
        y={840}
        icon={Zap}
        text="16th review call fails immediately to fallback instead of queueing"
        tone="amber"
        at={cue(2, 0.1)}
      />
    </>
  );
};

// 5. Overload thrashing: 3x capacity -> queues + 100% GC CPU -> goodput drops to zero.
const OverloadThrashing: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[545, 515]} to={[735, 515]} at={cue(1, 0.0)} tone="amber" arrow packetAt={cue(1, 0.2)} packetDur={12} />
      <Link from={[1185, 515]} to={[1375, 515]} at={cue(3, 0.0)} tone="red" arrow packetAt={cue(3, 0.1)} packetDur={12} />

      <Card
        x={330}
        y={515}
        w={430}
        h={250}
        variant="outline"
        tone="blue"
        icon={Activity}
        label="3× Capacity Spike"
        sub="Surprise celebrity book drop"
        labelSize={21}
        at={cue(0, 0.1)}
      />
      <Card
        x={960}
        y={515}
        w={450}
        h={250}
        variant="outline"
        tone="amber"
        icon={Cpu}
        label="Queues + 100% GC CPU"
        sub="Timeouts & retries amplify load"
        labelSize={21}
        at={cue(1, 0.1)}
        badge={{ kind: 'warn', at: cue(2, 0.1) }}
      />
      <Card
        x={1590}
        y={515}
        w={430}
        h={250}
        tone="red"
        icon={ShieldAlert}
        label="Goodput Collapses to 0"
        sub="Zero useful completed work"
        labelSize={21}
        at={cue(3, 0.1)}
        alertAt={cue(3, 0.4)}
        badge={{ kind: 'x', at: cue(3, 0.7) }}
      />
    </>
  );
};

// 6. Load shedding: reject excess low-priority requests early with 503 to protect goodput.
const LoadSheddingIdea: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[515, 515]} to={[715, 515]} at={cue(0, 0.3)} tone="amber" arrow packetEvery={22} packetDur={14} />
      <Link from={[1165, 515]} to={[1345, 395]} at={cue(3, 0.1)} tone="green" arrow packetEvery={24} packetDur={14} />
      <Link from={[1165, 515]} to={[1345, 645]} at={cue(2, 0.1)} tone="red" arrow packetAt={cue(2, 0.3)} packetDur={12} />

      <Card x={320} y={515} w={390} h={235} variant="outline" tone="amber" icon={Activity} label="Excess Demand" sub="Approaching saturation" labelSize={22} at={cue(0, 0.1)} />
      <Card x={940} y={515} w={450} h={235} variant="outline" tone="teal" icon={Filter} label="Load Shedder" sub="Edge priority gate" labelSize={22} at={cue(1, 0.1)} />
      <Card
        x={1580}
        y={390}
        w={470}
        h={190}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Accepted High-Priority"
        sub="Low latency · Peak goodput"
        labelSize={20}
        at={cue(3, 0.2)}
        badge={{ kind: 'check', at: cue(4, 0.3) }}
      />
      <Card
        x={1580}
        y={650}
        w={470}
        h={190}
        tone="red"
        icon={Ban}
        label="503 Service Unavailable"
        sub="Low-priority dropped cheaply"
        labelSize={20}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.7) }}
      />
    </>
  );
};

// 7. Four priority tiers (Google SRE Book).
const PriorityTiers: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const tiers = [
    { name: 'CRITICAL_PLUS', desc: 'Checkout & Payments · Protect ≥ 99.9% success', tone: theme.tones.green, tag: 'KEEP FIRST', at: cue(4, 0.0) },
    { name: 'CRITICAL', desc: 'Catalog & Cart', tone: theme.tones.blue, tag: 'PROTECT', at: cue(3, 0.0) },
    { name: 'SHEDDABLE_PLUS', desc: 'Reviews & Search Autocomplete', tone: theme.tones.amber, tag: 'DROP SECOND', at: cue(2, 0.0) },
    { name: 'SHEDDABLE', desc: 'Analytics Pings & Personalized Recs', tone: theme.tones.red, tag: 'DROP FIRST', at: cue(1, 0.0) },
  ];
  return (
    <>
      {tiers.map((t, i) => {
        const o = ease(frame, t.at, 10);
        return (
          <div
            key={t.name}
            style={{
              position: 'absolute',
              left: 200,
              top: 280 + i * 130,
              width: 1520,
              height: 104,
              borderRadius: 18,
              border: `2.5px solid ${t.tone}`,
              background: `color-mix(in srgb, ${t.tone} 10%, #050708)`,
              boxShadow: `0 0 22px ${alpha(t.tone, 22)}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 36px',
              boxSizing: 'border-box',
              opacity: o,
              transform: `translateY(${(1 - o) * 16}px)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
              <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 24, color: t.tone, minWidth: 270 }}>{t.name}</span>
              <span style={{ fontSize: 24, fontWeight: 500, color: '#e2e8f0' }}>{t.desc}</span>
            </div>
            <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 19, letterSpacing: '0.08em', color: t.tone }}>{t.tag}</span>
          </div>
        );
      })}
      <Chip x={960} y={850} icon={ShieldCheck} text="Priority tiers documented in Google's SRE Book" tone="teal" at={cue(0, 0.1)} />
    </>
  );
};

// 8. Bounded queues (LIFO + CoDel) & graceful degradation.
const BoundedQueues: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={510}
        w={650}
        h={315}
        variant="outline"
        tone="red"
        icon={Clock}
        label="FIFO Queue: 550 ms Wait"
        sub="Client timeout is 500 ms · Expired request wastes CPU"
        labelSize={22}
        at={cue(0, 0.2)}
        badge={{ kind: 'x', at: cue(2, 0.1) }}
      />
      <Card
        x={1385}
        y={510}
        w={650}
        h={315}
        variant="outline"
        tone="green"
        icon={Zap}
        label="LIFO + CoDel + Degrade"
        sub="Serve fresh requests · Static bestsellers · Cached stock"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(4, 0.4) }}
      />
    </>
  );
};

// 9. Rate limiting vs Load shedding comparison.
const RateLimitVsShedding: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={510}
        w={650}
        h={325}
        variant="outline"
        tone="blue"
        icon={Filter}
        label="Rate Limiting"
        sub="Per-client quota · 429 Too Many Requests · Fairness & abuse"
        labelSize={23}
        at={cue(0, 0.1)}
      />
      <Card
        x={1385}
        y={510}
        w={650}
        h={325}
        variant="outline"
        tone="teal"
        icon={ShieldAlert}
        label="Load Shedding"
        sub="Server CPU / queue / p99 · 503 + Retry-After · Stops collapse"
        labelSize={23}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.5) }}
      />
    </>
  );
};

// 10. Myth vs fact: 10,000 shoppers × 1 req/s = 10,000 RPS overwhelms 6,000 RPS backend.
const MythCrowdTraffic: FC = () => {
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
        label="“Strict per-user rate limits replace load shedding”"
        labelSize={22}
        at={cue(0, 0.2)}
        strikeAt={cue(1, 0.0)}
      />
      <Link from={[875, 645]} to={[1045, 645]} at={cue(3, 0.0)} tone="red" arrow packetAt={cue(3, 0.1)} packetDur={12} />
      <Card
        x={525}
        y={645}
        w={700}
        h={250}
        variant="outline"
        tone="amber"
        icon={Users}
        label="10,000 × 1 req/s = 10,000 RPS"
        sub="All legitimate shoppers within per-user limit"
        labelSize={22}
        at={cue(1, 0.3)}
      />
      <Card
        x={1395}
        y={645}
        w={700}
        h={250}
        tone="red"
        icon={ShieldAlert}
        label="6,000 RPS Backend: Meltdown!"
        sub="Only server-side load shedding saves it"
        labelSize={22}
        at={cue(3, 0.1)}
        alertAt={cue(3, 0.4)}
        badge={{ kind: 'x', at: cue(3, 0.7) }}
      />
    </>
  );
};

// 11. Common mistakes: 4 compact red cards.
const CommonMistakes: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={540}
        y={395}
        w={660}
        h={210}
        variant="outline"
        tone="red"
        icon={HeartPulse}
        label="Shedding /healthz & /metrics"
        sub="LB ejects overloaded nodes · Cascading collapse"
        labelSize={21}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(1, 0.3) }}
      />
      <Card
        x={1380}
        y={395}
        w={660}
        h={210}
        variant="outline"
        tone="red"
        icon={Database}
        label="Unbounded 100,000 Queues"
        sub="Multi-second latency & Out-Of-Memory crashes"
        labelSize={21}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.8) }}
      />
      <Card
        x={540}
        y={675}
        w={660}
        h={210}
        variant="outline"
        tone="red"
        icon={Layers}
        label="4 × 40 Bulkheads on 60 Slots"
        sub="Oversubscribes total host capacity on bursts"
        labelSize={21}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.8) }}
      />
      <Card
        x={1380}
        y={675}
        w={660}
        h={210}
        variant="outline"
        tone="red"
        icon={RefreshCw}
        label="Retrying 503 Without Backoff"
        sub="Honor Retry-After + exponential backoff & jitter"
        labelSize={21}
        at={cue(4, 0.1)}
        badge={{ kind: 'x', at: cue(4, 0.6) }}
      />
    </>
  );
};

// 12. Close: Recap + Next 15.4 Disaster recovery: RTO and RPO.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Bulkheads isolate threads, connections & processes',
    'Load shedding returns 503 to protect CRITICAL_PLUS',
    'Bounded queues (LIFO / CoDel) · Never shed /healthz',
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
      <Card x={960} y={785} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 15.4 Disaster recovery: RTO and RPO" labelSize={26} at={cue(2, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: API Server (60) split into Checkout (40 healthy) vs Reviews (15 full). */
const ThumbArt: FC = () => {
  return (
    <>
      <Link from={[1385, 420]} to={[1530, 355]} at={-1} tone="green" arrow />
      <Link from={[1385, 575]} to={[1530, 640]} at={-1} tone="red" arrow />
      <Card x={1275} y={495} w={220} h={185} variant="outline" tone="blue" icon={Server} label="60 Slots" sub="Bulkheads" labelSize={19} at={-1} />
      <Card x={1690} y={355} w={315} h={160} variant="outline" tone="green" icon={ShoppingCart} label="Checkout: 40" sub="Healthy & fast" labelSize={19} at={-1} badge={{ kind: 'check', at: -1 }} />
      <Card x={1690} y={640} w={315} h={160} tone="red" icon={ShieldAlert} label="Reviews: 15" sub="Full · Contained" labelSize={19} at={-1} badge={{ kind: 'x', at: -1 }} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 15.3', title: '==Bulkheads== and load shedding', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 14.6 },
  { Scene: BulkheadFlow, still: 15.1 },
  { Scene: ThreeLevels, still: 18.6 },
  { Scene: Resilience4jConfig, still: 16.3 },
  { Scene: OverloadThrashing, still: 16.3 },
  { Scene: LoadSheddingIdea, still: 16.1 },
  { Scene: PriorityTiers, still: 17.9 },
  { Scene: BoundedQueues, still: 16.8 },
  { Scene: RateLimitVsShedding, still: 16.9 },
  { Scene: MythCrowdTraffic, still: 16.7 },
  { Scene: CommonMistakes, still: 18.8 },
  { Scene: Close, still: 15.8 },
];
