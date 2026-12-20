// Scenes for lesson 5.3, "ACID and BASE". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  BookOpen,
  Check,
  CreditCard,
  Database,
  Globe,
  Layers,
  Lock,
  RefreshCw,
  Server,
  ShieldCheck,
  Star,
  User,
  Users,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: two workloads, two safety rules.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[870, 345]} to={[560, 520]} at={cue(0, 0.6)} tone="blue" width={3} arrow />
      <Link from={[1050, 345]} to={[1360, 520]} at={cue(1, 0.0)} tone="teal" width={3} arrow />
      <Chip x={960} y={310} text="BookShelf data" tone="slate" at={cue(0, 0.1)} />
      <Card
        x={540}
        y={640}
        w={560}
        h={220}
        tone="blue"
        icon={CreditCard}
        label="Credit card charges"
        sub="Strictly accurate right now"
        labelSize={27}
        at={cue(0, 0.8)}
      />
      <Card
        x={1380}
        y={640}
        w={560}
        h={220}
        tone="teal"
        icon={Star}
        label="Review counts"
        sub="Always available · Catch up later"
        labelSize={27}
        at={cue(1, 0.2)}
      />
    </>
  );
};

// 2. The BookShelf contrast: last copy vs a review.
const Contrast: FC = () => {
  const { cue } = useScene();
  return (
    <>
      {/* Left side: strict last copy */}
      <Link from={[465, 515]} to={[595, 515]} at={cue(0, 0.9)} tone="red" arrow />
      <Card x={320} y={515} w={290} h={175} tone="blue" icon={Users} label="Two readers" labelSize={22} at={cue(0, 0.2)} />
      <Card
        x={755}
        y={515}
        w={310}
        h={175}
        variant="outline"
        tone="blue"
        icon={BookOpen}
        label="Last book copy"
        sub="Strict check"
        labelSize={22}
        at={cue(0, 1.2)}
        alertAt={cue(0, 2.5)}
        badge={{ kind: 'x', at: cue(0, 2.8) }}
      />
      <Chip x={540} y={760} text="Cannot sell twice" tone="red" size={24} at={cue(0, 3.1)} />

      {/* Right side: eventual review */}
      <Link
        from={[1295, 515]}
        to={[1495, 515]}
        at={cue(1, 1.4)}
        tone="teal"
        arrow
        label="300 ms later"
        packetAt={cue(1, 1.7)}
        packetDur={18}
      />
      <Card x={1150} y={515} w={290} h={175} tone="teal" icon={User} label="London reader" labelSize={22} at={cue(1, 0.2)} />
      <Card
        x={1645}
        y={515}
        w={300}
        h={175}
        variant="outline"
        tone="green"
        icon={User}
        label="New York reader"
        sub="Sees review"
        labelSize={22}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(2, 1.4) }}
      />
      <Chip x={1400} y={760} text="Book review · Nobody cares" tone="green" size={24} at={cue(2, 1.7)} />
    </>
  );
};

// 3. Two philosophies: ACID versus BASE.
const TwoPhilosophies: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={510}
        y={560}
        w={640}
        h={310}
        variant="outline"
        tone="blue"
        icon={ShieldCheck}
        label="ACID"
        sub="Locks down correctness up front"
        labelSize={34}
        at={cue(1, 0.1)}
      />
      <Chip x={960} y={560} text="VS" tone="slate" size={28} at={cue(0, 0.2)} />
      <Card
        x={1410}
        y={560}
        w={640}
        h={310}
        variant="outline"
        tone="teal"
        icon={Globe}
        label="BASE"
        sub="Stays available · Copies catch up"
        labelSize={34}
        at={cue(2, 0.1)}
      />
    </>
  );
};

