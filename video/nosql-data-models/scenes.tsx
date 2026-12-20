// Scenes for lesson 5.2, "NoSQL data models". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  ArrowRight,
  BookOpen,
  Braces,
  Check,
  Columns3,
  Database,
  FileJson,
  HardDrive,
  Headphones,
  KeyRound,
  Layers,
  Server,
  Share2,
  ShieldCheck,
  ShoppingCart,
  Table2,
  Tablet,
  User,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: not every BookShelf workload fits linked relational tables.
const Hook: FC = () => {
  const { cue } = useScene();
  const workloads = [
    { x: 390, label: 'Shopping carts', sub: 'Instant session ID lookup', icon: ShoppingCart, tone: 'cyan', at: cue(1, 0.0) },
    { x: 960, label: 'Clickstream logs', sub: 'Tens of thousands of appends/s', icon: Activity, tone: 'blue', at: cue(2, 0.0) },
    { x: 1530, label: 'Recommendations', sub: 'Hops across millions of links', icon: Share2, tone: 'violet', at: cue(3, 0.0) },
  ] as const;
  return (
    <>
      {workloads.map((w) => (
        <Link key={w.label} from={[960, 445]} to={[w.x, 635]} at={w.at - 4} tone="slate" width={3} arrow />
      ))}
      <Card x={960} y={370} w={500} h={150} icon={Database} label="BookShelf workloads" sub="Beyond neat relational spreadsheets" labelSize={26} at={cue(0, 0.0)} />
      {workloads.map((w) => (
        <Card
          key={w.label}
          x={w.x}
          y={720}
          w={470}
          h={170}
          variant="outline"
          tone={w.tone}
          icon={w.icon}
          label={w.label}
          sub={w.sub}
          labelSize={24}
          at={w.at}
        />
      ))}
    </>
  );
};

// 2. What NoSQL trades: joins and rigid schemas for specialized access & horizontal growth.
const WhatNoSQLTrades: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[1330, 465]} to={[1080, 615]} at={cue(2, 0.6)} tone="green" width={3} arrow />
      <Link from={[1330, 465]} to={[1580, 615]} at={cue(3, 0.1)} tone="green" width={3} arrow />
      <Card
        x={490}
        y={390}
        w={520}
        h={155}
        tone="blue"
        icon={Table2}
        label="Relational tables"
        sub="Linked transactional records"
        labelSize={25}
        at={cue(0, 0.1)}
      />
      <Card
        x={1330}
        y={390}
        w={560}
        h={155}
        tone="teal"
        icon={Database}
        label="NoSQL · Not Only SQL"
        sub="Non-relational databases"
        labelSize={25}
        at={cue(1, 0.1)}
      />
      <Card
        x={1080}
        y={690}
        w={440}
        h={150}
        variant="outline"
        tone="green"
        label="Specialized access patterns"
        labelSize={22}
        at={cue(2, 0.8)}
      />
      <Card
        x={1580}
        y={690}
        w={440}
        h={150}
        variant="outline"
        tone="green"
        label="Easy horizontal growth"
        labelSize={22}
        at={cue(3, 0.3)}
      />
      <Chip x={960} y={890} text="Trades joins & rigid schemas" tone="amber" at={cue(2, 0.1)} />
    </>
  );
};

// 3. Four distinct NoSQL families.
const FourFamilies: FC = () => {
  const { cue } = useScene();
  const families = [
    { x: 610, y: 400, label: '1. Key-value', sub: 'Key → opaque value', tone: 'cyan', icon: KeyRound, at: cue(1, 0.6) },
    { x: 1310, y: 400, label: '2. Document', sub: 'Nested JSON / BSON object', tone: 'teal', icon: FileJson, at: cue(1, 1.8) },
    { x: 610, y: 690, label: '3. Wide-column', sub: 'Row key → sorted column families', tone: 'blue', icon: Columns3, at: cue(2, 0.0) },
    { x: 1310, y: 690, label: '4. Graph', sub: 'Nodes + typed edges', tone: 'violet', icon: Share2, at: cue(2, 1.0) },
  ] as const;
  return (
    <>
      {families.map((f) => (
        <Card
          key={f.label}
          x={f.x}
          y={f.y}
          w={580}
          h={210}
          variant="outline"
          tone={f.tone}
          icon={f.icon}
          label={f.label}
          sub={f.sub}
          labelSize={28}
          at={f.at}
        />
      ))}
      <Chip x={960} y={900} text="Four very different data models" tone="slate" at={cue(0, 0.4)} />
    </>
  );
};

