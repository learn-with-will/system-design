// Scenes for lesson 11.3, "Partitioned logs and consumer groups". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  BarChart3,
  Check,
  Clock,
  Cpu,
  Database,
  FileCode2,
  Flame,
  HardDrive,
  Hash,
  Layers,
  Package,
  Server,
  ShieldCheck,
  Terminal,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Counter, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: Holiday sale 50,000 events/sec overwhelms 1 file & 1 worker.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[640, 520]} to={[815, 520]} at={cue(2, 0.1)} tone="red" arrow packetEvery={10} packetDur={10} />
      <Link from={[1185, 520]} to={[1375, 520]} at={cue(3, 0.1)} tone="red" arrow />
      <Counter x={390} y={520} from={0} to={50000} at={cue(1, 0.1)} dur={45} label="events / sec" tone="amber" w={500} size={86} />
      <Card
        x={1000}
        y={520}
        w={370}
        h={190}
        variant="outline"
        tone="red"
        icon={HardDrive}
        label="Single partition log"
        sub="1 broker disk bottlenecks"
        labelSize={22}
        at={cue(2, 0.0)}
        alertAt={cue(2, 0.6)}
        badge={{ kind: 'warn', at: cue(2, 0.8) }}
      />
      <Card
        x={1570}
        y={520}
        w={390}
        h={190}
        variant="outline"
        tone="red"
        icon={Server}
        label="1 Consumer worker"
        sub="Falls hours behind"
        labelSize={22}
        at={cue(3, 0.0)}
        alertAt={cue(3, 0.5)}
        badge={{ kind: 'x', at: cue(3, 0.7) }}
      />
      <Chip x={1000} y={790} text="Holiday spike saturates a single file" tone="red" at={cue(2, 1.0)} />
    </>
  );
};

// 2. Topic partitions split across broker disks + replicated to followers.
const TopicPartitions: FC = () => {
  const { cue } = useScene();
  const parts = [
    { y: 315, label: 'Partition 0', sub: 'Broker 1 · + followers', at: cue(1, 0.1) },
    { y: 485, label: 'Partition 1', sub: 'Broker 2 · + followers', at: cue(1, 0.35) },
    { y: 655, label: 'Partition 2', sub: 'Broker 3 · + followers', at: cue(1, 0.6) },
    { y: 825, label: 'Partition 3', sub: 'Broker 1 · + followers', at: cue(1, 0.85) },
  ];
  return (
    <>
      {parts.map((p) => (
        <Link key={p.label} from={[560, 570]} to={[810, p.y]} at={p.at} tone="teal" arrow packetEvery={22} packetDur={14} />
      ))}
      {parts.map((p) => (
        <Link key={`${p.label}-rep`} from={[1250, p.y]} to={[1410, p.y]} at={cue(2, 0.1)} tone="green" dashed arrow />
      ))}
      <Card x={360} y={570} w={400} h={195} tone="teal" icon={Layers} label="Topic: orders.placed" sub="Split into ordered slices" labelSize={23} at={cue(0, 0.2)} />
      {parts.map((p) => (
        <Card key={p.label} x={1030} y={p.y} w={440} h={125} variant="outline" tone="blue" icon={Database} label={p.label} sub={p.sub} labelSize={21} at={p.at} />
      ))}
      <Card x={1610} y={570} w={400} h={635} variant="outline" tone="green" icon={ShieldCheck} label="Follower replicas" sub="Survive broker disk loss" labelSize={23} at={cue(2, 0.2)} badge={{ kind: 'check', at: cue(2, 0.8) }} />
    </>
  );
};

