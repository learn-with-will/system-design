// Scenes for lesson 18.2, "Service boundaries and bounded contexts". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  BookOpen,
  Boxes,
  Check,
  Database,
  GitBranch,
  Layers,
  Lock,
  Package,
  RefreshCw,
  Route,
  Server,
  ShieldCheck,
  ShoppingCart,
  Table2,
  TriangleAlert,
  Users,
  Workflow,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: giant 95-column books table tangles every team.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[465, 505]} to={[695, 505]} at={cue(2, 0.0)} tone="red" arrow label="PR fight" labelSide="above" packetAt={cue(2, 0.4)} packetDur={14} />
      <Link from={[1455, 505]} to={[1225, 505]} at={cue(3, 0.0)} tone="red" arrow label="Breaks" labelSide="above" packetAt={cue(3, 0.4)} packetDur={14} />

      <Card x={285} y={505} w={360} h={215} variant="outline" tone="amber" icon={Users} label="Multiple Teams" sub="Migrations lock everyone" labelSize={20} at={cue(0, 0.1)} />
      <Card x={960} y={505} w={530} h={265} variant="outline" tone="red" icon={Table2} label="books table (95 cols)" sub="isbn · cover · bin_aisle · vat · ml_vec" labelSize={22} at={cue(1, 0.1)} badge={{ kind: 'x', at: cue(2, 1.0) }} />
      <Card x={1635} y={505} w={360} h={215} variant="outline" tone="red" icon={TriangleAlert} label="Storefront" sub="Warehouse bin typo" labelSize={20} at={cue(3, 0.1)} badge={{ kind: 'warn', at: cue(3, 0.8) }} />

      <Chip x={960} y={805} icon={TriangleAlert} text="Forcing one unified model is the #1 cause of tangled services" tone="amber" at={cue(4, 0.1)} />
    </>
  );
};

// 2. Bounded contexts in Domain-Driven Design (Eric Evans, 2003).
const BoundedContextsDef: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={960} y={485} w={920} h={310} variant="outline" tone="teal" icon={Boxes} label="DDD Bounded Context" sub="Explicit boundary · One clear, unambiguous vocabulary" labelSize={28} at={cue(0, 0.1)} badge={{ kind: 'check', at: cue(1, 1.0) }} />
      <Label x={960} y={715} size={23} font="mono" tone="slate" at={cue(0, 0.8)}>
        Eric Evans · Domain-Driven Design (2003)
      </Label>
      <Chip x={960} y={820} icon={BookOpen} text='A "Book" does not mean the same thing to every team' tone="blue" at={cue(2, 0.2)} />
    </>
  );
};

// 3. BookShelf's three contexts linked by stable IDs only.
const ThreeContexts: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[550, 515]} to={[790, 515]} at={cue(1, 0.1)} tone="teal" dashed arrow label="ISBN only" labelSide="above" packetEvery={52} packetDur={20} />
      <Link from={[1130, 515]} to={[1370, 515]} at={cue(2, 0.1)} tone="teal" dashed arrow label="ISBN only" labelSide="above" packetEvery={52} packetDur={20} />

      <Card x={380} y={515} w={340} h={280} variant="outline" tone="blue" icon={BookOpen} label="Catalog" sub="BOOK: title, synopsis, cover" labelSize={21} at={cue(3, 0.0)} />
      <Card x={960} y={515} w={340} h={280} variant="outline" tone="teal" icon={Package} label="Warehouse" sub="SKU: stock, aisle, weight" labelSize={21} at={cue(4, 0.0)} />
      <Card x={1540} y={515} w={340} h={280} variant="outline" tone="green" icon={ShoppingCart} label="Pricing & Orders" sub="LINE ITEM: price, tax" labelSize={20} at={cue(5, 0.0)} />

      <Chip x={960} y={810} icon={Lock} text="Immutable ID links only: isbn · order_id · customer_id" tone="teal" at={cue(1, 0.5)} />
    </>
  );
};

