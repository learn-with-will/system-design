// Scenes for lesson 1.1, "What system design is". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  ArrowRight,
  Ban,
  BookOpen,
  Bug,
  Cable,
  Check,
  Copy,
  Database,
  FlaskConical,
  GitBranch,
  Globe,
  HardDrive,
  HeartPulse,
  Hourglass,
  Layers,
  Mail,
  MemoryStick,
  Network,
  Server,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Store,
  TrendingUp,
  Undo2,
  User,
  Wrench,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Bar, Card, Chip, Counter, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* ---------------------------------------------------------------- shared */

/** The three qualities as a strip along the bottom, with the current one lit (scenes 10–14). */
const QualityStrip: FC<{ active: number }> = ({ active }) => {
  const { frame } = useScene();
  const theme = useTheme();
  const items = [
    { label: 'Reliability', icon: ShieldCheck, tone: theme.tones.green },
    { label: 'Scalability', icon: TrendingUp, tone: theme.tones.blue },
    { label: 'Maintainability', icon: Wrench, tone: theme.tones.violet },
  ];
  return (
    <div style={{ position: 'absolute', left: 0, right: 0, top: 1008, display: 'flex', justifyContent: 'center', gap: 28 }}>
      {items.map((it, i) => {
        const on = i === active;
        const lit = on ? ease(frame, 4, 12) : 0;
        return (
          <div
            key={it.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '8px 20px',
              borderRadius: 999,
              border: `2px solid ${on ? it.tone : alpha('#94a3b8', 35)}`,
              background: on ? alpha(it.tone, 14 * lit) : 'transparent',
              color: on ? it.tone : '#64748b',
              fontWeight: 700,
              fontSize: 20,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            <it.icon size={22} strokeWidth={2.4} />
            {it.label}
          </div>
        );
      })}
    </div>
  );
};

/** Reader, web server and database in a row: the lesson's three day-one pieces (scenes 6–7). */
const ROW = { reader: 460, web: 960, db: 1460, y: 360 };

/* --------------------------------------------------------------- scenes */

// 1. Hook: BookShelf, one server, one database.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[960, 500]} to={[760, 680]} at={cue(1, 0.9)} dashed tone="slate" width={3} />
      <Link from={[960, 500]} to={[1160, 680]} at={cue(1, 0.9)} dashed tone="slate" width={3} />
      <Link from={[910, 760]} to={[1010, 760]} at={cue(1, 2.6)} tone="teal" />
      <Card x={960} y={420} w={460} h={160} variant="outline" icon={Store} label="BookShelf" sub="Online bookstore" at={cue(0, 0.2)} />
      <Card x={760} y={760} w={300} h={150} icon={Server} label="Web server" sub="One" at={cue(1, 1.6)} />
      <Card x={1160} y={760} w={300} h={150} tone="blue" icon={Database} label="Database" sub="One" at={cue(1, 2.8)} />
    </>
  );
};

// 2. Calm day: 20 readers, every page fast.
const CalmDay: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[830, 560]} to={[1160, 560]} at={cue(0, 0.6)} tone="teal" arrow packetEvery={14} packetDur={12} />
      <Counter x={540} y={560} from={0} to={20} at={cue(0, 0)} dur={20} label="Readers at once" tone="teal" w={560} />
      <Card x={1360} y={560} w={340} h={170} icon={Server} label="Web server" at={cue(0, 0.3)} badge={{ kind: 'check', at: cue(0, 3.3) }} />
      <Chip x={1360} y={780} text="Loads in a blink" tone="green" icon={Zap} at={cue(0, 3.4)} />
    </>
  );
};

// 3. The spike: a famous author's link brings 5,000 readers in a minute.
const Spike: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[740, 420]} to={[1150, 420]} at={cue(0, 1.6)} tone="violet" arrow label="Book launch link" />
      <Card x={540} y={420} w={380} h={150} tone="violet" icon={BookOpen} label="Famous author" at={cue(0, 0.6)} />
      <Card x={1360} y={420} w={380} h={150} variant="outline" icon={Store} label="BookShelf" at={cue(0, 1.0)} />
      <Counter x={960} y={770} from={20} to={5000} at={cue(1, 0.3)} dur={60} appearAt={cue(1, 0)} suffix="+" label="Readers in one minute" w={820} size={136} />
    </>
  );
};

