// Scenes for lesson 2.1, "Data units and latency numbers". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Binary,
  BookOpen,
  Check,
  Clock,
  Code,
  Cpu,
  FileArchive,
  Gauge,
  Globe,
  HardDrive,
  Network,
  Shuffle,
  TriangleAlert,
  User,
  Wifi,
} from 'lucide-react';
import type { FC } from 'react';
import {
  Bar,
  Card,
  Chip,
  Counter,
  FONT,
  Label,
  Link,
  alpha,
  ease,
  pop,
  useScene,
  useTheme,
  type Colour,
  type SceneDef,
  type ThumbnailDef,
} from '@engine';

/* ---------------------------------------------------------------- shared */

/** One row of the "If 1 ns = 1 second" scale chart (scenes 9 and 10). */
const ScaleRow: FC<{
  y: number;
  label: string;
  sub: string;
  tone: Colour;
  barW: number;
  human: string;
  at: number;
  barAt: number;
}> = ({ y, label, sub, tone, barW, human, at, barAt }) => {
  const { frame } = useScene();
  const theme = useTheme();
  const c = tone in theme.tones ? theme.tones[tone as keyof typeof theme.tones] : tone;
  const textO = ease(frame, barAt + 12, 10);
  return (
    <>
      <Card x={370} y={y} w={440} h={130} variant="outline" tone={tone} label={label} sub={sub} labelSize={23} at={at} />
      <Bar x={640} y={y} w={barW} h={52} tone={tone} at={barAt} dur={24} />
      <div
        style={{
          position: 'absolute',
          left: 640 + barW + 32,
          top: y,
          transform: 'translateY(-50%)',
          fontFamily: FONT.sans,
          fontWeight: 700,
          fontSize: 30,
          color: c,
          whiteSpace: 'nowrap',
          opacity: textO,
        }}
      >
        {human}
      </div>
    </>
  );
};

/* --------------------------------------------------------------- scenes */

// 1. Hook: two sizing questions before buying servers for BookShelf.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[860, 410]} to={[560, 585]} at={cue(1, 0.1)} tone="blue" arrow />
      <Link from={[1060, 410]} to={[1360, 585]} at={cue(2, 0.1)} tone="cyan" arrow />
      <Card x={960} y={340} w={380} h={140} tone="teal" icon={BookOpen} label="BookShelf" sub="Sizing before buying" labelSize={26} at={cue(0, 0.2)} />
      <Card x={560} y={690} w={560} h={200} variant="outline" tone="blue" icon={HardDrive} label="5 years of orders" sub="Will they fit on one hard drive?" labelSize={26} at={cue(1, 0.4)} />
      <Card x={1360} y={690} w={560} h={200} variant="outline" tone="cyan" icon={Network} label="Holiday sale traffic" sub="Can one network link handle it?" labelSize={26} at={cue(2, 0.4)} />
      <Chip x={960} y={910} text="Quick answers before buying" tone="slate" size={22} at={cue(2, 1.4)} />
    </>
  );
};

// 2. Two simple rulers: rough mental math in 2 minutes vs 2 months of coding.
const TwoRulers: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={560} y={370} w={520} h={140} tone="green" icon={Clock} label="2 minutes" sub="Rough mental math" labelSize={28} at={cue(0, 1.8)} badge={{ kind: 'check', at: cue(0, 2.4) }} />
      <Label x={960} y={370} size={32} tone="slate" weight={700} at={cue(1, 0.1)} w={140}>
        VS
      </Label>
      <Card x={1360} y={370} w={520} h={140} variant="outline" tone="red" icon={Code} label="2 months of coding" sub="Spotting it too late" labelSize={24} at={cue(1, 0.2)} strikeAt={cue(1, 0.9)} />
      <Label x={960} y={555} caps size={22} tone="slate" at={cue(2, 0.3)}>
        Back-of-the-envelope estimation · two rulers
      </Label>
      <Card x={600} y={735} w={540} h={200} variant="outline" tone="teal" icon={Binary} label="Powers of two" sub="Fast data-size math" labelSize={28} at={cue(3, 0.1)} />
      <Card x={1320} y={735} w={540} h={200} variant="outline" tone="blue" icon={Gauge} label="Latency numbers" sub="Order-of-magnitude speeds" labelSize={28} at={cue(3, 1.0)} />
    </>
  );
};

