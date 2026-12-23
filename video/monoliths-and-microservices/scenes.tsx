// Scenes for lesson 18.1, "Monoliths and microservices". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  ArrowRight,
  Boxes,
  Bug,
  Check,
  Clock,
  Compass,
  Container,
  Cpu,
  Database,
  FileText,
  GitBranch,
  GitPullRequest,
  Layers,
  Lock,
  Network,
  RefreshCw,
  Search,
  Server,
  ShieldCheck,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: 4 -> 60 engineers, 15 queued PRs, Reviews bug crashes Checkout, 25 microservices?
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[490, 505]} to={[770, 505]} at={cue(2, 0.0)} tone="amber" arrow label="15 queued PRs" labelSide="above" packetAt={cue(2, 0.4)} packetDur={16} />
      <Link from={[1150, 505]} to={[1430, 505]} at={cue(3, 0.0)} tone="red" arrow label="Rewrite?" labelSide="above" packetAt={cue(3, 0.4)} packetDur={16} />

      <Card x={300} y={505} w={380} h={255} variant="outline" tone="amber" icon={Users} label="4 → 60 Engineers" sub="5 domains in one codebase" labelSize={21} at={cue(0, 0.1)} />
      <Card x={960} y={505} w={380} h={255} variant="outline" tone="red" icon={Bug} label="Reviews Bug" sub="Crashes Checkout deploy" labelSize={21} at={cue(2, 0.1)} badge={{ kind: 'x', at: cue(2, 1.0) }} />
      <Card x={1620} y={505} w={380} h={255} variant="outline" tone="teal" icon={Boxes} label="25 Microservices?" sub="Big rewrite proposal" labelSize={21} at={cue(3, 0.1)} badge={{ kind: 'warn', at: cue(3, 1.2) }} />
      <Chip x={960} y={805} icon={Compass} text="Modular monolith · True microservices · Distributed monolith" tone="teal" at={cue(4, 0.1)} />
    </>
  );
};

// 2. Modular monolith: one deployable app with strictly encapsulated domain modules & separate schemas.
const ModularMonolith: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const boxO = ease(frame, cue(0, 0.0), 12);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 160,
          top: 290,
          width: 1600,
          height: 410,
          borderRadius: 28,
          border: `3px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 6%, #050708)`,
          opacity: boxO,
          boxShadow: `0 0 32px ${alpha(theme.tones.teal, 16)}`,
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 24,
            left: 0,
            right: 0,
            textAlign: 'center',
            fontWeight: 700,
            fontSize: 22,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            color: theme.tones.teal,
          }}
        >
          Single Deployable Application · Explicit Public Interfaces
        </div>
      </div>

      <Link from={[578, 520]} to={[788, 520]} at={cue(2, 0.0)} tone="green" arrow label="In-process" labelSide="above" packetEvery={48} packetDur={16} />
      <Link from={[1132, 520]} to={[1342, 520]} at={cue(2, 0.4)} tone="green" arrow label="In-process" labelSide="above" packetEvery={48} packetDur={16} />

      <Card x={405} y={520} w={345} h={220} variant="outline" tone="blue" icon={Boxes} label="Catalog Module" sub="Schema: catalog.*" labelSize={21} at={cue(0, 0.5)} />
      <Card x={960} y={520} w={345} h={220} variant="outline" tone="green" icon={ShieldCheck} label="Checkout Module" sub="Schema: checkout.*" labelSize={21} at={cue(1, 0.1)} />
      <Card x={1515} y={520} w={345} h={220} variant="outline" tone="amber" icon={Search} label="Search Module" sub="Schema: search.*" labelSize={21} at={cue(1, 0.6)} />

      <Chip x={960} y={805} icon={Server} text="Shopify processes global commerce traffic on a modular monolith" tone="teal" at={cue(3, 0.2)} />
    </>
  );
};