// 4. Independent evolution: private schemas evolve without cross-team deploys.
const IndependentEvolution: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={535} y={515} w={650} h={320} variant="outline" tone="blue" icon={BookOpen} label="Catalog Updates Synopsis" sub="Warehouse does not care or change" labelSize={22} at={cue(1, 0.1)} badge={{ kind: 'check', at: cue(1, 1.4) }} />
      <Card x={1385} y={515} w={650} h={320} variant="outline" tone="green" icon={Package} label="Pallet Moved to Aisle 7" sub="Checkout does not redeploy" labelSize={22} at={cue(2, 0.1)} badge={{ kind: 'check', at: cue(2, 1.4) }} />
      <Chip x={960} y={810} icon={Database} text="Private database schemas · Zero lock-step releases" tone="teal" at={cue(0, 0.2)} />
    </>
  );
};

// 5. Conway's Law (1967): horizontal silos create 3 handoff queues.
const ConwaysLaw: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={960} y={355} w={760} h={115} variant="outline" tone="red" icon={Layers} label="Frontend Team" sub="Horizontal silo" labelSize={22} at={cue(2, 0.0)} />
      <Link from={[960, 413]} to={[960, 470]} at={cue(3, 0.0)} tone="red" arrow />
      <Card x={960} y={530} w={760} h={115} variant="outline" tone="red" icon={Server} label="Backend Team" sub="Horizontal silo" labelSize={22} at={cue(2, 0.4)} />
      <Link from={[960, 588]} to={[960, 645]} at={cue(3, 0.4)} tone="red" arrow />
      <Card x={960} y={705} w={760} h={115} variant="outline" tone="red" icon={Database} label="DBA Team" sub="Horizontal silo" labelSize={22} at={cue(2, 0.8)} badge={{ kind: 'x', at: cue(4, 0.4) }} />

      <Chip x={960} y={860} icon={Users} text="Conway's Law (1967): 3 handoff queues · Rigid horizontal layers" tone="amber" at={cue(0, 0.3)} />
    </>
  );
};

// 6. Inverse Conway Maneuver: cross-functional stream-aligned teams.
const InverseConway: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={390} y={515} w={470} h={340} variant="outline" tone="blue" icon={Users} label="Discovery Team" sub="Catalog API · DB · CI · On-call" labelSize={22} at={cue(1, 0.1)} badge={{ kind: 'check', at: cue(3, 0.2) }} />
      <Card x={960} y={515} w={470} h={340} variant="outline" tone="green" icon={Users} label="Checkout Team" sub="Orders API · DB · CI · On-call" labelSize={22} at={cue(1, 0.8)} badge={{ kind: 'check', at: cue(3, 0.5) }} />
      <Card x={1530} y={515} w={470} h={340} variant="outline" tone="teal" icon={Users} label="Fulfillment Team" sub="Warehouse API · DB · CI · On-call" labelSize={22} at={cue(2, 0.1)} badge={{ kind: 'check', at: cue(3, 0.8) }} />

      <Chip x={960} y={815} icon={ShieldCheck} text="Inverse Conway Maneuver · Own bounded contexts end to end" tone="green" at={cue(0, 0.2)} />
    </>
  );
};

