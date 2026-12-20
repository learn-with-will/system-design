// Scenes for lesson 8.2, "Synchronous and asynchronous replication". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  ArrowRight,
  BarChart3,
  Check,
  Clock,
  Crown,
  Database,
  FileText,
  Gauge,
  Globe,
  MapPin,
  MousePointerClick,
  Scale,
  ShieldCheck,
  ShoppingCart,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: the order is on the leader's disk; confirm now or wait?
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[540, 430]} to={[740, 430]} at={cue(0, 1.0)} tone="teal" arrow label="Pay" />
      <Link from={[1180, 430]} to={[1380, 430]} at={cue(2, 1.4)} tone="slate" dashed arrow />
      <Card x={370} y={430} w={300} h={150} tone="cyan" icon={MousePointerClick} label="Shopper" sub="Clicks Pay" labelSize={24} at={cue(0, 0.2)} />
      <Card x={960} y={430} w={420} h={160} tone="green" icon={Crown} label="Primary leader" sub="Order on disk · 2 ms" labelSize={25} at={cue(1, 0.2)} />
      <Card x={1580} y={430} w={360} h={150} variant="outline" tone="blue" icon={Database} label="Follower" sub="Copy saved?" labelSize={24} at={cue(2, 1.6)} />
      <Chip x={720} y={730} text="Confirm now?" tone="green" at={cue(2, 0.6)} />
      <Chip x={1200} y={730} text="Or wait?" tone="amber" at={cue(2, 2.4)} />
    </>
  );
};

// 2. The trade: speed and uptime against seconds of lost orders.
const Trade: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const beam = ease(frame, cue(0, 1.0), 14);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 960 - 560 * beam,
          top: 560,
          width: 1120 * beam,
          height: 8,
          borderRadius: 8,
          background: theme.tones.slate,
          opacity: beam,
        }}
      />
      <Chip x={960} y={660} text="When to confirm?" tone="slate" icon={Scale} at={cue(0, 1.4)} />
      <Card x={520} y={440} w={460} h={170} tone="green" icon={Zap} label="Speed & uptime" labelSize={28} at={cue(1, 0.2)} />
      <Card x={1400} y={440} w={460} h={170} tone="red" icon={Clock} label="Seconds of orders lost" sub="If the leader crashes" labelSize={26} at={cue(2, 0.4)} />
    </>
  );
};

// 3. Synchronous: wait for the follower's ACK, then commit.
const Synchronous: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[1180, 390]} to={[1380, 390]} at={cue(1, 0.6)} tone="violet" arrow label="Ship WAL & wait" packetAt={cue(1, 0.9)} packetDur={16} />
      <Link from={[1380, 470]} to={[1180, 470]} at={cue(2, 0.4)} tone="green" arrow label="ACK" labelSide="below" />
      <Link from={[740, 430]} to={[540, 430]} at={cue(2, 2.0)} tone="green" arrow label="Committed" />
      <Card x={370} y={430} w={300} h={150} tone="cyan" icon={ShoppingCart} label="Client" labelSize={24} at={cue(0, 0.3)} />
      <Card x={960} y={430} w={420} h={170} tone="green" icon={Crown} label="Leader" sub="Waits for the follower" labelSize={26} at={cue(0, 0.3)} />
      <Card x={1580} y={430} w={380} h={170} tone="blue" icon={Database} label="Follower" sub="Has every acked order" labelSize={25} at={cue(1, 0.3)} badge={{ kind: 'check', at: cue(4, 0.4) }} />
      <Chip x={960} y={740} text="Zero committed data loss" tone="green" icon={ShieldCheck} at={cue(3, 0.6)} />
    </>
  );
};

