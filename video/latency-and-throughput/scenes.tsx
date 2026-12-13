// Scenes for lesson 1.3, "Latency, throughput and percentiles". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Bus,
  Car,
  Check,
  Flame,
  Gauge,
  GitFork,
  Globe,
  Layers,
  MessageSquare,
  MousePointerClick,
  Server,
  ShoppingCart,
  Star,
  Tag,
  Timer,
  TrendingUp,
  TriangleAlert,
  User,
} from 'lucide-react';
import type { FC } from 'react';
import { Easing, interpolate } from 'remotion';
import {
  Bar,
  Card,
  Chip,
  Counter,
  FONT,
  Label,
  Link,
  alpha,
  colour,
  ease,
  pop,
  useScene,
  useTheme,
  type Colour,
  type SceneDef,
  type ThumbnailDef,
} from '@engine';

/* ---------------------------------------------------------------- shared */

/** Little's Law equation row: Throughput × Latency = Concurrency (shared by scenes 5 and 6). */
const LittlesEquation: FC<{
  latencySec: number;
  concurrentFrom: number;
  concurrentTo: number;
  concurrentAt: number;
  concurrentDur?: number;
  at?: [number, number, number];
  latencyAlertAt?: number;
  concurrentTone?: Colour;
}> = ({
  latencySec,
  concurrentFrom,
  concurrentTo,
  concurrentAt,
  concurrentDur = 24,
  at = [0, 0, 0],
  latencyAlertAt,
  concurrentTone = 'green',
}) => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={960}
        y={330}
        w={980}
        h={105}
        variant="outline"
        tone="teal"
        icon={Gauge}
        label="Concurrency = Throughput × Latency"
        labelSize={26}
        at={at[0] < 0 ? -1 : cue(0, 0.2)}
      />
      <Card
        x={390}
        y={580}
        w={360}
        h={180}
        tone="blue"
        icon={Server}
        label="1,000 req/s"
        sub="Throughput"
        labelSize={28}
        at={at[0]}
      />
      <Label x={645} y={580} size={64} tone="slate" at={at[1]} font="display" weight={800}>
        ×
      </Label>
      <Card
        x={900}
        y={580}
        w={360}
        h={180}
        tone="green"
        icon={Timer}
        label={`${latencySec.toFixed(1)} s`}
        sub="Latency"
        labelSize={32}
        at={at[1]}
        alertAt={latencyAlertAt}
      />
      <Label x={1155} y={580} size={64} tone="slate" at={at[2]} font="display" weight={800}>
        =
      </Label>
      <Counter
        x={1485}
        y={580}
        from={concurrentFrom}
        to={concurrentTo}
        at={concurrentAt}
        appearAt={at[2]}
        dur={concurrentDur}
        label="Concurrent requests"
        tone={concurrentTone}
        w={440}
        size={96}
      />
    </>
  );
};