// 7. Anti-Corruption Layer (ACL) isolating legacy SOAP API.
const AntiCorruptionLayer: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[550, 515]} to={[790, 515]} at={cue(1, 0.2)} tone="amber" arrow label='"04" / "99"' labelSide="above" packetAt={cue(1, 0.5)} packetDur={16} />
      <Link from={[1130, 515]} to={[1370, 515]} at={cue(3, 0.2)} tone="green" arrow label="Clean types" labelSide="above" packetAt={cue(3, 0.6)} packetDur={16} />

      <Card x={380} y={515} w={340} h={265} variant="outline" tone="amber" icon={Server} label="Legacy SOAP API" sub='ITEM_REC_V2 · "04" / "99"' labelSize={20} at={cue(0, 0.1)} badge={{ kind: 'warn', at: cue(1, 0.9) }} />
      <Card x={960} y={515} w={340} h={265} variant="outline" tone="teal" icon={RefreshCw} label="Anti-Corruption Layer" sub="Thin translator module" labelSize={20} at={cue(3, 0.0)} />
      <Card x={1540} y={515} w={340} h={265} variant="outline" tone="green" icon={ShoppingCart} label="BookShelf Checkout" sub="Clean domain model" labelSize={20} at={cue(4, 0.1)} badge={{ kind: 'check', at: cue(4, 0.9) }} />

      <Chip x={960} y={810} icon={ShieldCheck} text="Translate external payloads at the edge — never leak codes inside" tone="teal" at={cue(2, 0.1)} />
    </>
  );
};

// 8. Strangler Fig pattern: gradual route migration behind API Gateway.
const StranglerFig: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[545, 485]} to={[815, 395]} at={cue(1, 0.4)} tone="slate" dashed arrow label="Shrinking" labelSide="above" />
      <Link from={[545, 545]} to={[815, 635]} at={cue(2, 0.2)} tone="green" arrow label="Growing" labelSide="below" packetEvery={42} packetDur={16} />

      <Card x={340} y={515} w={410} h={245} variant="outline" tone="blue" icon={Route} label="API Gateway" sub="Routes POST /orders" labelSize={22} at={cue(1, 0.1)} />
      <Card x={1150} y={395} w={540} h={175} variant="outline" tone="slate" icon={Boxes} label="Legacy Monolith" sub="Deleted once at 0%" labelSize={21} at={cue(0, 0.2)} downAt={cue(4, 0.3)} />
      <Card x={1150} y={635} w={540} h={175} variant="outline" tone="green" icon={Server} label="New Checkout Service" sub="Shadow-tested · Independent" labelSize={21} at={cue(2, 0.1)} badge={{ kind: 'check', at: cue(4, 0.4) }} />

      <Chip x={960} y={830} icon={Workflow} text="Migrate traffic safely: 1% → 10% → 100% (no 18-month rewrite)" tone="green" at={cue(3, 0.1)} />
    </>
  );
};

// 9. Boundary smells table.
const BoundarySmells: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const rows = [
    { smell: 'Services always deploy together', fix: 'Merge into one bounded context', at: cue(1, 0.0) },
    { smell: 'Service queries another DB directly', fix: 'Expose API or transactional outbox', at: cue(2, 0.0) },
    { smell: 'Partner code ("ERR_99") in core logic', fix: 'Add Anti-Corruption Layer at edge', at: cue(3, 0.0) },
    { smell: '40-caller, 80-col entity service', fix: 'Split by business capability', at: cue(4, 0.0) },
  ];
  return (
    <div
      style={{
        position: 'absolute',
        left: 160,
        top: 300,
        width: 1600,
        borderRadius: 24,
        border: `2.5px solid ${alpha(theme.tones.slate, 45)}`,
        background: '#080d0f',
        overflow: 'hidden',
        opacity: ease(frame, cue(0, 0.0), 10),
      }}
    >
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderBottom: `2px solid ${alpha(theme.tones.slate, 35)}`, background: '#0e1619' }}>
        <div style={{ padding: '24px 36px', fontWeight: 800, fontSize: 23, color: theme.tones.red, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Boundary Smell</div>
        <div style={{ padding: '24px 36px', fontWeight: 800, fontSize: 23, color: theme.tones.green, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Clean Fix</div>
      </div>
      {rows.map((r, i) => (
        <div
          key={r.smell}
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            borderBottom: i < rows.length - 1 ? `1px solid ${alpha(theme.tones.slate, 22)}` : 'none',
            opacity: ease(frame, r.at, 10),
          }}
        >
          <div style={{ padding: '28px 36px', fontWeight: 600, fontSize: 23, color: '#e2e8f0' }}>{r.smell}</div>
          <div style={{ padding: '28px 36px', fontWeight: 600, fontSize: 23, color: theme.tones.green }}>{r.fix}</div>
        </div>
      ))}
    </div>
  );
};

