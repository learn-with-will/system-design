// Scenes for lesson 11.2, "Publish-subscribe messaging". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Award,
  BarChart3,
  Check,
  Clock,
  Code2,
  FileJson,
  Filter,
  GitBranch,
  Globe,
  Lock,
  Mail,
  Package,
  Radio,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  TriangleAlert,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: Direct HTTP calls couple Checkout to every downstream service.
const Hook: FC = () => {
  const { cue } = useScene();
  const targets = [
    { y: 295, label: 'Inventory', sub: 'HTTP POST', icon: Package, tone: 'blue' as const, at: cue(0, 0.3), alert: false, dashed: false },
    { y: 430, label: 'Email service', sub: 'Hangs & stalls!', icon: Mail, tone: 'red' as const, at: cue(0, 0.7), alert: true, dashed: false },
    { y: 565, label: 'Fraud service', sub: 'HTTP POST', icon: ShieldAlert, tone: 'blue' as const, at: cue(0, 1.1), alert: false, dashed: false },
    { y: 700, label: 'Analytics', sub: 'HTTP POST', icon: BarChart3, tone: 'blue' as const, at: cue(1, 0.2), alert: false, dashed: false },
    { y: 835, label: 'Loyalty points', sub: 'Edit Checkout code!', icon: Award, tone: 'amber' as const, at: cue(3, 0.2), alert: false, dashed: true },
  ];
  return (
    <>
      {targets.map((t) => (
        <Link key={t.label} from={[540, 565]} to={[1040, t.y]} at={t.at} tone={t.alert ? 'red' : t.dashed ? 'amber' : 'slate'} dashed={t.dashed} arrow />
      ))}
      <Card
        x={360}
        y={565}
        w={360}
        h={200}
        tone="teal"
        icon={ShoppingCart}
        label="BookShelf Checkout"
        sub="Tightly coupled HTTP"
        labelSize={22}
        at={cue(0, 0.1)}
        alertAt={cue(2, 0.4)}
        badge={{ kind: 'x', at: cue(2, 1.0) }}
      />
      {targets.map((t) => (
        <Card
          key={t.label}
          x={1290}
          y={t.y}
          w={500}
          h={110}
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
      <Chip x={360} y={810} text="Latency = sum of all calls" tone="red" at={cue(4, 0.2)} />
    </>
  );
};

// 2. Pub/Sub fan-out: Order Service -> orders.placed -> 4 subscribers.
const FanOut: FC = () => {
  const { cue } = useScene();
  const subs = [
    { y: 315, label: 'Warehouse Service', sub: 'Reserves shipment', icon: Package, at: cue(3, 0.0) },
    { y: 485, label: 'Email Service', sub: 'Sends receipt', icon: Mail, at: cue(3, 0.25) },
    { y: 655, label: 'Fraud Service', sub: 'Scores risk', icon: ShieldAlert, at: cue(3, 0.5) },
    { y: 825, label: 'Analytics', sub: 'Updates bestsellers', icon: BarChart3, at: cue(3, 0.75) },
  ];
  return (
    <>
      <Link from={[480, 570]} to={[715, 570]} at={cue(1, 0.2)} tone="teal" arrow label="OrderPlaced" packetEvery={20} packetDur={14} />
      {subs.map((s) => (
        <Link key={s.label} from={[1125, 570]} to={[1320, s.y]} at={s.at - 4} tone="green" arrow packetEvery={24} packetDur={16} />
      ))}
      <Card x={315} y={570} w={330} h={175} tone="teal" icon={ShoppingCart} label="Order Service" sub="Publishes once" labelSize={23} at={cue(1, 0.0)} />
      <Card x={920} y={570} w={410} h={185} tone="blue" icon={Radio} label="Topic: orders.placed" sub="Broker fan-out" labelSize={22} at={cue(2, 0.0)} />
      {subs.map((s) => (
        <Card key={s.label} x={1560} y={s.y} w={480} h={132} variant="outline" tone="green" icon={s.icon} label={s.label} sub={s.sub} labelSize={21} at={s.at} />
      ))}
    </>
  );
};

// 3. Zero publisher coupling: Loyalty Points added 6 months later with 0 edits.
const ZeroCoupling: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[480, 535]} to={[730, 535]} at={cue(0, 0.3)} tone="teal" arrow packetEvery={22} packetDur={14} />
      <Link from={[1110, 535]} to={[1310, 415]} at={cue(1, 0.2)} tone="slate" arrow />
      <Link from={[1110, 535]} to={[1310, 680]} at={cue(2, 0.2)} tone="green" arrow packetEvery={18} packetDur={14} />
      <Card
        x={315}
        y={535}
        w={330}
        h={175}
        tone="teal"
        icon={ShoppingCart}
        label="Order Service"
        sub="0 lines changed"
        labelSize={23}
        at={cue(0, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.3) }}
      />
      <Card x={920} y={535} w={380} h={175} variant="outline" tone="blue" icon={Radio} label="orders.placed" sub="Named topic" labelSize={23} at={cue(0, 0.4)} />
      <Card x={1555} y={415} w={490} h={150} variant="outline" tone="slate" icon={Package} label="Existing subscribers" sub="Warehouse · Email · Fraud · Stats" labelSize={20} at={cue(1, 0.1)} />
      <Card
        x={1555}
        y={680}
        w={490}
        h={165}
        tone="green"
        icon={Award}
        label="Loyalty Points Service"
        sub="Added 6 months later · subscribes independently"
        labelSize={21}
        at={cue(1, 0.7)}
        badge={{ kind: 'check', at: cue(2, 0.6) }}
      />
      <Chip x={920} y={845} text="Zero publisher edits needed" tone="green" at={cue(3, 0.2)} />
    </>
  );
};

