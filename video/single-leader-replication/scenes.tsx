// Scenes for lesson 8.1, "Single-leader replication". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Archive,
  ArrowRight,
  BookOpen,
  Check,
  Cpu,
  Crown,
  Database,
  FileText,
  GitBranch,
  Globe,
  HardDrive,
  Network,
  PowerOff,
  Search,
  Server,
  ShoppingCart,
  Trash2,
  Users,
  Vote,
} from 'lucide-react';
import type { FC } from 'react';
import { Bar, Card, Chip, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: every order and book on one PostgreSQL machine.
const Hook: FC = () => {
  const { cue } = useScene();
  const webs = [
    { x: 560, at: cue(0, 1.4) },
    { x: 960, at: cue(0, 1.8) },
    { x: 1360, at: cue(0, 2.2) },
  ];
  return (
    <>
      {webs.map((w) => (
        <Link key={w.x} from={[960, 365]} to={[w.x, 470]} at={w.at - 4} tone="slate" width={3} arrow />
      ))}
      {webs.map((w) => (
        <Link key={`db${w.x}`} from={[w.x, 600]} to={[960, 700]} at={cue(1, 0.6)} tone="blue" width={3} arrow />
      ))}
      <Card x={960} y={310} w={380} h={110} tone="cyan" icon={Network} label="Load balancer" labelSize={24} at={cue(0, 0.8)} />
      {webs.map((w) => (
        <Card key={`c${w.x}`} x={w.x} y={535} w={330} h={130} variant="outline" tone="teal" icon={Server} label="Web server" sub="Stateless" labelSize={22} at={w.at} />
      ))}
      <Card x={960} y={790} w={460} h={170} tone="blue" icon={Database} label="PostgreSQL" sub="All orders & books" labelSize={28} at={cue(1, 1.0)} />
      <Chip x={1440} y={790} text="One machine" tone="amber" at={cue(1, 3.2)} />
    </>
  );
};

// 2. One machine: offline when it breaks, saturated as reads climb.
const TwoRisks: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={960}
        y={420}
        w={460}
        h={170}
        tone="blue"
        icon={Database}
        label="PostgreSQL"
        sub="One machine"
        labelSize={28}
        at={cue(0, 0.1)}
        alertAt={cue(1, 0.2)}
        badge={{ kind: 'x', at: cue(1, 0.5) }}
      />
      <Link from={[450, 640]} to={[450, 760]} at={cue(1, 0.0)} tone="red" arrow />
      <Link from={[1470, 640]} to={[1470, 760]} at={cue(2, 2.6)} tone="amber" arrow />
      <Card x={450} y={580} w={520} h={110} variant="outline" tone="red" icon={HardDrive} label="SSD fails · Kernel reboot" labelSize={22} at={cue(0, 1.0)} />
      <Chip x={450} y={820} text="Whole store offline" tone="red" at={cue(1, 0.4)} />
      <Card x={1470} y={580} w={520} h={110} variant="outline" tone="amber" icon={BookOpen} label="Catalog queries climbing" labelSize={22} at={cue(2, 0.5)} />
      <Chip x={1470} y={820} text="One CPU saturates" tone="amber" icon={Cpu} at={cue(2, 3.2)} />
    </>
  );
};

// 3. What replication is: copies of the same data on several machines.
const WhatIsReplication: FC = () => {
  const { cue } = useScene();
  const dbs = [
    { x: 460, at: cue(0, 0.6) },
    { x: 960, at: cue(0, 1.6) },
    { x: 1460, at: cue(0, 2.6) },
  ];
  const wins = [
    { x: 420, text: 'Fault tolerance', at: cue(2, 1.4) },
    { x: 960, text: 'Read scaling', at: cue(2, 2.7) },
    { x: 1500, text: 'Lower geographic latency', at: cue(2, 3.8) },
  ];
  return (
    <>
      <Link from={[620, 480]} to={[800, 480]} at={cue(1, 0.0)} tone="teal" dashed label="Network" />
      <Link from={[1120, 480]} to={[1300, 480]} at={cue(1, 0.3)} tone="teal" dashed label="Network" />
      {dbs.map((d) => (
        <Card key={d.x} x={d.x} y={480} w={320} h={160} tone="blue" icon={Database} label="Database" sub="Same data" labelSize={24} at={d.at} />
      ))}
      {wins.map((w) => (
        <Chip key={w.text} x={w.x} y={760} text={w.text} tone="green" at={w.at} />
      ))}
    </>
  );
};

