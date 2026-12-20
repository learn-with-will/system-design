// Scenes for lesson 9.2, "Consistent hashing". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Binary,
  BookOpen,
  Check,
  Database,
  Flame,
  Hash,
  Layers,
  ListOrdered,
  Plus,
  RotateCw,
  Search,
  Server,
  Shuffle,
} from 'lucide-react';
import type { FC } from 'react';
import { Bar, Card, Chip, FONT, Label, Link, alpha, ease, pop, useScene, useTheme, type Colour, type SceneDef, type ThumbnailDef } from '@engine';

/* ---------------------------------------------------------- ring helpers */

const rad = (deg: number) => ((deg - 90) * Math.PI) / 180;
const polar = (cx: number, cy: number, r: number, deg: number): [number, number] => [cx + r * Math.cos(rad(deg)), cy + r * Math.sin(rad(deg))];

function arcPath(cx: number, cy: number, r: number, startDeg: number, endDeg: number): string {
  const span = ((endDeg - startDeg) % 360 + 360) % 360;
  const [x1, y1] = polar(cx, cy, r, startDeg);
  const [x2, y2] = polar(cx, cy, r, endDeg);
  const large = span > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
}

type RingDotProps = {
  cx: number;
  cy: number;
  r: number;
  deg: number;
  label: string;
  sub?: string;
  tone: Colour;
  at?: number;
  kind?: 'server' | 'key';
  labelDist?: number;
};

const RingMarker: FC<RingDotProps> = ({ cx, cy, r, deg, label, sub, tone, at = 0, kind = 'server', labelDist = 88 }) => {
  const { frame, fps } = useScene();
  const theme = useTheme();
  const c = tone in theme.tones ? theme.tones[tone as keyof typeof theme.tones] : tone;
  const p = pop(frame, at, fps);
  const [px, py] = polar(cx, cy, r, deg);
  const [lx, ly] = polar(cx, cy, r + labelDist, deg);
  return (
    <>
      <svg style={{ position: 'absolute', inset: 0, overflow: 'visible', opacity: Math.min(1, p) }} width={1920} height={1080}>
        <line x1={px} y1={py} x2={lx} y2={ly} stroke={alpha(c, 50)} strokeWidth={2.5} strokeDasharray="5 5" />
        <circle
          cx={px}
          cy={py}
          r={kind === 'server' ? 16 : 12}
          fill={kind === 'server' ? c : '#050708'}
          stroke={c}
          strokeWidth={kind === 'server' ? 3 : 4}
          style={{ filter: `drop-shadow(0 0 10px ${c})` }}
        />
      </svg>
      <div
        style={{
          position: 'absolute',
          left: lx,
          top: ly,
          transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * p})`,
          opacity: Math.min(1, p),
          background: kind === 'server' ? `color-mix(in srgb, ${c} 16%, #050708)` : '#050708',
          border: `2px solid ${c}`,
          borderRadius: 12,
          padding: '6px 14px',
          textAlign: 'center',
          whiteSpace: 'nowrap',
          boxShadow: `0 0 14px ${alpha(c, 35)}`,
        }}
      >
        <div style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 20, color: c }}>{label}</div>
        {sub && <div style={{ fontFamily: FONT.mono, fontSize: 15, color: '#cbd5e1', marginTop: 2 }}>{sub}</div>}
      </div>
    </>
  );
};

/* --------------------------------------------------------------- scenes */

