// Scenes for lesson 10.1, "Linearizability and strong consistency". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  ArrowRight,
  Check,
  Clock,
  Crown,
  Database,
  KeyRound,
  Layers,
  Lock,
  Search,
  Server,
  ServerCrash,
  ShieldCheck,
  ShoppingCart,
  TriangleAlert,
  UserCheck,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: "strong consistency" means five different things; linearizability is the precise one.
const Hook: FC = () => {
  const { cue } = useScene();
  const meanings = [
    { y: 310, label: 'Meaning 1' },
    { y: 435, label: 'Meaning 2' },
    { y: 560, label: 'Meaning 3' },
    { y: 685, label: 'Meaning 4' },
    { y: 810, label: 'Meaning 5' },
  ];
  return (
    <>
      {meanings.map((m, i) => (
        <Link key={m.label} from={[520, 560]} to={[760, m.y]} at={cue(0, 0.5 + i * 0.08)} tone="slate" dashed />
      ))}
      <Link from={[1040, 560]} to={[1210, 560]} at={cue(2, 0.1)} tone="teal" arrow packetEvery={22} packetDur={16} />
      <Card
        x={340}
        y={560}
        w={360}
        h={190}
        variant="outline"
        tone="amber"
        label="“Strong consistency”"
        sub="5 casual meanings"
        labelSize={24}
        at={cue(0, 0.2)}
      />
      {meanings.map((m, i) => (
        <Card
          key={m.label}
          x={900}
          y={m.y}
          w={280}
          h={86}
          variant="outline"
          tone={i === 2 ? 'teal' : 'slate'}
          label={i === 2 ? 'Precise one' : m.label}
          labelSize={20}
          at={cue(0, 0.6 + i * 0.1)}
        />
      ))}
      <Card
        x={1510}
        y={560}
        w={600}
        h={220}
        tone="teal"
        icon={ShieldCheck}
        label="Linearizability"
        sub="Atomic consistency · real-time recency"
        labelSize={28}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(3, 0.2) }}
      />
      <Chip x={1510} y={760} text="DDIA precise guarantee" tone="teal" at={cue(1, 0.6)} />
    </>
  );
};

// 2. The single-copy illusion: multi-machine cluster acts as one atomic copy in real time.
const SingleCopyIllusion: FC = () => {
  const { cue } = useScene();
  const nodes = [
    { y: 360, label: 'Node 1' },
    { y: 565, label: 'Node 2' },
    { y: 770, label: 'Node 3' },
  ];
  return (
    <>
      {nodes.map((n, i) => (
        <Link key={n.label} from={[540, n.y]} to={[1040, 565]} at={cue(1, 0.1 + i * 0.1)} tone="teal" arrow packetEvery={20} packetDur={18} />
      ))}
      {nodes.map((n, i) => (
        <Card
          key={n.label}
          x={370}
          y={n.y}
          w={340}
          h={140}
          variant="outline"
          tone="blue"
          icon={Server}
          label={n.label}
          sub="Cluster machine"
          labelSize={23}
          at={cue(0, 0.2 + i * 0.2)}
        />
      ))}
      <Card
        x={1370}
        y={565}
        w={640}
        h={250}
        tone="teal"
        icon={Database}
        label="Single copy of data"
        sub="Updated instantaneously in real time"
        labelSize={28}
        at={cue(1, 0.3)}
        badge={{ kind: 'check', at: cue(2, 0.4) }}
      />
      <Chip x={1370} y={780} text="Single point in real time" tone="teal" at={cue(2, 0.6)} />
    </>
  );
};