// 4. Three topologies.
const Topologies: FC = () => {
  const { cue } = useScene();
  const cols = [
    { x: 400, label: 'Single-leader', sub: 'One primary accepts writes', eg: 'PostgreSQL · MySQL · MongoDB', icon: Crown, tone: 'green', at: cue(1, 0.2) },
    { x: 960, label: 'Multi-leader', sub: 'Several regional leaders', eg: 'Multi-region Aurora · Couchbase', icon: Globe, tone: 'amber', at: cue(2, 0.2) },
    { x: 1520, label: 'Leaderless', sub: 'Any replica, via quorums', eg: 'Cassandra · DynamoDB · Riak', icon: Users, tone: 'violet', at: cue(3, 0.2) },
  ] as const;
  return (
    <>
      {cols.map((c) => (
        <Card key={c.label} x={c.x} y={520} w={500} h={250} variant="outline" tone={c.tone} icon={c.icon} label={c.label} sub={c.sub} labelSize={30} at={c.at} />
      ))}
      {cols.map((c) => (
        <Label key={c.eg} x={c.x} y={700} w={500} size={22} tone={c.tone} at={c.at + 0.6 * 30}>
          {c.eg}
        </Label>
      ))}
    </>
  );
};

// 5. One leader means zero merge conflicts.
const NoConflicts: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={600}
        y={400}
        w={560}
        h={150}
        variant="outline"
        tone="amber"
        icon={Globe}
        label="Multi-leader"
        sub="Write conflicts · must resolve"
        labelSize={25}
        at={cue(0, 0.3)}
        badge={{ kind: 'warn', at: cue(0, 2.6) }}
      />
      <Card
        x={1320}
        y={400}
        w={560}
        h={150}
        variant="outline"
        tone="amber"
        icon={Users}
        label="Leaderless"
        sub="Write conflicts · versions & quorums"
        labelSize={25}
        at={cue(0, 1.2)}
        badge={{ kind: 'warn', at: cue(0, 3.0) }}
      />
      <Card
        x={960}
        y={710}
        w={760}
        h={180}
        tone="green"
        icon={Crown}
        label="Single-leader"
        sub="One clean write order · zero merge conflicts"
        labelSize={30}
        at={cue(1, 0.2)}
        badge={{ kind: 'check', at: cue(2, 1.4) }}
      />
      <Chip x={960} y={895} text="Default for transactional apps" tone="green" at={cue(1, 2.0)} />
    </>
  );
};

// 6. Every write goes to the leader, which appends it to its WAL.
const WritesToLeader: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[580, 430]} to={[1180, 430]} at={cue(1, 1.0)} tone="teal" arrow label="INSERT INTO orders ..." packetAt={cue(1, 1.4)} packetDur={16} />
      <Link from={[1420, 515]} to={[1420, 640]} at={cue(2, 0.6)} tone="violet" arrow />
      <Card x={400} y={430} w={340} h={150} tone="cyan" icon={ShoppingCart} label="Checkout app" labelSize={24} at={cue(1, 0.0)} />
      <Card x={1420} y={430} w={460} h={160} tone="green" icon={Crown} label="Primary leader" sub="Read + write" labelSize={26} at={cue(1, 2.8)} />
      <Card x={1420} y={730} w={560} h={150} variant="outline" tone="violet" icon={FileText} label="Write-ahead log (WAL)" sub="Sequential" labelSize={24} at={cue(2, 0.8)} />
      <Chip x={1130} y={578} text="Append & commit" tone="violet" at={cue(2, 3.6)} />
    </>
  );
};

