// Scenes for lesson 14.1, "Two-phase commit". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Ban,
  Check,
  Clock,
  Code2,
  Database,
  FileText,
  GitBranch,
  Lock,
  Network,
  Server,
  ShieldAlert,
  ShoppingCart,
  TriangleAlert,
  WifiOff,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: Single PostgreSQL BEGIN...COMMIT vs split orders & inventory where orders commits and inventory crashes.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={430} y={295} caps size={21} tone="blue" at={cue(0, 0.1)}>
        Before: 1 database
      </Label>
      <Card
        x={430}
        y={525}
        w={560}
        h={310}
        variant="outline"
        tone="blue"
        icon={Database}
        label="Single PostgreSQL"
        sub="BEGIN ... COMMIT: insert order + decrement stock_count atomically"
        labelSize={23}
        at={cue(0, 0.2)}
        badge={{ kind: 'check', at: cue(1, 0.2) }}
      />

      <Label x={1350} y={295} caps size={21} tone="red" at={cue(2, 0.0)}>
        After: Split databases
      </Label>
      <Link from={[1210, 440]} to={[1345, 440]} at={cue(2, 0.3)} tone="slate" arrow />
      <Card x={1060} y={440} w={300} h={165} variant="outline" tone="green" icon={Database} label="Orders DB" sub="Commits order!" labelSize={20} at={cue(2, 0.2)} badge={{ kind: 'check', at: cue(2, 0.6) }} />
      <Card
        x={1520}
        y={440}
        w={340}
        h={165}
        tone="red"
        icon={ShieldAlert}
        label="Inventory DB crashes"
        sub="1 ms later · No stock reserved"
        labelSize={20}
        at={cue(3, 0.0)}
        alertAt={cue(3, 0.2)}
        badge={{ kind: 'x', at: cue(3, 0.4) }}
      />
      <Chip x={1350} y={705} icon={TriangleAlert} text="Confirmed order for an unreserved book!" tone="red" at={cue(3, 0.6)} />
    </>
  );
};

// 2. Term & two rounds: central coordinator splits commit into Phase 1 (Prepare & Vote) and Phase 2 (Commit or Abort).
const TwoRounds: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[710, 470]} to={[1030, 390]} at={cue(1, 0.2)} tone="blue" arrow label="Phase 1: Prepare & Vote" packetEvery={22} packetDur={14} />
      <Link from={[710, 560]} to={[1030, 640]} at={cue(2, 0.1)} tone="teal" arrow label="Phase 2: Commit or Abort" packetEvery={22} packetDur={14} />

      <Card
        x={440}
        y={515}
        w={540}
        h={260}
        variant="outline"
        tone="blue"
        icon={Network}
        label="Central Coordinator"
        sub="Transaction manager · Drives atomic commit or abort"
        labelSize={24}
        at={cue(0, 0.1)}
      />
      <Card x={1350} y={380} w={620} h={175} variant="outline" tone="blue" icon={Database} label="Orders DB (Participant)" sub="Local transaction + Prepare & Commit rounds" labelSize={22} at={cue(1, 0.0)} />
      <Card x={1350} y={650} w={620} h={175} variant="outline" tone="teal" icon={Database} label="Inventory DB (Participant)" sub="Local transaction + Prepare & Commit rounds" labelSize={22} at={cue(1, 0.2)} />
      <Chip x={960} y={850} icon={Check} text="All participants commit together or abort together" tone="teal" at={cue(2, 0.4)} />
    </>
  );
};

// 3. Sequence Phase 1: Coordinator sends PREPARE tx-8842 -> Orders DB & Inventory DB lock, flush WAL -> VOTE YES.
const SequencePhase1: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[550, 455]} to={[1155, 365]} at={cue(0, 0.2)} tone="blue" arrow label="1. PREPARE tx-8842" packetAt={cue(0, 0.3)} packetDur={14} />
      <Link from={[550, 575]} to={[1155, 665]} at={cue(0, 0.3)} tone="blue" arrow label="1. PREPARE tx-8842" packetAt={cue(0, 0.4)} packetDur={14} />
      <Link from={[1155, 425]} to={[550, 515]} at={cue(2, 0.1)} tone="green" arrow label="2. VOTE YES (WAL)" labelSide="below" packetAt={cue(2, 0.2)} packetDur={14} />
      <Link from={[1155, 725]} to={[550, 625]} at={cue(2, 0.2)} tone="green" arrow label="2. VOTE YES (WAL)" labelSide="below" packetAt={cue(2, 0.3)} packetDur={14} />

      <Card x={335} y={525} w={430} h={235} variant="outline" tone="blue" icon={Network} label="Coordinator" sub="Collects Phase 1 votes" labelSize={23} at={cue(0, 0.0)} />
      <Card x={1440} y={370} w={570} h={185} variant="outline" tone="teal" icon={Lock} label="Orders DB" sub="Locks rows · Checks constraints · WAL flushed" labelSize={22} at={cue(1, 0.0)} badge={{ kind: 'check', at: cue(2, 0.4) }} />
      <Card x={1440} y={680} w={570} h={185} variant="outline" tone="teal" icon={Lock} label="Inventory DB" sub="Locks rows · Checks constraints · WAL flushed" labelSize={22} at={cue(1, 0.2)} badge={{ kind: 'check', at: cue(2, 0.5) }} />
    </>
  );
};

