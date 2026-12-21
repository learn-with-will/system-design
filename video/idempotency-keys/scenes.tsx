// Scenes for lesson 13.3, "Idempotency keys". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Ban,
  Check,
  Clock,
  Code2,
  Database,
  KeyRound,
  Lock,
  RefreshCw,
  Server,
  ShieldAlert,
  Smartphone,
  TriangleAlert,
  WifiOff,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: Maya pays $38, tunnel drops 201 Created, retry charges $76.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[485, 520]} to={[775, 520]} at={cue(1, 0.2)} tone="amber" arrow label="201 dropped" packetAt={cue(2, 0.1)} packetDur={14} />
      <Link from={[1145, 520]} to={[1400, 520]} at={cue(3, 0.0)} tone="red" arrow label="Blind retry" packetAt={cue(3, 0.1)} packetDur={12} />

      <Card x={305} y={520} w={360} h={195} variant="outline" tone="blue" icon={Smartphone} label="Maya's phone" sub="Clicks Pay $38" labelSize={22} at={cue(1, 0.0)} />
      <Card x={960} y={520} w={370} h={195} variant="outline" tone="amber" icon={WifiOff} label="Subway tunnel" sub="201 Created lost in flight" labelSize={22} at={cue(2, 0.1)} />
      <Card
        x={1595}
        y={520}
        w={390}
        h={195}
        tone="red"
        icon={ShieldAlert}
        label="$76 double charge!"
        sub="2 orders from 1 retry"
        labelSize={22}
        at={cue(3, 0.1)}
        alertAt={cue(3, 0.3)}
        badge={{ kind: 'x', at: cue(3, 0.5) }}
      />
    </>
  );
};

// 2. Pattern steps 1 & 2: client generates UUIDv4 in Idempotency-Key header; server checks (user_id, key).
const PatternGenerateLookup: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[805, 525]} to={[1115, 525]} at={cue(1, 0.4)} tone="teal" arrow label="Idempotency-Key" packetEvery={20} packetDur={14} />

      <Card
        x={515}
        y={525}
        w={580}
        h={260}
        variant="outline"
        tone="blue"
        icon={KeyRound}
        label="1. Client app"
        sub="Generates UUIDv4 on Pay · Reuses same key on retries"
        labelSize={24}
        at={cue(1, 0.1)}
      />
      <Card
        x={1405}
        y={525}
        w={580}
        h={260}
        variant="outline"
        tone="teal"
        icon={Database}
        label="2. Server table"
        sub="PostgreSQL / Redis lookup scoped to (user_id, key)"
        labelSize={24}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.6) }}
      />
    </>
  );
};

// 3. Pattern steps 3 & 4: mark IN_PROGRESS + body hash -> save 201 + COMPLETED -> replay saved JSON.
const PatternRecordReplay: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[815, 525]} to={[1105, 525]} at={cue(2, 0.0)} tone="green" arrow label="Same key retry" packetEvery={20} packetDur={14} />

      <Card
        x={515}
        y={525}
        w={600}
        h={260}
        variant="outline"
        tone="blue"
        icon={Database}
        label="3. First time seen"
        sub="IN_PROGRESS + body hash → Commit → Save 201 COMPLETED"
        labelSize={24}
        at={cue(0, 0.1)}
      />
      <Card
        x={1405}
        y={525}
        w={600}
        h={260}
        tone="green"
        icon={Check}
        label="4. Retry with same key"
        sub="Skip business logic · Return exact saved JSON"
        labelSize={24}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.6) }}
      />
    </>
  );
};

// 4. Sequence part 1: BookShelf App -> atomic commit ord_9941 + 201 -> 201 lost in subway tunnel.
const SequenceLostReply: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[465, 520]} to={[760, 520]} at={cue(0, 0.2)} tone="blue" arrow label="POST /orders" packetAt={cue(0, 0.3)} packetDur={14} />
      <Link from={[1160, 520]} to={[1450, 520]} at={cue(3, 0.0)} tone="red" dashed arrow label="201 lost" packetAt={cue(3, 0.1)} packetDur={12} />

      <Card x={300} y={520} w={330} h={195} variant="outline" tone="blue" icon={Smartphone} label="BookShelf app" sub="Key: 7f8c-1a2e" labelSize={22} at={cue(0, 0.1)} />
      <Card
        x={960}
        y={520}
        w={400}
        h={195}
        tone="green"
        icon={Database}
        label="Checkout API + DB"
        sub="Atomic commit: ord_9941 + 201"
        labelSize={22}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.4) }}
      />
      <Card
        x={1620}
        y={520}
        w={340}
        h={195}
        variant="outline"
        tone="red"
        icon={WifiOff}
        label="Subway tunnel"
        sub="Phone times out"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.5) }}
      />
    </>
  );
};