// 1. Hook: 4 shards -> 5th shard -> ~80% wrong server -> 80,000 cache misses.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[540, 480]} to={[760, 480]} at={cue(2, 0.2)} tone="amber" arrow label="Add 1 shard" />
      <Link from={[1160, 480]} to={[1340, 480]} at={cue(3, 0.6)} tone="red" arrow label="80,000 misses" packetEvery={14} packetDur={18} />
      <Card x={350} y={480} w={380} h={170} tone="blue" icon={Server} label="4 Redis shards" sub="100,000 books · mod 4" labelSize={23} at={cue(0, 0.3)} />
      <Card x={960} y={480} w={400} h={170} variant="outline" tone="amber" icon={Plus} label="5th shard added" sub="hash(book_id) mod 5" labelSize={23} at={cue(2, 0.3)} />
      <Card
        x={1550}
        y={480}
        w={420}
        h={170}
        tone="red"
        icon={Database}
        label="PostgreSQL"
        sub="Slammed by cache misses"
        labelSize={24}
        at={cue(4, 0.1)}
        alertAt={cue(4, 0.4)}
        badge={{ kind: 'x', at: cue(4, 0.8) }}
      />
      <Chip x={960} y={790} text="~80% of books route to wrong server" tone="red" at={cue(3, 0.2)} />
    </>
  );
};

// 2. Key idea: decouple key placement from total node count -> ~K/N moves.
const KeyIdea: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={520} y={500} w={580} h={200} variant="outline" tone="red" icon={Flame} label="Naive modulo" sub="~80% of keys reshuffled" labelSize={27} at={cue(0, 0.3)} strikeAt={cue(2, 0.4)} />
      <Card
        x={1400}
        y={500}
        w={580}
        h={200}
        tone="green"
        icon={RotateCw}
        label="Consistent hashing"
        sub="Moves only ~K / N keys"
        labelSize={27}
        at={cue(1, 0.2)}
        badge={{ kind: 'check', at: cue(1, 1.5) }}
      />
      <Chip x={960} y={810} text="Decoupled from total node count" tone="teal" at={cue(0, 1.0)} />
    </>
  );
};

// 3. Circular hash ring: 0 to 2^32 - 1 bent into a circle.
const CircularRing: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const ringO = ease(frame, cue(2, 0.0), 14);
  const seamP = pop(frame, cue(2, 0.8), 30);
  return (
    <>
      <Chip x={960} y={265} text="Karger 1997 · Amazon Dynamo 2007" tone="slate" at={cue(0, 0.2)} />
      <Link from={[640, 580]} to={[980, 580]} at={cue(1, 1.0)} tone="teal" arrow label="Wraps into circle" />
      <Card x={400} y={580} w={480} h={160} variant="outline" tone="blue" icon={ListOrdered} label="0  ───►  2^32 − 1" sub="Linear hash space" labelSize={26} at={cue(1, 0.2)} />
      <svg style={{ position: 'absolute', inset: 0, overflow: 'visible', opacity: ringO }} width={1920} height={1080}>
        <circle cx={1360} cy={595} r={215} fill="none" stroke={theme.tones.teal} strokeWidth={8} style={{ filter: `drop-shadow(0 0 18px ${alpha(theme.tones.teal, 55)})` }} />
        <circle cx={1360} cy={380} r={10 * Math.min(1, seamP)} fill="#f8fafc" stroke={theme.tones.teal} strokeWidth={4} />
      </svg>
      <Label x={1360} y={325} size={23} font="mono" tone="teal" at={cue(2, 0.7)} w={340}>
        0 / 2^32 − 1
      </Label>
      <Label x={1360} y={595} size={28} font="display" weight={800} tone="#f8fafc" at={cue(2, 0.3)} w={260}>
        Hash Ring
      </Label>
    </>
  );
};

// 4. Placing servers and keys onto the ring.
const PlaceServersKeys: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const ringO = ease(frame, 0, 12);
  const cx = 960;
  const cy = 595;
  const r = 230;
  return (
    <>
      <svg style={{ position: 'absolute', inset: 0, overflow: 'visible', opacity: ringO }} width={1920} height={1080}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={alpha(theme.tones.slate, 45)} strokeWidth={7} />
        <circle cx={cx} cy={cy - r} r={7} fill="#94a3b8" />
      </svg>
      <Label x={cx} y={cy - r - 42} size={21} font="mono" tone="slate" at={0} w={300}>
        0 / 2^32 − 1
      </Label>
      <RingMarker cx={cx} cy={cy} r={r} deg={68} label="cache-a" sub="0x3000" tone="teal" at={cue(0, 0.3)} />
      <RingMarker cx={cx} cy={cy} r={r} deg={180} label="cache-b" sub="0x8000" tone="blue" at={cue(0, 1.0)} />
      <RingMarker cx={cx} cy={cy} r={r} deg={310} label="cache-c" sub="0xE000" tone="green" at={cue(0, 1.7)} />

      <RingMarker cx={cx} cy={cy} r={r} deg={22} label="book:42" sub="0x1200" tone="amber" kind="key" labelDist={108} at={cue(1, 0.6)} />
      <RingMarker cx={cx} cy={cy} r={r} deg={115} label="book:99" sub="0x4500" tone="amber" kind="key" labelDist={108} at={cue(1, 1.6)} />
    </>
  );
};

