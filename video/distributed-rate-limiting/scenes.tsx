// Scenes for lesson 12.3, "Distributed rate limiting". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Ban,
  Check,
  Clock,
  Code2,
  Cpu,
  Database,
  Globe,
  Layers,
  Lock,
  RefreshCw,
  Server,
  ShieldAlert,
  ShieldCheck,
  TriangleAlert,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: 10 gateways counting in local RAM let a client sneak 600 requests (10x) past 60/min cap.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[485, 515]} to={[765, 515]} at={cue(0, 0.3)} tone="blue" arrow label="60 req each" packetEvery={16} packetDur={14} />
      <Link from={[1185, 515]} to={[1405, 515]} at={cue(3, 0.1)} tone="red" arrow label="10× quota!" packetAt={cue(3, 0.2)} packetDur={14} />

      <Card x={315} y={515} w={340} h={175} variant="outline" tone="blue" icon={Globe} label="API client" sub="Cap: 60 req/min" labelSize={22} at={cue(0, 0.1)} />
      <Card x={975} y={515} w={420} h={195} variant="outline" tone="amber" icon={Layers} label="10 Gateways" sub="Local RAM counters" labelSize={23} at={cue(1, 0.1)} />
      <Card
        x={1605}
        y={515}
        w={400}
        h={195}
        tone="red"
        icon={ShieldAlert}
        label="600 requests!"
        sub="10× global limit bypassed"
        labelSize={23}
        at={cue(3, 0.1)}
        alertAt={cue(3, 0.4)}
        badge={{ kind: 'x', at: cue(3, 0.6) }}
      />
    </>
  );
};

// 2. Check-then-act race condition: Gateway A & B both GET 59, then both INCR.
const RaceCondition: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[475, 395]} to={[825, 485]} at={cue(2, 0.1)} tone="amber" arrow label="1. GET → 59 · 2. INCR" />
      <Link from={[475, 675]} to={[825, 585]} at={cue(2, 0.1)} tone="amber" arrow label="1. GET → 59 · 2. INCR" />
      <Link from={[1205, 535]} to={[1395, 535]} at={cue(3, 0.1)} tone="red" arrow label="Race leak" />

      <Card x={305} y={395} w={340} h={160} variant="outline" tone="blue" icon={Server} label="Gateway A" sub="Same millisecond" labelSize={22} at={cue(1, 0.1)} />
      <Card x={305} y={675} w={340} h={160} variant="outline" tone="blue" icon={Server} label="Gateway B" sub="Same millisecond" labelSize={22} at={cue(1, 0.3)} />
      <Card x={1015} y={535} w={380} h={195} variant="outline" tone="teal" icon={Database} label="Shared Redis" sub="rl:key_42 = 59 / 60" labelSize={23} at={cue(0, 0.1)} />
      <Card
        x={1595}
        y={535}
        w={400}
        h={195}
        tone="red"
        icon={TriangleAlert}
        label="Both allowed!"
        sub="Quota breached under burst"
        labelSize={23}
        at={cue(3, 0.1)}
        alertAt={cue(3, 0.4)}
        badge={{ kind: 'x', at: cue(3, 0.6) }}
      />
    </>
  );
};

// 3. Atomic Redis Lua script on single thread in one round trip.
const AtomicLua: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[465, 515]} to={[765, 515]} at={cue(1, 0.2)} tone="teal" arrow label="1 trip (EVALSHA)" packetEvery={20} packetDur={14} />
      <Link from={[1205, 515]} to={[1415, 515]} at={cue(2, 0.2)} tone="green" arrow />

      <Card x={295} y={515} w={340} h={185} variant="outline" tone="blue" icon={Server} label="API gateway" sub="Calls preloaded script" labelSize={22} at={cue(0, 0.1)} />
      <Card x={985} y={515} w={440} h={210} tone="teal" icon={Cpu} label="Redis Lua (1 thread)" sub="Read + Check + INCR + TTL" labelSize={23} at={cue(0, 0.3)} />
      <Card
        x={1605}
        y={515}
        w={380}
        h={185}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Indivisible"
        sub="Zero interleaving"
        labelSize={23}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 0.6) }}
      />
    </>
  );
};

