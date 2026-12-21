// Scenes for lesson 11.4, "Delivery semantics and deduplication". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Ban,
  BookOpen,
  CalendarClock,
  Check,
  Database,
  KeyRound,
  Layers,
  Lock,
  Mail,
  MousePointerClick,
  Package,
  RefreshCw,
  Server,
  ShieldAlert,
  ShieldCheck,
  TriangleAlert,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: Worker saves shipment, crashes 1 ms before commit -> redelivery -> 2 books shipped.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[450, 420]} to={[750, 420]} at={cue(0, 0.4)} tone="blue" arrow label="evt_4812a" packetAt={cue(0, 0.5)} packetDur={14} />
      <Link from={[1070, 420]} to={[1385, 420]} at={cue(1, 0.1)} tone="red" arrow label="1 ms pre-commit" />
      <Link from={[1070, 720]} to={[1385, 720]} at={cue(3, 0.4)} tone="red" arrow label="Redelivers" packetAt={cue(3, 0.6)} packetDur={14} />
      <Card x={290} y={420} w={320} h={160} variant="outline" tone="blue" icon={Layers} label="Kafka topic" sub="orders.placed" labelSize={21} at={cue(0, 0.1)} />
      <Card
        x={910}
        y={420}
        w={320}
        h={160}
        tone="red"
        icon={Server}
        label="Worker 1"
        sub="Writes DB → crashes"
        labelSize={21}
        at={cue(0, 0.6)}
        downAt={cue(2, 0.2)}
        badge={{ kind: 'x', at: cue(2, 0.2) }}
      />
      <Card x={1590} y={420} w={410} h={160} variant="outline" tone="amber" icon={Package} label="Shipment #1" sub="Saved in PostgreSQL" labelSize={21} at={cue(1, 0.2)} />
      <Card x={910} y={720} w={320} h={160} variant="outline" tone="amber" icon={Server} label="Worker 2" sub="Takes partition" labelSize={21} at={cue(3, 0.1)} />
      <Card
        x={1590}
        y={720}
        w={410}
        h={160}
        tone="red"
        icon={BookOpen}
        label="2 Copies shipped!"
        sub="Duplicate side effect"
        labelSize={22}
        at={cue(4, 0.1)}
        alertAt={cue(4, 0.3)}
        badge={{ kind: 'x', at: cue(4, 0.5) }}
      />
    </>
  );
};

// 2. True exactly-once delivery is impossible; at-least-once + dedup = effectively-once.
const ExactlyOnceImpossible: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        Unreliable network reality
      </Label>
      <Card
        x={960}
        y={355}
        w={980}
        h={105}
        variant="outline"
        tone="slate"
        label="“True exactly-once network delivery”"
        sub="Acknowledgments can always drop in flight"
        labelSize={24}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.2)}
      />
      <Link from={[640, 625]} to={[765, 625]} at={cue(2, 0.4)} tone="teal" arrow />
      <Link from={[1165, 625]} to={[1280, 625]} at={cue(3, 0.1)} tone="green" arrow />
      <Card x={420} y={625} w={440} h={185} variant="outline" tone="blue" icon={RefreshCw} label="At-least-once delivery" sub="Never drops paid orders" labelSize={22} at={cue(2, 0.1)} />
      <Card x={965} y={625} w={400} h={185} variant="outline" tone="teal" icon={ShieldCheck} label="Idempotent dedup" sub="Ignores repeats" labelSize={22} at={cue(2, 0.6)} />
      <Card x={1510} y={625} w={460} h={185} tone="green" icon={Check} label="Effectively-once" sub="Zero duplicate side effects" labelSize={23} at={cue(3, 0.2)} badge={{ kind: 'check', at: cue(3, 0.7) }} />
    </>
  );
};

