// Scenes for lesson 8.3, "Replication lag and read anomalies". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Bell,
  Check,
  Clock,
  Crown,
  Database,
  Hash,
  HelpCircle,
  KeyRound,
  Layers,
  MapPin,
  MessageSquare,
  RefreshCw,
  Save,
  Star,
  User,
  Users,
} from 'lucide-react';
import type { FC } from 'react';
import { Bar, Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: a 200 ms lag looks like lost data.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[700, 430]} to={[1220, 430]} at={cue(0, 1.2)} tone="amber" arrow label="200 ms behind" packetEvery={14} packetDur={20} />
      <Card x={500} y={430} w={360} h={160} tone="green" icon={Crown} label="Leader" labelSize={26} at={cue(0, 0.2)} />
      <Card x={1420} y={430} w={360} h={160} tone="blue" icon={Database} label="Read replica" labelSize={26} at={cue(0, 0.9)} />
      <Chip x={700} y={720} text="“My order is gone?”" tone="red" at={cue(1, 1.0)} />
      <Chip x={1240} y={720} text="“Time went backward?”" tone="amber" at={cue(2, 0.6)} />
    </>
  );
};

// 2. What replication lag is: the follower trails the leader.
const WhatIsLag: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={330} y={380} caps size={22} tone="green" at={cue(0, 0.3)}>
        Leader
      </Label>
      <Bar x={460} y={380} w={1100} h={30} tone="green" at={cue(0, 0.3)} dur={30} />
      <Label x={330} y={480} caps size={22} tone="blue" at={cue(0, 1.0)}>
        Follower
      </Label>
      <Bar x={460} y={480} w={820} h={30} tone="blue" at={cue(0, 1.0)} dur={30} />
      <Link from={[1290, 480]} to={[1550, 480]} at={cue(2, 0.4)} tone="amber" dashed label="Replication lag" labelSide="below" />
      <Chip x={700} y={680} text="A few ms" tone="slate" at={cue(0, 2.4)} />
      <Chip x={1250} y={680} text="Seconds during sales or backups" tone="amber" at={cue(1, 0.6)} />
      <Chip x={960} y={840} text="3 bugs" tone="red" at={cue(2, 2.6)} />
    </>
  );
};

// 3. Missing your own write: save on the leader, reload from a lagging follower.
const OwnWrite: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[560, 360]} to={[1180, 360]} at={cue(1, 0.6)} tone="teal" arrow label="PUT /account/address" />
      <Link from={[1180, 440]} to={[560, 440]} at={cue(2, 1.6)} tone="green" arrow label="200 OK (saved)" labelSide="below" />
      <Link from={[560, 700]} to={[1180, 700]} at={cue(4, 0.2)} tone="amber" arrow label="GET /account · 50 ms later" packetAt={cue(4, 0.4)} packetDur={16} />
      <Card x={380} y={530} w={320} h={420} tone="cyan" icon={User} label="Shopper" sub="New shipping address" labelSize={25} at={cue(0, 0.4)} />
      <Card x={1420} y={400} w={440} h={160} tone="green" icon={Crown} label="Primary leader" sub="Commits the update" labelSize={25} at={cue(2, 0.2)} />
      <Card x={1420} y={700} w={440} h={160} tone="red" icon={Database} label="Lagging follower" sub="2 s behind" labelSize={25} at={cue(4, 0.6)} />
    </>
  );
};

// 4. The stale reply: old address, three more submits.
const StaleReply: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  return (
    <>
      <Link from={[1180, 430]} to={[740, 430]} at={cue(0, 1.6)} tone="red" arrow label="Old address!" />
      <Card x={1420} y={430} w={440} h={160} tone="red" icon={Database} label="Lagging follower" sub="Update not replayed" labelSize={25} at={cue(0, 0.1)} />
      <Card x={520} y={430} w={400} h={160} tone="cyan" icon={User} label="Shopper" sub="Thinks the save failed" labelSize={25} at={cue(0, 0.1)} badge={{ kind: 'x', at: cue(1, 0.6) }} />
      {[0, 1, 2].map((i) => {
        const o = ease(frame, cue(1, 2.0 + i * 0.4), 8);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: 640 + i * 230,
              top: 650,
              width: 200,
              height: 80,
              borderRadius: 14,
              border: `3px solid ${theme.tones.amber}`,
              background: alpha(theme.tones.amber, 12),
              color: theme.tones.amber,
              fontWeight: 700,
              fontSize: 24,
              letterSpacing: '0.1em',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              opacity: o,
              transform: `translateY(${(1 - o) * 20}px)`,
            }}
          >
            <Save size={24} /> SAVE
          </div>
        );
      })}
      <Chip x={960} y={830} text="3 more submits" tone="amber" at={cue(1, 3.4)} />
    </>
  );
};