// 4. Sequence step-through: Gateway A gets 59->60 (1 allowed); Gateway B sees 60>=60 (0 -> HTTP 429).
const StepThroughZeroRace: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[530, 395]} to={[790, 395]} at={cue(0, 0.2)} tone="teal" arrow label="EVALSHA" packetAt={cue(0, 0.3)} packetDur={14} />
      <Link from={[1190, 395]} to={[1410, 395]} at={cue(1, 0.1)} tone="green" arrow />
      <Link from={[530, 650]} to={[790, 650]} at={cue(2, 0.1)} tone="amber" arrow label="Runs strictly after" packetAt={cue(2, 0.2)} packetDur={14} />
      <Link from={[1190, 650]} to={[1410, 650]} at={cue(2, 0.5)} tone="red" arrow />

      <Card x={355} y={395} w={350} h={155} variant="outline" tone="blue" icon={Server} label="1. Gateway A" sub="First to arrive" labelSize={22} at={cue(0, 0.1)} />
      <Card x={990} y={395} w={400} h={155} variant="outline" tone="teal" icon={Database} label="Redis: 59 → 60" sub="Atomic INCR" labelSize={22} at={cue(1, 0.0)} />
      <Card x={1600} y={395} w={380} h={155} tone="green" icon={Check} label="1 · Allowed" sub="Remaining = 0" labelSize={22} at={cue(1, 0.3)} badge={{ kind: 'check', at: cue(1, 0.6) }} />

      <Card x={355} y={650} w={350} h={155} variant="outline" tone="blue" icon={Server} label="2. Gateway B" sub="Queued next" labelSize={22} at={cue(2, 0.0)} />
      <Card x={990} y={650} w={400} h={155} variant="outline" tone="red" icon={Database} label="Redis: 60 ≥ 60" sub="Sees updated count" labelSize={22} at={cue(2, 0.3)} />
      <Card x={1600} y={650} w={380} h={155} variant="outline" tone="red" icon={Ban} label="0 · HTTP 429" sub="Cleanly rejected" labelSize={22} at={cue(2, 0.6)} badge={{ kind: 'x', at: cue(2, 0.9) }} />

      <Chip x={960} y={845} text="Zero race leaks and zero distributed locks needed" tone="green" at={cue(2, 0.8)} />
    </>
  );
};

// 5. Myth vs fact: MULTI/EXEC & locks vs preloaded Lua (EVALSHA).
const MythTransactionsLocks: FC = () => {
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
        label="“MULTI / EXEC or distributed locks beat Redis Lua scripts”"
        labelSize={22}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.1)}
      />
      <Card
        x={435}
        y={625}
        w={470}
        h={195}
        variant="outline"
        tone="red"
        icon={RefreshCw}
        label="MULTI / EXEC"
        sub="Cannot branch on GET without WATCH loops"
        labelSize={22}
        at={cue(1, 0.2)}
        badge={{ kind: 'x', at: cue(1, 0.7) }}
      />
      <Card
        x={960}
        y={625}
        w={460}
        h={195}
        variant="outline"
        tone="red"
        icon={Lock}
        label="Distributed locks"
        sub="Extra network round trips"
        labelSize={22}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.5) }}
      />
      <Card
        x={1485}
        y={625}
        w={470}
        h={195}
        tone="green"
        icon={Zap}
        label="EVALSHA Lua script"
        sub="Loaded once · 1 atomic trip"
        labelSize={22}
        at={cue(2, 0.3)}
        badge={{ kind: 'check', at: cue(2, 0.7) }}
      />
    </>
  );
};

// 6. Sliding Window Counter Lua script (compact core logic card).
const SlidingLuaScript: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const boxO = ease(frame, cue(0, 0.2), 10);
  const s1 = ease(frame, cue(1, 0.1), 10);
  const s2 = ease(frame, cue(2, 0.1), 10);
  const s3 = ease(frame, cue(3, 0.1), 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 300,
          top: 295,
          width: 1320,
          borderRadius: 22,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '28px 40px',
          fontFamily: FONT.mono,
          fontSize: 25,
          lineHeight: 1.65,
          color: '#e2e8f0',
          opacity: boxO,
          boxShadow: `0 0 28px ${alpha(theme.tones.teal, 18)}`,
        }}
      >
        <div style={{ color: theme.tones.teal, fontWeight: 700, fontFamily: FONT.sans, fontSize: 19, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>
          <Code2 size={19} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          scripts/sliding-counter.lua
        </div>
        <div style={{ opacity: s1 }}>
          curr = GET(currKey); prev = GET(prevKey) <span style={{ color: '#94a3b8' }}>-- 1. Read both windows</span>
        </div>
        <div style={{ opacity: s2, color: theme.tones.amber }}>
          if (prev * weight + curr + 1) &gt; limit then return 0 end <span style={{ color: '#94a3b8' }}>-- 2. Check</span>
        </div>
        <div style={{ opacity: s3, color: theme.tones.green }}>
          if INCR(currKey) == 1 then EXPIRE(currKey, 120) end; return 1 <span style={{ color: '#94a3b8' }}>-- 3. 2×60s TTL</span>
        </div>
      </div>
      <Chip x={960} y={805} text="Window key lives 2 × 60s (120s) so next window reads it as prevKey" tone="teal" at={cue(3, 0.3)} />
    </>
  );
};

