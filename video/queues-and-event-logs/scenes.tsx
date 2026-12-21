// Scenes for lesson 11.1, "Message queues and event logs". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  ArrowRight,
  BarChart3,
  Check,
  Database,
  FileText,
  HardDrive,
  History,
  Layers,
  ListChecks,
  Mail,
  Network,
  Package,
  RotateCcw,
  Search,
  Server,
  ShieldAlert,
  ShoppingCart,
  Trash2,
  TrendingUp,
  TriangleAlert,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, alpha, colour, ease, pop, useScene, useTheme, type Colour, type SceneDef, type ThumbnailDef } from '@engine';

/* ---------------------------------------------------------- log strip helper */

const OffsetStrip: FC<{
  x: number;
  y: number;
  count?: number;
  highlightIdx?: number[];
  highlightTone?: Colour;
  highlights?: Record<number, Colour>;
  at?: number;
}> = ({ x, y, count = 7, highlightIdx = [], highlightTone = 'green', highlights, at = 0 }) => {
  const { frame, fps } = useScene();
  const theme = useTheme();
  const cellW = 104;
  const gap = 14;
  const totalW = count * cellW + (count - 1) * gap;
  const startX = x - totalW / 2;
  return (
    <>
      {Array.from({ length: count }, (_, idx) => {
        const cx = startX + idx * (cellW + gap);
        const p = pop(frame, at < 0 ? -1 : at + idx * 3, fps);
        const slotTone = highlights?.[idx] ?? (highlightIdx.includes(idx) ? highlightTone : undefined);
        const lit = Boolean(slotTone);
        const c = slotTone ? colour(theme, slotTone) : theme.tones.blue;
        return (
          <div
            key={idx}
            style={{
              position: 'absolute',
              left: cx,
              top: y - 52,
              width: cellW,
              height: 104,
              borderRadius: 16,
              border: `2.5px solid ${c}`,
              background: `color-mix(in srgb, ${c} ${lit ? 18 : 9}%, #050708)`,
              boxShadow: `0 0 ${lit ? 20 : 10}px ${alpha(c, lit ? 45 : 22)}`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: Math.min(1, p),
              transform: `scale(${0.86 + 0.14 * p})`,
            }}
          >
            <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: '0.1em', color: '#94a3b8', textTransform: 'uppercase' }}>Offset</span>
            <span style={{ fontSize: 32, fontWeight: 800, color: c, lineHeight: 1.1 }}>{idx}</span>
          </div>
        );
      })}
    </>
  );
};

/* --------------------------------------------------------------- scenes */

// 1. Hook: 5 follow-up tasks stall checkout when synchronous.
const Hook: FC = () => {
  const { cue } = useScene();
  const tasks = [
    { y: 300, label: 'Email receipt', sub: 'Slow server!', icon: Mail, tone: 'red' as const, at: cue(1, 0.0), alert: true },
    { y: 440, label: 'Warehouse', sub: 'Reserve stock', icon: Package, tone: 'blue' as const, at: cue(1, 0.3), alert: false },
    { y: 580, label: 'Bestseller stats', sub: 'Update counts', icon: TrendingUp, tone: 'blue' as const, at: cue(1, 0.6), alert: false },
    { y: 720, label: 'Fraud checks', sub: 'Score order', icon: ShieldAlert, tone: 'blue' as const, at: cue(1, 0.9), alert: false },
    { y: 860, label: 'Search rankings', sub: 'Feed index', icon: Search, tone: 'blue' as const, at: cue(1, 1.2), alert: false },
  ];
  return (
    <>
      {tasks.map((t) => (
        <Link key={t.label} from={[540, 580]} to={[1040, t.y]} at={t.at} tone={t.alert ? 'red' : 'slate'} arrow />
      ))}
      <Card
        x={360}
        y={580}
        w={360}
        h={200}
        tone="teal"
        icon={ShoppingCart}
        label="BookShelf Checkout"
        sub="Waits synchronously"
        labelSize={23}
        at={cue(0, 0.2)}
        alertAt={cue(2, 0.4)}
        badge={{ kind: 'x', at: cue(2, 1.4) }}
      />
      {tasks.map((t) => (
        <Card
          key={t.label}
          x={1290}
          y={t.y}
          w={500}
          h={112}
          variant="outline"
          tone={t.tone}
          icon={t.icon}
          label={t.label}
          sub={t.sub}
          labelSize={21}
          at={t.at}
          alertAt={t.alert ? cue(2, 0.2) : undefined}
          badge={t.alert ? { kind: 'warn', at: cue(2, 0.6) } : undefined}
        />
      ))}
      <Chip x={360} y={810} text="Slow email freezes checkout" tone="red" at={cue(2, 0.9)} />
    </>
  );
};