// 4. The synchronous cost: a round trip per write, and a frozen follower stalls everything.
const SyncCost: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const queued = [0, 1, 2];
  return (
    <>
      <Link from={[1180, 430]} to={[1380, 430]} at={cue(0, 0.8)} tone="violet" arrow packetEvery={12} packetDur={12} />
      <Chip x={1280} y={600} text="+ Network round trip per write" tone="amber" at={cue(0, 1.6)} />
      <Card x={960} y={430} w={420} h={170} tone="green" icon={Crown} label="Leader" sub="Sync mode" labelSize={26} at={cue(0, 0.2)} />
      <Card
        x={1580}
        y={430}
        w={380}
        h={170}
        tone="blue"
        icon={Database}
        label="Sync follower"
        sub="Crashed or frozen"
        labelSize={25}
        at={cue(0, 0.4)}
        alertAt={cue(1, 2.0)}
        badge={{ kind: 'x', at: cue(1, 2.3) }}
      />
      {queued.map((q) => {
        const o = ease(frame, cue(2, 0.1 + q * 0.3), 8);
        return (
          <div
            key={q}
            style={{
              position: 'absolute',
              left: 300,
              top: 300 + q * 100,
              width: 240,
              height: 80,
              borderRadius: 14,
              border: `3px solid ${theme.tones.red}`,
              background: alpha(theme.tones.red, 12),
              color: theme.tones.red,
              fontWeight: 700,
              fontSize: 24,
              letterSpacing: '0.1em',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: o,
            }}
          >
            WRITE
          </div>
        );
      })}
      <Link from={[560, 430]} to={[740, 430]} at={cue(2, 0.6)} tone="red" dashed arrow />
      <Chip x={420} y={680} text="All writes stall" tone="red" at={cue(2, 1.4)} />
    </>
  );
};

// 5. Asynchronous: commit locally and confirm at once; ship in the background.
const Asynchronous: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[740, 430]} to={[540, 430]} at={cue(1, 3.0)} tone="green" arrow label="201 Created" />
      <Link from={[1180, 430]} to={[1380, 430]} at={cue(2, 0.6)} tone="slate" dashed arrow label="Background" packetEvery={22} packetDur={22} />
      <Card x={370} y={430} w={300} h={150} tone="cyan" icon={ShoppingCart} label="Client" labelSize={24} at={cue(0, 0.3)} badge={{ kind: 'check', at: cue(1, 4.2) }} />
      <Card x={960} y={430} w={420} h={170} tone="green" icon={Crown} label="Leader" sub="Commits to its own disk" labelSize={26} at={cue(0, 0.3)} />
      <Card x={1580} y={430} w={380} h={170} variant="outline" tone="blue" icon={Database} label="Follower" sub="Applies the log later" labelSize={25} at={cue(2, 0.4)} />
      <Chip x={960} y={740} text="Fast writes · Dead follower never blocks" tone="green" icon={Zap} at={cue(3, 0.6)} />
    </>
  );
};

// 6. The asynchronous cost: unshipped log vanishes on failover.
const AsyncCost: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[1180, 400]} to={[1380, 400]} at={cue(1, 0.4)} tone="red" dashed />
      <Card
        x={960}
        y={400}
        w={420}
        h={170}
        tone="green"
        icon={Crown}
        label="Leader"
        sub="Hardware dies"
        labelSize={26}
        at={cue(0, 0.2)}
        alertAt={cue(0, 2.0)}
        badge={{ kind: 'x', at: cue(0, 2.2) }}
      />
      <Card x={960} y={640} w={500} h={120} variant="outline" tone="red" icon={FileText} label="Last few seconds of WAL" sub="Never shipped" labelSize={23} at={cue(1, 0.2)} />
      <Card x={1580} y={400} w={380} h={170} variant="outline" tone="slate" icon={Database} label="Follower" sub="Missing those orders" labelSize={25} at={cue(1, 1.0)} />
      <Chip x={960} y={830} text="Confirmed orders vanish on failover" tone="red" at={cue(2, 1.0)} />
    </>
  );
};

