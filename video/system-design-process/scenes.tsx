// Scenes for lesson 18.3, "The system design process". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  ArrowRight,
  Boxes,
  Calculator,
  Check,
  Compass,
  Database,
  FileText,
  Gauge,
  GitBranch,
  Layers,
  Search,
  Server,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, alpha, ease, useScene, useTheme, type Colour, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: blank canvas vs 4-step process.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[550, 510]} to={[790, 510]} at={cue(1, 0.2)} tone="amber" arrow label="Skip math?" labelSide="above" packetAt={cue(1, 0.6)} packetDur={14} />
      <Link from={[1130, 510]} to={[1370, 510]} at={cue(3, 0.0)} tone="green" arrow label="Use process" labelSide="above" packetAt={cue(3, 0.4)} packetDur={14} />

      <Card x={380} y={510} w={340} h={255} variant="outline" tone="amber" icon={FileText} label="Blank Canvas" sub="RFC or 45-min interview" labelSize={21} at={cue(0, 0.1)} />
      <Card x={960} y={510} w={340} h={255} variant="outline" tone="red" icon={TriangleAlert} label="50 or 500k req/s?" sub="Kafka & K8s drawn too early" labelSize={20} at={cue(2, 0.0)} badge={{ kind: 'warn', at: cue(2, 1.0) }} />
      <Card x={1540} y={510} w={340} h={255} variant="outline" tone="green" icon={Compass} label="4-Step Process" sub="Requirements · Math · Trade-offs" labelSize={20} at={cue(3, 0.2)} badge={{ kind: 'check', at: cue(3, 1.2) }} />

      <Chip x={960} y={805} icon={ShieldCheck} text="Anchor every box on the whiteboard to real requirements" tone="teal" at={cue(3, 0.6)} />
    </>
  );
};

// 2. The four-step system design framework (timed).
const FourStepFramework: FC = () => {
  const { cue } = useScene();
  const steps: { x: number; tone: Colour; icon: typeof Calculator; label: string; sub: string; at: number }[] = [
    { x: 280, tone: 'blue', icon: Calculator, label: '1. Scope & Math', sub: '5–10 min', at: cue(0, 0.1) },
    { x: 735, tone: 'teal', icon: Layers, label: '2. High-Level', sub: '10–15 min', at: cue(0, 1.2) },
    { x: 1190, tone: 'green', icon: Search, label: '3. Deep Dive', sub: '15–20 min', at: cue(1, 0.1) },
    { x: 1645, tone: 'amber', icon: ShieldCheck, label: '4. Validate', sub: '5–10 min', at: cue(1, 1.2) },
  ];
  return (
    <>
      <Link from={[460, 515]} to={[555, 515]} at={cue(2, 0.0)} tone="slate" arrow />
      <Link from={[915, 515]} to={[1010, 515]} at={cue(2, 0.4)} tone="slate" arrow />
      <Link from={[1370, 515]} to={[1465, 515]} at={cue(2, 0.8)} tone="slate" arrow />

      {steps.map((s) => (
        <Card key={s.label} x={s.x} y={515} w={360} h={260} variant="outline" tone={s.tone} icon={s.icon} label={s.label} sub={s.sub} labelSize={21} at={s.at} />
      ))}
      <Chip x={960} y={810} icon={Workflow} text="Constraints → Bottlenecks → Critique feed directly into each step" tone="teal" at={cue(2, 0.5)} />
    </>
  );
};

// 3. Steps 1 & 2: scope & math -> high-level design.
const StepsOneAndTwo: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[800, 520]} to={[1120, 520]} at={cue(2, 0.0)} tone="teal" arrow label="Justifies" labelSide="above" packetEvery={48} packetDur={18} />

      <Card x={515} y={520} w={570} h={310} variant="outline" tone="blue" icon={Calculator} label="Step 1: Scope & Math" sub="3–5 reqs · p99 · SLO · QPS · storage" labelSize={22} at={cue(0, 0.1)} />
      <Card x={1405} y={520} w={570} h={310} variant="outline" tone="teal" icon={Layers} label="Step 2: High-Level Design" sub="API · Data model · Write & Read paths" labelSize={22} at={cue(2, 0.2)} badge={{ kind: 'check', at: cue(2, 1.4) }} />

      <Chip x={960} y={815} icon={Check} text="Only add components justified by Step 1 requirements and math" tone="green" at={cue(1, 0.4)} />
    </>
  );
};