// 3. Recency rule: once a write finishes, subsequent reads never return an older value.
const RecencyRule: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={295} text="Real-time recency guarantee on one object" tone="teal" at={cue(0, 0.3)} />
      <Link from={[550, 540]} to={[900, 440]} at={cue(2, 0.1)} tone="green" arrow label="Subsequent read" packetEvery={22} packetDur={16} />
      <Link from={[550, 540]} to={[900, 700]} at={cue(3, 0.0)} tone="red" dashed label="Never returns" />
      <Card
        x={350}
        y={540}
        w={400}
        h={190}
        tone="teal"
        icon={Database}
        label="Write finishes"
        sub="New value committed"
        labelSize={25}
        at={cue(1, 0.1)}
      />
      <Card
        x={1260}
        y={440}
        w={700}
        h={165}
        variant="outline"
        tone="green"
        icon={Check}
        label="That value or newer"
        sub="Every read anywhere in the cluster"
        labelSize={25}
        at={cue(2, 0.3)}
        badge={{ kind: 'check', at: cue(2, 1.4) }}
      />
      <Card
        x={1260}
        y={700}
        w={700}
        h={165}
        variant="outline"
        tone="red"
        label="Older (stale) value"
        sub="Forbidden after write completes"
        labelSize={25}
        at={cue(3, 0.1)}
        strikeAt={cue(3, 0.4)}
        badge={{ kind: 'x', at: cue(3, 0.5) }}
      />
    </>
  );
};

// 4. Checkout A buys the last copy of book #42 and writes stock = 0 at T1.
const CheckoutWritesZero: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={285} caps size={22} tone="slate" at={cue(0, 0.2)}>
        BookShelf inventory · Book #42
      </Label>
      <Link from={[570, 530]} to={[980, 530]} at={cue(1, 0.4)} tone="teal" arrow label="Set stock = 0" packetAt={cue(1, 0.8)} packetDur={28} />
      <Card
        x={360}
        y={530}
        w={420}
        h={195}
        tone="blue"
        icon={ShoppingCart}
        label="Checkout A"
        sub="Buys last copy of #42"
        labelSize={26}
        at={cue(1, 0.1)}
      />
      <Card
        x={1320}
        y={530}
        w={660}
        h={215}
        tone="teal"
        icon={Database}
        label="Linearizable store"
        sub="etcd / Raft · stock = 0"
        labelSize={27}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.3) }}
      />
      <Chip x={1320} y={735} text="OK · completed at real-world time T1" tone="green" at={cue(3, 0.1)} />
    </>
  );
};

// 5. Reader B starts strictly after T1 and must see 0, never stale 1.
const ReaderBAfterT1: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[520, 540]} to={[650, 540]} at={cue(0, 0.4)} tone="slate" arrow />
      <Link from={[1050, 540]} to={[1280, 440]} at={cue(1, 0.2)} tone="green" arrow label="Get stock" packetEvery={22} packetDur={16} />
      <Link from={[1050, 540]} to={[1280, 695]} at={cue(2, 0.4)} tone="red" dashed />
      <Card
        x={340}
        y={540}
        w={360}
        h={175}
        variant="outline"
        tone="slate"
        icon={Clock}
        label="T1 · Write done"
        sub="stock = 0"
        labelSize={23}
        at={cue(0, 0.1)}
      />
      <Card
        x={850}
        y={540}
        w={400}
        h={185}
        tone="blue"
        icon={UserCheck}
        label="Reader B"
        sub="Starts strictly after T1"
        labelSize={25}
        at={cue(0, 0.6)}
      />
      <Card
        x={1520}
        y={440}
        w={460}
        h={165}
        tone="green"
        icon={Check}
        label="Returns 0"
        sub="Must see latest value"
        labelSize={25}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.6) }}
      />
      <Card
        x={1520}
        y={695}
        w={460}
        h={155}
        variant="outline"
        tone="red"
        label="Stale value 1"
        sub="Forbidden after T1"
        labelSize={24}
        at={cue(2, 0.8)}
        strikeAt={cue(2, 1.2)}
        badge={{ kind: 'x', at: cue(2, 1.3) }}
      />
    </>
  );
};

