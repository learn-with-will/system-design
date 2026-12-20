// Scenes for lesson 7.1, "Vertical and horizontal scaling". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  ArrowUpCircle,
  BookOpen,
  Box,
  Check,
  Copy,
  Cpu,
  Database,
  GitFork,
  Globe,
  HardDrive,
  Layers,
  MemoryStick,
  Network,
  Search,
  Server,
  ShieldAlert,
  ShoppingCart,
  SlidersHorizontal,
} from 'lucide-react';
import type { FC } from 'react';
import { Bar, Card, Chip, Counter, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: holiday traffic pushes one API server to 95% CPU.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[340, 415]} to={[340, 495]} at={cue(1, 0.0)} tone="amber" arrow />
      <Link from={[530, 580]} to={[660, 580]} at={cue(1, 1.5)} tone="red" arrow packetEvery={8} packetDur={12} />
      <Link from={[1060, 520]} to={[1250, 420]} at={cue(2, 1.2)} tone="amber" arrow />
      <Link from={[1060, 640]} to={[1250, 740]} at={cue(3, 0.2)} tone="teal" arrow />
      <Chip x={340} y={375} text="Holiday traffic" tone="amber" at={cue(1, 0.0)} />
      <Card
        x={340}
        y={580}
        w={380}
        h={170}
        tone="teal"
        icon={Server}
        label="BookShelf API"
        sub="Single server · Catalog cache"
        labelSize={25}
        at={cue(0, 0.2)}
        alertAt={cue(1, 1.8)}
        badge={{ kind: 'warn', at: cue(1, 2.6) }}
      />
      <Counter
        x={860}
        y={580}
        from={20}
        to={95}
        suffix="%"
        appearAt={cue(1, 1.5)}
        at={cue(1, 1.8)}
        dur={40}
        label="CPU utilization"
        tone="red"
        w={400}
        size={104}
      />
      <Card
        x={1480}
        y={420}
        w={460}
        h={150}
        variant="outline"
        tone="amber"
        icon={ArrowUpCircle}
        label="One bigger machine"
        sub="Scale up"
        labelSize={24}
        at={cue(2, 1.4)}
      />
      <Card
        x={1480}
        y={740}
        w={460}
        h={150}
        variant="outline"
        tone="teal"
        icon={Server}
        label="Several normal machines"
        sub="Scale out side by side"
        labelSize={24}
        at={cue(3, 0.4)}
      />
    </>
  );
};

// 2. Vertical scaling upgrades one bigger server.
const VerticalScaling: FC = () => {
  const { cue } = useScene();
  const upgrades = [
    { x: 510, text: 'More CPU cores', icon: Cpu, at: cue(1, 1.4) },
    { x: 960, text: 'More RAM', icon: MemoryStick, at: cue(1, 2.2) },
    { x: 1410, text: 'Faster disks', icon: HardDrive, at: cue(1, 3.0) },
  ];
  return (
    <>
      {upgrades.map((u, i) => (
        <Link key={u.text} from={[u.x, 535]} to={[820 + i * 140, 445]} at={u.at - 2} tone="cyan" arrow />
      ))}
      <Card
        x={960}
        y={360}
        w={500}
        h={165}
        tone="blue"
        icon={Server}
        label="Single server"
        sub="App runs unchanged"
        labelSize={26}
        at={cue(0, 0.2)}
        badge={{ kind: 'check', at: cue(2, 0.8) }}
      />
      {upgrades.map((u) => (
        <Chip key={u.text} x={u.x} y={565} text={u.text} icon={u.icon} tone="cyan" at={u.at} />
      ))}
      <Card
        x={960}
        y={790}
        w={620}
        h={160}
        variant="outline"
        tone="amber"
        icon={ShieldAlert}
        label="Hard physical limit"
        sub="Hits hardware ceiling"
        labelSize={25}
        at={cue(3, 1.4)}
        alertAt={cue(3, 2.4)}
        badge={{ kind: 'warn', at: cue(3, 2.6) }}
      />
    </>
  );
};