// 3. At-most-once: commit first -> crash drops event -> 0 duplicates.
const AtMostOnce: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[530, 515]} to={[770, 515]} at={cue(1, 0.2)} tone="amber" arrow label="1. Commit first" />
      <Link from={[1150, 515]} to={[1370, 515]} at={cue(2, 0.1)} tone="red" dashed arrow label="Crash drops event" />
      <Card x={350} y={515} w={360} h={175} variant="outline" tone="amber" icon={Check} label="Commit offset" sub="Before processing" labelSize={23} at={cue(1, 0.1)} />
      <Card
        x={960}
        y={515}
        w={380}
        h={175}
        tone="red"
        icon={Server}
        label="Worker crashes"
        sub="Event never finishes"
        labelSize={23}
        at={cue(1, 0.8)}
        downAt={cue(2, 0.2)}
        badge={{ kind: 'x', at: cue(2, 0.2) }}
      />
      <Card x={1570} y={515} w={400} h={175} variant="outline" tone="slate" icon={Ban} label="Event lost" sub="0 duplicates · can lose data" labelSize={23} at={cue(2, 0.3)} />
      <Chip x={960} y={790} icon={MousePointerClick} text="Only for non-critical telemetry (rough click counters)" tone="amber" at={cue(3, 0.2)} />
    </>
  );
};

// 4. At-least-once: process first, commit after -> default for business workflows.
const AtLeastOnce: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[530, 515]} to={[770, 515]} at={cue(0, 0.3)} tone="green" arrow label="1. Process first" packetEvery={20} packetDur={14} />
      <Link from={[1150, 515]} to={[1370, 515]} at={cue(0, 0.8)} tone="amber" arrow label="2. Commit after" />
      <Card x={350} y={515} w={360} h={175} tone="green" icon={Database} label="Process event" sub="Save order durably" labelSize={23} at={cue(0, 0.1)} badge={{ kind: 'check', at: cue(0, 0.6) }} />
      <Card x={960} y={515} w={380} h={175} variant="outline" tone="amber" icon={RefreshCw} label="Crash pre-commit" sub="Replays message on recovery" labelSize={22} at={cue(1, 0.1)} badge={{ kind: 'warn', at: cue(2, 0.2) }} />
      <Card x={1570} y={515} w={400} h={175} variant="outline" tone="green" icon={ShieldCheck} label="Zero lost orders" sub="Can deliver duplicates" labelSize={23} at={cue(2, 0.3)} badge={{ kind: 'check', at: cue(3, 0.2) }} />
      <Chip x={960} y={790} text="Default for business workflows (paid BookShelf orders)" tone="green" at={cue(3, 0.1)} />
    </>
  );
};

// 5. Effectively-once processing: zero extra side effects despite occasional duplicates.
const EffectivelyOnce: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[550, 515]} to={[770, 515]} at={cue(2, 0.1)} tone="blue" arrow packetEvery={18} packetDur={14} />
      <Link from={[1170, 515]} to={[1370, 515]} at={cue(3, 0.0)} tone="green" arrow />
      <Card x={350} y={515} w={400} h={185} variant="outline" tone="blue" icon={RefreshCw} label="At-least-once" sub="Duplicates may arrive" labelSize={23} at={cue(0, 0.2)} />
      <Card x={970} y={515} w={400} h={185} tone="teal" icon={ShieldCheck} label="Idempotent consumer" sub="Checks processed IDs" labelSize={22} at={cue(2, 0.2)} />
      <Card x={1570} y={515} w={400} h={185} variant="outline" tone="green" icon={Check} label="0 Extra side effects" sub="Effectively-once outcome" labelSize={22} at={cue(3, 0.1)} badge={{ kind: 'check', at: cue(3, 0.6) }} />
      <Chip x={960} y={790} text="Accepts network duplicates · makes repeats harmless" tone="green" at={cue(1, 0.3)} />
    </>
  );
};