// 4. Everything breaks.
const Breaks: FC = () => {
  const { cue } = useScene();
  const fails = [
    { x: 460, label: 'Pages hang', icon: Hourglass, at: cue(0, 0.1) },
    { x: 960, label: 'Checkout times out', icon: ShoppingCart, at: cue(0, 1.4) },
    { x: 1460, label: 'Database out of memory', icon: MemoryStick, at: cue(0, 2.7) },
  ];
  return (
    <>
      {fails.map((f) => (
        <Link key={f.label} from={[960, 440]} to={[f.x, 620]} at={f.at} tone="red" dashed width={3} />
      ))}
      <Card x={960} y={360} w={340} h={160} icon={Server} label="Web server" sub="Overloaded" at={-1} alertAt={cue(0, 0)} />
      {fails.map((f) => (
        <Card key={f.label} x={f.x} y={700} w={420} h={150} variant="outline" tone="red" icon={f.icon} label={f.label} at={f.at} />
      ))}
      <Card
        x={960}
        y={905}
        w={520}
        h={86}
        variant="outline"
        tone="slate"
        label="Clean up one function"
        labelSize={20}
        at={cue(1, 0.4)}
        strikeAt={cue(1, 2.6)}
      />
    </>
  );
};

// 5. The name for it: system design.
const NameIt: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[700, 500]} to={[780, 500]} at={cue(2, 0.6)} tone="slate" />
      <Link from={[1140, 500]} to={[1220, 500]} at={cue(2, 0.6)} tone="slate" />
      <Card x={520} y={500} w={360} h={170} icon={Server} label="Servers" at={cue(1, 2.3)} />
      <Card x={960} y={500} w={360} h={170} tone="blue" icon={Database} label="Data stores" at={cue(1, 3.2)} />
      <Card x={1400} y={500} w={360} h={170} tone="cyan" icon={Network} label="Network paths" at={cue(2, 0.1)} />
      <Chip x={600} y={790} text="Fast" tone="green" at={cue(2, 2.0)} />
      <Chip x={960} y={790} text="Safe" tone="blue" at={cue(2, 2.5)} />
      <Chip x={1340} y={790} text="Easy to change" tone="violet" at={cue(2, 3.1)} />
    </>
  );
};

// 6. One request crosses three pieces (the lesson's stepped diagram).
const OneRequest: FC = () => {
  const { cue, end } = useScene();
  const msgs = [
    { from: ROW.reader, to: ROW.web, y: 560, label: 'Requests /books/42', at: cue(1, 0.3) },
    { from: ROW.web, to: ROW.db, y: 670, label: 'Reads book #42', at: cue(2, 0.3) },
    { from: ROW.db, to: ROW.web, y: 780, label: 'Returns book row', at: cue(3, 0.2), dashed: true },
    { from: ROW.web, to: ROW.reader, y: 890, label: 'Sends HTML page', at: cue(3, 1.5), dashed: true },
  ];
  return (
    <>
      {[ROW.reader, ROW.web, ROW.db].map((x, i) => (
        <Link key={x} from={[x, 430]} to={[x, 960]} at={cue(0, 0.8 + 0.3 * i)} dur={20} tone="#334155" dashed width={3} outAt={end} />
      ))}
      {msgs.map((m) => (
        <Link
          key={m.label}
          from={[m.from + Math.sign(m.to - m.from) * 10, m.y]}
          to={[m.to - Math.sign(m.to - m.from) * 10, m.y]}
          at={m.at}
          dur={16}
          tone="teal"
          dashed={m.dashed}
          arrow
          label={m.label}
          packetAt={m.at}
          packetDur={16}
          outAt={end}
        />
      ))}
      <Card x={ROW.reader} y={ROW.y} w={300} h={130} tone="cyan" icon={User} label="Reader" sub="Web browser" at={cue(0, 0.5)} />
      <Card x={ROW.web} y={ROW.y} w={300} h={130} icon={Server} label="Web server" at={cue(0, 0.8)} />
      <Card x={ROW.db} y={ROW.y} w={300} h={130} tone="blue" icon={Database} label="Database" at={cue(0, 1.1)} />
    </>
  );
};

