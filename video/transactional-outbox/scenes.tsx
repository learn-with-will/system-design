// Scenes for lesson 14.3, "The transactional outbox". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Check,
  Clock,
  Code2,
  Database,
  FileText,
  HardDrive,
  Layers,
  MessageSquare,
  Package,
  RefreshCw,
  Server,
  ShieldAlert,
  ShoppingCart,
  TriangleAlert,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: Orders service writes to PostgreSQL and publishes OrderCreated to Kafka — classic dual write.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[630, 465]} to={[1135, 360]} at={cue(1, 0.1)} tone="blue" arrow label="1. INSERT order" packetAt={cue(1, 0.2)} packetDur={14} />
      <Link from={[630, 565]} to={[1135, 670]} at={cue(2, 0.1)} tone="amber" arrow label="2. PUBLISH OrderCreated" packetAt={cue(2, 0.2)} packetDur={14} />

      <Card x={390} y={515} w={480} h={245} variant="outline" tone="blue" icon={ShoppingCart} label="Orders Service" sub="BookShelf checkout saga" labelSize={23} at={cue(0, 0.1)} />
      <Card x={1440} y={355} w={600} h={195} variant="outline" tone="blue" icon={Database} label="PostgreSQL" sub="orders table" labelSize={22} at={cue(1, 0.1)} />
      <Card x={1440} y={675} w={600} h={195} variant="outline" tone="amber" icon={MessageSquare} label="Kafka" sub="OrderCreated event" labelSize={22} at={cue(2, 0.1)} />
      <Chip x={960} y={860} icon={TriangleAlert} text="Classic dual write across two separate networked systems" tone="red" at={cue(3, 0.1)} />
    </>
  );
};

// 2. Both orders fail: DB first -> crash loses event; Kafka first -> DB rollback creates ghost shipment.
const BothOrdersFail: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={525}
        w={650}
        h={315}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="DB first, Kafka second"
        sub="order_8842 commits -> crash before Kafka -> Inventory never hears"
        labelSize={23}
        at={cue(1, 0.0)}
        badge={{ kind: 'x', at: cue(2, 0.3) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={315}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="Kafka first, DB second"
        sub="Kafka accepts OrderCreated -> DB rolls back -> Ghost shipment!"
        labelSize={23}
        at={cue(3, 0.0)}
        badge={{ kind: 'x', at: cue(4, 0.3) }}
      />
    </>
  );
};

// 3. The transactional outbox pattern: write orders + outbox_events in one local ACID TX; separate relay publishes.
const TransactionalOutboxPattern: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[485, 515]} to={[675, 515]} at={cue(1, 0.1)} tone="teal" arrow label="1 local TX" packetEvery={22} packetDur={14} />
      <Link from={[1195, 515]} to={[1405, 515]} at={cue(3, 0.0)} tone="green" arrow label="Relay publishes" packetEvery={22} packetDur={14} />

      <Card x={300} y={515} w={370} h={235} variant="outline" tone="blue" icon={ShoppingCart} label="Orders Service" sub="No 2PC needed" labelSize={22} at={cue(0, 0.1)} />
      <Card
        x={935}
        y={515}
        w={520}
        h={255}
        variant="outline"
        tone="teal"
        icon={Database}
        label="PostgreSQL (ACID)"
        sub="orders + outbox_events committed together"
        labelSize={22}
        at={cue(1, 0.2)}
        badge={{ kind: 'check', at: cue(2, 0.3) }}
      />
      <Card x={1610} y={515} w={410} h={235} variant="outline" tone="green" icon={MessageSquare} label="Message Broker" sub="Receives committed rows" labelSize={22} at={cue(3, 0.1)} badge={{ kind: 'check', at: cue(3, 0.5) }} />
    </>
  );
};

