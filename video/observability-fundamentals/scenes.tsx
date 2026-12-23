// Scenes for lesson 16.1, "Monitoring, observability and the three pillars". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  ArrowRight,
  BarChart3,
  Check,
  Cpu,
  Database,
  Eye,
  FileCode2,
  FileJson,
  FileText,
  Filter,
  GitBranch,
  Layers,
  Lock,
  Search,
  Server,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  TriangleAlert,
  Unlink,
  Waypoints,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: green dashboards hide broken German promo codes at 11:14 a.m.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={410}
        y={415}
        w={460}
        h={220}
        variant="outline"
        tone="green"
        icon={Cpu}
        label="CPU · 32%"
        sub="Normal utilization"
        labelSize={22}
        at={cue(2, 0.0)}
        badge={{ kind: 'check', at: cue(2, 0.8) }}
      />
      <Card
        x={960}
        y={415}
        w={460}
        h={220}
        variant="outline"
        tone="green"
        icon={Database}
        label="DB Memory"
        sub="Healthy headroom"
        labelSize={22}
        at={cue(3, 0.0)}
        badge={{ kind: 'check', at: cue(3, 0.5) }}
      />
      <Card
        x={1510}
        y={415}
        w={460}
        h={220}
        variant="outline"
        tone="green"
        icon={Activity}
        label="5xx Errors · 0.2%"
        sub="Below threshold"
        labelSize={22}
        at={cue(3, 1.3)}
        badge={{ kind: 'check', at: cue(3, 2.0) }}
      />
      <Card
        x={960}
        y={745}
        w={1040}
        h={210}
        variant="outline"
        tone="red"
        icon={ShoppingCart}
        label="11:14 a.m. · Germany Promo Codes Stuck"
        sub="Shoppers cannot check out despite every pre-built check being green"
        labelSize={23}
        at={cue(1, 0.1)}
        alertAt={cue(4, 0.1)}
        badge={{ kind: 'x', at: cue(4, 0.6) }}
      />
    </>
  );
};

// 2. Monitoring vs observability: ask brand-new questions without shipping code.
const MonitoringVsObs: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={525}
        w={650}
        h={340}
        variant="outline"
        tone="slate"
        icon={TriangleAlert}
        label="Monitoring"
        sub="Flags anticipated failures crossing a threshold"
        labelSize={24}
        at={cue(0, 0.1)}
        badge={{ kind: 'warn', at: cue(0, 1.8) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={340}
        variant="outline"
        tone="teal"
        icon={Eye}
        label="Observability"
        sub="Infers internal state · EU promo = 422 on v4.18.2"
        labelSize={24}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.8) }}
      />
      <Chip x={960} y={830} icon={Search} text="No new logging code deploy required" tone="teal" at={cue(3, 0.1)} />
    </>
  );
};

// 3. Known vs unknown unknowns.
const KnownVsUnknown: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={495}
        w={650}
        h={340}
        variant="outline"
        tone="blue"
        icon={Activity}
        label="Known Unknowns"
        sub="Low cardinality · Disk > 85% · Error > 1% · Pod crash"
        labelSize={23}
        at={cue(0, 0.1)}
      />
      <Card
        x={1385}
        y={495}
        w={650}
        h={340}
        variant="outline"
        tone="teal"
        icon={Filter}
        label="Unknown Unknowns"
        sub="High cardinality · user_id · order_id · deploy_sha · shard_id"
        labelSize={23}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.5) }}
      />
      <Chip x={960} y={815} icon={ShieldCheck} text="Need both: monitoring wakes you · observability explains why" tone="teal" at={cue(4, 0.1)} />
    </>
  );
};

// 4. Pillar 1: Metrics.
const PillarMetrics: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={505}
        w={650}
        h={330}
        variant="outline"
        tone="green"
        icon={BarChart3}
        label="Strengths"
        sub="Counters, gauges, histograms · Tiny storage · SLO alerts"
        labelSize={23}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.5) }}
      />
      <Card
        x={1385}
        y={505}
        w={650}
        h={330}
        variant="outline"
        tone="amber"
        icon={TriangleAlert}
        label="Limits"
        sub="Low cardinality only · Cannot store user_id or order_id"
        labelSize={23}
        at={cue(3, 0.0)}
        badge={{ kind: 'warn', at: cue(3, 1.4) }}
      />
      <Chip x={960} y={815} icon={Server} text="Prometheus · Mimir · Datadog Metrics" tone="blue" at={cue(0, 0.2)} />
    </>
  );
};