/** Counter card formatted to one decimal place with a trailing `%` (scene 11). */
const DecimalCounter: FC<{
  x: number;
  y: number;
  from: number;
  to: number;
  at: number;
  dur?: number;
  appearAt?: number;
  label: string;
  tone?: Colour;
  w?: number;
  size?: number;
}> = ({ x, y, from, to, at, dur = 32, appearAt, label, tone = 'amber', w = 480, size = 104 }) => {
  const { frame, fps } = useScene();
  const theme = useTheme();
  const c = colour(theme, tone);
  const p = pop(frame, appearAt ?? at, fps);
  const v = interpolate(frame, [at, at + dur], [from, to], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.quad),
  });
  return (
    <div
      style={{
        position: 'absolute',
        left: x - w / 2,
        top: y - (size + 90) / 2,
        width: w,
        height: size + 90,
        borderRadius: 18,
        border: `2px solid ${alpha(c, 55)}`,
        background: alpha(c, 6),
        boxShadow: `0 0 30px ${alpha(c, 18)}`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: Math.min(1, p),
        transform: `scale(${0.9 + 0.1 * p})`,
      }}
    >
      <div
        style={{
          fontFamily: FONT.mono,
          fontWeight: 700,
          fontSize: size,
          color: c,
          lineHeight: 1,
          textShadow: `0 0 24px ${alpha(c, 55)}`,
        }}
      >
        {v.toFixed(1)}%
      </div>
      <div
        style={{
          marginTop: 14,
          fontWeight: 600,
          fontSize: 22,
          letterSpacing: '0.16em',
          color: '#94a3b8',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </div>
    </div>
  );
};

/* --------------------------------------------------------------- scenes */

// 1. Hook: 40 ms average looks green while support tickets report checkout freezes.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Counter
        x={960}
        y={390}
        from={0}
        to={40}
        at={cue(0, 1.4)}
        appearAt={cue(0, 0.3)}
        dur={24}
        suffix=" ms"
        label="Average book-page load"
        tone="green"
        w={560}
        size={112}
      />
      <Chip x={960} y={560} text="Team thinks: blazing fast" tone="green" icon={Check} at={cue(1, 0.3)} />
      <Card
        x={430}
        y={775}
        w={460}
        h={150}
        variant="outline"
        tone="red"
        icon={MessageSquare}
        label="Support ticket #1"
        sub="“Page stalled at checkout”"
        labelSize={22}
        at={cue(2, 0.2)}
      />
      <Card
        x={960}
        y={775}
        w={460}
        h={150}
        variant="solid"
        tone="red"
        icon={TriangleAlert}
        label="Almost a full second"
        sub="“Checkout froze!”"
        labelSize={22}
        at={cue(2, 1.2)}
      />
      <Card
        x={1490}
        y={775}
        w={460}
        h={150}
        variant="outline"
        tone="red"
        icon={MessageSquare}
        label="Support ticket #3"
        sub="“Cart button hung again”"
        labelSize={22}
        at={cue(2, 2.2)}
      />
    </>
  );
};

// 2. Latency and throughput: duration per request vs completed work per second.
const LatencyThroughput: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={580}
        y={470}
        w={580}
        h={230}
        tone="teal"
        icon={Timer}
        label="Latency"
        sub="How long one request takes"
        labelSize={32}
        at={cue(1, 0.1)}
      />
      <Chip x={465} y={710} text="ms" tone="teal" size={24} at={cue(1, 1.4)} />
      <Chip x={695} y={710} text="seconds" tone="teal" size={24} at={cue(1, 1.8)} />

      <Card
        x={1340}
        y={470}
        w={580}
        h={230}
        tone="blue"
        icon={TrendingUp}
        label="Throughput"
        sub="Work finished per second"
        labelSize={32}
        at={cue(2, 0.1)}
      />
      <Chip x={1155} y={710} text="RPS" tone="blue" size={24} at={cue(2, 1.4)} />
      <Chip x={1335} y={710} text="QPS" tone="blue" size={24} at={cue(2, 1.8)} />
      <Chip x={1530} y={710} text="MB/s" tone="blue" size={24} at={cue(2, 2.2)} />
    </>
  );
};

// 3. The highway: sports car (low latency, low throughput) vs city bus (higher latency, higher throughput).
const Highway: FC = () => {
  const { cue, frame } = useScene();
  const carProgress = ease(frame, cue(0, 1.0), 66);
  const carX = interpolate(carProgress, [0, 1], [460, 1380]);
  const busProgress = ease(frame, cue(2, 0.3), 105);
  const busX = interpolate(busProgress, [0, 1], [460, 1380]);
  return (
    <>
      <Link from={[260, 400]} to={[1660, 400]} at={cue(0, 0.2)} dashed tone="slate" width={4} arrow />
      <Card
        x={carX}
        y={400}
        w={360}
        h={130}
        tone="teal"
        icon={Car}
        label="Sports car"
        sub="2 people · 10 min"
        labelSize={26}
        at={cue(0, 0.4)}
      />
      <Chip x={640} y={535} text="Low latency" tone="green" size={22} at={cue(1, 0.1)} />
      <Chip x={1120} y={535} text="Low throughput" tone="amber" size={22} at={cue(1, 1.0)} />

      <Link from={[260, 730]} to={[1660, 730]} at={cue(2, 0.0)} dashed tone="slate" width={4} arrow />
      <Card
        x={busX}
        y={730}
        w={380}
        h={130}
        tone="blue"
        icon={Bus}
        label="City bus"
        sub="50 people · 25 min"
        labelSize={26}
        at={cue(2, 0.1)}
      />
      <Chip x={640} y={865} text="Higher latency" tone="amber" size={22} at={cue(2, 1.6)} />
      <Chip x={1130} y={865} text="Higher throughput" tone="green" size={22} at={cue(2, 2.5)} />
    </>
  );
};

