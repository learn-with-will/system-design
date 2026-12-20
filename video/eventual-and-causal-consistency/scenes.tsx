// Scenes for lesson 10.2, "Eventual, causal and client-centric consistency". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Check,
  Clock,
  Database,
  FileCode2,
  Gauge,
  GitBranch,
  Globe,
  MessageSquare,
  Network,
  Server,
  ShieldCheck,
  Shuffle,
  TriangleAlert,
  UserCheck,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: causal and client-centric sit between linearizability and pure eventual.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[530, 530]} to={[730, 420]} at={cue(2, 0.0)} tone="teal" />
      <Link from={[530, 530]} to={[730, 640]} at={cue(2, 0.1)} tone="teal" />
      <Link from={[1190, 420]} to={[1390, 530]} at={cue(2, 0.2)} tone="amber" />
      <Link from={[1190, 640]} to={[1390, 530]} at={cue(2, 0.3)} tone="amber" />
      <Card
        x={330}
        y={530}
        w={400}
        h={185}
        variant="outline"
        tone="slate"
        label="Linearizability"
        sub="Slow · blocks on partition"
        labelSize={23}
        at={cue(0, 0.1)}
      />
      <Card
        x={960}
        y={420}
        w={460}
        h={165}
        tone="teal"
        icon={GitBranch}
        label="Causal"
        sub="Preserves A → B"
        labelSize={25}
        at={cue(2, 0.1)}
      />
      <Card
        x={960}
        y={640}
        w={460}
        h={165}
        tone="teal"
        icon={UserCheck}
        label="Client-centric"
        sub="Coherent user sessions"
        labelSize={25}
        at={cue(2, 0.6)}
      />
      <Card
        x={1590}
        y={530}
        w={400}
        h={185}
        variant="outline"
        tone="amber"
        label="Pure eventual"
        sub="Fast · raw reads look broken"
        labelSize={23}
        at={cue(1, 0.1)}
      />
      <Chip x={960} y={845} text="Middle ground: fast, available, intuitive" tone="teal" at={cue(2, 1.3)} />
    </>
  );
};

// 2. Eventual consistency defined: replicas converge when updates stop, no strict time bound.
const EventualDefined: FC = () => {
  const { cue } = useScene();
  const replicas = [
    { x: 420, label: 'Replica A', at: cue(1, 0.1) },
    { x: 960, label: 'Replica B', at: cue(1, 0.3) },
    { x: 1500, label: 'Replica C', at: cue(1, 0.5) },
  ];
  return (
    <>
      {replicas.map((r) => (
        <Link key={r.label} from={[960, 415]} to={[r.x, 535]} at={cue(1, 0.0)} tone="green" arrow packetEvery={22} packetDur={16} />
      ))}
      <Card
        x={960}
        y={340}
        w={560}
        h={150}
        tone="teal"
        icon={Database}
        label="No new updates arrive"
        sub="Async convergence across replicas"
        labelSize={24}
        at={cue(0, 0.2)}
      />
      {replicas.map((r, i) => (
        <Card
          key={r.label}
          x={r.x}
          y={625}
          w={390}
          h={175}
          variant="outline"
          tone="green"
          icon={Server}
          label={r.label}
          sub="Same value"
          labelSize={24}
          at={r.at}
          badge={{ kind: 'check', at: cue(1, 1.0 + i * 0.2) }}
        />
      ))}
      <Chip x={960} y={830} text="No strict bound on convergence time" tone="amber" at={cue(2, 0.2)} />
    </>
  );
};

