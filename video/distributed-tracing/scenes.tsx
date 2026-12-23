// Scenes for lesson 16.3, "Distributed tracing". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  ArrowRight,
  Check,
  CreditCard,
  Database,
  Eye,
  FileCode2,
  Filter,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Link2Off,
  Lock,
  Mail,
  MemoryStick,
  Repeat,
  Server,
  ShieldCheck,
  Shuffle,
  TriangleAlert,
  Waypoints,
} from 'lucide-react';
import type { FC } from 'react';
import { Bar, Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: six disconnected service logs hide the 940 ms checkout stall.
const Hook: FC = () => {
  const { cue } = useScene();
  const topServices = [
    { x: 460, label: 'API Gateway', icon: Globe },
    { x: 960, label: 'Auth', icon: Lock },
    { x: 1460, label: 'Inventory', icon: Layers },
  ];
  const botServices = [
    { x: 460, label: 'Postgres', icon: Database },
    { x: 960, label: 'Redis', icon: Server },
    { x: 1460, label: 'Payments', icon: CreditCard },
  ];
  return (
    <>
      {topServices.map((s, i) => (
        <Card
          key={s.label}
          x={s.x}
          y={390}
          w={420}
          h={175}
          variant="outline"
          tone="slate"
          icon={s.icon}
          label={s.label}
          sub="Separate log stream"
          labelSize={22}
          at={cue(1, i * 0.45)}
        />
      ))}
      {botServices.map((s, i) => (
        <Card
          key={s.label}
          x={s.x}
          y={625}
          w={420}
          h={175}
          variant="outline"
          tone="slate"
          icon={s.icon}
          label={s.label}
          sub="Separate log stream"
          labelSize={22}
          at={cue(1, 1.35 + i * 0.45)}
        />
      ))}
      <Chip x={960} y={825} icon={TriangleAlert} text="p99: 120 ms → 940 ms · Which hop stalled?" tone="amber" at={cue(0, 0.2)} />
    </>
  );
};

// 2. Span waterfall: Payments HTTP eats 860 of 940 ms.
const SpanWaterfall: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const rows: { label: string; ms: string; startPx: number; w: number; tone: 'blue' | 'teal' | 'green' | 'red' | 'amber'; at: number }[] = [
    { label: 'API Gateway · span A', ms: '940 ms', startPx: 560, w: 940, tone: 'blue', at: cue(0, 0.1) },
    { label: 'Checkout API · span B', ms: '915 ms', startPx: 585, w: 915, tone: 'teal', at: cue(0, 0.4) },
    { label: 'Inventory RPC · span C', ms: '18 ms', startPx: 605, w: 28, tone: 'green', at: cue(1, 0.0) },
    { label: 'Postgres INSERT · span D', ms: '12 ms', startPx: 642, w: 22, tone: 'green', at: cue(1, 0.6) },
    { label: 'Payments HTTP · span E', ms: '860 ms!', startPx: 675, w: 810, tone: 'red', at: cue(2, 0.1) },
    { label: 'Kafka OrderCreated · F', ms: 'async', startPx: 1490, w: 54, tone: 'amber', at: cue(2, 0.6) },
  ];
  const boxO = ease(frame, cue(0, 0.0), 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 160,
          top: 280,
          width: 1600,
          height: 500,
          borderRadius: 24,
          border: `2px solid ${alpha(theme.tones.slate, 40)}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 4%, #050708)`,
          opacity: boxO,
        }}
      />
      {rows.map((r, i) => {
        const y = 345 + i * 74;
        const o = ease(frame, r.at, 8);
        return (
          <div key={r.label}>
            <div
              style={{
                position: 'absolute',
                left: 195,
                top: y - 16,
                width: 340,
                textAlign: 'right',
                fontFamily: FONT.mono,
                fontSize: 21,
                fontWeight: 600,
                color: theme.tones[r.tone],
                opacity: o,
              }}
            >
              {r.label}
            </div>
            <Bar x={r.startPx} y={y} w={r.w} h={32} tone={r.tone} at={r.at} dur={18} />
            <div
              style={{
                position: 'absolute',
                left: 1580,
                top: y - 16,
                width: 140,
                textAlign: 'right',
                fontFamily: FONT.mono,
                fontSize: 21,
                fontWeight: 700,
                color: r.tone === 'red' ? theme.tones.red : '#e2e8f0',
                opacity: o,
              }}
            >
              {r.ms}
            </div>
          </div>
        );
      })}
      <Chip x={960} y={845} icon={Activity} text="trace_id links every span · Payments consumed 860 of 940 ms" tone="red" at={cue(2, 0.9)} />
    </>
  );
};