// 7. The limits of one box.
const Limits: FC = () => {
  const { cue } = useScene();
  const warn = [
    { x: ROW.web, label: 'Store goes dark', icon: Ban, tone: 'red', at: cue(1, 1.6) },
    { x: ROW.db, label: 'Checkout stops', icon: ShoppingCart, tone: 'amber', at: cue(2, 1.7) },
    { x: ROW.reader, label: 'Every click feels slow', icon: Globe, tone: 'amber', at: cue(3, 1.8) },
  ] as const;
  return (
    <>
      <Link from={[ROW.reader + 150, ROW.y]} to={[ROW.web - 150, ROW.y]} at={6} tone="slate" />
      <Link from={[ROW.web + 150, ROW.y]} to={[ROW.db - 150, ROW.y]} at={6} tone="slate" />
      {warn.map((w) => (
        <Link key={w.label} from={[w.x, 425]} to={[w.x, 610]} at={w.at} tone={w.tone} dashed width={3} />
      ))}
      <Card x={ROW.reader} y={ROW.y} w={300} h={130} tone="cyan" icon={User} label="Reader" sub="Web browser" at={-1} warnAt={cue(3, 1.4)} />
      <Card x={ROW.web} y={ROW.y} w={300} h={130} icon={Server} label="Web server" at={-1} downAt={cue(1, 0.9)} badge={{ kind: 'x', at: cue(1, 0.9) }} />
      <Card x={ROW.db} y={ROW.y} w={300} h={130} tone="blue" icon={Database} label="Database" at={-1} warnAt={cue(2, 1.0)} />
      {warn.map((w) => (
        <Card key={w.label} x={w.x} y={690} w={400} h={150} variant="outline" tone={w.tone} icon={w.icon} label={w.label} at={w.at} />
      ))}
    </>
  );
};

// 8. Split the work as pressure builds.
const Grow: FC = () => {
  const { cue } = useScene();
  const parts = [
    { x: 330, label: 'Web servers', icon: Server, tone: 'teal', at: cue(1, 0.1) },
    { x: 750, label: 'Memory layer', sub: 'Popular books', icon: Zap, tone: 'amber', at: cue(2, 0.3) },
    { x: 1170, label: 'Database copies', icon: Copy, tone: 'blue', at: cue(2, 2.6) },
    { x: 1590, label: 'Background workers', sub: 'Order emails', icon: Mail, tone: 'violet', at: cue(3, 0.4) },
  ] as const;
  return (
    <>
      {parts.map((p) => (
        <Link key={p.label} from={[960, 485]} to={[p.x, 680]} at={p.at - 4} tone="slate" width={3} />
      ))}
      <Card x={960} y={410} w={380} h={150} variant="outline" tone="slate" icon={Server} label="One box" sub="Does every job" at={cue(0, 0.2)} />
      {parts.map((p) => (
        <Card key={p.label} x={p.x} y={770} w={370} h={170} tone={p.tone} icon={p.icon} label={p.label} sub={'sub' in p ? p.sub : undefined} at={p.at} />
      ))}
    </>
  );
};

// 9. Three qualities (Kleppmann).
const ThreeQualities: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={960}
        y={360}
        w={980}
        h={120}
        variant="outline"
        tone="slate"
        icon={BookOpen}
        label="Designing Data-Intensive Applications"
        sub="Martin Kleppmann"
        labelSize={24}
        at={cue(0, 0.2)}
      />
      <Card x={520} y={720} w={380} h={260} tone="green" icon={ShieldCheck} label="Reliability" labelSize={26} at={cue(2, 0.1)} />
      <Card x={960} y={720} w={380} h={260} tone="blue" icon={TrendingUp} label="Scalability" labelSize={26} at={cue(2, 1.0)} />
      <Card x={1400} y={720} w={380} h={260} tone="violet" icon={Wrench} label="Maintainability" labelSize={26} at={cue(2, 2.0)} />
    </>
  );
};

// 10. Reliability: things always go wrong.
const Reliability: FC = () => {
  const { cue } = useScene();
  const things = [
    { x: 330, label: 'Drive dies', icon: HardDrive, at: cue(1, 1.6) },
    { x: 750, label: 'Cable cut', icon: Cable, at: cue(1, 2.6) },
    { x: 1170, label: 'Bug slips past tests', icon: Bug, at: cue(2, 0.1) },
    { x: 1590, label: 'Bad settings', icon: Settings, at: cue(2, 1.9) },
  ];
  return (
    <>
      {things.map((t) => (
        <Link key={t.label} from={[t.x, 690]} to={[960, 545]} at={t.at} tone="amber" dashed width={3} />
      ))}
      <Card x={960} y={460} w={440} h={170} icon={Store} label="BookShelf" sub="Keeps working" at={cue(0, 0.2)} badge={{ kind: 'check', at: cue(0, 2.2) }} />
      {things.map((t) => (
        <Card key={t.label} x={t.x} y={770} w={370} h={140} variant="outline" tone="amber" icon={t.icon} label={t.label} at={t.at} />
      ))}
      <QualityStrip active={0} />
    </>
  );
};