// 3. Why modular monoliths shine: nanosecond calls, local ACID, trivial refactoring.
const WhyModularShines: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={390} y={515} w={480} h={310} variant="outline" tone="green" icon={Zap} label="Nanosecond Calls" sub="No serialization · No retries" labelSize={22} at={cue(0, 0.1)} badge={{ kind: 'check', at: cue(1, 0.6) }} />
      <Card x={960} y={515} w={480} h={310} variant="outline" tone="green" icon={Database} label="Local ACID Tx" sub="Checkout + Inventory in 1 DB" labelSize={22} at={cue(2, 0.1)} badge={{ kind: 'check', at: cue(2, 1.2) }} />
      <Card x={1530} y={515} w={480} h={310} variant="outline" tone="teal" icon={GitPullRequest} label="Trivial Refactoring" sub="1 IDE refactor · 1 atomic PR" labelSize={22} at={cue(3, 0.1)} badge={{ kind: 'check', at: cue(4, 0.8) }} />
      <Chip x={960} y={810} icon={Check} text="Fastest path while product and domain boundaries evolve" tone="green" at={cue(4, 0.2)} />
    </>
  );
};

// 4. True microservices: independent business-capability services, each with private DB.
const TrueMicroservices: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[550, 425]} to={[790, 425]} at={cue(2, 0.0)} tone="teal" dashed arrow label="API / Events" labelSide="above" packetEvery={52} packetDur={20} />
      <Link from={[1130, 425]} to={[1370, 425]} at={cue(2, 0.4)} tone="teal" dashed arrow label="API / Events" labelSide="above" packetEvery={52} packetDur={20} />

      <Card x={380} y={425} w={340} h={185} variant="outline" tone="blue" icon={Server} label="Catalog Service" sub="Independent deploy" labelSize={21} at={cue(0, 0.2)} />
      <Card x={960} y={425} w={340} h={185} variant="outline" tone="green" icon={ShieldCheck} label="Checkout Service" sub="Independent deploy" labelSize={21} at={cue(0, 0.7)} />
      <Card x={1540} y={425} w={340} h={185} variant="outline" tone="amber" icon={Cpu} label="Recs Service" sub="Independent deploy" labelSize={21} at={cue(0, 1.2)} />

      <Link from={[380, 518]} to={[380, 585]} at={cue(1, 0.1)} tone="blue" arrow />
      <Link from={[960, 518]} to={[960, 585]} at={cue(1, 0.4)} tone="green" arrow />
      <Link from={[1540, 518]} to={[1540, 585]} at={cue(1, 0.7)} tone="amber" arrow />

      <Card x={380} y={660} w={320} h={135} variant="outline" tone="blue" icon={Database} label="Catalog DB" sub="Private" labelSize={20} at={cue(1, 0.2)} />
      <Card x={960} y={660} w={320} h={135} variant="outline" tone="green" icon={Database} label="Checkout DB" sub="Private" labelSize={20} at={cue(1, 0.5)} />
      <Card x={1540} y={660} w={320} h={135} variant="outline" tone="amber" icon={Database} label="Recs DB" sub="Private" labelSize={20} at={cue(1, 0.8)} />

      <Chip x={960} y={825} icon={Users} text="Solves org scaling & asymmetric needs — not code quality" tone="teal" at={cue(3, 0.2)} />
    </>
  );
};

