// Scenes for lesson 5.4, "Choosing a database". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Braces,
  Bug,
  Check,
  Database,
  FileJson,
  Gauge,
  GitFork,
  HardDrive,
  KeyRound,
  Layers,
  Network,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingCart,
  Table2,
  TriangleAlert,
  Wrench,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: picking 3 NoSQL databases on day one creates operational pain.
const Hook: FC = () => {
  const { cue } = useScene();
  const pains = [
    { x: 430, label: 'Patching', icon: Wrench, at: cue(1, 1.5) },
    { x: 960, label: 'Backing up', icon: HardDrive, at: cue(1, 2.3) },
    { x: 1490, label: 'Syncing 3 engines', icon: RefreshCw, at: cue(2, 0.2) },
  ];
  return (
    <>
      <Link from={[960, 408]} to={[960, 488]} at={cue(1, 0.0) - 4} tone="amber" width={3} />
      {pains.map((p) => (
        <Link key={p.label} from={[960, 548]} to={[p.x, 635]} at={p.at - 4} tone="amber" width={3} arrow />
      ))}
      <Card
        x={960}
        y={340}
        w={580}
        h={135}
        tone="amber"
        icon={Database}
        label="Day one · 3 NoSQL databases"
        sub="Picked from hype"
        labelSize={25}
        at={cue(0, 0.2)}
        warnAt={cue(0, 2.5)}
        badge={{ kind: 'warn', at: cue(0, 3.0) }}
      />
      <Chip x={960} y={518} text="6 months later" tone="slate" size={22} at={cue(1, 0.0)} />
      {pains.map((p) => (
        <Card key={p.label} x={p.x} y={715} w={450} h={155} variant="outline" tone="amber" icon={p.icon} label={p.label} labelSize={24} at={p.at} />
      ))}
      <Chip x={960} y={890} text="Half their week lost" tone="red" at={cue(1, 0.8)} />
    </>
  );
};

// 2. Default to SQL, add specialized stores selectively.
const DefaultToSql: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={960}
        y={340}
        w={680}
        h={110}
        variant="outline"
        tone="slate"
        label="“SQL does not scale”"
        labelSize={26}
        at={cue(1, 0.3)}
        strikeAt={cue(1, 1.2)}
        badge={{ kind: 'x', at: cue(1, 1.4) }}
      />
      <Link from={[670, 600]} to={[1250, 600]} at={cue(2, 1.6)} tone="blue" dashed arrow label="When workload demands it" />
      <Card
        x={440}
        y={600}
        w={460}
        h={175}
        tone="teal"
        icon={Database}
        label="PostgreSQL · Default"
        sub="Proven relational database"
        labelSize={25}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 1.2) }}
      />
      <Card
        x={1480}
        y={600}
        w={460}
        h={175}
        variant="outline"
        tone="blue"
        icon={Layers}
        label="Specialized store"
        sub="Added only for clear gaps"
        labelSize={25}
        at={cue(2, 2.2)}
      />
      <Chip x={960} y={840} text="Access patterns & safety rules" tone="teal" at={cue(0, 0.3)} />
    </>
  );
};

// 3. Criteria 1 & 2: data shape and query access patterns.
const ShapeAndQueries: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={290} text="Four storage criteria · 1 & 2 of 4" tone="teal" at={cue(0, 0.2)} />
      <Card
        x={530}
        y={570}
        w={720}
        h={300}
        variant="outline"
        tone="teal"
        icon={Network}
        label="1. Data shape & links"
        sub="Users → orders → books · Nested docs · Pure keys"
        labelSize={28}
        at={cue(1, 0.2)}
      />
      <Card
        x={1390}
        y={570}
        w={720}
        h={300}
        variant="outline"
        tone="cyan"
        icon={Search}
        label="2. Query access patterns"
        sub="Filter & sort columns vs 1 primary key"
        labelSize={28}
        at={cue(3, 0.2)}
      />
      <Chip x={530} y={815} text="Tables vs documents vs keys" tone="teal" size={22} at={cue(2, 0.3)} />
      <Chip x={1390} y={815} text="Flexible queries vs exact key" tone="cyan" size={22} at={cue(4, 0.0)} />
    </>
  );
};

