// Scenes for lesson 14.5, "Distributed locks and leases". One entry per scene in script.md, in order.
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
  PauseCircle,
  RefreshCw,
  Server,
  ShieldAlert,
  Terminal,
  TriangleAlert,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: 3 publisher payout worker replicas -> simple Redis lock -> 2 running together pay publishers twice.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[530, 515]} to={[765, 515]} at={cue(1, 0.1)} tone="blue" arrow packetEvery={22} packetDur={14} />
      <Link from={[1155, 515]} to={[1360, 515]} at={cue(2, 0.0)} tone="red" arrow packetAt={cue(2, 0.1)} packetDur={12} />

      <Card x={335} y={515} w={390} h={235} variant="outline" tone="blue" icon={Server} label="3 Worker Replicas" sub="Publisher payout job" labelSize={22} at={cue(0, 0.1)} />
      <Card x={960} y={515} w={390} h={235} variant="outline" tone="amber" icon={Lock} label="Simple Redis Lock" sub="Breaks on pause or failover" labelSize={22} at={cue(3, 0.0)} badge={{ kind: 'warn', at: cue(3, 0.4) }} />
      <Card
        x={1575}
        y={515}
        w={430}
        h={235}
        tone="red"
        icon={ShieldAlert}
        label="Paid Twice!"
        sub="2 replicas run the same batch"
        labelSize={22}
        at={cue(2, 0.0)}
        alertAt={cue(2, 0.3)}
        badge={{ kind: 'x', at: cue(2, 0.5) }}
      />
    </>
  );
};

// 2. Leases: lock without expiration deadlocks forever vs lease (TTL + periodic keepalive).
const LeasesWithTtl: FC = () => {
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
        icon={Ban}
        label="Lock without expiration"
        sub="Host loses power -> Every other worker deadlocks forever"
        labelSize={23}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(1, 0.2) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={315}
        variant="outline"
        tone="teal"
        icon={Clock}
        label="Lease (Lock with TTL)"
        sub="Expires automatically · Holder renews periodically via keepalive"
        labelSize={23}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.3) }}
      />
    </>
  );
};

// 3. Atomic compare-and-delete: late Worker A blind DEL deletes Worker B's lock vs Lua script checking owner token.
const AtomicCompareAndDelete: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const luaO = ease(frame, cue(2, 0.0), 10);
  return (
    <>
      <Card
        x={510}
        y={525}
        w={640}
        h={315}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="Plain DEL deletes B's lock!"
        sub="Worker A's 30s lease expires -> Worker B acquires -> Late A runs DEL"
        labelSize={22}
        at={cue(0, 0.1)}
        alertAt={cue(1, 0.2)}
        badge={{ kind: 'x', at: cue(1, 0.4) }}
      />

      <div
        style={{
          position: 'absolute',
          left: 890,
          top: 365,
          width: 900,
          height: 320,
          borderRadius: 22,
          border: `2.5px solid ${theme.tones.green}`,
          background: `color-mix(in srgb, ${theme.tones.green} 7%, #050708)`,
          padding: '26px 34px',
          boxSizing: 'border-box',
          fontFamily: FONT.mono,
          fontSize: 22,
          lineHeight: 1.65,
          color: '#e2e8f0',
          opacity: luaO,
          boxShadow: `0 0 26px ${alpha(theme.tones.green, 18)}`,
        }}
      >
        <div style={{ color: theme.tones.green, fontWeight: 700, fontFamily: FONT.sans, fontSize: 19, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 14 }}>
          <Code2 size={19} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          lock-release.lua (Atomic Lua)
        </div>
        <div style={{ color: theme.tones.amber }}>if redis.call("GET", KEYS[1]) == ARGV[1] then</div>
        <div style={{ color: theme.tones.green }}>&nbsp;&nbsp;return redis.call("DEL", KEYS[1])</div>
        <div>else return 0 end</div>
      </div>
    </>
  );
};

// 4. GC pause hazard: Worker A 30s lease -> 40s GC pause -> Worker B writes settlement -> Zombie A overwrites.
const GcPauseHazard: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[485, 515]} to={[640, 515]} at={cue(1, 0.0)} tone="amber" arrow packetAt={cue(1, 0.1)} packetDur={12} />
      <Link from={[1060, 515]} to={[1215, 515]} at={cue(2, 0.0)} tone="red" arrow packetAt={cue(3, 0.0)} packetDur={12} />

      <Card x={295} y={515} w={380} h={235} variant="outline" tone="amber" icon={PauseCircle} label="Worker A: 40s GC pause" sub="30s lease expires!" labelSize={20} at={cue(0, 0.1)} badge={{ kind: 'warn', at: cue(1, 0.2) }} />
      <Card x={850} y={515} w={420} h={235} variant="outline" tone="blue" icon={Database} label="Worker B acquires lock" sub="Writes payout settlement" labelSize={20} at={cue(2, 0.0)} />
      <Card
        x={1515}
        y={515}
        w={600}
        h={235}
        tone="red"
        icon={ShieldAlert}
        label="Zombie A wakes & overwrites!"
        sub="Unaware 40s elapsed · Corrupts B's data"
        labelSize={21}
        at={cue(3, 0.0)}
        alertAt={cue(3, 0.2)}
        badge={{ kind: 'x', at: cue(3, 0.4) }}
      />
    </>
  );
};

