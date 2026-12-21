// Scenes for lesson 13.4, "Workshop: reliable order checkout". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Check,
  Code2,
  Database,
  Layers,
  Lock,
  PackageCheck,
  RefreshCw,
  Server,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  TriangleAlert,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: 10,000 copies, 500 req/s surge -> tiny ACID sync path + rate limits/idempotency -> Kafka events.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[495, 520]} to={[770, 520]} at={cue(4, 0.0)} tone="teal" arrow packetEvery={16} packetDur={12} />
      <Link from={[1150, 520]} to={[1420, 520]} at={cue(5, 0.1)} tone="green" arrow packetEvery={18} packetDur={14} />

      <Card x={315} y={520} w={360} h={200} variant="outline" tone="amber" icon={Zap} label="10,000 copies · 500/s" sub="Flaky mobile · Bots · Double-clicks" labelSize={21} at={cue(0, 0.1)} />
      <Card x={960} y={520} w={380} h={200} variant="outline" tone="teal" icon={ShieldCheck} label="Tiny ACID sync path" sub="Rate limits + Idempotency" labelSize={22} at={cue(4, 0.1)} />
      <Card
        x={1605}
        y={520}
        w={370}
        h={200}
        variant="outline"
        tone="green"
        icon={Layers}
        label="Deduplicated Kafka"
        sub="Warehouse · Email · Analytics"
        labelSize={22}
        at={cue(5, 0.2)}
        badge={{ kind: 'check', at: cue(5, 0.5) }}
      />
    </>
  );
};

// 2. Requirements & constraints: 2x2 grid of 4 non-functional rules.
const RequirementsGrid: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={540}
        y={390}
        w={600}
        h={210}
        variant="outline"
        tone="teal"
        icon={ShieldCheck}
        label="Zero overselling / double charge"
        sub="CP behavior for checkout"
        labelSize={22}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(1, 0.5) }}
      />
      <Card
        x={1380}
        y={390}
        w={600}
        h={210}
        variant="outline"
        tone="blue"
        icon={RefreshCw}
        label="Read-Your-Writes"
        sub="Shoppers see new order right away"
        labelSize={22}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.5) }}
      />
      <Card
        x={540}
        y={670}
        w={600}
        h={210}
        variant="outline"
        tone="green"
        icon={Layers}
        label="Isolated outages"
        sub="Email/Analytics never fail checkout"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.5) }}
      />
      <Card
        x={1380}
        y={670}
        w={600}
        h={210}
        variant="outline"
        tone="amber"
        icon={ShieldAlert}
        label="10 attempts/min bot cap"
        sub="No race leaks across 6 gateways"
        labelSize={22}
        at={cue(4, 0.1)}
        badge={{ kind: 'check', at: cue(4, 0.5) }}
      />
    </>
  );
};

// 3. Step 1: 6 Envoy gateways + shared Redis Lua Sliding Window Counter (10/min, fail-closed).
const FrontDoorRateLimit: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[490, 525]} to={[770, 525]} at={cue(0, 0.3)} tone="blue" arrow label="10/min per user_id" packetEvery={18} packetDur={14} />
      <Link from={[1150, 525]} to={[1420, 525]} at={cue(2, 0.1)} tone="green" arrow />

      <Card x={315} y={525} w={350} h={195} variant="outline" tone="blue" icon={Server} label="6 Envoy gateways" sub="Front door protection" labelSize={22} at={cue(0, 0.1)} />
      <Card x={960} y={525} w={380} h={195} tone="teal" icon={Database} label="Shared Redis Lua" sub="Sliding Window · Atomic" labelSize={22} at={cue(1, 0.1)} />
      <Card
        x={1605}
        y={525}
        w={370}
        h={195}
        variant="outline"
        tone="green"
        icon={Lock}
        label="Fail-closed /checkout"
        sub="Stops automated bot floods"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.4) }}
      />
    </>
  );
};