// 5. Extraction decision tree.
const ExtractionTree: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[700, 345]} to={[410, 470]} at={cue(0, 0.2)} tone="green" arrow />
      <Link from={[1220, 345]} to={[1280, 470]} at={cue(1, 0.1)} tone="teal" arrow />
      <Link from={[1280, 620]} to={[810, 725]} at={cue(2, 0.0)} tone="teal" arrow />
      <Link from={[1280, 620]} to={[1210, 725]} at={cue(2, 0.7)} tone="blue" arrow />
      <Link from={[1280, 620]} to={[1610, 725]} at={cue(3, 0.0)} tone="amber" arrow />

      <Card x={960} y={325} w={620} h={110} variant="outline" tone="slate" icon={Compass} label="Should You Extract a Service?" labelSize={22} at={cue(0, 0.0)} />

      <Card x={410} y={560} w={470} h={190} variant="outline" tone="green" icon={Check} label="< 15 Engineers" sub="Stay Modular Monolith · CI checks" labelSize={21} at={cue(0, 0.4)} badge={{ kind: 'check', at: cue(0, 1.4) }} />
      <Card x={1280} y={545} w={560} h={150} variant="outline" tone="teal" icon={Users} label="> 30 Engineers / Distinct SLA" sub="Evaluate scaling or compliance" labelSize={21} at={cue(1, 0.2)} />

      <Card x={780} y={805} w={360} h={155} variant="outline" tone="teal" icon={Cpu} label="GPU ML Recs" sub="Split + own DB" labelSize={20} at={cue(2, 0.2)} />
      <Card x={1200} y={805} w={360} h={155} variant="outline" tone="blue" icon={Lock} label="Payments PCI" sub="Isolated versioned API" labelSize={20} at={cue(2, 0.8)} />
      <Card x={1620} y={805} w={350} h={155} variant="outline" tone="amber" icon={Boxes} label="Otherwise" sub="Modularize first" labelSize={20} at={cue(3, 0.2)} />
    </>
  );
};

// 6. Distributed monolith anti-pattern: 12 containers sharing 1 PostgreSQL DB + 6 sync HTTP hops.
const DistributedMonolith: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[590, 410]} to={[765, 410]} at={cue(3, 0.0)} tone="red" arrow label="Sync HTTP" labelSide="above" packetEvery={36} packetDur={12} />
      <Link from={[1155, 410]} to={[1330, 410]} at={cue(3, 0.3)} tone="red" arrow label="6 hops" labelSide="above" packetEvery={36} packetDur={12} />

      <Link from={[410, 505]} to={[810, 625]} at={cue(1, 0.4)} tone="red" dashed arrow />
      <Link from={[960, 505]} to={[960, 625]} at={cue(1, 0.6)} tone="red" dashed arrow />
      <Link from={[1510, 505]} to={[1110, 625]} at={cue(1, 0.8)} tone="red" dashed arrow />

      <Card x={410} y={410} w={360} h={185} variant="outline" tone="red" icon={Container} label="Container A" sub="Part of 12 repos" labelSize={21} at={cue(0, 0.2)} />
      <Card x={960} y={410} w={360} h={185} variant="outline" tone="red" icon={Container} label="Container B" sub="Lock-step Tuesday" labelSize={21} at={cue(1, 0.2)} />
      <Card x={1510} y={410} w={360} h={185} variant="outline" tone="red" icon={Container} label="Container C" sub="Co-deployed" labelSize={21} at={cue(2, 0.2)} />

      <Card x={960} y={695} w={620} h={150} variant="outline" tone="red" icon={Database} label="1 Shared PostgreSQL DB" sub="Every service reads/writes same tables" labelSize={22} at={cue(1, 0.7)} badge={{ kind: 'x', at: cue(4, 0.5) }} />
      <Chip x={960} y={865} icon={RefreshCw} text="Worst of both worlds: network failures + coupled outages" tone="red" at={cue(4, 0.2)} />
    </>
  );
};