// 4. Key-value stores act like network hash maps.
const KeyValueStores: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={295} text="Giant hash map over the network" tone="cyan" at={cue(0, 0.8)} />
      <Link from={[680, 500]} to={[1180, 500]} at={cue(1, 1.6)} tone="teal" arrow label="O(1) lookup" packetAt={cue(2, 0.1)} packetDur={16} />
      <Card x={460} y={500} w={440} h={175} tone="cyan" icon={KeyRound} label="Exact key" sub="cart:usr_482" labelSize={26} at={cue(1, 0.4)} />
      <Card
        x={1440}
        y={500}
        w={520}
        h={175}
        tone="teal"
        icon={ShoppingCart}
        label="Opaque value"
        sub="Shopping cart · Login session"
        labelSize={26}
        at={cue(1, 2.0)}
        badge={{ kind: 'check', at: cue(2, 0.4) }}
      />
      <Chip x={640} y={770} text="Cannot search inside values" tone="amber" at={cue(2, 1.4)} />
      <Chip x={1400} y={770} text="Redis · DynamoDB" tone="slate" at={cue(0, 1.6)} />
    </>
  );
};

// 5. Document stores hold self-contained JSON records.
const DocumentStores: FC = () => {
  const { cue } = useScene();
  const formats = [
    { y: 360, label: 'Print books', icon: BookOpen, tone: 'cyan', at: cue(1, 0.0) },
    { y: 520, label: 'Audiobooks', icon: Headphones, tone: 'teal', at: cue(1, 0.8) },
    { y: 680, label: 'E-readers', icon: Tablet, tone: 'blue', at: cue(1, 1.6) },
  ] as const;
  return (
    <>
      {formats.map((f) => (
        <Link key={f.label} from={[630, f.y]} to={[980, 520]} at={cue(2, 0.0)} tone="teal" width={3} arrow />
      ))}
      {formats.map((f) => (
        <Card key={f.label} x={440} y={f.y} w={380} h={120} variant="outline" tone={f.tone} icon={f.icon} label={f.label} labelSize={23} at={f.at} />
      ))}
      <Card
        x={1360}
        y={520}
        w={760}
        h={260}
        tone="teal"
        icon={Braces}
        label="Book document · bk_42"
        sub="format: audiobook · runtime_minutes: 1140 · narrators · tags"
        labelSize={26}
        at={cue(0, 1.4)}
        badge={{ kind: 'check', at: cue(3, 1.4) }}
      />
      <Chip x={620} y={860} text="Zero multi-table JOINs" tone="green" at={cue(3, 1.6)} />
      <Chip x={1360} y={860} text="MongoDB · Couchbase" tone="slate" at={cue(0, 0.8)} />
    </>
  );
};

// 6. Embed small data, reference unbounded lists.
const EmbedVsReference: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={290} text="Weak cross-document joins" tone="amber" at={cue(0, 0.2)} />
      <Card
        x={560}
        y={550}
        w={620}
        h={260}
        variant="outline"
        tone="green"
        icon={FileJson}
        label="Embed nested items"
        sub="Small & always read together · Book tags"
        labelSize={27}
        at={cue(1, 0.2)}
        badge={{ kind: 'check', at: cue(1, 2.0) }}
      />
      <Card
        x={1360}
        y={550}
        w={620}
        h={260}
        variant="outline"
        tone="blue"
        icon={Layers}
        label="Reference by ID"
        sub="Grows without bound · 50,000 customer reviews"
        labelSize={27}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 2.5) }}
      />
      <Chip x={960} y={830} text="Model around how records are read" tone="teal" at={cue(0, 1.8)} />
    </>
  );
};

// 7. Wide-column stores sustain huge write rates.
const WideColumnStores: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={290} text="Inspired by Google Bigtable" tone="slate" at={cue(0, 2.2)} />
      <Link from={[700, 490]} to={[1090, 490]} at={cue(1, 1.2)} tone="teal" arrow label="Sorted" />
      <Card
        x={470}
        y={490}
        w={460}
        h={175}
        tone="blue"
        icon={KeyRound}
        label="Row key"
        sub="Partition + clustering keys"
        labelSize={26}
        at={cue(1, 0.2)}
      />
      <Card
        x={1390}
        y={490}
        w={600}
        h={175}
        tone="teal"
        icon={Columns3}
        label="Sorted column families"
        sub="Massive write rates · Range scans"
        labelSize={26}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 1.5) }}
      />
      <Chip x={640} y={780} text="Plan query patterns up front" tone="amber" at={cue(3, 0.3)} />
      <Chip x={1380} y={780} text="Apache Cassandra · ScyllaDB" tone="slate" at={cue(0, 0.4)} />
    </>
  );
};