// 2. Async broker choice: queue vs partitioned event log.
const BrokerChoice: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[510, 560]} to={[760, 560]} at={cue(0, 0.4)} tone="teal" arrow packetEvery={18} packetDur={14} />
      <Link from={[1140, 560]} to={[1320, 410]} at={cue(1, 0.2)} tone="green" arrow />
      <Link from={[1140, 560]} to={[1320, 710]} at={cue(1, 0.5)} tone="blue" arrow />
      <Card x={340} y={560} w={340} h={175} variant="outline" tone="teal" icon={ShoppingCart} label="Checkout" sub="Returns fast" labelSize={24} at={cue(0, 0.1)} badge={{ kind: 'check', at: cue(0, 0.9) }} />
      <Card x={950} y={560} w={380} h={185} tone="teal" icon={Layers} label="Async broker" sub="Breaks sync coupling" labelSize={24} at={cue(0, 0.5)} />
      <Card x={1560} y={410} w={480} h={170} variant="outline" tone="green" icon={ListChecks} label="Message queue" sub="RabbitMQ · AWS SQS" labelSize={24} at={cue(1, 0.3)} />
      <Card x={1560} y={710} w={480} h={170} variant="outline" tone="blue" icon={Database} label="Partitioned event log" sub="Apache Kafka · Pulsar" labelSize={23} at={cue(1, 0.6)} />
    </>
  );
};

// 3. Message queues: producer -> queue -> competing workers -> deleted on ACK.
const MessageQueues: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[480, 520]} to={[740, 520]} at={cue(1, 0.1)} tone="teal" arrow label="Enqueue" packetEvery={22} packetDur={14} />
      <Link from={[1120, 520]} to={[1360, 400]} at={cue(1, 0.5)} tone="green" arrow label="Pull + ACK" packetAt={cue(2, 0.1)} packetDur={16} />
      <Link from={[1120, 520]} to={[1360, 650]} at={cue(1, 0.8)} tone="green" arrow label="Pull" />
      <Card x={320} y={520} w={320} h={165} variant="outline" tone="teal" icon={Server} label="Producer" sub="Enqueues tasks" labelSize={23} at={cue(0, 0.2)} />
      <Card x={930} y={520} w={380} h={180} tone="blue" icon={ListChecks} label="RabbitMQ / AWS SQS" sub="Broker tracks tasks" labelSize={22} at={cue(0, 0.4)} />
      <Card x={1560} y={400} w={400} h={145} variant="outline" tone="green" icon={Zap} label="Worker 1" sub="Sends ACK" labelSize={23} at={cue(1, 0.4)} badge={{ kind: 'check', at: cue(2, 0.3) }} />
      <Card x={1560} y={650} w={400} h={145} variant="outline" tone="green" icon={Zap} label="Worker 2" sub="Competing pull" labelSize={23} at={cue(1, 0.7)} />
      <Chip x={930} y={810} text="Deleted once acknowledged" icon={Trash2} tone="amber" at={cue(2, 0.5)} />
    </>
  );
};

// 4. Queue strengths: per-message acks, routing, retries, DLQs.
const QueueStrengths: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[540, 430]} to={[820, 430]} at={cue(0, 0.4)} tone="green" arrow label="Per-task retry" packetEvery={22} packetDur={14} />
      <Link from={[1160, 430]} to={[1380, 430]} at={cue(1, 0.1)} tone="green" arrow />
      <Link from={[990, 515]} to={[990, 680]} at={cue(2, 0.1)} tone="amber" arrow label="Repeated failures" />
      <Card x={350} y={430} w={380} h={155} variant="outline" tone="teal" icon={ListChecks} label="Message queue" sub="Flexible routing rules" labelSize={23} at={cue(0, 0.1)} />
      <Card x={990} y={430} w={340} h={155} tone="green" icon={RotateCcw} label="Task router" sub="Per-message ACK" labelSize={22} at={cue(0, 0.5)} />
      <Card x={1570} y={430} w={380} h={155} variant="outline" tone="green" icon={Check} label="Healthy jobs" sub="Keep moving" labelSize={23} at={cue(1, 0.2)} badge={{ kind: 'check', at: cue(2, 0.6) }} />
      <Card x={990} y={775} w={560} h={155} variant="outline" tone="amber" icon={TriangleAlert} label="Dead-letter queue (DLQ)" sub="Parks poison messages safely" labelSize={23} at={cue(2, 0.2)} badge={{ kind: 'warn', at: cue(2, 0.7) }} />
    </>
  );
};