// 7. Three-way comparison table.
const ThreeWayTable: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const rows = [
    { dim: 'Deploy', mono: 'One atomic build', micro: 'Independent per team', dist: '6 together in order' },
    { dim: 'Data', mono: 'Schema boundaries', micro: 'DB per service', dist: 'Shared tables' },
    { dim: 'Calls', mono: 'Nanosecond in-proc', micro: 'APIs + async events', dist: 'Chatty RPC chains' },
    { dim: 'Reliability', mono: '1 failure domain', micro: 'Isolated blast radius', dist: 'Cascading outages' },
  ];
  const headerO = ease(frame, cue(0, 0.0), 10);
  const cols = [
    { label: 'Modular Monolith', color: theme.tones.green, at: cue(0, 0.1) },
    { label: 'Microservices', color: theme.tones.teal, at: cue(1, 0.1) },
    { label: 'Distributed Monolith', color: theme.tones.red, at: cue(3, 0.1) },
  ];
  return (
    <div
      style={{
        position: 'absolute',
        left: 140,
        top: 295,
        width: 1640,
        borderRadius: 24,
        border: `2.5px solid ${alpha(theme.tones.slate, 45)}`,
        background: '#080d0f',
        overflow: 'hidden',
        opacity: headerO,
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr 1fr 1fr', borderBottom: `2px solid ${alpha(theme.tones.slate, 35)}`, background: '#0e1619' }}>
        <div style={{ padding: '24px 28px', fontWeight: 700, fontSize: 22, color: '#94a3b8', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Dimension</div>
        {cols.map((c) => (
          <div key={c.label} style={{ padding: '24px 24px', fontWeight: 800, fontSize: 23, color: c.color, letterSpacing: '0.06em', textTransform: 'uppercase', opacity: ease(frame, c.at, 10) }}>
            {c.label}
          </div>
        ))}
      </div>
      {rows.map((r, i) => {
        const ro = ease(frame, cue(0, 0.2) + i * 7, 10);
        return (
          <div
            key={r.dim}
            style={{
              display: 'grid',
              gridTemplateColumns: '260px 1fr 1fr 1fr',
              borderBottom: i < rows.length - 1 ? `1px solid ${alpha(theme.tones.slate, 22)}` : 'none',
              opacity: ro,
            }}
          >
            <div style={{ padding: '26px 28px', fontWeight: 700, fontSize: 23, color: '#e2e8f0' }}>{r.dim}</div>
            <div style={{ padding: '26px 24px', fontWeight: 600, fontSize: 22, color: '#cbd5e1', opacity: ease(frame, cue(0, 0.1), 10) }}>{r.mono}</div>
            <div style={{ padding: '26px 24px', fontWeight: 600, fontSize: 22, color: '#cbd5e1', opacity: ease(frame, cue(1, 0.1), 10) }}>{r.micro}</div>
            <div style={{ padding: '26px 24px', fontWeight: 600, fontSize: 22, color: theme.tones.red, opacity: ease(frame, cue(3, 0.1), 10) }}>{r.dist}</div>
          </div>
        );
      })}
    </div>
  );
};

// 8. Myth vs fact: Martin Fowler's MonolithFirst rule.
const MythMonolithFirst: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={245} caps size={19} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={335}
        w={1180}
        h={94}
        variant="outline"
        tone="slate"
        label="“Starting with microservices avoids rewriting the monolith later”"
        labelSize={21}
        at={cue(0, 0.2)}
        strikeAt={cue(1, 0.0)}
      />
      <Card
        x={535}
        y={650}
        w={650}
        h={280}
        variant="outline"
        tone="green"
        icon={Clock}
        label="Fix in a Modular Monolith"
        sub="Early boundaries wrong → 1 afternoon"
        labelSize={22}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(2, 1.4) }}
      />
      <Card
        x={1385}
        y={650}
        w={650}
        h={280}
        variant="outline"
        tone="red"
        icon={Boxes}
        label="Fix Across 5 Microservices"
        sub="5 DBs · 5 event schemas → months"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(3, 1.2) }}
      />
    </>
  );
};

// 9. Mistakes 1 & 2: shared tables & technical-layer services.
const MistakesTablesAndLayers: FC = () => {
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
        icon={Database}
        label="Shared Database Tables"
        sub="Search reads orders.line_items directly"
        labelSize={22}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.4) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={335}
        variant="outline"
        tone="red"
        icon={Layers}
        label="Splitting by Technical Layer"
        sub="Use domains: Catalog · Checkout · Fulfillment"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(4, 0.8) }}
      />
      <Chip x={960} y={810} icon={ShieldCheck} text="Enforce DB-per-service or read-only event projections" tone="green" at={cue(2, 0.8)} />
    </>
  );
};

