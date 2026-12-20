// Scenes for lesson 5.1, "Relational databases and ACID". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  BookOpen,
  Check,
  Database,
  FileCode2,
  FileText,
  GitMerge,
  HardDrive,
  KeyRound,
  Layers,
  Lock,
  RefreshCw,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  SlidersHorizontal,
  Table2,
  User,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: one last book requires two database writes together.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[960, 435]} to={[560, 585]} at={cue(1, 0.8)} tone="teal" width={4} arrow />
      <Link from={[960, 435]} to={[1360, 585]} at={cue(2, 0.0)} tone="blue" width={4} arrow />
      <Card x={960} y={360} w={440} h={145} icon={ShoppingCart} label="Customer" sub="Buys last signed copy" labelSize={26} at={cue(0, 0.0)} />
      <Card
        x={560}
        y={670}
        w={500}
        h={165}
        variant="outline"
        tone="teal"
        icon={BookOpen}
        label="UPDATE books"
        sub="Decrement stock_count"
        labelSize={25}
        at={cue(1, 1.1)}
      />
      <Card
        x={1360}
        y={670}
        w={500}
        h={165}
        variant="outline"
        tone="blue"
        icon={FileText}
        label="INSERT orders"
        sub="Add paid order row"
        labelSize={25}
        at={cue(2, 0.2)}
      />
      <Chip x={960} y={880} text="Must happen together" tone="teal" at={cue(1, 0.3)} />
    </>
  );
};

// 2. Crash between steps leaves half-finished orders.
const CrashProblem: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[670, 430]} to={[1250, 430]} at={cue(0, 0.6)} tone="red" dashed arrow label="Power lost" />
      <Card
        x={460}
        y={430}
        w={420}
        h={160}
        tone="teal"
        icon={BookOpen}
        label="UPDATE books"
        sub="Stock decremented"
        labelSize={24}
        at={cue(0, 0.0)}
        badge={{ kind: 'check', at: cue(0, 0.3) }}
      />
      <Card
        x={1460}
        y={430}
        w={420}
        h={160}
        tone="blue"
        icon={FileText}
        label="INSERT orders"
        sub="Never runs"
        labelSize={24}
        at={cue(0, 0.2)}
        downAt={cue(0, 1.5)}
        badge={{ kind: 'x', at: cue(0, 1.8) }}
      />
      <Chip x={560} y={690} text="Money taken · No book" tone="amber" at={cue(1, 0.4)} />
      <Chip x={1360} y={690} text="Book lost · No order" tone="amber" at={cue(2, 0.3)} />
      <Chip x={960} y={860} text="Solved by ACID transactions" tone="teal" icon={ShieldCheck} at={cue(3, 0.8)} />
    </>
  );
};

// 3. Strict schemas link tables by foreign keys.
const TablesAndKeys: FC = () => {
  const { cue } = useScene();
  const tables = [
    { x: 290, label: 'users', sub: 'id · name', icon: User, tone: 'cyan', at: cue(2, 0.2) },
    { x: 735, label: 'orders', sub: 'id · user_id', icon: FileText, tone: 'teal', at: cue(2, 1.2) },
    { x: 1180, label: 'order_items', sub: 'order_id · book_id', icon: Layers, tone: 'blue', at: cue(3, 0.1) },
    { x: 1625, label: 'books', sub: 'id · stock_count', icon: BookOpen, tone: 'violet', at: cue(2, 0.7) },
  ] as const;
  return (
    <>
      <Chip x={960} y={310} text="Strict schema · Foreign keys" tone="teal" icon={KeyRound} at={cue(3, 1.2)} />
      <Link from={[460, 520]} to={[565, 520]} at={cue(3, 1.0)} tone="slate" arrow />
      <Link from={[905, 520]} to={[1010, 520]} at={cue(3, 1.4)} tone="slate" arrow />
      <Link from={[1350, 520]} to={[1455, 520]} at={cue(3, 1.8)} tone="slate" arrow />
      {tables.map((t) => (
        <Card
          key={t.label}
          x={t.x}
          y={520}
          w={340}
          h={180}
          variant="outline"
          tone={t.tone}
          icon={t.icon}
          label={t.label}
          sub={t.sub}
          labelSize={24}
          at={t.at}
        />
      ))}
      <Chip x={960} y={820} text="PostgreSQL · MySQL · SQL" tone="blue" icon={Database} at={cue(0, 0.6)} />
    </>
  );
};