// 3. Horizontal scaling spreads traffic across a pool of smaller servers.
const HorizontalScaling: FC = () => {
  const { cue } = useScene();
  const pool = [
    { x: 315, at: cue(1, 0.5) },
    { x: 745, at: cue(1, 1.2) },
    { x: 1175, at: cue(2, 0.2) },
    { x: 1605, at: cue(2, 0.8) },
  ];
  return (
    <>
      {pool.map((p) => (
        <Link key={p.x} from={[960, 415]} to={[p.x, 550]} at={p.at - 2} tone="teal" arrow packetAt={p.at} packetDur={14} />
      ))}
      <Card x={960} y={340} w={460} h={150} tone="cyan" icon={Globe} label="Incoming traffic" sub="Spread across pool" labelSize={26} at={cue(0, 0.2)} />
      {pool.map((p, i) => (
        <Card
          key={p.x}
          x={p.x}
          y={635}
          w={360}
          h={165}
          variant="outline"
          tone="teal"
          icon={Server}
          label={`API server ${i + 1}`}
          sub="Standard cloud node"
          labelSize={23}
          at={p.at}
        />
      ))}
      <Chip x={960} y={860} text="Linear expansion · No hardware ceiling" tone="green" at={cue(3, 0.3)} />
    </>
  );
};

// 4. Trade-offs compared: vertical vs horizontal scaling.
const TradeOffs: FC = () => {
  const { cue } = useScene();
  const leftRows = [
    { y: 400, label: 'Steep cost curve', tone: 'amber', at: cue(1, 0.2) },
    { y: 540, label: 'Slow resize or reboot', tone: 'amber', at: cue(2, 0.0) },
    { y: 680, label: 'One reboot = full outage', tone: 'red', at: cue(2, 0.9), badge: { kind: 'x' as const, at: cue(2, 1.8) } },
    { y: 820, label: 'App runs unchanged', tone: 'blue', at: cue(1, 0.6) },
  ] as const;
  const rightRows = [
    { y: 400, label: 'Linear cloud node cost', tone: 'green', at: cue(3, 0.2) },
    { y: 540, label: 'Auto-scales in minutes', tone: 'green', at: cue(3, 0.6) },
    { y: 680, label: 'One dead server barely felt', tone: 'green', at: cue(3, 1.5), badge: { kind: 'check' as const, at: cue(3, 2.2) } },
    { y: 820, label: 'No local user state', tone: 'cyan', at: cue(4, 0.2) },
  ] as const;
  return (
    <>
      <Chip x={520} y={285} text="Scale up (vertical)" tone="amber" at={cue(0, 0.2)} />
      <Chip x={1400} y={285} text="Scale out (horizontal)" tone="teal" at={cue(0, 0.2)} />
      {leftRows.map((r) => (
        <Card
          key={r.label}
          x={520}
          y={r.y}
          w={680}
          h={112}
          variant="outline"
          tone={r.tone}
          label={r.label}
          labelSize={23}
          at={r.at}
          badge={'badge' in r ? r.badge : undefined}
        />
      ))}
      {rightRows.map((r) => (
        <Card
          key={r.label}
          x={1400}
          y={r.y}
          w={680}
          h={112}
          variant="outline"
          tone={r.tone}
          label={r.label}
          labelSize={23}
          at={r.at}
          badge={'badge' in r ? r.badge : undefined}
        />
      ))}
    </>
  );
};

