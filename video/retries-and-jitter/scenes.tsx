// Scenes for lesson 13.2, "Retries, exponential backoff and jitter". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Ban,
  Check,
  Clock,
  Code2,
  Database,
  Layers,
  RefreshCw,
  Server,
  ShieldAlert,
  TriangleAlert,
  Users,
  WifiOff,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: 5,000 shoppers retrying every 100ms slam recovering DB with 50,000 req/s.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[690, 525]} to={[1210, 525]} at={cue(2, 0.2)} tone="red" arrow label="50,000 req/s retry storm" packetEvery={10} packetDur={12} />

      <Card x={455} y={525} w={470} h={220} variant="outline" tone="amber" icon={Users} label="5,000 shoppers" sub="Immediate 100 ms retry loop" labelSize={23} at={cue(1, 0.1)} />
      <Card
        x={1455}
        y={525}
        w={490}
        h={220}
        tone="red"
        icon={Database}
        label="Inventory DB"
        sub="2s blip · Self-inflicted DDoS"
        labelSize={23}
        at={cue(0, 0.1)}
        alertAt={cue(4, 0.1)}
        badge={{ kind: 'x', at: cue(4, 0.4) }}
      />
    </>
  );
};

// 2. Exponential backoff with cap: 100ms -> 200ms -> 400ms -> 800ms up to 10s cap.
const ExponentialBackoff: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={275} text="ceiling = min(max_cap, base × 2^attempt)" tone="teal" at={cue(0, 0.1)} />

      <Link from={[410, 540]} to={[570, 540]} at={cue(2, 0.2)} tone="blue" arrow label="×2" />
      <Link from={[880, 540]} to={[1040, 540]} at={cue(2, 0.6)} tone="teal" arrow label="×2" />
      <Link from={[1350, 540]} to={[1510, 540]} at={cue(3, 0.2)} tone="amber" arrow label="×2" />

      <Card x={255} y={540} w={310} h={190} variant="outline" tone="blue" icon={Clock} label="Attempt 0" sub="100 ms ceiling" labelSize={22} at={cue(2, 0.0)} />
      <Card x={725} y={540} w={310} h={190} variant="outline" tone="blue" icon={Clock} label="Attempt 1" sub="200 ms ceiling" labelSize={22} at={cue(2, 0.4)} />
      <Card x={1195} y={540} w={310} h={190} variant="outline" tone="teal" icon={Clock} label="Attempt 2" sub="400 ms ceiling" labelSize={22} at={cue(3, 0.0)} />
      <Card x={1665} y={540} w={310} h={190} variant="outline" tone="amber" icon={Clock} label="Attempt 3" sub="800 ms ceiling" labelSize={22} at={cue(3, 0.4)} />

      <Chip x={960} y={805} text="Cap ceiling at a max such as 10 s (10,000 ms)" tone="slate" at={cue(1, 0.1)} />
    </>
  );
};

// 3. Why backoff alone still spikes: 5,000 clients at T0 hit synchronized 100/200/400ms waves.
const BackoffWithoutJitter: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[695, 525]} to={[1200, 525]} at={cue(1, 0.1)} tone="red" arrow label="All sleep 100 ms" packetEvery={18} packetDur={14} />

      <Card x={460} y={525} w={470} h={220} variant="outline" tone="amber" icon={Users} label="5,000 clients at T0" sub="Fail on the same millisecond" labelSize={23} at={cue(0, 0.1)} />
      <Card
        x={1450}
        y={525}
        w={500}
        h={220}
        tone="red"
        icon={ShieldAlert}
        label="Synchronized waves"
        sub="Spikes at 100 ms · 200 ms · 400 ms"
        labelSize={23}
        at={cue(2, 0.1)}
        alertAt={cue(2, 0.4)}
        badge={{ kind: 'x', at: cue(3, 0.2) }}
      />
    </>
  );
};

// 4. Full jitter: random(0, ceiling) spreads 5,000 clients across 0..800ms.
const FullJitterComparison: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={495}
        w={620}
        h={260}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="Without jitter"
        sub="Synchronized 100 / 200 / 400 ms spikes"
        labelSize={25}
        at={cue(0, 0.2)}
        badge={{ kind: 'x', at: cue(0, 0.6) }}
      />
      <Card
        x={1385}
        y={495}
        w={620}
        h={260}
        tone="green"
        icon={Zap}
        label="Full jitter"
        sub="random(0, ceiling) · Smooth 0..800 ms spread"
        labelSize={25}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.3) }}
      />
      <Chip x={960} y={795} text="Marc Brooker (AWS) · Lowest server contention" tone="teal" at={cue(0, 0.4)} />
    </>
  );
};