// 4. Foreign keys block orphan orders; SQL JOIN combines tables.
const ForeignKeysJoins: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[520, 400]} to={[740, 400]} at={cue(0, 0.6)} tone="teal" arrow label="FK check" />
      <Card x={360} y={400} w={320} h={145} variant="outline" tone="teal" icon={FileText} label="orders" sub="user_id" labelSize={24} at={cue(0, 0.1)} />
      <Card
        x={900}
        y={400}
        w={320}
        h={145}
        variant="outline"
        tone="cyan"
        icon={User}
        label="users"
        sub="users.id"
        labelSize={24}
        at={cue(0, 0.9)}
        badge={{ kind: 'check', at: cue(0, 1.6) }}
      />
      <Card
        x={1480}
        y={400}
        w={480}
        h={145}
        variant="outline"
        tone="slate"
        icon={ShieldAlert}
        label="Orphan order"
        sub="No matching user ID"
        labelSize={24}
        at={cue(1, 0.2)}
        strikeAt={cue(1, 1.1)}
        badge={{ kind: 'x', at: cue(1, 1.4) }}
      />
      <Link from={[720, 750]} to={[870, 750]} at={cue(2, 0.8)} tone="blue" arrow />
      <Link from={[1170, 750]} to={[1330, 750]} at={cue(2, 1.8)} tone="green" arrow />
      <Card
        x={480}
        y={750}
        w={480}
        h={150}
        variant="outline"
        tone="blue"
        icon={Table2}
        label="users + orders + books"
        sub="Linked tables"
        labelSize={22}
        at={cue(2, 0.3)}
      />
      <Card x={1020} y={750} w={300} h={150} tone="teal" icon={GitMerge} label="SQL JOIN" sub="On the fly" labelSize={24} at={cue(2, 1.0)} />
      <Card
        x={1520}
        y={750}
        w={380}
        h={150}
        variant="outline"
        tone="green"
        icon={BookOpen}
        label="Order history"
        sub="Combined rows"
        labelSize={24}
        at={cue(2, 2.0)}
        badge={{ kind: 'check', at: cue(2, 2.8) }}
      />
    </>
  );
};

// 5. Atomicity and Consistency.
const AtomicityConsistency: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={285} text="ACID · Four transaction guarantees" tone="teal" at={cue(0, 0.2)} />
      <Card
        x={560}
        y={590}
        w={680}
        h={280}
        variant="outline"
        tone="teal"
        icon={RotateCcw}
        label="A · Atomicity"
        sub="All statements succeed together, or all roll back"
        labelSize={30}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.4) }}
      />
      <Chip x={560} y={845} text="No stock cut without order" tone="teal" at={cue(2, 0.2)} />
      <Card
        x={1360}
        y={590}
        w={680}
        h={280}
        variant="outline"
        tone="blue"
        icon={ShieldCheck}
        label="C · Consistency"
        sub="Valid schema constraints hold before and after"
        labelSize={30}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(4, 0.6) }}
      />
      <Chip x={1360} y={845} text="CHECK (stock_count >= 0)" tone="blue" at={cue(4, 0.2)} />
    </>
  );
};

// 6. Isolation and Durability.
const IsolationDurability: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={560}
        y={530}
        w={680}
        h={280}
        variant="outline"
        tone="cyan"
        icon={Lock}
        label="I · Isolation"
        sub="Concurrent transactions do not step on each other"
        labelSize={30}
        at={cue(0, 0.1)}
        badge={{ kind: 'check', at: cue(1, 1.2) }}
      />
      <Chip x={560} y={790} text="Stops two shoppers buying last copy" tone="cyan" at={cue(1, 0.3)} />
      <Card
        x={1360}
        y={530}
        w={680}
        h={280}
        variant="outline"
        tone="green"
        icon={HardDrive}
        label="D · Durability"
        sub="Committed changes survive a crash or power cut"
        labelSize={30}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(3, 1.0) }}
      />
      <Chip x={1360} y={790} text="Confirmed order survives reboot" tone="green" at={cue(3, 0.3)} />
    </>
  );
};

// 7. The C in ACID myth.
const AcidCMyth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={275} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={365}
        w={960}
        h={110}
        variant="outline"
        tone="slate"
        label="“C syncs every copy of a distributed database”"
        labelSize={25}
        at={cue(0, 0.3)}
        strikeAt={cue(2, 0.0)}
      />
      <Card
        x={560}
        y={650}
        w={660}
        h={220}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="ACID Consistency"
        sub="Foreign keys · Non-negative balances · Schema rules"
        labelSize={27}
        at={cue(3, 0.2)}
        badge={{ kind: 'check', at: cue(4, 1.2) }}
      />
      <Card
        x={1360}
        y={650}
        w={660}
        h={220}
        variant="outline"
        tone="amber"
        icon={Database}
        label="CAP Consistency"
        sub="Distributed network replicas · Chapter 10"
        labelSize={27}
        at={cue(5, 0.1)}
      />
      <Label x={960} y={880} size={23} tone="slate" at={cue(2, 0.4)}>
        Martin Kleppmann · Designing Data-Intensive Applications
      </Label>
    </>
  );
};