// 4. Steps 3 & 4: deep dive -> validate & iterate.
const StepsThreeAndFour: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[800, 520]} to={[1120, 520]} at={cue(3, 0.0)} tone="amber" arrow label="Critique" labelSide="above" packetEvery={48} packetDur={18} />

      <Card x={515} y={520} w={570} h={310} variant="outline" tone="green" icon={Search} label="Step 3: Deep Dive" sub="2–3 hardest bottlenecks (not 15 boxes)" labelSize={22} at={cue(1, 0.1)} />
      <Card x={1405} y={520} w={570} h={310} variant="outline" tone="amber" icon={ShieldAlert} label="Step 4: Validate & Iterate" sub="SPoFs · Cascades · Observability · 10x" labelSize={22} at={cue(3, 0.2)} badge={{ kind: 'check', at: cue(4, 0.8) }} />

      <Chip x={960} y={815} icon={Zap} text="Hot partitions · Idempotency · Failover · Cache stampedes" tone="green" at={cue(2, 0.1)} />
    </>
  );
};

// 5. Read vs write workload profiles table.
const WorkloadProfiles: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const rows = [
    { profile: 'Read-heavy', ratio: '100:1', bottleneck: 'DB CPU & egress', levers: 'CDN · Redis · Read replicas', color: theme.tones.blue, at: cue(0, 0.1) },
    { profile: 'Write-heavy', ratio: '10:1+', bottleneck: 'Disk I/O & locks', levers: 'Kafka · LSM stores · Batching', color: theme.tones.amber, at: cue(2, 0.1) },
    { profile: 'Balanced', ratio: '~5:1', bottleneck: 'Races & double-spend', levers: 'ACID · Idempotency · Sagas', color: theme.tones.green, at: cue(3, 0.1) },
  ];
  return (
    <div
      style={{
        position: 'absolute',
        left: 140,
        top: 305,
        width: 1640,
        borderRadius: 24,
        border: `2.5px solid ${alpha(theme.tones.slate, 45)}`,
        background: '#080d0f',
        overflow: 'hidden',
        opacity: ease(frame, cue(0, 0.0), 10),
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: '300px 180px 380px 1fr', borderBottom: `2px solid ${alpha(theme.tones.slate, 35)}`, background: '#0e1619' }}>
        <div style={{ padding: '24px 28px', fontWeight: 700, fontSize: 21, color: '#94a3b8', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Profile</div>
        <div style={{ padding: '24px 24px', fontWeight: 700, fontSize: 21, color: '#94a3b8', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Ratio</div>
        <div style={{ padding: '24px 24px', fontWeight: 700, fontSize: 21, color: '#94a3b8', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Bottleneck</div>
        <div style={{ padding: '24px 28px', fontWeight: 700, fontSize: 21, color: '#94a3b8', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Architectural Levers</div>
      </div>
      {rows.map((r, i) => (
        <div
          key={r.profile}
          style={{
            display: 'grid',
            gridTemplateColumns: '300px 180px 380px 1fr',
            borderBottom: i < rows.length - 1 ? `1px solid ${alpha(theme.tones.slate, 22)}` : 'none',
            opacity: ease(frame, r.at, 10),
          }}
        >
          <div style={{ padding: '32px 28px', fontWeight: 800, fontSize: 24, color: r.color }}>{r.profile}</div>
          <div style={{ padding: '32px 24px', fontWeight: 700, fontSize: 23, color: '#e2e8f0' }}>{r.ratio}</div>
          <div style={{ padding: '32px 24px', fontWeight: 600, fontSize: 22, color: '#cbd5e1' }}>{r.bottleneck}</div>
          <div style={{ padding: '32px 28px', fontWeight: 600, fontSize: 22, color: r.color }}>{r.levers}</div>
        </div>
      ))}
    </div>
  );
};

// 6. CQRS separation: command (write) vs query (read).
const CqrsSeparation: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[800, 520]} to={[1120, 520]} at={cue(2, 0.2)} tone="teal" dashed arrow label="Async events" labelSide="above" packetEvery={48} packetDur={20} />

      <Card x={515} y={520} w={570} h={300} variant="outline" tone="blue" icon={Database} label="Command (Write) Model" sub="Normalized Postgres + Transactional Outbox" labelSize={21} at={cue(1, 0.1)} />
      <Card x={1405} y={520} w={570} h={300} variant="outline" tone="green" icon={Search} label="Query (Read) Model" sub="Elasticsearch / OpenSearch · Faceted search" labelSize={21} at={cue(3, 0.1)} badge={{ kind: 'check', at: cue(4, 0.6) }} />

      <Chip x={960} y={815} icon={GitBranch} text="CQRS: separate models when read and write shapes genuinely diverge" tone="teal" at={cue(0, 0.2)} />
    </>
  );
};

// 7. Fan-out on write (push) vs read (pull) vs hybrid.
const HybridFanOut: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[550, 515]} to={[790, 515]} at={cue(2, 0.0)} tone="slate" arrow label="Balance" labelSide="above" />
      <Link from={[1130, 515]} to={[1370, 515]} at={cue(3, 0.0)} tone="green" arrow label="Combine" labelSide="above" packetAt={cue(3, 0.4)} packetDur={14} />

      <Card x={380} y={515} w={340} h={280} variant="outline" tone="blue" icon={Zap} label="Push (Write)" sub="Instant reads · 5M storm" labelSize={21} at={cue(0, 0.1)} badge={{ kind: 'warn', at: cue(1, 0.8) }} />
      <Card x={960} y={515} w={340} h={280} variant="outline" tone="amber" icon={Gauge} label="Pull (Read)" sub="Cheap writes · 500 slow" labelSize={21} at={cue(2, 0.1)} badge={{ kind: 'warn', at: cue(2, 0.9) }} />
      <Card x={1540} y={515} w={340} h={280} variant="outline" tone="green" icon={Sparkles} label="Hybrid Fan-Out" sub="Push < 10k · Pull celebs" labelSize={21} at={cue(3, 0.2)} badge={{ kind: 'check', at: cue(3, 1.2) }} />

      <Chip x={960} y={810} icon={Users} text="Followed Authors feed: fast reads without celebrity write storms" tone="green" at={cue(3, 0.6)} />
    </>
  );
};

// 8. Myth vs fact: CQRS as default.
const MythCqrsDefault: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={245} caps size={19} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={335}
        w={1200}
        h={94}
        variant="outline"
        tone="slate"
        label="“CQRS with separate write and read DBs is a clean default”"
        labelSize={21}
        at={cue(0, 0.2)}
        strikeAt={cue(2, 0.0)}
      />
      <Card
        x={535}
        y={650}
        w={650}
        h={280}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="Premature CQRS"
        sub="Eventual consistency · Extra pipelines"
        labelSize={22}
        at={cue(2, 0.2)}
        badge={{ kind: 'x', at: cue(2, 1.4) }}
      />
      <Card
        x={1385}
        y={650}
        w={650}
        h={280}
        variant="outline"
        tone="green"
        icon={Database}
        label="One Indexed Database"
        sub="Simple until read/write shapes fight"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 1.2) }}
      />
    </>
  );
};

