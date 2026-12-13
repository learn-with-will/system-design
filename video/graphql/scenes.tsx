// Scenes for lesson 4.4, "GraphQL". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  BookOpen,
  Braces,
  Check,
  Code2,
  Cpu,
  Database,
  FileJson,
  Globe,
  Layers,
  Network,
  Repeat,
  Server,
  ShieldAlert,
  ShoppingCart,
  SlidersHorizontal,
  Smartphone,
  User,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Counter, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: one mobile screen needs nested data.
const Hook: FC = () => {
  const { cue } = useScene();
  const targets = [
    { x: 460, label: 'User name', icon: User, at: cue(1, 0.0) },
    { x: 960, label: '2 latest orders', icon: ShoppingCart, at: cue(1, 1.1) },
    { x: 1460, label: 'Book titles', icon: BookOpen, at: cue(1, 2.3) },
  ];
  return (
    <>
      {targets.map((t) => (
        <Link key={t.label} from={[960, 455]} to={[t.x, 645]} at={t.at - 4} tone="slate" width={3} arrow />
      ))}
      <Card x={960} y={380} w={420} h={150} icon={Smartphone} label="Mobile app" sub="Reader homepage" labelSize={26} at={cue(0, 0.0)} />
      {targets.map((t) => (
        <Card key={t.label} x={t.x} y={730} w={400} h={160} variant="outline" tone="teal" icon={t.icon} label={t.label} labelSize={24} at={t.at} />
      ))}
    </>
  );
};

// 2. Over-fetching: 40 fields returned when only name is needed.
const OverFetching: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[520, 500]} to={[1000, 500]} at={cue(1, 0.6)} tone="amber" arrow label="GET /api/v1/users/482" />
      <Card x={360} y={500} w={320} h={160} tone="cyan" icon={Smartphone} label="Mobile app" at={cue(0, 0.2)} />
      <Card
        x={1340}
        y={500}
        w={680}
        h={200}
        tone="blue"
        icon={Server}
        label="40 fields returned"
        sub="Billing address · Preferences · Timestamps"
        labelSize={25}
        at={cue(1, 1.6)}
        warnAt={cue(1, 3.0)}
        badge={{ kind: 'warn', at: cue(1, 3.2) }}
      />
      <Chip x={520} y={740} text="Over-fetching" tone="amber" at={cue(1, 0.2)} />
      <Chip x={1340} y={740} text="Only needs name" tone="green" at={cue(2, 1.8)} />
    </>
  );
};

// 3. Under-fetching: three separate trips on mobile networks.
const UnderFetching: FC = () => {
  const { cue } = useScene();
  const trips = [
    { y: 410, label: '1. GET /users/482', at: cue(0, 3.2) },
    { y: 540, label: '2. GET /users/482/orders', at: cue(1, 0.0) },
    { y: 670, label: '3. GET /books/42', at: cue(1, 1.0) },
  ];
  return (
    <>
      {trips.map((t) => (
        <Link key={t.label} from={[580, t.y]} to={[1340, t.y]} at={t.at} tone="amber" arrow label={t.label} packetAt={t.at} packetDur={14} />
      ))}
      <Card x={410} y={540} w={340} h={280} tone="cyan" icon={Smartphone} label="Mobile app" sub="Slow network" at={cue(0, 0.2)} />
      <Card x={1510} y={540} w={340} h={280} tone="blue" icon={Server} label="BookShelf API" sub="Fixed endpoints" at={cue(0, 0.4)} />
      <Chip x={960} y={880} text="3 trips · Painful mobile latency" tone="red" at={cue(2, 1.5)} />
    </>
  );
};

// 4. What GraphQL is.
const WhatIsGraphQL: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[800, 455]} to={[580, 625]} at={cue(1, 0.2)} tone="blue" arrow />
      <Link from={[1120, 455]} to={[1340, 625]} at={cue(2, 0.2)} tone="green" arrow />
      <Card x={960} y={380} w={600} h={150} icon={Braces} label="GraphQL" sub="Query language & runtime · Facebook, 2012" labelSize={28} at={cue(0, 0.2)} />
      <Card x={580} y={710} w={500} h={160} variant="outline" tone="blue" icon={Layers} label="Typed schema" sub="Published by the server" labelSize={24} at={cue(1, 0.5)} />
      <Card
        x={1340}
        y={710}
        w={500}
        h={160}
        variant="outline"
        tone="green"
        icon={Code2}
        label="Exact nested fields"
        sub="Requested by the client"
        labelSize={24}
        at={cue(2, 0.5)}
        badge={{ kind: 'check', at: cue(2, 2.2) }}
      />
      <Chip x={960} y={910} text="One request · One response" at={cue(2, 1.6)} />
    </>
  );
};

