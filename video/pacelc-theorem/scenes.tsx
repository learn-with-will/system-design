// Scenes for lesson 10.4, "The PACELC theorem". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Database,
  Gauge,
  GitBranch,
  Globe,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  TriangleAlert,
  Unlink,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, ease, useScene, useTheme, type Colour, type SceneDef, type ThumbnailDef } from '@engine';

/* -------------------------------------------------------------- helpers */

type DbClassProps = {
  header: string;
  pLabel: string;
  pSub: string;
  pTone: Colour;
  eLabel: string;
  eSub: string;
  eTone: Colour;
  chip: string;
  pAt: number;
  eAt: number;
  chipAt: number;
};

/** Shared two-branch PACELC classification card layout for real databases (scenes 5-9). */
const DbClassification: FC<DbClassProps> = ({
  header,
  pLabel,
  pSub,
  pTone,
  eLabel,
  eSub,
  eTone,
  chip,
  pAt,
  eAt,
  chipAt,
}) => (
  <>
    <Label x={960} y={265} caps size={22} tone="slate" at={pAt - 6}>
      {header}
    </Label>
    <Card
      x={540}
      y={510}
      w={620}
      h={230}
      tone={pTone}
      icon={Unlink}
      label={pLabel}
      sub={pSub}
      labelSize={25}
      at={pAt}
    />
    <Card
      x={1380}
      y={510}
      w={620}
      h={230}
      variant="outline"
      tone={eTone}
      icon={Gauge}
      label={eLabel}
      sub={eSub}
      labelSize={25}
      at={eAt}
      badge={{ kind: 'check', at: eAt + 14 }}
    />
    <Chip x={960} y={775} text={chip} tone="teal" at={chipAt} />
  </>
);

/* --------------------------------------------------------------- scenes */

// 1. Hook: partitions are rare (99.9% healthy); PACELC (Abadi, 2012) captures everyday Latency vs Consistency.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[640, 480]} to={[760, 480]} at={cue(1, 0.0)} tone="teal" arrow />
      <Link from={[1160, 480]} to={[1280, 480]} at={cue(2, 0.0)} tone="blue" arrow />
      <Card
        x={420}
        y={480}
        w={440}
        h={195}
        variant="outline"
        tone="amber"
        icon={Clock}
        label="Partitions rare"
        sub="99.9% healthy operation"
        labelSize={24}
        at={cue(0, 0.2)}
      />
      <Card
        x={960}
        y={480}
        w={400}
        h={195}
        tone="teal"
        icon={GitBranch}
        label="PACELC"
        sub="Daniel Abadi · Yale 2012"
        labelSize={25}
        at={cue(1, 0.1)}
      />
      <Card
        x={1500}
        y={480}
        w={440}
        h={195}
        variant="outline"
        tone="blue"
        icon={Gauge}
        label="Latency vs Consistency"
        sub="Paid every healthy day"
        labelSize={23}
        at={cue(2, 0.1)}
      />
      <Chip x={960} y={760} text="Strongly consistent stores stay noticeably slower" tone="teal" at={cue(5, 0.1)} />
    </>
  );
};

// 2. The PACELC rule: If Partition -> Availability vs Consistency; Else -> Latency vs Consistency.
const TheRule: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[540, 490]} to={[740, 405]} at={cue(1, 0.0)} tone="amber" arrow />
      <Link from={[1300, 405]} to={[1440, 405]} at={cue(1, 0.4)} tone="amber" arrow />
      <Link from={[540, 580]} to={[740, 680]} at={cue(2, 0.0)} tone="blue" arrow />
      <Link from={[1300, 680]} to={[1440, 680]} at={cue(2, 0.4)} tone="blue" arrow />
      <Card
        x={360}
        y={535}
        w={360}
        h={185}
        tone="teal"
        icon={GitBranch}
        label="PACELC"
        sub="Two operating regimes"
        labelSize={25}
        at={cue(0, 0.1)}
      />
      <Card
        x={1020}
        y={405}
        w={560}
        h={170}
        variant="outline"
        tone="amber"
        icon={Unlink}
        label="If Partition (P)"
        sub="Trade Availability vs Consistency"
        labelSize={24}
        at={cue(1, 0.1)}
      />
      <Card x={1610} y={405} w={340} h={170} tone="amber" label="PA vs PC" sub="CAP regime" labelSize={25} at={cue(1, 0.6)} />
      <Card
        x={1020}
        y={680}
        w={560}
        h={170}
        variant="outline"
        tone="blue"
        icon={Gauge}
        label="Else · Normal (E)"
        sub="Trade Latency vs Consistency"
        labelSize={24}
        at={cue(2, 0.1)}
      />
      <Card x={1610} y={680} w={340} h={170} tone="blue" label="EL vs EC" sub="Everyday regime" labelSize={25} at={cue(2, 0.6)} />
    </>
  );
};