// 3. Powers of two: 2^10 = 1,024 ≈ 10^3 (one thousand).
const PowersOfTwo: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={500} y={360} w={440} h={130} variant="outline" tone="cyan" icon={Cpu} label="Computers · Binary" sub="2ⁿ" labelSize={24} at={cue(0, 0.2)} />
      <Card x={1420} y={360} w={440} h={130} variant="outline" tone="violet" icon={User} label="Humans · Decimal" sub="10ⁿ" labelSize={24} at={cue(0, 2.0)} />
      <Card x={500} y={660} w={440} h={190} tone="teal" label="2¹⁰" sub="1,024 exact" labelSize={40} at={cue(1, 0.3)} />
      <Label x={960} y={660} size={96} font="display" weight={800} tone="teal" at={cue(1, 1.4)} w={200}>
        ≈
      </Label>
      <Card x={1420} y={660} w={440} h={190} tone="blue" label="10³" sub="1 thousand" labelSize={40} at={cue(1, 1.8)} />
      <Chip x={960} y={890} text="Close enough for fast sizing" tone="green" size={24} at={cue(1, 3.2)} />
    </>
  );
};

// 4. The sizing ladder: KB → MB → GB → TB.
const SizingLadder: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 330, pow: '2¹⁰', dec: '≈ 10³', unit: '1 KB', ex: 'Short book review', exSub: '~1 KB', tone: 'teal' as const, at: cue(0, 0.2), exAt: cue(0, 1.5) },
    { y: 500, pow: '2²⁰', dec: '≈ 10⁶', unit: '1 MB', ex: 'Handful of cover images', exSub: '~1 MB', tone: 'cyan' as const, at: cue(1, 0.2), exAt: cue(1, 1.6) },
    { y: 670, pow: '2³⁰', dec: '≈ 10⁹', unit: '1 GB', ex: 'Small server memory', exSub: '16–64 GB', tone: 'blue' as const, at: cue(2, 0.1), exAt: cue(2, 0.6) },
    { y: 840, pow: '2⁴⁰', dec: '≈ 10¹²', unit: '1 TB', ex: 'Fast SSD · years of orders', exSub: '1 TB', tone: 'violet' as const, at: cue(2, 1.8), exAt: cue(2, 2.3) },
  ];
  return (
    <>
      {rows.map((r) => (
        <Link key={`${r.unit}-a`} from={[470, r.y]} to={[590, r.y]} at={r.at + 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Link key={`${r.unit}-b`} from={[890, r.y]} to={[1010, r.y]} at={r.exAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card key={`${r.unit}-pow`} x={340} y={r.y} w={240} h={120} variant="outline" tone={r.tone} label={r.pow} sub={r.dec} labelSize={28} at={r.at} />
      ))}
      {rows.map((r) => (
        <Card key={`${r.unit}-u`} x={740} y={r.y} w={280} h={120} tone={r.tone} label={r.unit} labelSize={34} at={r.at + 6} />
      ))}
      {rows.map((r) => (
        <Card key={`${r.unit}-ex`} x={1360} y={r.y} w={680} h={120} variant="outline" tone={r.tone} label={r.ex} sub={r.exSub} labelSize={23} at={r.exAt} />
      ))}
    </>
  );
};

// 5. Sizing reviews in seconds: 10^7 × 10^3 = 10^10 = 10 GB; skip false precision.
const ReviewSizing: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={380} y={440} w={380} h={170} variant="outline" tone="cyan" label="10⁷ rows" sub="10 million reviews" labelSize={30} at={cue(0, 0.8)} />
      <Label x={635} y={440} size={64} font="display" weight={800} tone="slate" at={cue(1, 0.2)} w={100}>
        ×
      </Label>
      <Card x={890} y={440} w={380} h={170} variant="outline" tone="blue" label="10³ bytes" sub="1 KB each" labelSize={30} at={cue(0, 2.4)} />
      <Label x={1145} y={440} size={64} font="display" weight={800} tone="slate" at={cue(1, 2.4)} w={100}>
        =
      </Label>
      <Card x={1455} y={440} w={480} h={170} tone="teal" label="10 GB" sub="10¹⁰ bytes" labelSize={40} at={cue(1, 2.7)} />
      <Card x={960} y={775} w={740} h={145} variant="outline" tone="slate" label="1,048,576 vs 1,000,000" sub="Chasing exact binary digits slows you down" labelSize={25} at={cue(2, 0.2)} strikeAt={cue(2, 1.4)} />
    </>
  );
};