// 3. Convergence speed: healthy ms vs network cut / queue backlog minutes.
const ConvergenceSpeed: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[710, 420]} to={[1070, 420]} at={cue(1, 0.2)} tone="green" arrow packetEvery={16} packetDur={14} />
      <Link from={[710, 700]} to={[1070, 700]} at={cue(2, 0.3)} tone="amber" dashed />
      <Card
        x={460}
        y={420}
        w={500}
        h={175}
        tone="green"
        icon={Zap}
        label="Healthy data centers"
        sub="Gossip / async replication"
        labelSize={24}
        at={cue(0, 0.2)}
      />
      <Card
        x={1400}
        y={420}
        w={640}
        h={175}
        variant="outline"
        tone="green"
        icon={Clock}
        label="Tens–hundreds of ms"
        sub="Typical convergence"
        labelSize={25}
        at={cue(1, 0.4)}
        badge={{ kind: 'check', at: cue(1, 1.2) }}
      />
      <Card
        x={460}
        y={700}
        w={500}
        h={175}
        variant="outline"
        tone="amber"
        icon={TriangleAlert}
        label="Network cut / backlog"
        sub="Partition or heavy queue"
        labelSize={24}
        at={cue(2, 0.1)}
      />
      <Card
        x={1400}
        y={700}
        w={640}
        h={175}
        variant="outline"
        tone="amber"
        icon={Clock}
        label="Can stretch to minutes"
        sub="Eventually has no deadline"
        labelSize={25}
        at={cue(2, 0.6)}
        badge={{ kind: 'warn', at: cue(2, 1.2) }}
      />
    </>
  );
};

// 4. Cloud cost & right fits: DynamoDB 0.5 vs 1.0 RCU, view counts, rankings, recommendations.
const CloudCostAndFits: FC = () => {
  const { cue } = useScene();
  const fits = [
    { x: 430, text: 'View counts' },
    { x: 960, text: 'Bestseller rankings' },
    { x: 1490, text: 'Recommendations' },
  ];
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        AWS DynamoDB · per-query choice
      </Label>
      <Card
        x={540}
        y={455}
        w={580}
        h={215}
        tone="green"
        icon={Gauge}
        label="Eventual read · 0.5 RCU"
        sub="Half cost · often lower p99 latency"
        labelSize={25}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(1, 1.2) }}
      />
      <Card
        x={1380}
        y={455}
        w={580}
        h={215}
        variant="outline"
        tone="slate"
        icon={Database}
        label="Strong read · 1.0 RCU"
        sub="Full Read Capacity Unit"
        labelSize={25}
        at={cue(2, 0.2)}
      />
      {fits.map((f, i) => (
        <Chip key={f.text} x={f.x} y={745} text={f.text} tone="teal" at={cue(3, 0.3 + i * 0.4)} />
      ))}
    </>
  );
};

// 5. Causal consistency defined: happens-before A -> B vs unrelated concurrent events.
const CausalDefined: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={520} y={340} w={660} h={105} tone="teal" label="Causal chain: A → B" labelSize={26} at={cue(1, 0.1)} />
      <Card
        x={520}
        y={540}
        w={660}
        h={210}
        variant="outline"
        tone="green"
        icon={Check}
        label="Every node sees A before B"
        sub="Leslie Lamport's happens-before relation"
        labelSize={24}
        at={cue(1, 0.6)}
        badge={{ kind: 'check', at: cue(1, 1.5) }}
      />
      <Card x={1400} y={340} w={660} h={105} tone="blue" label="Unrelated concurrent" labelSize={26} at={cue(2, 0.1)} />
      <Card
        x={1400}
        y={540}
        w={660}
        h={210}
        variant="outline"
        tone="blue"
        icon={Shuffle}
        label="Different order per node"
        sub="No global coordination needed"
        labelSize={24}
        at={cue(2, 0.5)}
      />
      <Chip x={960} y={805} text="Cause-and-effect order preserved everywhere" tone="teal" at={cue(0, 0.4)} />
    </>
  );
};