// 3. W3C traceparent header breakdown.
const W3cTraceparent: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const bannerO = ease(frame, cue(0, 0.1), 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 150,
          top: 300,
          width: 1620,
          height: 120,
          borderRadius: 20,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: FONT.mono,
          fontSize: 29,
          fontWeight: 700,
          opacity: bannerO,
          boxShadow: `0 0 26px ${alpha(theme.tones.teal, 18)}`,
          gap: 6,
        }}
      >
        <span style={{ color: '#94a3b8' }}>traceparent:&nbsp;</span>
        <span style={{ color: theme.tones.blue }}>00</span>
        <span style={{ color: '#64748b' }}>-</span>
        <span style={{ color: theme.tones.teal }}>4bf92f3577b34da6a3ce929d0e0e4736</span>
        <span style={{ color: '#64748b' }}>-</span>
        <span style={{ color: theme.tones.amber }}>00f067aa0ba902b7</span>
        <span style={{ color: '#64748b' }}>-</span>
        <span style={{ color: theme.tones.green }}>01</span>
      </div>

      <Card
        x={330}
        y={615}
        w={340}
        h={250}
        variant="outline"
        tone="blue"
        icon={KeyRound}
        label="00 · Version"
        sub="Spec version"
        labelSize={21}
        at={cue(1, 0.1)}
      />
      <Card
        x={750}
        y={615}
        w={380}
        h={250}
        variant="outline"
        tone="teal"
        icon={GitBranch}
        label="128-bit trace_id"
        sub="Shared across every service"
        labelSize={21}
        at={cue(1, 1.4)}
      />
      <Card
        x={1185}
        y={615}
        w={390}
        h={250}
        variant="outline"
        tone="amber"
        icon={Layers}
        label="64-bit parent_span_id"
        sub="Caller's span ID"
        labelSize={20}
        at={cue(2, 0.1)}
      />
      <Card
        x={1595}
        y={615}
        w={330}
        h={250}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="01 · Flag"
        sub="01 = sampled"
        labelSize={21}
        at={cue(2, 1.8)}
      />
    </>
  );
};

// 4. Async queues with Kafka: inject/extract traceparent via message headers.
const AsyncKafkaTracing: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[545, 520]} to={[735, 520]} at={cue(0, 0.5)} tone="teal" arrow label="Inject" labelSide="above" packetAt={cue(0, 0.8)} packetDur={14} />
      <Link from={[1185, 520]} to={[1375, 520]} at={cue(1, 0.2)} tone="green" arrow label="Extract" labelSide="above" packetAt={cue(1, 0.5)} packetDur={14} />

      <Card
        x={330}
        y={520}
        w={430}
        h={265}
        variant="outline"
        tone="blue"
        icon={Server}
        label="Checkout Producer"
        sub="Writes message"
        labelSize={21}
        at={cue(0, 0.1)}
      />
      <Card
        x={960}
        y={520}
        w={450}
        h={265}
        variant="outline"
        tone="amber"
        icon={Mail}
        label="Kafka Headers"
        sub="Carries traceparent"
        labelSize={22}
        at={cue(0, 0.9)}
      />
      <Card
        x={1590}
        y={520}
        w={430}
        h={265}
        variant="outline"
        tone="green"
        icon={GitBranch}
        label="Consumer"
        sub="+200 ms · Child / linked span"
        labelSize={21}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(2, 1.2) }}
      />
    </>
  );
};

// 5. Head-based sampling: cheap 1% random drops rare failures.
const HeadBasedSampling: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[805, 480]} to={[1085, 380]} at={cue(2, 0.3)} tone="green" arrow packetAt={cue(2, 0.6)} packetDur={14} />
      <Link from={[805, 540]} to={[1085, 650]} at={cue(3, 0.0)} tone="red" arrow packetAt={cue(3, 0.3)} packetDur={14} />

      <Card
        x={530}
        y={510}
        w={550}
        h={290}
        variant="outline"
        tone="blue"
        icon={Globe}
        label="API Gateway"
        sub="Decides 1% randomly before running"
        labelSize={23}
        at={cue(2, 0.0)}
      />
      <Card
        x={1380}
        y={380}
        w={590}
        h={205}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="1% Kept"
        sub="Zero buffering overhead · Cheap"
        labelSize={22}
        at={cue(2, 0.4)}
      />
      <Card
        x={1380}
        y={650}
        w={590}
        h={205}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="99% Dropped"
        sub="Drops rare 500 errors & slow p99 outliers"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(3, 1.5) }}
      />
      <Chip x={960} y={845} icon={Activity} text="50,000 RPS · 15 services · Terabytes/day unsampled" tone="amber" at={cue(0, 0.2)} />
    </>
  );
};