// 5. What to retry: network drop/timeout (idempotent), 429 (Retry-After), 502/503/504.
const WhatToRetry: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={360}
        y={540}
        w={470}
        h={260}
        variant="outline"
        tone="green"
        icon={WifiOff}
        label="Network drop / timeout"
        sub="Idempotent calls only"
        labelSize={23}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(1, 0.6) }}
      />
      <Card
        x={960}
        y={540}
        w={470}
        h={260}
        variant="outline"
        tone="green"
        icon={Clock}
        label="429 Too many requests"
        sub="Respect Retry-After header"
        labelSize={23}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.6) }}
      />
      <Card
        x={1560}
        y={540}
        w={470}
        h={260}
        variant="outline"
        tone="green"
        icon={Server}
        label="502 · 503 · 504"
        sub="Temporary upstream restart or overload"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.6) }}
      />
    </>
  );
};

// 6. What never to retry: 400, 401, 403, 404, 422 permanent client errors.
const WhatNeverToRetry: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[805, 535]} to={[1125, 535]} at={cue(1, 0.2)} tone="red" arrow label="Never retry" />

      <Card
        x={515}
        y={535}
        w={580}
        h={250}
        variant="outline"
        tone="red"
        icon={Ban}
        label="400 · 401 · 403 · 404 · 422"
        sub="Permanent client / input error"
        labelSize={24}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(0, 0.7) }}
      />
      <Card
        x={1405}
        y={535}
        w={560}
        h={250}
        variant="outline"
        tone="amber"
        icon={TriangleAlert}
        label="Wastes load & clutters logs"
        sub="Invalid input fails the same way every time"
        labelSize={24}
        at={cue(2, 0.1)}
      />
    </>
  );
};

// 7. Myth vs fact: 3 retries across 4 layers = 81x amplification -> retry at one layer + 10% budget.
const MythLayeredRetries: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={355}
        w={1060}
        h={100}
        variant="outline"
        tone="slate"
        label="“3 retries at Browser, Gateway, Order, and Inventory = extra resilient”"
        labelSize={21}
        at={cue(0, 0.3)}
        strikeAt={cue(2, 0.1)}
      />
      <Card
        x={535}
        y={625}
        w={630}
        h={230}
        variant="outline"
        tone="red"
        icon={Layers}
        label="3^4 = 81× traffic amplification"
        sub="Layered retries multiply during outages"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.5) }}
      />
      <Card
        x={1385}
        y={625}
        w={630}
        h={230}
        tone="green"
        icon={Check}
        label="One edge layer + 10% budget"
        sub="Retry once near the caller edge"
        labelSize={23}
        at={cue(4, 0.1)}
        badge={{ kind: 'check', at: cue(4, 0.5) }}
      />
    </>
  );
};

// 8. Try it: bounded retry helper (compact JS code card).
const BoundedRetryCode: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const boxO = ease(frame, cue(0, 0.1), 10);
  const s1 = ease(frame, cue(1, 0.1), 10);
  const s2 = ease(frame, cue(2, 0.1), 10);
  const s3 = ease(frame, cue(3, 0.1), 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 250,
          top: 285,
          width: 1420,
          borderRadius: 22,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '26px 38px',
          fontFamily: FONT.mono,
          fontSize: 23,
          lineHeight: 1.68,
          color: '#e2e8f0',
          opacity: boxO,
          boxShadow: `0 0 28px ${alpha(theme.tones.teal, 18)}`,
        }}
      >
        <div style={{ color: theme.tones.teal, fontWeight: 700, fontFamily: FONT.sans, fontSize: 19, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>
          <Code2 size={19} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          src/retry.js · maxAttempts = 4
        </div>
        <div style={{ opacity: s1 }}>
          const transient = err.isNetworkError || RETRYABLE.has(err.status); <span style={{ color: '#94a3b8' }}>// 429, 502–504</span>
        </div>
        <div style={{ opacity: s2, color: theme.tones.amber }}>
          if (attempt === maxAttempts - 1 || !transient) throw err; <span style={{ color: '#94a3b8' }}>// stop on 4xx or cap</span>
        </div>
        <div style={{ opacity: s3, color: theme.tones.green }}>
          sleepMs = Math.floor(Math.random() * Math.min(capMs, baseMs * 2 ** attempt));
        </div>
      </div>
      <Chip x={960} y={810} text="Bounded attempts · Transient filter · Full jitter" tone="teal" at={cue(3, 0.4)} />
    </>
  );
};

// 9. Wait ceilings across attempts: baseMs=100, capMs=5000 -> [0,100), [0,200), [0,400), Attempt 3 throws.
const WaitCeilings: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={275} text="baseMs = 100 · capMs = 5,000 · maxAttempts = 4" tone="blue" at={cue(0, 0.1)} />

      <Link from={[410, 540]} to={[570, 540]} at={cue(1, 0.4)} tone="teal" arrow />
      <Link from={[880, 540]} to={[1040, 540]} at={cue(2, 0.3)} tone="amber" arrow />
      <Link from={[1350, 540]} to={[1510, 540]} at={cue(3, 0.0)} tone="green" arrow />

      <Card x={255} y={540} w={310} h={195} variant="outline" tone="teal" icon={Clock} label="Attempt 0 fails" sub="Sleep [0, 100 ms)" labelSize={21} at={cue(1, 0.1)} />
      <Card x={725} y={540} w={310} h={195} variant="outline" tone="teal" icon={Clock} label="Attempt 1 fails" sub="Sleep [0, 200 ms)" labelSize={21} at={cue(2, 0.0)} />
      <Card x={1195} y={540} w={310} h={195} variant="outline" tone="amber" icon={Clock} label="Attempt 2 fails" sub="Sleep [0, 400 ms)" labelSize={21} at={cue(2, 0.5)} />
      <Card
        x={1665}
        y={540}
        w={310}
        h={195}
        variant="outline"
        tone="green"
        icon={Check}
        label="Attempt 3 fails"
        sub="Throws cleanly · Bounded"
        labelSize={21}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.5) }}
      />
    </>
  );
};