// 7. Semi-synchronous: one sync follower, the rest async; a standby steps in.
const SemiSync: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[600, 560]} to={[1240, 330]} at={cue(1, 0.6)} tone="green" arrow />
      <Link from={[600, 560]} to={[1240, 560]} at={cue(1, 2.4)} tone="blue" dashed arrow />
      <Link from={[600, 560]} to={[1240, 790]} at={cue(1, 2.8)} tone="blue" dashed arrow />
      <Card x={420} y={560} w={340} h={170} tone="green" icon={Crown} label="Leader" labelSize={26} at={cue(0, 0.3)} />
      <Card
        x={1460}
        y={330}
        w={420}
        h={140}
        tone="green"
        icon={Database}
        label="Sync follower"
        sub="Waited on"
        labelSize={24}
        at={cue(1, 0.8)}
        alertAt={cue(2, 1.4)}
        badge={{ kind: 'x', at: cue(2, 1.6) }}
      />
      <Card x={1460} y={560} w={420} h={140} variant="outline" tone="blue" icon={Database} label="Async follower" sub="Not waited on" labelSize={24} at={cue(1, 2.6)} />
      <Card x={1460} y={790} w={420} h={140} variant="outline" tone="blue" icon={Database} label="Async follower" sub="Not waited on" labelSize={24} at={cue(1, 3.0)} />
      <Chip x={1460} y={950} text="Another steps into the sync slot" tone="green" at={cue(2, 2.8)} />
      <Chip x={420} y={760} text="Production sweet spot" tone="teal" at={cue(0, 1.6)} />
    </>
  );
};

// 8. Semi-sync walk-through, part 1: ship to the nearby sync follower and wait for the ACK.
const WaitForOne: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[470, 450]} to={[730, 450]} at={cue(1, 0.2)} tone="teal" arrow label="Paid order" />
      <Link from={[1150, 410]} to={[1400, 410]} at={cue(1, 2.4)} tone="violet" arrow label="Ship WAL & wait" packetAt={cue(1, 2.6)} packetDur={14} />
      <Link from={[1400, 500]} to={[1150, 500]} at={cue(3, 0.4)} tone="green" arrow label="ACK · WAL flushed" labelSide="below" />
      <Card x={300} y={450} w={300} h={150} tone="cyan" icon={ShoppingCart} label="Checkout app" labelSize={23} at={cue(0, 0.2)} />
      <Card x={940} y={450} w={400} h={170} tone="green" icon={Crown} label="Primary leader" sub="Writes locally" labelSize={25} at={cue(1, 0.4)} />
      <Card x={1610} y={450} w={400} h={170} tone="green" icon={Database} label="Sync follower" sub="Same region" labelSize={25} at={cue(1, 3.0)} badge={{ kind: 'check', at: cue(3, 1.6) }} />
      <Chip x={1280} y={640} text="~1 ms away" tone="violet" icon={MapPin} at={cue(2, 0.2)} />
    </>
  );
};

// 9. Semi-sync walk-through, part 2: two copies, then confirm; async catches up.
const ThenConfirm: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[740, 400]} to={[530, 400]} at={cue(0, 2.6)} tone="green" arrow label="201 Created" />
      <Link from={[960, 485]} to={[960, 680]} at={cue(1, 0.6)} tone="blue" dashed arrow packetEvery={20} packetDur={20} />
      <Card x={370} y={400} w={300} h={150} tone="cyan" icon={ShoppingCart} label="Checkout app" labelSize={23} at={cue(0, 0.2)} badge={{ kind: 'check', at: cue(0, 3.6) }} />
      <Card x={960} y={400} w={420} h={170} tone="green" icon={Crown} label="Leader" sub="Copy 1" labelSize={26} at={cue(0, 0.2)} />
      <Card x={1560} y={400} w={420} h={170} tone="green" icon={Database} label="Sync follower" sub="Copy 2" labelSize={26} at={cue(0, 0.4)} />
      <Chip x={1260} y={250} text="2+ copies" tone="green" at={cue(0, 1.2)} />
      <Card x={960} y={770} w={440} h={150} variant="outline" tone="blue" icon={BarChart3} label="Async follower" sub="Read pool · catches up" labelSize={24} at={cue(1, 0.4)} />
      <Label x={1200} y={585} size={22} tone="blue" at={cue(1, 1.4)}>
        Ship WAL in background
      </Label>
    </>
  );
};