// 5. Elastic Kubernetes autoscaling (3 to 30 replicas at 70% CPU).
const KubernetesHpa: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[640, 440]} to={[840, 440]} at={cue(2, 0.1)} tone="amber" arrow />
      <Link from={[840, 730]} to={[1070, 730]} at={cue(3, 0.1)} tone="green" arrow />
      <Card
        x={430}
        y={440}
        w={420}
        h={170}
        tone="blue"
        icon={SlidersHorizontal}
        label="Kubernetes HPA"
        sub="Deployment: bookshelf-api"
        labelSize={25}
        at={cue(1, 0.0)}
      />
      <Label x={1230} y={375} caps size={22} tone="amber" at={cue(2, 0.1)}>
        Scale-out CPU target
      </Label>
      <Bar x={880} y={450} w={420} h={42} tone="amber" at={cue(2, 0.4)} dur={24} />
      <Chip x={1480} y={450} text="70% CPU" tone="amber" at={cue(2, 0.8)} />
      <Counter
        x={560}
        y={730}
        from={3}
        to={30}
        appearAt={cue(1, 0.8)}
        at={cue(2, 1.0)}
        dur={40}
        label="Replicas (min 3 → max 30)"
        tone="teal"
        w={560}
        size={96}
      />
      <Card
        x={1370}
        y={730}
        w={600}
        h={185}
        variant="outline"
        tone="green"
        icon={Layers}
        label="Elastic replica pool"
        sub="Breathing room before queuing spikes"
        labelSize={25}
        at={cue(3, 0.2)}
        badge={{ kind: 'check', at: cue(3, 1.4) }}
      />
    </>
  );
};

// 6. The vertical scaling myth vs reality.
const VerticalMyth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={280} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={375}
        w={860}
        h={110}
        variant="outline"
        tone="slate"
        label="“Vertical scaling is bad practice”"
        labelSize={26}
        at={cue(0, 0.4)}
        strikeAt={cue(2, 0.0)}
      />
      <Link from={[800, 635]} to={[1120, 635]} at={cue(5, 0.1)} tone="blue" arrow label="When needed" />
      <Card
        x={530}
        y={635}
        w={540}
        h={185}
        tone="teal"
        icon={Database}
        label="Scale up first"
        sub="Single DB · Years of simplicity"
        labelSize={26}
        at={cue(2, 0.5)}
        badge={{ kind: 'check', at: cue(3, 0.8) }}
      />
      <Card
        x={1390}
        y={635}
        w={540}
        h={185}
        variant="outline"
        tone="blue"
        icon={Server}
        label="Scale out later"
        sub="Fault tolerance · Outgrow one box"
        labelSize={26}
        at={cue(5, 0.3)}
      />
      <Chip x={530} y={855} text="Cheap & safe first" tone="green" at={cue(4, 0.2)} />
      <Chip x={1390} y={855} text="Resilient scale later" tone="blue" at={cue(5, 1.1)} />
    </>
  );
};

// 7. The AKF Scale Cube maps three orthogonal axes.
const ScaleCubeIntro: FC = () => {
  const { cue } = useScene();
  const axes = [
    { x: 420, label: 'X-axis', sub: 'Horizontal cloning', tone: 'blue', icon: Copy, at: cue(2, 1.7) },
    { x: 960, label: 'Y-axis', sub: 'Functional split', tone: 'green', icon: GitFork, at: cue(3, 0.1) },
    { x: 1500, label: 'Z-axis', sub: 'Data partitioning', tone: 'amber', icon: Database, at: cue(3, 1.7) },
  ] as const;
  return (
    <>
      {axes.map((a) => (
        <Link key={a.label} from={[960, 458]} to={[a.x, 642]} at={a.at - 3} tone={a.tone} arrow />
      ))}
      <Card
        x={960}
        y={380}
        w={640}
        h={155}
        icon={Box}
        label="AKF Scale Cube"
        sub="Abbott & Fisher · The Art of Scalability"
        labelSize={28}
        at={cue(1, 0.4)}
      />
      {axes.map((a) => (
        <Card
          key={a.label}
          x={a.x}
          y={730}
          w={440}
          h={175}
          variant="outline"
          tone={a.tone}
          icon={a.icon}
          label={a.label}
          sub={a.sub}
          labelSize={26}
          at={a.at}
        />
      ))}
    </>
  );
};