// 9. Try it Step 1: 5-point self-critique checklist.
const SelfCritique: FC = () => {
  const { cue } = useScene();
  const checks: { x: number; y: number; tone: Colour; icon: typeof Gauge; label: string; sub: string; at: number }[] = [
    { x: 420, y: 405, tone: 'blue', icon: Gauge, label: '1. Bottlenecks', sub: '5x holiday traffic', at: cue(0, 0.3) },
    { x: 960, y: 405, tone: 'teal', icon: Server, label: '2. SPoFs', sub: 'Multi-AZ + 3-node etcd', at: cue(1, 0.1) },
    { x: 1500, y: 405, tone: 'green', icon: Database, label: '3. Durability', sub: 'Outbox CDC + PITR', at: cue(2, 0.1) },
    { x: 675, y: 665, tone: 'amber', icon: ShieldAlert, label: '4. Cascades', sub: '5s Recs stall → CB + bulkhead', at: cue(3, 0.1) },
    { x: 1245, y: 665, tone: 'violet', icon: Activity, label: '5. Obs & Security', sub: 'RED/USE · W3C · OIDC', at: cue(4, 0.1) },
  ];
  return (
    <>
      {checks.map((c) => (
        <Card key={c.label} x={c.x} y={c.y} w={480} h={205} variant="outline" tone={c.tone} icon={c.icon} label={c.label} sub={c.sub} labelSize={21} at={c.at} />
      ))}
      <Chip x={960} y={845} icon={Check} text="Walk every arrow on the diagram through all five checks" tone="teal" at={cue(4, 0.6)} />
    </>
  );
};