// 4. Sequence Phase 2: Coordinator logs COMMIT tx-8842 to WAL (point of no return) -> broadcasts COMMIT -> ACK.
const SequencePhase2: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[585, 465]} to={[1155, 375]} at={cue(2, 0.0)} tone="green" arrow label="3. COMMIT tx-8842" packetAt={cue(2, 0.1)} packetDur={14} />
      <Link from={[585, 585]} to={[1155, 675]} at={cue(2, 0.1)} tone="green" arrow label="3. COMMIT tx-8842" packetAt={cue(2, 0.2)} packetDur={14} />
      <Link from={[1155, 435]} to={[585, 520]} at={cue(3, 0.0)} tone="teal" arrow label="4. ACK" labelSide="below" packetAt={cue(3, 0.1)} packetDur={12} />
      <Link from={[1155, 735]} to={[585, 635]} at={cue(3, 0.1)} tone="teal" arrow label="4. ACK" labelSide="below" packetAt={cue(3, 0.2)} packetDur={12} />

      <Card
        x={350}
        y={525}
        w={470}
        h={250}
        variant="outline"
        tone="amber"
        icon={FileText}
        label="Coordinator"
        sub="Writes COMMIT tx-8842 to WAL · Point of no return"
        labelSize={22}
        at={cue(0, 0.1)}
        badge={{ kind: 'check', at: cue(1, 0.2) }}
      />
      <Card x={1440} y={370} w={570} h={185} tone="green" icon={Database} label="Orders DB" sub="Applies commit · Releases row locks" labelSize={22} at={cue(2, 0.2)} badge={{ kind: 'check', at: cue(3, 0.3) }} />
      <Card x={1440} y={680} w={570} h={185} tone="green" icon={Database} label="Inventory DB" sub="Applies commit · Releases row locks" labelSize={22} at={cue(2, 0.3)} badge={{ kind: 'check', at: cue(3, 0.4) }} />
    </>
  );
};

// 5. Two non-negotiable rules: binding YES vote (survives power loss) and unanimous YES or everyone aborts.
const BindingRules: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={525}
        w={640}
        h={310}
        variant="outline"
        tone="teal"
        icon={Lock}
        label="Rule 1: Binding YES vote"
        sub="Verify constraints, hold locks, flush prepared TX to WAL — survives power loss"
        labelSize={24}
        at={cue(1, 0.0)}
        badge={{ kind: 'check', at: cue(1, 0.5) }}
      />
      <Card
        x={1385}
        y={525}
        w={640}
        h={310}
        variant="outline"
        tone="red"
        icon={Ban}
        label="Rule 2: Any NO aborts all"
        sub="If any participant votes NO or times out in Phase 1, everyone aborts"
        labelSize={24}
        at={cue(2, 0.0)}
        badge={{ kind: 'x', at: cue(2, 0.5) }}
      />
    </>
  );
};

// 6. PostgreSQL PREPARE TRANSACTION SQL card.
const PostgresPrepareSql: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const o1 = ease(frame, cue(0, 0.1), 10);
  const o2 = ease(frame, cue(2, 0.0), 10);
  const o3 = ease(frame, cue(3, 0.0), 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 220,
          top: 280,
          width: 1480,
          height: 455,
          borderRadius: 24,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '30px 42px',
          boxSizing: 'border-box',
          fontFamily: FONT.mono,
          fontSize: 25,
          lineHeight: 1.68,
          color: '#e2e8f0',
          opacity: o1,
          boxShadow: `0 0 30px ${alpha(theme.tones.teal, 18)}`,
        }}
      >
        <div style={{ color: theme.tones.teal, fontWeight: 700, fontFamily: FONT.sans, fontSize: 20, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
          <Code2 size={20} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          two-phase-commit.sql (PostgreSQL)
        </div>
        <div>BEGIN;</div>
        <div>UPDATE inventory SET stock_count = stock_count - 1</div>
        <div>&nbsp;&nbsp;WHERE isbn = '978-0134190440' AND stock_count &gt; 0;</div>
        <div style={{ color: theme.tones.amber, opacity: o2, marginTop: 8 }}>-- Phase 1: persist prepared state &amp; hold row locks</div>
        <div style={{ color: theme.tones.amber, opacity: o2 }}>PREPARE TRANSACTION 'order_8842';</div>
        <div style={{ color: theme.tones.green, opacity: o3, marginTop: 8 }}>-- Phase 2: COMMIT PREPARED 'order_8842';  (or ROLLBACK PREPARED)</div>
      </div>

      <Chip x={960} y={830} icon={Database} text="Row locks stay held between PREPARE and COMMIT PREPARED" tone="amber" at={cue(2, 0.4)} />
    </>
  );
};

