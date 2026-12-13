// Scenes for lesson 1.2, "Requirements and trade-offs". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Boxes,
  Check,
  Coins,
  Copy,
  Database,
  Gauge,
  Globe,
  ListChecks,
  MessageSquare,
  Plug,
  Server,
  ShieldCheck,
  ShoppingCart,
  Star,
  TrendingUp,
  User,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { interpolate } from 'remotion';
import { Card, Chip, Counter, Label, Link, ease, pop, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* ---------------------------------------------------------------- shared */

/** The checkout path from the lesson's flow diagram (scenes 11–13). */
const FLOW = { web: 400, app: 960, db: 1520, y: 470, w: 380, h: 170 };

/** A number that steps from `from` to `to` between frames `at` and `at + dur`. */
const useCount = (from: number, to: number, at: number, dur = 24) => {
  const { frame } = useScene();
  return Math.round(interpolate(frame, [at, at + dur], [from, to], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
};

/** Web servers → checkout app → database, with each stage's request rate. */
const CheckoutFlow: FC<{
  web: number;
  app: number;
  db: number;
  at?: [number, number, number];
  appRedAt?: number;
  dbGreenAt?: number;
}> = ({ web, app, db, at = [-1, -1, -1], appRedAt, dbGreenAt }) => {
  const { frame } = useScene();
  const dbGreen = dbGreenAt != null && frame >= dbGreenAt;
  return (
    <>
      <Link from={[FLOW.web + FLOW.w / 2, FLOW.y]} to={[FLOW.app - FLOW.w / 2, FLOW.y]} at={at[1]} tone="slate" arrow />
      <Link from={[FLOW.app + FLOW.w / 2, FLOW.y]} to={[FLOW.db - FLOW.w / 2, FLOW.y]} at={at[2]} tone="slate" arrow />
      <Card x={FLOW.web} y={FLOW.y} w={FLOW.w} h={FLOW.h} tone="green" icon={Server} label="Web servers" sub={`${web.toLocaleString('en-US')} req/s`} labelSize={24} at={at[0]} />
      <Card x={FLOW.app} y={FLOW.y} w={FLOW.w} h={FLOW.h} tone="green" icon={ShoppingCart} label="Checkout app" sub={`${app.toLocaleString('en-US')} req/s`} labelSize={24} at={at[1]} alertAt={appRedAt} />
      <Card
        x={FLOW.db}
        y={FLOW.y}
        w={FLOW.w}
        h={FLOW.h}
        tone={dbGreen ? 'green' : 'red'}
        icon={Database}
        label="Primary database"
        sub={`${db.toLocaleString('en-US')} req/s`}
        labelSize={24}
        at={at[2]}
      />
    </>
  );
};

/* --------------------------------------------------------------- scenes */

// 1. Hook: one sentence from the founder.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[960, 575]} to={[560, 730]} at={cue(2, 1.2)} dashed tone="slate" width={3} />
      <Link from={[960, 575]} to={[1360, 730]} at={cue(2, 1.2)} dashed tone="slate" width={3} />
      <Card x={960} y={330} w={340} h={130} tone="violet" icon={User} label="Founder" at={cue(0, 0)} />
      <Card x={960} y={510} w={760} h={110} variant="outline" tone="slate" icon={MessageSquare} label="Add reviews. Keep it fast." labelSize={26} at={cue(0, 0.5)} />
      <Card x={560} y={800} w={320} h={130} tone="cyan" icon={User} label="Engineer A" at={cue(2, 0.3)} />
      <Card x={1360} y={800} w={320} h={130} tone="cyan" icon={User} label="Engineer B" at={cue(2, 0.7)} />
    </>
  );
};

// 2. Two guesses: an afternoon vs. a global network.
const TwoGuesses: FC = () => {
  const { cue } = useScene();
  const servers = [1200, 1320, 1440, 1560, 1680];
  return (
    <>
      <Card x={480} y={320} w={320} h={120} tone="cyan" icon={User} label="Engineer A" at={0} />
      <Card x={1440} y={320} w={320} h={120} tone="cyan" icon={User} label="Engineer B" at={0} />
      <Card x={480} y={580} w={360} h={140} tone="blue" icon={Database} label="One reviews table" at={cue(0, 0.6)} />
      <Chip x={480} y={740} text="An afternoon" tone="green" at={cue(0, 2.3)} />
      {servers.map((x, i) => (
        <Card key={x} x={x} y={560} w={100} h={100} tone="teal" icon={Server} label="" at={cue(1, 1.2 + i * 0.25)} />
      ))}
      <Card x={1440} y={730} w={480} h={120} tone="cyan" icon={Globe} label="Global data network" at={cue(1, 3.0)} />
      <Chip x={480} y={900} text="A guess" tone="amber" at={cue(2, 0.6)} />
      <Chip x={1440} y={900} text="A guess" tone="amber" at={cue(2, 0.9)} />
    </>
  );
};

// 3. Two lists.
const TwoLists: FC = () => {
  const { cue } = useScene();
  const targets = [
    { x: 1170, y: 720, text: 'Speed', at: cue(3, 0.3) },
    { x: 1470, y: 720, text: 'Uptime', at: cue(3, 0.9) },
    { x: 1170, y: 830, text: 'Data safety', at: cue(3, 1.5) },
    { x: 1470, y: 830, text: 'Budget', at: cue(3, 2.3) },
  ];
  return (
    <>
      <Card x={600} y={450} w={540} h={230} icon={ListChecks} label="Functional" sub="What it does" labelSize={30} at={cue(1, 0.1)} />
      <Chip x={600} y={720} text="Features" at={cue(1, 1.4)} />
      <Card x={1320} y={450} w={540} h={230} tone="blue" icon={Gauge} label="Non-functional" sub="How well it runs" labelSize={30} at={cue(2, 0.1)} />
      {targets.map((t) => (
        <Chip key={t.text} x={t.x} y={t.y} text={t.text} tone="blue" size={22} at={t.at} />
      ))}
    </>
  );
};

// 4. Features shape code and tables.
const Features: FC = () => {
  const { cue } = useScene();
  const shapes = [
    { x: 480, label: 'API endpoints', icon: Plug, at: cue(2, 0.8) },
    { x: 960, label: 'Database tables', icon: Database, at: cue(2, 1.4) },
    { x: 1440, label: 'Business rules', icon: ListChecks, at: cue(2, 2.3) },
  ];
  return (
    <>
      {shapes.map((s) => (
        <Link key={s.label} from={[960, 455]} to={[s.x, 640]} at={s.at - 4} tone="slate" width={3} arrow />
      ))}
      <Card x={960} y={380} w={640} h={150} icon={Star} label="Post a 1–5 star review" sub="Functional: what a buyer can do" labelSize={26} at={cue(1, 0.1)} />
      {shapes.map((s) => (
        <Card key={s.label} x={s.x} y={720} w={380} h={150} variant="outline" tone="teal" icon={s.icon} label={s.label} at={s.at} />
      ))}
    </>
  );
};

// 5. Targets shape the architecture.
const Targets: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 400, label: 'Speed', sub: 'Pages under 200 ms for 99% of visits', tone: 'green', at: cue(1, 0.2), shapes: [['Caching', 1240], ['Indexes', 1530]], shapeAt: cue(1, 3.6) },
    { y: 590, label: 'Safety', sub: 'Paid orders never vanish', tone: 'blue', at: cue(2, 0.1), shapes: [['Backups', 1220], ['Durable writes', 1540]], shapeAt: cue(2, 1.2) },
    { y: 780, label: 'Scale', sub: '200× more reads than writes', tone: 'violet', at: cue(3, 0.2), shapes: [['Separate read & write paths', 1380]], shapeAt: cue(3, 2.7) },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Link key={r.label} from={[890, r.y]} to={[1060, r.y]} at={r.shapeAt - 6} tone="slate" width={3} arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.label} x={560} y={r.y} w={660} h={140} variant="outline" tone={r.tone} label={r.label} sub={r.sub} labelSize={24} at={r.at} />
      ))}
      {rows.flatMap((r) =>
        r.shapes.map(([text, x], i) => <Chip key={text} x={x} y={r.y} text={text} tone={r.tone} size={22} at={r.shapeAt + i * 6} />),
      )}
    </>
  );
};