// 4. Failure isolation & backpressure buffering.
const FailureIsolation: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[500, 520]} to={[730, 520]} at={cue(1, 0.2)} tone="green" arrow label="Full speed" packetEvery={14} packetDur={12} />
      <Link from={[1150, 520]} to={[1370, 520]} at={cue(3, 0.2)} tone="amber" arrow label="Drains backlog" packetAt={cue(4, 0.2)} packetDur={16} />
      <Card
        x={325}
        y={520}
        w={350}
        h={175}
        tone="green"
        icon={ShoppingCart}
        label="Checkout"
        sub="Completes orders normally"
        labelSize={23}
        at={cue(2, 0.0)}
        badge={{ kind: 'check', at: cue(2, 0.6) }}
      />
      <Card x={940} y={520} w={420} h={185} variant="outline" tone="amber" icon={Clock} label="Backpressure buffer" sub="Holds undelivered events safely" labelSize={22} at={cue(3, 0.1)} />
      <Card
        x={1575}
        y={520}
        w={410}
        h={175}
        variant="outline"
        tone="teal"
        icon={Mail}
        label="Email Service"
        sub="Down 20 min → recovers"
        labelSize={23}
        at={cue(1, 0.1)}
        alertAt={cue(1, 0.3)}
        badge={{ kind: 'check', at: cue(4, 0.4) }}
      />
      <Chip x={940} y={805} text="Subscriber outage never stalls Checkout" tone="green" at={cue(3, 0.7)} />
    </>
  );
};

// 5. Topic-based vs content-based routing.
const TopicContentRouting: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={530}
        y={520}
        w={640}
        h={280}
        variant="outline"
        tone="blue"
        icon={Globe}
        label="Topic-based routing"
        sub="Wildcard match: orders.eu.*"
        labelSize={26}
        at={cue(1, 0.1)}
      />
      <Card
        x={1390}
        y={520}
        w={640}
        h={280}
        variant="outline"
        tone="teal"
        icon={Filter}
        label="Content-based filtering"
        sub="Field match: total_cents > 10000"
        labelSize={26}
        at={cue(2, 0.2)}
      />
      <Chip x={530} y={760} text="Matches topic hierarchy" tone="blue" at={cue(1, 0.9)} />
      <Chip x={1390} y={760} text="Filters inside event payload" tone="teal" at={cue(3, 0.2)} />
    </>
  );
};