// 4. Batching trade-off: 1 event at a time vs batch of 5,000.
const Batching: FC = () => {
  const { cue } = useScene();
  const rows = [
    {
      y: 465,
      approach: '1 event at a time',
      sub: 'Interactive user clicks',
      icon: MousePointerClick,
      lat: '~2 ms',
      latTone: 'green' as Colour,
      thru: '~500 / sec',
      thruTone: 'amber' as Colour,
      at: cue(1, 0.1),
      latAt: cue(1, 1.1),
      thruAt: cue(1, 2.2),
    },
    {
      y: 675,
      approach: 'Batch of 5,000',
      sub: 'Nightly exports & backups',
      icon: Layers,
      lat: '~500 ms',
      latTone: 'amber' as Colour,
      thru: '~10,000 / sec',
      thruTone: 'green' as Colour,
      at: cue(2, 0.1),
      latAt: cue(3, 0.3),
      thruAt: cue(2, 1.8),
    },
  ];
  return (
    <>
      <Label x={500} y={310} caps size={20} tone="slate" at={cue(0, 0.2)} w={420}>
        Approach
      </Label>
      <Label x={1080} y={310} caps size={20} tone="slate" at={cue(0, 0.2)} w={340}>
        Wait per item (latency)
      </Label>
      <Label x={1520} y={310} caps size={20} tone="slate" at={cue(0, 0.2)} w={360}>
        Items / sec (throughput)
      </Label>

      {rows.map((r) => (
        <Card
          key={r.approach}
          x={500}
          y={r.y}
          w={560}
          h={140}
          variant="outline"
          tone="slate"
          icon={r.icon}
          label={r.approach}
          sub={r.sub}
          labelSize={24}
          at={r.at}
        />
      ))}
      {rows.map((r) => (
        <Chip key={`${r.approach}-lat`} x={1080} y={r.y} text={r.lat} tone={r.latTone} size={28} at={r.latAt} />
      ))}
      {rows.map((r) => (
        <Chip key={`${r.approach}-thru`} x={1520} y={r.y} text={r.thru} tone={r.thruTone} size={28} at={r.thruAt} />
      ))}

      <Chip x={960} y={880} text="Share overhead · wait for the batch" tone="teal" size={24} at={cue(3, 1.1)} />
    </>
  );
};

// 5. Little's Law: Concurrency = Throughput × Latency on a normal day.
const LittlesLaw: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <LittlesEquation
        latencySec={0.1}
        concurrentFrom={0}
        concurrentTo={100}
        concurrentAt={cue(3, 1.4)}
        concurrentDur={22}
        at={[cue(2, 0.1), cue(3, 0.1), cue(3, 1.4)]}
        concurrentTone="green"
      />
      <Chip x={960} y={810} text="Normal day · 100 ms response" tone="green" icon={Check} at={cue(3, 2.2)} />
    </>
  );
};