// 6. "Fast and reliable" is not a number.
const NotANumber: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={300} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card x={960} y={390} w={600} h={110} variant="outline" tone="slate" label="“Fast and reliable”" labelSize={28} at={cue(0, 0.1)} strikeAt={cue(1, 0.4)} />
      <Counter x={540} y={690} from={0} to={10} at={cue(2, 0.2)} dur={16} label="Orders / minute" tone="teal" w={520} size={104} />
      <Counter x={1380} y={690} from={0} to={10000} at={cue(2, 1.6)} dur={36} label="Orders / minute" w={600} size={104} />
      <Label x={960} y={690} size={96} tone="slate" at={cue(2, 3.2)} font="display" weight={800}>
        ≠
      </Label>
      <Chip x={960} y={930} text="Turn wishes into numbers" at={cue(3, 0.3)} />
    </>
  );
};

/** A beam on a pivot that tips toward whichever side is heavier. */
const Balance: FC<{ gainAt: number; costAt: number }> = ({ gainAt, costAt }) => {
  const { frame, fps } = useScene();
  const theme = useTheme();
  const tilt = -7 * ease(frame, gainAt + 6, 14) + 7 * ease(frame, costAt + 6, 14);
  const cx = 960;
  const cy = 700;
  const half = 470;
  const rad = (tilt * Math.PI) / 180;
  const end = (side: -1 | 1): [number, number] => [cx + side * half * Math.cos(rad), cy + side * half * Math.sin(rad)];
  const drop = (at: number) => (1 - pop(frame, at, fps)) * -160;
  const [lx, ly] = end(-1);
  const [rx, ry] = end(1);
  return (
    <>
      <svg style={{ position: 'absolute', inset: 0 }} width={1920} height={1080}>
        <polygon points={`${cx},${cy + 8} ${cx - 54},${cy + 110} ${cx + 54},${cy + 110}`} fill="#334155" />
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#94a3b8" strokeWidth={10} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={12} fill={theme.tones.slate} />
      </svg>
      <div style={{ position: 'absolute', left: 0, top: drop(gainAt) }}>
        <Card x={lx} y={ly - 85} w={300} h={150} tone="green" icon={TrendingUp} label="Gain" sub="One quality improves" at={gainAt} />
      </div>
      <div style={{ position: 'absolute', left: 0, top: drop(costAt) }}>
        <Card x={rx} y={ry - 85} w={300} h={150} tone="amber" icon={Coins} label="Cost" sub="Another gets worse" at={costAt} />
      </div>
    </>
  );
};