// 6. Past-tense domain events (immutable facts, not commands).
const PastTenseEvents: FC = () => {
  const { cue } = useScene();
  const events = [
    { x: 390, label: 'OrderPlaced', sub: 'Immutable fact', at: cue(0, 0.3) },
    { x: 960, label: 'PaymentCaptured', sub: 'Already happened', at: cue(1, 0.0) },
    { x: 1530, label: 'BookPriceChanged', sub: 'Shared domain truth', at: cue(1, 0.5) },
  ];
  return (
    <>
      {events.map((e) => (
        <Card
          key={e.label}
          x={e.x}
          y={510}
          w={480}
          h={210}
          variant="outline"
          tone="green"
          icon={Check}
          label={e.label}
          sub={e.sub}
          labelSize={24}
          at={e.at}
          badge={{ kind: 'check', at: e.at + 10 }}
        />
      ))}
      <Chip x={960} y={790} text="Name events in past tense — facts, not commands" tone="teal" at={cue(2, 0.2)} />
    </>
  );
};

// 7. Clean JSON event payload anatomy.
const PayloadAnatomy: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const cardO = ease(frame, cue(0, 0.1), 10);
  const metaO = ease(frame, cue(1, 0.1), 10);
  const bodyO = ease(frame, cue(2, 0.2), 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 260,
          top: 280,
          width: 780,
          borderRadius: 22,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '28px 34px',
          fontFamily: FONT.mono,
          fontSize: 22,
          lineHeight: 1.5,
          color: '#e2e8f0',
          opacity: cardO,
          boxShadow: `0 0 26px ${alpha(theme.tones.teal, 20)}`,
        }}
      >
        <div style={{ color: theme.tones.teal, fontWeight: 700, marginBottom: 10, fontFamily: FONT.sans, fontSize: 18, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          Domain event JSON
        </div>
        <div>{'{'}</div>
        <div style={{ paddingLeft: 24, opacity: metaO }}>
          <div>&quot;event_id&quot;: <span style={{ color: theme.tones.green }}>&quot;evt_4812a&quot;</span>,</div>
          <div>&quot;event_type&quot;: <span style={{ color: theme.tones.green }}>&quot;OrderPlaced&quot;</span>,</div>
          <div>&quot;schema_version&quot;: <span style={{ color: theme.tones.amber }}>1</span>,</div>
          <div>&quot;occurred_at&quot;: &quot;2026-11-28T10:15:00Z&quot;,</div>
        </div>
        <div style={{ paddingLeft: 24, opacity: bodyO }}>
          <div>&quot;payload&quot;: {'{'}</div>
          <div style={{ paddingLeft: 24 }}>
            <div>&quot;order_id&quot;: &quot;ord_9941&quot;, &quot;user_id&quot;: &quot;usr_482&quot;,</div>
            <div>&quot;total_cents&quot;: <span style={{ color: theme.tones.amber }}>3800</span>,</div>
            <div>&quot;items&quot;: [{'{'} &quot;book_id&quot;: 42, &quot;qty&quot;: 2 {'}'}]</div>
          </div>
          <div>{'}'}</div>
        </div>
        <div>{'}'}</div>
      </div>

      <Card x={1420} y={405} w={560} h={170} variant="outline" tone="green" icon={FileJson} label="Metadata envelope" sub="Unique event_id · schema_version: 1" labelSize={22} at={cue(1, 0.2)} />
      <Card x={1420} y={655} w={560} h={170} variant="outline" tone="blue" icon={ShoppingCart} label="Order payload" sub="ord_9941 · 3800 cents · book 42 × 2" labelSize={22} at={cue(2, 0.5)} />
    </>
  );
};