// 6. The pile-up: latency 10× slower → 1,000 open requests, memory fills, pools dry, queues explode.
const PileUp: FC = () => {
  const { cue, frame } = useScene();
  const lat = interpolate(frame, [cue(0, 0.8), cue(0, 2.4)], [0.1, 1.0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  return (
    <>
      <LittlesEquation
        latencySec={lat}
        concurrentFrom={100}
        concurrentTo={1000}
        concurrentAt={cue(1, 0.4)}
        concurrentDur={30}
        at={[-1, -1, -1]}
        latencyAlertAt={cue(0, 1.4)}
        concurrentTone="red"
      />
      <Chip x={470} y={800} text="Memory fills" tone="red" icon={Flame} size={24} at={cue(2, 0.1)} />
      <Chip x={960} y={800} text="Pools run dry" tone="red" icon={TriangleAlert} size={24} at={cue(2, 1.4)} />
      <Chip x={1460} y={800} text="Wait times explode" tone="red" icon={Flame} size={24} at={cue(2, 2.8)} />
      <Chip x={960} y={920} text="Scale before saturation · 65%–75% load" tone="amber" size={22} at={cue(2, 3.8)} />
    </>
  );
};

// 7. Averages lie: 9 requests under 30 ms, 1 outlier at 836 ms, average 100 ms matches nobody.
const AveragesLie: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const times = [10, 12, 12, 15, 18, 20, 22, 25, 30, 836];
  const heights = [18, 22, 22, 27, 32, 36, 40, 45, 54, 490];
  const baseline = 825;
  const barW = 92;
  const startX = 310;
  const stepX = 144;
  const avgP = ease(frame, cue(3, 0.3), 18);

  return (
    <>
      <svg style={{ position: 'absolute', inset: 0 }} width={1920} height={1080}>
        <line x1={230} y1={baseline} x2={1690} y2={baseline} stroke="#334155" strokeWidth={3} />
        {avgP > 0 && (
          <line
            x1={230}
            y1={695}
            x2={230 + 1460 * avgP}
            y2={695}
            stroke={theme.tones.amber}
            strokeWidth={4}
            strokeDasharray="14 12"
            style={{ filter: `drop-shadow(0 0 8px ${alpha(theme.tones.amber, 65)})` }}
          />
        )}
      </svg>

      {times.map((ms, i) => {
        const isOutlier = i === 9;
        const at = isOutlier ? cue(2, 0.5) : cue(1, 0.8 + i * 0.18);
        const h = heights[i] * ease(frame, at, 14);
        const cx = startX + i * stepX;
        const c = isOutlier ? theme.tones.red : theme.tones.green;
        return (
          <div key={`${ms}-${i}`}>
            <div
              style={{
                position: 'absolute',
                left: cx - barW / 2,
                top: baseline - h,
                width: barW,
                height: h,
                borderRadius: '12px 12px 4px 4px',
                background: `linear-gradient(180deg, ${c}, ${alpha(c, 55)})`,
                boxShadow: `0 0 ${isOutlier ? 28 : 16}px ${alpha(c, isOutlier ? 60 : 35)}`,
              }}
            />
            <Label x={cx} y={baseline + 36} size={22} font="mono" tone={isOutlier ? 'red' : 'slate'} at={at} w={110}>
              {ms}
            </Label>
          </div>
        );
      })}

      <Label x={startX + 9 * stepX} y={baseline - 525} size={30} font="mono" weight={700} tone="red" at={cue(2, 1.0)} w={220}>
        836 ms
      </Label>
      <Label x={820} y={655} size={28} font="mono" weight={700} tone="amber" at={cue(3, 0.4)} w={420}>
        100 ms average
      </Label>
      <Chip x={820} y={555} text="Matches nobody" tone="amber" size={24} at={cue(3, 1.8)} />
      <Label x={960} y={925} size={22} tone="slate" at={cue(1, 0.2)} w={900}>
        Response times in milliseconds (10 BookShelf requests)
      </Label>
    </>
  );
};

// 8. Percentiles: p50 (19 ms), p95, p99 (e.g. 320 ms: 99% <= 320 ms, 1% slower).
const Percentiles: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={410}
        y={445}
        w={460}
        h={215}
        tone="green"
        icon={BarChart3}
        label="p50 · Median"
        sub="19 ms · half faster, half slower"
        labelSize={28}
        at={cue(1, 0.2)}
      />
      <Card
        x={960}
        y={445}
        w={460}
        h={215}
        tone="amber"
        icon={TrendingUp}
        label="p95 · Tail"
        sub="1 in 20 slower · early warning"
        labelSize={28}
        at={cue(2, 0.2)}
      />
      <Card
        x={1510}
        y={445}
        w={460}
        h={215}
        tone="red"
        icon={TriangleAlert}
        label="p99 · Tail"
        sub="1 in 100 slower · e.g. 320 ms"
        labelSize={28}
        at={cue(2, 1.2)}
      />

      <Label x={960} y={660} size={24} font="mono" tone="slate" at={cue(3, 0.1)} w={600}>
        Example: p99 = 320 ms
      </Label>
      <Bar x={260} y={745} w={1280} h={48} tone="green" at={cue(3, 0.4)} dur={24} />
      <Bar x={1555} y={745} w={105} h={48} tone="red" at={cue(4, 0.2)} dur={14} />

      <Label x={900} y={825} size={24} tone="green" at={cue(3, 0.8)} w={900}>
        99% finish in 320 ms or less
      </Label>
      <Label x={1608} y={825} size={24} tone="red" at={cue(4, 0.5)} w={220}>
        1% slower
      </Label>
    </>
  );
};