// 6. Causal example: BookShelf Q&A msg_901 -> msg_902 vs Tokyo & Berlin shoppers.
const CausalExample: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[570, 420]} to={[760, 420]} at={cue(0, 0.8)} tone="teal" arrow label="Causes" />
      <Link from={[1160, 420]} to={[1340, 420]} at={cue(1, 0.1)} tone="green" arrow />
      <Link from={[760, 715]} to={[1160, 715]} at={cue(2, 0.4)} tone="slate" dashed label="No causal link · no global clock" />
      <Card
        x={370}
        y={420}
        w={400}
        h={165}
        tone="teal"
        icon={MessageSquare}
        label="msg_901 (Question)"
        sub="Author posts Q&A"
        labelSize={22}
        at={cue(0, 0.2)}
      />
      <Card
        x={960}
        y={420}
        w={400}
        h={165}
        tone="teal"
        icon={MessageSquare}
        label="msg_902 (Reply)"
        sub="Depends on 901"
        labelSize={22}
        at={cue(0, 1.2)}
      />
      <Card
        x={1550}
        y={420}
        w={420}
        h={165}
        variant="outline"
        tone="green"
        label="901 then 902"
        sub="Never reply before question"
        labelSize={23}
        at={cue(1, 0.3)}
        badge={{ kind: 'check', at: cue(1, 1.0) }}
      />
      <Card
        x={540}
        y={715}
        w={440}
        h={160}
        variant="outline"
        tone="blue"
        icon={Globe}
        label="Tokyo shopper"
        sub="Updates shipping address"
        labelSize={22}
        at={cue(2, 0.1)}
      />
      <Card
        x={1380}
        y={715}
        w={440}
        h={160}
        variant="outline"
        tone="blue"
        icon={Globe}
        label="Berlin shopper"
        sub="Updates shipping address"
        labelSize={22}
        at={cue(2, 0.2)}
      />
    </>
  );
};

// 7. Strongest model available during network partitions.
const StrongestAvailable: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={295} text="Network partition splits cluster" tone="amber" at={cue(2, 0.1)} />
      <Link from={[690, 520]} to={[1230, 520]} at={cue(2, 0.2)} tone="red" dashed label="Partition cut" />
      <Card
        x={480}
        y={520}
        w={420}
        h={190}
        variant="outline"
        tone="green"
        icon={Server}
        label="Region A"
        sub="Accepts reads & writes"
        labelSize={24}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.4) }}
      />
      <Card
        x={1440}
        y={520}
        w={420}
        h={190}
        variant="outline"
        tone="green"
        icon={Server}
        label="Region B"
        sub="Accepts reads & writes"
        labelSize={24}
        at={cue(1, 0.3)}
        badge={{ kind: 'check', at: cue(2, 0.5) }}
      />
      <Chip x={960} y={790} text="Causal: strongest model available under partition" tone="green" at={cue(1, 0.6)} />
    </>
  );
};

// 8. Version vectors: logical counters per node prevent floating answers.
const VersionVectors: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={285} caps size={20} tone="slate" at={cue(0, 0.2)}>
        Version vectors · logical counters per node
      </Label>
      <Link from={[730, 525]} to={[1050, 525]} at={cue(1, 0.6)} tone="amber" arrow label="Version vector" packetEvery={22} packetDur={16} />
      <Card
        x={450}
        y={525}
        w={560}
        h={215}
        tone="teal"
        icon={FileCode2}
        label="msg_902 · caused_by: msg_901"
        sub="node_us: 4 · node_eu: 2 · node_ap: 0"
        labelSize={22}
        at={cue(1, 0.1)}
      />
      <Card
        x={1400}
        y={525}
        w={700}
        h={215}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Replica holds back msg_902"
        sub="Waits until node_us: 4 is applied"
        labelSize={24}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.2) }}
      />
      <Chip x={960} y={790} text="No floating answer without its question" tone="green" at={cue(3, 0.1)} />
    </>
  );
};

// 9. Four client-centric (session) guarantees for one user.
const FourSessionGuarantees: FC = () => {
  const { cue } = useScene();
  const items = [
    { x: 560, y: 410, label: 'Read-your-writes', sub: 'See the review I just submitted', tone: 'teal' as const, at: cue(2, 0.0) },
    { x: 1360, y: 410, label: 'Monotonic reads', sub: 'Seen items never disappear', tone: 'blue' as const, at: cue(2, 0.5) },
    { x: 560, y: 645, label: 'Monotonic writes', sub: 'Updates apply in click order', tone: 'green' as const, at: cue(2, 1.0) },
    { x: 1360, y: 645, label: 'Writes-follow-reads', sub: 'Reply appears after comment', tone: 'amber' as const, at: cue(2, 1.5) },
  ];
  return (
    <>
      {items.map((item) => (
        <Card
          key={item.label}
          x={item.x}
          y={item.y}
          w={660}
          h={175}
          variant="outline"
          tone={item.tone}
          icon={UserCheck}
          label={item.label}
          sub={item.sub}
          labelSize={24}
          at={item.at}
        />
      ))}
      <Chip x={960} y={845} text="Coherent experience for one user session" tone="teal" at={cue(0, 0.3)} />
    </>
  );
};