// 6. Myth vs fact: Kafka EOS stays inside Kafka only.
const MythKafkaEos: FC = () => {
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
        label="“Kafka EOS gives end-to-end exactly-once across the whole stack”"
        labelSize={22}
        at={cue(0, 0.3)}
        strikeAt={cue(2, 0.1)}
      />
      <Card
        x={540}
        y={615}
        w={650}
        h={235}
        variant="outline"
        tone="green"
        icon={Layers}
        label="Inside Kafka only"
        sub="Topic → stream processor → topic"
        labelSize={24}
        at={cue(2, 0.3)}
        badge={{ kind: 'check', at: cue(2, 0.8) }}
      />
      <Card
        x={1380}
        y={615}
        w={650}
        h={235}
        variant="outline"
        tone="amber"
        icon={Mail}
        label="External sinks need app dedup"
        sub="PostgreSQL · Stripe · Email"
        labelSize={24}
        at={cue(3, 0.2)}
        badge={{ kind: 'warn', at: cue(4, 0.3) }}
      />
      <Chip x={1380} y={845} text="Idempotency still mandatory outside Kafka" tone="amber" at={cue(4, 0.2)} />
    </>
  );
};

// 7. Atomic deduplication table schema.
const DedupSchema: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const sqlO = ease(frame, cue(1, 0.1), 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 360,
          top: 320,
          width: 1200,
          borderRadius: 22,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '32px 42px',
          fontFamily: FONT.mono,
          fontSize: 27,
          lineHeight: 1.6,
          color: '#e2e8f0',
          opacity: sqlO,
          boxShadow: `0 0 28px ${alpha(theme.tones.teal, 20)}`,
        }}
      >
        <div style={{ color: theme.tones.teal, fontWeight: 700, fontFamily: FONT.sans, fontSize: 19, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 12 }}>
          <KeyRound size={20} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          schema/deduplication.sql (same PostgreSQL DB)
        </div>
        <div>CREATE TABLE <span style={{ color: theme.tones.green }}>processed_events</span> (</div>
        <div style={{ paddingLeft: 32 }}>
          event_id <span style={{ color: theme.tones.amber }}>TEXT PRIMARY KEY</span>,
        </div>
        <div style={{ paddingLeft: 32 }}>
          processed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        </div>
        <div>);</div>
      </div>

      <Chip x={960} y={760} icon={Database} text="Lives in the same database as business tables" tone="green" at={cue(2, 0.2)} />
    </>
  );
};

// 8. First delivery: one local ACID transaction.
const FirstDeliveryTx: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const boxO = ease(frame, cue(0, 0.2), 10);
  const s1 = ease(frame, cue(1, 0.1), 10);
  const s2 = ease(frame, cue(2, 0.2), 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 310,
          top: 300,
          width: 1300,
          borderRadius: 22,
          border: `2.5px solid ${theme.tones.green}`,
          background: `color-mix(in srgb, ${theme.tones.green} 7%, #050708)`,
          padding: '28px 40px',
          fontFamily: FONT.mono,
          fontSize: 25,
          lineHeight: 1.55,
          color: '#e2e8f0',
          opacity: boxO,
        }}
      >
        <div style={{ color: theme.tones.green, fontWeight: 700, fontFamily: FONT.sans, fontSize: 19, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>
          <Lock size={19} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          One local ACID transaction
        </div>
        <div style={{ color: theme.tones.teal, fontWeight: 700 }}>BEGIN;</div>
        <div style={{ paddingLeft: 28, marginTop: 8, opacity: s1 }}>
          <span style={{ color: '#94a3b8' }}>-- 1. Claim atomically</span>
          <div>INSERT INTO <span style={{ color: theme.tones.amber }}>processed_events</span> (event_id) VALUES (&apos;evt_4812a&apos;);</div>
        </div>
        <div style={{ paddingLeft: 28, marginTop: 12, opacity: s2 }}>
          <span style={{ color: '#94a3b8' }}>-- 2. Only runs if step 1 succeeded</span>
          <div>INSERT INTO <span style={{ color: theme.tones.green }}>shipments</span> (order_id, status) VALUES (&apos;ord_9941&apos;, &apos;READY_TO_PACK&apos;);</div>
        </div>
        <div style={{ color: theme.tones.teal, fontWeight: 700, marginTop: 10 }}>COMMIT;</div>
      </div>
      <Chip x={960} y={830} text="Both rows commit together or roll back together" tone="green" at={cue(3, 0.2)} />
    </>
  );
};

