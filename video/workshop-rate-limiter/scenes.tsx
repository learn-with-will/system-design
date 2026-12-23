// Scenes for lesson 18.5, "Workshop: distributed rate limiter". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  Award,
  Calculator,
  Check,
  Code2,
  Database,
  Gauge,
  Globe,
  Layers,
  Lock,
  Radio,
  Route,
  Server,
  ShieldAlert,
  ShieldCheck,
  Timer,
  TriangleAlert,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type Colour, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: 1M QPS global rate limiter across 3 regions.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={390} y={510} w={470} h={300} variant="outline" tone="blue" icon={Globe} label="1,000,000 QPS" sub="us-east · eu-central · ap-south" labelSize={22} at={cue(0, 0.1)} />
      <Card x={960} y={510} w={470} h={300} variant="outline" tone="teal" icon={Timer} label="< 2 ms p99 Overhead" sub="Never slower than the API" labelSize={22} at={cue(2, 0.1)} />
      <Card x={1530} y={510} w={470} h={300} variant="outline" tone="green" icon={ShieldCheck} label="99.99% · No Races" sub="Atomic under concurrent bursts" labelSize={22} at={cue(3, 0.1)} badge={{ kind: 'check', at: cue(3, 1.0) }} />

      <Chip x={960} y={810} icon={Award} text="Final Capstone · Global Multi-Region Rate Limiter" tone="teal" at={cue(0, 0.6)} />
    </>
  );
};

// 2. Quotas & HTTP 429 contract.
const QuotasAnd429: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[550, 515]} to={[790, 515]} at={cue(1, 0.2)} tone="blue" arrow label="Enforce" labelSide="above" />
      <Link from={[1130, 515]} to={[1370, 515]} at={cue(3, 0.0)} tone="red" arrow label="Over limit" labelSide="above" packetAt={cue(3, 0.4)} packetDur={14} />

      <Card x={380} y={515} w={340} h={265} variant="outline" tone="blue" icon={Layers} label="Quota Keys" sub="user_id · api_key · ip · route" labelSize={20} at={cue(0, 0.1)} />
      <Card x={960} y={515} w={340} h={265} variant="outline" tone="teal" icon={Gauge} label="Sample Limits" sub="100/m catalog · 5/m login" labelSize={20} at={cue(2, 0.1)} />
      <Card x={1540} y={515} w={340} h={265} variant="outline" tone="red" icon={ShieldAlert} label="HTTP 429" sub="RateLimit-* · Retry-After" labelSize={21} at={cue(3, 0.2)} badge={{ kind: 'warn', at: cue(4, 0.6) }} />

      <Chip x={960} y={810} icon={Check} text="Clear machine-readable headers help well-behaved clients back off" tone="teal" at={cue(4, 0.2)} />
    </>
  );
};

// 3. Three-tier defense architecture.
const ThreeTierArch: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[550, 515]} to={[790, 515]} at={cue(2, 0.0)} tone="amber" arrow label="Clean traffic" labelSide="above" packetEvery={48} packetDur={18} />
      <Link from={[1130, 515]} to={[1370, 515]} at={cue(4, 0.0)} tone="teal" arrow label="Allowed" labelSide="above" packetEvery={48} packetDur={18} />

      <Card x={380} y={515} w={340} h={275} variant="outline" tone="amber" icon={ShieldAlert} label="Tier 1: Edge WAF" sub="CDN · DDoS & IP floods" labelSize={20} at={cue(1, 0.1)} />
      <Card x={960} y={515} w={340} h={275} variant="outline" tone="teal" icon={Route} label="Tier 2: Envoy" sub="Regional Redis Cluster" labelSize={20} at={cue(2, 0.2)} />
      <Card x={1540} y={515} w={340} h={275} variant="outline" tone="green" icon={Server} label="Tier 3: Backends" sub="503 shedding & bulkheads" labelSize={20} at={cue(4, 0.1)} badge={{ kind: 'check', at: cue(4, 1.2) }} />

      <Chip x={960} y={810} icon={Globe} text="Regional Redis avoids cross-continent RTTs" tone="teal" at={cue(3, 0.2)} />
    </>
  );
};

