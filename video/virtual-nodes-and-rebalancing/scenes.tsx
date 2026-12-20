// Scenes for lesson 9.3, "Virtual nodes and rebalancing". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  ArrowRight,
  Check,
  Clock,
  Cpu,
  Database,
  FileCode2,
  Flame,
  Gauge,
  HardDrive,
  Layers,
  Network,
  Server,
  ShieldCheck,
  ShoppingCart,
  TriangleAlert,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, alpha, ease, pop, useScene, useTheme, type Colour, type SceneDef, type ThumbnailDef } from '@engine';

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

const RingNode: FC<{ cx: number; cy: number; r: number; deg: number; label: string; tone: Colour; at?: number; labelDist?: number }> = ({
  cx,
  cy,
  r,
  deg,
  label,
  tone,
  at = 0,
  labelDist = 66,
}) => {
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
        <circle cx={px} cy={py} r={14} fill={c} style={{ filter: `drop-shadow(0 0 10px ${c})` }} />
      </svg>
      <div
        style={{
          position: 'absolute',
          left: lx,
          top: ly,
          transform: `translate(-50%, -50%) scale(${0.85 + 0.15 * p})`,
          opacity: Math.min(1, p),
          background: `color-mix(in srgb, ${c} 16%, #050708)`,
          border: `2px solid ${c}`,
          borderRadius: 10,
          padding: '5px 12px',
          fontWeight: 700,
          fontSize: 19,
          color: c,
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </div>
    </>
  );
};

/* --------------------------------------------------------------- scenes */

// 1. Hook: 3 physical servers A, B, C with 1 point each -> C owns 65%.
const Hook: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const cx = 540;
  const cy = 585;
  const r = 215;
  const ringO = ease(frame, cue(0, 0.3), 12);
  const hotArc = ease(frame, cue(3, 0.0), 16);
  return (
    <>
      <svg style={{ position: 'absolute', inset: 0, overflow: 'visible', opacity: ringO }} width={1920} height={1080}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={alpha(theme.tones.slate, 40)} strokeWidth={8} />
        <path
          d={arcPath(cx, cy, r, 130, 130 + 245 * hotArc)}
          fill="none"
          stroke={theme.tones.red}
          strokeWidth={14}
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 14px ${theme.tones.red})` }}
        />
      </svg>
      <RingNode cx={cx} cy={cy} r={r} deg={15} label="Server A" tone="blue" at={cue(1, 0.1)} labelDist={78} />
      <RingNode cx={cx} cy={cy} r={r} deg={80} label="Server B" tone="blue" at={cue(1, 0.4)} labelDist={78} />
      <RingNode cx={cx} cy={cy} r={r} deg={130} label="Server C" tone="red" at={cue(1, 0.7)} labelDist={78} />

      <Card
        x={1360}
        y={500}
        w={560}
        h={180}
        variant="outline"
        tone="red"
        icon={Flame}
        label="Server C · 65% of ring"
        sub="Random hash leaves A & B clustered"
        labelSize={25}
        at={cue(2, 0.6)}
        alertAt={cue(3, 0.3)}
        badge={{ kind: 'warn', at: cue(3, 0.5) }}
      />
      <Chip x={1360} y={700} text="Severe load hotspot" tone="red" at={cue(3, 0.9)} />
    </>
  );
};

// 2. Crash cascade: C crashes -> 100% dumps on clockwise neighbor A -> cascading failure.
const CrashCascade: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[485, 490]} to={[780, 490]} at={cue(1, 0.3)} tone="red" arrow label="100% of C's load" packetEvery={12} packetDur={16} />
      <Card
        x={320}
        y={490}
        w={330}
        h={170}
        tone="red"
        icon={Server}
        label="Server C"
        sub="Crashes (65% load)"
        labelSize={24}
        at={cue(0, 0.2)}
        downAt={cue(0, 1.0)}
        badge={{ kind: 'x', at: cue(0, 0.9) }}
      />
      <Card
        x={980}
        y={490}
        w={400}
        h={170}
        tone="blue"
        icon={Server}
        label="Server A"
        sub="Single clockwise neighbor"
        labelSize={24}
        at={cue(1, 0.1)}
        alertAt={cue(2, 0.3)}
        badge={{ kind: 'x', at: cue(2, 1.0) }}
      />
      <Card x={1560} y={490} w={340} h={170} variant="outline" tone="slate" icon={Server} label="Server B" sub="Next on ring" labelSize={24} at={cue(1, 0.4)} />
      <Chip x={960} y={800} text="Cascading failure across the cluster" tone="red" at={cue(3, 0.2)} />
    </>
  );
};

// 3. Virtual nodes defined: Server A#0 .. A#127 interleaved with B and C.
const VnodesDefined: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const cx = 1280;
  const cy = 565;
  const r = 225;
  const ringO = ease(frame, cue(1, 0.2), 12);
  const tokens = [
    { deg: 0, label: 'A#0', tone: 'teal' as const },
    { deg: 30, label: 'B#0', tone: 'blue' as const },
    { deg: 60, label: 'C#0', tone: 'green' as const },
    { deg: 90, label: 'A#1', tone: 'teal' as const },
    { deg: 120, label: 'B#1', tone: 'blue' as const },
    { deg: 150, label: 'C#1', tone: 'green' as const },
    { deg: 180, label: 'A#2', tone: 'teal' as const },
    { deg: 210, label: 'B#2', tone: 'blue' as const },
    { deg: 240, label: 'C#2', tone: 'green' as const },
    { deg: 270, label: 'A#127', tone: 'teal' as const },
    { deg: 300, label: 'B#127', tone: 'blue' as const },
    { deg: 330, label: 'C#127', tone: 'green' as const },
  ];
  return (
    <>
      <Link from={[570, 565]} to={[930, 565]} at={cue(3, 0.2)} tone="teal" arrow label="A#0 … A#127" />
      <Card x={390} y={565} w={360} h={180} tone="teal" icon={Server} label="Server A" sub="100 to 256 tokens" labelSize={25} at={cue(2, 0.2)} />
      <svg style={{ position: 'absolute', inset: 0, overflow: 'visible', opacity: ringO }} width={1920} height={1080}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={alpha(theme.tones.slate, 45)} strokeWidth={7} />
      </svg>
      {tokens.map((t, i) => (
        <RingNode
          key={t.label}
          cx={cx}
          cy={cy}
          r={r}
          deg={t.deg}
          label={t.label}
          tone={t.tone}
          at={t.tone === 'teal' ? cue(3, 0.4 + i * 0.08) : cue(4, 0.1 + i * 0.06)}
          labelDist={64}
        />
      ))}
      <Chip x={390} y={810} text="Interleaved around the ring" tone="teal" at={cue(4, 0.6)} />
    </>
  );
};

// 4. Benefit 1: 1 token (15%, 20%, 65%) vs 128 tokens (~33.3% each).
const EvenSpread: FC = () => {
  const { cue } = useScene();
  const skewed = [
    { y: 450, label: 'Server A · 15%', tone: 'blue' as const },
    { y: 590, label: 'Server B · 20%', tone: 'blue' as const },
    { y: 730, label: 'Server C · 65% (Hotspot)', tone: 'red' as const },
  ];
  const balanced = [
    { y: 450, label: 'Server A · ~33.3%' },
    { y: 590, label: 'Server B · ~33.3%' },
    { y: 730, label: 'Server C · ~33.3%' },
  ];
  return (
    <>
      <Card x={520} y={310} w={620} h={95} variant="outline" tone="red" label="Without vnodes (1 token each)" labelSize={24} at={cue(0, 0.1)} />
      <Card x={1400} y={310} w={620} h={95} tone="green" label="With vnodes (128 tokens each)" labelSize={24} at={cue(1, 0.1)} />
      {skewed.map((s, i) => (
        <Card
          key={s.label}
          x={520}
          y={s.y}
          w={620}
          h={110}
          variant="outline"
          tone={s.tone}
          icon={Server}
          label={s.label}
          labelSize={23}
          at={cue(0, 0.4 + i * 0.35)}
          badge={i === 2 ? { kind: 'warn', at: cue(0, 1.4) } : undefined}
        />
      ))}
      {balanced.map((b, i) => (
        <Card
          key={b.label}
          x={1400}
          y={b.y}
          w={620}
          h={110}
          variant="outline"
          tone="green"
          icon={Server}
          label={b.label}
          labelSize={23}
          at={cue(2, 0.1 + i * 0.2)}
          badge={{ kind: 'check', at: cue(2, 0.8) }}
        />
      ))}
      <Chip x={960} y={890} text="Law of large numbers · skew shrinks to a few percent" tone="green" at={cue(1, 1.6)} />
    </>
  );
};

// 5. Benefit 2: mixed hardware sizing (32-core 256 vnodes vs 16-core 128 vnodes).
const MixedHardware: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={520}
        y={500}
        w={580}
        h={230}
        tone="green"
        icon={Cpu}
        label="32-Core server"
        sub="256 virtual nodes · 2× keys"
        labelSize={28}
        at={cue(1, 0.2)}
        badge={{ kind: 'check', at: cue(3, 0.4) }}
      />
      <Card
        x={1400}
        y={500}
        w={580}
        h={230}
        variant="outline"
        tone="blue"
        icon={Cpu}
        label="16-Core server"
        sub="128 virtual nodes · 1× keys"
        labelSize={28}
        at={cue(2, 0.2)}
      />
      <Chip x={960} y={810} text="Bigger machine handles twice the keys" tone="teal" at={cue(3, 0.2)} />
    </>
  );
};

// 6. Benefit 3: smooth failure recovery across all survivors.
const SmoothRecovery: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[640, 540]} to={[1130, 390]} at={cue(1, 0.2)} tone="green" arrow label="Scattered arcs" packetEvery={20} packetDur={16} />
      <Link from={[640, 540]} to={[1130, 690]} at={cue(1, 0.4)} tone="green" arrow label="Scattered arcs" packetEvery={20} packetDur={16} />
      <Card
        x={420}
        y={540}
        w={440}
        h={180}
        tone="red"
        icon={Server}
        label="Server C crashes"
        sub="128 scattered arcs"
        labelSize={24}
        at={cue(0, 0.2)}
        downAt={cue(0, 1.0)}
        badge={{ kind: 'x', at: cue(0, 0.9) }}
      />
      <Card x={1380} y={390} w={500} h={150} variant="outline" tone="green" icon={Server} label="Server A (survivor)" sub="Takes even share" labelSize={23} at={cue(1, 0.3)} badge={{ kind: 'check', at: cue(2, 0.4) }} />
      <Card x={1380} y={690} w={500} h={150} variant="outline" tone="green" icon={Server} label="Server B (survivor)" sub="Takes even share" labelSize={23} at={cue(1, 0.5)} badge={{ kind: 'check', at: cue(2, 0.6) }} />
      <Chip x={960} y={890} text="No single-neighbor overload" tone="green" at={cue(2, 0.2)} />
    </>
  );
};

// 7. Parallel live rebalancing: new node pulls small token slices from every node in parallel.
const ParallelRebalance: FC = () => {
  const { cue } = useScene();
  const sources = [
    { y: 350, label: 'Server A', at: cue(3, 0.1) },
    { y: 540, label: 'Server B', at: cue(3, 0.3) },
    { y: 730, label: 'Server C', at: cue(3, 0.5) },
  ];
  return (
    <>
      {sources.map((s) => (
        <Link key={s.label} from={[600, s.y]} to={[1210, 540]} at={s.at} tone="green" arrow packetEvery={20} packetDur={18} />
      ))}
      {sources.map((s) => (
        <Card key={s.label} x={400} y={s.y} w={400} h={135} variant="outline" tone="blue" icon={Database} label={s.label} sub="Small token slices" labelSize={23} at={cue(0, 0.3)} />
      ))}
      <Card x={1460} y={540} w={480} h={190} tone="teal" icon={Server} label="New shard node" sub="Cassandra · sharded PostgreSQL" labelSize={24} at={cue(2, 0.2)} />
      <Chip x={960} y={900} text="Parallel chunks · never drains one hot server" tone="green" at={cue(4, 0.2)} />
    </>
  );
};

// 8. Bandwidth throttling protects live BookShelf checkouts.
const BandwidthThrottle: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[560, 420]} to={[760, 420]} at={cue(1, 0.2)} tone="amber" arrow packetEvery={24} packetDur={18} />
      <Link from={[1160, 420]} to={[1360, 420]} at={cue(1, 0.6)} tone="teal" arrow />
      <Link from={[780, 670]} to={[1140, 670]} at={cue(2, 0.2)} tone="green" arrow packetEvery={14} packetDur={14} />
      <Card x={380} y={420} w={360} h={150} variant="outline" tone="amber" icon={HardDrive} label="Rebalance stream" sub="Terabytes of rows" labelSize={22} at={cue(0, 0.3)} />
      <Card x={960} y={420} w={400} h={150} tone="amber" icon={Gauge} label="Bandwidth cap" sub="Throttled background rate" labelSize={23} at={cue(1, 0.3)} />
      <Card x={1540} y={420} w={360} h={150} variant="outline" tone="teal" icon={Server} label="New shard" sub="Steady background copy" labelSize={22} at={cue(1, 0.8)} />

      <Card x={560} y={670} w={440} h={150} tone="green" icon={ShoppingCart} label="Live checkouts" sub="BookShelf traffic" labelSize={23} at={cue(2, 0.1)} />
      <Card x={1360} y={670} w={440} h={150} variant="outline" tone="green" icon={ShieldCheck} label="Protected I/O" sub="Disks & NICs stay free" labelSize={23} at={cue(2, 0.6)} badge={{ kind: 'check', at: cue(2, 1.4) }} />
      <Chip x={960} y={880} text="Protect disk and network I/O" tone="green" at={cue(2, 1.0)} />
    </>
  );
};

// 9. Real Cassandra config (cassandra.yaml).
const CassandraConfig: FC = () => {
  const { cue } = useScene();
  const settings = [
    { y: 370, key: 'num_tokens: 128', sub: '128 virtual nodes per machine', at: cue(1, 0.1) },
    { y: 555, key: 'stream_throughput_outbound_megabits_per_sec: 200', sub: 'Local outbound cap (200 Mbps)', at: cue(2, 0.1) },
    { y: 740, key: 'inter_dc_stream_throughput_outbound_megabits_per_sec: 50', sub: 'Cross-datacenter cap (50 Mbps)', at: cue(3, 0.1) },
  ];
  return (
    <>
      {settings.map((s) => (
        <Link key={s.key} from={[600, 555]} to={[760, s.y]} at={s.at - 4} tone="teal" arrow />
      ))}
      <Card x={390} y={555} w={420} h={195} tone="teal" icon={FileCode2} label="conf/cassandra.yaml" sub="cluster_name: 'bookshelf-cluster'" labelSize={21} at={cue(0, 0.2)} />
      {settings.map((s) => (
        <Card key={s.key} x={1270} y={s.y} w={1000} h={135} variant="outline" tone="green" label={s.key} sub={s.sub} labelSize={18} at={s.at} />
      ))}
    </>
  );
};

// 10. Myth vs fact: extreme token counts (4,096) hurt.
const TooManyVnodes: FC = () => {
  const { cue } = useScene();
  const harms = [
    { x: 400, label: 'Bloats cluster metadata', icon: Layers, at: cue(1, 0.3) },
    { x: 960, label: 'Slows repair jobs', icon: Activity, at: cue(1, 1.6) },
    { x: 1520, label: 'Correlated dual-node failures', icon: TriangleAlert, at: cue(2, 0.2) },
  ];
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card x={960} y={348} w={760} h={100} variant="outline" tone="slate" label="“num_tokens: 4096 = perfect balance”" labelSize={24} at={cue(0, 0.3)} strikeAt={cue(1, 0.1)} />
      {harms.map((h) => (
        <Card key={h.label} x={h.x} y={585} w={480} h={160} variant="outline" tone="amber" icon={h.icon} label={h.label} labelSize={22} at={h.at} badge={{ kind: 'warn', at: h.at + 10 }} />
      ))}
      <Chip x={960} y={830} text="Recommended: moderate 16 to 128 tokens" tone="green" at={cue(3, 0.4)} />
    </>
  );
};

// 11. Operational mistakes: unthrottled peak moves & 5s hiccup.
const MistakesPremature: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 450, bad: 'Unthrottled during peak', fix: 'Spikes checkout p99 latency', icon: Gauge, at: cue(1, 0.2), xAt: cue(1, 1.0), fixAt: cue(1, 2.2) },
    { y: 690, bad: 'Auto-rebalance on 5s hiccup', fix: 'Copies 500 GB off rebooting node', icon: Clock, at: cue(2, 0.2), xAt: cue(2, 1.2), fixAt: cue(3, 0.2) },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[790, r.y]} to={[960, r.y]} at={r.fixAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.bad} x={510} y={r.y} w={560} h={165} variant="outline" tone="red" icon={r.icon} label={r.bad} labelSize={23} at={r.at} badge={{ kind: 'x', at: r.xAt }} />
      ))}
      {rows.map((r) => (
        <Card key={r.fix} x={1340} y={r.y} w={740} h={165} variant="outline" tone="amber" label={r.fix} labelSize={24} at={r.fixAt} />
      ))}
    </>
  );
};

// 12. Safe rebalancing checklist.
const SafeChecklist: FC = () => {
  const { cue } = useScene();
  const rules = [
    { y: 380, label: '1. Enforce streaming bandwidth caps', sub: 'Keep live checkout I/O protected', icon: Gauge, at: cue(1, 0.1) },
    { y: 565, label: '2. Generous delay or human check', sub: 'Wait before copying persistent shards', icon: Clock, at: cue(2, 0.1) },
    { y: 750, label: '3. Moderate token counts (< 1,000)', sub: 'Avoid metadata & repair bloat', icon: Network, at: cue(3, 0.1) },
  ];
  return (
    <>
      {rules.map((r) => (
        <Card key={r.label} x={960} y={r.y} w={960} h={135} variant="outline" tone="green" icon={r.icon} label={r.label} sub={r.sub} labelSize={25} at={r.at} badge={{ kind: 'check', at: r.at + 10 }} />
      ))}
    </>
  );
};

// 13. Close: Chapter 9 done, next Chapter 10 (10.1 Linearizability).
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['Vnodes smooth skew + weight hardware', 'Crash load spreads across survivors', 'Throttle & delay live rebalancing'];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.2 + i * 0.5), 10);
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
      <Card x={960} y={790} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 10.1 Linearizability and strong consistency" labelSize={25} at={cue(1, 0.6)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(1, 1.4)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: interleaved virtual nodes around a hash ring. */
const ThumbArt: FC = () => {
  const theme = useTheme();
  const cx = 1480;
  const cy = 540;
  const r = 195;
  const dots = [
    { deg: 0, tone: 'teal' as const, label: 'A#0' },
    { deg: 40, tone: 'blue' as const, label: 'B#0' },
    { deg: 80, tone: 'green' as const, label: 'C#0' },
    { deg: 120, tone: 'teal' as const, label: 'A#1' },
    { deg: 160, tone: 'blue' as const, label: 'B#1' },
    { deg: 200, tone: 'green' as const, label: 'C#1' },
    { deg: 240, tone: 'teal' as const, label: 'A#2' },
    { deg: 280, tone: 'blue' as const, label: 'B#2' },
    { deg: 320, tone: 'green' as const, label: 'C#2' },
  ];
  return (
    <>
      <svg style={{ position: 'absolute', inset: 0, overflow: 'visible' }} width={1920} height={1080}>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={alpha(theme.tones.teal, 50)} strokeWidth={8} />
      </svg>
      {dots.map((d) => (
        <RingNode key={d.label} cx={cx} cy={cy} r={r} deg={d.deg} label={d.label} tone={d.tone} at={-1} labelDist={66} />
      ))}
      <Chip x={cx} y={cy} text="128 vnodes" tone="teal" at={-1} size={24} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 9.3', title: 'Virtual nodes and ==rebalancing==', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 14.2 },
  { Scene: CrashCascade, still: 13.5 },
  { Scene: VnodesDefined, still: 17.5 },
  { Scene: EvenSpread, still: 15.0 },
  { Scene: MixedHardware, still: 15.5 },
  { Scene: SmoothRecovery, still: 11.2 },
  { Scene: ParallelRebalance, still: 16.0 },
  { Scene: BandwidthThrottle, still: 13.5 },
  { Scene: CassandraConfig, still: 13.5 },
  { Scene: TooManyVnodes, still: 19.5 },
  { Scene: MistakesPremature, still: 16.8 },
  { Scene: SafeChecklist, still: 13.8 },
  { Scene: Close, still: 11.8 },
];