// 9. Who feels p99: myth "Only 1% of users feel p99" vs best customers with 20 items & dozens of clicks.
const WhoFeelsP99: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={285} caps size={20} tone="slate" at={cue(0, 0.1)} w={400}>
        You might think
      </Label>
      <Card
        x={960}
        y={380}
        w={780}
        h={110}
        variant="outline"
        tone="slate"
        label="“Only 1% of users feel p99”"
        labelSize={28}
        at={cue(0, 0.2)}
        strikeAt={cue(1, 0.3)}
      />

      <Link
        from={[670, 625]}
        to={[1250, 625]}
        at={cue(3, 0.1)}
        tone="amber"
        arrow
        label="Heavier queries"
        labelSide="above"
        packetEvery={24}
        packetDur={18}
      />
      <Link
        from={[670, 715]}
        to={[1250, 715]}
        at={cue(3, 1.1)}
        tone="red"
        arrow
        label="Dozens of clicks"
        labelSide="below"
        packetEvery={24}
        packetDur={18}
      />

      <Card
        x={440}
        y={670}
        w={440}
        h={175}
        tone="cyan"
        icon={ShoppingCart}
        label="Best customer"
        sub="20 items in cart"
        labelSize={26}
        at={cue(2, 0.2)}
      />
      <Card
        x={1480}
        y={670}
        w={440}
        h={175}
        tone="red"
        icon={TriangleAlert}
        label="p99 slow tail"
        sub="Almost certain hit"
        labelSize={26}
        at={cue(4, 0.1)}
      />

      <Chip x={960} y={905} text="More clicks → higher chance of hitting the tail" tone="red" size={22} at={cue(4, 0.6)} />
    </>
  );
};