// 7. Every choice is a trade-off.
const TradeOff: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={300} text="No perfect architecture" tone="slate" at={cue(0, 0.3)} />
      <Balance gainAt={cue(2, 0.2)} costAt={cue(2, 1.4)} />
      <Chip x={640} y={930} text="Harder" tone="amber" size={22} at={cue(2, 1.8)} />
      <Chip x={960} y={930} text="Slower" tone="amber" size={22} at={cue(3, 0.2)} />
      <Chip x={1300} y={930} text="More expensive" tone="amber" size={22} at={cue(3, 0.9)} />
    </>
  );
};

// 8. The average rating: compute on every read, or store it.
const AverageRating: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[750, 420]} to={[1110, 420]} at={cue(1, 1.6)} tone="violet" arrow packetEvery={5} packetDur={10} label="Every page view" />
      <Counter x={480} y={420} from={0} to={50000} at={cue(1, 0.6)} dur={40} label="Reviews" tone="violet" w={520} size={96} />
      <Card x={1320} y={420} w={380} h={170} tone="blue" icon={Database} label="Database" sub="Works hard" at={cue(0, 0.4)} warnAt={cue(1, 3.6)} />
      <Card
        x={960}
        y={790}
        w={760}
        h={150}
        icon={Database}
        label="books row · id 42"
        sub="average_rating · review_count"
        labelSize={26}
        at={cue(2, 1.8)}
      />
    </>
  );
};

