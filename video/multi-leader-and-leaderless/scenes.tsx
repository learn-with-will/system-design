// Scenes for lesson 8.4, "Multi-leader and leaderless replication". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Crown,
  Database,
  GitMerge,
  Globe,
  Home,
  Layers,
  RefreshCw,
  ShoppingCart,
  Trees,
  User,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: one primary in Virginia, writers in Tokyo.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[1380, 460]} to={[620, 460]} at={cue(1, 1.2)} tone="amber" arrow label="Tokyo → Virginia · ~180 ms" packetEvery={18} packetDur={30} />
      <Card
        x={420}
        y={460}
        w={360}
        h={170}
        tone="green"
        icon={Crown}
        label="North America"
        sub="Primary · Virginia"
        labelSize={24}
        at={cue(0, 0.8)}
        alertAt={cue(3, 0.6)}
        badge={{ kind: 'x', at: cue(3, 0.9) }}
      />
      <Card x={960} y={720} w={320} h={140} variant="outline" tone="slate" icon={Globe} label="Europe" sub="Warehouse" labelSize={24} at={cue(0, 1.8)} />
      <Card x={1540} y={460} w={320} h={170} tone="cyan" icon={User} label="Japan" sub="Tokyo staff" labelSize={24} at={cue(0, 2.8)} />
      <Chip x={960} y={900} text="All global writes stop" tone="red" at={cue(3, 1.4)} />
    </>
  );
};

// 2. Multi-leader: one leader per region, async between them.
const MultiLeader: FC = () => {
  const { cue } = useScene();
  const leaders = [
    { x: 400, label: 'Virginia', at: cue(0, 1.0) },
    { x: 960, label: 'Frankfurt', at: cue(0, 1.6) },
    { x: 1520, label: 'Tokyo', at: cue(0, 2.2) },
  ];
  return (
    <>
      <Link from={[600, 460]} to={[760, 460]} at={cue(1, 0.6)} tone="slate" dashed />
      <Link from={[1160, 460]} to={[1320, 460]} at={cue(1, 0.9)} tone="slate" dashed />
      <Label x={960} y={340} size={22} tone="slate" at={cue(1, 1.2)}>
        Asynchronous replication between leaders
      </Label>
      {leaders.map((l) => (
        <Card
          key={l.label}
          x={l.x}
          y={460}
          w={380}
          h={170}
          tone="green"
          icon={Crown}
          label={`${l.label} leader`}
          sub="Accepts local writes"
          labelSize={24}
          at={l.at}
          alertAt={l.label === 'Virginia' ? cue(3, 1.2) : undefined}
          badge={l.label === 'Virginia' ? { kind: 'x', at: cue(3, 1.4) } : l.label === 'Tokyo' ? { kind: 'check', at: cue(3, 2.6) } : { kind: 'check', at: cue(3, 3.0) }}
        />
      ))}
      <Chip x={1520} y={650} text="Local write · ~5 ms" tone="green" at={cue(2, 0.4)} />
      <Chip x={1240} y={820} text="Tokyo & Frankfurt keep running" tone="green" at={cue(3, 3.2)} />
    </>
  );
};

// 3. Write conflicts: London and New York rename book #42 at once.
const Conflict: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[640, 450]} to={[880, 680]} at={cue(4, 0.2)} tone="amber" arrow />
      <Link from={[1280, 450]} to={[1040, 680]} at={cue(4, 0.2)} tone="amber" arrow />
      <Card
        x={420}
        y={400}
        w={460}
        h={170}
        tone="green"
        icon={BookOpen}
        label="London leader"
        sub="#42 → “Clean Systems”"
        labelSize={24}
        at={cue(1, 0.3)}
        badge={{ kind: 'check', at: cue(3, 0.3) }}
      />
      <Card
        x={1500}
        y={400}
        w={460}
        h={170}
        tone="green"
        icon={BookOpen}
        label="New York leader"
        sub="#42 → “Clean Design”"
        labelSize={24}
        at={cue(2, 0.3)}
        badge={{ kind: 'check', at: cue(3, 0.6) }}
      />
      <Chip x={960} y={740} text="Conflict" tone="red" at={cue(4, 1.2)} />
      <Label x={960} y={300} caps size={22} tone="amber" at={cue(1, 0.8)}>
        Same book · same moment
      </Label>
    </>
  );
};