// 11. A fault is not a failure.
const FaultFailure: FC = () => {
  const { cue } = useScene();
  const servers = [470, 620, 770];
  return (
    <>
      <Link from={[960, 290]} to={[960, 950]} at={0} dur={16} tone="#334155" width={3} />
      <Chip x={480} y={290} text="Fault" tone="amber" at={cue(0, 0.1)} />
      <Chip x={1440} y={290} text="Failure" tone="red" at={cue(1, 0.1)} />
      {/* left: one server down, the reader still served */}
      {servers.map((y, i) => (
        <Link key={y} from={[300, 620]} to={[520, y]} at={cue(0, 0.4)} tone={i === 0 ? 'red' : 'slate'} width={3} outAt={i === 0 ? cue(2, 2.6) : undefined} />
      ))}
      <Card x={190} y={620} w={220} h={130} tone="cyan" icon={User} label="Reader" labelSize={20} at={cue(0, 0.2)} badge={{ kind: 'check', at: cue(0, 2.4) }} />
      {servers.map((y, i) => (
        <Card
          key={y}
          x={680}
          y={y}
          w={320}
          h={110}
          icon={Server}
          label="Web server"
          labelSize={20}
          at={cue(0, 0.3 + 0.15 * i)}
          alertAt={i === 0 ? cue(0, 0.9) : undefined}
          downAt={i === 0 ? cue(2, 2.6) : undefined}
          badge={i === 0 ? { kind: 'x', at: cue(0, 1.0) } : undefined}
        />
      ))}
      <Chip x={330} y={900} text="Backups" tone="green" size={22} at={cue(2, 1.4)} />
      <Chip x={650} y={900} text="Health checks" tone="green" icon={HeartPulse} size={22} at={cue(2, 2.3)} />
      {/* right: users lose the service */}
      <Link from={[1300, 620]} to={[1520, 620]} at={cue(1, 0.8)} tone="red" arrow />
      <Card x={1180} y={620} w={220} h={130} tone="cyan" icon={User} label="Customer" labelSize={20} at={cue(1, 0.3)} />
      <Card x={1660} y={620} w={260} h={150} variant="outline" tone="red" icon={ShoppingCart} label="Checkout" at={cue(1, 0.9)} alertAt={cue(1, 1.6)} badge={{ kind: 'x', at: cue(1, 1.7) }} />
      <Chip x={1440} y={830} text="Users lose the service" tone="red" size={22} at={cue(1, 3.0)} />
      <QualityStrip active={0} />
    </>
  );
};

// 12. People cause more outages than hardware.
const People: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={1040} y={330} caps size={20} tone="slate" at={cue(0, 0.2)}>
        Outages caused
      </Label>
      <Card x={380} y={420} w={260} h={96} tone="amber" icon={User} label="People" labelSize={20} at={cue(0, 0.2)} />
      <Bar x={560} y={420} w={1000} tone="amber" at={cue(0, 0.6)} dur={36} />
      <Card x={380} y={545} w={260} h={96} tone="slate" icon={HardDrive} label="Hardware" labelSize={20} at={cue(0, 2.2)} />
      <Bar x={560} y={545} w={520} tone="slate" at={cue(0, 2.4)} dur={30} />
      <Card x={520} y={800} w={380} h={150} tone="green" icon={FlaskConical} label="Automated tests" at={cue(1, 2.2)} />
      <Card x={960} y={800} w={380} h={150} tone="green" icon={Layers} label="Staging copy" at={cue(2, 0.2)} />
      <Card x={1400} y={800} w={380} h={150} tone="green" icon={Undo2} label="Quick rollback" at={cue(2, 1.5)} />
      <QualityStrip active={0} />
    </>
  );
};