// 7. Gateway middleware call: compute bucket, prev, weight -> 1 trip -> global quota across 10 gateways.
const GatewayMiddleware: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[535, 495]} to={[765, 495]} at={cue(1, 0.1)} tone="teal" arrow label="1 EVAL trip" packetEvery={18} packetDur={14} />
      <Link from={[1165, 455]} to={[1395, 380]} at={cue(2, 0.1)} tone="green" arrow />
      <Link from={[1165, 535]} to={[1395, 610]} at={cue(2, 0.1)} tone="red" arrow />

      <Card x={340} y={495} w={390} h={195} variant="outline" tone="blue" icon={Layers} label="10 Node gateways" sub="Compute bucket, prev, weight" labelSize={22} at={cue(0, 0.1)} />
      <Card x={965} y={495} w={400} h={195} tone="teal" icon={Database} label="Shared Redis" sub="Global quota for key_42" labelSize={22} at={cue(1, 0.2)} />
      <Card x={1595} y={380} w={380} h={150} variant="outline" tone="green" icon={Check} label="1 → Allow" sub="Consistent fleet cap" labelSize={22} at={cue(2, 0.2)} badge={{ kind: 'check', at: cue(2, 0.6) }} />
      <Card x={1595} y={610} w={380} h={150} variant="outline" tone="red" icon={Ban} label="0 → HTTP 429" sub="Zero check-then-act leaks" labelSize={22} at={cue(2, 0.3)} />
      <Chip x={960} y={805} text="Sub-millisecond Redis latency · Automatic key cleanup" tone="green" at={cue(3, 0.1)} />
    </>
  );
};

// 8. Fail-open vs fail-closed when Redis is unreachable.
const FailOpenClosed: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={270} icon={TriangleAlert} text="If Redis rate-limit cluster times out" tone="red" at={cue(0, 0.1)} />
      <Card
        x={530}
        y={565}
        w={640}
        h={280}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Fail-open"
        sub="Allow request & log alert · General browsing & catalog APIs (protect revenue)"
        labelSize={25}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.6) }}
      />
      <Card
        x={1390}
        y={565}
        w={640}
        h={280}
        variant="outline"
        tone="amber"
        icon={Lock}
        label="Fail-closed"
        sub="Reject with 503 or 429 · Security-critical /login, resets & gift cards"
        labelSize={25}
        at={cue(3, 0.1)}
        badge={{ kind: 'warn', at: cue(3, 0.6) }}
      />
    </>
  );
};

// 9. Local token batching at 1,000,000+ QPS across regions.
const LocalBatching: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="amber" at={cue(0, 0.1)}>
        Extreme scale · 1,000,000+ QPS across regions
      </Label>
      <Link from={[535, 520]} to={[775, 520]} at={cue(2, 0.1)} tone="teal" arrow label="Checkout 20 tokens" packetAt={cue(2, 0.2)} packetDur={14} />
      <Link from={[1195, 520]} to={[1415, 520]} at={cue(2, 0.4)} tone="green" arrow label="Microseconds" packetEvery={16} packetDur={12} />

      <Card x={345} y={520} w={380} h={185} variant="outline" tone="blue" icon={Database} label="Central Redis" sub="Avoid per-request hop" labelSize={22} at={cue(1, 0.1)} />
      <Card x={985} y={520} w={420} h={185} tone="teal" icon={Server} label="Local batch (20)" sub="Async sync to Redis" labelSize={22} at={cue(2, 0.2)} />
      <Card x={1615} y={520} w={390} h={185} variant="outline" tone="green" icon={Zap} label="Massive throughput" sub="Tiny temporary overshoot" labelSize={22} at={cue(3, 0.1)} badge={{ kind: 'check', at: cue(3, 0.4) }} />
    </>
  );
};