// 4. Sliding Window Counter vs Log.
const CounterVsLog: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={535} y={520} w={650} h={320} variant="outline" tone="red" icon={TriangleAlert} label="Sliding Window Log" sub="ZADD · O(N) memory · ms collisions" labelSize={22} at={cue(1, 0.1)} badge={{ kind: 'x', at: cue(2, 0.5) }} />
      <Card x={1385} y={520} w={650} h={320} variant="outline" tone="green" icon={Database} label="Two-Bucket Counter" sub="prev + curr ints · O(1) memory per key" labelSize={22} at={cue(3, 0.1)} badge={{ kind: 'check', at: cue(4, 0.6) }} />

      <Chip x={960} y={815} icon={Zap} text="No Fixed Window boundary bursts · Smooth weighted estimate" tone="green" at={cue(0, 0.2)} />
    </>
  );
};

// 5. Atomic two-bucket Redis Lua script.
const RedisLuaCard: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const codeO = ease(frame, cue(0, 0.0), 10);
  const hlEst = frame >= cue(2, 0.0);
  const hlIncr = frame >= cue(4, 0.0);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 220,
          top: 295,
          width: 1480,
          height: 430,
          borderRadius: 24,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '28px 46px',
          boxSizing: 'border-box',
          fontFamily: FONT.mono,
          fontVariantLigatures: 'none',
          fontSize: 23,
          lineHeight: 1.62,
          color: '#e2e8f0',
          opacity: codeO,
          boxShadow: `0 0 28px ${alpha(theme.tones.teal, 18)}`,
        }}
      >
        <div style={{ color: theme.tones.teal, fontWeight: 700, fontFamily: FONT.sans, fontSize: 19, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
          <Code2 size={19} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          sliding-window-counter.lua
        </div>
        <div style={{ color: '#94a3b8' }}>local prev, curr = GET(KEYS[1]), GET(KEYS[2])</div>
        <div style={{ color: theme.tones.blue }}>local weight = (win - elapsed) / win</div>
        <div style={{ background: hlEst ? alpha(theme.tones.amber, 16) : 'transparent', borderRadius: 8, padding: '2px 10px', margin: '2px -10px', color: theme.tones.amber, fontWeight: 700 }}>
          local estimate = prev * weight + curr
        </div>
        <div>if estimate + 1 &gt; limit then return &#123;0&#125; end</div>
        <div style={{ background: hlIncr ? alpha(theme.tones.green, 18) : 'transparent', borderRadius: 8, padding: '2px 10px', margin: '2px -10px', color: theme.tones.green, fontWeight: 700 }}>
          INCR(KEYS[2]); EXPIRE(KEYS[2], win * 2); return &#123;1&#125;
        </div>
      </div>

      <Chip x={960} y={815} icon={Lock} text="Single-threaded Lua execution eliminates read-modify-write races" tone="green" at={cue(0, 0.3)} />
    </>
  );
};

// 6. Worked example: limit 100, window 60s, prev 80, curr 15, elapsed 15s -> 75 allowed.
const WorkedExample: FC = () => {
  const { cue } = useScene();
  const steps: { x: number; tone: Colour; icon: typeof Calculator; label: string; sub: string; at: number; check?: boolean }[] = [
    { x: 280, tone: 'blue', icon: Gauge, label: 'Limit: 100 / 60s', sub: 'prev=80 · curr=15 · t=15s', at: cue(0, 0.1) },
    { x: 735, tone: 'teal', icon: Calculator, label: 'Weight = 0.75', sub: '(60 − 15) / 60', at: cue(2, 0.0) },
    { x: 1190, tone: 'amber', icon: Activity, label: 'Estimate = 75', sub: '80 × 0.75 + 15', at: cue(2, 1.3) },
    { x: 1645, tone: 'green', icon: Check, label: 'Allowed!', sub: '75 + 1 ≤ 100', at: cue(2, 2.5), check: true },
  ];
  return (
    <>
      <Link from={[460, 515]} to={[555, 515]} at={cue(1, 0.8)} tone="slate" arrow />
      <Link from={[915, 515]} to={[1010, 515]} at={cue(2, 0.8)} tone="slate" arrow />
      <Link from={[1370, 515]} to={[1465, 515]} at={cue(2, 2.0)} tone="green" arrow />

      {steps.map((s) => (
        <Card
          key={s.label}
          x={s.x}
          y={515}
          w={360}
          h={255}
          variant="outline"
          tone={s.tone}
          icon={s.icon}
          label={s.label}
          sub={s.sub}
          labelSize={22}
          at={s.at}
          badge={s.check ? { kind: 'check', at: cue(2, 3.0) } : undefined}
        />
      ))}
      <Chip x={960} y={810} icon={Zap} text="O(1) math in Redis RAM — smooth sliding estimate" tone="green" at={cue(2, 2.6)} />
    </>
  );
};