// 10. Try it Step 2: document deliberate trade-offs.
const DeliberateTradeOffs: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[550, 520]} to={[790, 520]} at={cue(1, 0.2)} tone="amber" arrow label="Accept" labelSide="above" />
      <Link from={[1130, 520]} to={[1370, 520]} at={cue(2, 0.2)} tone="green" arrow label="Gain" labelSide="above" packetAt={cue(3, 0.1)} packetDur={14} />

      <Card x={380} y={520} w={340} h={275} variant="outline" tone="blue" icon={Boxes} label="Deferred Split" sub="Catalog + Reviews monolith" labelSize={20} at={cue(0, 0.1)} />
      <Card x={960} y={520} w={340} h={275} variant="outline" tone="amber" icon={Users} label="Trigger: > 25 Eng" sub="Shared deploy cadence" labelSize={20} at={cue(2, 0.1)} />
      <Card x={1540} y={520} w={340} h={275} variant="outline" tone="green" icon={Zap} label="What We Gain" sub="Fast iteration · 0 hops" labelSize={20} at={cue(3, 0.1)} badge={{ kind: 'check', at: cue(3, 0.9) }} />

      <Chip x={960} y={815} icon={FileText} text="State explicitly what you chose NOT to build yet in your RFC" tone="teal" at={cue(0, 0.5)} />
    </>
  );
};

// 11. Common mistakes grid.
const CommonMistakes: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={560} y={395} w={680} h={210} variant="outline" tone="red" icon={TriangleAlert} label="Minute-2 Buzzword Bingo" sub="Ask QPS & consistency before drawing" labelSize={21} at={cue(0, 0.1)} badge={{ kind: 'x', at: cue(0, 1.0) }} />
      <Card x={1360} y={395} w={680} h={210} variant="outline" tone="red" icon={Calculator} label="Ignoring Your Own Math" sub="50 GB over 5 yrs ≠ 20 Postgres shards" labelSize={21} at={cue(1, 0.1)} badge={{ kind: 'x', at: cue(2, 0.5) }} />
      <Card x={560} y={665} w={680} h={210} variant="outline" tone="red" icon={Layers} label="All Boxes Equally Important" sub="Spend time on 2–3 hard constraints" labelSize={21} at={cue(3, 0.1)} badge={{ kind: 'x', at: cue(3, 0.6) }} />
      <Card x={1360} y={665} w={680} h={210} variant="outline" tone="red" icon={ShieldAlert} label="Claiming Zero Downsides" sub="Name every trade-off proactively" labelSize={21} at={cue(3, 0.9)} badge={{ kind: 'x', at: cue(3, 1.5) }} />
    </>
  );
};

// 12. Close: recap + next lesson 18.4.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Scope & Math → High-Level → Deep Dive → Validate',
    'Separate read/write paths; CQRS & hybrid fan-out when needed',
    'Attack bottlenecks, SPoFs, crashes, cascades & 10x growth',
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
      <Card x={960} y={785} w={1220} h={140} variant="outline" icon={ArrowRight} label="Next · 18.4 Workshop: URL shortener" labelSize={24} at={cue(3, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(3, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: 4-step framework + CQRS + validate. */
const ThumbArt: FC = () => {
  return (
    <>
      <Card x={1520} y={535} w={600} h={460} variant="outline" tone="teal" label="" at={-1} />
      <Card x={1380} y={440} w={250} h={150} variant="outline" tone="blue" icon={Calculator} label="1. Scope" sub="Math & SLOs" labelSize={20} at={-1} />
      <Card x={1660} y={440} w={250} h={150} variant="outline" tone="teal" icon={Layers} label="2. Design" sub="Read / Write" labelSize={20} at={-1} />
      <Card x={1520} y={645} w={530} h={135} variant="outline" tone="green" icon={ShieldCheck} label="3. Deep Dive & 4. Validate" sub="Bottlenecks · SPoFs · Trade-offs" labelSize={20} at={-1} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 18.3', title: 'The ==system design== process', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 15.5 },
  { Scene: FourStepFramework, still: 14.5 },
  { Scene: StepsOneAndTwo, still: 14.6 },
  { Scene: StepsThreeAndFour, still: 15.4 },
  { Scene: WorkloadProfiles, still: 18.6 },
  { Scene: CqrsSeparation, still: 18.4 },
  { Scene: HybridFanOut, still: 14.8 },
  { Scene: MythCqrsDefault, still: 17.5 },
  { Scene: SelfCritique, still: 15.8 },
  { Scene: DeliberateTradeOffs, still: 16.2 },
  { Scene: CommonMistakes, still: 16.0 },
  { Scene: Close, still: 16.0 },
];