// 6. Reader C checks after Reader B saw 0 -> also gets 0; never slips back to 1.
const ReaderCAfterB: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[500, 480]} to={[760, 480]} at={cue(0, 0.2)} tone="teal" arrow label="T1" />
      <Link from={[1160, 480]} to={[1400, 480]} at={cue(1, 0.1)} tone="green" arrow label="After B" packetEvery={20} packetDur={16} />
      <Card
        x={320}
        y={480}
        w={360}
        h={175}
        variant="outline"
        tone="teal"
        icon={ShoppingCart}
        label="Checkout A"
        sub="Sets stock = 0 at T1"
        labelSize={23}
        at={cue(0, 0.1)}
      />
      <Card
        x={960}
        y={480}
        w={400}
        h={175}
        variant="outline"
        tone="green"
        icon={UserCheck}
        label="Reader B"
        sub="Observed stock = 0"
        labelSize={24}
        at={cue(0, 0.5)}
        badge={{ kind: 'check', at: cue(0, 1.4) }}
      />
      <Card
        x={1600}
        y={480}
        w={400}
        h={175}
        tone="green"
        icon={UserCheck}
        label="Reader C"
        sub="Returns 0 · after B"
        labelSize={24}
        at={cue(1, 0.2)}
        badge={{ kind: 'check', at: cue(1, 0.8) }}
      />
      <Chip x={960} y={760} text="Once observed, no later reader may slip back to 1" tone="green" at={cue(2, 0.2)} />
    </>
  );
};

// 7. Even reads check with a quorum or lease-verified leader.
const EvenReadsCoordinate: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[500, 545]} to={[860, 415]} at={cue(0, 0.5)} tone="green" arrow label="Verify" packetEvery={20} packetDur={16} />
      <Link from={[500, 545]} to={[860, 695]} at={cue(2, 0.1)} tone="red" dashed label="Blocked" />
      <Card
        x={330}
        y={545}
        w={340}
        h={175}
        tone="blue"
        icon={Search}
        label="Linearizable read"
        sub="e.g. etcd Get"
        labelSize={23}
        at={cue(0, 0.1)}
      />
      <Card
        x={1240}
        y={415}
        w={740}
        h={175}
        tone="green"
        icon={ShieldCheck}
        label="Quorum / lease-verified leader"
        sub="Confirms fresh state before replying"
        labelSize={24}
        at={cue(0, 0.7)}
        badge={{ kind: 'check', at: cue(1, 0.3) }}
      />
      <Card
        x={1240}
        y={695}
        w={740}
        h={170}
        variant="outline"
        tone="red"
        icon={ServerCrash}
        label="Partitioned ex-leader"
        sub="Cannot serve stale data"
        labelSize={24}
        at={cue(2, 0.1)}
        downAt={cue(2, 0.9)}
        badge={{ kind: 'x', at: cue(2, 0.8) }}
      />
    </>
  );
};

// 8. Linearizability vs serializability: single-object recency vs multi-object transaction isolation.
const LinearizabilityVsSerializability: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={520} y={320} w={660} h={95} tone="teal" label="Linearizability" labelSize={26} at={cue(1, 0.1)} />
      <Card
        x={520}
        y={465}
        w={660}
        h={130}
        variant="outline"
        tone="teal"
        icon={KeyRound}
        label="Single object / key"
        sub="Scope"
        labelSize={23}
        at={cue(1, 0.5)}
      />
      <Card
        x={520}
        y={635}
        w={660}
        h={135}
        variant="outline"
        tone="teal"
        icon={Clock}
        label="Real-time recency"
        sub="Wall-clock real time required: YES"
        labelSize={23}
        at={cue(1, 1.1)}
        badge={{ kind: 'check', at: cue(1, 1.8) }}
      />

      <Card x={1400} y={320} w={660} h={95} tone="blue" label="Serializability" labelSize={26} at={cue(2, 0.1)} />
      <Card
        x={1400}
        y={465}
        w={660}
        h={130}
        variant="outline"
        tone="blue"
        icon={Layers}
        label="Multi-object transactions"
        sub="Isolation guarantee"
        labelSize={23}
        at={cue(2, 0.6)}
      />
      <Card
        x={1400}
        y={635}
        w={660}
        h={135}
        variant="outline"
        tone="blue"
        icon={Database}
        label="Some serial order"
        sub="Behaves as if run one at a time"
        labelSize={23}
        at={cue(3, 0.2)}
      />
      <Chip x={960} y={830} text="Recency guarantee vs isolation guarantee" tone="slate" at={cue(0, 0.5)} />
    </>
  );
};