/** A small cluster of boxes: an abstract shape standing for "a design". */
const Shape: FC<{ x: number; y: number; cols: number; rows: number; tone: string; at: number }> = ({ x, y, cols, rows, tone, at }) => {
  const { frame } = useScene();
  const s = 46;
  const g = 14;
  const w = cols * s + (cols - 1) * g;
  const h = rows * s + (rows - 1) * g;
  return (
    <>
      {Array.from({ length: cols * rows }, (_, i) => {
        const o = ease(frame, at + i * 3, 8);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x - w / 2 + (i % cols) * (s + g),
              top: y - h / 2 + Math.floor(i / cols) * (s + g),
              width: s,
              height: s,
              borderRadius: 10,
              background: tone,
              boxShadow: `0 0 14px ${alpha(tone, 50)}`,
              opacity: o,
              transform: `scale(${0.6 + 0.4 * o})`,
            }}
          />
        );
      })}
    </>
  );
};

// 13. Scalability is for a specific kind of growth.
const Scalability: FC = () => {
  const { cue } = useScene();
  const theme = useTheme();
  return (
    <>
      <Label x={960} y={300} caps size={20} tone="slate" at={cue(0, 0.2)}>
        You might think
      </Label>
      <Card x={960} y={390} w={560} h={110} variant="outline" tone="slate" label="Scalable: yes / no" labelSize={26} at={cue(0, 0.2)} strikeAt={cue(0, 3.1)} />
      <Chip x={560} y={560} text="10× catalog reads" tone="blue" at={cue(1, 1.6)} />
      <Chip x={1360} y={560} text="10× orders" tone="amber" at={cue(2, 1.6)} />
      <Shape x={560} y={720} cols={5} rows={1} tone={theme.tones.blue} at={cue(1, 2.2)} />
      <Shape x={1360} y={720} cols={1} rows={3} tone={theme.tones.amber} at={cue(2, 2.2)} />
      <Label x={960} y={720} size={96} tone="slate" at={cue(2, 2.6)} font="display" weight={800}>
        ≠
      </Label>
      <Chip x={500} y={910} text="Active readers" size={22} at={cue(3, 0.8)} />
      <Chip x={960} y={910} text="Searches / second" size={22} at={cue(3, 1.1)} />
      <Chip x={1400} y={910} text="Orders stored" size={22} at={cue(3, 1.4)} />
      <QualityStrip active={1} />
    </>
  );
};

// 14. Maintainability: run, understand, change.
const Maintainability: FC = () => {
  const { cue, frame } = useScene();
  const snap = ease(frame, cue(4, 1.4), 10);
  return (
    <>
      {/* most of the cost comes after launch */}
      <Link from={[300, 400]} to={[1620, 400]} at={cue(0, 0.3)} dur={20} tone="#334155" width={3} />
      <Label x={520} y={340} caps size={20} tone="slate" at={cue(1, 1.2)}>
        Launch
      </Label>
      <div style={{ position: 'absolute', left: 517, top: 372, width: 6, height: 56, borderRadius: 3, background: '#e2e8f0', opacity: ease(frame, cue(1, 1.2), 8) }} />
      <Bar x={300} y={400} w={200} h={30} tone="slate" at={cue(1, 1.4)} dur={12} />
      <Bar x={540} y={400} w={1080} h={30} tone="teal" at={cue(1, 2.0)} dur={30} />
      <Label x={1080} y={460} caps size={20} tone="teal" at={cue(1, 2.6)}>
        Most of the cost
      </Label>
      <Card x={480} y={680} w={400} h={170} icon={Activity} label="Operability" sub="Keep it healthy?" at={cue(2, 0.1)} />
      <Card x={960} y={680} w={400} h={170} tone="blue" icon={Layers} label="Simplicity" sub="Easy to understand?" at={cue(3, 0.1)} />
      <Card x={1440} y={680} w={400} h={170} tone="violet" icon={GitBranch} label="Evolvability" sub="Add features later?" at={cue(4, 0.1)} />
      <Card x={1340} y={890} w={240} h={76} variant="outline" tone="slate" icon={undefined} label="Checkout" labelSize={18} at={cue(4, 0.8)} />
      <div style={{ position: 'absolute', left: 0, top: 0, transform: `translateX(${(1 - snap) * 120}px)`, opacity: snap }}>
        <Card x={1590} y={890} w={240} h={76} tone="violet" icon={undefined} label="+ Gift cards" labelSize={18} at={-1} />
      </div>
      <QualityStrip active={2} />
    </>
  );
};