// 5. One query, exact JSON.
const OneQueryJson: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[810, 520]} to={[1110, 520]} at={cue(0, 1.2)} tone="teal" arrow label="1 round trip" packetAt={cue(0, 1.4)} packetDur={16} />
      <Card
        x={500}
        y={520}
        w={620}
        h={240}
        variant="outline"
        tone="teal"
        icon={Code2}
        label="POST /graphql"
        sub="reader · name · orders(limit: 2) · books { title }"
        labelSize={26}
        at={cue(0, 0.4)}
      />
      <Card
        x={1420}
        y={520}
        w={620}
        h={240}
        variant="outline"
        tone="green"
        icon={FileJson}
        label="JSON response"
        sub="Maya Lin · ord_9912 · 3800 cents · Book title"
        labelSize={26}
        at={cue(2, 0.3)}
        badge={{ kind: 'check', at: cue(2, 1.8) }}
      />
      <Chip x={960} y={820} text="Exact shape · No extra fields" tone="green" at={cue(2, 2.0)} />
    </>
  );
};

// 6. Flexibility shifts protection onto your backend.
const FlexibilityCost: FC = () => {
  const { cue } = useScene();
  const costs = [
    { x: 410, label: '1. Harder HTTP caching', sub: 'POST /graphql', at: cue(1, 2.5) },
    { x: 960, label: '2. N+1 queries', sub: 'Unbatched resolvers', at: cue(2, 0.1) },
    { x: 1510, label: '3. Malicious deep queries', sub: 'Unbounded nesting', at: cue(2, 1.6) },
  ];
  return (
    <>
      <Chip x={960} y={280} text="Flexible client queries" tone="teal" at={cue(0, 0.1)} />
      {costs.map((c) => (
        <Link key={c.label} from={[960, 505]} to={[c.x, 665]} at={c.at - 4} tone="amber" width={3} arrow />
      ))}
      <Card x={960} y={430} w={540} h={150} tone="amber" icon={ShieldAlert} label="Backend protection" sub="Caching & performance costs" labelSize={26} at={cue(0, 1.5)} />
      {costs.map((c) => (
        <Card key={c.label} x={c.x} y={750} w={480} h={160} variant="outline" tone="amber" label={c.label} sub={c.sub} labelSize={22} at={c.at} />
      ))}
    </>
  );
};

// 7. Harder HTTP caching.
const HarderCaching: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[480, 450]} to={[730, 450]} at={cue(0, 1.5)} tone="teal" arrow />
      <Link from={[1070, 450]} to={[1270, 450]} at={cue(1, 0.3)} tone="slate" dashed arrow />
      <Card x={340} y={450} w={280} h={150} tone="cyan" icon={Smartphone} label="Client" at={cue(0, 0.2)} />
      <Card x={900} y={450} w={340} h={150} tone="teal" icon={Code2} label="POST /graphql" at={cue(0, 2.0)} />
      <Card
        x={1530}
        y={450}
        w={520}
        h={160}
        variant="outline"
        tone="slate"
        icon={Globe}
        label="CDN & browser cache"
        sub="Keys off GET URLs"
        labelSize={24}
        at={cue(1, 0.3)}
        strikeAt={cue(1, 2.2)}
        badge={{ kind: 'x', at: cue(1, 2.5) }}
      />
      <Card
        x={960}
        y={770}
        w={700}
        h={150}
        variant="outline"
        tone="green"
        icon={Zap}
        label="Persisted queries over GET"
        sub="Restores standard CDN & browser caching"
        labelSize={25}
        at={cue(2, 1.8)}
        badge={{ kind: 'check', at: cue(2, 3.2) }}
      />
    </>
  );
};