// 6. Bits versus bytes: storage uses bytes, networks use bits; 1 byte = 8 bits; 8× off.
const BitsVsBytes: FC = () => {
  const { cue } = useScene();
  const bits = Array.from({ length: 8 }, (_, i) => i);
  return (
    <>
      <Card x={560} y={390} w={540} h={190} tone="blue" icon={HardDrive} label="Storage · Bytes" sub="Capital B · KB · MB · GB · TB" labelSize={26} at={cue(0, 1.8)} />
      <Card x={1360} y={390} w={540} h={190} tone="cyan" icon={Wifi} label="Network · Bits" sub="Lowercase b · Mbps · Gbps" labelSize={26} at={cue(1, 0.4)} />
      {bits.map((i) => (
        <Card key={i} x={352 + i * 96} y={670} w={86} h={76} variant="outline" tone="cyan" label="bit" labelSize={19} at={cue(2, 0.2 + i * 0.08)} />
      ))}
      <Label x={1137} y={670} size={56} font="display" weight={800} tone="slate" at={cue(2, 0.8)} w={90}>
        =
      </Label>
      <Card x={1402} y={670} w={420} h={110} tone="blue" label="1 Byte = 8 bits" labelSize={26} at={cue(2, 0.9)} />
      <Chip x={960} y={875} text="Mix them up → 8× off" tone="amber" icon={TriangleAlert} size={26} at={cue(3, 1.2)} />
    </>
  );
};

// 7. The one-gigabit myth: 1 GB file takes at least 8 seconds over 1 Gbps (125 MB/s).
const GigabitMyth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={275} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card x={960} y={365} w={820} h={115} variant="outline" tone="slate" label="1 Gbps link → 1 GB file in 1 second" labelSize={26} at={cue(0, 0.3)} strikeAt={cue(1, 0.2)} />
      <Link from={[660, 670]} to={[1180, 670]} at={cue(1, 1.4)} tone="cyan" arrow packetEvery={18} packetDur={20} label="1 Gbps link" />
      <Card x={440} y={670} w={420} h={170} tone="blue" icon={FileArchive} label="1 GB file" sub="= 8 gigabits" labelSize={28} at={cue(1, 0.7)} />
      <Chip x={920} y={765} text="125 MB/s max" tone="teal" size={22} at={cue(2, 0.4)} />
      <Counter x={1440} y={670} from={0} to={8} suffix="s" at={cue(1, 2.5)} dur={36} label="At least 8 seconds" tone="amber" w={480} size={108} />
    </>
  );
};

// 8. Hardware speed jumps: RAM → SSD → Cross-ocean (~1,000× each jump).
const SpeedJumps: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={300} text="Jeff Dean's latency table · rough orders of magnitude" tone="slate" size={22} at={cue(0, 0.6)} />
      <Link from={[530, 600]} to={[765, 600]} at={cue(1, 1.2)} tone="amber" arrow label="~1,000× slower" />
      <Link from={[1150, 600]} to={[1385, 600]} at={cue(2, 1.0)} tone="red" arrow label="~1,000× slower" />
      <Card x={340} y={600} w={360} h={210} tone="green" icon={Cpu} label="RAM" sub="~100 ns" labelSize={32} at={cue(1, 0.2)} />
      <Card x={960} y={600} w={360} h={210} tone="amber" icon={HardDrive} label="SSD" sub="~10–100 µs" labelSize={32} at={cue(1, 2.2)} />
      <Card x={1580} y={600} w={360} h={210} tone="red" icon={Globe} label="Cross-ocean" sub="~150 ms" labelSize={28} at={cue(2, 2.4)} />
      <Label x={960} y={845} caps size={22} tone="slate" at={cue(2, 3.0)}>
        Each jump is roughly three orders of magnitude
      </Label>
    </>
  );
};

// 9. Stretch 1 ns = 1 second: CPU L1 cache, RAM, SSD.
const StretchNanosecond: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={285} text="If 1 nanosecond = 1 second" tone="teal" size={24} at={cue(0, 1.8)} />
      <ScaleRow y={450} label="CPU L1 cache" sub="~0.5–1 ns" tone="green" barW={90} human="Less than a heartbeat" at={cue(1, 0.8)} barAt={cue(1, 1.4)} />
      <ScaleRow y={640} label="Main memory (RAM)" sub="~100 ns" tone="teal" barW={290} human="Under 2 minutes" at={cue(2, 0.1)} barAt={cue(2, 0.6)} />
      <ScaleRow y={830} label="SSD random read" sub="~10–100 µs" tone="amber" barW={640} human="Hours to a full day" at={cue(2, 2.3)} barAt={cue(2, 2.8)} />
    </>
  );
};

