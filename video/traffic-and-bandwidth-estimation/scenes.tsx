// Scenes for lesson 2.2, "Traffic and bandwidth estimation". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  ArrowRight,
  BookOpen,
  Check,
  Database,
  FileText,
  Flame,
  Gauge,
  Globe,
  Image,
  Layers,
  Network,
  Server,
  ShoppingCart,
  TriangleAlert,
  TrendingUp,
  Users,
  Wifi,
  Zap,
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
  useScene,
  useTheme,
  type Colour,
  type SceneDef,
  type ThumbnailDef,
} from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: 10M DAU BookShelf -> requests per second & network bandwidth; size for peak.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[860, 410]} to={[560, 580]} at={cue(1, 0.1)} tone="blue" arrow />
      <Link from={[1060, 410]} to={[1360, 580]} at={cue(2, 0.1)} tone="cyan" arrow />
      <Card x={960} y={340} w={420} h={145} tone="teal" icon={BookOpen} label="BookShelf" sub="10 million DAU" labelSize={28} at={cue(0, 0.2)} />
      <Card x={560} y={685} w={560} h={200} variant="outline" tone="blue" icon={Activity} label="Requests per second" sub="How many hit the site?" labelSize={25} at={cue(1, 0.3)} />
      <Card x={1360} y={685} w={560} h={200} variant="outline" tone="cyan" icon={Wifi} label="Network bandwidth" sub="How much do they consume?" labelSize={25} at={cue(2, 0.3)} />
      <Chip x={960} y={910} text="Always size for peak traffic" tone="amber" size={23} at={cue(2, 2.0)} />
    </>
  );
};

// 2. Four-step traffic formula: users -> daily ops -> avg & peak QPS -> bandwidth.
const FourSteps: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={285} text="DAU = distinct users on a given day" tone="slate" size={22} at={cue(0, 0.2)} />
      <Link from={[460, 600]} to={[545, 600]} at={cue(1, 1.8)} tone="blue" arrow packetEvery={24} packetDur={18} />
      <Link from={[915, 600]} to={[1005, 600]} at={cue(1, 3.6)} tone="teal" arrow packetEvery={24} packetDur={18} />
      <Link from={[1375, 600]} to={[1460, 600]} at={cue(2, 1.6)} tone="green" arrow packetEvery={24} packetDur={18} />
      <Card x={275} y={600} w={360} h={220} variant="outline" tone="slate" icon={Users} label="1. Daily users" sub="Stated assumption" labelSize={21} at={cue(1, 0.4)} />
      <Card x={730} y={600} w={360} h={220} variant="outline" tone="blue" icon={Activity} label="2. Daily ops" sub="DAU × actions / user" labelSize={21} at={cue(1, 2.2)} />
      <Card x={1190} y={600} w={360} h={220} tone="teal" icon={Gauge} label="3. Avg & peak QPS" sub="÷ 86,400 · × 2×–5×" labelSize={21} at={cue(2, 0.2)} />
      <Card x={1645} y={600} w={360} h={220} variant="outline" tone="green" icon={Wifi} label="4. Bandwidth" sub="Peak QPS × payload × 8" labelSize={21} at={cue(2, 2.0)} />
    </>
  );
};

// 3. Daily actions to average QPS: split reads & writes; divide by 86,400 or 100,000.
const DailyToAvg: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[880, 325]} to={[600, 410]} at={cue(0, 0.4)} tone="teal" arrow />
      <Link from={[1040, 325]} to={[1320, 410]} at={cue(0, 1.6)} tone="violet" arrow />
      <Chip x={960} y={280} text="Daily actions" tone="slate" size={24} at={cue(0, 0.1)} />
      <Card x={580} y={480} w={500} h={135} variant="outline" tone="teal" icon={BookOpen} label="Reads" sub="Browsing · searching" labelSize={26} at={cue(0, 0.6)} />
      <Card x={1340} y={480} w={500} h={135} variant="outline" tone="violet" icon={ShoppingCart} label="Writes" sub="Placing orders · posting reviews" labelSize={26} at={cue(0, 1.8)} />
      <Card x={600} y={760} w={520} h={175} tone="blue" label="÷ 86,400" sub="Exact · 24 × 3,600 seconds/day" labelSize={34} at={cue(1, 0.4)} />
      <Label x={960} y={760} size={72} font="display" weight={800} tone="slate" at={cue(2, 0.1)} w={140}>
        ≈
      </Label>
      <Card x={1325} y={760} w={530} h={175} variant="outline" tone="teal" label="÷ 100,000 (10⁵)" sub="Quick mental math · within ~15%" labelSize={28} at={cue(2, 0.4)} />
    </>
  );
};