// 4. Architecture flow: Orders Service -> PostgreSQL -> Debezium CDC (WAL) -> Kafka -> Inventory Consumer.
const ArchitectureFlow: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[400, 445]} to={[535, 445]} at={cue(1, 0.1)} tone="blue" arrow packetEvery={22} packetDur={12} />
      <Link from={[855, 445]} to={[995, 445]} at={cue(2, 0.0)} tone="green" arrow label="WAL" packetEvery={22} packetDur={12} />
      <Link from={[1315, 445]} to={[1455, 445]} at={cue(2, 0.4)} tone="slate" arrow packetEvery={22} packetDur={12} />
      <Link from={[1625, 550]} to={[1625, 690]} at={cue(3, 0.1)} tone="amber" arrow />

      <Card x={245} y={445} w={310} h={205} variant="outline" tone="blue" icon={ShoppingCart} label="Orders Service" sub="1 local TX" labelSize={19} at={cue(1, 0.0)} />
      <Card x={695} y={445} w={320} h={205} variant="outline" tone="teal" icon={Database} label="PostgreSQL" sub="orders + outbox_events" labelSize={19} at={cue(1, 0.3)} />
      <Card x={1155} y={445} w={320} h={205} variant="outline" tone="green" icon={FileText} label="Debezium CDC" sub="Tails WAL stream" labelSize={19} at={cue(2, 0.1)} />
      <Card x={1625} y={445} w={330} h={205} variant="outline" tone="slate" icon={Layers} label="Kafka" sub="order-events topic" labelSize={19} at={cue(2, 0.5)} />

      <Card
        x={1525}
        y={785}
        w={530}
        h={180}
        variant="outline"
        tone="amber"
        icon={Package}
        label="Inventory Consumer"
        sub="Deduplicates via processed_events"
        labelSize={21}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.5) }}
      />
    </>
  );
};

// 5. Polling publisher vs Debezium CDC.
const PollingVsCdc: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={525}
        w={650}
        h={320}
        variant="outline"
        tone="blue"
        icon={Clock}
        label="Polling Publisher"
        sub="FOR UPDATE SKIP LOCKED every 100-500 ms · Extra DB queries · Low ops complexity"
        labelSize={23}
        at={cue(1, 0.0)}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={320}
        variant="outline"
        tone="green"
        icon={FileText}
        label="Debezium CDC (WAL)"
        sub="Reads sequential WAL · Tens of ms latency · Minimal DB load · Needs Kafka Connect"
        labelSize={23}
        at={cue(2, 0.0)}
        badge={{ kind: 'check', at: cue(3, 0.3) }}
      />
    </>
  );
};

// 6. Myth vs Fact: Outbox guarantees at-least-once (not exactly-once); consumers deduplicate by event_id.
const MythAtLeastOnce: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={355}
        w={1100}
        h={100}
        variant="outline"
        tone="slate"
        label="“The transactional outbox guarantees exactly-once message delivery”"
        labelSize={22}
        at={cue(0, 0.2)}
        strikeAt={cue(1, 0.1)}
      />
      <Card
        x={535}
        y={625}
        w={620}
        h={240}
        variant="outline"
        tone="amber"
        icon={RefreshCw}
        label="Crash before checkpoint"
        sub="Publishes event_901 again after relay restarts"
        labelSize={22}
        at={cue(2, 0.0)}
        badge={{ kind: 'warn', at: cue(2, 0.4) }}
      />
      <Card
        x={1385}
        y={625}
        w={620}
        h={240}
        tone="green"
        icon={Check}
        label="At-least-once + dedupe"
        sub="Every consumer deduplicates cleanly by event_id"
        labelSize={22}
        at={cue(3, 0.0)}
        badge={{ kind: 'check', at: cue(3, 0.4) }}
      />
    </>
  );
};

