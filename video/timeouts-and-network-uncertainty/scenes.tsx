// Scenes for lesson 13.1, "Network uncertainty and timeouts". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Ban,
  Check,
  Clock,
  CreditCard,
  Database,
  Globe,
  RefreshCw,
  Server,
  ShieldAlert,
  Timer,
  TriangleAlert,
  WifiOff,
  XCircle,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: local function returns result or error; network call can hang with no reply.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={540}
        y={540}
        w={580}
        h={280}
        variant="outline"
        tone="blue"
        icon={Server}
        label="Local function"
        sub="Returns a result or throws an error"
        labelSize={25}
        at={cue(0, 0.1)}
      />
      <Card
        x={1380}
        y={540}
        w={580}
        h={280}
        tone="red"
        icon={Clock}
        label="Network call"
        sub="No reply at all · Hanging dependency"
        labelSize={25}
        at={cue(1, 0.1)}
        alertAt={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.4) }}
      />
    </>
  );
};

// 2. Two Generals Problem: infinite ack chain across a hostile valley -> never 100% certainty.
const TwoGenerals: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[520, 505]} to={[765, 505]} at={cue(1, 0.1)} tone="blue" arrow label="Attack message" packetAt={cue(1, 0.2)} packetDur={16} />
      <Link from={[1155, 475]} to={[1400, 475]} at={cue(2, 0.1)} tone="teal" arrow label="Ack?" packetAt={cue(2, 0.2)} packetDur={16} />
      <Link from={[1400, 545]} to={[1155, 545]} at={cue(3, 0.1)} tone="red" dashed arrow label="Ack of ack?" labelSide="below" />

      <Card x={340} y={505} w={360} h={195} variant="outline" tone="blue" icon={Server} label="General 1" sub="Opposite hill" labelSize={23} at={cue(0, 0.1)} />
      <Card x={960} y={505} w={390} h={195} variant="outline" tone="amber" icon={WifiOff} label="Hostile valley" sub="Unreliable channel" labelSize={23} at={cue(1, 0.1)} />
      <Card x={1580} y={505} w={360} h={195} variant="outline" tone="blue" icon={Server} label="General 2" sub="Infinite ack chain" labelSize={23} at={cue(2, 0.1)} />

      <Chip x={960} y={795} icon={TriangleAlert} text="Never 100% certainty over an unreliable channel" tone="amber" at={cue(4, 0.1)} />
    </>
  );
};

// 3. Three RPC states: Checkout -> Payment Gateway -> Success / Failure / Unknown.
const ThreeRpcStates: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[475, 540]} to={[685, 540]} at={cue(0, 0.2)} tone="teal" arrow packetEvery={22} packetDur={14} />
      <Link from={[1045, 495]} to={[1295, 360]} at={cue(2, 0.0)} tone="green" arrow />
      <Link from={[1045, 540]} to={[1295, 540]} at={cue(3, 0.0)} tone="amber" arrow />
      <Link from={[1045, 585]} to={[1295, 720]} at={cue(4, 0.0)} tone="red" arrow />

      <Card x={305} y={540} w={340} h={185} variant="outline" tone="blue" icon={Server} label="Checkout" sub="BookShelf RPC" labelSize={22} at={cue(0, 0.1)} />
      <Card x={865} y={540} w={360} h={185} variant="outline" tone="teal" icon={CreditCard} label="Payment gateway" sub="Three outcomes" labelSize={22} at={cue(1, 0.0)} />

      <Card x={1545} y={360} w={500} h={145} variant="outline" tone="green" icon={Check} label="1. Success" sub="200 OK / 201 Created · Charged" labelSize={21} at={cue(2, 0.1)} badge={{ kind: 'check', at: cue(2, 0.5) }} />
      <Card x={1545} y={540} w={500} h={145} variant="outline" tone="amber" icon={XCircle} label="2. Failure" sub="400 / 402 · Not charged" labelSize={21} at={cue(3, 0.1)} />
      <Card x={1545} y={720} w={500} h={145} tone="red" icon={Clock} label="3. Unknown" sub="Timeout · No reply before deadline" labelSize={21} at={cue(4, 0.1)} alertAt={cue(4, 0.4)} badge={{ kind: 'warn', at: cue(4, 0.6) }} />
    </>
  );
};

