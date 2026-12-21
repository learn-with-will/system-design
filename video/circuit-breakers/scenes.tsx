// Scenes for lesson 15.2, "Circuit breakers". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  ArrowRight,
  Ban,
  BellOff,
  Check,
  Clock,
  Code2,
  Database,
  Gauge,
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

// 1. Hook: Holiday sale Recs DB hangs 5s -> retries 2x -> 30s later all 200 workers stuck -> Checkout stops responding.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[545, 515]} to={[735, 515]} at={cue(2, 0.2)} tone="amber" arrow packetAt={cue(3, 0.1)} packetDur={14} />
      <Link from={[1185, 515]} to={[1375, 515]} at={cue(4, 0.0)} tone="red" arrow packetAt={cue(4, 0.1)} packetDur={12} />

      <Card
        x={330}
        y={515}
        w={430}
        h={250}
        variant="outline"
        tone="red"
        icon={Database}
        label="Recs DB: 0% Free CPU"
        sub="Hangs 5s · Workers retry 2×"
        labelSize={21}
        at={cue(1, 0.1)}
        badge={{ kind: 'warn', at: cue(2, 0.1) }}
      />
      <Card
        x={960}
        y={515}
        w={450}
        h={250}
        variant="outline"
        tone="amber"
        icon={Clock}
        label="30s: All 200 Stuck"
        sub="Every web worker thread frozen"
        labelSize={21}
        at={cue(3, 0.1)}
        badge={{ kind: 'warn', at: cue(3, 0.9) }}
      />
      <Card
        x={1590}
        y={515}
        w={430}
        h={250}
        tone="red"
        icon={ShoppingCart}
        label="Checkout Down!"
        sub="Book detail page unresponsive"
        labelSize={21}
        at={cue(4, 0.1)}
        alertAt={cue(4, 0.4)}
        badge={{ kind: 'x', at: cue(4, 0.7) }}
      />
      <Chip x={960} y={810} icon={Activity} text="BookShelf holiday sale outage" tone="slate" at={cue(0, 0.1)} />
    </>
  );
};

// 2. Why circuit breakers exist: hammering sick service vs failing fast with fallback.
const WhyCircuitBreakers: FC = () => {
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
        icon={RefreshCw}
        label="Retrying a Sick Service"
        sub="Blocks recovery · Drags every caller down"
        labelSize={23}
        at={cue(1, 0.2)}
        badge={{ kind: 'x', at: cue(2, 0.4) }}
      />
      <Card
        x={1385}
        y={495}
        w={640}
        h={310}
        variant="outline"
        tone="teal"
        icon={Zap}
        label="Circuit Breaker"
        sub="Trips open · Fails fast with a fallback"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(4, 0.4) }}
      />
      <Chip
        x={960}
        y={800}
        icon={ShieldCheck}
        text="Timeouts and retries handle brief blips — not sustained failure"
        tone="blue"
        at={cue(0, 0.1)}
      />
    </>
  );
};

// 3. Closed state: passes traffic while counting errors & timeouts in rolling window.
const ClosedState: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[505, 495]} to={[715, 495]} at={cue(1, 0.3)} tone="blue" arrow packetEvery={22} packetDur={14} />
      <Link from={[1205, 495]} to={[1415, 495]} at={cue(2, 0.2)} tone="green" arrow packetEvery={22} packetDur={14} />

      <Card
        x={320}
        y={495}
        w={370}
        h={230}
        variant="outline"
        tone="blue"
        icon={Server}
        label="Caller"
        sub="Book Page API"
        labelSize={22}
        at={cue(1, 0.1)}
      />
      <Card
        x={960}
        y={495}
        w={490}
        h={255}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="State: Closed"
        sub="Tracks errors & timeouts in rolling window"
        labelSize={23}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.8) }}
      />
      <Card
        x={1600}
        y={495}
        w={370}
        h={230}
        variant="outline"
        tone="teal"
        icon={Database}
        label="Dependency"
        sub="Recommendations API"
        labelSize={22}
        at={cue(1, 0.5)}
      />
      <Chip
        x={960}
        y={800}
        icon={TriangleAlert}
        text="Crosses threshold above min volume → trips OPEN"
        tone="amber"
        at={cue(4, 0.1)}
      />
    </>
  );
};