// 5. Pillar 2: Logs.
const PillarLogs: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={505}
        w={650}
        h={330}
        variant="outline"
        tone="green"
        icon={FileText}
        label="Strengths"
        sub="Structured JSON · Rich context · Exact errors · Audit trail"
        labelSize={23}
        at={cue(0, 0.1)}
        badge={{ kind: 'check', at: cue(1, 0.6) }}
      />
      <Card
        x={1385}
        y={505}
        w={650}
        h={330}
        variant="outline"
        tone="amber"
        icon={TriangleAlert}
        label="Limits"
        sub="Expensive to ingest, index & store at high QPS"
        labelSize={23}
        at={cue(2, 0.1)}
        badge={{ kind: 'warn', at: cue(2, 1.6) }}
      />
      <Chip x={960} y={815} icon={Database} text="OpenSearch · Grafana Loki · ClickHouse" tone="amber" at={cue(0, 0.3)} />
    </>
  );
};

// 6. Pillar 3: Traces.
const PillarTraces: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[545, 505]} to={[735, 505]} at={cue(0, 0.4)} tone="teal" arrow packetAt={cue(0, 0.7)} packetDur={14} />
      <Link from={[1185, 505]} to={[1375, 505]} at={cue(1, 0.1)} tone="amber" arrow packetAt={cue(1, 0.3)} packetDur={14} />

      <Card
        x={330}
        y={505}
        w={430}
        h={240}
        variant="outline"
        tone="blue"
        icon={Server}
        label="Checkout API"
        sub="Entry span"
        labelSize={22}
        at={cue(0, 0.1)}
      />
      <Card
        x={960}
        y={505}
        w={450}
        h={240}
        variant="outline"
        tone="teal"
        icon={GitBranch}
        label="Downstream Call"
        sub="Cross-service hop"
        labelSize={22}
        at={cue(1, 0.0)}
      />
      <Card
        x={1590}
        y={505}
        w={430}
        h={240}
        variant="outline"
        tone="amber"
        icon={Database}
        label="DB Query"
        sub="Pinpoints latency"
        labelSize={22}
        at={cue(1, 0.8)}
        badge={{ kind: 'check', at: cue(1, 1.8) }}
      />
      <Chip x={960} y={805} icon={Waypoints} text="High volume requires sampling · Jaeger · Grafana Tempo · Honeycomb" tone="amber" at={cue(2, 0.1)} />
    </>
  );
};

// 7. Structured JSON logs myth vs fact.
const StructuredJsonLogs: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const codeO = ease(frame, cue(3, 0.0), 10);
  return (
    <>
      <Label x={960} y={245} caps size={19} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={325}
        w={1220}
        h={88}
        variant="outline"
        tone="slate"
        label="“Plain-text logs for user 42 are fine because you can grep them”"
        labelSize={21}
        at={cue(0, 0.2)}
        strikeAt={cue(1, 0.0)}
      />
      <div
        style={{
          position: 'absolute',
          left: 260,
          top: 455,
          width: 1400,
          height: 295,
          borderRadius: 22,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '32px 42px',
          boxSizing: 'border-box',
          fontFamily: FONT.mono,
          fontSize: 23,
          lineHeight: 1.72,
          color: '#e2e8f0',
          opacity: codeO,
          boxShadow: `0 0 26px ${alpha(theme.tones.teal, 18)}`,
        }}
      >
        <div
          style={{
            color: theme.tones.teal,
            fontWeight: 700,
            fontFamily: FONT.sans,
            fontSize: 18,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 10,
          }}
        >
          <FileJson size={18} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 8 }} />
          Structured JSON Log
        </div>
        <div>{`{ "level": "ERROR", "service": "checkout-api", "version": "v4.18.2",`}</div>
        <div style={{ color: theme.tones.amber }}>{`  "trace_id": "4bf92f3577b34da6a3ce929d0e0e4736",`}</div>
        <div>{`  "span_id": "00f067aa0ba902b7", "order_id": "ord_8842",`}</div>
        <div style={{ color: theme.tones.green }}>{`  "region": "eu-central-1", "error": "promo_currency_mismatch" }`}</div>
      </div>
      <Chip x={960} y={845} icon={Server} text="80 containers · 5,000 RPS · Always include trace_id" tone="teal" at={cue(1, 0.2)} />
    </>
  );
};