// 4. Three ways to resolve conflicts.
const Resolve: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={400} y={520} w={480} h={260} variant="outline" tone="green" icon={Home} label="Avoid" sub="Route each user or book to a home region" labelSize={30} at={cue(1, 0.2)} />
      <Card
        x={960}
        y={520}
        w={480}
        h={260}
        variant="outline"
        tone="red"
        icon={Clock}
        label="Last write wins"
        sub="Higher timestamp · silently drops data when clocks drift"
        labelSize={28}
        at={cue(2, 0.2)}
        badge={{ kind: 'warn', at: cue(3, 0.6) }}
      />
      <Card x={1520} y={520} w={480} h={260} variant="outline" tone="green" icon={GitMerge} label="Merge" sub="Automatically (CRDTs) or in application code" labelSize={30} at={cue(4, 0.2)} />
    </>
  );
};

// 5. CRDTs: union the two carts, lose nothing.
const Crdts: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[580, 380]} to={[780, 500]} at={cue(0, 2.0)} tone="teal" arrow />
      <Link from={[580, 640]} to={[780, 540]} at={cue(0, 2.0)} tone="teal" arrow />
      <Link from={[1140, 520]} to={[1300, 520]} at={cue(1, 0.6)} tone="green" arrow />
      <Card x={400} y={380} w={340} h={140} tone="cyan" icon={ShoppingCart} label="Cart · region A" sub="+ Book A" labelSize={22} at={cue(0, 0.4)} />
      <Card x={400} y={640} w={340} h={140} tone="cyan" icon={ShoppingCart} label="Cart · region B" sub="+ Book B" labelSize={22} at={cue(0, 0.8)} />
      <Card x={960} y={520} w={340} h={150} variant="outline" tone="teal" icon={Layers} label="Set union" sub="CRDT merge" labelSize={24} at={cue(0, 2.2)} />
      <Card x={1520} y={520} w={420} h={170} tone="green" icon={ShoppingCart} label="Merged cart" sub="Book A + Book B" labelSize={24} at={cue(1, 0.8)} badge={{ kind: 'check', at: cue(1, 2.0) }} />
      <Chip x={960} y={830} text="No edit lost · Dynamo carts" tone="green" at={cue(2, 0.6)} />
    </>
  );
};

// 6. Leaderless: no primary; the client talks to several replicas.
const Leaderless: FC = () => {
  const { cue } = useScene();
  const reps = [
    { x: 1480, y: 330, at: cue(2, 0.4) },
    { x: 1480, y: 560, at: cue(2, 0.6) },
    { x: 1480, y: 790, at: cue(2, 0.8) },
  ];
  return (
    <>
      {reps.map((r) => (
        <Link key={r.y} from={[620, 560]} to={[1260, r.y]} at={r.at} tone="teal" arrow packetAt={r.at + 6} packetDur={16} />
      ))}
      <Card x={440} y={560} w={320} h={160} tone="cyan" icon={User} label="Client" sub="Reads & writes" labelSize={24} at={cue(0, 0.4)} />
      {reps.map((r, i) => (
        <Card key={r.y} x={r.x} y={r.y} w={400} h={140} variant="outline" tone="blue" icon={Database} label={`Replica ${i + 1}`} labelSize={24} at={r.at - 6} />
      ))}
      <Card x={440} y={330} w={320} h={110} variant="outline" tone="slate" icon={Crown} label="Primary leader" labelSize={22} at={cue(1, 1.0)} strikeAt={cue(1, 3.2)} />
      <Chip x={440} y={790} text="Cassandra · Riak" tone="slate" at={cue(1, 2.0)} />
    </>
  );
};