// 5. Read-your-writes: recent writers read the leader; or check the WAL position.
const ReadYourWrites: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[590, 340]} to={[1230, 340]} at={cue(2, 0.2)} tone="green" arrow label="5–10 s after a write" />
      <Link from={[590, 540]} to={[1230, 540]} at={cue(2, 2.4)} tone="blue" arrow />
      <Link from={[750, 780]} to={[1230, 780]} at={cue(3, 1.8)} tone="violet" arrow label="Caught up to that LSN" />
      <Card x={420} y={340} w={320} h={130} tone="cyan" icon={User} label="Recent writer" labelSize={23} at={cue(1, 0.2)} />
      <Card x={1450} y={340} w={420} h={130} tone="green" icon={Crown} label="Leader" sub="Their own profile" labelSize={24} at={cue(2, 0.6)} />
      <Card x={420} y={540} w={320} h={130} variant="outline" tone="slate" icon={Users} label="Other users" labelSize={23} at={cue(2, 2.0)} />
      <Card x={1450} y={540} w={420} h={130} variant="outline" tone="blue" icon={Database} label="Followers" labelSize={24} at={cue(2, 2.6)} />
      <Card x={500} y={780} w={480} h={130} variant="outline" tone="violet" icon={MapPin} label="Or: record WAL position" sub="LSN of the write" labelSize={22} at={cue(3, 0.3)} />
      <Card x={1450} y={780} w={420} h={130} variant="outline" tone="violet" icon={Database} label="Caught-up follower" labelSize={23} at={cue(3, 2.4)} badge={{ kind: 'check', at: cue(3, 3.4) }} />
    </>
  );
};

// 6. The code's decision: wrote in the last 5 seconds?
const CodeDecision: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const o = ease(frame, cue(0, 0.3), 10);
  const l1 = ease(frame, cue(0, 1.2), 8) * (1 - ease(frame, cue(1, 0.2), 8));
  const l2 = ease(frame, cue(1, 0.2), 8);
  const lines = [
    { text: 'const justWrote = Date.now() - lastWriteMs < 5000;', hi: l1 },
    { text: 'const db = justWrote ? leaderDb : followerPool;', hi: l2 },
  ];
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 260,
          top: 260,
          width: 1400,
          padding: '22px 34px',
          borderRadius: 20,
          border: `2px solid ${alpha(theme.tones.slate, 60)}`,
          background: alpha('#0f172a', 90),
          fontFamily: FONT.mono,
          fontSize: 30,
          lineHeight: 1.7,
          opacity: o,
        }}
      >
        <div style={{ color: theme.tones.slate }}>// src/read-your-writes.js</div>
        {lines.map((l) => (
          <div key={l.text} style={{ color: '#e2e8f0', background: alpha(theme.accent, 20 * l.hi), borderRadius: 8, padding: '0 10px', margin: '0 -10px' }}>
            {l.text}
          </div>
        ))}
      </div>
      <Link from={[960, 640]} to={[620, 780]} at={cue(1, 0.8)} tone="green" arrow label="Yes" />
      <Link from={[960, 640]} to={[1300, 780]} at={cue(1, 2.6)} tone="blue" arrow label="No" />
      <Card x={960} y={580} w={460} h={110} variant="outline" tone="amber" icon={Clock} label="Last write < 5 s?" labelSize={24} at={cue(0, 1.6)} />
      <Card x={560} y={850} w={380} h={130} tone="green" icon={Crown} label="Leader" sub="That writer only" labelSize={24} at={cue(1, 1.2)} />
      <Card x={1360} y={850} w={380} h={130} tone="blue" icon={Database} label="Follower pool" sub="99%+ of traffic" labelSize={24} at={cue(1, 3.0)} />
    </>
  );
};

// 7. Moving backward in time: refresh 1 hits A, refresh 2 hits B.
const Backward: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[560, 470]} to={[1170, 360]} at={cue(2, 0.2)} tone="green" arrow label="Refresh 1" />
      <Link from={[560, 570]} to={[1170, 700]} at={cue(3, 0.2)} tone="red" arrow label="Refresh 2" labelSide="below" />
      <Card x={380} y={520} w={320} h={200} tone="cyan" icon={RefreshCw} label="Reader" sub="Book reviews page" labelSize={25} at={cue(0, 0.4)} />
      <Card x={1420} y={360} w={460} h={170} tone="green" icon={Star} label="Follower A · 5 ms lag" sub="★★★★★ new review" labelSize={23} at={cue(2, 0.6)} />
      <Card
        x={1420}
        y={700}
        w={460}
        h={170}
        variant="outline"
        tone="red"
        icon={Database}
        label="Follower B · 600 ms lag"
        sub="Review gone"
        labelSize={23}
        at={cue(3, 0.6)}
        badge={{ kind: 'x', at: cue(3, 3.0) }}
      />
    </>
  );
};