// 7. Step 1: outbox_events schema & single BEGIN...COMMIT transaction.
const Step1SchemaAndTx: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const leftO = ease(frame, cue(0, 0.1), 10);
  const rightO = ease(frame, cue(2, 0.0), 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 110,
          top: 295,
          width: 810,
          height: 390,
          borderRadius: 22,
          border: `2.5px solid ${theme.tones.blue}`,
          background: `color-mix(in srgb, ${theme.tones.blue} 7%, #050708)`,
          padding: '26px 32px',
          boxSizing: 'border-box',
          fontFamily: FONT.mono,
          fontSize: 21,
          lineHeight: 1.65,
          color: '#e2e8f0',
          opacity: leftO,
          boxShadow: `0 0 26px ${alpha(theme.tones.blue, 18)}`,
        }}
      >
        <div style={{ color: theme.tones.blue, fontWeight: 700, fontFamily: FONT.sans, fontSize: 19, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
          <Database size={19} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          outbox-schema.sql
        </div>
        <div>CREATE TABLE outbox_events (</div>
        <div style={{ color: theme.tones.green }}>&nbsp;&nbsp;id UUID PRIMARY KEY,</div>
        <div>&nbsp;&nbsp;aggregate_type TEXT, aggregate_id TEXT,</div>
        <div>&nbsp;&nbsp;event_type TEXT, payload JSONB</div>
        <div>);</div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 960,
          top: 295,
          width: 850,
          height: 390,
          borderRadius: 22,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '26px 32px',
          boxSizing: 'border-box',
          fontFamily: FONT.mono,
          fontSize: 21,
          lineHeight: 1.65,
          color: '#e2e8f0',
          opacity: rightO,
          boxShadow: `0 0 26px ${alpha(theme.tones.teal, 18)}`,
        }}
      >
        <div style={{ color: theme.tones.teal, fontWeight: 700, fontFamily: FONT.sans, fontSize: 19, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
          <Code2 size={19} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          create-order.sql
        </div>
        <div>BEGIN;</div>
        <div>INSERT INTO orders VALUES ('order_8842', ...);</div>
        <div style={{ color: theme.tones.amber }}>INSERT INTO outbox_events</div>
        <div>&nbsp;&nbsp;(..., 'order_8842', 'OrderCreated', ...);</div>
        <div style={{ color: theme.tones.green }}>COMMIT;</div>
      </div>

      <Chip x={960} y={805} icon={Check} text="aggregate_id = Kafka partition key keeps order events in order" tone="teal" at={cue(3, 0.1)} />
    </>
  );
};

// 8. Step 2: Debezium EventRouter reads WAL INSERTs and routes to outbox.event.Order keyed by aggregate_id.
const Step2DebeziumRouter: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[535, 515]} to={[685, 515]} at={cue(1, 0.0)} tone="teal" arrow packetAt={cue(2, 0.1)} packetDur={14} />
      <Link from={[1235, 515]} to={[1385, 515]} at={cue(3, 0.0)} tone="green" arrow packetAt={cue(3, 0.1)} packetDur={14} />

      <Card x={320} y={515} w={430} h={235} variant="outline" tone="teal" icon={Database} label="PostgreSQL WAL" sub="outbox_events INSERTs" labelSize={22} at={cue(0, 0.1)} />
      <Card
        x={960}
        y={515}
        w={550}
        h={250}
        variant="outline"
        tone="blue"
        icon={Server}
        label="Debezium EventRouter"
        sub="pgoutput · route.by.field: aggregate_type · key: aggregate_id"
        labelSize={21}
        at={cue(1, 0.1)}
      />
      <Card
        x={1605}
        y={515}
        w={440}
        h={235}
        variant="outline"
        tone="green"
        icon={Layers}
        label="outbox.event.Order"
        sub="Payload emitted keyed by order_id"
        labelSize={21}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.5) }}
      />
    </>
  );
};

// 9. Step 3: Consumer deduplication with processed_events (ON CONFLICT DO NOTHING) + inventory update.
const Step3ConsumerDedupe: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const o1 = ease(frame, cue(0, 0.1), 10);
  const o2 = ease(frame, cue(1, 0.1), 10);
  const o3 = ease(frame, cue(2, 0.1), 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 220,
          top: 280,
          width: 1480,
          height: 445,
          borderRadius: 24,
          border: `2.5px solid ${theme.tones.green}`,
          background: `color-mix(in srgb, ${theme.tones.green} 7%, #050708)`,
          padding: '28px 42px',
          boxSizing: 'border-box',
          fontFamily: FONT.mono,
          fontSize: 24,
          lineHeight: 1.65,
          color: '#e2e8f0',
          opacity: o1,
          boxShadow: `0 0 30px ${alpha(theme.tones.green, 18)}`,
        }}
      >
        <div style={{ color: theme.tones.green, fontWeight: 700, fontFamily: FONT.sans, fontSize: 20, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
          <Code2 size={20} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          inventory-consumer.sql
        </div>
        <div>BEGIN;</div>
        <div style={{ color: theme.tones.amber, opacity: o2 }}>INSERT INTO processed_events (event_id) VALUES ('0192b1e4...')</div>
        <div style={{ color: theme.tones.amber, opacity: o2 }}>&nbsp;&nbsp;ON CONFLICT (event_id) DO NOTHING;</div>
        <div style={{ opacity: o3, marginTop: 8 }}>-- Proceed only if 1 row inserted:</div>
        <div style={{ opacity: o3 }}>UPDATE inventory SET stock_count = stock_count - 1 WHERE stock_count &gt; 0;</div>
        <div style={{ color: theme.tones.green, opacity: o3 }}>COMMIT;</div>
      </div>

      <Chip x={960} y={825} icon={Check} text="Crash anywhere: no lost or double-applied reservations" tone="green" at={cue(3, 0.1)} />
    </>
  );
};