// 9. Strict serializability combines both multi-object serializability and real-time recency.
const StrictSerializability: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[520, 505]} to={[820, 670]} at={cue(3, 0.1)} tone="teal" arrow />
      <Link from={[1400, 505]} to={[1100, 670]} at={cue(3, 0.1)} tone="blue" arrow />
      <Card
        x={520}
        y={420}
        w={580}
        h={170}
        variant="outline"
        tone="blue"
        icon={Layers}
        label="Serializability"
        sub="Any valid serial order · no real-time clock"
        labelSize={24}
        at={cue(0, 0.2)}
      />
      <Card
        x={1400}
        y={420}
        w={580}
        h={170}
        variant="outline"
        tone="teal"
        icon={Clock}
        label="Linearizability"
        sub="Wall-clock real-time recency"
        labelSize={24}
        at={cue(2, 0.2)}
      />
      <Card
        x={960}
        y={750}
        w={780}
        h={185}
        tone="teal"
        icon={ShieldCheck}
        label="Strict serializability"
        sub="Multi-object serializability + real-time recency"
        labelSize={27}
        at={cue(4, 0.1)}
        badge={{ kind: 'check', at: cue(4, 0.6) }}
      />
    </>
  );
};

// 10. Independent properties: serial async-replica leader vs linearizable KV store.
const IndependentProperties: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[800, 420]} to={[1070, 420]} at={cue(1, 0.1)} tone="red" arrow label="Stale reads" />
      <Link from={[800, 700]} to={[1070, 700]} at={cue(4, 0.1)} tone="amber" arrow label="Multi-key" />
      <Card
        x={510}
        y={420}
        w={580}
        h={170}
        variant="outline"
        tone="blue"
        icon={Database}
        label="Leader + async replicas"
        sub="Transactions serial on leader"
        labelSize={23}
        at={cue(0, 0.2)}
      />
      <Card
        x={1390}
        y={420}
        w={640}
        h={170}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="Not linearizable"
        sub="Follower lag violates recency"
        labelSize={24}
        at={cue(1, 0.3)}
        badge={{ kind: 'x', at: cue(2, 0.2) }}
      />
      <Card
        x={510}
        y={700}
        w={580}
        h={170}
        variant="outline"
        tone="teal"
        icon={KeyRound}
        label="Linearizable KV store"
        sub="Single-key real-time recency"
        labelSize={23}
        at={cue(3, 0.2)}
      />
      <Card
        x={1390}
        y={700}
        w={640}
        h={170}
        variant="outline"
        tone="amber"
        icon={Layers}
        label="Needs transactions"
        sub="Does not stop multi-key races alone"
        labelSize={24}
        at={cue(4, 0.2)}
        badge={{ kind: 'warn', at: cue(4, 1.0) }}
      />
    </>
  );
};

// 11. Myth vs fact: reserve linearizability for critical checks, not everything.
const MythVsFact: FC = () => {
  const { cue } = useScene();
  const uses = [
    { x: 380, label: 'Leader election', sub: 'Single active primary', icon: Crown, at: cue(4, 0.2) },
    { x: 960, label: 'Unique username / email', sub: 'Claim once globally', icon: UserCheck, at: cue(4, 1.2) },
    { x: 1540, label: 'Strict lock / inventory', sub: 'Prevent overselling', icon: Lock, at: cue(5, 0.1) },
  ];
  return (
    <>
      <Label x={960} y={255} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={338}
        w={860}
        h={98}
        variant="outline"
        tone="slate"
        label="“Make every read & write linearizable”"
        labelSize={24}
        at={cue(0, 0.3)}
        strikeAt={cue(2, 0.1)}
      />
      <Chip x={960} y={468} text="Raft coordination · rejects requests during partition" tone="amber" at={cue(2, 0.5)} />
      {uses.map((u) => (
        <Card
          key={u.label}
          x={u.x}
          y={690}
          w={490}
          h={180}
          variant="outline"
          tone="green"
          icon={u.icon}
          label={u.label}
          sub={u.sub}
          labelSize={23}
          at={u.at}
          badge={{ kind: 'check', at: u.at + 10 }}
        />
      ))}
    </>
  );
};