// 10. Mistakes 1 & 2: Separate GET + INCR in app code & slow loops in Redis Lua.
const MistakesSplitAndSlowLua: FC = () => {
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
        icon={RefreshCw}
        label="Mistake 1: Split get + incr"
        sub="Concurrent requests race through the gap in app code"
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
        tone="red"
        icon={Clock}
        label="Mistake 2: Slow Lua loops"
        sub="Blocks Redis main thread for all clients · Keep scripts O(1)"
        labelSize={24}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(4, 0.1) }}
      />
    </>
  );
};

// 11. Mistake 3: Undefined Redis timeout behavior turns brief failover into site-wide outage.
const MistakeUndefinedPolicy: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        Mistake 3 · Missing timeout policy
      </Label>
      <Link from={[530, 540]} to={[760, 540]} at={cue(1, 0.1)} tone="amber" arrow />
      <Link from={[1180, 540]} to={[1400, 540]} at={cue(2, 0.1)} tone="red" arrow />

      <Card x={345} y={540} w={370} h={185} variant="outline" tone="amber" icon={Database} label="Brief Redis blip" sub="Failover or timeout" labelSize={22} at={cue(1, 0.0)} />
      <Card
        x={970}
        y={540}
        w={420}
        h={185}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="Undefined policy"
        sub="Unhandled error on hot path"
        labelSize={22}
        at={cue(1, 0.3)}
        badge={{ kind: 'x', at: cue(1, 0.7) }}
      />
      <Card
        x={1595}
        y={540}
        w={390}
        h={185}
        tone="red"
        icon={ShieldAlert}
        label="Site-wide outage"
        sub="Pick fail-open / fail-closed"
        labelSize={22}
        at={cue(2, 0.1)}
        alertAt={cue(2, 0.3)}
        badge={{ kind: 'x', at: cue(2, 0.5) }}
      />
    </>
  );
};

// 12. Close: Recap + next lesson 12.4.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Shared Redis enforces one global quota across gateways',
    'Atomic Lua scripts stop check-then-act races',
    'Pick fail-open vs fail-closed · Batch at 1M+ QPS',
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
      <Card x={960} y={785} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 12.4 API gateways" labelSize={26} at={cue(2, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: Gateway A & B -> Shared Redis Lua -> 59->60 Allowed vs 60>=60 HTTP 429. */
const ThumbArt: FC = () => {
  return (
    <>
      <Link from={[1360, 410]} to={[1470, 535]} at={-1} tone="green" arrow />
      <Link from={[1360, 660]} to={[1470, 535]} at={-1} tone="red" arrow />
      <Card x={1235} y={410} w={250} h={145} variant="outline" tone="green" icon={Server} label="Gateway A" sub="59 → 60 Allowed" labelSize={18} at={-1} badge={{ kind: 'check', at: -1 }} />
      <Card x={1235} y={660} w={250} h={145} variant="outline" tone="red" icon={Server} label="Gateway B" sub="60 ≥ 60 HTTP 429" labelSize={18} at={-1} badge={{ kind: 'x', at: -1 }} />
      <Card x={1655} y={535} w={370} h={195} tone="teal" icon={Database} label="Shared Redis · Lua" sub="Atomic 1-trip check" labelSize={21} at={-1} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 12.3', title: '==Distributed== rate limiting', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 12.5 },
  { Scene: RaceCondition, still: 13.5 },
  { Scene: AtomicLua, still: 11.4 },
  { Scene: StepThroughZeroRace, still: 14.2 },
  { Scene: MythTransactionsLocks, still: 13.4 },
  { Scene: SlidingLuaScript, still: 13.2 },
  { Scene: GatewayMiddleware, still: 13.8 },
  { Scene: FailOpenClosed, still: 17.0 },
  { Scene: LocalBatching, still: 14.4 },
  { Scene: MistakesSplitAndSlowLua, still: 15.1 },
  { Scene: MistakeUndefinedPolicy, still: 11.4 },
  { Scene: Close, still: 13.4 },
];