// 8. X-axis: horizontal cloning behind a traffic balancer.
const XAxisCloning: FC = () => {
  const { cue } = useScene();
  const clones = [
    { x: 315, at: cue(1, 0.2) },
    { x: 745, at: cue(1, 0.5) },
    { x: 1175, at: cue(1, 0.8) },
    { x: 1605, at: cue(1, 1.1) },
  ];
  return (
    <>
      {clones.map((c) => (
        <Link key={c.x} from={[960, 428]} to={[c.x, 567]} at={c.at} tone="blue" arrow packetAt={c.at + 4} packetDur={14} />
      ))}
      <Card
        x={960}
        y={355}
        w={480}
        h={145}
        tone="cyan"
        icon={Network}
        label="Traffic balancer"
        sub="4 or 40 identical copies"
        labelSize={26}
        at={cue(1, 1.6)}
      />
      {clones.map((c, i) => (
        <Card
          key={c.x}
          x={c.x}
          y={645}
          w={360}
          h={155}
          variant="outline"
          tone="blue"
          icon={Copy}
          label={`BookShelf #${i + 1}`}
          sub="Identical clone"
          labelSize={23}
          at={c.at}
        />
      ))}
      <Chip x={960} y={865} text="Cheap · Fast · Fixes compute bottlenecks" tone="green" at={cue(2, 0.4)} />
    </>
  );
};

// 9. Y-axis: functional split into independent services.
const YAxisSplit: FC = () => {
  const { cue } = useScene();
  const services = [
    { x: 420, label: 'Catalog', icon: BookOpen, at: cue(0, 2.2) },
    { x: 960, label: 'Checkout', icon: ShoppingCart, at: cue(1, 0.1) },
    { x: 1500, label: 'Search', icon: Search, at: cue(1, 0.9) },
  ];
  return (
    <>
      {services.map((s) => (
        <Link key={s.label} from={[960, 425]} to={[s.x, 575]} at={s.at - 2} tone="green" arrow />
      ))}
      <Card x={960} y={355} w={420} h={140} tone="teal" icon={Box} label="BookShelf" sub="Split by feature" labelSize={26} at={cue(0, 0.4)} />
      {services.map((s) => (
        <Card
          key={s.label}
          x={s.x}
          y={655}
          w={420}
          h={160}
          variant="outline"
          tone="green"
          icon={s.icon}
          label={s.label}
          sub="Independent service"
          labelSize={25}
          at={s.at}
        />
      ))}
      <Chip x={580} y={875} text="Independent feature scaling" tone="green" at={cue(2, 0.3)} />
      <Chip x={1340} y={875} text="Teams ship without collisions" tone="teal" at={cue(3, 0.3)} />
    </>
  );
};

// 10. Z-axis: data partitioning / sharding into isolated clusters.
const ZAxisSharding: FC = () => {
  const { cue } = useScene();
  const shards = [
    { x: 420, label: 'Shard A', at: cue(1, 1.3) },
    { x: 960, label: 'Shard B', at: cue(1, 1.8) },
    { x: 1500, label: 'Shard C', at: cue(1, 2.3) },
  ];
  return (
    <>
      {shards.map((s) => (
        <Link key={s.label} from={[960, 425]} to={[s.x, 575]} at={s.at - 2} tone="amber" arrow />
      ))}
      <Card x={960} y={355} w={480} h={140} tone="teal" icon={GitFork} label="Shard router" sub="By customer or region" labelSize={26} at={cue(1, 0.2)} />
      {shards.map((s) => (
        <Card
          key={s.label}
          x={s.x}
          y={655}
          w={420}
          h={160}
          variant="outline"
          tone="amber"
          icon={Database}
          label={s.label}
          sub="Isolated DB cluster"
          labelSize={25}
          at={s.at}
        />
      ))}
      <Chip x={580} y={875} text="Breaks storage & write ceilings" tone="amber" at={cue(2, 0.2)} />
      <Chip x={1360} y={875} text="Shrinks outage impact" tone="green" at={cue(2, 1.8)} />
    </>
  );
};