// 7. The leader streams its WAL; the follower replays it; checkout gets 201.
const StreamWal: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[940, 400]} to={[1250, 400]} at={cue(0, 1.2)} tone="violet" arrow label="Stream WAL bytes" packetEvery={9} packetDur={14} />
      <Link from={[700, 485]} to={[700, 690]} at={cue(2, 0.3)} tone="green" arrow />
      <Card x={700} y={400} w={460} h={160} tone="green" icon={Crown} label="Primary leader" sub="Read + write" labelSize={25} at={cue(0, 0.1)} />
      <Card
        x={1480}
        y={400}
        w={440}
        h={170}
        tone="green"
        icon={Database}
        label="Follower replica"
        sub="Read-only · replays WAL in order"
        labelSize={24}
        at={cue(0, 2.2)}
      />
      <Chip x={1480} y={600} text="Tables stay in sync" tone="green" at={cue(1, 3.0)} />
      <Chip x={930} y={590} text="201 Created" tone="green" at={cue(2, 0.8)} />
      <Card
        x={700}
        y={770}
        w={400}
        h={140}
        tone="cyan"
        icon={ShoppingCart}
        label="Checkout app"
        labelSize={24}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(2, 2.6) }}
      />
    </>
  );
};

// 8. Followers absorb read traffic.
const FollowersRead: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[580, 390]} to={[1180, 390]} at={cue(0, 1.6)} tone="teal" arrow label="SELECT * FROM books ..." packetEvery={14} packetDur={14} />
      <Link from={[580, 430]} to={[1180, 600]} at={cue(0, 2.2)} tone="teal" arrow packetEvery={14} packetDur={14} />
      <Card x={400} y={390} w={340} h={150} tone="cyan" icon={Search} label="Catalog app" sub="Read-heavy" labelSize={24} at={cue(0, 0.4)} />
      <Card x={1400} y={390} w={400} h={140} variant="outline" tone="green" icon={Database} label="Follower 1" sub="Read-only" labelSize={24} at={cue(0, 2.0)} />
      <Card x={1400} y={610} w={400} h={140} variant="outline" tone="green" icon={Database} label="Follower 2" sub="Read-only" labelSize={24} at={cue(0, 2.6)} />
      <Card x={960} y={760} w={380} h={120} tone="green" icon={Crown} label="Primary leader" sub="Focuses on writes" labelSize={23} at={cue(1, 0.3)} />
      <Chip x={960} y={905} text="pg_stat_replication · write_lag · replay_lag" tone="violet" at={cue(2, 1.2)} />
    </>
  );
};

// 9. More followers scale reads, not writes.
const ReadsNotWrites: FC = () => {
  const { cue } = useScene();
  const xs = [460, 710, 960, 1210, 1460];
  return (
    <>
      <Card x={350} y={360} w={300} h={130} tone="green" icon={Crown} label="Leader" sub="Every write" labelSize={24} at={cue(0, 0.3)} />
      <Label x={720} y={325} caps size={20} tone="amber" at={cue(2, 0.2)}>
        Write throughput
      </Label>
      <Bar x={620} y={372} w={140} h={22} tone="amber" at={cue(2, 0.4)} dur={12} />
      <Chip x={1450} y={360} text="Still one leader" tone="amber" at={cue(2, 1.8)} />
      {xs.map((x, i) => (
        <Card key={x} x={x} y={600} w={220} h={130} variant="outline" tone="green" icon={Database} label={`Follower ${i + 1}`} labelSize={20} at={cue(1, 0.2 + i * 0.3)} />
      ))}
      <Label x={960} y={740} caps size={20} tone="green" at={cue(1, 1.6)}>
        Read capacity
      </Label>
      <Bar x={360} y={780} w={1200} h={22} tone="green" at={cue(1, 1.8)} dur={36} />
      <Chip x={960} y={890} text="Every follower replays every write" tone="slate" at={cue(3, 0.4)} />
    </>
  );
};