// 4. Peak QPS and the average myth: crash at rush hour; 2x-3x daily, 5x-10x flash sales.
const PeakMyth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={260} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card x={960} y={350} w={880} h={115} variant="outline" tone="slate" label="Buy servers for average QPS" sub="Crashes every afternoon rush hour" labelSize={26} at={cue(0, 0.3)} strikeAt={cue(1, 0.2)} />
      <Link from={[580, 680]} to={[875, 595]} at={cue(2, 0.4)} tone="amber" arrow />
      <Link from={[580, 740]} to={[875, 815]} at={cue(2, 2.4)} tone="red" arrow />
      <Card x={390} y={710} w={370} h={175} tone="blue" icon={Gauge} label="Average QPS" sub="24-hour baseline" labelSize={26} at={cue(1, 1.0)} />
      <Card x={1235} y={590} w={700} h={145} variant="outline" tone="amber" icon={TrendingUp} label="2×–3× · Daily peaks" sub="Normal afternoon & evening traffic" labelSize={25} at={cue(2, 0.6)} />
      <Card x={1235} y={815} w={700} h={145} tone="red" icon={Flame} label="5×–10× · Flash sales" sub="Viral events & holiday surges" labelSize={25} at={cue(2, 2.6)} />
    </>
  );
};

// 5. Read-to-write ratio shapes architecture.
const ReadWriteRatio: FC = () => {
  const { cue } = useScene();
  const rows = [
    {
      y: 365,
      profile: 'Read-heavy',
      ratio: '50:1 to 2,000:1',
      ex: 'Book catalog · news · URL shortener',
      arch: 'Fast memory copies · read DBs · edge',
      tone: 'teal' as const,
      at: cue(1, 0.2),
    },
    {
      y: 590,
      profile: 'Balanced',
      ratio: '5:1 to 10:1',
      ex: 'Collaborative docs · chat apps',
      arch: 'Fast DB writes + quick reads',
      tone: 'blue' as const,
      at: cue(2, 0.1),
    },
    {
      y: 815,
      profile: 'Write-heavy',
      ratio: '1:1 or more writes',
      ex: 'Click tracking · sensor logs',
      arch: 'Append-only logs & batched writes',
      tone: 'violet' as const,
      at: cue(3, 0.1),
    },
  ];
  return (
    <>
      <Chip x={960} y={245} text="Read-to-write ratio hints at your architecture" tone="slate" size={20} at={cue(0, 0.2)} />
      {rows.map((r) => (
        <Link key={`${r.profile}-1`} from={[535, r.y]} to={[625, r.y]} at={r.at + 6} tone={r.tone} arrow />
      ))}
      {rows.map((r) => (
        <Link key={`${r.profile}-2`} from={[1120, r.y]} to={[1205, r.y]} at={r.at + 12} tone={r.tone} arrow />
      ))}
      {rows.map((r) => (
        <Card key={`${r.profile}-p`} x={340} y={r.y} w={380} h={150} tone={r.tone} label={r.profile} sub={r.ratio} labelSize={25} at={r.at} />
      ))}
      {rows.map((r) => (
        <Card key={`${r.profile}-e`} x={870} y={r.y} w={480} h={150} variant="outline" tone="slate" label={r.ex} labelSize={21} at={r.at + 6} />
      ))}
      {rows.map((r) => (
        <Card key={`${r.profile}-a`} x={1495} y={r.y} w={570} h={150} variant="outline" tone={r.tone} label={r.arch} labelSize={21} at={r.at + 12} />
      ))}
    </>
  );
};

