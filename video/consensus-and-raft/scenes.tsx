// Scenes for lesson 14.4, "Consensus and the Raft algorithm". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Check,
  Clock,
  Crown,
  Database,
  FileText,
  GitBranch,
  Globe,
  HardDrive,
  Layers,
  Network,
  Server,
  ShieldAlert,
  Vote,
  WifiOff,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: 10s network drop -> two self-promoted primaries (split-brain) vs distributed consensus.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={525}
        w={650}
        h={310}
        variant="outline"
        tone="red"
        icon={WifiOff}
        label="10s drop -> Split-brain!"
        sub="2 self-promoted primaries · Conflicting orders corrupt inventory"
        labelSize={23}
        at={cue(0, 0.1)}
        alertAt={cue(2, 0.0)}
        badge={{ kind: 'x', at: cue(2, 0.3) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={310}
        variant="outline"
        tone="teal"
        icon={Network}
        label="Distributed Consensus"
        sub="Nodes agree on 1 leader & 1 log (e.g. Entry 102) despite failures"
        labelSize={23}
        at={cue(3, 0.0)}
        badge={{ kind: 'check', at: cue(4, 0.2) }}
      />
    </>
  );
};

// 2. Safety, liveness & FLP impossibility (1985).
const SafetyLivenessFlp: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={490}
        w={650}
        h={295}
        variant="outline"
        tone="green"
        icon={Check}
        label="Safety (Always)"
        sub="Never 2 leaders in 1 term · Committed entries never overwritten"
        labelSize={23}
        at={cue(0, 0.1)}
        badge={{ kind: 'check', at: cue(0, 0.5) }}
      />
      <Card
        x={1385}
        y={490}
        w={650}
        h={295}
        variant="outline"
        tone="amber"
        icon={Clock}
        label="Liveness (Randomized timeouts)"
        sub="Cluster eventually elects a leader & commits once network calms"
        labelSize={23}
        at={cue(1, 0.0)}
        badge={{ kind: 'warn', at: cue(4, 0.2) }}
      />
      <Chip x={960} y={810} icon={ShieldAlert} text="FLP (1985): Async crashes block deterministic safety + liveness together" tone="slate" at={cue(2, 0.1)} />
    </>
  );
};

// 3. Majority quorums: N = 2f + 1, Quorum = floor(N/2) + 1; 3 nodes vs 4 nodes (worse) vs 5 nodes.
const MajorityQuorums: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={325} text="N = 2f + 1 nodes   ·   Majority quorum = floor(N / 2) + 1" tone="blue" at={cue(1, 0.0)} />

      <Card
        x={335}
        y={595}
        w={430}
        h={275}
        variant="outline"
        tone="green"
        icon={Server}
        label="3 nodes (Quorum = 2)"
        sub="Tolerates f = 1 crash · Standard minimum"
        labelSize={21}
        at={cue(3, 0.0)}
        badge={{ kind: 'check', at: cue(3, 0.3) }}
      />
      <Card
        x={960}
        y={595}
        w={460}
        h={275}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="4 nodes (Quorum = 3)"
        sub="Still only f = 1 · Worse availability than 3!"
        labelSize={21}
        at={cue(1, 0.3)}
        badge={{ kind: 'x', at: cue(2, 0.2) }}
      />
      <Card
        x={1585}
        y={595}
        w={440}
        h={275}
        variant="outline"
        tone="teal"
        icon={Server}
        label="5 nodes (Quorum = 3)"
        sub="Tolerates f = 2 · etcd, ZooKeeper, Consul"
        labelSize={21}
        at={cue(3, 0.2)}
        badge={{ kind: 'check', at: cue(3, 0.5) }}
      />
    </>
  );
};

// 4. Raft states & terms: Follower -> Candidate -> Leader, Ongaro & Ousterhout (2014).
const RaftStatesAndTerms: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[520, 505]} to={[715, 505]} at={cue(2, 0.1)} tone="amber" arrow label="Timeout" packetEvery={22} packetDur={14} />
      <Link from={[1165, 505]} to={[1360, 505]} at={cue(2, 0.4)} tone="green" arrow label="Majority votes" packetEvery={22} packetDur={14} />

      <Card x={335} y={505} w={370} h={245} variant="outline" tone="slate" icon={Server} label="Follower" sub="Expects periodic heartbeats" labelSize={22} at={cue(2, 0.0)} />
      <Card x={940} y={505} w={450} h={245} variant="outline" tone="amber" icon={Vote} label="Candidate" sub="Increments term & requests votes" labelSize={22} at={cue(2, 0.2)} />
      <Card x={1565} y={505} w={410} h={245} variant="outline" tone="green" icon={Crown} label="Leader" sub="Handles all writes & log replication" labelSize={22} at={cue(2, 0.5)} badge={{ kind: 'check', at: cue(3, 0.2) }} />

      <Chip x={960} y={805} text="Ongaro & Ousterhout (2014) · Monotonic integer terms" tone="teal" at={cue(0, 0.1)} />
    </>
  );
};