// 9. Faster reads, more work on writes.
const Bargain: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[640, 380]} to={[1200, 380]} at={cue(0, 0.2)} dur={8} tone="green" arrow packetAt={cue(0, 0.2)} packetDur={8} label="Fast read" />
      <Card x={480} y={380} w={320} h={130} tone="cyan" icon={User} label="Reader" at={cue(0, 0)} badge={{ kind: 'check', at: cue(0, 1.0) }} />
      <Card x={1360} y={380} w={320} h={130} icon={Database} label="books row" at={cue(0, 0)} />
      <Link from={[660, 700]} to={[1180, 620]} at={cue(1, 1.2)} tone="amber" arrow />
      <Link from={[660, 700]} to={[1180, 790]} at={cue(1, 3.2)} tone="amber" arrow />
      <Label x={900} y={865} size={24} tone="amber" at={cue(1, 3.6)} w={600}>
        Update the summary too
      </Label>
      <Card x={500} y={700} w={320} h={150} tone="violet" icon={Star} label="Review" sub="New · edited · deleted" at={cue(1, 0.3)} />
      <Card x={1340} y={620} w={320} h={110} tone="blue" icon={Database} label="reviews" at={cue(1, 1.2)} />
      <Card x={1340} y={790} w={320} h={110} icon={Database} label="books row" at={cue(1, 3.2)} />
      <Chip x={960} y={950} text="Write simplicity ⇄ read speed" at={cue(2, 0.5)} />
    </>
  );
};

// 10. System design is full of bargains.
const Bargains: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 400, label: 'Extra server copies', icon: Copy, gain: 'Stays up', pay: 'Higher bills', at: cue(0, 0.1), gainAt: cue(0, 1.4), payAt: cue(0, 3.0) },
    { y: 590, label: 'Fast memory copy', icon: Zap, gain: 'Quicker pages', pay: 'Slightly old prices', at: cue(1, 0.1), gainAt: cue(1, 1.5), payAt: cue(1, 3.1) },
    { y: 780, label: 'Many services', icon: Boxes, gain: 'Teams ship alone', pay: 'Hops, harder debugging', at: cue(2, 0.1), gainAt: cue(2, 1.5), payAt: cue(3, 0.4) },
  ];
  return (
    <>
      <Label x={1060} y={300} caps size={20} tone="green" at={cue(0, 0.1)} w={400}>
        You gain
      </Label>
      <Label x={1540} y={300} caps size={20} tone="amber" at={cue(0, 0.1)} w={400}>
        You pay
      </Label>
      {rows.map((r) => (
        <Card key={r.label} x={470} y={r.y} w={540} h={120} variant="outline" tone="slate" icon={r.icon} label={r.label} labelSize={22} at={r.at} />
      ))}
      {rows.map((r) => (
        <Chip key={r.gain} x={1060} y={r.y} text={r.gain} tone="green" size={22} at={r.gainAt} />
      ))}
      {rows.map((r) => (
        <Chip key={r.pay} x={1540} y={r.y} text={r.pay} tone="amber" size={22} at={r.payAt} />
      ))}
    </>
  );
};

// 11. The slowest part sets the speed.
const Bottleneck: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={470} size={34} tone="#e2e8f0" at={cue(0, 0.4)} outAt={cue(1, 0)} font="display" weight={700}>
        Bottleneck: the slowest or most loaded part
      </Label>
      <CheckoutFlow web={800} app={600} db={120} at={[cue(1, 2.2), cue(2, 0.3), cue(2, 2.6)]} />
      <Label x={FLOW.db} y={FLOW.y + 140} caps size={20} tone="red" at={cue(2, 3.2)} w={420}>
        Caps the whole store
      </Label>
    </>
  );
};