// 6. BookShelf assumptions: clean 2x3 grid lighting up as spoken.
const Assumptions: FC = () => {
  const { cue } = useScene();
  const items: { x: number; y: number; tone: Colour; icon: typeof Users; label: string; sub: string; at: number }[] = [
    { x: 420, y: 445, tone: 'teal', icon: Users, label: '10,000,000 DAU', sub: 'Daily Active Users', at: cue(0, 0.9) },
    { x: 960, y: 445, tone: 'cyan', icon: BookOpen, label: '20 reads / user', sub: 'Book-page views per day', at: cue(1, 0.2) },
    { x: 1500, y: 445, tone: 'violet', icon: ShoppingCart, label: '1% place 1 order', sub: '100,000 orders / day', at: cue(1, 1.9) },
    { x: 420, y: 745, tone: 'blue', icon: FileText, label: '50 KB page', sub: 'HTML/JSON, no images', at: cue(2, 0.2) },
    { x: 960, y: 745, tone: 'amber', icon: Image, label: '200 KB cover', sub: 'Average book cover image', at: cue(2, 1.8) },
    { x: 1500, y: 745, tone: 'red', icon: Zap, label: '3× read · 5× order', sub: 'Daily & flash-sale peaks', at: cue(3, 0.3) },
  ];
  return (
    <>
      <Label x={960} y={265} caps size={22} tone="slate" at={cue(0, 0.1)}>
        BookShelf stated assumptions
      </Label>
      {items.map((it) => (
        <Card key={it.label} x={it.x} y={it.y} w={480} h={210} variant="outline" tone={it.tone} icon={it.icon} label={it.label} sub={it.sub} labelSize={26} at={it.at} />
      ))}
    </>
  );
};

// 7. BookShelf read QPS: 10M x 20 = 200M/day -> ÷ 86,400 = 2,315 avg -> x 3 = 6,944 (~7,000 QPS).
const ReadQps: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[575, 400]} to={[715, 400]} at={cue(1, 0.1)} tone="cyan" arrow />
      <Link from={[1205, 400]} to={[1355, 400]} at={cue(3, 0.05)} tone="teal" arrow />
      <Card x={370} y={400} w={400} h={160} variant="outline" tone="cyan" label="10M × 20" sub="200,000,000 reads / day" labelSize={28} at={cue(0, 0.5)} />
      <Card x={960} y={400} w={480} h={160} variant="outline" tone="blue" label="÷ 86,400 = 2,315" sub="Avg QPS (÷ 100,000 = 2,000)" labelSize={26} at={cue(1, 0.3)} />
      <Card x={1550} y={400} w={380} h={160} variant="outline" tone="teal" label="× 3 Peak" sub="Normal daily read peak" labelSize={28} at={cue(3, 0.1)} />
      <Counter x={960} y={760} from={0} to={6944} suffix=" QPS" at={cue(3, 0.5)} dur={34} label="Peak read QPS (~7,000 QPS)" tone="teal" w={760} size={108} />
    </>
  );
};