// 4. Open (fast-fail) and Half-Open (probing) states.
const OpenAndHalfOpen: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[835, 505]} to={[1085, 505]} at={cue(2, 0.0)} tone="amber" arrow label="Cooldown expires" packetAt={cue(2, 0.3)} packetDur={14} />

      <Card
        x={510}
        y={505}
        w={650}
        h={310}
        variant="outline"
        tone="red"
        icon={Ban}
        label="Open (Fast-Fail)"
        sub="Skips network · Microseconds · Top Bestsellers"
        labelSize={23}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(1, 0.4) }}
      />
      <Card
        x={1410}
        y={505}
        w={650}
        h={310}
        variant="outline"
        tone="amber"
        icon={Activity}
        label="Half-Open (Probing)"
        sub="Few probes · OK → Closed · Fail → Open"
        labelSize={23}
        at={cue(2, 0.2)}
        badge={{ kind: 'warn', at: cue(3, 0.2) }}
      />
    </>
  );
};

// 5. Sequence walkthrough: 504 -> OPEN (30s) -> 10ms fallback (0ms) -> 30s HALF-OPEN -> 200 OK -> CLOSED.
const SequenceWalkthrough: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[485, 495]} to={[565, 495]} at={cue(1, 0.0)} tone="amber" arrow packetAt={cue(1, 0.2)} packetDur={10} />
      <Link from={[945, 495]} to={[1025, 495]} at={cue(2, 0.0)} tone="blue" arrow packetAt={cue(2, 0.2)} packetDur={10} />
      <Link from={[1385, 495]} to={[1465, 495]} at={cue(3, 0.0)} tone="green" arrow packetAt={cue(3, 0.2)} packetDur={10} />

      <Card
        x={295}
        y={495}
        w={380}
        h={245}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="504 → Open"
        sub="30s cooldown starts"
        labelSize={21}
        at={cue(0, 0.2)}
        badge={{ kind: 'x', at: cue(0, 1.4) }}
      />
      <Card
        x={755}
        y={495}
        w={380}
        h={245}
        variant="outline"
        tone="amber"
        icon={Zap}
        label="10 ms Later"
        sub="Top Bestsellers (0 ms)"
        labelSize={21}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(1, 1.4) }}
      />
      <Card
        x={1205}
        y={495}
        w={360}
        h={245}
        variant="outline"
        tone="blue"
        icon={Clock}
        label="30s → Half-Open"
        sub="1 probe GET /recs"
        labelSize={21}
        at={cue(2, 0.1)}
      />
      <Card
        x={1645}
        y={495}
        w={360}
        h={245}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="200 OK → Closed"
        sub="Normal traffic resumes"
        labelSize={21}
        at={cue(2, 1.5)}
        badge={{ kind: 'check', at: cue(3, 0.3) }}
      />
    </>
  );
};

// 6. Myth vs fact: 4xx client errors never trip; only 5xx, connection refusals & timeouts trip.
const MythStatusCodes: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={355}
        w={1160}
        h={100}
        variant="outline"
        tone="slate"
        label="“Every non-200 HTTP response should trip the breaker”"
        labelSize={22}
        at={cue(0, 0.2)}
        strikeAt={cue(1, 0.0)}
      />
      <Card
        x={535}
        y={635}
        w={640}
        h={260}
        variant="outline"
        tone="green"
        icon={Check}
        label="4xx (400, 404): Caller Error"
        sub="Downstream server is healthy · Never trip"
        labelSize={22}
        at={cue(1, 0.3)}
        badge={{ kind: 'check', at: cue(2, 0.5) }}
      />
      <Card
        x={1385}
        y={635}
        w={640}
        h={260}
        tone="red"
        icon={ShieldAlert}
        label="5xx, Refusals & Timeouts"
        sub="Infrastructure failures · Trip the breaker"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.8) }}
      />
    </>
  );
};