// 10. Myth vs fact: shared common-models library.
const MythSharedModels: FC = () => {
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
        label="“Share one giant common-models library across every service”"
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
        icon={GitBranch}
        label="Shared Domain Models"
        sub="1 field change → 12 teams redeploy"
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
        icon={ShieldCheck}
        label="Share Infra Helpers Only"
        sub="Logging · OTel · Own domain types"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 1.2) }}
      />
    </>
  );
};

// 11. Common mistakes grid.
const CommonMistakes: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={560} y={395} w={680} h={210} variant="outline" tone="red" icon={Table2} label="CRUD Table Wrappers" sub="OrdersTableService forces HTTP joins" labelSize={21} at={cue(0, 0.1)} badge={{ kind: 'x', at: cue(0, 1.0) }} />
      <Card x={1360} y={395} w={680} h={210} variant="outline" tone="amber" icon={Database} label="Duplicate Write Ownership" sub="Catalog writes · Search reads via Kafka" labelSize={21} at={cue(1, 0.1)} badge={{ kind: 'warn', at: cue(2, 0.5) }} />
      <Card x={560} y={665} w={680} h={210} variant="outline" tone="red" icon={Users} label="Ignoring VP Org Lines" sub="Boxes crossing competing orgs stall" labelSize={21} at={cue(3, 0.1)} badge={{ kind: 'x', at: cue(3, 0.7) }} />
      <Card x={1360} y={665} w={680} h={210} variant="outline" tone="red" icon={RefreshCw} label="1-Year Big-Bang Freeze" sub="Use Strangler Fig incrementally" labelSize={21} at={cue(3, 0.9)} badge={{ kind: 'x', at: cue(3, 1.5) }} />
    </>
  );
};

// 12. Close: recap + next lesson 18.3.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'DDD bounded contexts · Private schemas · ID links only',
    'Inverse Conway Maneuver: autonomous stream-aligned teams',
    'Anti-Corruption Layers (ACL) & Strangler Fig migrations',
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
      <Card x={960} y={785} w={1220} h={140} variant="outline" icon={ArrowRight} label="Next · 18.3 The system design process" labelSize={24} at={cue(3, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(3, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: 3 bounded contexts linked by ISBN + ACL/Strangler Fig. */
const ThumbArt: FC = () => {
  return (
    <>
      <Card x={1520} y={535} w={600} h={460} variant="outline" tone="teal" label="" at={-1} />
      <Card x={1380} y={440} w={250} h={150} variant="outline" tone="blue" icon={BookOpen} label="Catalog" sub="BOOK · Title" labelSize={20} at={-1} />
      <Card x={1660} y={440} w={250} h={150} variant="outline" tone="green" icon={Package} label="Warehouse" sub="SKU · Stock" labelSize={20} at={-1} />
      <Card x={1520} y={645} w={530} h={135} variant="outline" tone="amber" icon={ShieldCheck} label="ACL & Strangler Fig" sub="Clean boundaries · Safe migration" labelSize={20} at={-1} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 18.2', title: '==Service== boundaries & DDD', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 17.6 },
  { Scene: BoundedContextsDef, still: 15.6 },
  { Scene: ThreeContexts, still: 20.5 },
  { Scene: IndependentEvolution, still: 13.2 },
  { Scene: ConwaysLaw, still: 17.2 },
  { Scene: InverseConway, still: 15.4 },
  { Scene: AntiCorruptionLayer, still: 16.0 },
  { Scene: StranglerFig, still: 14.2 },
  { Scene: BoundarySmells, still: 18.8 },
  { Scene: MythSharedModels, still: 16.4 },
  { Scene: CommonMistakes, still: 16.6 },
  { Scene: Close, still: 15.2 },
];