// 5. Sequence part 2: retry with same key -> finds COMPLETED -> replays cached 201 Created.
const SequenceSafeReplay: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[465, 510]} to={[770, 510]} at={cue(1, 0.2)} tone="blue" arrow label="Retry + backoff" packetAt={cue(1, 0.3)} packetDur={14} />
      <Link from={[1150, 510]} to={[1435, 510]} at={cue(2, 0.2)} tone="green" arrow label="Cached JSON" packetAt={cue(3, 0.1)} packetDur={14} />

      <Card x={300} y={510} w={330} h={190} variant="outline" tone="blue" icon={Smartphone} label="BookShelf app" sub="Same key: 7f8c-1a2e" labelSize={22} at={cue(1, 0.1)} />
      <Card x={960} y={510} w={380} h={190} variant="outline" tone="teal" icon={Database} label="Idempotency DB" sub="Finds COMPLETED · ord_9941" labelSize={22} at={cue(2, 0.1)} />
      <Card
        x={1615}
        y={510}
        w={360}
        h={190}
        tone="green"
        icon={Check}
        label="201 Created replayed"
        sub="Zero duplicate charges"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.5) }}
      />
      <Chip x={960} y={795} icon={Check} text="Exact saved receipt returned · Zero duplicate order" tone="green" at={cue(3, 0.4)} />
    </>
  );
};

// 6. Edge case 1: concurrent double-clicks 50ms apart while IN_PROGRESS -> 409 Conflict + Retry-After: 1.
const EdgeCaseConcurrent: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[505, 520]} to={[775, 520]} at={cue(2, 0.0)} tone="amber" arrow packetAt={cue(2, 0.1)} packetDur={12} />
      <Link from={[1145, 520]} to={[1415, 520]} at={cue(3, 0.0)} tone="red" arrow packetAt={cue(3, 0.1)} packetDur={12} />

      <Card x={320} y={520} w={370} h={195} variant="outline" tone="amber" icon={Smartphone} label="Double-click (50 ms)" sub="2nd call arrives mid-flight" labelSize={22} at={cue(1, 0.1)} />
      <Card x={960} y={520} w={370} h={195} variant="outline" tone="amber" icon={Clock} label="Key: IN_PROGRESS" sub="1st request still running" labelSize={22} at={cue(2, 0.1)} />
      <Card
        x={1600}
        y={520}
        w={370}
        h={195}
        variant="outline"
        tone="red"
        icon={Ban}
        label="409 Conflict"
        sub="Retry-After: 1 · Waits safely"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'warn', at: cue(3, 0.5) }}
      />
    </>
  );
};

// 7. Edge case 2: same key reused for $99 cart instead of $38 -> 422 Unprocessable Entity.
const EdgeCasePayloadMismatch: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[500, 520]} to={[775, 520]} at={cue(1, 0.1)} tone="amber" arrow packetAt={cue(1, 0.2)} packetDur={12} />
      <Link from={[1145, 520]} to={[1415, 520]} at={cue(2, 0.1)} tone="red" arrow packetAt={cue(2, 0.2)} packetDur={12} />

      <Card x={320} y={520} w={360} h={195} variant="outline" tone="blue" icon={KeyRound} label="Key: 7f8c-1a2e" sub="Saved request_hash: $38" labelSize={22} at={cue(0, 0.1)} />
      <Card x={960} y={520} w={370} h={195} variant="outline" tone="amber" icon={TriangleAlert} label="Reused for $99 cart" sub="Hash mismatch!" labelSize={22} at={cue(1, 0.1)} />
      <Card
        x={1600}
        y={520}
        w={370}
        h={195}
        tone="red"
        icon={Ban}
        label="422 Unprocessable"
        sub="Reject mismatched body"
        labelSize={22}
        at={cue(2, 0.2)}
        alertAt={cue(2, 0.4)}
        badge={{ kind: 'x', at: cue(2, 0.6) }}
      />
    </>
  );
};

// 8. Myth vs fact: server-generated key fails on dropped reply; client must generate before attempt #1.
const MythClientVsServerKey: FC = () => {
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
        label="“Generating the idempotency key on the server is simpler”"
        labelSize={22}
        at={cue(0, 0.2)}
        strikeAt={cue(1, 0.1)}
      />
      <Card
        x={535}
        y={625}
        w={620}
        h={230}
        variant="outline"
        tone="red"
        icon={Server}
        label="Server-generated key"
        sub="Dropped reply = client never learns key = double charge"
        labelSize={23}
        at={cue(1, 0.2)}
        badge={{ kind: 'x', at: cue(2, 0.2) }}
      />
      <Card
        x={1385}
        y={625}
        w={620}
        h={230}
        tone="green"
        icon={KeyRound}
        label="Client-generated UUID"
        sub="Created before attempt #1 and reused on retries"
        labelSize={23}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.4) }}
      />
    </>
  );
};