// 8. BookShelf write QPS & 2,000:1 read-heavy ratio.
const WriteQps: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const labelO = ease(frame, cue(3, 0.4), 10);
  return (
    <>
      <Link from={[515, 395]} to={[595, 395]} at={cue(1, 0.2)} tone="blue" arrow />
      <Link from={[945, 395]} to={[1025, 395]} at={cue(2, 0.1)} tone="amber" arrow />
      <Link from={[1355, 395]} to={[1425, 395]} at={cue(2, 1.4)} tone="violet" arrow />
      <Card x={330} y={395} w={360} h={150} variant="outline" tone="slate" label="100,000 / day" sub="1% of DAU orders" labelSize={24} at={cue(0, 0.4)} />
      <Card x={770} y={395} w={340} h={150} variant="outline" tone="blue" label="÷ 86,400" sub="1.16 avg QPS" labelSize={25} at={cue(1, 0.4)} />
      <Card x={1190} y={395} w={320} h={150} variant="outline" tone="amber" label="× 5 Peak" sub="Flash-sale multiplier" labelSize={25} at={cue(2, 0.2)} />
      <Card x={1600} y={395} w={340} h={150} tone="violet" label="5.8 QPS" sub="~6 peak writes / s" labelSize={28} at={cue(2, 1.6)} />

      <Bar x={300} y={645} w={1020} h={46} tone="teal" at={cue(3, 0.1)} dur={22} />
      <div
        style={{
          position: 'absolute',
          left: 1355,
          top: 645,
          transform: 'translateY(-50%)',
          fontFamily: FONT.mono,
          fontWeight: 700,
          fontSize: 28,
          color: theme.tones.teal,
          whiteSpace: 'nowrap',
          opacity: labelO,
        }}
      >
        200,000,000 reads
      </div>
      <Bar x={300} y={735} w={22} h={46} tone="violet" at={cue(3, 0.3)} dur={14} />
      <div
        style={{
          position: 'absolute',
          left: 355,
          top: 735,
          transform: 'translateY(-50%)',
          fontFamily: FONT.mono,
          fontWeight: 700,
          fontSize: 28,
          color: theme.tones.violet,
          whiteSpace: 'nowrap',
          opacity: labelO,
        }}
      >
        100,000 writes
      </div>
      <Chip x={960} y={880} text="2,000 : 1 · Heavily read-dominant" tone="teal" size={26} at={cue(3, 0.8)} />
    </>
  );
};

// 9. Text-page egress bandwidth: 6,944 req/s x 50 KB = 347.2 MB/s; x 8 = 2,778 Mbps ≈ 2.8 Gbps.
const TextBandwidth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={255} text="Text / JSON pages only (excluding images)" tone="slate" size={21} at={cue(0, 0.3)} />
      <Card x={350} y={425} w={360} h={155} variant="outline" tone="cyan" label="6,944 req/s" sub="Peak read QPS" labelSize={28} at={cue(1, 0.4)} />
      <Label x={605} y={425} size={64} font="display" weight={800} tone="slate" at={cue(2, 0.1)} w={90}>
        ×
      </Label>
      <Card x={860} y={425} w={340} h={155} variant="outline" tone="blue" label="50 KB" sub="Average page" labelSize={30} at={cue(2, 0.2)} />
      <Label x={1110} y={425} size={64} font="display" weight={800} tone="slate" at={cue(2, 1.3)} w={90}>
        =
      </Label>
      <Card x={1460} y={425} w={500} h={155} tone="blue" label="347.2 MB/s" sub="Megabytes per second" labelSize={34} at={cue(2, 1.5)} />

      <Card x={400} y={740} w={420} h={165} variant="outline" tone="blue" label="347.2 MB/s" sub="Bytes per second" labelSize={30} at={cue(3, 0.1)} />
      <Label x={685} y={740} size={64} font="display" weight={800} tone="slate" at={cue(3, 0.4)} w={90}>
        ×
      </Label>
      <Card x={915} y={740} w={300} h={165} tone="amber" label="8 bits" sub="Bits per byte" labelSize={30} at={cue(3, 0.5)} />
      <Label x={1145} y={740} size={64} font="display" weight={800} tone="slate" at={cue(3, 1.3)} w={90}>
        =
      </Label>
      <Card x={1475} y={740} w={510} h={165} tone="teal" icon={Wifi} label="≈ 2.8 Gbps" sub="2,778 Mbps outgoing" labelSize={34} at={cue(3, 1.5)} />
    </>
  );
};