// 8. OpenTelemetry pipeline.
const OpenTelemetryPipeline: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[530, 535]} to={[730, 535]} at={cue(2, 0.1)} tone="teal" arrow label="OTLP" labelSide="above" packetAt={cue(2, 0.3)} packetDur={14} />
      <Link from={[1190, 485]} to={[1380, 355]} at={cue(3, 0.0)} tone="green" arrow packetAt={cue(3, 0.2)} packetDur={14} />
      <Link from={[1190, 535]} to={[1380, 535]} at={cue(3, 0.3)} tone="amber" arrow packetAt={cue(3, 0.5)} packetDur={14} />
      <Link from={[1190, 585]} to={[1380, 715]} at={cue(3, 0.6)} tone="slate" arrow packetAt={cue(3, 0.8)} packetDur={14} />

      <Card
        x={315}
        y={535}
        w={430}
        h={250}
        variant="outline"
        tone="blue"
        icon={Layers}
        label="BookShelf Services"
        sub="Single OTel SDK"
        labelSize={21}
        at={cue(1, 0.0)}
      />
      <Card
        x={960}
        y={535}
        w={460}
        h={250}
        variant="outline"
        tone="teal"
        icon={Waypoints}
        label="OTel Collector"
        sub="Batch · Scrub PII · Sample"
        labelSize={22}
        at={cue(2, 0.0)}
        badge={{ kind: 'check', at: cue(2, 1.5) }}
      />
      <Card
        x={1605}
        y={355}
        w={450}
        h={145}
        variant="outline"
        tone="green"
        icon={BarChart3}
        label="Prometheus"
        sub="Metrics & SLO alerts"
        labelSize={20}
        at={cue(3, 0.1)}
      />
      <Card
        x={1605}
        y={535}
        w={450}
        h={145}
        variant="outline"
        tone="amber"
        icon={FileText}
        label="Loki / ClickHouse"
        sub="Structured JSON logs"
        labelSize={20}
        at={cue(3, 0.4)}
      />
      <Card
        x={1605}
        y={715}
        w={450}
        h={145}
        variant="outline"
        tone="slate"
        icon={GitBranch}
        label="Tempo / Jaeger"
        sub="Distributed traces"
        labelSize={20}
        at={cue(3, 0.7)}
      />
    </>
  );
};

// 9. Collector responsibilities & YAML snippet.
const CollectorBenefits: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const codeO = ease(frame, cue(0, 0.1), 10);
  const hlBatch = frame >= cue(1, 0.5);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 310,
          top: 345,
          width: 1300,
          height: 340,
          borderRadius: 24,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '36px 46px',
          boxSizing: 'border-box',
          fontFamily: FONT.mono,
          fontSize: 26,
          lineHeight: 1.85,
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
            marginBottom: 12,
          }}
        >
          <FileCode2 size={20} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          otel/collector.yaml
        </div>
        <div style={{ color: theme.tones.blue }}>receivers: otlp (grpc 0.0.0.0:4317)</div>
        <div
          style={{
            background: hlBatch ? alpha(theme.tones.amber, 18) : 'transparent',
            borderRadius: 8,
            padding: '2px 10px',
            margin: '2px -10px',
            color: theme.tones.amber,
          }}
        >
          processors: batch (timeout: 5s)
        </div>
        <div style={{ color: theme.tones.green }}>exporters: prometheusremotewrite · otlp/traces</div>
        <div>service: pipelines [metrics, traces]</div>
      </div>
      <Chip x={960} y={830} icon={ShieldCheck} text="Decouples vendors · Batch · Retry · Scrub PII · Tail-sample" tone="teal" at={cue(2, 0.1)} />
    </>
  );
};