// 5. Walk clockwise to find owner, with wraparound across 0.
const WalkClockwise: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const cx = 960;
  const cy = 595;
  const r = 230;
  const a1 = ease(frame, cue(0, 0.6), 18);
  const a2 = ease(frame, cue(2, 0.8), 18);
  const wrap = ease(frame, cue(1, 0.2), 18);
  return (
    <>
      <svg style={{ position: 'absolute', inset: 0, overflow: 'visible' }} width={1920} height={1080}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={alpha(theme.tones.slate, 40)} strokeWidth={7} />
        <path
          d={arcPath(cx, cy, r, 22, 22 + 46 * a1)}
          fill="none"
          stroke={theme.tones.teal}
          strokeWidth={11}
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 12px ${theme.tones.teal})` }}
        />
        <path
          d={arcPath(cx, cy, r, 115, 115 + 65 * a2)}
          fill="none"
          stroke={theme.tones.blue}
          strokeWidth={11}
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 12px ${theme.tones.blue})` }}
        />
        <path
          d={arcPath(cx, cy, r, 330, 330 + 48 * wrap)}
          fill="none"
          stroke={theme.tones.amber}
          strokeWidth={6}
          strokeDasharray="10 8"
        />
      </svg>
      <Label x={cx - 190} y={cy - r - 56} size={20} font="mono" tone="amber" at={cue(1, 0.2)} w={380}>
        Wraparound · 2^32 − 1 → 0
      </Label>
      <RingMarker cx={cx} cy={cy} r={r} deg={68} label="cache-a" tone="teal" at={-1} />
      <RingMarker cx={cx} cy={cy} r={r} deg={180} label="cache-b" tone="blue" at={-1} />
      <RingMarker cx={cx} cy={cy} r={r} deg={310} label="cache-c" tone="green" at={-1} />
      <RingMarker cx={cx} cy={cy} r={r} deg={22} label="book:42" tone="amber" kind="key" labelDist={102} at={-1} />
      <RingMarker cx={cx} cy={cy} r={r} deg={115} label="book:99" tone="amber" kind="key" labelDist={102} at={-1} />
      <Chip x={320} y={760} text="book:42 → cache-a" tone="teal" at={cue(2, 0.2)} />
      <Chip x={1600} y={760} text="book:99 → cache-b" tone="blue" at={cue(2, 1.4)} />
    </>
  );
};