// 12. Doubling the web servers buys zero checkouts.
const ZeroGain: FC = () => {
  const { cue } = useScene();
  const web = useCount(800, 1600, cue(1, 1.0));
  return (
    <>
      <CheckoutFlow web={web} app={600} db={120} />
      <Counter x={960} y={800} from={120} to={120} at={cue(0, 0.4)} label="Checkouts / second" tone="red" w={620} size={104} />
    </>
  );
};

// 13. Fix one bottleneck and it moves.
const Moves: FC = () => {
  const { cue } = useScene();
  const db = useCount(120, 900, cue(0, 0.9));
  return (
    <>
      <CheckoutFlow web={1600} app={600} db={db} dbGreenAt={cue(0, 1.9)} appRedAt={cue(1, 1.2)} />
      <Label x={FLOW.app} y={FLOW.y + 140} caps size={20} tone="red" at={cue(1, 1.6)} w={420}>
        The new bottleneck
      </Label>
      <Chip x={960} y={800} text="Measure first" icon={Gauge} at={cue(2, 0.3)} />
    </>
  );
};

// 14. Speed and safety can clash.
const Clash: FC = () => {
  const { cue, frame } = useScene();
  const pull = ease(frame, cue(1, 1.2), 20);
  const wobble = pull * 6 * Math.sin(frame / 4);
  const lx = 520 - 50 * pull + wobble;
  const rx = 1400 + 50 * pull + wobble;
  return (
    <>
      <Chip x={960} y={300} text="Targets aren't free" tone="amber" at={cue(0, 0.8)} />
      <Link from={[lx + 190, 520]} to={[rx - 190, 520]} at={cue(1, 0.3)} dur={12} tone="#94a3b8" width={8} />
      <Card x={lx} y={520} w={380} h={160} tone="green" icon={Zap} label="Ultra-fast" at={cue(1, 0.2)} />
      <Card x={rx} y={520} w={380} h={160} tone="blue" icon={ShieldCheck} label="Zero data loss" at={cue(1, 1.6)} />
      <Card x={960} y={790} w={560} h={110} variant="outline" tone="amber" label="Which one wins?" sub="Write it down" labelSize={26} at={cue(2, 0.3)} />
    </>
  );
};

// 15. Close: recap, then next lesson.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['Functional vs non-functional', 'Name the gain and the cost', 'Fix the active bottleneck'];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.4 + i * 0.6), 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 480,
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
      <Card x={960} y={790} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 1.3 Latency, throughput and percentiles" labelSize={26} at={cue(1, 0.3)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(1, 1.0)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: the lesson's checkout path, with the database as the bottleneck. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1500, 340]} to={[1500, 470]} at={-1} tone="slate" arrow />
    <Link from={[1500, 610]} to={[1500, 740]} at={-1} tone="slate" arrow />
    <Card x={1500} y={270} w={420} h={140} tone="green" icon={Server} label="Web servers" sub="800 req/s" labelSize={26} at={-1} />
    <Card x={1500} y={540} w={420} h={140} tone="green" icon={ShoppingCart} label="Checkout app" sub="600 req/s" labelSize={26} at={-1} />
    <Card x={1500} y={810} w={420} h={140} tone="red" icon={Database} label="Database" sub="120 req/s" labelSize={26} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 1.2', title: 'Requirements and ==trade-offs==', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook },
  { Scene: TwoGuesses },
  { Scene: TwoLists },
  { Scene: Features },
  { Scene: Targets, still: 14.2 },
  { Scene: NotANumber },
  { Scene: TradeOff, still: 9.8 },
  { Scene: AverageRating },
  { Scene: Bargain },
  { Scene: Bargains },
  { Scene: Bottleneck },
  { Scene: ZeroGain, keep: true },
  { Scene: Moves, keep: true },
  { Scene: Clash },
  { Scene: Close },
];