// 7. State machine code idea: compact 6-line card showing OPEN check, HALF_OPEN transition, reset & trip.
const StateMachineCode: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const codeO = ease(frame, cue(0, 0.1), 10);
  const hlOpen = frame >= cue(1, 0.0) && frame < cue(3, 0.0);
  const hlOutcome = frame >= cue(3, 0.0);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 190,
          top: 300,
          width: 1540,
          height: 440,
          borderRadius: 24,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '32px 44px',
          boxSizing: 'border-box',
          fontFamily: FONT.mono,
          fontSize: 27,
          lineHeight: 1.78,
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
            marginBottom: 16,
          }}
        >
          <Code2 size={20} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          src/circuit-breaker.js
        </div>
        <div style={{ background: hlOpen ? alpha(theme.tones.amber, 16) : 'transparent', borderRadius: 8, padding: '0 10px' }}>
          <div>if (this.state === 'OPEN') {'{'}</div>
          <div style={{ color: theme.tones.amber }}>&nbsp;&nbsp;if (Date.now() &lt; this.nextAttemptAt) return fallback();</div>
          <div style={{ color: theme.tones.blue }}>&nbsp;&nbsp;this.state = 'HALF_OPEN';</div>
          <div>{'}'}</div>
        </div>
        <div style={{ background: hlOutcome ? alpha(theme.tones.green, 16) : 'transparent', borderRadius: 8, padding: '0 10px', marginTop: 8 }}>
          <div style={{ color: theme.tones.green }}>// ok  → this.failures = 0; this.state = 'CLOSED';</div>
          <div style={{ color: theme.tones.red }}>// err → if (++this.failures &gt;= this.threshold) this.state = 'OPEN';</div>
        </div>
      </div>
      <Chip x={960} y={840} icon={Zap} text="Skips the remote call completely while OPEN" tone="amber" at={cue(1, 0.2)} />
    </>
  );
};

// 8. Tracing four calls (threshold 2, 40ms cooldown).
const TraceFourCalls: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[465, 505]} to={[535, 505]} at={cue(1, 0.0)} tone="red" arrow />
      <Link from={[915, 505]} to={[985, 505]} at={cue(2, 0.0)} tone="amber" arrow />
      <Link from={[1365, 505]} to={[1435, 505]} at={cue(3, 0.0)} tone="green" arrow />

      <Card
        x={275}
        y={505}
        w={380}
        h={250}
        variant="outline"
        tone="amber"
        icon={TriangleAlert}
        label="Call 1: Fail"
        sub="Timeout · Fallback · Closed"
        labelSize={21}
        at={cue(0, 0.2)}
      />
      <Card
        x={725}
        y={505}
        w={380}
        h={250}
        tone="red"
        icon={ShieldAlert}
        label="Call 2: Fail"
        sub="Hits threshold 2 → OPEN"
        labelSize={21}
        at={cue(1, 0.0)}
        badge={{ kind: 'x', at: cue(1, 0.5) }}
      />
      <Card
        x={1175}
        y={505}
        w={380}
        h={250}
        variant="outline"
        tone="amber"
        icon={Zap}
        label="Call 3: Fast-Fail"
        sub="Top Bestsellers (skips call)"
        labelSize={20}
        at={cue(2, 0.0)}
        badge={{ kind: 'warn', at: cue(2, 0.8) }}
      />
      <Card
        x={1625}
        y={505}
        w={380}
        h={250}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Call 4: Probe OK"
        sub="After 50 ms → CLOSED"
        labelSize={21}
        at={cue(3, 0.0)}
        badge={{ kind: 'check', at: cue(3, 0.8) }}
      />
      <Chip x={960} y={810} icon={Clock} text="threshold: 2 · resetMs: 40 ms cooldown" tone="teal" at={cue(0, 0.1)} />
    </>
  );
};

// 9. Production tuning: min request volume & slow-call threshold.
const ProductionVolumeAndSlow: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={495}
        w={640}
        h={310}
        variant="outline"
        tone="blue"
        icon={Activity}
        label="Min Request Volume"
        sub="Don't trip at 50% of 2 calls · Require ≥ 20 calls"
        labelSize={23}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(2, 1.4) }}
      />
      <Card
        x={1385}
        y={495}
        w={640}
        h={310}
        variant="outline"
        tone="amber"
        icon={Gauge}
        label="Slow-Call Threshold"
        sub="200 OK in 6s stalls threads · > 1,500 ms = failure"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'warn', at: cue(3, 1.2) }}
      />
      <Chip x={960} y={805} icon={ShieldCheck} text="Resilience4j · Polly · Envoy outlier detection" tone="teal" at={cue(0, 0.2)} />
    </>
  );
};