// 10. Parallel calls: Homepage fans out to Account (15), Catalog (20), Pricing (25), Reviews (850 ms).
const ParallelCalls: FC = () => {
  const { cue } = useScene();
  const services = [
    { y: 325, label: 'Account check', sub: '15 ms', tone: 'green' as Colour, icon: User, at: cue(2, 0.1), badgeAt: cue(3, 0.4) },
    { y: 475, label: 'Book catalog', sub: '20 ms', tone: 'green' as Colour, icon: BookOpen, at: cue(2, 0.6), badgeAt: cue(3, 0.7) },
    { y: 625, label: 'Pricing', sub: '25 ms', tone: 'green' as Colour, icon: Tag, at: cue(2, 1.1), badgeAt: cue(3, 1.0) },
    { y: 775, label: 'Reviews', sub: '850 ms · p99 spike', tone: 'red' as Colour, icon: Star, at: cue(2, 1.7), badgeAt: undefined },
  ];
  return (
    <>
      {services.map((s) => (
        <Link
          key={s.label}
          from={[560, 550]}
          to={[830, s.y]}
          at={s.at - 4}
          tone={s.tone === 'red' ? 'red' : 'slate'}
          arrow
          packetAt={s.at}
          packetDur={18}
        />
      ))}
      <Link from={[1250, 775]} to={[1440, 650]} at={cue(4, 0.2)} tone="red" arrow packetAt={cue(4, 0.3)} packetDur={14} />

      <Card
        x={360}
        y={550}
        w={390}
        h={180}
        tone="teal"
        icon={Globe}
        label="Homepage"
        sub="Waits for all four"
        labelSize={26}
        at={cue(1, 0.2)}
      />
      {services.map((s) => (
        <Card
          key={s.label}
          x={1040}
          y={s.y}
          w={410}
          h={116}
          tone={s.tone}
          icon={s.icon}
          label={s.label}
          sub={s.sub}
          labelSize={22}
          at={s.at}
          badge={s.badgeAt != null ? { kind: 'check', at: s.badgeAt } : undefined}
        />
      ))}
      <Counter
        x={1590}
        y={550}
        from={0}
        to={850}
        at={cue(4, 0.8)}
        appearAt={cue(4, 0.3)}
        dur={24}
        suffix=" ms"
        label="Total page wait"
        tone="red"
        w={430}
        size={88}
      />
    </>
  );
};

// 11. The brutal math: 1% tail per call -> 39.5% at 50 calls, 63.4% at 100 calls.
const BrutalMath: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={295} text="1% slow chance per backend call" tone="slate" size={24} at={cue(1, 0.2)} />
      <Link from={[800, 465]} to={[1120, 465]} at={cue(3, 0.0)} tone="slate" arrow />

      <Card
        x={540}
        y={465}
        w={500}
        h={135}
        variant="outline"
        tone="amber"
        icon={GitFork}
        label="50 parallel calls"
        labelSize={26}
        at={cue(2, 0.1)}
      />
      <DecimalCounter
        x={540}
        y={675}
        from={0}
        to={39.5}
        at={cue(2, 1.3)}
        appearAt={cue(2, 0.5)}
        dur={28}
        label="Requests hit slow tail"
        tone="amber"
        w={500}
        size={96}
      />

      <Card
        x={1380}
        y={465}
        w={500}
        h={135}
        variant="outline"
        tone="red"
        icon={GitFork}
        label="100 parallel calls"
        labelSize={26}
        at={cue(3, 0.1)}
      />
      <DecimalCounter
        x={1380}
        y={675}
        from={0}
        to={63.4}
        at={cue(3, 1.2)}
        appearAt={cue(3, 0.5)}
        dur={28}
        label="Requests hit slow tail"
        tone="red"
        w={500}
        size={96}
      />

      <Chip x={960} y={895} text="Tail latency amplification" tone="red" icon={TriangleAlert} size={26} at={cue(3, 2.2)} />
    </>
  );
};

// 12. Common mistakes: average goals & averaging server p99s.
const CommonMistakes: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={530} y={300} caps size={22} tone="red" at={cue(1, 0.0)} w={400}>
        Avoid
      </Label>
      <Label x={1390} y={300} caps size={22} tone="green" at={cue(2, 0.0)} w={400}>
        Do instead
      </Label>

      <Link from={[845, 470]} to={[1075, 470]} at={cue(2, 0.1)} tone="green" arrow />
      <Card
        x={530}
        y={470}
        w={610}
        h={160}
        variant="outline"
        tone="red"
        label="Avg < 100 ms"
        sub="Hides slow customer tails"
        labelSize={28}
        at={cue(1, 0.1)}
        strikeAt={cue(1, 1.2)}
      />
      <Card
        x={1390}
        y={470}
        w={610}
        h={160}
        tone="green"
        icon={Check}
        label="p99 < 200 ms"
        sub="Percentile speed goal"
        labelSize={28}
        at={cue(2, 0.3)}
      />

      <Link from={[845, 735]} to={[1075, 735]} at={cue(3, 2.2)} tone="green" arrow />
      <Card
        x={530}
        y={735}
        w={610}
        h={160}
        variant="outline"
        tone="red"
        label="Average server p99s"
        sub="Not the cluster p99"
        labelSize={26}
        at={cue(3, 0.1)}
        strikeAt={cue(3, 1.4)}
      />
      <Card
        x={1390}
        y={735}
        w={610}
        h={160}
        tone="green"
        icon={BarChart3}
        label="Raw latency histograms"
        sub="Combine samples across servers"
        labelSize={24}
        at={cue(3, 2.4)}
      />
    </>
  );
};