// 11. Adoption order: start with X, add Y when needed, save Z for Chapter 9.
const AdoptionOrder: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[600, 550]} to={[740, 550]} at={cue(1, 0.1)} tone="blue" arrow />
      <Link from={[1180, 550]} to={[1320, 550]} at={cue(2, 0.1)} tone="green" arrow />
      <Card
        x={380}
        y={550}
        w={440}
        h={210}
        tone="blue"
        icon={Copy}
        label="1. Start: X-axis"
        sub="Clone servers first"
        labelSize={25}
        at={cue(0, 0.2)}
        badge={{ kind: 'check', at: cue(0, 1.1) }}
      />
      <Card
        x={960}
        y={550}
        w={440}
        h={210}
        variant="outline"
        tone="green"
        icon={GitFork}
        label="2. Then: Y-axis"
        sub="Team size or feature scale"
        labelSize={25}
        at={cue(1, 0.3)}
      />
      <Card
        x={1540}
        y={550}
        w={440}
        h={210}
        variant="outline"
        tone="amber"
        icon={Database}
        label="3. Last: Z-axis"
        sub="Single DB ceiling · Chapter 9"
        labelSize={25}
        at={cue(2, 0.4)}
      />
      <Chip x={960} y={810} text="Start simple · Split only when demanded" tone="teal" at={cue(2, 1.8)} />
    </>
  );
};

// 12. Common scaling mistakes to avoid.
const Mistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 390, bad: 'Premature Y or Z split', fix: 'Network hops & distributed bugs', at: cue(1, 0.2), xAt: cue(2, 0.2), fixAt: cue(2, 0.6) },
    { y: 590, bad: 'One 64-core API box', fix: 'Hardware reboot = full downtime', at: cue(3, 0.2), xAt: cue(4, 0.2), fixAt: cue(4, 0.5) },
    { y: 790, bad: '5 servers + local state', fix: 'Breaks logins and carts', at: cue(5, 0.2), xAt: cue(5, 1.4), fixAt: cue(6, 0.2) },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[790, r.y]} to={[1000, r.y]} at={r.fixAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.bad} x={510} y={r.y} w={560} h={135} variant="outline" tone="red" label={r.bad} labelSize={23} at={r.at} badge={{ kind: 'x', at: r.xAt }} />
      ))}
      {rows.map((r) => (
        <Card key={r.fix} x={1350} y={r.y} w={700} h={135} variant="outline" tone="amber" label={r.fix} labelSize={23} at={r.fixAt} />
      ))}
    </>
  );
};

// 13. Close: recap + next lesson 7.2.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['Scale up: simple · Scale out: resilient', 'X cloning · Y services · Z shards', 'No local state before scaling out'];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.2 + i * 0.55), 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 410,
              top: 325 + i * 92,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 33,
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
      <Card x={960} y={790} w={1140} h={140} variant="outline" icon={ArrowRight} label="Next · 7.2 Stateless services and session storage" labelSize={25} at={cue(1, 0.4)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(1, 1.0)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: the three AKF Scale Cube axes stacked on the right. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1500, 345]} to={[1500, 465]} at={-1} tone="slate" arrow />
    <Link from={[1500, 615]} to={[1500, 735]} at={-1} tone="slate" arrow />
    <Card x={1500} y={270} w={450} h={150} tone="blue" icon={Copy} label="X-axis · Cloning" sub="Identical server pool" labelSize={24} at={-1} />
    <Card x={1500} y={540} w={450} h={150} tone="green" icon={GitFork} label="Y-axis · Services" sub="Split by feature" labelSize={24} at={-1} />
    <Card x={1500} y={810} w={450} h={150} tone="amber" icon={Database} label="Z-axis · Shards" sub="Partition by data" labelSize={24} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 7.1', title: 'Vertical vs ==horizontal== scaling', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 13.0 },
  { Scene: VerticalScaling, still: 12.6 },
  { Scene: HorizontalScaling, still: 13.5 },
  { Scene: TradeOffs, still: 15.0 },
  { Scene: KubernetesHpa, still: 16.0 },
  { Scene: VerticalMyth, still: 16.5 },
  { Scene: ScaleCubeIntro, still: 13.8 },
  { Scene: XAxisCloning, still: 11.2 },
  { Scene: YAxisSplit, still: 12.0 },
  { Scene: ZAxisSharding, still: 11.8 },
  { Scene: AdoptionOrder, still: 11.8 },
  { Scene: Mistakes, still: 21.5 },
  { Scene: Close, still: 9.8 },
];