// 10. Half-Open concurrency cap: 500 stampede vs 3 probes.
const HalfOpenCap: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={515}
        w={640}
        h={310}
        variant="outline"
        tone="red"
        icon={Users}
        label="500 Concurrent Requests"
        sub="Stampedes a barely-recovered database"
        labelSize={23}
        at={cue(1, 0.1)}
        badge={{ kind: 'x', at: cue(1, 1.1) }}
      />
      <Card
        x={1385}
        y={515}
        w={640}
        h={310}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Cap Half-Open: 3 Probes"
        sub="Confirms recovery smoothly before closing"
        labelSize={23}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.3) }}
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
        icon={Ban}
        label="Tripping on 4xx Errors"
        sub="Bot 404s on /books/9999999 shouldn't trip it"
        labelSize={21}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(0, 0.9) }}
      />
      <Card
        x={1380}
        y={395}
        w={660}
        h={210}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="Sharing One Breaker"
        sub="Sick Reviews API shouldn't cut off Payments"
        labelSize={21}
        at={cue(1, 0.1)}
        badge={{ kind: 'x', at: cue(1, 0.9) }}
      />
      <Card
        x={540}
        y={675}
        w={660}
        h={210}
        variant="outline"
        tone="red"
        icon={Database}
        label="Uncached Fallback Query"
        sub="Keep fallbacks cheap, local, or static"
        labelSize={21}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.6) }}
      />
      <Card
        x={1380}
        y={675}
        w={660}
        h={210}
        variant="outline"
        tone="red"
        icon={BellOff}
        label="Silent Open Breakers"
        sub="Always alert on state == OPEN"
        labelSize={21}
        at={cue(2, 1.4)}
        badge={{ kind: 'x', at: cue(2, 1.9) }}
      />
    </>
  );
};

// 12. Close: Recap + Next 15.3 Bulkheads and load shedding.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Closed → Open (fast-fail) → Half-Open (probe)',
    'Cheap fallbacks & 5xx / timeout-only failures',
    'Tune min volume, slow-call limits & probe caps',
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
              left: 265,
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
      <Card x={960} y={785} w={1060} h={140} variant="outline" icon={ArrowRight} label="Next · 15.3 Bulkheads and load shedding" labelSize={26} at={cue(2, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: CLOSED -> OPEN (fast-fail) -> HALF-OPEN triangle/loop. */
const ThumbArt: FC = () => {
  return (
    <>
      <Link from={[1415, 360]} to={[1575, 360]} at={-1} tone="red" arrow />
      <Link from={[1705, 440]} to={[1530, 585]} at={-1} tone="amber" arrow />
      <Link from={[1470, 585]} to={[1300, 440]} at={-1} tone="green" arrow />
      <Card x={1295} y={360} w={240} h={155} variant="outline" tone="green" icon={ShieldCheck} label="Closed" sub="Normal" labelSize={19} at={-1} badge={{ kind: 'check', at: -1 }} />
      <Card x={1705} y={360} w={260} h={155} tone="red" icon={Ban} label="Open" sub="Fast-fail" labelSize={19} at={-1} badge={{ kind: 'x', at: -1 }} />
      <Card x={1500} y={665} w={300} h={155} variant="outline" tone="amber" icon={Activity} label="Half-Open" sub="Probe recovery" labelSize={19} at={-1} badge={{ kind: 'warn', at: -1 }} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 15.2', title: 'Circuit ==breakers==', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 17.3 },
  { Scene: WhyCircuitBreakers, still: 14.9 },
  { Scene: ClosedState, still: 15.6 },
  { Scene: OpenAndHalfOpen, still: 12.8 },
  { Scene: SequenceWalkthrough, still: 17.8 },
  { Scene: MythStatusCodes, still: 17.1 },
  { Scene: StateMachineCode, still: 15.9 },
  { Scene: TraceFourCalls, still: 16.8 },
  { Scene: ProductionVolumeAndSlow, still: 18.1 },
  { Scene: HalfOpenCap, still: 13.8 },
  { Scene: CommonMistakes, still: 15.3 },
  { Scene: Close, still: 14.0 },
];