// 3. If Partition branch: PA stays available (stale risk) vs PC stays consistent (reject isolated).
const IfPartitionBranch: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        When a partition (P) happens
      </Label>
      <Link from={[700, 425]} to={[900, 425]} at={cue(1, 0.2)} tone="green" arrow />
      <Link from={[700, 695]} to={[900, 695]} at={cue(2, 0.2)} tone="blue" arrow />
      <Card
        x={470}
        y={425}
        w={460}
        h={175}
        tone="green"
        icon={Zap}
        label="PA · Stay available"
        sub="Serve every request"
        labelSize={24}
        at={cue(1, 0.0)}
      />
      <Card
        x={1300}
        y={425}
        w={800}
        h={175}
        variant="outline"
        tone="green"
        label="Accept local reads & writes"
        sub="Stale risk across split sides"
        labelSize={24}
        at={cue(1, 0.4)}
        badge={{ kind: 'warn', at: cue(1, 1.5) }}
      />
      <Card
        x={470}
        y={695}
        w={460}
        h={175}
        tone="blue"
        icon={ShieldCheck}
        label="PC · Stay consistent"
        sub="Protect linearizability"
        labelSize={24}
        at={cue(2, 0.0)}
      />
      <Card
        x={1300}
        y={695}
        w={800}
        h={175}
        variant="outline"
        tone="blue"
        label="Reject isolated requests"
        sub="Refuse unverified writes or reads"
        labelSize={24}
        at={cue(2, 0.4)}
        badge={{ kind: 'check', at: cue(2, 1.5) }}
      />
    </>
  );
};

// 4. Why Else exists: healthy cross-node round trips vs replying locally with async catch-up.
const WhyElseExists: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.2)}>
        Healthy network · Else (E) branch
      </Label>
      <Link
        from={[560, 425]}
        to={[920, 425]}
        at={cue(2, 0.2)}
        tone="blue"
        arrow
        label="Cross-node round trips"
        packetEvery={24}
        packetDur={18}
      />
      <Link
        from={[560, 700]}
        to={[920, 700]}
        at={cue(4, 0.2)}
        tone="green"
        arrow
        label="Instant local reply"
        packetEvery={16}
        packetDur={12}
      />
      <Card
        x={380}
        y={425}
        w={360}
        h={170}
        tone="blue"
        icon={Database}
        label="EC · Strict sync"
        sub="Wait before confirm"
        labelSize={23}
        at={cue(2, 0.0)}
      />
      <Card
        x={1330}
        y={425}
        w={820}
        h={170}
        variant="outline"
        tone="blue"
        icon={Globe}
        label="Wait for quorum / sync replica"
        sub="Strict consistency adds round-trip latency"
        labelSize={24}
        at={cue(3, 0.1)}
      />
      <Card
        x={380}
        y={700}
        w={360}
        h={170}
        tone="green"
        icon={Zap}
        label="EL · Local node"
        sub="Reply immediately"
        labelSize={23}
        at={cue(4, 0.0)}
      />
      <Card
        x={1330}
        y={700}
        w={820}
        h={170}
        variant="outline"
        tone="amber"
        icon={Clock}
        label="Cuts latency dramatically"
        sub="Background replication catches up (briefly stale)"
        labelSize={24}
        at={cue(5, 0.1)}
        badge={{ kind: 'check', at: cue(5, 1.0) }}
      />
    </>
  );
};