// 10. Mistake 3: microservice platform tax (6 prerequisites).
const PlatformTax: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const items = [
    { x: 470, y: 425, icon: GitBranch, label: 'Automated CI/CD', at: cue(0, 0.5) },
    { x: 960, y: 425, icon: Network, label: 'Distributed Tracing', at: cue(0, 1.4) },
    { x: 1450, y: 425, icon: FileText, label: 'Centralized Logging', at: cue(1, 0.1) },
    { x: 470, y: 635, icon: Compass, label: 'Service Discovery', at: cue(1, 0.8) },
    { x: 960, y: 635, icon: ShieldCheck, label: 'Contract Testing', at: cue(1, 1.5) },
    { x: 1450, y: 635, icon: Activity, label: 'Per-Team On-Call', at: cue(1, 2.2) },
  ];
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 190,
          top: 295,
          width: 1540,
          height: 465,
          borderRadius: 28,
          border: `2.5px dashed ${alpha(theme.tones.amber, 65)}`,
          background: `color-mix(in srgb, ${theme.tones.amber} 4%, transparent)`,
          opacity: ease(frame, cue(0, 0.0), 10),
        }}
      />
      {items.map((it) => (
        <Card key={it.label} x={it.x} y={it.y} w={420} h={165} variant="outline" tone="amber" icon={it.icon} label={it.label} labelSize={21} at={it.at} />
      ))}
      <Chip x={960} y={840} icon={Workflow} text="Invest in this platform foundation before splitting" tone="amber" at={cue(2, 0.1)} />
    </>
  );
};

// 11. Mistake 4: big ball of mud vs enforced modular monolith.
const BigBallOfMud: FC = () => {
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
        icon={Bug}
        label="Big Ball of Mud"
        sub="Tangled cross-module imports"
        labelSize={22}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(0, 1.1) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={335}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Enforced Modular Monolith"
        sub="ArchUnit · Packwerk · ESLint boundaries"
        labelSize={22}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.8) }}
      />
      <Chip x={960} y={810} icon={Boxes} text="Strict imports keep future extraction clean" tone="teal" at={cue(2, 1.2)} />
    </>
  );
};

// 12. Close: recap + next lesson 18.2.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Start Modular Monolith (MonolithFirst) with local ACID',
    'Extract only for org, scaling, or compliance needs',
    'Avoid distributed monolith: no shared DBs or lock-step deploys',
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
              left: 200,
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
      <Card x={960} y={785} w={1280} h={140} variant="outline" icon={ArrowRight} label="Next · 18.2 Service boundaries and bounded contexts" labelSize={23} at={cue(3, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(3, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: modular monolith vs microservices vs distributed monolith. */
const ThumbArt: FC = () => {
  return (
    <>
      <Card x={1520} y={535} w={600} h={460} variant="outline" tone="teal" label="" at={-1} />
      <Card x={1380} y={440} w={250} h={150} variant="outline" tone="green" icon={Boxes} label="Monolith" sub="1 app · local ACID" labelSize={20} at={-1} />
      <Card x={1660} y={440} w={250} h={150} variant="outline" tone="blue" icon={Server} label="Microservices" sub="DB per service" labelSize={19} at={-1} />
      <Card x={1520} y={645} w={530} h={135} variant="outline" tone="red" icon={Container} label="Distributed Monolith" sub="Shared DB · Lock-step deploys" labelSize={20} at={-1} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 18.1', title: '==Monoliths== & microservices', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 19.8 },
  { Scene: ModularMonolith, still: 16.8 },
  { Scene: WhyModularShines, still: 17.5 },
  { Scene: TrueMicroservices, still: 16.2 },
  { Scene: ExtractionTree, still: 16.8 },
  { Scene: DistributedMonolith, still: 16.5 },
  { Scene: ThreeWayTable, still: 18.5 },
  { Scene: MythMonolithFirst, still: 18.0 },
  { Scene: MistakesTablesAndLayers, still: 15.8 },
  { Scene: PlatformTax, still: 13.8 },
  { Scene: BigBallOfMud, still: 11.0 },
  { Scene: Close, still: 15.2 },
];