// 5. Leader election: Node 1 randomized 150-300ms timeout expires -> Term 4 Candidate -> RequestVote -> 2 of 3 -> Leader.
const LeaderElection: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[575, 455]} to={[1155, 365]} at={cue(3, 0.0)} tone="amber" arrow label="RequestVote (term=4, log=41)" packetAt={cue(3, 0.1)} packetDur={14} />
      <Link from={[575, 575]} to={[1155, 665]} at={cue(3, 0.1)} tone="amber" arrow label="RequestVote (term=4, log=41)" packetAt={cue(3, 0.2)} packetDur={14} />
      <Link from={[1155, 425]} to={[575, 515]} at={cue(3, 0.4)} tone="green" arrow label="VoteGranted -> 2 of 3!" labelSide="below" packetAt={cue(3, 0.5)} packetDur={14} />

      <Card
        x={345}
        y={520}
        w={460}
        h={245}
        variant="outline"
        tone="green"
        icon={Crown}
        label="Node 1 -> Leader"
        sub="150-300 ms timeout first · Term 4 Candidate"
        labelSize={22}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.7) }}
      />
      <Card x={1440} y={370} w={570} h={185} variant="outline" tone="teal" icon={Vote} label="Node 2 (Follower)" sub="Votes at most once per term · Grants vote" labelSize={21} at={cue(2, 0.1)} badge={{ kind: 'check', at: cue(3, 0.6) }} />
      <Card x={1440} y={680} w={570} h={185} variant="outline" tone="slate" icon={Server} label="Node 3 (Follower)" sub="Receives RequestVote RPC" labelSize={21} at={cue(2, 0.3)} />
    </>
  );
};

// 6. Log replication: BookShelf App -> Node 1 (Leader) -> AppendEntries (term=4, idx=42) -> Node 2 flushes WAL -> Committed.
const LogReplication: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[405, 515]} to={[585, 515]} at={cue(0, 0.2)} tone="blue" arrow label="Set primary" packetAt={cue(0, 0.3)} packetDur={12} />
      <Link from={[1005, 465]} to={[1365, 375]} at={cue(1, 0.2)} tone="teal" arrow label="AppendEntries (idx=42)" packetAt={cue(1, 0.3)} packetDur={14} />
      <Link from={[1005, 565]} to={[1365, 660]} at={cue(1, 0.3)} tone="slate" arrow label="AppendEntries (idx=42)" labelSide="below" packetAt={cue(1, 0.4)} packetDur={14} />

      <Card x={245} y={515} w={320} h={210} variant="outline" tone="blue" icon={Database} label="BookShelf App" sub="Set primary = pg-replica-2" labelSize={19} at={cue(0, 0.1)} />
      <Card
        x={795}
        y={515}
        w={420}
        h={235}
        variant="outline"
        tone="green"
        icon={Crown}
        label="Node 1 (Leader)"
        sub="Appends idx=42 · 2 of 3 majority"
        labelSize={21}
        at={cue(1, 0.0)}
        badge={{ kind: 'check', at: cue(3, 0.3) }}
      />
      <Card x={1605} y={370} w={480} h={185} variant="outline" tone="teal" icon={FileText} label="Node 2 (Follower)" sub="Flushes WAL -> Success (idx=42)" labelSize={20} at={cue(2, 0.0)} badge={{ kind: 'check', at: cue(2, 0.4) }} />
      <Card x={1605} y={665} w={480} h={185} variant="outline" tone="slate" icon={Server} label="Node 3 (Follower)" sub="Catches up asynchronously" labelSize={20} at={cue(1, 0.4)} />
    </>
  );
};

// 7. Two safety invariants: Log Matching & Leader Completeness.
const SafetyInvariants: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={525}
        w={650}
        h={315}
        variant="outline"
        tone="teal"
        icon={FileText}
        label="Log Matching"
        sub="Same index and term means identical preceding entries in both logs"
        labelSize={24}
        at={cue(1, 0.0)}
        badge={{ kind: 'check', at: cue(1, 0.5) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={315}
        variant="outline"
        tone="green"
        icon={Crown}
        label="Leader Completeness"
        sub="Voters reject staler logs -> Every new leader holds all committed entries"
        labelSize={24}
        at={cue(2, 0.0)}
        badge={{ kind: 'check', at: cue(3, 0.3) }}
      />
    </>
  );
};