// 15. Don't build for ten million on day one.
const Overbuild: FC = () => {
  const { cue } = useScene();
  const out = cue(2, 0);
  const nodes: [number, number, string][] = [
    [480, 360, 'Service'], [800, 330, 'Service'], [1120, 350, 'Service'], [1440, 380, 'Service'],
    [620, 560, 'Database'], [960, 540, 'Service'], [1300, 570, 'Database'],
    [460, 760, 'Service'], [800, 760, 'Database'], [1120, 750, 'Service'], [1460, 770, 'Service'],
  ];
  const edges = [[0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 5], [3, 6], [4, 5], [5, 6], [4, 7], [4, 8], [5, 8], [5, 9], [6, 9], [6, 10], [7, 8], [8, 9], [9, 10], [1, 4], [2, 6]];
  const breakAt = [2, 5, 9];
  return (
    <>
      {edges.map(([a, b], i) => (
        <Link key={i} from={[nodes[a][0], nodes[a][1]]} to={[nodes[b][0], nodes[b][1]]} at={cue(0, 0.4 + i * 0.07)} dur={8} tone="#475569" width={2.5} outAt={out} />
      ))}
      {nodes.map(([x, y, label], i) => (
        <Card
          key={i}
          x={x}
          y={y}
          w={210}
          h={74}
          variant="outline"
          tone={label === 'Database' ? 'blue' : 'slate'}
          icon={undefined}
          label={label}
          labelSize={17}
          at={cue(0, 0.2 + i * 0.12)}
          outAt={out}
          alertAt={breakAt.includes(i) ? cue(1, 2.6 + breakAt.indexOf(i) * 0.3) : undefined}
        />
      ))}
      <Chip x={960} y={935} text="For a 20-user app" tone="amber" size={22} at={cue(1, 0.4)} outAt={out} />
      {/* start simple, leave clean seams */}
      <Link from={[ROW.reader + 150, 560]} to={[ROW.web - 150, 560]} at={cue(2, 0.6)} tone="slate" />
      <Link from={[ROW.web + 150, 560]} to={[ROW.db - 150, 560]} at={cue(2, 0.6)} tone="slate" />
      {[710, 1210].map((x) => (
        <Link key={x} from={[x, 440]} to={[x, 690]} at={cue(2, 1.6)} dur={16} tone="teal" dashed width={4} />
      ))}
      <Card x={ROW.reader} y={560} w={300} h={130} tone="cyan" icon={User} label="Reader" at={cue(2, 0.3)} />
      <Card x={ROW.web} y={560} w={300} h={130} icon={Server} label="Web server" at={cue(2, 0.4)} />
      <Card x={ROW.db} y={560} w={300} h={130} tone="blue" icon={Database} label="Database" at={cue(2, 0.5)} />
      <Chip x={960} y={800} text="Clean seams to grow" tone="teal" size={24} at={cue(2, 2.0)} />
    </>
  );
};

// 16. Close: recap, then next lesson.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['Fault ≠ failure', 'Reliability · Scalability · Maintainability', 'Name the growth'];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.4 + i * 0.6), 10);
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
      <Card x={960} y={790} w={1040} h={140} variant="outline" icon={ArrowRight} label="Next · 1.2 Requirements and trade-offs" labelSize={28} at={cue(1, 0.3)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(1, 1.0)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art, drawn on the right half of a 1920×1080 canvas: the day-one request path. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1500, 340]} to={[1500, 470]} at={-1} tone="teal" arrow />
    <Link from={[1500, 610]} to={[1500, 740]} at={-1} tone="teal" arrow />
    <Card x={1500} y={270} w={420} h={140} tone="cyan" icon={User} label="Reader" labelSize={28} at={-1} />
    <Card x={1500} y={540} w={420} h={140} icon={Server} label="Web server" labelSize={28} at={-1} />
    <Card x={1500} y={810} w={420} h={140} tone="blue" icon={Database} label="Database" labelSize={28} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 1.1', title: 'What ==system design== is', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook },
  { Scene: CalmDay },
  { Scene: Spike },
  { Scene: Breaks },
  { Scene: NameIt },
  { Scene: OneRequest },
  { Scene: Limits, keep: true },
  { Scene: Grow },
  { Scene: ThreeQualities },
  { Scene: Reliability },
  { Scene: FaultFailure },
  { Scene: People },
  { Scene: Scalability, still: 14.2 },
  { Scene: Maintainability, still: 15.4 },
  { Scene: Overbuild, still: 8.2 },
  { Scene: Close },
];
