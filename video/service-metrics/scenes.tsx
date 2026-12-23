// Scenes for lesson 16.2, "Service metrics: RED and USE". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  AlertOctagon,
  ArrowRight,
  BarChart3,
  BellRing,
  Check,
  Cpu,
  Database,
  FileCode2,
  FileText,
  Gauge,
  HardDrive,
  Hourglass,
  Layers,
  LayoutGrid,
  Link2Off,
  ListChecks,
  Server,
  ShieldAlert,
  ShieldCheck,
  Timer,
  TriangleAlert,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: 80 random graphs vs RED & USE checklists.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={525}
        w={650}
        h={335}
        variant="outline"
        tone="red"
        icon={LayoutGrid}
        label="80 Random Graphs"
        sub="GC counts · Kernel interrupts · Context switches"
        labelSize={23}
        at={cue(1, 0.1)}
        badge={{ kind: 'x', at: cue(2, 1.8) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={335}
        variant="outline"
        tone="teal"
        icon={ListChecks}
        label="RED & USE Checklists"
        sub="RED for services · USE for infrastructure"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(4, 1.0) }}
      />
    </>
  );
};

// 2. RED method: Rate, Errors, Duration.
const RedMethod: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={380}
        y={495}
        w={500}
        h={305}
        variant="outline"
        tone="teal"
        icon={Activity}
        label="R · Rate"
        sub="Requests per second"
        labelSize={24}
        at={cue(1, 0.0)}
      />
      <Card
        x={960}
        y={495}
        w={500}
        h={305}
        variant="outline"
        tone="red"
        icon={AlertOctagon}
        label="E · Errors"
        sub="Failed requests per second"
        labelSize={24}
        at={cue(1, 1.9)}
      />
      <Card
        x={1540}
        y={495}
        w={500}
        h={305}
        variant="outline"
        tone="blue"
        icon={Timer}
        label="D · Duration"
        sub="Latency distribution"
        labelSize={24}
        at={cue(2, 0.1)}
      />
      <Chip x={960} y={810} icon={Server} text="Tom Wilkie · Request-driven APIs & microservices" tone="teal" at={cue(0, 0.2)} />
    </>
  );
};

// 3. USE method: Utilization, Saturation, Errors.
const UseMethod: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={380}
        y={495}
        w={500}
        h={305}
        variant="outline"
        tone="blue"
        icon={Gauge}
        label="U · Utilization"
        sub="% busy"
        labelSize={24}
        at={cue(2, 0.0)}
      />
      <Card
        x={960}
        y={495}
        w={500}
        h={305}
        variant="outline"
        tone="amber"
        icon={Hourglass}
        label="S · Saturation"
        sub="Queue length or wait time"
        labelSize={24}
        at={cue(2, 2.0)}
      />
      <Card
        x={1540}
        y={495}
        w={500}
        h={305}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="E · Errors"
        sub="Hardware or dropped packets"
        labelSize={24}
        at={cue(3, 0.1)}
      />
      <Chip x={960} y={810} icon={HardDrive} text="Brendan Gregg · CPU, disk, RAM, DB pools, NICs" tone="blue" at={cue(0, 0.2)} />
    </>
  );
};

// 4. Symptom on top (RED), cause underneath (USE), plus Four Golden Signals.
const RedPlusUseSymptomCause: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[960, 462]} to={[960, 560]} at={cue(2, 0.1)} tone="amber" arrow packetAt={cue(2, 0.3)} packetDur={14} />

      <Card
        x={960}
        y={360}
        w={1040}
        h={200}
        variant="outline"
        tone="amber"
        icon={BellRing}
        label="RED · Symptom (User Impact)"
        sub="Checkout p99 jumped to 1.8 s"
        labelSize={24}
        at={cue(1, 0.1)}
        badge={{ kind: 'warn', at: cue(1, 3.0) }}
      />
      <Card
        x={960}
        y={665}
        w={1040}
        h={200}
        variant="outline"
        tone="blue"
        icon={Database}
        label="USE · Cause (Resource Bottleneck)"
        sub="Postgres pool 100% utilized · 95 waiting queries"
        labelSize={24}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(3, 1.5) }}
      />
      <Chip x={960} y={850} icon={Layers} text="Four Golden Signals: Latency · Traffic · Errors · Saturation" tone="teal" at={cue(0, 0.2)} />
    </>
  );
};