// 7. Blocking protocol: coordinator crashes after YES votes -> Orders DB & Inventory DB are in-doubt.
const BlockingInDoubt: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[780, 390]} to={[530, 585]} at={cue(1, 0.2)} tone="red" dashed arrow label="Phase 2 never arrives" labelSide="below" />
      <Link from={[1140, 390]} to={[1390, 585]} at={cue(1, 0.2)} tone="red" dashed arrow label="Phase 2 never arrives" labelSide="below" />

      <Card
        x={960}
        y={315}
        w={560}
        h={165}
        tone="red"
        icon={ShieldAlert}
        label="Coordinator dies!"
        sub="After both YES votes, before Phase 2"
        labelSize={23}
        at={cue(1, 0.0)}
        alertAt={cue(1, 0.3)}
        badge={{ kind: 'x', at: cue(1, 0.5) }}
      />
      <Card
        x={530}
        y={695}
        w={560}
        h={210}
        variant="outline"
        tone="amber"
        icon={Clock}
        label="Orders DB (In-doubt)"
        sub="Cannot abort: Inventory may have committed"
        labelSize={22}
        at={cue(2, 0.0)}
        warnAt={cue(2, 0.3)}
        badge={{ kind: 'warn', at: cue(2, 0.5) }}
      />
      <Card
        x={1390}
        y={695}
        w={560}
        h={210}
        variant="outline"
        tone="amber"
        icon={Clock}
        label="Inventory DB (In-doubt)"
        sub="Cannot commit: Orders may have voted NO"
        labelSize={22}
        at={cue(3, 0.0)}
        warnAt={cue(3, 0.3)}
        badge={{ kind: 'warn', at: cue(3, 0.5) }}
      />
    </>
  );
};

// 8. Hot row lock stall: row lock on isbn 978-0134190440 stays held; BookShelf shoppers stall.
const HotRowStall: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[730, 520]} to={[1130, 520]} at={cue(2, 0.0)} tone="red" arrow label="Blocked waiting for lock" packetEvery={22} packetDur={14} />

      <Card
        x={445}
        y={520}
        w={560}
        h={250}
        variant="outline"
        tone="red"
        icon={ShoppingCart}
        label="BookShelf Shoppers"
        sub="Trying to buy bestselling book · All requests stall!"
        labelSize={23}
        at={cue(2, 0.0)}
        alertAt={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.3) }}
      />
      <Card
        x={1435}
        y={520}
        w={600}
        h={250}
        variant="outline"
        tone="amber"
        icon={Lock}
        label="Inventory DB · Row Locked"
        sub="isbn = 978-0134190440 held by orphaned prepared TX"
        labelSize={22}
        at={cue(0, 0.1)}
        badge={{ kind: 'warn', at: cue(1, 0.3) }}
      />
      <Chip x={960} y={810} icon={Clock} text="Stays blocked until coordinator recovers and replays its log" tone="amber" at={cue(0, 0.5)} />
    </>
  );
};

// 9. Myth vs Fact: Three-Phase Commit (3PC) still breaks atomicity on real async network partitions.
const MythThreePhaseCommit: FC = () => {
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
        label="“Three-Phase Commit fixes blocking with a pre-commit phase”"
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
        icon={Clock}
        label="Synchronous network only"
        sub="Avoids blocking only when message delays are strictly bounded"
        labelSize={22}
        at={cue(1, 0.2)}
        badge={{ kind: 'warn', at: cue(1, 0.6) }}
      />
      <Card
        x={1385}
        y={625}
        w={620}
        h={240}
        tone="red"
        icon={WifiOff}
        label="Async network partition"
        sub="One side times out & commits while the other aborts — breaks atomicity!"
        labelSize={22}
        at={cue(2, 0.1)}
        alertAt={cue(2, 0.3)}
        badge={{ kind: 'x', at: cue(2, 0.5) }}
      />
    </>
  );
};