// 3. Partition keys & ordering: hash(order_id) mod N keeps per-order sequence.
const PartitionKeysOrdering: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[480, 420]} to={[760, 420]} at={cue(0, 0.5)} tone="teal" arrow label="hash(order_id) mod N" packetEvery={22} packetDur={16} />
      <Link from={[1140, 420]} to={[1320, 420]} at={cue(2, 0.2)} tone="green" arrow />
      <Link from={[480, 690]} to={[760, 690]} at={cue(4, 0.1)} tone="blue" arrow label="hash(order_id) mod N" packetEvery={22} packetDur={16} />
      <Link from={[1140, 690]} to={[1320, 690]} at={cue(4, 0.3)} tone="blue" arrow />

      <Card x={320} y={420} w={320} h={160} tone="teal" icon={Hash} label="ord_9941" sub="Key: order_id" labelSize={23} at={cue(0, 0.2)} />
      <Card x={950} y={420} w={380} h={160} variant="outline" tone="green" icon={Database} label="Partition 1" sub="Strict chronological order" labelSize={23} at={cue(1, 0.1)} />
      <Card x={1560} y={420} w={480} h={160} variant="outline" tone="green" label="OrderPlaced → Paid → Shipped" sub="In-order lifecycle" labelSize={20} at={cue(2, 0.3)} badge={{ kind: 'check', at: cue(3, 0.4) }} />

      <Card x={320} y={690} w={320} h={160} variant="outline" tone="blue" icon={Hash} label="ord_9942" sub="Different key" labelSize={23} at={cue(4, 0.0)} />
      <Card x={950} y={690} w={380} h={160} variant="outline" tone="blue" icon={Database} label="Partition 3" sub="Independent slice" labelSize={23} at={cue(4, 0.2)} />
      <Card x={1560} y={690} w={480} h={160} variant="outline" tone="blue" label="Parallel execution" sub="No global cross-partition order" labelSize={21} at={cue(4, 0.4)} />

      <Chip x={960} y={880} text="Strict order per key · parallel across partitions" tone="teal" at={cue(3, 0.2)} />
    </>
  );
};

// 4. Consumer groups: 4 partitions mapped 1-to-1 to 4 workers.
const ConsumerGroups: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 320, p: 'Partition 0', w: 'Worker 1', at: cue(0, 0.2) },
    { y: 490, p: 'Partition 1', w: 'Worker 2', at: cue(0, 0.5) },
    { y: 660, p: 'Partition 2', w: 'Worker 3', at: cue(1, 0.1) },
    { y: 830, p: 'Partition 3', w: 'Worker 4', at: cue(1, 0.4) },
  ];
  return (
    <>
      {rows.map((r) => (
        <Link key={r.p} from={[740, r.y]} to={[1160, r.y]} at={r.at + 6} tone="green" arrow label="1 owner" packetEvery={22} packetDur={14} />
      ))}
      {rows.map((r) => (
        <Card key={r.p} x={520} y={r.y} w={440} h={125} variant="outline" tone="blue" icon={Database} label={r.p} labelSize={23} at={r.at} />
      ))}
      {rows.map((r) => (
        <Card key={r.w} x={1400} y={r.y} w={480} h={125} variant="outline" tone="green" icon={Cpu} label={r.w} sub="In-order parallel reads" labelSize={22} at={cue(2, 0.1)} badge={{ kind: 'check', at: cue(2, 0.6) }} />
      ))}
    </>
  );
};

// 5. Golden rule: max active workers = partition count (extra standbys sit idle).
const GoldenRule: FC = () => {
  const { cue } = useScene();
  const active = [
    { y: 300, p: 'P0', w: 'Worker 1' },
    { y: 430, p: 'P1', w: 'Worker 2' },
    { y: 560, p: 'P2', w: 'Worker 3' },
    { y: 690, p: 'P3', w: 'Worker 4' },
  ];
  return (
    <>
      {active.map((a, i) => (
        <Link key={a.p} from={[680, a.y]} to={[1120, a.y]} at={cue(1, 0.1 + i * 0.15)} tone="green" arrow packetEvery={24} packetDur={14} />
      ))}
      {active.map((a, i) => (
        <Card key={a.p} x={480} y={a.y} w={400} h={105} variant="outline" tone="blue" icon={Database} label={a.p} labelSize={22} at={cue(0, 0.2 + i * 0.12)} />
      ))}
      {active.map((a, i) => (
        <Card key={a.w} x={1350} y={a.y} w={460} h={105} variant="outline" tone="green" icon={Cpu} label={a.w} labelSize={22} at={cue(1, 0.2 + i * 0.12)} badge={{ kind: 'check', at: cue(1, 0.9) }} />
      ))}
      <Card x={1110} y={840} w={420} h={105} variant="outline" tone="slate" icon={Cpu} label="Extra worker A" sub="Idle standby" labelSize={20} at={cue(2, 0.2)} downAt={cue(3, 0.1)} />
      <Card x={1580} y={840} w={420} h={105} variant="outline" tone="slate" icon={Cpu} label="Extra worker B" sub="Idle standby" labelSize={20} at={cue(2, 0.4)} downAt={cue(3, 0.1)} />
      <Chip x={480} y={840} text="4 partitions → 2 workers idle" tone="amber" at={cue(3, 0.2)} />
    </>
  );
};