// 5. Limitation: destructive reads prevent future replay.
const DestructiveReads: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[550, 420]} to={[1030, 420]} at={cue(1, 0.1)} tone="amber" arrow label="ACK deletes message" packetAt={cue(1, 0.2)} packetDur={16} />
      <Link from={[550, 740]} to={[1030, 740]} at={cue(2, 0.3)} tone="red" dashed arrow label="Nothing left to replay" />
      <Card x={380} y={420} w={340} h={155} variant="outline" tone="slate" icon={Trash2} label="Queue (empty)" sub="Order erased on ACK" labelSize={22} at={cue(0, 0.2)} />
      <Card x={1260} y={420} w={460} h={155} tone="green" icon={Mail} label="Email worker" sub="Acknowledged & deleted" labelSize={23} at={cue(1, 0.1)} badge={{ kind: 'check', at: cue(1, 0.6) }} />
      <Card x={380} y={740} w={340} h={155} variant="outline" tone="red" icon={History} label="Yesterday's orders" sub="Gone forever" labelSize={21} at={cue(2, 0.1)} badge={{ kind: 'x', at: cue(3, 0.1) }} />
      <Card x={1260} y={740} w={460} h={155} variant="outline" tone="red" icon={BarChart3} label="New analytics service" sub="Deployed next week" labelSize={22} at={cue(2, 0.2)} badge={{ kind: 'x', at: cue(3, 0.2) }} />
    </>
  );
};

// 6. Partitioned event logs: append-only disk stream with offsets 0..6.
const EventLogsDefined: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={960} y={350} w={760} h={135} tone="blue" icon={HardDrive} label="Apache Kafka / Apache Pulsar" sub="Durable, append-only stream of immutable events on disk" labelSize={23} at={cue(0, 0.2)} />
      <OffsetStrip x={960} y={595} count={7} highlightIdx={[0, 1, 2, 3, 4, 5, 6]} highlightTone="blue" at={cue(2, 0.1)} />
      <Chip x={960} y={785} text="Retained 7 or 30 days regardless of readers" tone="green" at={cue(3, 0.2)} />
    </>
  );
};

// 7. Independent offsets: Order Service -> Kafka Log -> Warehouse (6) & Analytics (2).
const IndependentOffsets: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[480, 440]} to={[670, 440]} at={cue(0, 0.4)} tone="teal" arrow packetEvery={20} packetDur={14} />
      <Link from={[1410, 495]} to={[1320, 690]} at={cue(2, 0.1)} tone="green" arrow label="Reads offset 6" />
      <Link from={[910, 495]} to={[650, 690]} at={cue(2, 0.5)} tone="amber" arrow label="Reads offset 2" />
      <Card x={320} y={440} w={320} h={150} tone="teal" icon={ShoppingCart} label="Order Service" sub="Appends OrderPlaced" labelSize={21} at={cue(0, 0.1)} />
      <OffsetStrip x={1080} y={440} count={7} highlights={{ 2: 'amber', 6: 'green' }} at={cue(1, 0.1)} />
      <Card x={650} y={780} w={460} h={155} variant="outline" tone="amber" icon={History} label="Analytics replay" sub="Offset 2 · catching up" labelSize={22} at={cue(2, 0.5)} />
      <Card x={1320} y={780} w={460} h={155} variant="outline" tone="green" icon={Package} label="Warehouse consumer" sub="Offset 6 · live" labelSize={22} at={cue(2, 0.1)} badge={{ kind: 'check', at: cue(2, 1.0) }} />
    </>
  );
};