// 5. Fencing tokens: lock service issues monotonic fencing token; storage itself records highest & rejects smaller.
const FencingTokensIdea: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[780, 515]} to={[1090, 515]} at={cue(1, 0.2)} tone="teal" arrow label="Monotonic token" packetEvery={22} packetDur={14} />

      <Card
        x={470}
        y={515}
        w={620}
        h={275}
        variant="outline"
        tone="blue"
        icon={KeyRound}
        label="Lock Service"
        sub="Issues strictly increasing fencing token on every new lease"
        labelSize={23}
        at={cue(0, 0.1)}
      />
      <Card
        x={1435}
        y={515}
        w={690}
        h={275}
        variant="outline"
        tone="green"
        icon={Database}
        label="Storage Server"
        sub="Records highest token seen · Rejects any write with a smaller token"
        labelSize={23}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.3) }}
      />
      <Chip x={960} y={815} icon={Lock} text="Lock service alone cannot stop paused clients — storage must fence" tone="teal" at={cue(0, 0.4)} />
    </>
  );
};

// 6. Sequence with etcd & DB: Worker A token 33 (40s GC pause) -> Worker B token 34 commits -> A's 33 rejected (33 < 34).
const SequenceFencing: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[605, 425]} to={[1210, 425]} at={cue(2, 0.0)} tone="green" arrow label="Write payout (token = 34)" packetAt={cue(2, 0.1)} packetDur={14} />
      <Link from={[605, 665]} to={[1210, 560]} at={cue(3, 0.0)} tone="red" arrow label="Zombie write (token = 33)" labelSide="below" packetAt={cue(3, 0.1)} packetDur={14} />

      <Card x={355} y={395} w={500} h={195} variant="outline" tone="blue" icon={Server} label="Worker B (token = 34)" sub="Acquires lease from etcd after expiry" labelSize={20} at={cue(2, 0.0)} />
      <Card
        x={355}
        y={685}
        w={500}
        h={195}
        variant="outline"
        tone="red"
        icon={PauseCircle}
        label="Zombie Worker A (token = 33)"
        sub="Wakes from 40s GC pause -> REJECTED!"
        labelSize={20}
        at={cue(1, 0.0)}
        badge={{ kind: 'x', at: cue(3, 0.5) }}
      />
      <Card
        x={1525}
        y={515}
        w={630}
        h={310}
        variant="outline"
        tone="teal"
        icon={Database}
        label="Settlement DB"
        sub="Commits 34 (last_token = 34) · Rejects token 33 (33 < 34)"
        labelSize={22}
        at={cue(0, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.5) }}
      />
    </>
  );
};

// 7. PostgreSQL conditional update & etcd lease API (mod_revision / header.revision).
const PostgresAndEtcd: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const leftO = ease(frame, cue(0, 0.1), 10);
  const rightO = ease(frame, cue(2, 0.1), 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 110,
          top: 300,
          width: 830,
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
          PostgreSQL Fencing Check
        </div>
        <div>UPDATE settlements</div>
        <div>SET status = 'PAID', fence_token = 34</div>
        <div>WHERE batch_id = '2026-04'</div>
        <div style={{ color: theme.tones.amber }}>&nbsp;&nbsp;AND fence_token &lt; 34;</div>
        <div style={{ color: theme.tones.green, marginTop: 8 }}>-- 0 rows matched =&gt; stale, abort!</div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 980,
          top: 300,
          width: 830,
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
          <Terminal size={19} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          etcd (Raft-Backed Leases)
        </div>
        <div>LEASE_ID=$(etcdctl lease grant 30)</div>
        <div>etcdctl put /locks/payout-2026-04</div>
        <div style={{ color: theme.tones.green }}>&nbsp;&nbsp;--lease=$LEASE_ID  # revision = token</div>
        <div style={{ color: theme.tones.amber, marginTop: 8 }}>etcdctl lease keep-alive $LEASE_ID</div>
      </div>

      <Chip x={960} y={810} icon={Check} text="etcd mod_revision gives a cluster-wide monotonic fencing token" tone="teal" at={cue(4, 0.0)} />
    </>
  );
};

// 8. Efficiency vs Correctness (Kleppmann's question).
const EfficiencyVsCorrectness: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={505}
        w={650}
        h={310}
        variant="outline"
        tone="blue"
        icon={RefreshCw}
        label="Efficiency"
        sub="Avoid duplicate bestseller report · Wasted CPU only -> Single-node Redis + Lua"
        labelSize={23}
        at={cue(1, 0.0)}
      />
      <Card
        x={1385}
        y={505}
        w={650}
        h={310}
        variant="outline"
        tone="green"
        icon={ShieldAlert}
        label="Correctness"
        sub="Payouts, primary election, file writes -> etcd / ZooKeeper + storage fencing"
        labelSize={23}
        at={cue(3, 0.0)}
        badge={{ kind: 'check', at: cue(4, 0.2) }}
      />
      <Chip x={960} y={810} text="Martin Kleppmann: Why do you want this lock?" tone="slate" at={cue(0, 0.1)} />
    </>
  );
};