// 5. Apache Cassandra: PA / EL.
const Cassandra: FC = () => {
  const { cue } = useScene();
  return (
    <DbClassification
      header="Apache Cassandra · PA / EL"
      pLabel="Partition (P): PA"
      pSub="Accepts local reads & writes"
      pTone="green"
      eLabel="Else (E): EL"
      eSub="Low latency · async replication"
      eTone="blue"
      chip="Tunable per query"
      pAt={cue(2, 0.1)}
      eAt={cue(3, 0.2)}
      chipAt={cue(4, 0.2)}
    />
  );
};

// 6. AWS DynamoDB: PA / EL (default).
const DynamoDB: FC = () => {
  const { cue } = useScene();
  return (
    <DbClassification
      header="AWS DynamoDB · PA / EL (default)"
      pLabel="Partition (P): PA"
      pSub="High availability"
      pTone="green"
      eLabel="Else (E): EL default"
      eSub="Fast eventual reads"
      eTone="blue"
      chip="Optional strong reads (EC)"
      pAt={cue(1, 0.1)}
      eAt={cue(2, 0.1)}
      chipAt={cue(3, 0.1)}
    />
  );
};

// 7. Google Spanner: PC / EC.
const Spanner: FC = () => {
  const { cue } = useScene();
  return (
    <DbClassification
      header="Google Spanner · PC / EC"
      pLabel="Partition (P): PC"
      pSub="Refuses writes without Paxos quorum"
      pTone="blue"
      eLabel="Else (E): EC"
      eSub="Consensus + TrueTime commit-wait"
      eTone="amber"
      chip="Strong consistency everywhere"
      pAt={cue(1, 0.1)}
      eAt={cue(3, 0.1)}
      chipAt={cue(3, 1.4)}
    />
  );
};

// 8. MongoDB: PC / EC (default majority).
const MongoDB: FC = () => {
  const { cue } = useScene();
  return (
    <DbClassification
      header="MongoDB · PC / EC (default majority)"
      pLabel="Partition (P): PC"
      pSub="Isolated minority cannot accept writes"
      pTone="blue"
      eLabel="Else (E): EC"
      eSub="Primary serves strong reads & writes"
      eTone="amber"
      chip="Default majority concern"
      pAt={cue(1, 0.1)}
      eAt={cue(2, 0.1)}
      chipAt={cue(2, 1.2)}
    />
  );
};

// 9. PostgreSQL with async replicas: PC / EL.
const PostgresAsync: FC = () => {
  const { cue } = useScene();
  return (
    <DbClassification
      header="PostgreSQL (async replicas) · PC / EL"
      pLabel="Partition (P): PC"
      pSub="Single leader stops split-brain writes"
      pTone="blue"
      eLabel="Else (E): EL"
      eSub="Fast writes · async followers may lag"
      eTone="green"
      chip="Shows why PACELC says more than CAP"
      pAt={cue(2, 0.1)}
      eAt={cue(3, 0.1)}
      chipAt={cue(1, 0.2)}
    />
  );
};

// 10. Myth vs fact: per-query tuning in the same store (reviews EL vs gift-card balances EC).
const MythPerQuery: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={248} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={330}
        w={840}
        h={98}
        variant="outline"
        tone="slate"
        label="“PACELC behavior is frozen globally”"
        labelSize={24}
        at={cue(0, 0.3)}
        strikeAt={cue(2, 0.0)}
      />
      <Card
        x={540}
        y={585}
        w={600}
        h={220}
        tone="green"
        icon={BookOpen}
        label="Book reviews · EL"
        sub="ConsistentRead = false · fast, half cost"
        labelSize={24}
        at={cue(3, 0.0)}
        badge={{ kind: 'check', at: cue(3, 1.0) }}
      />
      <Card
        x={1380}
        y={585}
        w={600}
        h={220}
        variant="outline"
        tone="amber"
        icon={ShieldCheck}
        label="Gift-card balances · EC"
        sub="ConsistentRead = true · strong read"
        labelSize={24}
        at={cue(4, 0.0)}
        badge={{ kind: 'check', at: cue(4, 1.0) }}
      />
      <Chip x={960} y={810} text="Tune consistency per query in the same store" tone="teal" icon={SlidersHorizontal} at={cue(2, 0.3)} />
    </>
  );
};