// 10. Mistakes 1 & 2: uncapped retry loops & retrying 400 / 404.
const MistakesUncappedAnd4xx: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={530}
        y={535}
        w={640}
        h={290}
        variant="outline"
        tone="red"
        icon={RefreshCw}
        label="Mistake 1: No cap"
        sub="Infinite loops pin worker threads forever"
        labelSize={24}
        at={cue(1, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.3) }}
      />
      <Card
        x={1390}
        y={535}
        w={640}
        h={290}
        variant="outline"
        tone="red"
        icon={Ban}
        label="Mistake 2: Retrying 400 / 404"
        sub="Produces the same error 4 times and clutters logs"
        labelSize={24}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(4, 0.2) }}
      />
    </>
  );
};

// 11. Mistake 3: retrying POST /orders without an idempotency key -> duplicate customer orders.
const MistakePostWithoutIdempotency: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[485, 530]} to={[765, 530]} at={cue(1, 0.2)} tone="amber" arrow label="Full Jitter" packetAt={cue(1, 0.3)} packetDur={14} />
      <Link from={[1155, 530]} to={[1420, 530]} at={cue(3, 0.0)} tone="red" arrow packetAt={cue(3, 0.1)} packetDur={12} />

      <Card x={315} y={530} w={340} h={195} variant="outline" tone="amber" icon={WifiOff} label="Flaky Wi-Fi" sub="Connection drops" labelSize={22} at={cue(2, 0.1)} />
      <Card
        x={960}
        y={530}
        w={390}
        h={195}
        variant="outline"
        tone="red"
        icon={RefreshCw}
        label="Retry POST /orders"
        sub="No idempotency key"
        labelSize={22}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(0, 0.6) }}
      />
      <Card
        x={1605}
        y={530}
        w={370}
        h={195}
        tone="red"
        icon={ShieldAlert}
        label="Duplicate orders!"
        sub="Fixed in lesson 13.3"
        labelSize={22}
        at={cue(3, 0.1)}
        alertAt={cue(3, 0.3)}
        badge={{ kind: 'x', at: cue(3, 0.5) }}
      />
    </>
  );
};

// 12. Close: Recap + next lesson 13.3.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Exponential backoff doubles wait ceilings up to a cap',
    'Full jitter randomizes waits inside [0, ceiling)',
    'Retry transient errors only · Bound attempts at 1 layer',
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
              left: 310,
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
      <Card x={960} y={785} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 13.3 Idempotency keys" labelSize={26} at={cue(3, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(3, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: 5,000 failed clients -> No Jitter (spikes) vs Full Jitter (smooth spread). */
const ThumbArt: FC = () => {
  return (
    <>
      <Link from={[1365, 495]} to={[1465, 395]} at={-1} tone="red" arrow />
      <Link from={[1365, 575]} to={[1465, 675]} at={-1} tone="green" arrow />
      <Card x={1240} y={535} w={250} h={175} variant="outline" tone="amber" icon={Users} label="5,000 clients" sub="Failed at T0" labelSize={18} at={-1} />
      <Card x={1650} y={395} w={370} h={155} variant="outline" tone="red" icon={TriangleAlert} label="No jitter" sub="100 / 200 / 400 ms spikes" labelSize={19} at={-1} badge={{ kind: 'x', at: -1 }} />
      <Card x={1650} y={675} w={370} h={155} tone="green" icon={Zap} label="Full jitter" sub="Smooth 0–800 ms spread" labelSize={19} at={-1} badge={{ kind: 'check', at: -1 }} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 13.2', title: 'Retries, ==backoff== and jitter', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 16.5 },
  { Scene: ExponentialBackoff, still: 15.8 },
  { Scene: BackoffWithoutJitter, still: 14.3 },
  { Scene: FullJitterComparison, still: 16.8 },
  { Scene: WhatToRetry, still: 17.8 },
  { Scene: WhatNeverToRetry, still: 16.2 },
  { Scene: MythLayeredRetries, still: 17.8 },
  { Scene: BoundedRetryCode, still: 18.6 },
  { Scene: WaitCeilings, still: 15.6 },
  { Scene: MistakesUncappedAnd4xx, still: 15.4 },
  { Scene: MistakePostWithoutIdempotency, still: 14.4 },
  { Scene: Close, still: 17.2 },
];