// 8. The N+1 query problem.
const NPlusOne: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[540, 450]} to={[720, 450]} at={cue(2, 0.4)} tone="teal" arrow />
      <Link from={[1080, 450]} to={[1290, 450]} at={cue(2, 1.8)} tone="red" arrow packetEvery={6} packetDur={10} />
      <Card x={360} y={450} w={360} h={155} tone="teal" icon={Code2} label="1 GraphQL query" sub="20 books + authors" labelSize={24} at={cue(2, 0.1)} />
      <Card x={900} y={450} w={360} h={155} tone="amber" icon={Network} label="Naive resolver" sub="1 book + 20 author queries" labelSize={23} at={cue(1, 0.5)} />
      <Card x={1490} y={450} w={400} h={160} tone="blue" icon={Database} label="Database" sub="Separate follow-up calls" labelSize={25} at={cue(1, 1.2)} alertAt={cue(2, 3.5)} />
      <Counter x={960} y={790} from={1} to={21} at={cue(2, 2.5)} dur={40} label="Database queries" tone="red" w={540} size={104} />
    </>
  );
};

// 9. Batching with DataLoader.
const DataLoaderFix: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[570, 480]} to={[770, 480]} at={cue(1, 0.2)} tone="teal" arrow />
      <Link from={[1150, 480]} to={[1350, 480]} at={cue(2, 0.4)} tone="green" arrow />
      <Card x={380} y={480} w={380} h={165} tone="teal" icon={Code2} label="1 GraphQL query" sub="20 books + authors" labelSize={24} at={cue(0, 0.1)} />
      <Card x={960} y={480} w={380} h={165} tone="green" icon={Layers} label="DataLoader" sub="Batches 20 author IDs" labelSize={24} at={cue(0, 0.6)} />
      <Card
        x={1540}
        y={480}
        w={380}
        h={165}
        tone="blue"
        icon={Database}
        label="Database"
        sub="2 queries total (not 21)"
        labelSize={24}
        at={cue(3, 0.2)}
        badge={{ kind: 'check', at: cue(3, 0.8) }}
      />
      <Chip x={960} y={790} text="One batched query · WHERE id IN (...)" tone="green" at={cue(2, 0.8)} />
    </>
  );
};

// 10. Malicious deep queries.
const DeepQueries: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[850, 430]} to={[1150, 430]} at={cue(3, 0.1)} tone="red" arrow packetEvery={7} packetDur={10} />
      <Card
        x={550}
        y={430}
        w={600}
        h={170}
        tone="amber"
        icon={Repeat}
        label="Circular query"
        sub="book → author → books → author · 10 levels deep"
        labelSize={25}
        at={cue(1, 0.5)}
      />
      <Card
        x={1400}
        y={430}
        w={500}
        h={170}
        tone="amber"
        icon={Cpu}
        label="CPU & DB memory"
        sub="Exhausted"
        labelSize={25}
        at={cue(3, 0.1)}
        alertAt={cue(3, 0.6)}
        badge={{ kind: 'x', at: cue(3, 1.4) }}
      />
      <Card
        x={610}
        y={770}
        w={560}
        h={150}
        variant="outline"
        tone="green"
        icon={Layers}
        label="Maximum query depth"
        sub="Blocks overly deep nesting"
        labelSize={24}
        at={cue(4, 0.8)}
        badge={{ kind: 'check', at: cue(4, 2.2) }}
      />
      <Card
        x={1310}
        y={770}
        w={560}
        h={150}
        variant="outline"
        tone="green"
        icon={SlidersHorizontal}
        label="Query complexity budgets"
        sub="Caps total field cost"
        labelSize={24}
        at={cue(4, 2.4)}
        badge={{ kind: 'check', at: cue(4, 3.4) }}
      />
    </>
  );
};

// 11. The backend myth.
const BackendMyth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={285} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={375}
        w={780}
        h={110}
        variant="outline"
        tone="slate"
        label="“GraphQL replaces your database”"
        labelSize={26}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.2)}
      />
      <Link from={[570, 630]} to={[760, 630]} at={cue(2, 0.2)} tone="teal" arrow />
      <Link from={[1160, 630]} to={[1350, 630]} at={cue(2, 1.0)} tone="blue" arrow />
      <Card x={390} y={630} w={360} h={155} tone="teal" icon={Braces} label="GraphQL API layer" at={cue(1, 0.8)} />
      <Card x={960} y={630} w={400} h={155} tone="blue" icon={Code2} label="Field resolvers" sub="Run backend code" at={cue(2, 0.2)} />
      <Card x={1530} y={630} w={360} h={155} tone="violet" icon={Database} label="Databases & services" at={cue(2, 1.0)} />
      <Chip x={660} y={860} text="Use DataLoader" tone="green" at={cue(3, 2.2)} />
      <Chip x={1260} y={860} text="Enforce depth limits" tone="green" at={cue(3, 3.1)} />
    </>
  );
};