// 8. A PostgreSQL transaction reserving book #42.
const SqlTransaction: FC = () => {
  const { cue } = useScene();
  const steps = [
    { x: 290, label: 'BEGIN', sub: 'Start atomic unit', tone: 'cyan', icon: FileCode2, at: cue(2, 0.0), badge: false },
    { x: 735, label: 'UPDATE books', sub: 'id = 42 · stock >= 1', tone: 'teal', icon: BookOpen, at: cue(3, 0.0), badge: false },
    { x: 1180, label: 'INSERT orders', sub: 'ord_9912 · usr_482 · 2400', tone: 'blue', icon: FileText, at: cue(4, 0.0), badge: false },
    { x: 1625, label: 'COMMIT', sub: 'Both permanent together', tone: 'green', icon: ShieldCheck, at: cue(4, 1.8), badge: true },
  ] as const;
  return (
    <>
      <Link from={[460, 510]} to={[565, 510]} at={cue(3, 0.0) - 4} tone="cyan" arrow />
      <Link from={[905, 510]} to={[1010, 510]} at={cue(4, 0.0) - 4} tone="teal" arrow />
      <Link from={[1350, 510]} to={[1455, 510]} at={cue(4, 1.6)} tone="green" arrow />
      {steps.map((s) => (
        <Card
          key={s.label}
          x={s.x}
          y={510}
          w={340}
          h={210}
          variant="outline"
          tone={s.tone}
          icon={s.icon}
          label={s.label}
          sub={s.sub}
          labelSize={24}
          at={s.at}
          badge={s.badge ? { kind: 'check', at: cue(4, 3.0) } : undefined}
        />
      ))}
      <Chip x={960} y={810} text="Single PostgreSQL transaction · Book #42" tone="teal" at={cue(0, 0.2)} />
    </>
  );
};

// 9. Write-Ahead Log and crash recovery.
const WriteAheadLog: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[530, 395]} to={[720, 395]} at={cue(0, 1.0)} tone="cyan" arrow packetAt={cue(0, 1.2)} packetDur={14} />
      <Link from={[1200, 395]} to={[1380, 395]} at={cue(2, 0.4)} tone="teal" arrow packetAt={cue(2, 0.6)} packetDur={14} />
      <Card x={360} y={395} w={340} h={150} tone="cyan" icon={FileCode2} label="Transaction" sub="COMMIT changes" labelSize={24} at={cue(0, 0.1)} />
      <Card
        x={960}
        y={395}
        w={480}
        h={150}
        tone="teal"
        icon={HardDrive}
        label="Write-Ahead Log (WAL)"
        sub="Append-only sequential disk log"
        labelSize={24}
        at={cue(1, 0.1)}
      />
      <Card
        x={1560}
        y={395}
        w={360}
        h={150}
        tone="blue"
        icon={Database}
        label="Main table files"
        sub="Updated after WAL"
        labelSize={24}
        at={cue(2, 0.6)}
      />
      <Link from={[650, 745]} to={[820, 745]} at={cue(4, 0.1)} tone="amber" arrow />
      <Link from={[1200, 745]} to={[1350, 745]} at={cue(5, 0.2)} tone="green" arrow />
      <Card
        x={420}
        y={745}
        w={460}
        h={150}
        variant="outline"
        tone="amber"
        icon={Zap}
        label="Power cut before COMMIT"
        sub="Unfinished write"
        labelSize={23}
        at={cue(3, 0.1)}
        alertAt={cue(3, 0.8)}
        badge={{ kind: 'x', at: cue(3, 1.2) }}
      />
      <Card
        x={1010}
        y={745}
        w={380}
        h={150}
        variant="outline"
        tone="amber"
        icon={RefreshCw}
        label="Restart reads WAL"
        sub="PostgreSQL recovery"
        labelSize={23}
        at={cue(4, 0.3)}
      />
      <Card
        x={1540}
        y={745}
        w={380}
        h={150}
        variant="outline"
        tone="green"
        icon={RotateCcw}
        label="Clean rollback"
        sub="No half-finished stock cut"
        labelSize={23}
        at={cue(5, 0.4)}
        badge={{ kind: 'check', at: cue(5, 1.3) }}
      />
    </>
  );
};