// 11. Mistakes: CAP alone (p99 surprises) & expecting sub-ms global linearizability.
const MistakesCapAndPhysics: FC = () => {
  const { cue } = useScene();
  const rows = [
    {
      y: 425,
      bad: 'Evaluating with CAP alone',
      why: 'Nasty p99 latency surprises under sync replication',
      icon: Server,
      at: cue(0, 0.2),
      xAt: cue(0, 1.0),
      whyAt: cue(1, 0.1),
    },
    {
      y: 695,
      bad: 'Sub-ms global linearizability',
      why: 'Forbidden by physics · cross-region round trips',
      icon: Globe,
      at: cue(2, 0.1),
      xAt: cue(2, 1.0),
      whyAt: cue(3, 0.1),
    },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[810, r.y]} to={[970, r.y]} at={r.whyAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card
          key={r.bad}
          x={500}
          y={r.y}
          w={620}
          h={180}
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
        <Card key={r.why} x={1360} y={r.y} w={780} h={180} variant="outline" tone="amber" label={r.why} labelSize={22} at={r.whyAt} />
      ))}
    </>
  );
};

// 12. Mistake: using EC on non-critical catalog clicks wastes speed and cloud read units.
const MistakeEcClicks: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[850, 520]} to={[1070, 520]} at={cue(3, 0.0)} tone="teal" arrow />
      <Card
        x={540}
        y={520}
        w={620}
        h={235}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="EC on every catalog click"
        sub="Wastes speed & cloud read units"
        labelSize={25}
        at={cue(0, 0.2)}
        badge={{ kind: 'x', at: cue(1, 0.6) }}
      />
      <Card
        x={1380}
        y={520}
        w={620}
        h={235}
        tone="green"
        icon={Check}
        label="Pay EC only where needed"
        sub="Fast catalog · strict correctness"
        labelSize={25}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 1.0) }}
      />
    </>
  );
};

// 13. Close: recap + next Chapter 11 (11.1 Message queues and event logs).
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['If P → A or C · Else → L or C', 'PA/EL · PC/EC · PC/EL real stores', 'Tune consistency per request'];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.1 + i * 0.4), 10);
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
      <Card x={960} y={785} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 11.1 Message queues and event logs" labelSize={25} at={cue(1, 0.2)} />
      <Label x={960} y={930} size={26} font="mono" tone="slate" at={cue(2, 0.1)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: Partition (PA vs PC) and Else (EL vs EC) feeding real store tiers. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1375, 425]} to={[1445, 515]} at={-1} tone="amber" arrow />
    <Link from={[1675, 425]} to={[1605, 515]} at={-1} tone="teal" arrow />
    <Card x={1375} y={340} w={275} h={165} variant="outline" tone="amber" icon={Unlink} label="If P" sub="PA vs PC" labelSize={25} at={-1} />
    <Card x={1675} y={340} w={275} h={165} tone="teal" icon={Gauge} label="Else (E)" sub="EL vs EC" labelSize={25} at={-1} />
    <Card
      x={1525}
      y={595}
      w={575}
      h={160}
      variant="outline"
      tone="blue"
      icon={Database}
      label="PA/EL · PC/EC · PC/EL"
      sub="Latency vs Consistency"
      labelSize={25}
      at={-1}
    />
    <Chip x={1525} y={775} text="Every healthy day: L vs C" tone="green" at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 10.4', title: 'The ==PACELC== theorem', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 20.3 },
  { Scene: TheRule, still: 11.1 },
  { Scene: IfPartitionBranch, still: 11.5 },
  { Scene: WhyElseExists, still: 17.6 },
  { Scene: Cassandra, still: 14.6 },
  { Scene: DynamoDB, still: 11.6 },
  { Scene: Spanner, still: 13.2 },
  { Scene: MongoDB, still: 13.1 },
  { Scene: PostgresAsync, still: 16.9 },
  { Scene: MythPerQuery, still: 15.8 },
  { Scene: MistakesCapAndPhysics, still: 20.8 },
  { Scene: MistakeEcClicks, still: 13.8 },
  { Scene: Close, still: 12.0 },
];