// 6. Multiple independent groups: warehouse-group + analytics-group.
const MultipleGroups: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[640, 520]} to={[1030, 390]} at={cue(1, 0.1)} tone="green" arrow label="Own offsets" packetEvery={20} packetDur={14} />
      <Link from={[640, 520]} to={[1030, 690]} at={cue(2, 0.1)} tone="blue" arrow label="Own offsets" packetEvery={20} packetDur={14} />
      <Card x={400} y={520} w={480} h={220} tone="teal" icon={Layers} label="Topic: 4 partitions" sub="Shared durable log" labelSize={24} at={cue(0, 0.2)} />
      <Card x={1340} y={390} w={620} h={190} variant="outline" tone="green" icon={Package} label="warehouse-group" sub="4 parallel workers · reads P0–P3" labelSize={23} at={cue(1, 0.2)} badge={{ kind: 'check', at: cue(3, 0.1) }} />
      <Card x={1340} y={690} w={620} h={190} variant="outline" tone="blue" icon={BarChart3} label="analytics-group" sub="4 parallel workers · reads P0–P3" labelSize={23} at={cue(2, 0.2)} badge={{ kind: 'check', at: cue(3, 0.3) }} />
      <Chip x={960} y={890} text="Pub/Sub fan-out + parallel scaling together" tone="teal" at={cue(3, 0.2)} />
    </>
  );
};

// 7. Automatic rebalancing when Worker 2 crashes.
const Rebalancing: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[640, 400]} to={[1130, 400]} at={cue(1, 0.1)} tone="red" dashed arrow label="Missed heartbeat" />
      <Link from={[640, 440]} to={[1130, 690]} at={cue(3, 0.1)} tone="green" arrow label="Reassigned P1" packetEvery={18} packetDur={14} />
      <Card x={420} y={420} w={440} h={185} variant="outline" tone="blue" icon={Database} label="Partition 1" sub="Needs an active owner" labelSize={23} at={cue(0, 0.2)} />
      <Card
        x={1370}
        y={400}
        w={480}
        h={170}
        tone="red"
        icon={Server}
        label="Worker 2"
        sub="Crashes"
        labelSize={23}
        at={cue(1, 0.0)}
        downAt={cue(1, 0.6)}
        badge={{ kind: 'x', at: cue(1, 0.4) }}
      />
      <Card
        x={1370}
        y={690}
        w={480}
        h={170}
        variant="outline"
        tone="green"
        icon={Cpu}
        label="Worker 3 (survivor)"
        sub="Takes Partition 1 automatically"
        labelSize={23}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(3, 0.4) }}
      />
      <Chip x={960} y={880} text="Automatic consumer group rebalance" tone="green" at={cue(2, 0.5)} />
    </>
  );
};

// 8. Myth vs fact: extra pods beyond partition count sit idle.
const MythExtraPods: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={355}
        w={1120}
        h={100}
        variant="outline"
        tone="slate"
        label="“Adding more consumer pods always speeds up a lagging group”"
        labelSize={22}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.1)}
      />
      <Card
        x={540}
        y={615}
        w={650}
        h={235}
        variant="outline"
        tone="amber"
        icon={Layers}
        label="1. Increase topic partitions"
        sub="Warning: shifts key mapping for new events"
        labelSize={24}
        at={cue(2, 0.1)}
        badge={{ kind: 'warn', at: cue(3, 0.1) }}
      />
      <Card
        x={1380}
        y={615}
        w={650}
        h={235}
        tone="green"
        icon={Zap}
        label="2. Make each worker faster"
        sub="Batching · async I/O · faster downstream writes"
        labelSize={24}
        at={cue(3, 0.3)}
        badge={{ kind: 'check', at: cue(3, 0.8) }}
      />
      <Chip x={960} y={850} text="Extra pods past partition count do nothing" tone="red" at={cue(1, 0.5)} />
    </>
  );
};