// 10. How BookShelf enforces the four session guarantees.
const EnforcingSession: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 325, name: 'Read-your-writes', how: 'Route to leader 5s or pass version token', tone: 'teal' as const, at: cue(1, 0.1) },
    { y: 480, name: 'Monotonic reads', how: 'Pin user_id to one read replica', tone: 'blue' as const, at: cue(2, 0.1) },
    { y: 635, name: 'Monotonic writes', how: 'Serialize writes via 1 leader / partition', tone: 'green' as const, at: cue(2, 1.2) },
    { y: 790, name: 'Writes-follow-reads', how: 'Attach read version token to write', tone: 'amber' as const, at: cue(3, 0.1) },
  ];
  return (
    <>
      {rows.map((r) => (
        <Link key={r.name} from={[770, r.y]} to={[1000, r.y]} at={r.at} tone={r.tone} arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.name} x={500} y={r.y} w={540} h={120} tone={r.tone} label={r.name} labelSize={22} at={r.at} />
      ))}
      {rows.map((r) => (
        <Card
          key={r.how}
          x={1380}
          y={r.y}
          w={760}
          h={120}
          variant="outline"
          tone={r.tone}
          label={r.how}
          labelSize={21}
          at={r.at + 6}
          badge={{ kind: 'check', at: r.at + 14 }}
        />
      ))}
    </>
  );
};

// 11. Version token flow (WAL minLsn) keeps reads off the leader.
const VersionTokenFlow: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[540, 505]} to={[760, 505]} at={cue(1, 0.0)} tone="teal" arrow label="minLsn" packetAt={cue(1, 0.3)} packetDur={24} />
      <Link from={[1160, 505]} to={[1380, 505]} at={cue(2, 0.1)} tone="green" arrow label="LSN ≥ minLsn" packetEvery={22} packetDur={16} />
      <Card
        x={350}
        y={505}
        w={380}
        h={185}
        tone="blue"
        icon={FileCode2}
        label="POST /reviews"
        sub="Commits on leader"
        labelSize={23}
        at={cue(0, 0.2)}
      />
      <Card
        x={960}
        y={505}
        w={400}
        h={185}
        tone="teal"
        icon={Network}
        label="Router · X-Min-Lsn"
        sub="WAL position token"
        labelSize={23}
        at={cue(1, 0.2)}
      />
      <Card
        x={1580}
        y={505}
        w={400}
        h={185}
        variant="outline"
        tone="green"
        icon={Database}
        label="Caught-up follower"
        sub="Serves follow-up read"
        labelSize={23}
        at={cue(2, 0.3)}
        badge={{ kind: 'check', at: cue(2, 1.0) }}
      />
      <Chip x={960} y={770} text="Read-your-writes while keeping reads off the leader" tone="green" at={cue(2, 0.8)} />
    </>
  );
};

// 12. Myth vs fact: session guarantees apply to one user's session, not everyone globally.
const MythVsFact: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={255} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={340}
        w={780}
        h={100}
        variant="outline"
        tone="slate"
        label="“Globally consistent for everyone”"
        labelSize={24}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.1)}
      />
      <Card
        x={540}
        y={610}
        w={580}
        h={225}
        tone="green"
        icon={UserCheck}
        label="Maya's session"
        sub="Sees her new review immediately"
        labelSize={25}
        at={cue(1, 0.4)}
        badge={{ kind: 'check', at: cue(1, 1.2) }}
      />
      <Card
        x={1380}
        y={610}
        w={600}
        h={225}
        variant="outline"
        tone="blue"
        icon={Globe}
        label="Tokyo reader"
        sub="Sees it 200 ms later · fine for reviews"
        labelSize={25}
        at={cue(2, 0.2)}
      />
    </>
  );
};