// 8. Zero-copy throughput and 7-day offset reset replay.
const ZeroCopyReplay: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[540, 410]} to={[760, 410]} at={cue(0, 0.4)} tone="teal" arrow />
      <Link from={[1160, 410]} to={[1380, 410]} at={cue(1, 0.1)} tone="teal" arrow packetEvery={10} packetDur={12} />
      <Card x={360} y={410} w={360} h={145} variant="outline" tone="blue" icon={HardDrive} label="Sequential disk" sub="OS page cache" labelSize={22} at={cue(0, 0.1)} />
      <Card x={960} y={410} w={400} h={145} tone="teal" icon={Zap} label="Kernel zero-copy" sub="No user-space copy" labelSize={22} at={cue(0, 0.6)} />
      <Card x={1560} y={410} w={360} h={145} variant="outline" tone="green" icon={Network} label="Network socket" sub="Millions of events/sec" labelSize={22} at={cue(1, 0.1)} />

      <Link from={[700, 725]} to={[1120, 725]} at={cue(2, 0.3)} tone="amber" arrow label="Reset offset" />
      <Card x={480} y={725} w={440} h={150} variant="outline" tone="amber" icon={RotateCcw} label="Fix analytics bug" sub="Replay last 7 days" labelSize={22} at={cue(2, 0.1)} />
      <Card x={1350} y={725} w={460} h={150} variant="outline" tone="green" icon={BarChart3} label="Analytics table" sub="Cleanly rebuilt" labelSize={22} at={cue(2, 0.6)} badge={{ kind: 'check', at: cue(2, 1.2) }} />
    </>
  );
};

// 9. Comparison rows 1-3: lifetime, replay, progress tracking.
const CompareModel: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 470, q: 'Deleted right after ACK', l: 'Retained (days / forever)', at: cue(1, 0.2), lat: cue(3, 0.1) },
    { y: 630, q: 'No replay (destructive)', l: 'Reset offset & re-read', at: cue(1, 1.5), lat: cue(3, 1.5) },
    { y: 790, q: 'Broker tracks in-flight', l: 'Consumer tracks offset', at: cue(2, 0.1), lat: cue(4, 0.1) },
  ];
  return (
    <>
      <Card x={540} y={320} w={620} h={95} tone="green" label="Message queue (RabbitMQ / SQS)" labelSize={23} at={cue(0, 0.2)} />
      <Card x={1380} y={320} w={620} h={95} tone="blue" label="Event log (Kafka / Pulsar)" labelSize={23} at={cue(0, 0.4)} />
      {rows.map((r) => (
        <Card key={r.q} x={540} y={r.y} w={620} h={115} variant="outline" tone="green" label={r.q} labelSize={23} at={r.at} />
      ))}
      {rows.map((r) => (
        <Card key={r.l} x={1380} y={r.y} w={620} h={115} variant="outline" tone="blue" label={r.l} labelSize={23} at={r.lat} />
      ))}
    </>
  );
};

// 10. Comparison rows 4-6: retries, ordering, best fit.
const CompareFit: FC = () => {
  const { cue } = useScene();
  const qItems = [
    { y: 470, label: 'Per-message retry & DLQ', at: cue(0, 0.1) },
    { y: 630, label: 'Loose concurrent order', at: cue(1, 0.1) },
    { y: 790, label: 'Jobs: PDF receipts, thumbnails', at: cue(1, 0.9) },
  ];
  const lItems = [
    { y: 470, label: 'In-place retry blocks partition', at: cue(2, 0.1) },
    { y: 630, label: 'Strict order per partition', at: cue(2, 0.7) },
    { y: 790, label: 'Streams, CDC, analytics, multi-read', at: cue(3, 0.0) },
  ];
  return (
    <>
      <Card x={540} y={320} w={620} h={95} tone="green" icon={ListChecks} label="Best for background jobs" labelSize={23} at={cue(0, 0.0)} />
      <Card x={1380} y={320} w={620} h={95} tone="blue" icon={Activity} label="Best for event streams" labelSize={23} at={cue(2, 0.0)} />
      {qItems.map((q) => (
        <Card key={q.label} x={540} y={q.y} w={620} h={115} variant="outline" tone="green" label={q.label} labelSize={23} at={q.at} />
      ))}
      {lItems.map((l) => (
        <Card key={l.label} x={1380} y={l.y} w={620} h={115} variant="outline" tone="blue" label={l.label} labelSize={22} at={l.at} />
      ))}
    </>
  );
};

// 11. Myth vs fact: Kafka does not replace every job queue.
const MythVsFact: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={355}
        w={1040}
        h={100}
        variant="outline"
        tone="slate"
        label="“Kafka replaces every queue (higher throughput)”"
        labelSize={24}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.1)}
      />
      <Card
        x={540}
        y={610}
        w={640}
        h={230}
        tone="green"
        icon={ListChecks}
        label="Use SQS / RabbitMQ"
        sub="Per-task delays · Priority lanes · Independent retries"
        labelSize={25}
        at={cue(1, 0.4)}
        badge={{ kind: 'check', at: cue(2, 0.3) }}
      />
      <Card
        x={1380}
        y={610}
        w={640}
        h={230}
        variant="outline"
        tone="blue"
        icon={Database}
        label="Use Kafka"
        sub="Ordered, multi-consumer event streams"
        labelSize={25}
        at={cue(2, 0.1)}
      />
      <Chip x={960} y={840} text="Per-job delays & retries block Kafka partitions" tone="amber" at={cue(2, 0.5)} />
    </>
  );
};