// 9. Sizing BookShelf's topic: 12 partitions, replication factor 3, key order_id.
const TopicSizing: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const cmdO = ease(frame, cue(1, 0.1), 10);
  const divisors = ['1', '2', '3', '4', '6', '12'];
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 260,
          top: 295,
          width: 1400,
          borderRadius: 22,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '28px 36px',
          fontFamily: FONT.mono,
          fontSize: 24,
          lineHeight: 1.55,
          color: '#e2e8f0',
          opacity: cmdO,
        }}
      >
        <div style={{ color: theme.tones.teal, fontWeight: 700, fontFamily: FONT.sans, fontSize: 18, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>
          <Terminal size={18} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 8 }} />
          Create BookShelf topic
        </div>
        <div>kafka-topics.sh --bootstrap-server kafka-1:9092 --create \</div>
        <div style={{ paddingLeft: 28 }}>
          --topic <span style={{ color: theme.tones.green }}>orders.placed</span> \ --partitions <span style={{ color: theme.tones.amber }}>12</span> \ --replication-factor <span style={{ color: theme.tones.blue }}>3</span>
        </div>
      </div>

      <Label x={960} y={590} caps size={21} tone="slate" at={cue(2, 0.1)}>
        Clean worker divisors (key: order_id)
      </Label>
      <div style={{ position: 'absolute', left: 360, top: 640, width: 1200, display: 'flex', justifyContent: 'center', gap: 26 }}>
        {divisors.map((d, i) => {
          const p = ease(frame, cue(2, 0.2) + i * 5, 8);
          return (
            <div
              key={d}
              style={{
                width: 135,
                height: 115,
                borderRadius: 18,
                border: `2.5px solid ${theme.tones.green}`,
                background: alpha(theme.tones.green, 12),
                color: theme.tones.green,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: p,
                transform: `scale(${0.86 + 0.14 * p})`,
              }}
            >
              <span style={{ fontFamily: FONT.mono, fontSize: 40, fontWeight: 800, lineHeight: 1 }}>{d}</span>
              <span style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#cbd5e1', marginTop: 6 }}>workers</span>
            </div>
          );
        })}
      </div>
      <Chip x={960} y={845} text="12 partitions · replication factor 3" tone="teal" at={cue(1, 0.5)} />
    </>
  );
};

// 10. Manual offset commits: enable.auto.commit=false, max.poll.records=100, 300000ms.
const ManualCommits: FC = () => {
  const { cue } = useScene();
  const lines = [
    { y: 380, key: 'enable.auto.commit=false', sub: 'Commit only after durable DB write', tone: 'green' as const, at: cue(0, 0.3) },
    { y: 565, key: 'max.poll.records=100', sub: 'Keep batches small and fast', tone: 'blue' as const, at: cue(2, 0.1) },
    { y: 750, key: 'max.poll.interval.ms=300000', sub: 'Finish safely inside poll window', tone: 'teal' as const, at: cue(3, 0.1) },
  ];
  return (
    <>
      {lines.map((l) => (
        <Link key={l.key} from={[590, 565]} to={[760, l.y]} at={l.at - 4} tone={l.tone} arrow />
      ))}
      <Card x={390} y={565} w={400} h={210} tone="teal" icon={FileCode2} label="warehouse-consumer" sub=".properties config" labelSize={21} at={cue(0, 0.1)} />
      {lines.map((l) => (
        <Card key={l.key} x={1250} y={l.y} w={980} h={135} variant="outline" tone={l.tone} label={l.key} sub={l.sub} labelSize={24} at={l.at} badge={{ kind: 'check', at: l.at + 10 }} />
      ))}
    </>
  );
};