// 6. Tail-based sampling: Collector keeps 100% errors & slow traces.
const TailBasedSampling: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[805, 480]} to={[1085, 380]} at={cue(1, 0.1)} tone="green" arrow packetAt={cue(1, 0.4)} packetDur={14} />
      <Link from={[805, 540]} to={[1085, 650]} at={cue(2, 0.1)} tone="slate" arrow packetAt={cue(2, 0.4)} packetDur={14} />

      <Card
        x={530}
        y={510}
        w={550}
        h={290}
        variant="outline"
        tone="teal"
        icon={Waypoints}
        label="OTel Collector"
        sub="Decides after trace completes"
        labelSize={23}
        at={cue(0, 0.1)}
      />
      <Card
        x={1380}
        y={380}
        w={590}
        h={205}
        variant="outline"
        tone="green"
        icon={Filter}
        label="100% Errors & > 500 ms"
        sub="Every failure and slow outlier retained"
        labelSize={22}
        at={cue(1, 0.2)}
        badge={{ kind: 'check', at: cue(1, 2.0) }}
      />
      <Card
        x={1380}
        y={650}
        w={590}
        h={205}
        variant="outline"
        tone="slate"
        icon={Activity}
        label="1% Fast 200 OK"
        sub="Routine healthy traffic sampled lightly"
        labelSize={22}
        at={cue(2, 0.2)}
      />
      <Chip x={960} y={845} icon={MemoryStick} text="Needs stateful trace_id routing & extra Collector RAM" tone="amber" at={cue(3, 0.1)} />
    </>
  );
};

// 7. Myth vs fact: 1% head sampling misses ~49.5 of 50 bug traces.
const MythHeadSampling: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={245} caps size={19} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={330}
        w={1140}
        h={92}
        variant="outline"
        tone="slate"
        label="“1% random head sampling is enough for checkout debugging”"
        labelSize={21}
        at={cue(0, 0.2)}
        strikeAt={cue(1, 0.0)}
      />
      <Card
        x={535}
        y={650}
        w={650}
        h={275}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="Head 1%"
        sub="~49.5 of 50 bug traces dropped per hour"
        labelSize={23}
        at={cue(1, 0.2)}
        badge={{ kind: 'x', at: cue(2, 1.0) }}
      />
      <Card
        x={1385}
        y={650}
        w={650}
        h={275}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Tail Sampling"
        sub="100% bad traces kept · ~95% less storage"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 1.8) }}
      />
    </>
  );
};

// 8. Custom OpenTelemetry span in Node.js.
const CustomOtelSpan: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const codeO = ease(frame, cue(1, 0.0), 10);
  const hlFinally = frame >= cue(2, 1.0);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 260,
          top: 310,
          width: 1400,
          height: 395,
          borderRadius: 24,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '32px 44px',
          boxSizing: 'border-box',
          fontFamily: FONT.mono,
          fontSize: 24,
          lineHeight: 1.68,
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
            marginBottom: 12,
          }}
        >
          <FileCode2 size={19} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          src/charge-payment.js
        </div>
        <div style={{ color: theme.tones.blue }}>{"tracer.startActiveSpan('payments.charge', async (span) => {"}</div>
        <div>&nbsp;&nbsp;{"span.setAttributes({ 'bookshelf.order_id', 'total_cents', 'payment.provider' });"}</div>
        <div style={{ color: theme.tones.amber }}>&nbsp;&nbsp;{"catch (err) { span.recordException(err); span.setStatus(ERROR); throw err; }"}</div>
        <div
          style={{
            background: hlFinally ? alpha(theme.tones.green, 18) : 'transparent',
            borderRadius: 8,
            padding: '2px 10px',
            margin: '2px -10px',
            color: theme.tones.green,
          }}
        >
          &nbsp;&nbsp;{'finally { span.end(); }'}
        </div>
        <div style={{ color: theme.tones.blue }}>{'});'}</div>
      </div>
      <Chip x={960} y={810} icon={Layers} text="Auto-instrumentation covers HTTP & SQL · Manual spans add domain context" tone="blue" at={cue(0, 0.1)} />
    </>
  );
};