// 7. N, W and R.
const Nwr: FC = () => {
  const { cue } = useScene();
  const tiles = [
    { x: 400, letter: 'N', label: 'Replicas per key', sub: 'Commonly 3', tone: 'blue', at: cue(1, 0.2) },
    { x: 960, letter: 'W', label: 'Write confirms', sub: 'Must confirm a write', tone: 'violet', at: cue(2, 0.2) },
    { x: 1520, letter: 'R', label: 'Read replicas', sub: 'Client keeps the highest version', tone: 'green', at: cue(3, 0.2) },
  ] as const;
  return (
    <>
      {tiles.map((t) => (
        <Label key={t.letter} x={t.x} y={450} size={120} font="display" weight={800} tone={t.tone} at={t.at}>
          {t.letter}
        </Label>
      ))}
      {tiles.map((t) => (
        <Card key={t.label} x={t.x} y={660} w={480} h={180} variant="outline" tone={t.tone} label={t.label} sub={t.sub} labelSize={26} at={t.at + 6} />
      ))}
      <Chip x={960} y={880} text="Quorums" tone="teal" at={cue(0, 2.0)} />
    </>
  );
};

// 8. The overlap rule: W + R > N.
const Overlap: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[560, 370]} to={[1240, 330]} at={cue(1, 0.6)} tone="violet" arrow />
      <Link from={[560, 400]} to={[1240, 560]} at={cue(1, 0.8)} tone="violet" arrow />
      <Link from={[560, 730]} to={[1240, 590]} at={cue(1, 1.6)} tone="green" arrow />
      <Link from={[560, 760]} to={[1240, 790]} at={cue(1, 1.8)} tone="green" arrow />
      <Card x={400} y={385} w={320} h={140} tone="violet" icon={User} label="Writer · W = 2" sub="Writes v2" labelSize={22} at={cue(0, 0.6)} />
      <Card x={400} y={745} w={320} h={140} tone="green" icon={User} label="Reader · R = 2" sub="Reads 2 replicas" labelSize={22} at={cue(0, 1.4)} />
      <Card x={1480} y={330} w={420} h={130} variant="outline" tone="blue" icon={Database} label="Replica 1" sub="v2" labelSize={23} at={cue(1, 0.8)} />
      <Card x={1480} y={570} w={420} h={130} tone="green" icon={Database} label="Replica 2 · overlap" sub="v2 → reader" labelSize={23} at={cue(1, 1.0)} badge={{ kind: 'check', at: cue(3, 2.2) }} />
      <Card x={1480} y={810} w={420} h={130} variant="outline" tone="amber" icon={Database} label="Replica 3" sub="Stale v1" labelSize={23} at={cue(1, 2.0)} />
      <Chip x={900} y={960} text="2 + 2 = 4 > 3" tone="teal" at={cue(2, 1.0)} />
    </>
  );
};

// 9. Tuning W and R with N = 3.
const Tuning: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 330, set: 'W = 2, R = 2', what: 'Balanced · tolerates 1 dead node', tone: 'green', at: cue(0, 0.3) },
    { y: 510, set: 'W = 3, R = 1', what: 'Fast reads · 1 dead node blocks writes', tone: 'amber', at: cue(1, 0.2) },
    { y: 690, set: 'W = 1, R = 3', what: 'Fast writes · 1 dead node blocks reads', tone: 'amber', at: cue(2, 0.2) },
    { y: 870, set: 'W = 1, R = 1', what: '2 ≤ 3 · reads can be stale', tone: 'red', at: cue(3, 0.2) },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Card key={r.set} x={500} y={r.y} w={460} h={130} variant="outline" tone={r.tone} label={r.set} labelSize={28} at={r.at} />
      ))}
      {rows.map((r) => (
        <Card key={r.what} x={1290} y={r.y} w={860} h={130} tone={r.tone} label={r.what} labelSize={24} at={r.at + 12} />
      ))}
    </>
  );
};

// 10. Read repair and anti-entropy.
const Repair: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[1240, 330]} to={[600, 400]} at={cue(0, 0.4)} tone="green" arrow label="v2" />
      <Link from={[1240, 545]} to={[600, 455]} at={cue(0, 0.8)} tone="amber" arrow label="v1" />
      <Link from={[600, 515]} to={[1240, 615]} at={cue(0, 3.0)} tone="green" arrow />
      <Card x={420} y={440} w={340} h={170} tone="cyan" icon={RefreshCw} label="Client" sub="Returns v2 to the user" labelSize={24} at={cue(0, 0.2)} />
      <Card x={1460} y={330} w={420} h={130} tone="green" icon={Database} label="Replica 2" sub="v2" labelSize={24} at={cue(0, 0.2)} />
      <Card x={1460} y={575} w={420} h={130} variant="outline" tone="amber" icon={Database} label="Replica 3" sub="v1 → written back to v2" labelSize={24} at={cue(0, 0.4)} badge={{ kind: 'check', at: cue(0, 4.4) }} />
      <Card x={960} y={840} w={820} h={140} variant="outline" tone="violet" icon={Trees} label="Anti-entropy" sub="Background · Merkle trees · copies missing keys" labelSize={26} at={cue(1, 0.2)} />
    </>
  );
};