// 10. Mistakes 1 & 2: siloed pillars & logging PII/secrets.
const MistakesSilosAndPii: FC = () => {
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
        icon={Unlink}
        label="Siloed Pillars"
        sub="No shared service, version, trace_id or exemplars · 30 min wasted"
        labelSize={23}
        at={cue(1, 0.0)}
        badge={{ kind: 'x', at: cue(2, 0.4) }}
      />
      <Card
        x={1385}
        y={515}
        w={650}
        h={330}
        variant="outline"
        tone="red"
        icon={Lock}
        label="Logging PII or Secrets"
        sub="Authorization headers · Passwords · Credit cards · Scrub centrally"
        labelSize={23}
        at={cue(3, 0.0)}
        badge={{ kind: 'x', at: cue(4, 0.5) }}
      />
    </>
  );
};

// 11. Mistakes 3 & 4: 100% debug logs & alerting on causes.
const MistakesDebugAndCauses: FC = () => {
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
        icon={ShieldAlert}
        label="100% Debug Logs"
        sub="5 lines × 20,000 RPS = 100,000 lines/s · Use 1 summary event"
        labelSize={23}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.2) }}
      />
      <Card
        x={1385}
        y={515}
        w={650}
        h={330}
        variant="outline"
        tone="red"
        icon={Cpu}
        label="Alerting on Causes"
        sub="Page on SLO burn, not CPU 81% on pod 4"
        labelSize={23}
        at={cue(3, 0.0)}
        badge={{ kind: 'x', at: cue(3, 1.5) }}
      />
    </>
  );
};

// 12. Close: mirrors lesson closing line -> Next 16.2 Service metrics: RED and USE.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Monitoring alerts · observability explains unknown unknowns',
    'Metrics + structured JSON logs + traces via trace_id',
    'Unify with OpenTelemetry (OTLP) & a Collector',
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
      <Card x={960} y={785} w={1180} h={140} variant="outline" icon={ArrowRight} label="Next · 16.2 Service metrics: RED and USE" labelSize={24} at={cue(2, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: Three pillars flowing into OTel Collector. */
const ThumbArt: FC = () => {
  return (
    <>
      <Link from={[1435, 345]} to={[1570, 520]} at={-1} tone="green" arrow />
      <Link from={[1435, 535]} to={[1570, 535]} at={-1} tone="amber" arrow />
      <Link from={[1435, 725]} to={[1570, 550]} at={-1} tone="blue" arrow />
      <Card x={1310} y={345} w={250} h={140} variant="outline" tone="green" icon={BarChart3} label="Metrics" sub="SLO alerts" labelSize={19} at={-1} />
      <Card x={1310} y={535} w={250} h={140} variant="outline" tone="amber" icon={FileText} label="Logs" sub="JSON + trace_id" labelSize={19} at={-1} />
      <Card x={1310} y={725} w={250} h={140} variant="outline" tone="blue" icon={GitBranch} label="Traces" sub="Span waterfall" labelSize={19} at={-1} />
      <Card x={1710} y={535} w={280} h={190} tone="teal" icon={Waypoints} label="OTel Collector" sub="Unified OTLP" labelSize={20} at={-1} badge={{ kind: 'check', at: -1 }} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 16.1', title: '==Observability== & the 3 pillars', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 18.0 },
  { Scene: MonitoringVsObs, still: 16.8 },
  { Scene: KnownVsUnknown, still: 19.3 },
  { Scene: PillarMetrics, still: 16.0 },
  { Scene: PillarLogs, still: 14.8 },
  { Scene: PillarTraces, still: 13.3 },
  { Scene: StructuredJsonLogs, still: 16.0 },
  { Scene: OpenTelemetryPipeline, still: 15.5 },
  { Scene: CollectorBenefits, still: 13.4 },
  { Scene: MistakesSilosAndPii, still: 16.1 },
  { Scene: MistakesDebugAndCauses, still: 18.8 },
  { Scene: Close, still: 14.5 },
];