// 4. Pessimistic ACID: wait or abort rather than risk bad data.
const PessimisticAcid: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={960}
        y={325}
        w={780}
        h={135}
        tone="blue"
        icon={ShieldCheck}
        label="ACID"
        sub="Atomicity · Consistency · Isolation · Durability"
        labelSize={28}
        at={cue(0, 0.2)}
      />
      <Chip x={960} y={445} text="Pessimistic" tone="amber" size={23} at={cue(1, 0.2)} />
      <Link from={[575, 625]} to={[735, 625]} at={cue(2, 0.8)} tone="slate" arrow />
      <Link from={[1065, 600]} to={[1260, 550]} at={cue(3, 0.1)} tone="amber" arrow />
      <Link from={[1065, 650]} to={[1260, 705]} at={cue(3, 0.6)} tone="red" arrow />
      <Card x={385} y={625} w={380} h={145} variant="outline" tone="slate" icon={Users} label="Clashing transactions" labelSize={22} at={cue(2, 0.2)} />
      <Card x={900} y={625} w={330} h={145} tone="blue" icon={Database} label="Database" labelSize={24} at={cue(2, 1.0)} />
      <Card x={1440} y={545} w={350} h={115} variant="outline" tone="amber" label="Wait" sub="Hold until safe" labelSize={23} at={cue(3, 0.2)} />
      <Card x={1440} y={705} w={350} h={115} variant="outline" tone="red" label="Abort one" sub="Roll back clash" labelSize={23} at={cue(3, 0.7)} />
      <Chip x={960} y={870} text="Never risk bad data" tone="green" at={cue(3, 1.8)} />
    </>
  );
};

// 5. Optimistic BASE: Basically Available, Soft state, Eventual consistency.
const OptimisticBase: FC = () => {
  const { cue } = useScene();
  const pillars = [
    { x: 400, label: 'Basically Available', sub: 'Keeps answering traffic', tone: 'green', icon: Server, at: cue(2, 0.1) },
    { x: 960, label: 'Soft state', sub: 'Values shift over time', tone: 'amber', icon: RefreshCw, at: cue(2, 1.1) },
    { x: 1520, label: 'Eventual consistency', sub: 'Copies converge later', tone: 'cyan', icon: Globe, at: cue(2, 2.2) },
  ] as const;
  return (
    <>
      {pillars.map((p) => (
        <Link key={p.label} from={[960, 425]} to={[p.x, 575]} at={p.at - 4} tone={p.tone} width={3} arrow />
      ))}
      <Card
        x={960}
        y={350}
        w={680}
        h={150}
        tone="teal"
        icon={Globe}
        label="BASE"
        sub="Optimistic distributed stores · Eric Brewer"
        labelSize={28}
        at={cue(1, 0.1)}
      />
      {pillars.map((p) => (
        <Card key={p.label} x={p.x} y={665} w={480} h={175} variant="outline" tone={p.tone} icon={p.icon} label={p.label} sub={p.sub} labelSize={23} at={p.at} />
      ))}
      <Chip x={960} y={875} text="Online & responsive over immediate agreement" tone="teal" size={24} at={cue(3, 0.4)} />
    </>
  );
};

// 6. Basically Available and Soft state.
const AvailableAndSoft: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[690, 420]} to={[1150, 420]} at={cue(0, 2.2)} tone="red" dashed arrow label="Link lost" />
      <Card
        x={460}
        y={420}
        w={450}
        h={165}
        tone="slate"
        icon={Server}
        label="Data center A"
        sub="Network link down"
        labelSize={24}
        at={cue(0, 0.2)}
        downAt={cue(0, 2.2)}
        badge={{ kind: 'x', at: cue(0, 2.4) }}
      />
      <Card
        x={1420}
        y={420}
        w={530}
        h={165}
        variant="outline"
        tone="green"
        icon={Server}
        label="Remaining nodes"
        sub="Keep answering reads & writes"
        labelSize={24}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(1, 1.5) }}
      />

      <Link
        from={[690, 735]}
        to={[1150, 735]}
        at={cue(3, 0.0)}
        tone="amber"
        dashed
        arrow
        label="Background updates"
        packetEvery={24}
        packetDur={18}
      />
      <Card x={460} y={735} w={450} h={165} tone="slate" icon={Server} label="Other nodes" sub="Send async updates" labelSize={24} at={cue(2, 0.2)} />
      <Card
        x={1420}
        y={735}
        w={530}
        h={165}
        variant="outline"
        tone="amber"
        icon={RefreshCw}
        label="Stored value"
        sub="Soft state · Changes without new clicks"
        labelSize={24}
        at={cue(2, 1.2)}
        warnAt={cue(3, 0.8)}
      />
    </>
  );
};