// 4. Criteria 3 & 4: transaction safety and write volume.
const SafetyAndVolume: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={290} text="Four storage criteria · 3 & 4 of 4" tone="blue" at={cue(0, 0.1)} />
      <Card
        x={530}
        y={570}
        w={720}
        h={300}
        variant="outline"
        tone="blue"
        icon={ShieldCheck}
        label="3. Transaction safety"
        sub="Multi-row ACID · Succeed or roll back together"
        labelSize={28}
        at={cue(0, 0.4)}
        badge={{ kind: 'check', at: cue(0, 2.5) }}
      />
      <Card
        x={1390}
        y={570}
        w={720}
        h={300}
        variant="outline"
        tone="amber"
        icon={Gauge}
        label="4. Write volume & size"
        sub="PostgreSQL handles tens of thousands/s easily"
        labelSize={28}
        at={cue(1, 0.1)}
      />
      <Chip x={530} y={815} text="Multiple rows roll back together" tone="blue" size={22} at={cue(0, 1.8)} />
      <Chip x={1390} y={815} text="Hundreds of thousands/s → specialized" tone="amber" size={22} at={cue(3, 0.5)} />
    </>
  );
};

// 5. Decision tree — core stores: SQL, key-value, document.
const DecisionTreeCore: FC = () => {
  const { cue } = useScene();
  const choices = [
    { x: 380, label: 'SQL', tone: 'teal', icon: Database, sub: 'Multi-row ACID & flexible joins', chip: 'PostgreSQL · MySQL', at: cue(1, 0.2), chipAt: cue(1, 2.2) },
    { x: 960, label: 'Key-value', tone: 'green', icon: KeyRound, sub: '1 exact key · Sessions, carts, cache', chip: 'Redis · DynamoDB', at: cue(2, 0.2), chipAt: cue(2, 1.6) },
    { x: 1540, label: 'Document', tone: 'blue', icon: FileJson, sub: 'Self-contained varying nested records', chip: 'MongoDB · PG JSONB', at: cue(3, 0.2), chipAt: cue(3, 2.0) },
  ] as const;
  return (
    <>
      <Chip x={960} y={285} text="Decision tree · Core models" tone="slate" size={22} at={cue(0, 0.1)} />
      {choices.map((c) => (
        <Card key={c.label} x={c.x} y={530} w={500} h={280} variant="outline" tone={c.tone} icon={c.icon} label={c.label} sub={c.sub} labelSize={28} at={c.at} />
      ))}
      {choices.map((c) => (
        <Chip key={c.chip} x={c.x} y={790} text={c.chip} tone={c.tone} size={23} at={c.chipAt} />
      ))}
    </>
  );
};

// 6. Decision tree — specialized stores: wide-column and graph.
const DecisionTreeSpecialized: FC = () => {
  const { cue } = useScene();
  const branches = [
    { x: 540, label: 'Wide-column', tone: 'amber', icon: Table2, sub: 'Huge append-only time-series & telemetry', chip: 'Cassandra · ScyllaDB', at: cue(1, 0.2), chipAt: cue(1, 2.5) },
    { x: 1380, label: 'Graph', tone: 'violet', icon: GitFork, sub: 'Deep multi-hop relationship queries', chip: 'Neo4j · Neptune', at: cue(2, 0.2), chipAt: cue(2, 2.2) },
  ] as const;
  return (
    <>
      <Chip x={960} y={285} text="Decision tree · Specialized branches" tone="slate" size={22} at={cue(0, 0.1)} />
      {branches.map((b) => (
        <Card key={b.label} x={b.x} y={540} w={680} h={280} variant="outline" tone={b.tone} icon={b.icon} label={b.label} sub={b.sub} labelSize={28} at={b.at} />
      ))}
      {branches.map((b) => (
        <Chip key={b.chip} x={b.x} y={795} text={b.chip} tone={b.tone} size={24} at={b.chipAt} />
      ))}
    </>
  );
};