// 8. Monotonic reads: hash the user to one replica.
const Monotonic: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[540, 480]} to={[720, 480]} at={cue(1, 1.0)} tone="teal" arrow />
      <Link from={[1080, 480]} to={[1260, 380]} at={cue(1, 2.6)} tone="green" arrow />
      <Link from={[1080, 480]} to={[1260, 640]} at={cue(1, 2.6)} tone="slate" dashed />
      <Card x={380} y={480} w={300} h={150} tone="cyan" icon={User} label="Reader" labelSize={24} at={cue(1, 0.2)} />
      <Card x={900} y={480} w={340} h={150} variant="outline" tone="teal" icon={Hash} label="Hash(user_id)" labelSize={24} at={cue(1, 1.4)} />
      <Card x={1480} y={380} w={400} h={140} tone="green" icon={Database} label="Follower A" sub="Always this one" labelSize={24} at={cue(1, 2.8)} badge={{ kind: 'check', at: cue(2, 0.4) }} />
      <Card x={1480} y={640} w={400} h={140} variant="outline" tone="slate" icon={Database} label="Follower B" sub="Not used for this reader" labelSize={24} at={cue(1, 3.0)} />
      <Chip x={960} y={820} text="Only moves forward through the WAL" tone="green" at={cue(2, 1.4)} />
    </>
  );
};

// 9. Answer before question: shards replicate at different speeds.
const AnswerFirst: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[620, 370]} to={[1220, 520]} at={cue(2, 0.4)} tone="amber" dashed arrow label="Slow" />
      <Link from={[620, 690]} to={[1220, 560]} at={cue(2, 0.4)} tone="green" arrow label="Fast" labelSide="below" />
      <Card x={420} y={370} w={380} h={150} tone="violet" icon={HelpCircle} label="Shard 1" sub="Author's question" labelSize={24} at={cue(0, 0.6)} />
      <Card x={420} y={690} w={380} h={150} tone="blue" icon={MessageSquare} label="Shard 2" sub="Reader's answer" labelSize={24} at={cue(0, 1.2)} />
      <Card
        x={1480}
        y={540}
        w={480}
        h={200}
        variant="outline"
        tone="red"
        icon={Users}
        label="Lagging observer"
        sub="Sees: answer → question"
        labelSize={25}
        at={cue(3, 0.2)}
        alertAt={cue(3, 1.4)}
      />
    </>
  );
};

// 10. Consistent prefix reads: one thread, one partition, one ordered stream.
const ConsistentPrefix: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[760, 520]} to={[1220, 520]} at={cue(2, 1.0)} tone="green" arrow label="One ordered stream" packetEvery={14} packetDur={18} />
      <Card x={500} y={420} w={480} h={150} variant="outline" tone="teal" icon={Layers} label="One partition" sub="Q&A thread" labelSize={26} at={cue(1, 0.2)} />
      <Chip x={500} y={570} text="1 · Question" tone="violet" size={22} at={cue(1, 1.6)} />
      <Chip x={500} y={650} text="2 · Answer" tone="blue" size={22} at={cue(1, 2.4)} />
      <Card
        x={1460}
        y={520}
        w={440}
        h={200}
        tone="green"
        icon={Users}
        label="Observer"
        sub="Sees: question → answer"
        labelSize={25}
        at={cue(2, 1.6)}
        badge={{ kind: 'check', at: cue(2, 3.0) }}
      />
    </>
  );
};

// 11. Three anomalies, three guarantees.
const Summary: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 380, bad: 'Stale own edit', fix: 'Read-your-writes', sub: 'Leader briefly, or LSN check', at: cue(0, 0.8), fixAt: cue(0, 2.2) },
    { y: 580, bad: 'Backward refresh', fix: 'Monotonic reads', sub: 'Pin each user to one replica', at: cue(1, 0.2), fixAt: cue(1, 1.6) },
    { y: 780, bad: 'Answer before question', fix: 'Consistent prefix', sub: 'Keep the thread on one shard', at: cue(2, 0.2), fixAt: cue(2, 2.0) },
  ];
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[780, r.y]} to={[980, r.y]} at={r.fixAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.bad} x={500} y={r.y} w={540} h={140} variant="outline" tone="red" label={r.bad} labelSize={24} at={r.at} />
      ))}
      {rows.map((r) => (
        <Card key={r.fix} x={1340} y={r.y} w={700} h={140} tone="green" icon={Check} label={r.fix} sub={r.sub} labelSize={24} at={r.fixAt} />
      ))}
    </>
  );
};