// 10. The three modes side by side.
const ThreeModes: FC = () => {
  const { cue } = useScene();
  const modes = [
    { x: 400, label: 'Fully sync', lines: ['Slowest', 'Data loss: none', '1 dead follower: halts writes'], tone: 'amber', icon: Clock, at: cue(0, 0.6) },
    { x: 960, label: 'Fully async', lines: ['Fastest', 'Unshipped WAL lost', '1 dead follower: zero impact'], tone: 'blue', icon: Zap, at: cue(1, 0.2) },
    { x: 1520, label: 'Semi-sync', lines: ['+1 local hop', 'Data loss: virtually none', '1 dead follower: next standby'], tone: 'green', icon: ShieldCheck, at: cue(2, 0.2) },
  ] as const;
  return (
    <>
      {modes.map((m) => (
        <Card key={m.label} x={m.x} y={350} w={500} h={130} variant={m.tone === 'green' ? 'solid' : 'outline'} tone={m.tone} icon={m.icon} label={m.label} labelSize={30} at={m.at} />
      ))}
      {modes.map((m) =>
        m.lines.map((l, i) => (
          <Chip key={l} x={m.x} y={520 + i * 120} text={l} tone={m.tone} size={20} at={m.at + 12 + i * 10} />
        )),
      )}
    </>
  );
};

// 11. FIRST 1 in postgresql.conf: whichever healthy replica answers first.
const FirstOne: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const o = ease(frame, cue(0, 0.4), 10);
  const hi = ease(frame, cue(1, 0.2), 10);
  const lines = ['# conf/postgresql.conf', 'synchronous_commit = on', "synchronous_standby_names = 'FIRST 1 (pg_replica_1, pg_replica_2)'"];
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 260,
          top: 270,
          width: 1400,
          padding: '26px 36px',
          borderRadius: 20,
          border: `2px solid ${alpha(theme.tones.slate, 60)}`,
          background: alpha('#0f172a', 90),
          fontFamily: FONT.mono,
          fontSize: 30,
          lineHeight: 1.7,
          opacity: o,
        }}
      >
        {lines.map((l, i) => (
          <div
            key={l}
            style={{
              color: i === 0 ? theme.tones.slate : '#e2e8f0',
              background: i === 2 ? alpha(theme.accent, 18 * hi) : undefined,
              borderRadius: 8,
              padding: '0 10px',
            }}
          >
            {l}
          </div>
        ))}
      </div>
      <Card
        x={620}
        y={720}
        w={460}
        h={150}
        variant="outline"
        tone="slate"
        icon={Database}
        label="pg_replica_1"
        sub="Reboots"
        labelSize={24}
        at={cue(2, 0.2)}
        badge={{ kind: 'x', at: cue(2, 1.0) }}
      />
      <Card
        x={1300}
        y={720}
        w={460}
        h={150}
        tone="green"
        icon={Database}
        label="pg_replica_2"
        sub="Acknowledges first"
        labelSize={24}
        at={cue(2, 1.6)}
        badge={{ kind: 'check', at: cue(2, 2.6) }}
      />
      <Chip x={960} y={900} text="Fast and durable" tone="green" at={cue(3, 0.3)} />
    </>
  );
};