// 8. Deduplication IDs and Schema Registry.
const RegistryAndIds: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={530}
        y={520}
        w={640}
        h={280}
        variant="outline"
        tone="teal"
        icon={ShieldCheck}
        label="Unique event_id"
        sub="Enables consumer deduplication (11.4)"
        labelSize={25}
        at={cue(0, 0.2)}
        badge={{ kind: 'check', at: cue(0, 0.9) }}
      />
      <Card
        x={1390}
        y={520}
        w={640}
        h={280}
        tone="blue"
        icon={Code2}
        label="Schema Registry"
        sub="Avro · Protobuf · JSON Schema"
        labelSize={25}
        at={cue(1, 0.2)}
        badge={{ kind: 'check', at: cue(3, 0.2) }}
      />
      <Chip x={1390} y={760} text="Blocks silent field-renaming breaks" tone="green" at={cue(2, 0.5)} />
    </>
  );
};

// 9. Myth vs fact: keep synchronous calls for immediate user replies.
const MythSyncVsAsync: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={355}
        w={980}
        h={100}
        variant="outline"
        tone="slate"
        label="“Make every inter-service call asynchronous Pub/Sub”"
        labelSize={23}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.1)}
      />
      <Card
        x={540}
        y={615}
        w={650}
        h={235}
        tone="blue"
        icon={Lock}
        label="Keep synchronous HTTP / RPC"
        sub="Login password check · Payment card declined"
        labelSize={24}
        at={cue(1, 0.4)}
        badge={{ kind: 'check', at: cue(3, 0.3) }}
      />
      <Card
        x={1380}
        y={615}
        w={650}
        h={235}
        variant="outline"
        tone="green"
        icon={Radio}
        label="Use Pub/Sub for side effects"
        sub="Receipts · Analytics · Warehouse · Loyalty"
        labelSize={24}
        at={cue(4, 0.0)}
        badge={{ kind: 'check', at: cue(4, 0.5) }}
      />
      <Chip x={540} y={845} text="User waiting for immediate answer" tone="blue" at={cue(2, 0.2)} />
      <Chip x={1380} y={845} text="Does not block user reply" tone="green" at={cue(4, 0.2)} />
    </>
  );
};

// 10. Mistakes 1 & 2: breaking schemas and commands in shared topics.
const MistakesModeling: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={530}
        y={520}
        w={660}
        h={290}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="1. Breaking schema changes"
        sub="Renaming total_cents crashes consumers · use additive versioning"
        labelSize={23}
        at={cue(1, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.2) }}
      />
      <Card
        x={1390}
        y={520}
        w={660}
        h={290}
        variant="outline"
        tone="amber"
        icon={Mail}
        label="2. Commands in shared topics"
        sub="Publishing SendEmail couples · emit OrderPlaced instead"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'warn', at: cue(4, 0.2) }}
      />
    </>
  );
};

// 11. Mistake 3: cyclic event loops.
const CyclicLoops: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[640, 440]} to={[1280, 440]} at={cue(1, 0.2)} tone="red" arrow label="Emits Event 1" packetEvery={16} packetDur={12} />
      <Link from={[1280, 560]} to={[640, 560]} at={cue(2, 0.2)} tone="red" arrow label="Re-triggers Event 2" labelSide="below" packetEvery={16} packetDur={12} />
      <Card
        x={440}
        y={500}
        w={400}
        h={210}
        variant="outline"
        tone="red"
        icon={RefreshCw}
        label="Service A"
        sub="Triggers Service B"
        labelSize={25}
        at={cue(1, 0.0)}
        alertAt={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.3) }}
      />
      <Card
        x={1480}
        y={500}
        w={400}
        h={210}
        variant="outline"
        tone="red"
        icon={RefreshCw}
        label="Service B"
        sub="Re-triggers Service A"
        labelSize={25}
        at={cue(1, 0.5)}
        alertAt={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.4) }}
      />
      <Chip x={960} y={810} text="Infinite event storm across services" tone="red" at={cue(3, 0.2)} />
    </>
  );
};