// 10. Continue scale: same data center, HDD seek, cross-ocean.
const DataCenterToOcean: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={285} text="If 1 nanosecond = 1 second (continued)" tone="slate" size={24} at={cue(0, 0.1)} />
      <ScaleRow y={450} label="Same data center" sub="~0.5 ms (500 µs)" tone="cyan" barW={240} human="Almost 6 days" at={cue(1, 0.3)} barAt={cue(1, 1.2)} />
      <ScaleRow y={640} label="HDD seek" sub="~5–10 ms" tone="amber" barW={480} human="2 to 4 months" at={cue(2, 0.2)} barAt={cue(2, 0.7)} />
      <ScaleRow y={830} label="Cross-ocean (US ↔ EU)" sub="~150 ms" tone="red" barW={740} human="Nearly 5 years" at={cue(3, 0.5)} barAt={cue(3, 1.2)} />
    </>
  );
};

// 11. Physics sets the floor: light in fiber glass (~200,000 km/s) → ~75 ms for 15,000 km round trip.
const PhysicsFloor: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[485, 435]} to={[1435, 435]} at={cue(1, 0.3)} tone="teal" arrow packetEvery={36} packetDur={28} label="15,000 km round trip" />
      <Link from={[1435, 505]} to={[485, 505]} at={cue(2, 0.2)} tone="teal" arrow packetEvery={36} packetDur={28} />
      <Card x={330} y={470} w={300} h={170} tone="cyan" icon={Globe} label="US" sub="Origin" labelSize={28} at={cue(0, 0.3)} />
      <Card x={1590} y={470} w={300} h={170} tone="blue" icon={Globe} label="Europe" sub="Destination" labelSize={28} at={cue(0, 0.5)} />
      <Chip x={960} y={600} text="~200,000 km/s in fiber glass" tone="cyan" size={24} at={cue(1, 1.0)} />
      <Counter x={960} y={830} from={0} to={75} suffix=" ms" at={cue(3, 0.1)} dur={30} label="Light alone · before routers" tone="amber" w={640} size={104} />
    </>
  );
};

// 12. Ten sequential ocean calls (≥ 1.5 s) + sequential 1 MB chunk vs 100 scattered pieces.
const ChainedAndSequential: FC = () => {
  const { cue, frame, fps } = useScene();
  const theme = useTheme();
  const hops = Array.from({ length: 10 }, (_, i) => i);
  const scattered = [
    [1070, 815], [1125, 845], [1180, 805], [1235, 840], [1295, 810], [1355, 845],
    [1415, 805], [1470, 835], [1530, 810], [1585, 845], [1635, 810], [1675, 835],
  ] as const;
  return (
    <>
      <Label x={590} y={305} caps size={20} tone="slate" at={cue(0, 0.2)} w={760}>
        10 sequential cross-ocean calls
      </Label>
      <Link from={[220, 385]} to={[960, 385]} at={cue(0, 0.3)} tone="slate" width={3} />
      {hops.map((i) => (
        <Card key={i} x={220 + i * 82} y={385} w={68} h={64} variant="outline" tone="red" label={String(i + 1)} labelSize={22} at={cue(0, 0.4 + i * 0.16)} />
      ))}
      <Link from={[1005, 385]} to={[1165, 385]} at={cue(0, 2.2)} tone="red" arrow />
      <Card x={1440} y={385} w={520} h={145} tone="red" icon={Clock} label="≥ 1.5 seconds" sub="Cannot finish faster" labelSize={30} at={cue(0, 2.4)} />
      <div
        style={{
          position: 'absolute',
          left: 160,
          right: 160,
          top: 535,
          height: 2,
          background: alpha(theme.tones.slate, 22),
          opacity: ease(frame, cue(1, 0), 10),
        }}
      />
      <Card x={540} y={685} w={660} h={140} variant="outline" tone="green" icon={ArrowRight} label="Sequential · 1 MB chunk" sub="One smooth read" labelSize={24} at={cue(1, 0.4)} badge={{ kind: 'check', at: cue(1, 1.8) }} />
      <Bar x={230} y={825} w={620} h={34} tone="green" at={cue(1, 0.8)} dur={22} />
      <Card x={1380} y={685} w={660} h={140} variant="outline" tone="amber" icon={Shuffle} label="Random · 100 scattered pieces" sub="Slow jumping around" labelSize={23} at={cue(2, 0.3)} />
      {scattered.map(([sx, sy], i) => {
        const p = pop(frame, cue(2, 0.5 + i * 0.06), fps);
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: sx - 16,
              top: sy - 14,
              width: 32,
              height: 28,
              borderRadius: 6,
              background: alpha(theme.tones.amber, 85),
              boxShadow: `0 0 10px ${alpha(theme.tones.amber, 45)}`,
              opacity: Math.min(1, p),
              transform: `scale(${0.7 + 0.3 * p})`,
            }}
          />
        );
      })}
    </>
  );
};