// 4. Step 2: Full Jitter + Idempotency-Key -> Order Service + PostgreSQL (201 replay / 409 / reject mismatch).
const SafeClientServerRetries: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[755, 505]} to={[1155, 505]} at={cue(0, 0.4)} tone="teal" arrow label="Idempotency-Key" packetEvery={18} packetDur={14} />

      <Card
        x={490}
        y={505}
        w={530}
        h={245}
        variant="outline"
        tone="blue"
        icon={Smartphone}
        label="Client retries + Full Jitter"
        sub="Retries 502 · 503 · 504 · Timeouts"
        labelSize={23}
        at={cue(0, 0.1)}
      />
      <Card
        x={1430}
        y={505}
        w={550}
        h={245}
        tone="green"
        icon={Database}
        label="Order service + Postgres"
        sub="201 Replay · 409 Double-click · Reject mismatch"
        labelSize={23}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(4, 0.3) }}
      />
      <Chip x={960} y={795} text="Idempotency key stored in same PostgreSQL database as orders" tone="teal" at={cue(2, 0.3)} />
    </>
  );
};

// 5. Step 3a: PostgreSQL semi-sync replication (FIRST 1 standby in second AZ).
const SemiSyncDurability: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[790, 500]} to={[1130, 500]} at={cue(1, 0.1)} tone="teal" arrow label="~1 ms semi-sync hop" packetEvery={18} packetDur={14} />

      <Card
        x={515}
        y={500}
        w={550}
        h={240}
        variant="outline"
        tone="blue"
        icon={Database}
        label="PostgreSQL primary"
        sub="AZ 1 · Paid order commit"
        labelSize={24}
        at={cue(0, 0.1)}
      />
      <Card
        x={1405}
        y={500}
        w={550}
        h={240}
        tone="green"
        icon={Database}
        label="FIRST 1 standby"
        sub="2nd AZ · Zero lost paid orders"
        labelSize={24}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.3) }}
      />
      <Chip x={960} y={795} text="Survives primary crash without cross-ocean write latency" tone="teal" at={cue(4, 0.1)} />
    </>
  );
};

// 6. Step 3b: Read-Your-Writes via commit LSN (minLsn) on /orders reload.
const ReadYourWritesLsn: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[485, 520]} to={[780, 520]} at={cue(1, 0.1)} tone="teal" arrow label="minLsn" packetAt={cue(1, 0.2)} packetDur={14} />
      <Link from={[1140, 520]} to={[1415, 520]} at={cue(2, 0.1)} tone="green" arrow packetAt={cue(2, 0.2)} packetDur={14} />

      <Card x={315} y={520} w={340} h={195} variant="outline" tone="teal" icon={Database} label="Checkout commit" sub="Returns commit LSN" labelSize={22} at={cue(1, 0.0)} />
      <Card x={960} y={520} w={360} h={195} variant="outline" tone="blue" icon={RefreshCw} label="GET /orders reload" sub="Immediate shopper refresh" labelSize={22} at={cue(0, 0.1)} />
      <Card
        x={1605}
        y={520}
        w={380}
        h={195}
        variant="outline"
        tone="green"
        icon={Check}
        label="Leader or caught-up"
        sub="Read-Your-Writes guaranteed"
        labelSize={22}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.2) }}
      />
    </>
  );
};

// 7. Step 4a: Kafka orders.placed (12 partitions, key = order_id) offloads Warehouse, Email, Analytics.
const DecoupleKafka: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[470, 520]} to={[775, 520]} at={cue(1, 0.1)} tone="blue" arrow label="key = order_id" packetEvery={16} packetDur={14} />
      <Link from={[1145, 520]} to={[1410, 520]} at={cue(2, 0.1)} tone="green" arrow />

      <Card x={305} y={520} w={330} h={195} variant="outline" tone="teal" icon={Server} label="Order service" sub="Sync path stays tiny" labelSize={22} at={cue(0, 0.1)} />
      <Card x={960} y={520} w={370} h={195} variant="outline" tone="blue" icon={Layers} label="Kafka orders.placed" sub="12 partitions" labelSize={22} at={cue(1, 0.1)} />
      <Card
        x={1605}
        y={520}
        w={390}
        h={195}
        variant="outline"
        tone="green"
        icon={Check}
        label="Warehouse · Email · Analytics"
        sub="Downstream outages isolated"
        labelSize={20}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.4) }}
      />
    </>
  );
};