// 4. Timeout sequence walk-through: $38.00 charged, switch reboot drops 200 OK, 5s timeout -> Unknown.
const TimeoutSequence: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[445, 505]} to={[780, 505]} at={cue(0, 0.2)} tone="blue" arrow label="POST /charges" packetAt={cue(0, 0.3)} packetDur={14} />
      <Link from={[1140, 505]} to={[1475, 505]} at={cue(2, 0.1)} tone="red" dashed arrow label="200 OK dropped" packetAt={cue(2, 0.2)} packetDur={12} />

      <Card x={285} y={505} w={320} h={190} variant="outline" tone="blue" icon={Server} label="Checkout service" sub="Waits up to 5s" labelSize={22} at={cue(0, 0.1)} />
      <Card x={960} y={505} w={360} h={190} tone="green" icon={CreditCard} label="Payment gateway" sub="Card charged ($38.00)" labelSize={22} at={cue(1, 0.1)} badge={{ kind: 'check', at: cue(1, 0.5) }} />
      <Card x={1635} y={505} w={320} h={190} variant="outline" tone="red" icon={WifiOff} label="Switch reboot" sub="Drops receipt in flight" labelSize={22} at={cue(2, 0.1)} badge={{ kind: 'x', at: cue(2, 0.5) }} />

      <Chip x={960} y={790} icon={TriangleAlert} text="After 5s timeout · Checkout state is UNKNOWN" tone="amber" at={cue(3, 0.1)} />
    </>
  );
};

// 5. Myth vs fact: 5s timeout != failure; only means you stopped waiting.
const MythTimeoutFailure: FC = () => {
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
        label="“A 5-second timeout means the remote server failed”"
        labelSize={22}
        at={cue(0, 0.3)}
        strikeAt={cue(2, 0.1)}
      />
      <Card
        x={540}
        y={625}
        w={620}
        h={230}
        variant="outline"
        tone="red"
        icon={RefreshCw}
        label="Blind POST /charges retry"
        sub="Can double-charge the customer"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.5) }}
      />
      <Card
        x={1380}
        y={625}
        w={620}
        h={230}
        tone="green"
        icon={Timer}
        label="Stopped waiting only"
        sub="Lesson 13.3 solves retries with idempotency keys"
        labelSize={23}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(4, 0.3) }}
      />
    </>
  );
};

// 6. Missing timeouts crash clusters: frozen downstream DB holds caller threads & sockets open.
const MissingTimeoutsCrash: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[535, 530]} to={[760, 530]} at={cue(1, 0.2)} tone="amber" arrow label="Held open" packetEvery={16} packetDur={14} />
      <Link from={[1160, 530]} to={[1400, 530]} at={cue(3, 0.0)} tone="red" arrow label="Pool full" packetAt={cue(3, 0.1)} packetDur={12} />

      <Card x={340} y={530} w={390} h={195} variant="outline" tone="blue" icon={Server} label="Caller threads" sub="Default: no timeout" labelSize={22} at={cue(0, 0.1)} />
      <Card x={960} y={530} w={400} h={195} variant="outline" tone="amber" icon={Database} label="Frozen DB" sub="Never sends a reply" labelSize={22} at={cue(2, 0.1)} />
      <Card
        x={1595}
        y={530}
        w={390}
        h={195}
        tone="red"
        icon={ShieldAlert}
        label="Cluster crash!"
        sub="Threads & sockets exhausted"
        labelSize={23}
        at={cue(3, 0.1)}
        alertAt={cue(3, 0.3)}
        badge={{ kind: 'x', at: cue(3, 0.6) }}
      />
    </>
  );
};