// 10. Cover images push bandwidth to 11.1 Gbps -> 1 DB handles 6 writes/s; CDN + caching offload reads & images.
const CoverImages: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const label1O = ease(frame, cue(0, 0.8), 10);
  const label2O = ease(frame, cue(1, 0.1), 10);
  const divO = ease(frame, cue(2, 0), 10);
  return (
    <>
      <Card x={350} y={325} w={410} h={115} variant="outline" tone="cyan" label="Text pages" sub="50 KB / response" labelSize={23} at={cue(0, 0.2)} />
      <Bar x={605} y={325} w={220} h={46} tone="cyan" at={cue(0, 0.4)} dur={20} />
      <div
        style={{
          position: 'absolute',
          left: 855,
          top: 325,
          transform: 'translateY(-50%)',
          fontFamily: FONT.mono,
          fontWeight: 700,
          fontSize: 30,
          color: theme.tones.cyan,
          whiteSpace: 'nowrap',
          opacity: label1O,
        }}
      >
        2.8 Gbps
      </div>

      <Card x={350} y={480} w={410} h={115} variant="outline" tone="red" label="Cover images" sub="200 KB / response" labelSize={23} at={cue(0, 1.2)} />
      <Bar x={605} y={480} w={840} h={46} tone="red" at={cue(0, 1.6)} dur={24} />
      <div
        style={{
          position: 'absolute',
          left: 1475,
          top: 480,
          transform: 'translateY(-50%)',
          fontFamily: FONT.mono,
          fontWeight: 700,
          fontSize: 30,
          color: theme.tones.red,
          whiteSpace: 'nowrap',
          opacity: label2O,
        }}
      >
        11.1 Gbps · 1.39 GB/s
      </div>

      <div
        style={{
          position: 'absolute',
          left: 160,
          right: 160,
          top: 605,
          height: 2,
          background: alpha(theme.tones.slate, 22),
          opacity: divO,
        }}
      />

      <Card
        x={530}
        y={785}
        w={670}
        h={180}
        variant="outline"
        tone="green"
        icon={Database}
        label="One database"
        sub="Easily handles ~6 peak writes / s"
        labelSize={27}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 1.2) }}
      />
      <Card
        x={1390}
        y={785}
        w={720}
        h={180}
        tone="teal"
        icon={Globe}
        label="CDN (Ch. 3) + Caching (Ch. 6)"
        sub="Offload 11.1 Gbps images & ~7,000 reads / s"
        labelSize={25}
        at={cue(3, 0.2)}
      />
    </>
  );
};

// 11. Common mistakes part 1: hidden assumptions (5x apart) and lumped 7,006 QPS.
const MistakesOne: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[870, 415]} to={[1045, 415]} at={cue(2, 0.8)} tone="green" arrow />
      <Card
        x={520}
        y={415}
        w={680}
        h={185}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="Hidden assumptions"
        sub="Different page sizes → 5× apart"
        labelSize={25}
        at={cue(1, 0.1)}
        strikeAt={cue(1, 0.9)}
      />
      <Card
        x={1400}
        y={415}
        w={680}
        h={185}
        variant="outline"
        tone="green"
        icon={FileText}
        label="Write assumptions at top"
        sub="Explicit inputs keep numbers grounded"
        labelSize={25}
        at={cue(2, 1.0)}
        badge={{ kind: 'check', at: cue(2, 1.8) }}
      />

      <Link from={[870, 745]} to={[1045, 745]} at={cue(3, 2.8)} tone="green" arrow />
      <Card
        x={520}
        y={745}
        w={680}
        h={185}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label='"7,006 QPS" lumped'
        sub="Hides BookShelf's 2,000:1 workload"
        labelSize={25}
        at={cue(3, 0.2)}
        strikeAt={cue(3, 2.0)}
      />
      <Card
        x={1400}
        y={745}
        w={680}
        h={185}
        variant="outline"
        tone="green"
        icon={Layers}
        label="7,000 reads · 6 writes"
        sub="Separate read QPS from write QPS"
        labelSize={25}
        at={cue(3, 3.0)}
        badge={{ kind: 'check', at: cue(3, 4.0) }}
      />
    </>
  );
};