// 8. How LSM-trees append writes sequentially for throughput.
const LsmTrees: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[490, 490]} to={[780, 490]} at={cue(1, 0.3)} tone="cyan" arrow label="Sequential append" packetAt={cue(1, 0.5)} packetDur={16} />
      <Link from={[1140, 490]} to={[1430, 490]} at={cue(1, 1.5)} tone="teal" arrow label="Flush sorted" packetAt={cue(1, 1.7)} packetDur={16} />
      <Card x={310} y={490} w={360} h={175} tone="cyan" icon={Activity} label="Logs & telemetry" sub="Time-series writes" labelSize={24} at={cue(1, 0.0)} />
      <Card x={960} y={490} w={360} h={175} tone="teal" icon={Layers} label="In-memory buffer" sub="LSM-tree" labelSize={24} at={cue(0, 1.4)} />
      <Card
        x={1610}
        y={490}
        w={360}
        h={175}
        tone="blue"
        icon={HardDrive}
        label="Disk storage"
        sub="Sorted files"
        labelSize={24}
        at={cue(1, 2.0)}
        badge={{ kind: 'check', at: cue(2, 0.2) }}
      />
      <Chip x={960} y={780} text="Huge write throughput" tone="green" at={cue(2, 0.4)} />
    </>
  );
};

// 9. Graph databases follow multi-hop links fast.
const GraphDatabases: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[500, 470]} to={[800, 470]} at={cue(1, 0.0)} tone="teal" arrow label="BOUGHT · RATED" packetAt={cue(2, 0.3)} packetDur={16} />
      <Link from={[1120, 470]} to={[1420, 470]} at={cue(1, 0.8)} tone="violet" arrow label="WROTE" packetAt={cue(2, 0.9)} packetDur={16} />
      <Card x={340} y={470} w={320} h={170} tone="cyan" icon={User} label="Reader" sub="Node" labelSize={26} at={cue(0, 1.4)} />
      <Card x={960} y={470} w={320} h={170} tone="teal" icon={BookOpen} label="Book" sub="Node" labelSize={26} at={cue(0, 2.0)} />
      <Card x={1580} y={470} w={320} h={170} tone="violet" icon={User} label="Author" sub="Node" labelSize={26} at={cue(0, 2.6)} />
      <Chip x={560} y={755} text="3–4 hops in milliseconds" tone="green" at={cue(2, 0.4)} />
      <Chip x={1330} y={755} text="Deep recursive SQL slows down" tone="amber" at={cue(3, 0.3)} />
      <Chip x={960} y={890} text="Neo4j · Amazon Neptune" tone="slate" at={cue(0, 0.8)} />
    </>
  );
};

// 10. Graph queries and server split limits.
const GraphScaleLimits: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={960}
        y={340}
        w={740}
        h={135}
        variant="outline"
        tone="green"
        icon={Share2}
        label="Friends of friends · Rated 5 stars"
        sub="Runs in milliseconds on one graph"
        labelSize={25}
        at={cue(0, 0.2)}
        badge={{ kind: 'check', at: cue(0, 2.2) }}
      />
      <Link
        from={[620, 620]}
        to={[1300, 620]}
        at={cue(2, 0.2)}
        tone="red"
        dashed
        arrow
        label="Expensive cross-network hops"
        packetEvery={16}
        packetDur={18}
      />
      <Card x={440} y={620} w={360} h={165} tone="slate" icon={Server} label="Server 1" sub="Millions of linked nodes" labelSize={25} at={cue(1, 0.6)} />
      <Card
        x={1480}
        y={620}
        w={360}
        h={165}
        tone="slate"
        icon={Server}
        label="Server 2"
        sub="Hard to split cleanly"
        labelSize={25}
        at={cue(1, 1.4)}
        warnAt={cue(2, 0.4)}
        badge={{ kind: 'warn', at: cue(2, 0.8) }}
      />
      <Chip x={960} y={850} text="Check total graph size first" tone="amber" at={cue(2, 1.5)} />
    </>
  );
};

// 11. The schemaless myth: schema-on-read moves structure into app code.
const SchemalessMyth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={275} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={365}
        w={820}
        h={110}
        variant="outline"
        tone="slate"
        label="“Document databases are schemaless”"
        labelSize={26}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.1)}
      />
      <Link from={[750, 615]} to={[1050, 615]} at={cue(1, 0.9)} tone="teal" arrow />
      <Card x={520} y={615} w={460} h={160} tone="slate" icon={Database} label="Database" sub="Flexible documents" labelSize={25} at={cue(1, 0.5)} />
      <Card
        x={1340}
        y={615}
        w={580}
        h={160}
        tone="teal"
        icon={ShieldCheck}
        label="Application code"
        sub="Schema-on-read · Strict validation"
        labelSize={25}
        at={cue(1, 1.2)}
        badge={{ kind: 'check', at: cue(1, 2.4) }}
      />
      <Chip x={960} y={840} text="No validation → Mixed shapes & runtime crashes" tone="red" at={cue(3, 0.2)} />
    </>
  );
};