// 5. Histograms across pods.
const HistogramsAcrossPods: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[860, 505]} to={[1060, 505]} at={cue(3, 0.0)} tone="teal" arrow packetAt={cue(3, 0.2)} packetDur={14} />

      <Card
        x={535}
        y={505}
        w={650}
        h={320}
        variant="outline"
        tone="blue"
        icon={Server}
        label="20 BookShelf Pods"
        sub='Buckets: le="0.05", "0.1", "0.3", "1.0" s'
        labelSize={23}
        at={cue(0, 0.1)}
      />
      <Card
        x={1385}
        y={505}
        w={650}
        h={320}
        variant="outline"
        tone="teal"
        icon={BarChart3}
        label="Central PromQL"
        sub="histogram_quantile(0.99, sum by (le) ...)"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 1.8) }}
      />
      <Chip x={960} y={810} icon={TriangleAlert} text="Never average pre-calculated p99 across servers" tone="amber" at={cue(2, 0.0)} />
    </>
  );
};

// 6. Cardinality trap: safe vs dangerous labels.
const CardinalityTrap: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={505}
        w={650}
        h={335}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Safe Labels (Dozens)"
        sub="service · method · route · status_class"
        labelSize={23}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(2, 1.2) }}
      />
      <Card
        x={1385}
        y={505}
        w={650}
        h={335}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="Dangerous Labels (Millions)"
        sub="user_id · order_id · request_id · raw URLs"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(3, 2.2) }}
      />
      <Chip x={960} y={820} icon={Database} text="Every unique label tuple creates a time series in RAM" tone="amber" at={cue(0, 0.2)} />
    </>
  );
};

// 7. Myth vs fact: never put user_id in Prometheus labels.
const MythPerCustomerLabels: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={245} caps size={19} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={330}
        w={1160}
        h={92}
        variant="outline"
        tone="slate"
        label="“Add user_id as a Prometheus label for per-customer graphs”"
        labelSize={21}
        at={cue(0, 0.2)}
        strikeAt={cue(2, 0.0)}
      />
      <Link from={[860, 650]} to={[1060, 650]} at={cue(4, 0.0)} tone="green" arrow packetAt={cue(4, 0.2)} packetDur={14} />

      <Card
        x={535}
        y={650}
        w={650}
        h={275}
        variant="outline"
        tone="red"
        icon={AlertOctagon}
        label="1M × 10 = 10M Series"
        sub="Active in RAM · Prometheus OOM crash"
        labelSize={23}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(3, 1.0) }}
      />
      <Card
        x={1385}
        y={650}
        w={650}
        h={275}
        variant="outline"
        tone="green"
        icon={FileText}
        label="Logs & Traces"
        sub="Keep high-cardinality IDs here instead"
        labelSize={23}
        at={cue(4, 0.1)}
        badge={{ kind: 'check', at: cue(4, 1.2) }}
      />
    </>
  );
};

// 8. PromQL RED alerts YAML.
const PromqlRedAlerts: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const codeO = ease(frame, cue(0, 0.1), 10);
  const hlP99 = frame >= cue(2, 0.0);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 250,
          top: 300,
          width: 1420,
          height: 440,
          borderRadius: 24,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '34px 44px',
          boxSizing: 'border-box',
          fontFamily: FONT.mono,
          fontSize: 24,
          lineHeight: 1.65,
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
            fontSize: 19,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 14,
          }}
        >
          <FileCode2 size={19} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          alerts/checkout-red-use.yaml
        </div>
        <div style={{ color: theme.tones.red }}>alert: CheckoutHighErrorRate</div>
        <div style={{ marginBottom: 18 }}>
          &nbsp;&nbsp;sum(rate(5xx[5m])) / sum(rate(total[5m])) &gt; 0.01&nbsp;&nbsp;
          <span style={{ color: theme.tones.slate }}># for: 5m · page</span>
        </div>
        <div
          style={{
            background: hlP99 ? alpha(theme.tones.amber, 16) : 'transparent',
            borderRadius: 10,
            padding: '8px 14px',
            margin: '0 -14px',
          }}
        >
          <div style={{ color: theme.tones.amber }}>alert: CheckoutHighP99Latency</div>
          <div>
            &nbsp;&nbsp;histogram_quantile(0.99, sum by (le) (...)) &gt; 0.300&nbsp;&nbsp;
            <span style={{ color: theme.tones.slate }}># 5m · page</span>
          </div>
        </div>
      </div>
      <Chip x={960} y={830} icon={BellRing} text="Pages directly on customer-facing checkout SLO" tone="teal" at={cue(1, 0.2)} />
    </>
  );
};