// 10. Mistakes 1 & 2: Calling Kafka inside open DB transaction & letting outbox_events grow forever.
const MistakesBrokerAndGrowth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={525}
        w={650}
        h={315}
        variant="outline"
        tone="red"
        icon={MessageSquare}
        label="Kafka call inside DB TX"
        sub="5s broker stall holds locks & exhausts the connection pool"
        labelSize={23}
        at={cue(1, 0.0)}
        badge={{ kind: 'x', at: cue(2, 0.2) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={315}
        variant="outline"
        tone="amber"
        icon={Database}
        label="Unbounded outbox_events"
        sub="With CDC, DELETE in same TX or drop daily partitions — WAL keeps INSERT"
        labelSize={23}
        at={cue(3, 0.0)}
        badge={{ kind: 'warn', at: cue(3, 0.5) }}
      />
    </>
  );
};

// 11. Mistakes 3 & 4: Forgetting replication slot alerts & skipping consumer processed_events idempotency.
const MistakesSlotsAndDedupe: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={525}
        w={650}
        h={315}
        variant="outline"
        tone="red"
        icon={HardDrive}
        label="No replication slot alerts"
        sub="Stopped Debezium retains WAL files until primary disk fills up"
        labelSize={23}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.1) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={315}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="Skipping processed_events"
        sub="Relay restarts trigger duplicate charges or double deductions"
        labelSize={23}
        at={cue(3, 0.0)}
        badge={{ kind: 'x', at: cue(4, 0.2) }}
      />
    </>
  );
};

// 12. Close: Recap + next lesson 14.4 Consensus and the Raft algorithm.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Write domain row + outbox_events in one local ACID TX',
    'Relay via polling worker or low-latency Debezium CDC',
    'Pair at-least-once relay with processed_events dedupe',
  ];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.1) + i * 12, 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 270,
              top: 325 + i * 92,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 28,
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
      <Card x={960} y={785} w={1120} h={140} variant="outline" icon={ArrowRight} label="Next · 14.4 Consensus and the Raft algorithm" labelSize={26} at={cue(3, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(3, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: PostgreSQL (orders + outbox_events) -> Debezium CDC (WAL) -> Kafka. */
const ThumbArt: FC = () => {
  return (
    <>
      <Link from={[1430, 385]} to={[1550, 385]} at={-1} tone="green" arrow />
      <Link from={[1690, 460]} to={[1500, 595]} at={-1} tone="teal" arrow />
      <Card x={1305} y={385} w={250} h={150} variant="outline" tone="blue" icon={Database} label="PostgreSQL" sub="orders + outbox" labelSize={18} at={-1} badge={{ kind: 'check', at: -1 }} />
      <Card x={1690} y={385} w={270} h={150} variant="outline" tone="green" icon={FileText} label="Debezium CDC" sub="Tails WAL stream" labelSize={18} at={-1} />
      <Card x={1500} y={675} w={420} h={160} variant="outline" tone="teal" icon={Layers} label="Kafka + Idempotent DB" sub="No dual-write drift" labelSize={20} at={-1} badge={{ kind: 'check', at: -1 }} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 14.3', title: 'The transactional ==outbox==', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 13.5 },
  { Scene: BothOrdersFail, still: 16.6 },
  { Scene: TransactionalOutboxPattern, still: 14.5 },
  { Scene: ArchitectureFlow, still: 17.2 },
  { Scene: PollingVsCdc, still: 17.4 },
  { Scene: MythAtLeastOnce, still: 16.8 },
  { Scene: Step1SchemaAndTx, still: 15.5 },
  { Scene: Step2DebeziumRouter, still: 14.4 },
  { Scene: Step3ConsumerDedupe, still: 15.8 },
  { Scene: MistakesBrokerAndGrowth, still: 15.9 },
  { Scene: MistakesSlotsAndDedupe, still: 16.9 },
  { Scene: Close, still: 17.1 },
];