// 12. Common mistakes: unbounded embedded lists & transaction myth.
const Mistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    {
      y: 440,
      bad: '100,000 reviews in 1 document',
      fix: 'Hits size limits · Slows every read',
      fixSub: 'Reference unbounded lists by ID',
      tone: 'amber',
      at: cue(1, 0.2),
      xAt: cue(1, 1.6),
      fixAt: cue(2, 0.3),
      checkAt: null,
    },
    {
      y: 700,
      bad: '“NoSQL means no transactions”',
      fix: 'Scoped transactions · MongoDB & DynamoDB',
      fixSub: 'Narrower limits than PostgreSQL',
      tone: 'green',
      at: cue(3, 0.2),
      xAt: cue(3, 1.4),
      fixAt: cue(4, 0.3),
      checkAt: cue(5, 0.4),
    },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[810, r.y]} to={[1030, r.y]} at={r.fixAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.bad} x={500} y={r.y} w={620} h={165} variant="outline" tone="red" label={r.bad} labelSize={23} at={r.at} badge={{ kind: 'x', at: r.xAt }} />
      ))}
      {rows.map((r) => (
        <Card
          key={r.fix}
          x={1390}
          y={r.y}
          w={720}
          h={165}
          variant="outline"
          tone={r.tone}
          label={r.fix}
          sub={r.fixSub}
          labelSize={23}
          at={r.fixAt}
          badge={r.checkAt != null ? { kind: 'check', at: r.checkAt } : undefined}
        />
      ))}
    </>
  );
};

// 13. Matching BookShelf workloads to the four NoSQL families.
const MatchWorkloads: FC = () => {
  const { cue } = useScene();
  const matches = [
    { x: 590, y: 410, label: 'Key-value', sub: 'Exact-key lookups · Carts & sessions', tone: 'cyan', icon: KeyRound, at: cue(1, 0.2) },
    { x: 1330, y: 410, label: 'Document', sub: 'Nested, varying records · Book catalog', tone: 'teal', icon: FileJson, at: cue(2, 0.2) },
    { x: 590, y: 700, label: 'Wide-column', sub: 'Write-heavy logs · Clickstreams', tone: 'blue', icon: Columns3, at: cue(3, 0.2) },
    { x: 1330, y: 700, label: 'Graph', sub: 'Multi-hop relationships · Recommendations', tone: 'violet', icon: Share2, at: cue(4, 0.2) },
  ] as const;
  return (
    <>
      {matches.map((m) => (
        <Card
          key={m.label}
          x={m.x}
          y={m.y}
          w={600}
          h={210}
          variant="outline"
          tone={m.tone}
          icon={m.icon}
          label={m.label}
          sub={m.sub}
          labelSize={28}
          at={m.at}
          badge={{ kind: 'check', at: m.at + 24 }}
        />
      ))}
    </>
  );
};

// 14. Close: recap + next lesson 5.3 ACID and BASE.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['Four distinct NoSQL families', 'Pick by access pattern & scale', 'Schema-on-read needs app validation'];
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
      <Card x={960} y={790} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 5.3 ACID and BASE" labelSize={26} at={cue(1, 0.4)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(1, 1.2)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: the four NoSQL data model families in a 2×2 grid. */
const ThumbArt: FC = () => (
  <>
    <Card x={1375} y={385} w={290} h={235} tone="cyan" icon={KeyRound} label="Key-value" sub="Exact lookup" labelSize={24} at={-1} />
    <Card x={1695} y={385} w={290} h={235} tone="teal" icon={FileJson} label="Document" sub="Nested JSON" labelSize={24} at={-1} />
    <Card x={1375} y={695} w={290} h={235} tone="blue" icon={Columns3} label="Wide-column" sub="Write scale" labelSize={24} at={-1} />
    <Card x={1695} y={695} w={290} h={235} tone="violet" icon={Share2} label="Graph" sub="Multi-hop" labelSize={24} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 5.2', title: '==NoSQL== data models', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 13.5 },
  { Scene: WhatNoSQLTrades, still: 12.2 },
  { Scene: FourFamilies, still: 9.8 },
  { Scene: KeyValueStores, still: 13.4 },
  { Scene: DocumentStores, still: 18.0 },
  { Scene: EmbedVsReference, still: 13.4 },
  { Scene: WideColumnStores, still: 13.0 },
  { Scene: LsmTrees, still: 12.4 },
  { Scene: GraphDatabases, still: 13.6 },
  { Scene: GraphScaleLimits, still: 12.2 },
  { Scene: SchemalessMyth, still: 14.2 },
  { Scene: Mistakes, still: 17.6 },
  { Scene: MatchWorkloads, still: 13.6 },
  { Scene: Close, still: 12.5 },
];