// 9. Duplicate delivery: primary key conflict skips work & commits offset.
const DuplicateConflict: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[480, 515]} to={[730, 515]} at={cue(0, 0.4)} tone="amber" arrow label="Redelivery" packetAt={cue(0, 0.5)} packetDur={14} />
      <Link from={[1170, 515]} to={[1380, 515]} at={cue(2, 0.1)} tone="green" arrow label="Skip insert" />
      <Card x={315} y={515} w={330} h={175} variant="outline" tone="amber" icon={RefreshCw} label="evt_4812a" sub="Kafka redelivers" labelSize={23} at={cue(0, 0.1)} />
      <Card
        x={950}
        y={515}
        w={440}
        h={175}
        variant="outline"
        tone="amber"
        icon={KeyRound}
        label="Primary key conflict"
        sub="ON CONFLICT DO NOTHING"
        labelSize={22}
        at={cue(1, 0.1)}
        badge={{ kind: 'warn', at: cue(1, 0.6) }}
      />
      <Card
        x={1580}
        y={515}
        w={400}
        h={175}
        tone="green"
        icon={Check}
        label="Commit offset"
        sub="0 duplicate shipments"
        labelSize={23}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 0.7) }}
      />
      <Chip x={960} y={790} text="Duplicate delivery becomes completely harmless" tone="green" at={cue(2, 0.4)} />
    </>
  );
};

// 10. Mistake 1: wrong terminology ("exactly-once delivery").
const MistakeTerminology: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(1, 0.0)}>
        Mistake 1
      </Label>
      <Card
        x={960}
        y={360}
        w={980}
        h={105}
        variant="outline"
        tone="red"
        label="“Our message queue gives exactly-once delivery”"
        sub="Impossible across unreliable networks"
        labelSize={23}
        at={cue(1, 0.2)}
        strikeAt={cue(2, 0.2)}
      />
      <Link from={[640, 625]} to={[765, 625]} at={cue(3, 0.2)} tone="teal" arrow />
      <Link from={[1165, 625]} to={[1280, 625]} at={cue(4, 0.1)} tone="green" arrow />
      <Card x={420} y={625} w={440} h={180} variant="outline" tone="blue" icon={RefreshCw} label="At-least-once delivery" labelSize={22} at={cue(3, 0.1)} />
      <Card x={965} y={625} w={400} h={180} variant="outline" tone="teal" icon={ShieldCheck} label="Idempotent consumer" labelSize={22} at={cue(3, 0.5)} />
      <Card x={1510} y={625} w={460} h={180} tone="green" icon={Check} label="Effectively-once" sub="Say this instead" labelSize={23} at={cue(4, 0.2)} badge={{ kind: 'check', at: cue(4, 0.6) }} />
    </>
  );
};

// 11. Mistake 2: splitting dedup in Redis and state update in PostgreSQL.
const MistakeSplitStore: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[610, 410]} to={[1030, 410]} at={cue(1, 0.1)} tone="red" dashed arrow label="Crash window between steps" />
      <Card
        x={410}
        y={410}
        w={400}
        h={160}
        variant="outline"
        tone="red"
        icon={Database}
        label="1. Check Redis"
        sub="Separate store"
        labelSize={22}
        at={cue(0, 0.2)}
        badge={{ kind: 'x', at: cue(2, 0.1) }}
      />
      <Card
        x={1280}
        y={410}
        w={500}
        h={160}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="2. Update PostgreSQL"
        sub="Drops update or runs twice"
        labelSize={22}
        at={cue(1, 0.2)}
        badge={{ kind: 'x', at: cue(2, 0.3) }}
      />
      <Card
        x={960}
        y={725}
        w={1040}
        h={170}
        tone="green"
        icon={Lock}
        label="Keep processed_events in the same DB transaction"
        sub="Atomic commit with your business table"
        labelSize={24}
        at={cue(3, 0.2)}
        badge={{ kind: 'check', at: cue(3, 0.7) }}
      />
    </>
  );
};