// 12. Lag is not always small: causes push it to minutes; alert and pull followers.
const LagMyth: FC = () => {
  const { cue } = useScene();
  const causes = [
    { y: 520, text: 'Heavy analytical query', at: cue(1, 1.0) },
    { y: 620, text: 'Bulk update', at: cue(1, 2.2) },
    { y: 720, text: 'Network hiccup', at: cue(2, 0.2) },
  ];
  return (
    <>
      <Label x={960} y={270} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card x={960} y={350} w={760} h={100} variant="outline" tone="slate" label="“Lag is always under 10 ms”" labelSize={26} at={cue(0, 0.3)} strikeAt={cue(1, 0.2)} />
      {causes.map((c) => (
        <Chip key={c.text} x={480} y={c.y} text={c.text} tone="amber" size={22} at={c.at} />
      ))}
      <Link from={[780, 620]} to={[1150, 620]} at={cue(2, 1.2)} tone="red" arrow />
      <Card x={1420} y={620} w={480} h={170} tone="red" icon={Clock} label="10 ms → minutes" sub="Follower lag" labelSize={28} at={cue(2, 1.6)} />
      <Chip x={700} y={900} text="Alert on lag bytes" tone="green" icon={Bell} at={cue(3, 0.4)} />
      <Chip x={1260} y={900} text="Pull lagging followers" tone="green" at={cue(3, 2.2)} />
    </>
  );
};

// 13. Three common mistakes.
const Mistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 390, bad: 'Security checks on followers', fix: 'Route them to the leader', icon: KeyRound, at: cue(1, 0.2), xAt: cue(1, 2.6), fixAt: cue(1, 1.4) },
    { y: 590, bad: 'Pin reads by IP address', fix: 'Pin by user_id or session ID', icon: MapPin, at: cue(2, 0.2), xAt: cue(2, 2.0), fixAt: cue(2, 1.0) },
    { y: 790, bad: 'All reads to the leader', fix: 'Scope leader reads narrowly', icon: Crown, at: cue(3, 0.2), xAt: cue(3, 2.4), fixAt: cue(3, 2.8) },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[810, r.y]} to={[980, r.y]} at={r.fixAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.bad} x={520} y={r.y} w={580} h={135} variant="outline" tone="red" icon={r.icon} label={r.bad} labelSize={23} at={r.at} badge={{ kind: 'x', at: r.xAt }} />
      ))}
      {rows.map((r) => (
        <Card key={r.fix} x={1340} y={r.y} w={700} h={135} variant="outline" tone="green" label={r.fix} labelSize={23} at={r.fixAt} />
      ))}
    </>
  );
};

// 14. Close: next, multi-leader and leaderless replication.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['Read-your-writes', 'Monotonic reads', 'Consistent prefix'];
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
      <Card x={960} y={790} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 8.4 Multi-leader and leaderless replication" labelSize={26} at={cue(1, 0.8)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(1, 1.4)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: refresh 1 sees the review, refresh 2 does not. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1440, 345]} to={[1250, 680]} at={-1} tone="green" arrow />
    <Link from={[1440, 345]} to={[1630, 680]} at={-1} tone="red" arrow />
    <Card x={1440} y={280} w={440} h={140} tone="cyan" icon={RefreshCw} label="Reader" sub="Refreshes twice" labelSize={26} at={-1} />
    <Card x={1250} y={760} w={360} h={150} tone="green" icon={Star} label="Follower A" sub="5 ms lag" labelSize={24} at={-1} />
    <Card x={1630} y={760} w={360} h={150} variant="outline" tone="red" icon={Database} label="Follower B" sub="600 ms lag" labelSize={24} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 8.3', title: 'Replication ==lag== bugs', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook },
  { Scene: WhatIsLag, still: 11.3 },
  { Scene: OwnWrite },
  { Scene: StaleReply, still: 8.9 },
  { Scene: ReadYourWrites, still: 14.3 },
  { Scene: CodeDecision },
  { Scene: Backward },
  { Scene: Monotonic },
  { Scene: AnswerFirst, still: 14.0 },
  { Scene: ConsistentPrefix, still: 11.7 },
  { Scene: Summary },
  { Scene: LagMyth },
  { Scene: Mistakes, still: 16.3 },
  { Scene: Close },
];