// 6. Adding cache-e shifts only one short arc from cache-b.
const AddServer: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const cx = 960;
  const cy = 595;
  const r = 230;
  const arc = ease(frame, cue(1, 0.2), 18);
  return (
    <>
      <svg style={{ position: 'absolute', inset: 0, overflow: 'visible' }} width={1920} height={1080}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={alpha(theme.tones.slate, 40)} strokeWidth={7} />
        <path
          d={arcPath(cx, cy, r, 68, 68 + 64 * arc)}
          fill="none"
          stroke={theme.tones.green}
          strokeWidth={13}
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 14px ${theme.tones.green})` }}
        />
      </svg>
      <RingMarker cx={cx} cy={cy} r={r} deg={68} label="cache-a" tone="teal" at={-1} />
      <RingMarker cx={cx} cy={cy} r={r} deg={132} label="cache-e (new)" tone="green" at={cue(0, 0.4)} labelDist={105} />
      <RingMarker cx={cx} cy={cy} r={r} deg={180} label="cache-b" tone="blue" at={-1} />
      <RingMarker cx={cx} cy={cy} r={r} deg={310} label="cache-c" tone="slate" at={-1} />
      <Card x={310} y={590} w={420} h={150} variant="outline" tone="green" label="Only short arc shifts" sub="cache-b → cache-e" labelSize={24} at={cue(1, 0.6)} />
      <Card x={1610} y={590} w={420} h={150} tone="green" label="~20% move" sub="4 → 5 nodes (not 80%)" labelSize={26} at={cue(2, 0.2)} />
    </>
  );
};

// 7. Myth vs fact: few physical nodes leave lopsided arcs.
const NotBalanced: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const cx = 500;
  const cy = 690;
  const r = 175;
  const ringO = ease(frame, cue(2, 0.2), 14);
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card x={960} y={345} w={760} h={98} variant="outline" tone="slate" label="“Spreads load evenly automatically”" labelSize={25} at={cue(0, 0.3)} strikeAt={cue(1, 0.1)} />
      <svg style={{ position: 'absolute', inset: 0, overflow: 'visible', opacity: ringO }} width={1920} height={1080}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={alpha(theme.tones.slate, 40)} strokeWidth={7} />
        <path d={arcPath(cx, cy, r, 115, 25)} fill="none" stroke={theme.tones.red} strokeWidth={12} strokeLinecap="round" style={{ filter: `drop-shadow(0 0 12px ${theme.tones.red})` }} />
      </svg>
      <RingMarker cx={cx} cy={cy} r={r} deg={25} label="A" tone="blue" at={cue(2, 0.4)} labelDist={58} />
      <RingMarker cx={cx} cy={cy} r={r} deg={72} label="B" tone="blue" at={cue(2, 0.6)} labelDist={58} />
      <RingMarker cx={cx} cy={cy} r={r} deg={115} label="C · huge arc" tone="red" at={cue(2, 0.8)} labelDist={132} />
      <Card x={1350} y={595} w={680} h={135} variant="outline" tone="teal" icon={Hash} label="Main job: minimize key movement" sub="Not automatic uniform balance" labelSize={23} at={cue(1, 0.4)} />
      <Card x={1350} y={775} w={680} h={135} tone="green" icon={Layers} label="Virtual nodes (lesson 9.3)" sub="Smooth out lopsided ring arcs" labelSize={23} at={cue(3, 0.2)} />
    </>
  );
};

// 8. Building the ring: SHA-256 -> 100 virtual points -> sort.
const BuildRing: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[520, 500]} to={[680, 500]} at={cue(0, 0.6)} tone="violet" arrow />
      <Link from={[1120, 500]} to={[1260, 500]} at={cue(1, 0.8)} tone="green" arrow />
      <Card x={350} y={500} w={340} h={170} tone="cyan" icon={Server} label="Nodes" sub="cache-a, cache-b…" labelSize={24} at={cue(0, 0.2)} />
      <Card x={900} y={500} w={440} h={170} tone="violet" icon={Hash} label="SHA-256 → 32-bit" sub="100 virtual points / node" labelSize={24} at={cue(0, 0.8)} />
      <Card x={1510} y={500} w={500} h={170} variant="outline" tone="green" icon={ListOrdered} label="Sorted ring positions" sub="points.sort((a, b) => a - b)" labelSize={23} at={cue(1, 1.0)} />
      <Chip x={960} y={800} text="Even ring arcs before any lookup" tone="teal" at={cue(1, 2.0)} />
    </>
  );
};

// 9. Binary search in O(log P) + wraparound to index 0.
const BinarySearch: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const points = [
    { x: 260, idx: '[0]', val: '0x1020' },
    { x: 540, idx: '[1]', val: '0x3000' },
    { x: 820, idx: '[2]', val: '0x4580' },
    { x: 1100, idx: '[3]', val: '0x8000' },
    { x: 1380, idx: '[4]', val: '0xB200' },
    { x: 1660, idx: '[5]', val: '0xE000' },
  ];
  const wrapO = ease(frame, cue(2, 0.2), 14);
  return (
    <>
      <Label x={960} y={290} caps size={22} tone="slate" at={cue(0, 0.2)}>
        Sorted ring positions · O(log P) binary search
      </Label>
      {points.map((pt, i) => (
        <Card
          key={pt.idx}
          x={pt.x}
          y={420}
          w={230}
          h={130}
          variant={i === 2 ? 'solid' : 'outline'}
          tone={i === 2 ? 'green' : 'blue'}
          label={pt.val}
          sub={pt.idx}
          labelSize={22}
          at={cue(0, 0.3 + i * 0.08)}
          badge={i === 2 ? { kind: 'check', at: cue(1, 0.6) } : undefined}
        />
      ))}
      <Link from={[820, 585]} to={[820, 495]} at={cue(1, 0.2)} tone="green" arrow />
      <Card x={820} y={655} w={460} h={120} variant="outline" tone="teal" icon={Binary} label="First point ≥ target" sub="Binary search (O(log P))" labelSize={22} at={cue(1, 0.1)} />
      <svg style={{ position: 'absolute', inset: 0, overflow: 'visible', opacity: wrapO }} width={1920} height={1080}>
        <path
          d="M 1660 495 L 1660 795 L 260 795 L 260 510"
          fill="none"
          stroke={theme.tones.amber}
          strokeWidth={4}
          strokeDasharray="12 10"
          strokeLinecap="round"
        />
        <polygon points="260,492 250,512 270,512" fill={theme.tones.amber} />
      </svg>
      <Chip x={960} y={880} text="Past end of ring → wrap to index 0" tone="amber" at={cue(2, 0.5)} />
    </>
  );
};

// 10. Benchmark: 10,000 keys scaling 4 -> 5 nodes.
const Benchmark: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={280} caps size={23} tone="slate" at={cue(0, 0.3)}>
        10,000 BookShelf keys · scaling 4 → 5 nodes
      </Label>
      <Card x={420} y={440} w={500} h={125} variant="outline" tone="red" icon={Shuffle} label="Naive hash(key) mod N" labelSize={23} at={cue(1, 0.1)} />
      <Bar x={720} y={440} w={680} h={52} tone="red" at={cue(1, 0.4)} dur={28} />
      <Label x={1560} y={440} size={32} font="mono" weight={800} tone="red" at={cue(1, 1.2)} w={300}>
        79.8% remapped
      </Label>

      <Card x={420} y={630} w={500} h={125} tone="green" icon={RotateCw} label="Consistent Hash Ring" sub="100 virtual nodes" labelSize={23} at={cue(2, 0.1)} />
      <Bar x={720} y={630} w={162} h={52} tone="green" at={cue(2, 0.5)} dur={22} />
      <Label x={1060} y={630} size={32} font="mono" weight={800} tone="green" at={cue(2, 1.2)} w={320}>
        18.9% remapped
      </Label>

      <Chip x={960} y={840} text="81.1% of cached books stay warm" tone="green" at={cue(3, 0.1)} />
    </>
  );
};

// 11. Tracing sample keys: book:42, book:101, book:999.
const SampleRoutes: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 390, key: 'book:42', route: 'cache-d  =>  cache-d', status: 'Unchanged', tone: 'green' as const, at: cue(1, 0.1), badgeAt: cue(1, 0.8) },
    { y: 580, key: 'book:101', route: 'cache-c  =>  cache-c', status: 'Unchanged', tone: 'green' as const, at: cue(1, 1.5), badgeAt: cue(1, 2.2) },
    { y: 770, key: 'book:999', route: 'cache-d  =>  cache-e', status: 'Moved to new node', tone: 'teal' as const, at: cue(2, 0.2), badgeAt: cue(3, 0.4) },
  ];
  return (
    <>
      {rows.map((r) => (
        <Link key={r.key} from={[520, r.y]} to={[680, r.y]} at={r.at + 4} tone={r.tone} arrow />
      ))}
      {rows.map((r) => (
        <Link key={`${r.key}-2`} from={[1200, r.y]} to={[1340, r.y]} at={r.at + 10} tone={r.tone} arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.key} x={350} y={r.y} w={340} h={130} variant="outline" tone="cyan" icon={BookOpen} label={r.key} labelSize={24} at={r.at} />
      ))}
      {rows.map((r) => (
        <Card key={`${r.key}-r`} x={940} y={r.y} w={520} h={130} variant="outline" tone={r.tone} label={r.route} labelSize={23} at={r.at + 6} />
      ))}
      {rows.map((r) => (
        <Card
          key={`${r.key}-s`}
          x={1560}
          y={r.y}
          w={420}
          h={130}
          tone={r.tone}
          label={r.status}
          labelSize={23}
          at={r.at + 12}
          badge={r.tone === 'green' ? { kind: 'check', at: r.badgeAt } : undefined}
        />
      ))}
    </>
  );
};

// 12. Common mistakes.
const Mistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 390, bad: 'Forgetting wraparound', fix: 'High hashes fail instead of wrapping to 0', icon: RotateCw, at: cue(1, 0.2), xAt: cue(1, 0.9), fixAt: cue(1, 1.7) },
    { y: 590, bad: 'Linear scan over points', fix: 'Sort positions and binary search O(log P)', icon: Search, at: cue(2, 0.2), xAt: cue(2, 0.9), fixAt: cue(3, 0.2) },
    { y: 790, bad: '3 bare physical points', fix: 'One server can end up holding 60%+', icon: Server, at: cue(4, 0.2), xAt: cue(4, 1.0), fixAt: cue(4, 2.0) },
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
        <Card key={r.fix} x={1340} y={r.y} w={740} h={135} variant="outline" tone="amber" label={r.fix} labelSize={22} at={r.fixAt} />
      ))}
    </>
  );
};

// 13. Close: recap + next lesson 9.3.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['Ring: walk clockwise + wrap to 0', 'Resize moves only ~K / N keys', 'Sorted binary search O(log P)'];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.25 + i * 0.5), 10);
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
      <Card x={960} y={790} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 9.3 Virtual nodes and rebalancing" labelSize={26} at={cue(1, 0.6)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(1, 1.4)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: glowing hash ring with clockwise lookup arc. */
const ThumbArt: FC = () => {
  const theme = useTheme();
  const cx = 1480;
  const cy = 540;
  const r = 195;
  return (
    <>
      <svg style={{ position: 'absolute', inset: 0, overflow: 'visible' }} width={1920} height={1080}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={alpha(theme.tones.slate, 45)} strokeWidth={8} />
        <path
          d={arcPath(cx, cy, r, 25, 130)}
          fill="none"
          stroke={theme.tones.teal}
          strokeWidth={13}
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 14px ${theme.tones.teal})` }}
        />
      </svg>
      <RingMarker cx={cx} cy={cy} r={r} deg={25} label="book:42" tone="amber" kind="key" labelDist={78} at={-1} />
      <RingMarker cx={cx} cy={cy} r={r} deg={130} label="cache-a" tone="teal" labelDist={82} at={-1} />
      <RingMarker cx={cx} cy={cy} r={r} deg={235} label="cache-b" tone="blue" labelDist={82} at={-1} />
      <RingMarker cx={cx} cy={cy} r={r} deg={325} label="cache-c" tone="green" labelDist={82} at={-1} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 9.2', title: 'Consistent ==hashing==', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 16.0 },
  { Scene: KeyIdea, still: 11.8 },
  { Scene: CircularRing, still: 12.2 },
  { Scene: PlaceServersKeys, still: 8.6 },
  { Scene: WalkClockwise, still: 9.8 },
  { Scene: AddServer, still: 10.2 },
  { Scene: NotBalanced, still: 15.8 },
  { Scene: BuildRing, still: 9.8 },
  { Scene: BinarySearch, still: 9.2 },
  { Scene: Benchmark, still: 17.5 },
  { Scene: SampleRoutes, still: 13.5 },
  { Scene: Mistakes, still: 16.5 },
  { Scene: Close, still: 11.2 },
];