// 10. Four SQL isolation levels.
const IsolationLevels: FC = () => {
  const { cue } = useScene();
  const levels = [
    { x: 285, label: 'Read Uncommitted', sub: 'Fastest', tone: 'slate', at: cue(0, 3.6), badge: false },
    { x: 735, label: 'Read Committed', sub: 'PostgreSQL default', tone: 'teal', at: cue(1, 0.0), badge: true },
    { x: 1185, label: 'Repeatable Read', sub: 'Stronger snapshot', tone: 'blue', at: cue(1, 2.4), badge: false },
    { x: 1635, label: 'Serializable', sub: 'Strictest', tone: 'amber', at: cue(1, 3.8), badge: false },
  ] as const;
  return (
    <>
      {levels.map((l) => (
        <Card
          key={l.label}
          x={l.x}
          y={510}
          w={360}
          h={210}
          variant="outline"
          tone={l.tone}
          icon={SlidersHorizontal}
          label={l.label}
          sub={l.sub}
          labelSize={23}
          at={l.at}
          badge={l.badge ? { kind: 'check', at: cue(1, 1.3) } : undefined}
        />
      ))}
      <Link from={[220, 770]} to={[1700, 770]} at={cue(0, 1.6)} tone="slate" arrow label="Fastest  →  Strictest" labelSide="below" />
    </>
  );
};

// 11. The isolation trade-off.
const IsolationTradeoff: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[840, 500]} to={[1080, 500]} at={cue(1, 0.1)} tone="amber" arrow label="Trade-off" />
      <Card
        x={530}
        y={500}
        w={620}
        h={230}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Stronger isolation"
        sub="Stops double-booking the last item"
        labelSize={28}
        at={cue(0, 0.1)}
        badge={{ kind: 'check', at: cue(0, 2.5) }}
      />
      <Card
        x={1390}
        y={500}
        w={620}
        h={230}
        variant="outline"
        tone="amber"
        icon={Lock}
        label="Higher contention"
        sub="More waiting on locks · Retries on collision"
        labelSize={28}
        at={cue(1, 0.4)}
        badge={{ kind: 'warn', at: cue(2, 1.2) }}
      />
      <Chip x={960} y={810} text="Correctness vs lock contention" tone="amber" at={cue(2, 0.2)} />
    </>
  );
};

// 12. Common relational database mistakes.
const Mistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 390, bad: 'Skipping transactions', fix: 'Half-applied data on crash', tone: 'amber', at: cue(1, 0.1), xAt: cue(1, 1.6), fixAt: cue(1, 2.8) },
    { y: 590, bad: 'Serializable everywhere', fix: 'Lock contention & transaction aborts', tone: 'amber', at: cue(2, 0.1), xAt: cue(2, 1.5), fixAt: cue(2, 2.8) },
    { y: 790, bad: 'Confusing ACID with CAP', fix: 'Integrity rules, not synced replicas', tone: 'green', at: cue(3, 0.1), xAt: cue(3, 1.5), fixAt: cue(3, 2.6) },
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

// 13. Close: recap and next lesson 5.2.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['Schema-enforced tables & foreign keys', 'ACID transactions & Write-Ahead Log', 'Isolation trade-offs: locks & retries'];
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
              top: 325 + i * 92,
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
      <Card x={960} y={790} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 5.2 NoSQL data models" labelSize={26} at={cue(1, 0.8)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.4)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: the lesson's atomic checkout transaction flow. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1520, 340]} to={[1520, 470]} at={-1} tone="slate" arrow />
    <Link from={[1520, 610]} to={[1520, 740]} at={-1} tone="slate" arrow />
    <Card x={1520} y={270} w={440} h={140} tone="teal" icon={Database} label="BEGIN · UPDATE" sub="books · stock_count - 1" labelSize={25} at={-1} />
    <Card x={1520} y={540} w={440} h={140} tone="blue" icon={ShoppingCart} label="INSERT order" sub="orders · paid row" labelSize={25} at={-1} />
    <Card
      x={1520}
      y={810}
      w={440}
      h={140}
      tone="green"
      icon={ShieldCheck}
      label="COMMIT · WAL"
      sub="All-or-nothing durability"
      labelSize={25}
      at={-1}
      badge={{ kind: 'check', at: -1 }}
    />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 5.1', title: 'Relational databases and ==ACID==', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 10.8 },
  { Scene: CrashProblem, still: 11.8 },
  { Scene: TablesAndKeys, still: 14.2 },
  { Scene: ForeignKeysJoins, still: 11.2 },
  { Scene: AtomicityConsistency, still: 15.6 },
  { Scene: IsolationDurability, still: 14.8 },
  { Scene: AcidCMyth, still: 17.8 },
  { Scene: SqlTransaction, still: 17.2 },
  { Scene: WriteAheadLog, still: 15.8 },
  { Scene: IsolationLevels, still: 11.0 },
  { Scene: IsolationTradeoff, still: 10.8 },
  { Scene: Mistakes, still: 17.0 },
  { Scene: Close, still: 11.8 },
];