// 9. Try it: HTTP request contract & PostgreSQL idempotency_keys schema.
const ContractAndSchema: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const leftO = ease(frame, cue(0, 0.1), 10);
  const rightO = ease(frame, cue(1, 0.1), 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 110,
          top: 295,
          width: 760,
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
          <Code2 size={19} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          POST /api/v1/orders
        </div>
        <div>Idempotency-Key:</div>
        <div style={{ color: theme.tones.teal, marginBottom: 12 }}>7f8c1a2e-4b6d-4911-b0e7-...</div>
        <div style={{ color: '#94a3b8' }}>&#123;</div>
        <div>&nbsp;&nbsp;"items": [&#123; "book_id": 42, "quantity": 2 &#125;]</div>
        <div style={{ color: '#94a3b8' }}>&#125;</div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 910,
          top: 295,
          width: 900,
          height: 390,
          borderRadius: 22,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '26px 34px',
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
          <Database size={19} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          schema/idempotency-keys.sql
        </div>
        <div style={{ color: theme.tones.green }}>PRIMARY KEY (user_id, key)</div>
        <div>request_hash TEXT NOT NULL,</div>
        <div>status IN ('IN_PROGRESS', 'COMPLETED'),</div>
        <div>response_status INT, response_body JSONB,</div>
        <div style={{ color: theme.tones.amber }}>expires_at: NOW() + INTERVAL '24 hours'</div>
      </div>

      <Chip x={960} y={805} text="Scoped to (user_id, key) · Nightly cleanup past 24 hours" tone="teal" at={cue(2, 0.1)} />
    </>
  );
};

// 10. Mistakes 1 & 2: global key table & skipping request_hash check.
const MistakesScopeAndHash: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={530}
        y={535}
        w={640}
        h={290}
        variant="outline"
        tone="red"
        icon={KeyRound}
        label="Mistake 1: Global key table"
        sub="Omitting user_id lets callers read another user's receipt"
        labelSize={24}
        at={cue(1, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.2) }}
      />
      <Card
        x={1390}
        y={535}
        w={640}
        h={290}
        variant="outline"
        tone="red"
        icon={RefreshCw}
        label="Mistake 2: Skip request_hash"
        sub="Hides buggy key reuse across different carts"
        labelSize={24}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.6) }}
      />
    </>
  );
};

// 11. Mistake 3: keeping IN_PROGRESS locks forever after a server crash.
const MistakeStuckLock: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[490, 530]} to={[775, 530]} at={cue(1, 0.1)} tone="red" arrow />
      <Link from={[1145, 530]} to={[1420, 530]} at={cue(2, 0.1)} tone="green" arrow />

      <Card x={315} y={530} w={350} h={195} variant="outline" tone="amber" icon={Server} label="Server crashes" sub="Before payment provider" labelSize={22} at={cue(1, 0.0)} />
      <Card
        x={960}
        y={530}
        w={370}
        h={195}
        variant="outline"
        tone="red"
        icon={Lock}
        label="Stuck IN_PROGRESS"
        sub="Locks shopper out forever"
        labelSize={22}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(0, 0.6) }}
      />
      <Card
        x={1605}
        y={530}
        w={370}
        h={195}
        variant="outline"
        tone="green"
        icon={Clock}
        label="Timeout or delete lock"
        sub="Shopper can retry safely"
        labelSize={22}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.5) }}
      />
    </>
  );
};

// 12. Close: Recap + next lesson 13.4.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Client generates UUID in Idempotency-Key header',
    'Store (user_id, key, request_hash, response) for 24h',
    '409 Conflict on races · 422 on payload mismatch',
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
      <Card x={960} y={785} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 13.4 Workshop: reliable order checkout" labelSize={26} at={cue(3, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(3, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: Retry POST /orders (7f8c-1a2e) -> Idempotency DB (COMPLETED) -> Cached 201 Created. */
const ThumbArt: FC = () => {
  return (
    <>
      <Link from={[1430, 395]} to={[1550, 395]} at={-1} tone="teal" arrow />
      <Link from={[1690, 470]} to={[1500, 595]} at={-1} tone="green" arrow />
      <Card x={1310} y={395} w={240} h={150} variant="outline" tone="blue" icon={RefreshCw} label="Retry POST" sub="Key: 7f8c-1a2e" labelSize={18} at={-1} />
      <Card x={1690} y={395} w={280} h={150} variant="outline" tone="teal" icon={Database} label="Idempotency DB" sub="Status: COMPLETED" labelSize={18} at={-1} />
      <Card x={1500} y={675} w={420} h={160} tone="green" icon={Check} label="Cached 201 Created" sub="ord_9941 · Zero double charges" labelSize={20} at={-1} badge={{ kind: 'check', at: -1 }} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 13.3', title: '==Idempotency== keys', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 15.6 },
  { Scene: PatternGenerateLookup, still: 14.3 },
  { Scene: PatternRecordReplay, still: 13.2 },
  { Scene: SequenceLostReply, still: 15.7 },
  { Scene: SequenceSafeReplay, still: 15.5 },
  { Scene: EdgeCaseConcurrent, still: 14.9 },
  { Scene: EdgeCasePayloadMismatch, still: 14.2 },
  { Scene: MythClientVsServerKey, still: 11.2 },
  { Scene: ContractAndSchema, still: 14.4 },
  { Scene: MistakesScopeAndHash, still: 12.5 },
  { Scene: MistakeStuckLock, still: 10.6 },
  { Scene: Close, still: 17.0 },
];