// 12. Picking an API style: gRPC, GraphQL, REST.
const ApiComparison: FC = () => {
  const { cue } = useScene();
  const choices = [
    { x: 400, label: 'gRPC', tone: 'blue', icon: Zap, sub: 'Internal service calls · Protobuf over HTTP/2', chip: 'Speed & streaming', at: cue(1, 0.2), chipAt: cue(1, 2.2) },
    { x: 960, label: 'GraphQL', tone: 'amber', icon: Braces, sub: 'Complex multi-screen UI · Schema + DataLoader', chip: 'Nested client data', at: cue(2, 0.2), chipAt: cue(2, 2.2) },
    { x: 1520, label: 'REST', tone: 'teal', icon: Globe, sub: 'Public web APIs · Noun URLs & HTTP semantics', chip: 'Heavy CDN caching', at: cue(3, 0.2), chipAt: cue(3, 2.0) },
  ] as const;
  return (
    <>
      {choices.map((c) => (
        <Card key={c.label} x={c.x} y={530} w={480} h={280} variant="outline" tone={c.tone} icon={c.icon} label={c.label} sub={c.sub} labelSize={30} at={c.at} />
      ))}
      {choices.map((c) => (
        <Chip key={c.chip} x={c.x} y={800} text={c.chip} tone={c.tone} size={23} at={c.chipAt} />
      ))}
    </>
  );
};

// 13. Three common GraphQL mistakes.
const Mistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 390, bad: 'No DataLoader', fix: 'Hundreds of DB round trips', tone: 'amber', at: cue(1, 0.2), xAt: cue(1, 1.5), fixAt: cue(2, 0.2) },
    { y: 590, bad: 'Unbounded query depth', fix: 'Cyclic query locks API tier', tone: 'amber', at: cue(3, 0.2), xAt: cue(3, 1.2), fixAt: cue(3, 1.5) },
    { y: 790, bad: 'Simple CRUD API', fix: 'Plain REST is simpler to cache', tone: 'green', at: cue(4, 0.2), xAt: cue(4, 1.4), fixAt: cue(4, 2.4) },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[790, r.y]} to={[1000, r.y]} at={r.fixAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.bad} x={510} y={r.y} w={560} h={135} variant="outline" tone="red" label={r.bad} labelSize={23} at={r.at} badge={{ kind: 'x', at: r.xAt }} />
      ))}
      {rows.map((r) => (
        <Card key={r.fix} x={1350} y={r.y} w={700} h={135} variant="outline" tone={r.tone} label={r.fix} labelSize={23} at={r.fixAt} />
      ))}
    </>
  );
};

// 14. Close: Chapter 4 complete, next Chapter 5.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['Exact fields in one call', 'DataLoader + depth limits', 'REST, gRPC, or GraphQL by fit'];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.3 + i * 0.55), 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 460,
              top: 330 + i * 92,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 34,
              letterSpacing: '0.06em',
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
      <Card x={960} y={790} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 5.1 Relational databases and ACID" labelSize={26} at={cue(2, 0.8)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 1.4)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: the lesson's DataLoader batching flow. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1500, 340]} to={[1500, 470]} at={-1} tone="slate" arrow />
    <Link from={[1500, 610]} to={[1500, 740]} at={-1} tone="slate" arrow />
    <Card x={1500} y={270} w={430} h={140} tone="teal" icon={Code2} label="1 GraphQL query" sub="Exact nested fields" labelSize={25} at={-1} />
    <Card x={1500} y={540} w={430} h={140} tone="green" icon={Layers} label="DataLoader" sub="Batches 20 author IDs" labelSize={25} at={-1} />
    <Card x={1500} y={810} w={430} h={140} tone="blue" icon={Database} label="Database" sub="2 queries (not 21)" labelSize={25} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 4.4', title: 'How ==GraphQL== works', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook },
  { Scene: OverFetching },
  { Scene: UnderFetching },
  { Scene: WhatIsGraphQL },
  { Scene: OneQueryJson },
  { Scene: FlexibilityCost },
  { Scene: HarderCaching },
  { Scene: NPlusOne, still: 13.0 },
  { Scene: DataLoaderFix, still: 11.1 },
  { Scene: DeepQueries, still: 15.0 },
  { Scene: BackendMyth, still: 14.8 },
  { Scene: ApiComparison, still: 16.6 },
  { Scene: Mistakes, still: 15.6 },
  { Scene: Close, still: 10.6 },
];