// 10. Failover: detect, elect, reconfigure.
const Failover: FC = () => {
  const { cue } = useScene();
  const steps = [
    { x: 400, label: '1. Detect', sub: 'No reply for 15–30 s', icon: Search, tone: 'amber', at: cue(1, 0.3) },
    { x: 960, label: '2. Elect', sub: 'Freshest WAL · Raft or Patroni + etcd', icon: Vote, tone: 'violet', at: cue(2, 0.2) },
    { x: 1520, label: '3. Reconfigure', sub: 'Proxies & DNS → new leader', icon: GitBranch, tone: 'green', at: cue(3, 0.2) },
  ] as const;
  return (
    <>
      <Card x={960} y={330} w={460} h={120} variant="outline" tone="red" icon={Crown} label="Leader dies" labelSize={25} at={cue(0, 0.3)} badge={{ kind: 'x', at: cue(0, 1.4) }} />
      <Link from={[660, 600]} to={[700, 600]} at={cue(2, 0.0)} tone="slate" arrow />
      <Link from={[1220, 600]} to={[1260, 600]} at={cue(3, 0.0)} tone="slate" arrow />
      {steps.map((s) => (
        <Card key={s.label} x={s.x} y={600} w={500} h={220} variant="outline" tone={s.tone} icon={s.icon} label={s.label} sub={s.sub} labelSize={28} at={s.at} />
      ))}
    </>
  );
};

// 11. Split-brain: two active leaders.
const SplitBrain: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const cut = ease(frame, cue(1, 0.2), 14);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 958,
          top: 290,
          width: 0,
          height: 520 * cut,
          borderLeft: `5px dashed ${theme.tones.red}`,
          opacity: cut,
        }}
      />
      <Label x={960} y={850} caps size={20} tone="red" at={cue(1, 0.6)}>
        Network cut
      </Label>
      <Link from={[480, 360]} to={[480, 470]} at={cue(2, 3.2)} tone="amber" arrow packetEvery={10} packetDur={10} />
      <Link from={[1440, 360]} to={[1440, 470]} at={cue(2, 0.8)} tone="amber" arrow packetEvery={10} packetDur={10} />
      <Card x={480} y={300} w={300} h={100} tone="cyan" icon={ShoppingCart} label="App" labelSize={22} at={cue(2, 2.8)} />
      <Card x={1440} y={300} w={300} h={100} tone="cyan" icon={ShoppingCart} label="App" labelSize={22} at={cue(2, 0.4)} />
      <Card x={480} y={570} w={460} h={170} tone="green" icon={Crown} label="Old leader" sub="Still accepting writes" labelSize={26} at={cue(0, 0.2)} alertAt={cue(3, 0.4)} />
      <Card x={1440} y={570} w={460} h={170} tone="green" icon={Crown} label="New leader" sub="Promoted by followers" labelSize={26} at={cue(2, 0.2)} alertAt={cue(3, 0.4)} />
      <Chip x={960} y={940} text="Two leaders · Conflicting orders" tone="red" at={cue(3, 0.8)} />
    </>
  );
};