// 9. PromQL USE saturation alert.
const PromqlUseAlert: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[545, 515]} to={[735, 515]} at={cue(1, 0.4)} tone="amber" arrow packetAt={cue(2, 0.1)} packetDur={14} />
      <Link from={[1185, 515]} to={[1375, 515]} at={cue(3, 0.0)} tone="green" arrow packetAt={cue(3, 0.2)} packetDur={14} />

      <Card
        x={330}
        y={515}
        w={430}
        h={265}
        variant="outline"
        tone="amber"
        icon={Database}
        label="OrdersDbPoolSaturated"
        sub="waiting_clients > 10 · 2m"
        labelSize={19}
        at={cue(1, 0.0)}
      />
      <Card
        x={960}
        y={515}
        w={450}
        h={265}
        variant="outline"
        tone="blue"
        icon={BellRing}
        label="Early Warning"
        sub="severity: warning"
        labelSize={22}
        at={cue(2, 0.2)}
      />
      <Card
        x={1590}
        y={515}
        w={430}
        h={265}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Prevents 5xx Cascade"
        sub="Act before timeouts hit"
        labelSize={20}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 1.0) }}
      />
    </>
  );
};

// 10. Mistakes 1 & 2: raw URLs & raw error counts.
const MistakesUrlsAndCounts: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={515}
        w={650}
        h={330}
        variant="outline"
        tone="red"
        icon={Link2Off}
        label="Raw URL Paths"
        sub="/books/123 explodes · Use /books/:isbn"
        labelSize={23}
        at={cue(1, 0.0)}
        badge={{ kind: 'x', at: cue(2, 0.6) }}
      />
      <Card
        x={1385}
        y={515}
        w={650}
        h={330}
        variant="outline"
        tone="red"
        icon={AlertOctagon}
        label="Raw Error Counts"
        sub="10/min = 83% at 12 req/min vs 0.002% at 500,000"
        labelSize={23}
        at={cue(3, 0.0)}
        badge={{ kind: 'x', at: cue(4, 1.8) }}
      />
    </>
  );
};

// 11. Mistakes 3 & 4: utilization without saturation & missing zero-traffic alert.
const MistakesSatAndZero: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={515}
        w={650}
        h={330}
        variant="outline"
        tone="red"
        icon={Cpu}
        label="Utilization Alone"
        sub="85% CPU + 0 queue = OK · long queue = slow p99"
        labelSize={23}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(1, 1.6) }}
      />
      <Card
        x={1385}
        y={515}
        w={650}
        h={330}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="No Zero-Traffic Alert"
        sub="0 / 0 = NaN silences ratio alerts · Add probe"
        labelSize={23}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.8) }}
      />
    </>
  );
};

// 12. Close: mirrors lesson closing line -> Next 16.3 Distributed tracing.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'RED for services · USE for infrastructure',
    'Histograms + histogram_quantile() across pods',
    'Strictly low-cardinality Prometheus labels',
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
              letterSpacing: '0.04em',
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
      <Card x={960} y={785} w={1140} h={140} variant="outline" icon={ArrowRight} label="Next · 16.3 Distributed tracing" labelSize={24} at={cue(2, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: Top RED card flowing down to USE card. */
const ThumbArt: FC = () => {
  return (
    <>
      <Link from={[1505, 480]} to={[1505, 595]} at={-1} tone="amber" arrow />
      <Card x={1505} y={390} w={420} h={180} tone="teal" icon={Activity} label="RED · Services" sub="Rate · Errors · Duration" labelSize={21} at={-1} badge={{ kind: 'check', at: -1 }} />
      <Card x={1505} y={690} w={420} h={180} variant="outline" tone="blue" icon={Database} label="USE · Infra" sub="Util · Saturation · Errors" labelSize={21} at={-1} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 16.2', title: 'Service metrics: ==RED & USE==', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 18.4 },
  { Scene: RedMethod, still: 12.8 },
  { Scene: UseMethod, still: 16.2 },
  { Scene: RedPlusUseSymptomCause, still: 19.2 },
  { Scene: HistogramsAcrossPods, still: 16.3 },
  { Scene: CardinalityTrap, still: 19.0 },
  { Scene: MythPerCustomerLabels, still: 17.2 },
  { Scene: PromqlRedAlerts, still: 15.6 },
  { Scene: PromqlUseAlert, still: 14.3 },
  { Scene: MistakesUrlsAndCounts, still: 17.4 },
  { Scene: MistakesSatAndZero, still: 15.2 },
  { Scene: Close, still: 16.2 },
];