// 7. Two explicit timeouts: connection (1-3s) and read (p99 + margin).
const TwoExplicitTimeouts: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={540}
        y={505}
        w={620}
        h={260}
        variant="outline"
        tone="blue"
        icon={Globe}
        label="Connection timeout"
        sub="1–3 seconds · TCP + TLS handshake · Fail fast"
        labelSize={25}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.6) }}
      />
      <Card
        x={1380}
        y={505}
        w={620}
        h={260}
        variant="outline"
        tone="teal"
        icon={Timer}
        label="Read / request timeout"
        sub="Calibrated from p99 + margin · Wait limit"
        labelSize={25}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.6) }}
      />
      <Chip x={960} y={795} text="Configure on every HTTP · gRPC · Redis · PostgreSQL client" tone="teal" at={cue(0, 0.2)} />
    </>
  );
};

// 8. Multi-hop timeout budget problem: 3.0s total -> Checkout spent 2.6s -> Inventory has 0.4s left.
const TimeoutBudgetProblem: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[515, 525]} to={[770, 525]} at={cue(1, 0.2)} tone="blue" arrow label="3.0 s deadline" packetAt={cue(1, 0.3)} packetDur={14} />
      <Link from={[1150, 525]} to={[1385, 525]} at={cue(2, 0.2)} tone="red" arrow label="0.4 s remaining" packetAt={cue(2, 0.3)} packetDur={14} />

      <Card x={335} y={525} w={360} h={195} variant="outline" tone="blue" icon={Globe} label="Browser" sub="3.0 s total budget" labelSize={22} at={cue(1, 0.1)} />
      <Card x={960} y={525} w={380} h={195} variant="outline" tone="amber" icon={Server} label="Checkout" sub="Already spent 2.6 s" labelSize={22} at={cue(2, 0.1)} />
      <Card
        x={1590}
        y={525}
        w={410}
        h={195}
        tone="red"
        icon={Clock}
        label="Inventory: 0.4 s left"
        sub="Not a fresh 3.0 s!"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'warn', at: cue(3, 0.5) }}
      />
    </>
  );
};

// 9. Deadline propagation in action: Reader 3.0s -> Gateway -0.5s -> Order -2.6s -> Inventory expired -> 0 DB work.
const DeadlinePropagation: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={275} text="X-Request-Deadline (HTTP) · Native gRPC deadlines" tone="teal" at={cue(0, 0.1)} />

      <Link from={[410, 540]} to={[550, 540]} at={cue(2, 0.1)} tone="blue" arrow />
      <Link from={[870, 540]} to={[1015, 540]} at={cue(2, 0.3)} tone="amber" arrow />
      <Link from={[1335, 540]} to={[1490, 540]} at={cue(3, 0.0)} tone="red" arrow />

      <Card x={255} y={540} w={310} h={185} variant="outline" tone="slate" icon={Globe} label="Reader" sub="3.0 s budget" labelSize={21} at={cue(2, 0.0)} />
      <Card x={710} y={540} w={320} h={185} variant="outline" tone="blue" icon={Server} label="API gateway" sub="-0.5 s" labelSize={21} at={cue(2, 0.2)} />
      <Card x={1175} y={540} w={320} h={185} variant="outline" tone="amber" icon={Server} label="Order service" sub="-2.6 s" labelSize={21} at={cue(2, 0.4)} />
      <Card
        x={1655}
        y={540}
        w={330}
        h={185}
        variant="outline"
        tone="green"
        icon={Ban}
        label="Inventory"
        sub="Expired · 0 DB work"
        labelSize={21}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.6) }}
      />

      <Chip x={960} y={805} icon={Check} text="Canceled immediately when caller budget expires" tone="green" at={cue(3, 0.5)} />
    </>
  );
};