// 8. Step 4b: manual commit + processed_events deduplication -> Warehouse never ships 2 boxes.
const ConsumerDeduplication: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[485, 520]} to={[770, 520]} at={cue(2, 0.1)} tone="amber" arrow packetAt={cue(2, 0.2)} packetDur={14} />
      <Link from={[1150, 520]} to={[1420, 520]} at={cue(3, 0.1)} tone="green" arrow />

      <Card x={315} y={520} w={340} h={195} variant="outline" tone="amber" icon={RefreshCw} label="Kafka redelivery" sub="After consumer crash" labelSize={22} at={cue(2, 0.0)} />
      <Card x={960} y={520} w={380} h={195} tone="teal" icon={Database} label="processed_events" sub="Manual commit + dedup check" labelSize={22} at={cue(0, 0.1)} />
      <Card
        x={1605}
        y={520}
        w={370}
        h={195}
        variant="outline"
        tone="green"
        icon={PackageCheck}
        label="Warehouse: 1 box"
        sub="Effectively-once fulfillment"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(4, 0.1) }}
      />
    </>
  );
};

// 9. End-to-end architecture flow: App -> 6 Gateways -> Order Service -> Postgres + Kafka.
const EndToEndFlow: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[370, 535]} to={[490, 535]} at={cue(1, 0.0)} tone="blue" arrow />
      <Link from={[780, 535]} to={[900, 535]} at={cue(2, 0.0)} tone="teal" arrow />
      <Link from={[1200, 500]} to={[1405, 385]} at={cue(2, 0.2)} tone="blue" arrow />
      <Link from={[1200, 570]} to={[1405, 685]} at={cue(3, 0.0)} tone="green" arrow />

      <Card x={235} y={535} w={270} h={175} variant="outline" tone="slate" icon={Smartphone} label="App" sub="Key + Full Jitter" labelSize={20} at={cue(0, 0.1)} />
      <Card x={635} y={535} w={290} h={175} variant="outline" tone="blue" icon={Server} label="6 Gateways" sub="Envoy + Redis Lua" labelSize={20} at={cue(1, 0.1)} />
      <Card x={1050} y={535} w={300} h={175} tone="teal" icon={ShieldCheck} label="Order service" sub="ACID + minLsn" labelSize={20} at={cue(2, 0.0)} />

      <Card x={1595} y={385} w={380} h={155} variant="outline" tone="blue" icon={Database} label="PostgreSQL" sub="Semi-sync FIRST 1" labelSize={21} at={cue(2, 0.3)} badge={{ kind: 'check', at: cue(2, 0.6) }} />
      <Card x={1595} y={685} w={380} h={155} variant="outline" tone="green" icon={Layers} label="Kafka → Consumers" sub="12 parts · processed_events" labelSize={21} at={cue(3, 0.1)} badge={{ kind: 'check', at: cue(3, 0.5) }} />
    </>
  );
};

// 10. Synchronous PostgreSQL transaction (checkout/place-order.sql).
const SyncTransactionSql: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const boxO = ease(frame, cue(0, 0.1), 10);
  const s1 = ease(frame, cue(1, 0.1), 10);
  const s2 = ease(frame, cue(2, 0.1), 10);
  const s3 = ease(frame, cue(3, 0.1), 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 190,
          top: 280,
          width: 1540,
          borderRadius: 22,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '26px 38px',
          fontFamily: FONT.mono,
          fontSize: 22,
          lineHeight: 1.65,
          color: '#e2e8f0',
          opacity: boxO,
          boxShadow: `0 0 28px ${alpha(theme.tones.teal, 18)}`,
        }}
      >
        <div style={{ color: theme.tones.teal, fontWeight: 700, fontFamily: FONT.sans, fontSize: 19, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>
          <Code2 size={19} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          checkout/place-order.sql · BEGIN ... COMMIT
        </div>
        <div style={{ opacity: s1 }}>
          1. INSERT INTO idempotency_keys (..., status) VALUES (..., 'IN_PROGRESS');
        </div>
        <div style={{ opacity: s2, color: theme.tones.amber }}>
          2. UPDATE books SET stock_count = stock_count - $4 WHERE stock_count &gt;= $4;
        </div>
        <div style={{ opacity: s3, color: theme.tones.green }}>
          3. INSERT INTO orders ... 'CONFIRMED'; UPDATE idempotency_keys SET status='COMPLETED', response_status=201;
        </div>
      </div>
      <Chip x={960} y={810} icon={Check} text="Atomic checkout transaction · Zero overselling · Cached 201" tone="green" at={cue(3, 0.3)} />
    </>
  );
};