// 9. End-to-end trace in Jaeger / Tempo.
const EndToEndInJaeger: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[545, 520]} to={[735, 520]} at={cue(0, 0.4)} tone="blue" arrow packetAt={cue(0, 0.7)} packetDur={14} />
      <Link from={[1185, 520]} to={[1375, 520]} at={cue(2, 0.0)} tone="green" arrow packetAt={cue(2, 0.3)} packetDur={14} />

      <Card
        x={330}
        y={520}
        w={430}
        h={265}
        variant="outline"
        tone="blue"
        icon={KeyRound}
        label="1. Inherit traceparent"
        sub="From incoming HTTP request"
        labelSize={21}
        at={cue(0, 0.1)}
      />
      <Card
        x={960}
        y={520}
        w={450}
        h={265}
        variant="outline"
        tone="teal"
        icon={GitBranch}
        label="2. Nest & Inject span_id"
        sub="Into outgoing payment headers"
        labelSize={21}
        at={cue(1, 0.0)}
      />
      <Card
        x={1590}
        y={520}
        w={430}
        h={265}
        variant="outline"
        tone="green"
        icon={Eye}
        label="3. Jaeger / Tempo"
        sub="Full trace · Stack trace · order_id"
        labelSize={21}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(3, 0.8) }}
      />
    </>
  );
};

// 10. Mistakes 1 & 2: missing span.end() & dropping traceparent headers.
const MistakesLeakAndHeaders: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={520}
        w={650}
        h={330}
        variant="outline"
        tone="red"
        icon={MemoryStick}
        label="Missing span.end() in finally"
        sub="Leaks memory · Never exports on throw"
        labelSize={22}
        at={cue(1, 0.0)}
        badge={{ kind: 'x', at: cue(1, 2.2) }}
      />
      <Card
        x={1385}
        y={520}
        w={650}
        h={330}
        variant="outline"
        tone="red"
        icon={Link2Off}
        label="Dropping traceparent Headers"
        sub="Splits one request into disconnected fragments"
        labelSize={22}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.8) }}
      />
    </>
  );
};

// 11. Mistakes 3 & 4: round-robin Collectors & spans in tight loops.
const MistakesCollectorsAndLoops: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={520}
        w={650}
        h={330}
        variant="outline"
        tone="red"
        icon={Shuffle}
        label="Round-Robin Collectors"
        sub="Scatters across 5 pods · Route by trace_id"
        labelSize={22}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.8) }}
      />
      <Card
        x={1385}
        y={520}
        w={650}
        h={330}
        variant="outline"
        tone="red"
        icon={Repeat}
        label="Spans in Tight Loops"
        sub="10,000 iterations explode payload · Trace coarse stages"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(4, 0.4) }}
      />
    </>
  );
};

// 12. Close: mirrors lesson closing line -> Next Chapter 17, 17.1 Defense in depth.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'trace_id links nested spans across services',
    'Propagate W3C traceparent over HTTP & Kafka',
    'Tail sampling keeps 100% of errors & slow traces',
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
              left: 245,
              top: 325 + i * 92,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 27,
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
      <Card x={960} y={785} w={1140} h={140} variant="outline" icon={ArrowRight} label="Next · 17.1 Defense in depth" labelSize={24} at={cue(2, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: compact waterfall exposing Payments 860 ms stall. */
const ThumbArt: FC = () => {
  return (
    <>
      <Card x={1500} y={535} w={610} h={460} variant="outline" tone="teal" label="" at={-1} />
      <Label x={1325} y={365} size={20} font="mono" tone="blue" w={220} at={-1}>
        Gateway
      </Label>
      <Bar x={1445} y={365} w={290} h={30} tone="blue" at={-1} dur={1} />
      <Label x={1325} y={445} size={20} font="mono" tone="green" w={220} at={-1}>
        Inventory
      </Label>
      <Bar x={1445} y={445} w={26} h={30} tone="green" at={-1} dur={1} />
      <Label x={1325} y={525} size={20} font="mono" tone="green" w={220} at={-1}>
        Postgres
      </Label>
      <Bar x={1485} y={525} w={22} h={30} tone="green" at={-1} dur={1} />
      <Label x={1325} y={605} size={20} font="mono" tone="red" w={220} at={-1}>
        Payments
      </Label>
      <Bar x={1515} y={605} w={215} h={30} tone="red" at={-1} dur={1} />
      <Chip x={1500} y={700} text="860 of 940 ms in Payments" tone="red" size={20} at={-1} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 16.3', title: '==Distributed== tracing', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 17.3 },
  { Scene: SpanWaterfall, still: 16.0 },
  { Scene: W3cTraceparent, still: 14.6 },
  { Scene: AsyncKafkaTracing, still: 11.7 },
  { Scene: HeadBasedSampling, still: 16.0 },
  { Scene: TailBasedSampling, still: 16.3 },
  { Scene: MythHeadSampling, still: 17.9 },
  { Scene: CustomOtelSpan, still: 12.8 },
  { Scene: EndToEndInJaeger, still: 13.8 },
  { Scene: MistakesLeakAndHeaders, still: 14.5 },
  { Scene: MistakesCollectorsAndLoops, still: 16.1 },
  { Scene: Close, still: 12.0 },
];