// 11. Quorums are not full linearizability.
const NotLinearizable: FC = () => {
  const { cue } = useScene();
  const edges = [
    { x: 420, text: 'Sloppy quorums', at: cue(1, 1.0) },
    { x: 960, text: 'Clock skew', at: cue(1, 3.0) },
    { x: 1500, text: 'Failed partial write', at: cue(2, 0.3) },
  ];
  return (
    <>
      <Label x={960} y={270} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card x={960} y={350} w={860} h={100} variant="outline" tone="slate" label="“W + R > N = strict linearizability”" labelSize={26} at={cue(0, 0.3)} strikeAt={cue(1, 0.2)} />
      {edges.map((e) => (
        <Card key={e.text} x={e.x} y={580} w={440} h={130} variant="outline" tone="amber" label={e.text} labelSize={24} at={e.at} />
      ))}
      <Chip x={960} y={760} text="Stale reads still possible" tone="red" at={cue(2, 2.0)} />
      <Chip x={960} y={880} text="Strong overlap in healthy cases" tone="green" at={cue(3, 0.4)} />
    </>
  );
};

// 12. Three common mistakes.
const Mistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 390, bad: 'LWW for important edits', fix: 'Clocks drift · valid writes discarded', icon: Clock, at: cue(1, 0.2), xAt: cue(1, 1.2), fixAt: cue(1, 3.0) },
    { y: 590, bad: 'Multi-leader by default', fix: 'Only when multi-region writes are required', icon: Globe, at: cue(2, 0.2), xAt: cue(2, 1.2), fixAt: cue(2, 2.0) },
    { y: 790, bad: '“W = 3 is always available”', fix: 'One reboot stalls every write', icon: Database, at: cue(3, 0.2), xAt: cue(3, 1.4), fixAt: cue(3, 2.6) },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[790, r.y]} to={[960, r.y]} at={r.fixAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.bad} x={510} y={r.y} w={560} h={135} variant="outline" tone="red" icon={r.icon} label={r.bad} labelSize={23} at={r.at} badge={{ kind: 'x', at: r.xAt }} />
      ))}
      {rows.map((r) => (
        <Card key={r.fix} x={1340} y={r.y} w={740} h={135} variant="outline" tone="amber" label={r.fix} labelSize={23} at={r.fixAt} />
      ))}
    </>
  );
};

// 13. Close: Chapter 8 done, next Chapter 9.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['Multi-leader: local writes, conflicts', 'Leaderless: W + R > N', 'Read repair + anti-entropy'];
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
      <Card x={960} y={790} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 9.1 Range and hash partitioning" labelSize={26} at={cue(1, 0.8)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(1, 1.4)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: the W + R > N overlap. */
const ThumbArt: FC = () => (
  <>
    <Card x={1440} y={250} w={440} h={130} tone="violet" icon={User} label="Writer · W = 2" labelSize={24} at={-1} />
    <Card x={1440} y={540} w={440} h={150} tone="green" icon={Database} label="Replica 2" sub="In both sets" labelSize={25} at={-1} />
    <Card x={1440} y={830} w={440} h={130} tone="cyan" icon={User} label="Reader · R = 2" labelSize={24} at={-1} />
    <Link from={[1440, 320]} to={[1440, 455]} at={-1} tone="violet" arrow />
    <Link from={[1440, 760]} to={[1440, 625]} at={-1} tone="green" arrow />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 8.4', title: 'Multi-leader and ==leaderless==', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 15.0 },
  { Scene: MultiLeader, still: 15.3 },
  { Scene: Conflict, still: 14.3 },
  { Scene: Resolve },
  { Scene: Crdts },
  { Scene: Leaderless },
  { Scene: Nwr },
  { Scene: Overlap },
  { Scene: Tuning },
  { Scene: Repair },
  { Scene: NotLinearizable },
  { Scene: Mistakes },
  { Scene: Close },
];