// 13. Gaps, not exact guarantees: hardware shifts across generations; focus on 10×–1,000× gaps.
const GapsNotGuarantees: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={960} y={325} w={700} h={115} variant="outline" tone="slate" label="“Exact latency guarantees”" sub="Numbers shift across cloud generations" labelSize={24} at={cue(0, 0.5)} strikeAt={cue(1, 0.5)} />
      <Chip x={540} y={530} text="Focus on 10×–1,000× gaps" tone="teal" size={26} at={cue(2, 0.4)} />
      <Link from={[485, 810]} to={[565, 765]} at={cue(2, 1.8)} tone="slate" arrow />
      <Link from={[915, 705]} to={[1005, 660]} at={cue(2, 2.4)} tone="slate" arrow />
      <Link from={[1355, 600]} to={[1435, 555]} at={cue(2, 3.0)} tone="slate" arrow />
      <Card x={310} y={840} w={340} h={130} tone="green" label="RAM" sub="~100 ns" labelSize={28} at={cue(2, 1.4)} />
      <Card x={740} y={735} w={340} h={130} tone="amber" label="SSD" sub="~10–100 µs" labelSize={28} at={cue(2, 2.0)} />
      <Card x={1180} y={630} w={340} h={130} tone="cyan" label="Local network" sub="~0.5 ms" labelSize={24} at={cue(2, 2.6)} />
      <Card x={1610} y={525} w={340} h={130} tone="red" label="Cross-ocean" sub="~150 ms" labelSize={24} at={cue(2, 3.2)} />
    </>
  );
};

// 14. Close: recap, then next lesson 2.2.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['2¹⁰ ≈ 10³ for fast sizing', '1 byte = 8 bits', 'RAM ≪ SSD ≪ data center ≪ ocean'];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.3 + i * 0.55), 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 440,
              top: 325 + i * 92,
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
      <Card x={960} y={775} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 2.2 Traffic and bandwidth estimation" labelSize={26} at={cue(1, 0.2)} />
      <Label x={960} y={925} size={26} font="mono" tone="slate" at={cue(2, 0.3)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: the 1,000× hardware latency ladder (RAM → SSD → Cross-ocean). */
const ThumbArt: FC = () => (
  <>
    <Link from={[1500, 340]} to={[1500, 470]} at={-1} tone="slate" arrow />
    <Link from={[1500, 610]} to={[1500, 740]} at={-1} tone="slate" arrow />
    <Label x={1765} y={405} size={24} font="mono" weight={700} tone="amber" w={150} at={-1}>
      1,000×
    </Label>
    <Label x={1765} y={675} size={24} font="mono" weight={700} tone="red" w={150} at={-1}>
      1,000×
    </Label>
    <Card x={1500} y={270} w={420} h={140} tone="green" icon={Cpu} label="RAM" sub="~100 ns" labelSize={28} at={-1} />
    <Card x={1500} y={540} w={420} h={140} tone="amber" icon={HardDrive} label="SSD" sub="~10–100 µs" labelSize={28} at={-1} />
    <Card x={1500} y={810} w={420} h={140} tone="red" icon={Globe} label="Cross-ocean" sub="~150 ms" labelSize={26} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 2.1', title: 'Data units and ==latency== numbers', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 10.2 },
  { Scene: TwoRulers, still: 13.3 },
  { Scene: PowersOfTwo, still: 9.0 },
  { Scene: SizingLadder, still: 11.8 },
  { Scene: ReviewSizing, still: 12.2 },
  { Scene: BitsVsBytes, still: 12.2 },
  { Scene: GigabitMyth, still: 12.2 },
  { Scene: SpeedJumps, still: 13.2 },
  { Scene: StretchNanosecond, still: 14.0 },
  { Scene: DataCenterToOcean, still: 12.0 },
  { Scene: PhysicsFloor, still: 13.8 },
  { Scene: ChainedAndSequential, still: 11.2 },
  { Scene: GapsNotGuarantees, still: 12.6 },
  { Scene: Close, still: 9.0 },
];