// 12. Common mistakes.
const CommonMistakes: FC = () => {
  const { cue } = useScene();
  const mistakes = [
    { y: 380, label: '1. Queue as audit history', sub: 'Acknowledged messages vanish · use event log or DB', icon: Trash2, at: cue(0, 0.3) },
    { y: 565, label: '2. Blocking partition on bad event', sub: 'Send poison records to a dead-letter topic', icon: ShieldAlert, at: cue(1, 0.2) },
    { y: 750, label: '3. Ignoring retention disk math', sub: 'Plan 7 days × 3 broker replicas across cluster', icon: HardDrive, at: cue(2, 0.2) },
  ];
  return (
    <>
      {mistakes.map((m) => (
        <Card
          key={m.label}
          x={960}
          y={m.y}
          w={1040}
          h={135}
          variant="outline"
          tone="amber"
          icon={m.icon}
          label={m.label}
          sub={m.sub}
          labelSize={24}
          at={m.at}
          badge={{ kind: 'warn', at: m.at + 10 }}
        />
      ))}
    </>
  );
};

// 13. Close: recap + next lesson 11.2 Publish-subscribe messaging.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Queues delete on ACK · best for retries & DLQs',
    'Event logs keep offsets · multi-reader replay',
    'Match the broker to jobs vs event streams',
  ];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.2) + i * 18, 10);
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
      <Card x={960} y={790} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 11.2 Publish-subscribe messaging" labelSize={26} at={cue(2, 0.2)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 1.0)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: top Message Queue (deletes on ACK) vs bottom Event Log (offsets + replay). */
const ThumbArt: FC = () => {
  const theme = useTheme();
  const cellW = 76;
  const gap = 10;
  const slots = [0, 1, 2, 3, 4];
  return (
    <>
      <Link from={[1415, 360]} to={[1530, 360]} at={-1} tone="green" arrow />
      <Card x={1275} y={360} w={280} h={150} variant="outline" tone="green" icon={ListChecks} label="Queue" sub="Deleted on ACK" labelSize={22} at={-1} />
      <Card x={1665} y={360} w={270} h={150} tone="green" icon={Zap} label="Worker" sub="Job done" labelSize={22} at={-1} badge={{ kind: 'check', at: -1 }} />

      <div
        style={{
          position: 'absolute',
          left: 1150,
          top: 560,
          width: 650,
          height: 220,
          borderRadius: 24,
          border: `2.5px solid ${theme.tones.blue}`,
          background: `color-mix(in srgb, ${theme.tones.blue} 8%, #050708)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 18,
        }}
      >
        <div style={{ fontWeight: 700, fontSize: 22, letterSpacing: '0.1em', color: theme.tones.blue, textTransform: 'uppercase' }}>
          Event log · retained offsets
        </div>
        <div style={{ display: 'flex', gap }}>
          {slots.map((n) => (
            <div
              key={n}
              style={{
                width: cellW,
                height: 76,
                borderRadius: 12,
                border: `2px solid ${theme.tones.teal}`,
                background: alpha(theme.tones.teal, 14),
                color: theme.tones.teal,
                fontWeight: 800,
                fontSize: 26,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {n}
            </div>
          ))}
        </div>
        <div style={{ fontSize: 19, fontWeight: 600, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 10 }}>
          <FileText size={20} /> Multi-reader replay
        </div>
      </div>
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 11.1', title: 'Queues vs ==event logs==', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 14.3 },
  { Scene: BrokerChoice, still: 9.4 },
  { Scene: MessageQueues, still: 11.4 },
  { Scene: QueueStrengths, still: 11.2 },
  { Scene: DestructiveReads, still: 12.2 },
  { Scene: EventLogsDefined, still: 13.6 },
  { Scene: IndependentOffsets, still: 14.3 },
  { Scene: ZeroCopyReplay, still: 12.2 },
  { Scene: CompareModel, still: 16.7 },
  { Scene: CompareFit, still: 14.3 },
  { Scene: MythVsFact, still: 14.6 },
  { Scene: CommonMistakes, still: 13.4 },
  { Scene: Close, still: 16.8 },
];