// 13. Common mistakes: inventory eventual, causal on unrelated edits, per-device vectors.
const CommonMistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    {
      y: 365,
      bad: 'Eventual for inventory / payments',
      why: 'Two regions can oversell last book',
      icon: Database,
      at: cue(0, 0.2),
      xAt: cue(0, 0.9),
      whyAt: cue(1, 0.1),
    },
    {
      y: 555,
      bad: 'Causal for unrelated concurrent edits',
      why: 'Still needs conflict resolution',
      icon: Shuffle,
      at: cue(2, 0.1),
      xAt: cue(2, 0.8),
      whyAt: cue(2, 1.2),
    },
    {
      y: 745,
      bad: 'Version vectors per mobile device',
      why: 'Track per server node, not ephemeral clients',
      icon: Server,
      at: cue(3, 0.1),
      xAt: cue(3, 0.8),
      whyAt: cue(3, 1.2),
    },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[810, r.y]} to={[980, r.y]} at={r.whyAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card
          key={r.bad}
          x={500}
          y={r.y}
          w={620}
          h={145}
          variant="outline"
          tone="red"
          icon={r.icon}
          label={r.bad}
          labelSize={21}
          at={r.at}
          badge={{ kind: 'x', at: r.xAt }}
        />
      ))}
      {rows.map((r) => (
        <Card key={r.why} x={1360} y={r.y} w={760} h={145} variant="outline" tone="amber" label={r.why} labelSize={22} at={r.whyAt} />
      ))}
    </>
  );
};

// 14. Close: recap + next lesson 10.3 The CAP theorem.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['Eventual: fast & available', 'Causal: order preserved under partitions', 'Session guarantees: coherent per user'];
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
      <Card x={960} y={785} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 10.3 The CAP theorem" labelSize={25} at={cue(2, 0.2)} />
      <Label x={960} y={930} size={26} font="mono" tone="slate" at={cue(3, 0.1)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: eventual, causal (A -> B), and session token tiers. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1525, 370]} to={[1525, 455]} at={-1} tone="teal" arrow />
    <Link from={[1525, 610]} to={[1525, 695]} at={-1} tone="green" arrow />
    <Card x={1525} y={305} w={480} h={130} variant="outline" tone="blue" icon={Clock} label="Eventual" sub="Fast · async converge" labelSize={23} at={-1} />
    <Card
      x={1525}
      y={535}
      w={500}
      h={155}
      tone="teal"
      icon={GitBranch}
      label="Causal (A → B)"
      sub="Available under partition"
      labelSize={25}
      at={-1}
      badge={{ kind: 'check', at: -1 }}
    />
    <Card
      x={1525}
      y={770}
      w={480}
      h={140}
      variant="outline"
      tone="green"
      icon={UserCheck}
      label="Session token"
      sub="Read-your-writes · minLsn"
      labelSize={23}
      at={-1}
    />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 10.2', title: 'Eventual, ==causal== and client-centric', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 15.6 },
  { Scene: EventualDefined, still: 11.4 },
  { Scene: ConvergenceSpeed, still: 12.0 },
  { Scene: CloudCostAndFits, still: 14.5 },
  { Scene: CausalDefined, still: 14.0 },
  { Scene: CausalExample, still: 14.4 },
  { Scene: StrongestAvailable, still: 9.3 },
  { Scene: VersionVectors, still: 17.6 },
  { Scene: FourSessionGuarantees, still: 10.4 },
  { Scene: EnforcingSession, still: 13.2 },
  { Scene: VersionTokenFlow, still: 11.1 },
  { Scene: MythVsFact, still: 13.8 },
  { Scene: CommonMistakes, still: 15.5 },
  { Scene: Close, still: 13.0 },
];