// 7. Regional Redis Cluster sharding.
const RedisSharding: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[550, 515]} to={[790, 515]} at={cue(1, 0.1)} tone="blue" arrow label="Scale out" labelSide="above" packetEvery={48} packetDur={16} />
      <Link from={[1130, 515]} to={[1370, 515]} at={cue(2, 0.1)} tone="green" arrow label="Shard" labelSide="above" packetEvery={48} packetDur={16} />

      <Card x={380} y={515} w={340} h={265} variant="outline" tone="blue" icon={Database} label="1 Redis Shard" sub="80k–100k Lua ops/sec" labelSize={21} at={cue(0, 0.1)} />
      <Card x={960} y={515} w={340} h={265} variant="outline" tone="teal" icon={Globe} label="3 Regions" sub="~333k QPS per region" labelSize={21} at={cue(1, 0.2)} />
      <Card x={1540} y={515} w={340} h={265} variant="outline" tone="green" icon={Server} label="6–8 Shards" sub="+ replicas · Headroom" labelSize={21} at={cue(2, 0.2)} badge={{ kind: 'check', at: cue(2, 1.2) }} />

      <Chip x={960} y={810} icon={ShieldCheck} text="Consistent-hash sharded Redis Cluster handles 1M QPS comfortably" tone="teal" at={cue(2, 0.8)} />
    </>
  );
};

// 8. Local token batching for high-quota keys vs exact check for strict login.
const LocalTokenBatching: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={535} y={520} w={650} h={320} variant="outline" tone="green" icon={Zap} label="High Quota (10,000/min)" sub="Lease 50 tokens · 50x less Redis traffic" labelSize={22} at={cue(0, 0.1)} badge={{ kind: 'check', at: cue(2, 0.6) }} />
      <Card x={1385} y={520} w={650} h={320} variant="outline" tone="amber" icon={Lock} label="Strict Login (5/min)" sub="Direct Redis Lua · Exact accuracy" labelSize={22} at={cue(3, 0.1)} badge={{ kind: 'check', at: cue(3, 1.0) }} />

      <Chip x={960} y={815} icon={Gauge} text="Batching decrements locally in Envoy RAM in microseconds" tone="teal" at={cue(1, 0.4)} />
    </>
  );
};

// 9. Control plane pushes quota rules to RAM without restarts.
const ControlPlanePush: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[765, 520]} to={[1155, 520]} at={cue(1, 0.1)} tone="teal" arrow label="gRPC stream / etcd watch" labelSide="above" packetEvery={42} packetDur={16} />

      <Card x={505} y={520} w={520} h={285} variant="outline" tone="blue" icon={Radio} label="Quota Control Plane" sub="Versioned rules · Instant updates" labelSize={22} at={cue(0, 0.1)} />
      <Card x={1415} y={520} w={520} h={285} variant="outline" tone="green" icon={Server} label="200 Envoy Pods" sub="Local RAM lookup · Nanoseconds" labelSize={22} at={cue(1, 0.3)} badge={{ kind: 'check', at: cue(2, 0.5) }} />

      <Chip x={960} y={815} icon={ShieldCheck} text="Zero restarts · Zero PostgreSQL queries on the hot path" tone="green" at={cue(3, 0.1)} />
    </>
  );
};