// 12. Four Pub/Sub design rules.
const DesignRules: FC = () => {
  const { cue } = useScene();
  const rules = [
    { x: 540, y: 400, label: '1. Named topics & fan-out', sub: 'Immutable past-tense facts', icon: Radio, at: cue(1, 0.1) },
    { x: 1380, y: 400, label: '2. Buffer slow subscribers', sub: 'Zero publisher code edits', icon: Clock, at: cue(2, 0.1) },
    { x: 540, y: 690, label: '3. Versioned schemas + IDs', sub: 'Unique event_id on every message', icon: GitBranch, at: cue(3, 0.1) },
    { x: 1380, y: 690, label: '4. Sync for live replies', sub: 'Pub/Sub for async reactions', icon: Lock, at: cue(4, 0.1) },
  ];
  return (
    <>
      {rules.map((r) => (
        <Card
          key={r.label}
          x={r.x}
          y={r.y}
          w={660}
          h={205}
          variant="outline"
          tone="green"
          icon={r.icon}
          label={r.label}
          sub={r.sub}
          labelSize={24}
          at={r.at}
          badge={{ kind: 'check', at: r.at + 10 }}
        />
      ))}
    </>
  );
};

// 13. Close: recap + next lesson 11.3 Partitioned logs and consumer groups.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Zero publisher coupling · failure isolation',
    'Past-tense events · versioned schemas',
    'Sync for live replies · Pub/Sub for side effects',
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
      <Card x={960} y={790} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 11.3 Partitioned logs and consumer groups" labelSize={25} at={cue(2, 0.2)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.9)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: Order Service -> orders.placed -> 4 subscribers. */
const ThumbArt: FC = () => {
  const subs = [
    { y: 270, label: 'Warehouse', icon: Package },
    { y: 450, label: 'Email', icon: Mail },
    { y: 630, label: 'Fraud', icon: ShieldAlert },
    { y: 810, label: 'Analytics', icon: BarChart3 },
  ];
  return (
    <>
      <Link from={[1308, 540]} to={[1362, 540]} at={-1} tone="teal" arrow />
      {subs.map((s) => (
        <Link key={s.label} from={[1568, 540]} to={[1630, s.y]} at={-1} tone="green" arrow />
      ))}
      <Card x={1210} y={540} w={195} h={140} tone="teal" icon={ShoppingCart} label="Order" sub="Publishes" labelSize={18} at={-1} />
      <Card x={1465} y={540} w={205} h={140} tone="blue" icon={Radio} label="Topic" sub="orders.placed" labelSize={17} at={-1} />
      {subs.map((s) => (
        <Card key={s.label} x={1745} y={s.y} w={230} h={115} variant="outline" tone="green" icon={s.icon} label={s.label} labelSize={18} at={-1} />
      ))}
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 11.2', title: '==Publish-subscribe== messaging', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 17.2 },
  { Scene: FanOut, still: 13.8 },
  { Scene: ZeroCoupling, still: 13.6 },
  { Scene: FailureIsolation, still: 14.8 },
  { Scene: TopicContentRouting, still: 14.0 },
  { Scene: PastTenseEvents, still: 12.8 },
  { Scene: PayloadAnatomy, still: 14.9 },
  { Scene: RegistryAndIds, still: 16.7 },
  { Scene: MythSyncVsAsync, still: 16.4 },
  { Scene: MistakesModeling, still: 16.4 },
  { Scene: CyclicLoops, still: 12.2 },
  { Scene: DesignRules, still: 16.0 },
  { Scene: Close, still: 12.8 },
];