// 12. Majority quorums and fencing.
const QuorumsFencing: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={600}
        y={480}
        w={640}
        h={200}
        variant="outline"
        tone="green"
        icon={Vote}
        label="Majority quorums"
        sub="Only the side with more than half the nodes may elect"
        labelSize={28}
        at={cue(1, 0.2)}
        badge={{ kind: 'check', at: cue(1, 3.6) }}
      />
      <Card
        x={1320}
        y={480}
        w={640}
        h={200}
        variant="outline"
        tone="green"
        icon={PowerOff}
        label="Fencing"
        sub="Disconnect or power off the old leader"
        labelSize={28}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 3.0) }}
      />
      <Link from={[1320, 600]} to={[1320, 700]} at={cue(2, 1.6)} tone="red" arrow />
      <Card x={1320} y={780} w={400} h={120} variant="outline" tone="slate" icon={Crown} label="Old leader" labelSize={24} at={cue(2, 1.4)} strikeAt={cue(2, 2.6)} badge={{ kind: 'x', at: cue(2, 2.8) }} />
      <Chip x={600} y={720} text="Majority side · may elect" tone="green" at={cue(1, 2.4)} />
      <Chip x={600} y={830} text="Minority side · may not" tone="slate" at={cue(1, 3.0)} />
    </>
  );
};

// 13. Replication copies mistakes too; backups protect against them.
const NotBackups: FC = () => {
  const { cue } = useScene();
  const xs = [1080, 1330, 1580];
  return (
    <>
      <Label x={960} y={280} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card x={960} y={360} w={760} h={100} variant="outline" tone="slate" label="“3 replicas = no backups”" labelSize={26} at={cue(0, 0.3)} strikeAt={cue(1, 0.3)} />
      <Card x={480} y={560} w={420} h={130} tone="red" icon={Trash2} label="DELETE FROM orders;" sub="By accident" labelSize={23} at={cue(2, 0.1)} />
      {xs.map((x, i) => (
        <Link key={`l${x}`} from={[690, 560]} to={[x - 110, 560]} at={cue(2, 1.4 + i * 0.4)} tone="red" arrow />
      ))}
      {xs.map((x, i) => (
        <Card key={x} x={x} y={560} w={220} h={130} variant="outline" tone="slate" icon={Database} label="Follower" labelSize={20} at={cue(1, 1.2)} alertAt={cue(2, 1.8 + i * 0.4)} />
      ))}
      <Card
        x={960}
        y={820}
        w={680}
        h={150}
        tone="green"
        icon={Archive}
        label="Point-in-time backups"
        sub="Separate object storage · for human error"
        labelSize={26}
        at={cue(3, 0.3)}
        badge={{ kind: 'check', at: cue(3, 2.0) }}
      />
    </>
  );
};

// 14. Close: next, synchronous vs asynchronous replication.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['One leader streams its WAL', 'Failover with quorums + fencing', 'Replicas are not backups'];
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
      <Card x={960} y={790} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 8.2 Synchronous and asynchronous replication" labelSize={26} at={cue(1, 0.8)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(1, 1.4)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: the leader streaming its WAL to two followers. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1440, 360]} to={[1240, 680]} at={-1} tone="violet" arrow />
    <Link from={[1440, 360]} to={[1640, 680]} at={-1} tone="violet" arrow />
    <Card x={1440} y={290} w={440} h={150} tone="green" icon={Crown} label="Leader" sub="All writes" labelSize={26} at={-1} />
    <Label x={1440} y={520} caps size={22} tone="violet" at={-1}>
      WAL stream
    </Label>
    <Card x={1240} y={760} w={360} h={150} variant="outline" tone="green" icon={Database} label="Follower" sub="Read-only" labelSize={24} at={-1} />
    <Card x={1640} y={760} w={360} h={150} variant="outline" tone="green" icon={Database} label="Follower" sub="Read-only" labelSize={24} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 8.1', title: '==Single-leader== replication', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook },
  { Scene: TwoRisks },
  { Scene: WhatIsReplication },
  { Scene: Topologies },
  { Scene: NoConflicts },
  { Scene: WritesToLeader },
  { Scene: StreamWal, still: 13.2 },
  { Scene: FollowersRead },
  { Scene: ReadsNotWrites },
  { Scene: Failover },
  { Scene: SplitBrain },
  { Scene: QuorumsFencing, still: 13.0 },
  { Scene: NotBackups, still: 16.2 },
  { Scene: Close },
];