// 10. Route-aware failure policies (fail-open vs fail-closed).
const FailurePolicies: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={535} y={520} w={650} h={320} variant="outline" tone="green" icon={Globe} label="Public Catalog (GET /books)" sub="FAIL-OPEN + emergency pod cap" labelSize={22} at={cue(1, 0.1)} badge={{ kind: 'check', at: cue(2, 0.6) }} />
      <Card x={1385} y={520} w={650} h={320} variant="outline" tone="red" icon={Lock} label="Auth, OTP & Payments" sub="FAIL-CLOSED · Stop credential stuffing" labelSize={22} at={cue(3, 0.1)} badge={{ kind: 'check', at: cue(4, 0.5) }} />

      <Chip x={960} y={815} icon={TriangleAlert} text="If regional Redis drops for 30s — never pick one blanket policy" tone="amber" at={cue(0, 0.2)} />
    </>
  );
};

// 11. HTTP 429 response headers card.
const Http429Card: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const cardO = ease(frame, cue(0, 0.0), 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 300,
          top: 295,
          width: 1320,
          height: 430,
          borderRadius: 24,
          border: `2.5px solid ${theme.tones.red}`,
          background: `color-mix(in srgb, ${theme.tones.red} 6%, #050708)`,
          padding: '30px 48px',
          boxSizing: 'border-box',
          fontFamily: FONT.mono,
          fontVariantLigatures: 'none',
          fontSize: 23,
          lineHeight: 1.65,
          color: '#e2e8f0',
          opacity: cardO,
          boxShadow: `0 0 28px ${alpha(theme.tones.red, 16)}`,
        }}
      >
        <div style={{ color: theme.tones.red, fontWeight: 700, fontSize: 25, marginBottom: 12 }}>
          HTTP/1.1 429 Too Many Requests
        </div>
        <div style={{ color: theme.tones.blue }}>RateLimit-Limit: 100</div>
        <div style={{ color: theme.tones.amber }}>RateLimit-Remaining: 0</div>
        <div style={{ color: theme.tones.teal }}>RateLimit-Reset: 18</div>
        <div style={{ color: theme.tones.green, fontWeight: 700 }}>Retry-After: 18</div>
        <div style={{ color: '#94a3b8', marginTop: 12 }}>&#123;&quot;error&quot;:&quot;rate_limit_exceeded&quot;,&quot;retry_after_seconds&quot;:18&#125;</div>
      </div>

      <Chip x={960} y={815} icon={Activity} text="Alert on abuse spikes vs false positives in metrics" tone="teal" at={cue(3, 0.1)} />
    </>
  );
};

// 12. Grand Finale Close: Course complete!
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Edge WAF + Regional Envoy + Backend 503 Load Shedding',
    'Atomic 2-bucket Sliding Window Counter in Redis Lua',
    '1M QPS: shard Redis, batch 50 tokens, route-aware failover',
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
      <Card x={960} y={785} w={1220} h={140} variant="outline" tone="green" icon={Award} label="Course Complete · System Design" sub="One server → globally distributed architecture" labelSize={26} at={cue(2, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: 3-tier WAF/Envoy, Redis Lua, 1M QPS. */
const ThumbArt: FC = () => {
  return (
    <>
      <Card x={1520} y={535} w={600} h={460} variant="outline" tone="teal" label="" at={-1} />
      <Card x={1380} y={440} w={250} h={150} variant="outline" tone="amber" icon={ShieldAlert} label="WAF + Envoy" sub="3-tier defense" labelSize={19} at={-1} />
      <Card x={1660} y={440} w={250} h={150} variant="outline" tone="blue" icon={Code2} label="Redis Lua" sub="O(1) 2-bucket" labelSize={19} at={-1} />
      <Card x={1520} y={645} w={530} h={135} variant="outline" tone="green" icon={Zap} label="1M QPS · < 2 ms p99" sub="50x token batching · Fail-open/closed" labelSize={20} at={-1} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 18.5', title: 'Distributed ==rate limiter==', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 18.4 },
  { Scene: QuotasAnd429, still: 18.0 },
  { Scene: ThreeTierArch, still: 20.2 },
  { Scene: CounterVsLog, still: 18.2 },
  { Scene: RedisLuaCard, still: 16.5 },
  { Scene: WorkedExample, still: 17.5 },
  { Scene: RedisSharding, still: 17.2 },
  { Scene: LocalTokenBatching, still: 17.0 },
  { Scene: ControlPlanePush, still: 16.0 },
  { Scene: FailurePolicies, still: 17.2 },
  { Scene: Http429Card, still: 14.8 },
  { Scene: Close, still: 20.0 },
];