// 10. Trade-offs: tightly coupled storage cluster (e.g. Spanner over Paxos) vs microservices & external APIs.
const When2PCFits: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={525}
        w={650}
        h={310}
        variant="outline"
        tone="green"
        icon={Server}
        label="Fits: Tight storage clusters"
        sub="Fast local network + replicated coordinator (e.g. Spanner 2PC over Paxos)"
        labelSize={23}
        at={cue(0, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.2) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={310}
        variant="outline"
        tone="red"
        icon={Network}
        label="Hurts: Microservices & APIs"
        sub="Independent teams & payment gateways do not speak XA; stalls throughput"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(4, 0.2) }}
      />
    </>
  );
};

// 11. Common mistakes: 2x2 grid of 4 mistakes.
const CommonMistakes: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={400}
        w={660}
        h={215}
        variant="outline"
        tone="red"
        icon={Network}
        label="2PC across microservice HTTP"
        sub="Couples uptime & lock hold time to slowest peer"
        labelSize={22}
        at={cue(1, 0.0)}
        badge={{ kind: 'x', at: cue(1, 0.4) }}
      />
      <Card
        x={1385}
        y={400}
        w={660}
        h={215}
        variant="outline"
        tone="red"
        icon={FileText}
        label="Skipping coordinator WAL"
        sub="RAM-only state forces manual DBA intervention"
        labelSize={22}
        at={cue(2, 0.0)}
        badge={{ kind: 'x', at: cue(2, 0.4) }}
      />
      <Card
        x={535}
        y={695}
        w={660}
        h={215}
        variant="outline"
        tone="red"
        icon={Lock}
        label="Locking hot stock rows"
        sub="Contention across round trips even without crashes"
        labelSize={22}
        at={cue(3, 0.0)}
        badge={{ kind: 'x', at: cue(3, 0.3) }}
      />
      <Card
        x={1385}
        y={695}
        w={660}
        h={215}
        variant="outline"
        tone="red"
        icon={GitBranch}
        label="Confusing 2PC with consensus"
        sub="2PC stalls if coordinator dies; Raft survives crashes"
        labelSize={22}
        at={cue(3, 0.5)}
        badge={{ kind: 'x', at: cue(3, 0.8) }}
      />
    </>
  );
};

// 12. Close: Recap + next lesson 14.2 The saga pattern.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Prepare (flush WAL & hold locks), then Commit or Abort',
    'Coordinator crashes leave in-doubt participants blocked',
    'Keep 2PC inside tight clusters; use sagas across services',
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
              left: 265,
              top: 325 + i * 92,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 29,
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
      <Card x={960} y={785} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 14.2 The saga pattern" labelSize={26} at={cue(2, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: Coordinator -> PREPARE -> Orders DB & Inventory DB -> VOTE YES / COMMIT. */
const ThumbArt: FC = () => {
  return (
    <>
      <Link from={[1500, 415]} to={[1340, 560]} at={-1} tone="blue" arrow />
      <Link from={[1500, 415]} to={[1660, 560]} at={-1} tone="teal" arrow />
      <Card x={1500} y={325} w={370} h={155} variant="outline" tone="blue" icon={Network} label="Coordinator" sub="1. PREPARE  ·  2. COMMIT" labelSize={20} at={-1} />
      <Card x={1325} y={660} w={270} h={165} variant="outline" tone="teal" icon={Database} label="Orders DB" sub="WAL flushed · YES" labelSize={18} at={-1} badge={{ kind: 'check', at: -1 }} />
      <Card x={1675} y={660} w={270} h={165} variant="outline" tone="amber" icon={Lock} label="Inventory DB" sub="Locked if blocked" labelSize={18} at={-1} badge={{ kind: 'warn', at: -1 }} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 14.1', title: '==Two-phase== commit', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 15.8 },
  { Scene: TwoRounds, still: 13.8 },
  { Scene: SequencePhase1, still: 13.4 },
  { Scene: SequencePhase2, still: 12.4 },
  { Scene: BindingRules, still: 13.4 },
  { Scene: PostgresPrepareSql, still: 15.8 },
  { Scene: BlockingInDoubt, still: 14.4 },
  { Scene: HotRowStall, still: 12.6 },
  { Scene: MythThreePhaseCommit, still: 14.4 },
  { Scene: When2PCFits, still: 16.3 },
  { Scene: CommonMistakes, still: 17.5 },
  { Scene: Close, still: 15.3 },
];