// 8. Myth vs Fact: Adding nodes to 1 Raft group hurts writes; Multi-Raft shards scale horizontally.
const MythMultiRaft: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={355}
        w={1080}
        h={100}
        variant="outline"
        tone="slate"
        label="“Adding more nodes to a Raft cluster increases write throughput”"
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
        tone="red"
        icon={Server}
        label="1 giant Raft group"
        sub="Every write funnels through 1 leader & waits for a larger majority"
        labelSize={22}
        at={cue(1, 0.2)}
        badge={{ kind: 'x', at: cue(2, 0.2) }}
      />
      <Card
        x={1385}
        y={625}
        w={620}
        h={240}
        tone="green"
        icon={Layers}
        label="Multi-Raft shards"
        sub="Thousands of independent 3- or 5-node groups (CockroachDB, TiKV)"
        labelSize={22}
        at={cue(3, 0.0)}
        badge={{ kind: 'check', at: cue(3, 0.4) }}
      />
    </>
  );
};

// 9. Raft vs Paxos compared.
const RaftVsPaxos: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={525}
        w={650}
        h={325}
        variant="outline"
        tone="blue"
        icon={GitBranch}
        label="Paxos / Multi-Paxos"
        sub="Out-of-order slots + hole-filling · Any winner fetches missing commits · Chubby, Spanner, Cassandra LWT"
        labelSize={23}
        at={cue(1, 0.0)}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={325}
        variant="outline"
        tone="teal"
        icon={Crown}
        label="Raft"
        sub="Strict Leader -> Followers log · Leader Completeness · etcd, CockroachDB, TiKV, Consul, KRaft"
        labelSize={23}
        at={cue(2, 0.0)}
        badge={{ kind: 'check', at: cue(3, 0.2) }}
      />
      <Chip x={960} y={815} text="Same quorum requirements and message complexity" tone="slate" at={cue(0, 0.2)} />
    </>
  );
};

// 10. Mistakes 1 & 2: 2- or 4-node clusters & consensus on hot request path.
const MistakesClusterAndHotPath: FC = () => {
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
        label="2- or 4-node Raft clusters"
        sub="2-node quorum is 2 -> 1 crash kills the whole cluster! Use 3 or 5"
        labelSize={23}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(1, 0.3) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={315}
        variant="outline"
        tone="red"
        icon={Database}
        label="Consensus on hot path"
        sub="Reserve for leases, membership & shard maps — not raw clickstream logs"
        labelSize={23}
        at={cue(2, 0.0)}
        badge={{ kind: 'x', at: cue(3, 0.2) }}
      />
    </>
  );
};

// 11. Mistakes 3 & 4: disabling WAL fsync & spreading cluster across continents.
const MistakesFsyncAndRegions: FC = () => {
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
        label="Disabling WAL fsync"
        sub="Reboot amnesia lets a node vote twice in Term 4 and break safety"
        labelSize={23}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(1, 0.3) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={315}
        variant="outline"
        tone="red"
        icon={Globe}
        label="Cross-continent clusters"
        sub="Intercontinental RTTs slow every write & trigger spurious elections"
        labelSize={23}
        at={cue(2, 0.0)}
        badge={{ kind: 'x', at: cue(3, 0.3) }}
      />
    </>
  );
};

// 12. Close: Recap + next lesson 14.5 Distributed locks and leases.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Odd quorums (3 or 5): safety always, liveness via timeouts',
    'Raft: leader election + majority-flush log replication',
    'Scale horizontally with Multi-Raft shard groups',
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
      <Card x={960} y={785} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 14.5 Distributed locks and leases" labelSize={26} at={cue(2, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: Node 1 (Leader) -> AppendEntries -> Node 2 & Node 3 (2 of 3 quorum). */
const ThumbArt: FC = () => {
  return (
    <>
      <Link from={[1500, 415]} to={[1340, 560]} at={-1} tone="green" arrow />
      <Link from={[1500, 415]} to={[1660, 560]} at={-1} tone="teal" arrow />
      <Card x={1500} y={325} w={370} h={155} variant="outline" tone="green" icon={Crown} label="Node 1 (Leader)" sub="Term 4 · idx=42" labelSize={20} at={-1} badge={{ kind: 'check', at: -1 }} />
      <Card x={1325} y={660} w={270} h={165} variant="outline" tone="teal" icon={FileText} label="Node 2" sub="WAL flushed · Quorum" labelSize={18} at={-1} badge={{ kind: 'check', at: -1 }} />
      <Card x={1675} y={660} w={270} h={165} variant="outline" tone="slate" icon={Server} label="Node 3" sub="Catches up async" labelSize={18} at={-1} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 14.4', title: 'Consensus and ==Raft==', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 14.0 },
  { Scene: SafetyLivenessFlp, still: 18.2 },
  { Scene: MajorityQuorums, still: 14.4 },
  { Scene: RaftStatesAndTerms, still: 16.3 },
  { Scene: LeaderElection, still: 16.4 },
  { Scene: LogReplication, still: 15.5 },
  { Scene: SafetyInvariants, still: 17.5 },
  { Scene: MythMultiRaft, still: 15.2 },
  { Scene: RaftVsPaxos, still: 18.8 },
  { Scene: MistakesClusterAndHotPath, still: 12.9 },
  { Scene: MistakesFsyncAndRegions, still: 13.0 },
  { Scene: Close, still: 15.4 },
];