// 12. Common mistakes: async read replicas and linearizable views/feeds/reviews.
const CommonMistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    {
      y: 445,
      bad: 'PostgreSQL + async replicas',
      fix: '5 ms lag lets reader see older value',
      icon: Database,
      at: cue(0, 0.2),
      xAt: cue(0, 1.0),
      fixAt: cue(1, 0.2),
    },
    {
      y: 705,
      bad: 'Linearizable views / feeds / reviews',
      fix: 'Quorum latency hurts p99 speed',
      icon: Activity,
      at: cue(2, 0.2),
      xAt: cue(2, 1.0),
      fixAt: cue(3, 0.2),
    },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[790, r.y]} to={[970, r.y]} at={r.fixAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card
          key={r.bad}
          x={500}
          y={r.y}
          w={580}
          h={175}
          variant="outline"
          tone="red"
          icon={r.icon}
          label={r.bad}
          labelSize={23}
          at={r.at}
          badge={{ kind: 'x', at: r.xAt }}
        />
      ))}
      {rows.map((r) => (
        <Card key={r.fix} x={1360} y={r.y} w={760} h={175} variant="outline" tone="amber" label={r.fix} labelSize={24} at={r.fixAt} />
      ))}
    </>
  );
};

// 13. Close: recap + next lesson 10.2.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['Single-copy real-time recency', 'Recency != transaction isolation', 'Reserve for leaders, uniqueness, locks'];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.2 + i * 0.5), 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 440,
              top: 325 + i * 92,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 33,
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
      <Card
        x={960}
        y={785}
        w={1140}
        h={140}
        variant="outline"
        icon={ArrowRight}
        label="Next · 10.2 Eventual, causal and client-centric consistency"
        labelSize={24}
        at={cue(1, 0.4)}
      />
      <Label x={960} y={930} size={26} font="mono" tone="slate" at={cue(2, 0.1)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: single atomic store serving consistent 0 to readers. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1525, 360]} to={[1525, 455]} at={-1} tone="teal" arrow />
    <Link from={[1460, 610]} to={[1370, 710]} at={-1} tone="green" arrow />
    <Link from={[1590, 610]} to={[1680, 710]} at={-1} tone="green" arrow />
    <Card x={1525} y={300} w={440} h={120} tone="blue" icon={ShoppingCart} label="Checkout A · Set 0" labelSize={22} at={-1} />
    <Card x={1525} y={530} w={500} h={155} tone="teal" icon={Database} label="Linearizable store" sub="Single copy · stock = 0" labelSize={24} at={-1} />
    <Card x={1370} y={775} w={250} h={120} variant="outline" tone="green" label="Reader B: 0" labelSize={21} at={-1} badge={{ kind: 'check', at: -1 }} />
    <Card x={1680} y={775} w={250} h={120} variant="outline" tone="green" label="Reader C: 0" labelSize={21} at={-1} badge={{ kind: 'check', at: -1 }} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 10.1', title: '==Linearizability== and strong consistency', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 15.2 },
  { Scene: SingleCopyIllusion, still: 10.0 },
  { Scene: RecencyRule, still: 12.4 },
  { Scene: CheckoutWritesZero, still: 13.8 },
  { Scene: ReaderBAfterT1, still: 11.3 },
  { Scene: ReaderCAfterB, still: 12.2 },
  { Scene: EvenReadsCoordinate, still: 10.5 },
  { Scene: LinearizabilityVsSerializability, still: 19.5 },
  { Scene: StrictSerializability, still: 13.9 },
  { Scene: IndependentProperties, still: 18.8 },
  { Scene: MythVsFact, still: 20.2 },
  { Scene: CommonMistakes, still: 18.6 },
  { Scene: Close, still: 12.4 },
];