// 12. The ocean myth: sync across continents costs ~150 ms per write.
const OceanMyth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={270} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card x={960} y={350} w={860} h={100} variant="outline" tone="slate" label="“Sync across continents has minimal downside”" labelSize={24} at={cue(0, 0.3)} strikeAt={cue(2, 0.2)} />
      <Link from={[560, 590]} to={[1240, 590]} at={cue(2, 0.6)} tone="red" arrow label="~150 ms every write" />
      <Link from={[560, 800]} to={[1240, 800]} at={cue(3, 0.4)} tone="green" arrow label="~1–2 ms" />
      <Card x={390} y={695} w={300} h={300} tone="green" icon={Crown} label="Leader" labelSize={26} at={cue(2, 0.3)} />
      <Card
        x={1480}
        y={590}
        w={440}
        h={130}
        variant="outline"
        tone="red"
        icon={Globe}
        label="Other continent"
        sub="Sync = slow"
        labelSize={24}
        at={cue(2, 0.8)}
        badge={{ kind: 'x', at: cue(2, 3.2) }}
      />
      <Card
        x={1480}
        y={800}
        w={440}
        h={130}
        variant="outline"
        tone="green"
        icon={MapPin}
        label="Nearby zone"
        sub="Sync standby"
        labelSize={24}
        at={cue(3, 0.6)}
        badge={{ kind: 'check', at: cue(3, 2.4) }}
      />
      <Chip x={960} y={960} text="Cross-region: async" tone="blue" at={cue(4, 0.4)} />
    </>
  );
};

// 13. Three common mistakes.
const Mistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 390, bad: 'Sync on all followers', fix: 'One lagging replica freezes checkout', icon: Gauge, at: cue(1, 0.2), xAt: cue(1, 1.2), fixAt: cue(2, 0.4) },
    { y: 590, bad: '“Async never loses rows”', fix: 'Unshipped commits vanish on failover', icon: Database, at: cue(3, 0.2), xAt: cue(3, 1.2), fixAt: cue(3, 2.0) },
    { y: 790, bad: 'No lag monitoring', fix: '10 ms window → 10-minute loss', icon: Activity, at: cue(4, 0.2), xAt: cue(4, 1.2), fixAt: cue(4, 2.0) },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[790, r.y]} to={[960, r.y]} at={r.fixAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.bad} x={510} y={r.y} w={560} h={135} variant="outline" tone="red" icon={r.icon} label={r.bad} labelSize={23} at={r.at} badge={{ kind: 'x', at: r.xAt }} />
      ))}
      {rows.map((r) => (
        <Card key={r.fix} x={1340} y={r.y} w={740} h={135} variant="outline" tone="amber" label={r.fix} labelSize={23} at={r.fixAt} />
      ))}
    </>
  );
};

// 14. Close: next, replication lag and read anomalies.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['Sync: zero loss, slower writes', 'Async: fast, may lose commits', 'Semi-sync: FIRST 1 nearby'];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.3 + i * 0.55), 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 460,
              top: 330 + i * 92,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 34,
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
      <Card x={960} y={790} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 8.3 Replication lag and read anomalies" labelSize={26} at={cue(1, 0.8)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(1, 1.4)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: wait for the sync follower, ship the rest in the background. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1440, 345]} to={[1250, 680]} at={-1} tone="green" arrow />
    <Link from={[1440, 345]} to={[1630, 680]} at={-1} tone="blue" dashed arrow />
    <Card x={1440} y={280} w={440} h={140} tone="green" icon={Crown} label="Leader" sub="Commit" labelSize={26} at={-1} />
    <Card x={1250} y={760} w={360} h={150} tone="green" icon={Database} label="Sync" sub="Wait for ACK" labelSize={24} at={-1} />
    <Card x={1630} y={760} w={360} h={150} variant="outline" tone="blue" icon={Database} label="Async" sub="Background" labelSize={24} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 8.2', title: '==Sync== vs async replication', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook },
  { Scene: Trade },
  { Scene: Synchronous },
  { Scene: SyncCost, still: 10.2 },
  { Scene: Asynchronous },
  { Scene: AsyncCost },
  { Scene: SemiSync },
  { Scene: WaitForOne },
  { Scene: ThenConfirm },
  { Scene: ThreeModes },
  { Scene: FirstOne },
  { Scene: OceanMyth },
  { Scene: Mistakes },
  { Scene: Close },
];