// 11. Subtle gap ahead: Postgres commit vs Kafka publish -> Chapter 14 transactional outbox.
const SubtleGapOutbox: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[485, 525]} to={[775, 525]} at={cue(1, 0.1)} tone="red" dashed arrow label="Separate step" />
      <Link from={[1145, 525]} to={[1420, 525]} at={cue(2, 0.1)} tone="green" arrow label="Chapter 14" />

      <Card x={315} y={525} w={340} h={195} variant="outline" tone="blue" icon={Database} label="PostgreSQL commit" sub="Order saved" labelSize={22} at={cue(1, 0.0)} />
      <Card
        x={960}
        y={525}
        w={370}
        h={195}
        variant="outline"
        tone="amber"
        icon={TriangleAlert}
        label="Kafka publish"
        sub="Can fail independently!"
        labelSize={22}
        at={cue(1, 0.3)}
        badge={{ kind: 'warn', at: cue(1, 0.6) }}
      />
      <Card
        x={1605}
        y={525}
        w={370}
        h={195}
        tone="green"
        icon={Check}
        label="Outbox table"
        sub="Same transaction in Ch. 14"
        labelSize={22}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(3, 0.2) }}
      />
    </>
  );
};

// 12. Close: Track 2 complete -> Next Chapter 14 (14.1 Two-phase commit).
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Tiny sync path: Envoy + Redis Lua + semi-sync Postgres',
    'Full jitter retries + Idempotency keys stop duplicates',
    'Kafka + processed_events isolates downstream services',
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
              left: 310,
              top: 325 + i * 92,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 30,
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
      <Card x={960} y={785} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 14.1 Two-phase commit" labelSize={26} at={cue(1, 0.2)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.1)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: 6 Gateways -> Order Service -> Semi-sync Postgres & Kafka (12 parts). */
const ThumbArt: FC = () => {
  return (
    <>
      <Link from={[1390, 390]} to={[1525, 390]} at={-1} tone="teal" arrow />
      <Link from={[1565, 462]} to={[1335, 607]} at={-1} tone="blue" arrow />
      <Link from={[1675, 462]} to={[1675, 607]} at={-1} tone="green" arrow />
      <Card x={1255} y={390} w={270} h={145} variant="outline" tone="blue" icon={Server} label="6 Gateways" sub="Redis Lua 10/min" labelSize={18} at={-1} />
      <Card x={1675} y={390} w={300} h={145} tone="teal" icon={ShieldCheck} label="Order service" sub="ACID + Idempotency" labelSize={18} at={-1} />
      <Card x={1255} y={680} w={280} h={145} variant="outline" tone="blue" icon={Database} label="Semi-sync DB" sub="FIRST 1 standby" labelSize={18} at={-1} badge={{ kind: 'check', at: -1 }} />
      <Card x={1675} y={680} w={300} h={145} variant="outline" tone="green" icon={Layers} label="Kafka (12 parts)" sub="processed_events" labelSize={18} at={-1} badge={{ kind: 'check', at: -1 }} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 13.4', title: 'Workshop: ==reliable== checkout', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 18.8 },
  { Scene: RequirementsGrid, still: 18.2 },
  { Scene: FrontDoorRateLimit, still: 15.0 },
  { Scene: SafeClientServerRetries, still: 20.2 },
  { Scene: SemiSyncDurability, still: 16.1 },
  { Scene: ReadYourWritesLsn, still: 13.2 },
  { Scene: DecoupleKafka, still: 14.5 },
  { Scene: ConsumerDeduplication, still: 15.8 },
  { Scene: EndToEndFlow, still: 14.8 },
  { Scene: SyncTransactionSql, still: 16.9 },
  { Scene: SubtleGapOutbox, still: 14.9 },
  { Scene: Close, still: 15.2 },
];