// 7. The JSONB myth: PostgreSQL handles variable book specs in one database.
const JsonbMyth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={275} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={360}
        w={940}
        h={105}
        variant="outline"
        tone="slate"
        label="“Flexible attributes require adding MongoDB right away”"
        labelSize={23}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 1.5)}
        badge={{ kind: 'x', at: cue(1, 1.8) }}
      />
      <Link from={[820, 625]} to={[560, 745]} at={cue(3, 0.0)} tone="green" arrow />
      <Link from={[1100, 625]} to={[1360, 745]} at={cue(2, 1.5)} tone="blue" arrow />
      <Card
        x={960}
        y={555}
        w={580}
        h={140}
        tone="teal"
        icon={Database}
        label="PostgreSQL · 1 database"
        sub="SQL + JSONB in one engine"
        labelSize={25}
        at={cue(2, 0.3)}
        badge={{ kind: 'check', at: cue(3, 1.5) }}
      />
      <Card
        x={540}
        y={820}
        w={560}
        h={150}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Regular SQL columns"
        sub="ACID checkout transactions"
        labelSize={24}
        at={cue(3, 0.0)}
      />
      <Card
        x={1380}
        y={820}
        w={560}
        h={150}
        variant="outline"
        tone="blue"
        icon={Braces}
        label="Indexed JSONB column"
        sub="Audiobook runtime · Page count"
        labelSize={24}
        at={cue(2, 1.5)}
      />
    </>
  );
};

// 8. BookShelf plan — PostgreSQL owns core tables.
const BookShelfPostgres: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={290} text="BookShelf · 10 million DAU" tone="teal" at={cue(0, 0.4)} />
      <Link from={[810, 570]} to={[1130, 570]} at={cue(2, 0.5)} tone="teal" arrow label="Needs ACID" packetAt={cue(2, 0.7)} packetDur={16} />
      <Card
        x={500}
        y={570}
        w={620}
        h={230}
        variant="outline"
        tone="cyan"
        icon={Table2}
        label="Users · Books · Orders"
        sub="Linked tables · Filter by author, user, status"
        labelSize={25}
        at={cue(1, 0.2)}
      />
      <Card
        x={1440}
        y={570}
        w={620}
        h={230}
        tone="teal"
        icon={Database}
        label="PostgreSQL"
        sub="price_cents > 0 · stock_count >= 0 · JSONB"
        labelSize={28}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 2.0) }}
      />
      <Chip x={960} y={830} text="Catalog, inventory & orders in one ACID engine" tone="green" at={cue(3, 1.0)} />
    </>
  );
};

// 9. BookShelf plan — Redis stores expiring carts and sessions.
const BookShelfRedis: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[790, 540]} to={[1130, 540]} at={cue(2, 0.2)} tone="green" arrow label="In-memory KV" packetAt={cue(2, 0.4)} packetDur={16} />
      <Card
        x={500}
        y={540}
        w={580}
        h={220}
        variant="outline"
        tone="cyan"
        icon={ShoppingCart}
        label="Carts & sessions"
        sub="session_id / user_id · No ACID"
        labelSize={26}
        at={cue(0, 0.2)}
      />
      <Card
        x={1420}
        y={540}
        w={580}
        h={220}
        tone="green"
        icon={Zap}
        label="Redis"
        sub="cart:usr_482 · book 42, qty 1"
        labelSize={28}
        at={cue(2, 0.4)}
        badge={{ kind: 'check', at: cue(2, 2.0) }}
      />
      <Chip x={960} y={810} text="7-day TTL · 604,800 seconds" tone="amber" at={cue(2, 2.2)} />
    </>
  );
};

// 10. BookShelf plan — three focused stores total.
const BookShelfThreeStores: FC = () => {
  const { cue } = useScene();
  const stores = [
    { x: 370, label: '1. PostgreSQL', tone: 'teal', icon: Database, sub: 'Orders & catalog · JSONB specs', at: cue(2, 0.4), checkAt: cue(2, 2.0) },
    { x: 960, label: '2. Redis', tone: 'green', icon: Zap, sub: 'Expiring carts & sessions · 7-day TTL', at: cue(2, 1.0), checkAt: cue(2, 2.4) },
    { x: 1550, label: '3. Object storage + CDN', tone: 'blue', icon: HardDrive, sub: '300 GB cover images · S3 / GCS', at: cue(0, 0.3), checkAt: cue(1, 0.5) },
  ] as const;
  return (
    <>
      {stores.map((s) => (
        <Card
          key={s.label}
          x={s.x}
          y={530}
          w={510}
          h={280}
          variant="outline"
          tone={s.tone}
          icon={s.icon}
          label={s.label}
          sub={s.sub}
          labelSize={25}
          at={s.at}
          badge={{ kind: 'check', at: s.checkAt }}
        />
      ))}
      <Chip x={960} y={820} text="Just 3 focused stores · No MongoDB needed" tone="teal" at={cue(2, 0.2)} />
    </>
  );
};