// 10. Mistakes 1 & 2: infinite default timeouts and 10s downstream > 3s upstream.
const MistakesDefaultsMismatch: FC = () => {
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
        icon={Clock}
        label="Mistake 1: Default timeouts"
        sub="Infinite reads let one stalled peer exhaust all threads"
        labelSize={24}
        at={cue(1, 0.1)}
        badge={{ kind: 'x', at: cue(1, 0.7) }}
      />
      <Card
        x={1390}
        y={535}
        w={640}
        h={290}
        variant="outline"
        tone="red"
        icon={Database}
        label="Mistake 2: 10s DB > 3s order"
        sub="Inventory wastes 7s on queries after Order hung up"
        labelSize={24}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.2) }}
      />
    </>
  );
};

// 11. Mistake 3: treating POST timeouts as confirmed failures.
const MistakeTimeoutAsFailure: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={275} icon={TriangleAlert} text="Mistake 3 · State-changing POST timeout" tone="amber" at={cue(0, 0.1)} />
      <Card
        x={540}
        y={565}
        w={600}
        h={250}
        variant="outline"
        tone="red"
        icon={XCircle}
        label="Assume confirmed failure"
        sub="Never assume a timed-out POST did not happen"
        labelSize={24}
        at={cue(1, 0.1)}
        strikeAt={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.3) }}
      />
      <Card
        x={1380}
        y={565}
        w={600}
        h={250}
        variant="outline"
        tone="amber"
        icon={TriangleAlert}
        label="State is Unknown"
        sub="Work may have committed before reply dropped"
        labelSize={24}
        at={cue(1, 0.3)}
        badge={{ kind: 'warn', at: cue(2, 0.3) }}
      />
    </>
  );
};

// 12. Close: Recap + next lesson 13.2.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Two Generals: every RPC is Success, Failure, or Unknown',
    'Set connection (1–3s) and read (p99 + margin) timeouts',
    'Propagate deadlines so downstream hops cancel on expiry',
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
      <Card x={960} y={785} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 13.2 Retries, exponential backoff and jitter" labelSize={25} at={cue(3, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(3, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: Checkout -> Payment Gateway ($38.00 charged) -> 200 OK dropped -> 5s Timeout Unknown. */
const ThumbArt: FC = () => {
  return (
    <>
      <Link from={[1390, 395]} to={[1525, 395]} at={-1} tone="blue" arrow />
      <Link from={[1675, 470]} to={[1465, 595]} at={-1} tone="red" dashed arrow />
      <Card x={1255} y={395} w={270} h={150} variant="outline" tone="blue" icon={Server} label="Checkout" sub="POST /charges" labelSize={19} at={-1} />
      <Card x={1675} y={395} w={300} h={150} tone="green" icon={CreditCard} label="Gateway" sub="$38.00 charged" labelSize={19} at={-1} badge={{ kind: 'check', at: -1 }} />
      <Card x={1465} y={675} w={430} h={160} variant="outline" tone="amber" icon={Clock} label="5s Timeout · Unknown" sub="200 OK reply dropped in flight" labelSize={20} at={-1} badge={{ kind: 'warn', at: -1 }} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 13.1', title: '==Network uncertainty== and timeouts', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 13.5 },
  { Scene: TwoGenerals, still: 19.2 },
  { Scene: ThreeRpcStates, still: 18.2 },
  { Scene: TimeoutSequence, still: 13.4 },
  { Scene: MythTimeoutFailure, still: 16.5 },
  { Scene: MissingTimeoutsCrash, still: 14.5 },
  { Scene: TwoExplicitTimeouts, still: 16.5 },
  { Scene: TimeoutBudgetProblem, still: 16.2 },
  { Scene: DeadlinePropagation, still: 19.3 },
  { Scene: MistakesDefaultsMismatch, still: 16.5 },
  { Scene: MistakeTimeoutAsFailure, still: 11.4 },
  { Scene: Close, still: 17.5 },
];