// 7. Eventual consistency: copies converge once writes stop.
const EventualConsistency: FC = () => {
  const { cue } = useScene();
  const copies = [
    { x: 420, label: 'Copy A', at: cue(1, 0.1), checkAt: cue(1, 1.4) },
    { x: 960, label: 'Copy B', at: cue(1, 0.4), checkAt: cue(1, 1.7) },
    { x: 1500, label: 'Copy C', at: cue(1, 0.7), checkAt: cue(1, 2.0) },
  ];
  return (
    <>
      {copies.map((c) => (
        <Link key={c.label} from={[960, 355]} to={[c.x, 495]} at={c.at - 4} tone="teal" width={3} arrow />
      ))}
      <Chip x={960} y={315} text="Writes stop" tone="teal" at={cue(0, 0.2)} />
      {copies.map((c) => (
        <Card
          key={c.label}
          x={c.x}
          y={590}
          w={440}
          h={185}
          variant="outline"
          tone="green"
          icon={Database}
          label={c.label}
          sub="Converges to exact same value"
          labelSize={25}
          at={c.at}
          badge={{ kind: 'check', at: c.checkAt }}
        />
      ))}
      <Chip x={960} y={845} text="Readers may briefly see older data" tone="amber" size={24} at={cue(2, 0.3)} />
    </>
  );
};

// 8. Cross-region review flow: London -> Europe node -> US node.
const CrossRegionFlow: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[450, 520]} to={[760, 520]} at={cue(1, 1.4)} tone="teal" arrow label="Save review" packetAt={cue(1, 1.6)} packetDur={16} />
      <Link
        from={[1100, 520]}
        to={[1470, 520]}
        at={cue(3, 0.3)}
        tone="amber"
        dashed
        arrow
        label="Async sync (~200 ms)"
        packetAt={cue(3, 1.2)}
        packetDur={24}
      />
      <Card x={290} y={520} w={320} h={185} tone="teal" icon={User} label="London reader" sub="Posts 5-star review" labelSize={23} at={cue(1, 0.2)} />
      <Card
        x={930}
        y={520}
        w={340}
        h={185}
        tone="blue"
        icon={Server}
        label="Europe node"
        sub="Fast confirmation"
        labelSize={23}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 2.0) }}
      />
      <Card
        x={1630}
        y={520}
        w={320}
        h={185}
        variant="outline"
        tone="amber"
        icon={Server}
        label="US node"
        sub="Receives update"
        labelSize={23}
        at={cue(4, 0.1)}
      />
      <Chip x={960} y={810} text="Two BookShelf regions" tone="slate" size={24} at={cue(0, 0.2)} />
    </>
  );
};

// 9. The brief 200 ms stale window.
const StaleWindow: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[450, 510]} to={[765, 510]} at={cue(1, 1.1)} tone="green" arrow label="Read reviews" packetAt={cue(1, 1.3)} packetDur={16} />
      <Link
        from={[1470, 510]}
        to={[1135, 510]}
        at={cue(3, 0.3)}
        tone="blue"
        dashed
        arrow
        label="Sync completes"
        packetAt={cue(3, 0.5)}
        packetDur={20}
      />
      <Card x={290} y={510} w={320} h={185} tone="green" icon={User} label="New York reader" sub="Checks book page" labelSize={23} at={cue(1, 0.1)} />
      <Card
        x={950}
        y={510}
        w={370}
        h={190}
        variant="outline"
        tone="amber"
        icon={Server}
        label="US node"
        sub="200 ms gap · May miss review"
        labelSize={23}
        at={cue(1, 1.6)}
        badge={{ kind: 'warn', at: cue(2, 0.4) }}
      />
      <Card x={1630} y={510} w={320} h={185} tone="blue" icon={Server} label="Europe node" sub="Has 5-star review" labelSize={23} at={cue(3, 0.1)} />
      <Chip x={960} y={810} text="Once update arrives · Both regions agree" tone="green" size={25} at={cue(3, 1.4)} />
    </>
  );
};

// 10. Comparing ACID and BASE trade-offs.
const ComparingAcidBase: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={530}
        y={500}
        w={720}
        h={300}
        variant="outline"
        tone="blue"
        icon={Lock}
        label="ACID"
        sub="Locks · Isolation · Rollbacks · May block on trouble"
        labelSize={30}
        at={cue(0, 0.2)}
      />
      <Chip x={530} y={760} text="PostgreSQL · MySQL · SQL Server" tone="blue" size={23} at={cue(2, 0.2)} />

      <Card
        x={1390}
        y={500}
        w={720}
        h={300}
        variant="outline"
        tone="teal"
        icon={RefreshCw}
        label="BASE"
        sub="Async sync · Conflict merge · Accepts local traffic"
        labelSize={30}
        at={cue(3, 0.2)}
      />
      <Chip x={1390} y={760} text="Cassandra · DynamoDB · Couchbase" tone="teal" size={23} at={cue(4, 0.8)} />
    </>
  );
};