// 13. Close: recap, then next lesson 1.4.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Latency vs throughput',
    'Concurrency = throughput × latency',
    'Measure p50, p95, p99',
    'Watch parallel fan-out',
  ];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.3 + i * 0.5), 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 470,
              top: 290 + i * 86,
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
            <span
              style={{
                width: 48,
                height: 48,
                borderRadius: 48,
                background: theme.tones.green,
                color: '#04131a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Check size={30} strokeWidth={3.2} />
            </span>
            {r}
          </div>
        );
      })}
      <Card
        x={960}
        y={780}
        w={1100}
        h={135}
        variant="outline"
        icon={ArrowRight}
        label="Next · 1.4 Availability, SLIs and SLOs"
        labelSize={26}
        at={cue(1, 0.2)}
      />
      <Label x={960} y={925} size={26} font="mono" tone="slate" at={cue(2, 0.2)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: four fast green bars, one tall red p99 spike, and a dashed average line between them. */
const ThumbArt: FC = () => {
  const theme = useTheme();
  const bars = [
    { x: 1290, h: 95, tone: theme.tones.green },
    { x: 1405, h: 115, tone: theme.tones.green },
    { x: 1520, h: 130, tone: theme.tones.green },
    { x: 1635, h: 155, tone: theme.tones.green },
    { x: 1750, h: 520, tone: theme.tones.red },
  ];
  const baseline = 835;
  return (
    <>
      <svg style={{ position: 'absolute', inset: 0 }} width={1920} height={1080}>
        <line x1={1225} y1={baseline} x2={1825} y2={baseline} stroke="#334155" strokeWidth={4} />
        <line
          x1={1225}
          y1={620}
          x2={1825}
          y2={620}
          stroke={theme.tones.amber}
          strokeWidth={5}
          strokeDasharray="16 12"
          style={{ filter: `drop-shadow(0 0 8px ${alpha(theme.tones.amber, 70)})` }}
        />
      </svg>
      {bars.map((b, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: b.x - 40,
            top: baseline - b.h,
            width: 80,
            height: b.h,
            borderRadius: '14px 14px 4px 4px',
            background: `linear-gradient(180deg, ${b.tone}, ${alpha(b.tone, 55)})`,
            boxShadow: `0 0 ${i === 4 ? 32 : 18}px ${alpha(b.tone, i === 4 ? 65 : 35)}`,
          }}
        />
      ))}
      <Chip x={1440} y={565} text="100 ms avg" tone="amber" size={24} at={-1} />
      <Chip x={1750} y={260} text="p99" tone="red" size={26} at={-1} />
    </>
  );
};

export const thumbnail: ThumbnailDef = {
  kicker: 'Lesson 1.3',
  title: 'Latency, throughput and ==percentiles==',
  Art: ThumbArt,
};

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 12.6 },
  { Scene: LatencyThroughput, still: 12.2 },
  { Scene: Highway, still: 11.4 },
  { Scene: Batching, still: 14.3 },
  { Scene: LittlesLaw, still: 12.5 },
  { Scene: PileUp, keep: true, still: 13.0 },
  { Scene: AveragesLie, still: 14.8 },
  { Scene: Percentiles, still: 17.5 },
  { Scene: WhoFeelsP99, still: 13.8 },
  { Scene: ParallelCalls, still: 15.0 },
  { Scene: BrutalMath, still: 14.3 },
  { Scene: CommonMistakes, still: 16.0 },
  { Scene: Close, still: 9.8 },
];