// 9. Myth vs Fact: Redlock across 5 Redis nodes lacks bounded-clock safety and monotonic fencing tokens.
const MythRedlock: FC = () => {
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
        label="“Redlock across 5 Redis nodes gives correctness without Raft”"
        labelSize={22}
        at={cue(0, 0.2)}
        strikeAt={cue(2, 0.0)}
      />
      <Card
        x={535}
        y={625}
        w={620}
        h={240}
        variant="outline"
        tone="amber"
        icon={Clock}
        label="Bounded wall-clock risk"
        sub="NTP jumps across nodes can expire leases prematurely"
        labelSize={22}
        at={cue(2, 0.1)}
        badge={{ kind: 'warn', at: cue(3, 0.2) }}
      />
      <Card
        x={1385}
        y={625}
        w={620}
        h={240}
        tone="red"
        icon={TriangleAlert}
        label="No monotonic fencing token"
        sub="For correctness, use Raft/Paxos (etcd) + storage-side fencing"
        labelSize={22}
        at={cue(4, 0.0)}
        badge={{ kind: 'x', at: cue(4, 0.3) }}
      />
    </>
  );
};

// 10. Mistakes 1 & 2: Blind DEL release & checking lease only at job start.
const MistakesDelAndStartCheck: FC = () => {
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
        icon={Ban}
        label="Blind DEL release"
        sub="Slow worker deletes successor's lock · Always verify owner token atomically"
        labelSize={23}
        at={cue(1, 0.0)}
        badge={{ kind: 'x', at: cue(1, 0.5) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={315}
        variant="outline"
        tone="red"
        icon={PauseCircle}
        label="Checking lease only at start"
        sub="A pause can hit right before the final DB write · Storage fencing closes it"
        labelSize={23}
        at={cue(2, 0.0)}
        badge={{ kind: 'x', at: cue(3, 0.3) }}
      />
    </>
  );
};

// 11. Mistakes 3 & 4: Async Redis failover & unrenewed short TTL.
const MistakesFailoverAndTtl: FC = () => {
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
        icon={Server}
        label="Async Redis failover"
        sub="Primary crashes before replicating lock -> Promoted replica grants duplicate"
        labelSize={23}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.2) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={315}
        variant="outline"
        tone="red"
        icon={Clock}
        label="Short unrenewed TTL"
        sub="25s job on a 20s lease without background keepalive overlaps constantly"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(4, 0.3) }}
      />
    </>
  );
};

// 12. Close: Recap + Chapter 15 resilience -> Next 15.1 Partial failure, failure domains and SPoFs.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Attach TTL leases + atomic owner-token release',
    'Stop zombie writers with monotonic fencing tokens',
    'Redis for efficiency · etcd / ZooKeeper for correctness',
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
      <Card x={960} y={785} w={1160} h={140} variant="outline" icon={ArrowRight} label="Next · 15.1 Partial failure, failure domains and SPoFs" labelSize={25} at={cue(2, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: etcd lease (token 34) -> Settlement DB commits; Zombie Worker A (token 33) rejected. */
const ThumbArt: FC = () => {
  return (
    <>
      <Link from={[1430, 385]} to={[1550, 385]} at={-1} tone="teal" arrow />
      <Link from={[1690, 460]} to={[1500, 595]} at={-1} tone="red" arrow />
      <Card x={1310} y={385} w={240} h={150} variant="outline" tone="blue" icon={KeyRound} label="etcd Lease" sub="Token = 34" labelSize={18} at={-1} badge={{ kind: 'check', at: -1 }} />
      <Card x={1690} y={385} w={270} h={150} variant="outline" tone="teal" icon={Database} label="Settlement DB" sub="last_token = 34" labelSize={18} at={-1} />
      <Card x={1500} y={675} w={430} h={160} variant="outline" tone="red" icon={PauseCircle} label="Zombie Worker A (33)" sub="33 < 34 -> Rejected!" labelSize={20} at={-1} badge={{ kind: 'x', at: -1 }} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 14.5', title: 'Distributed ==locks== and leases', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 14.0 },
  { Scene: LeasesWithTtl, still: 13.5 },
  { Scene: AtomicCompareAndDelete, still: 14.2 },
  { Scene: GcPauseHazard, still: 12.8 },
  { Scene: FencingTokensIdea, still: 14.2 },
  { Scene: SequenceFencing, still: 17.7 },
  { Scene: PostgresAndEtcd, still: 14.7 },
  { Scene: EfficiencyVsCorrectness, still: 15.9 },
  { Scene: MythRedlock, still: 17.2 },
  { Scene: MistakesDelAndStartCheck, still: 14.2 },
  { Scene: MistakesFailoverAndTtl, still: 17.5 },
  { Scene: Close, still: 17.4 },
];