// 11. Polyglot persistence mixes both models.
const PolyglotPersistence: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={345}
        w={860}
        h={105}
        variant="outline"
        tone="slate"
        label="“Pick ACID or BASE for the entire platform”"
        labelSize={25}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.1)}
      />
      <Link from={[870, 530]} to={[560, 640]} at={cue(2, 0.0)} tone="blue" width={3} arrow />
      <Link from={[1050, 530]} to={[1360, 640]} at={cue(3, 1.0)} tone="teal" width={3} arrow />
      <Chip x={960} y={495} text="BookShelf · Polyglot persistence" tone="slate" size={23} at={cue(1, 0.8)} />
      <Card
        x={530}
        y={750}
        w={680}
        h={205}
        variant="outline"
        tone="blue"
        icon={Database}
        label="ACID · PostgreSQL"
        sub="Orders · Payments · Inventory"
        labelSize={26}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 1.5) }}
      />
      <Card
        x={1390}
        y={750}
        w={680}
        h={205}
        variant="outline"
        tone="teal"
        icon={Layers}
        label="BASE · Eventual copies"
        sub="Reviews · View counters · Reading lists"
        labelSize={26}
        at={cue(3, 1.2)}
        badge={{ kind: 'check', at: cue(4, 0.5) }}
      />
    </>
  );
};

// 12. Common mistakes to avoid.
const CommonMistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 390, bad: 'BASE for money or inventory', fix: 'Oversells last copy · Manual refunds', tone: 'amber', at: cue(1, 0.2), xAt: cue(1, 1.5), fixAt: cue(2, 0.1) },
    { y: 590, bad: 'Assuming millisecond sync', fix: 'Broken links take seconds or minutes', tone: 'amber', at: cue(3, 0.2), xAt: cue(3, 1.4), fixAt: cue(3, 2.2) },
    { y: 790, bad: 'BASE before multi-region', fix: 'Single-region ACID is simpler & fast', tone: 'green', at: cue(4, 0.2), xAt: cue(4, 1.2), fixAt: cue(4, 1.8) },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[790, r.y]} to={[990, r.y]} at={r.fixAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.bad} x={500} y={r.y} w={580} h={135} variant="outline" tone="red" label={r.bad} labelSize={22} at={r.at} badge={{ kind: 'x', at: r.xAt }} />
      ))}
      {rows.map((r) => (
        <Card key={r.fix} x={1350} y={r.y} w={710} h={135} variant="outline" tone={r.tone} label={r.fix} labelSize={22} at={r.fixAt} />
      ))}
    </>
  );
};

// 13. Close: recap + next lesson 5.4.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'ACID: strict immediate correctness',
    'BASE: available & eventually consistent',
    'Polyglot persistence: mix both by workload',
  ];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.3 + i * 0.55), 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 380,
              top: 325 + i * 92,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 32,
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
      <Card x={960} y={790} w={1000} h={140} variant="outline" icon={ArrowRight} label="Next · 5.4 Choosing a database" labelSize={26} at={cue(1, 0.4)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(1, 1.0)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: ACID vs BASE contrast. */
const ThumbArt: FC = () => (
  <>
    <Card x={1510} y={310} w={450} h={165} tone="blue" icon={ShieldCheck} label="ACID" sub="Strict · Immediate safety" labelSize={28} at={-1} />
    <Chip x={1510} y={540} text="VS" tone="slate" size={28} at={-1} />
    <Card x={1510} y={770} w={450} h={165} tone="teal" icon={Globe} label="BASE" sub="Available · Eventual sync" labelSize={28} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 5.3', title: '==ACID== vs BASE', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook },
  { Scene: Contrast, still: 11.6 },
  { Scene: TwoPhilosophies },
  { Scene: PessimisticAcid, still: 14.0 },
  { Scene: OptimisticBase },
  { Scene: AvailableAndSoft, still: 14.4 },
  { Scene: EventualConsistency, still: 10.2 },
  { Scene: CrossRegionFlow, still: 17.5 },
  { Scene: StaleWindow, still: 12.0 },
  { Scene: ComparingAcidBase, still: 17.6 },
  { Scene: PolyglotPersistence, still: 17.2 },
  { Scene: CommonMistakes, still: 18.8 },
  { Scene: Close, still: 11.2 },
];