// 11. Common mistakes: engine sprawl and binary blobs in SQL.
const MistakesSprawlAndBlobs: FC = () => {
  const { cue } = useScene();
  const rows = [
    {
      y: 460,
      bad: '5 databases for a small team',
      fix: 'Multiplies backups, monitoring & on-call',
      sub: 'Upgrades & extra operational expertise',
      tone: 'amber',
      at: cue(1, 0.1),
      xAt: cue(1, 1.2),
      fixAt: cue(1, 1.8),
    },
    {
      y: 720,
      bad: 'Images or PDFs in SQL rows',
      fix: 'Bloats memory & slows backups',
      sub: 'Use object storage · Keep only URL in SQL',
      tone: 'green',
      at: cue(3, 0.1),
      xAt: cue(3, 1.4),
      fixAt: cue(3, 2.2),
    },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[810, r.y]} to={[1020, r.y]} at={r.fixAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.bad} x={500} y={r.y} w={620} h={165} variant="outline" tone="red" label={r.bad} labelSize={23} at={r.at} badge={{ kind: 'x', at: r.xAt }} />
      ))}
      {rows.map((r) => (
        <Card key={r.fix} x={1390} y={r.y} w={740} h={165} variant="outline" tone={r.tone} label={r.fix} sub={r.sub} labelSize={23} at={r.fixAt} />
      ))}
    </>
  );
};

// 12. Common mistake: choosing NoSQL to skip schema design.
const MistakeSchemaDesign: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[800, 510]} to={[1060, 510]} at={cue(1, 0.1)} tone="amber" arrow />
      <Card
        x={500}
        y={510}
        w={600}
        h={200}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="Picking NoSQL to skip schema"
        labelSize={25}
        at={cue(0, 0.2)}
        badge={{ kind: 'x', at: cue(0, 1.5) }}
      />
      <Card
        x={1380}
        y={510}
        w={640}
        h={200}
        variant="outline"
        tone="amber"
        icon={Bug}
        label="Unplanned data models"
        sub="Messy bugs in code regardless of engine"
        labelSize={25}
        at={cue(1, 0.4)}
      />
      <Chip x={960} y={800} text="Keep engine count small · Protect maintainability" tone="green" at={cue(2, 0.2)} />
    </>
  );
};

// 13. Close: Chapter 5 complete, next Chapter 6 caching.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['Pick by shape, queries, ACID & writes', 'Default to PostgreSQL (+ JSONB)', 'Keep total database engines small'];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.3 + i * 0.55), 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 420,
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
      <Card x={960} y={790} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 6.1 Caching fundamentals and tiers" labelSize={26} at={cue(1, 0.4)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(1, 1.0)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: BookShelf's three focused stores. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1500, 340]} to={[1500, 470]} at={-1} tone="slate" arrow />
    <Link from={[1500, 610]} to={[1500, 740]} at={-1} tone="slate" arrow />
    <Card x={1500} y={270} w={450} h={140} tone="teal" icon={Database} label="PostgreSQL" sub="Orders & catalog · ACID + JSONB" labelSize={25} at={-1} />
    <Card x={1500} y={540} w={450} h={140} tone="green" icon={Zap} label="Redis" sub="Carts & sessions · 7-day TTL" labelSize={25} at={-1} />
    <Card x={1500} y={810} w={450} h={140} tone="blue" icon={HardDrive} label="Object storage" sub="300 GB cover images + CDN" labelSize={25} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 5.4', title: '==Choosing== a database', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 10.8 },
  { Scene: DefaultToSql, still: 11.8 },
  { Scene: ShapeAndQueries, still: 15.2 },
  { Scene: SafetyAndVolume, still: 15.5 },
  { Scene: DecisionTreeCore, still: 16.5 },
  { Scene: DecisionTreeSpecialized, still: 14.0 },
  { Scene: JsonbMyth, still: 16.5 },
  { Scene: BookShelfPostgres, still: 14.8 },
  { Scene: BookShelfRedis, still: 12.8 },
  { Scene: BookShelfThreeStores, still: 13.6 },
  { Scene: MistakesSprawlAndBlobs, still: 16.5 },
  { Scene: MistakeSchemaDesign, still: 11.5 },
  { Scene: Close, still: 12.5 },
];