// 12. Mistake 3: never pruning processed_events table.
const MistakePruning: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[630, 515]} to={[810, 515]} at={cue(1, 0.1)} tone="teal" arrow />
      <Link from={[1230, 515]} to={[1410, 515]} at={cue(2, 0.1)} tone="green" arrow />
      <Card
        x={420}
        y={515}
        w={420}
        h={185}
        variant="outline"
        tone="amber"
        icon={TriangleAlert}
        label="Unbounded table"
        sub="Never pruned → bloats DB"
        labelSize={23}
        at={cue(0, 0.2)}
        badge={{ kind: 'warn', at: cue(0, 0.7) }}
      />
      <Card
        x={1020}
        y={515}
        w={420}
        h={185}
        variant="outline"
        tone="teal"
        icon={CalendarClock}
        label="Partition / expire rows"
        sub="Past broker retention (30 days)"
        labelSize={22}
        at={cue(1, 0.2)}
      />
      <Card
        x={1600}
        y={515}
        w={380}
        h={185}
        tone="green"
        icon={Check}
        label="Lean dedup table"
        sub="Fast primary key lookups"
        labelSize={22}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 0.6) }}
      />
    </>
  );
};

// 13. Close: Chapter 11 done -> Chapter 12 (12.1 Rate limiting fundamentals).
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'True exactly-once delivery is impossible',
    'At-least-once + atomic DB dedup = effectively-once',
    'External sinks still need idempotency',
  ];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.1) + i * 14, 10);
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
      <Card x={960} y={790} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 12.1 Rate limiting fundamentals" labelSize={26} at={cue(1, 0.4)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.3)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: 1st delivery succeeds atomically; 2nd redelivery hits PK conflict -> blocked. */
const ThumbArt: FC = () => {
  return (
    <>
      <Link from={[1420, 390]} to={[1500, 390]} at={-1} tone="green" arrow />
      <Link from={[1420, 665]} to={[1500, 665]} at={-1} tone="red" dashed arrow />
      <Card x={1305} y={390} w={230} h={145} variant="outline" tone="teal" icon={Database} label="evt_4812a (1st)" sub="Insert PK + row" labelSize={17} at={-1} />
      <Card x={1665} y={390} w={330} h={145} tone="green" icon={Package} label="Shipment saved" sub="Atomic COMMIT" labelSize={20} at={-1} badge={{ kind: 'check', at: -1 }} />

      <Card x={1305} y={665} w={230} h={145} variant="outline" tone="amber" icon={RefreshCw} label="evt_4812a (2nd)" sub="Redelivery" labelSize={17} at={-1} />
      <Card x={1665} y={665} w={330} h={145} variant="outline" tone="red" icon={KeyRound} label="PK conflict" sub="0 duplicate ships" labelSize={20} at={-1} badge={{ kind: 'x', at: -1 }} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 11.4', title: '==Delivery== & deduplication', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 17.3 },
  { Scene: ExactlyOnceImpossible, still: 15.6 },
  { Scene: AtMostOnce, still: 14.4 },
  { Scene: AtLeastOnce, still: 14.4 },
  { Scene: EffectivelyOnce, still: 14.7 },
  { Scene: MythKafkaEos, still: 19.3 },
  { Scene: DedupSchema, still: 13.1 },
  { Scene: FirstDeliveryTx, still: 13.4 },
  { Scene: DuplicateConflict, still: 11.1 },
  { Scene: MistakeTerminology, still: 16.5 },
  { Scene: MistakeSplitStore, still: 15.1 },
  { Scene: MistakePruning, still: 11.3 },
  { Scene: Close, still: 11.9 },
];