// 11. Mistake 1: low-cardinality keys create hot partitions.
const HotKeys: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={530}
        y={510}
        w={660}
        h={290}
        variant="outline"
        tone="red"
        icon={Flame}
        label="Low-cardinality key: currency"
        sub="Almost all orders share “USD” → 1 hot partition, 11 idle"
        labelSize={23}
        at={cue(1, 0.1)}
        alertAt={cue(2, 0.2)}
        badge={{ kind: 'x', at: cue(2, 0.4) }}
      />
      <Card
        x={1390}
        y={510}
        w={660}
        h={290}
        tone="green"
        icon={Hash}
        label="High-cardinality key: order_id"
        sub="Spread evenly across all 12 partitions"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.6) }}
      />
      <Chip x={530} y={760} text="Avoid country or currency keys" tone="red" at={cue(1, 0.6)} />
      <Chip x={1390} y={760} text="Use order_id or user_id" tone="green" at={cue(3, 0.4)} />
    </>
  );
};

// 12. Mistakes 2 & 3: auto-commit and blocking poll loops.
const AutoCommitAndPolls: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={530}
        y={515}
        w={660}
        h={280}
        variant="outline"
        tone="red"
        icon={Database}
        label="enable.auto.commit=true"
        sub="Advances offset before DB write finishes · silent loss"
        labelSize={23}
        at={cue(0, 0.2)}
        badge={{ kind: 'x', at: cue(1, 0.2) }}
      />
      <Card
        x={1390}
        y={515}
        w={660}
        h={280}
        variant="outline"
        tone="amber"
        icon={Clock}
        label="Slow blocking poll loop"
        sub="Exceeds poll interval → repeated rebalance storms"
        labelSize={23}
        at={cue(2, 0.2)}
        badge={{ kind: 'warn', at: cue(3, 0.2) }}
      />
    </>
  );
};

// 13. Close: crash before commit triggers redelivery -> Lesson 11.4.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Partitions scale writes · strict per-key order',
    'Max group workers = partition count',
    'High-cardinality keys · manual offset commits',
  ];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.2) + i * 16, 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 410,
              top: 330 + i * 92,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 32,
              letterSpacing: '0.05em',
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
      <Card x={960} y={790} w={1120} h={140} variant="outline" icon={ArrowRight} label="Next · 11.4 Delivery semantics and deduplication" labelSize={25} at={cue(3, 0.2)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(3, 1.0)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: 4 blue partitions P0..P3 mapped to 4 green workers W1..W4. */
const ThumbArt: FC = () => {
  const rows = [
    { y: 270, p: 'Partition 0', w: 'Worker 1' },
    { y: 450, p: 'Partition 1', w: 'Worker 2' },
    { y: 630, p: 'Partition 2', w: 'Worker 3' },
    { y: 810, p: 'Partition 3', w: 'Worker 4' },
  ];
  return (
    <>
      {rows.map((r) => (
        <Link key={r.p} from={[1435, r.y]} to={[1575, r.y]} at={-1} tone="teal" arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.p} x={1300} y={r.y} w={270} h={115} variant="outline" tone="blue" icon={Database} label={r.p} labelSize={19} at={-1} />
      ))}
      {rows.map((r) => (
        <Card key={r.w} x={1710} y={r.y} w={270} h={115} variant="outline" tone="green" icon={Cpu} label={r.w} labelSize={19} at={-1} />
      ))}
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 11.3', title: '==Partitioned logs== & groups', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 12.0 },
  { Scene: TopicPartitions, still: 11.9 },
  { Scene: PartitionKeysOrdering, still: 16.3 },
  { Scene: ConsumerGroups, still: 11.8 },
  { Scene: GoldenRule, still: 13.5 },
  { Scene: MultipleGroups, still: 11.8 },
  { Scene: Rebalancing, still: 12.0 },
  { Scene: MythExtraPods, still: 15.8 },
  { Scene: TopicSizing, still: 14.5 },
  { Scene: ManualCommits, still: 15.7 },
  { Scene: HotKeys, still: 16.8 },
  { Scene: AutoCommitAndPolls, still: 12.3 },
  { Scene: Close, still: 17.8 },
];