// 12. Common mistakes part 2: skipping x8 (8x underestimate) and sizing for 24-hour average.
const MistakesTwo: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[870, 415]} to={[1045, 415]} at={cue(2, 0.1)} tone="amber" arrow label="× 8" />
      <Card
        x={520}
        y={415}
        w={680}
        h={185}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="Skip the × 8 conversion"
        sub="347 MB/s as 347 Mbps → 8× underestimate"
        labelSize={25}
        at={cue(0, 0.4)}
        strikeAt={cue(1, 0.4)}
      />
      <Card
        x={1400}
        y={415}
        w={680}
        h={185}
        variant="outline"
        tone="green"
        icon={Wifi}
        label="Convert bytes to bits"
        sub="347 MB/s × 8 = 2,778 Mbps (≈ 2.8 Gbps)"
        labelSize={25}
        at={cue(2, 0.3)}
        badge={{ kind: 'check', at: cue(2, 1.3) }}
      />

      <Link from={[870, 745]} to={[1045, 745]} at={cue(3, 1.8)} tone="green" arrow />
      <Card
        x={520}
        y={745}
        w={680}
        h={185}
        variant="outline"
        tone="red"
        icon={Server}
        label="24-hour average"
        sub="Fails on daily highs & holiday sales"
        labelSize={25}
        at={cue(3, 0.2)}
        strikeAt={cue(3, 1.2)}
      />
      <Card
        x={1400}
        y={745}
        w={680}
        h={185}
        variant="outline"
        tone="green"
        icon={TrendingUp}
        label="3×–5× peak headroom"
        sub="Size servers & links for peak traffic"
        labelSize={25}
        at={cue(3, 2.0)}
        badge={{ kind: 'check', at: cue(3, 3.0) }}
      />
    </>
  );
};

// 13. Close: recap checklist, then next lesson 2.3.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Divide daily actions by 86,400 (or 100,000)',
    'Multiply by 2×–5× for peak traffic',
    'Separate read QPS from write QPS',
    'Peak QPS × payload × 8 = bandwidth',
  ];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.2 + i * 0.45), 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 340,
              top: 265 + i * 84,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 31,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            <span style={{ width: 48, height: 48, borderRadius: 48, background: theme.tones.green, color: '#04131a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Check size={30} strokeWidth={3.2} />
            </span>
            {r}
          </div>
        );
      })}
      <Card x={960} y={775} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 2.3 Storage and memory estimation" labelSize={26} at={cue(1, 0.2)} />
      <Label x={960} y={925} size={26} font="mono" tone="slate" at={cue(1, 1.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: 10M DAU -> 7,000 QPS -> 11.1 Gbps sizing pipeline. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1500, 335]} to={[1500, 470]} at={-1} tone="slate" arrow />
    <Link from={[1500, 610]} to={[1500, 745]} at={-1} tone="slate" arrow />
    <Label x={1775} y={402} size={24} font="mono" weight={700} tone="teal" w={170} at={-1}>
      × 3 peak
    </Label>
    <Label x={1775} y={677} size={24} font="mono" weight={700} tone="amber" w={170} at={-1}>
      × 8 bits
    </Label>
    <Card x={1500} y={265} w={430} h={140} tone="blue" icon={Users} label="10M DAU" sub="200M reads / day" labelSize={28} at={-1} />
    <Card x={1500} y={540} w={430} h={140} tone="teal" icon={Gauge} label="7,000 QPS" sub="Peak read rate" labelSize={28} at={-1} />
    <Card x={1500} y={815} w={430} h={140} tone="amber" icon={Wifi} label="11.1 Gbps" sub="Peak bandwidth" labelSize={28} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 2.2', title: 'Traffic and ==bandwidth== estimation', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 10.6 },
  { Scene: FourSteps, still: 13.4 },
  { Scene: DailyToAvg, still: 11.6 },
  { Scene: PeakMyth, still: 14.0 },
  { Scene: ReadWriteRatio, still: 12.7 },
  { Scene: Assumptions, still: 15.6 },
  { Scene: ReadQps, still: 16.0 },
  { Scene: WriteQps, still: 15.2 },
  { Scene: TextBandwidth, still: 17.8 },
  { Scene: CoverImages, still: 14.5 },
  { Scene: MistakesOne, still: 14.2 },
  { Scene: MistakesTwo, still: 16.0 },
  { Scene: Close, still: 8.4 },
];
