// Scenes for lesson 7.4, "Load balancing algorithms". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  ArrowRight,
  Building2,
  Check,
  Cpu,
  Gauge,
  Globe,
  Hash,
  Layers,
  Network,
  Route,
  Scale,
  Server,
  Shuffle,
  Split,
  Users,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Bar, Card, Chip, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: wrong algorithm overloads one struggling server while three sit half idle.
const Hook: FC = () => {
  const { cue } = useScene();
  const servers = [
    { y: 300, label: 'API server 1', sub: 'Struggling · Overloaded', tone: 'amber' as const, hot: true, delay: 0.2 },
    { y: 455, label: 'API server 2', sub: 'Healthy · Half idle', tone: 'green' as const, hot: false, delay: 0.45 },
    { y: 610, label: 'API server 3', sub: 'Healthy · Half idle', tone: 'green' as const, hot: false, delay: 0.7 },
    { y: 765, label: 'API server 4', sub: 'Healthy · Half idle', tone: 'green' as const, hot: false, delay: 0.95 },
  ];
  return (
    <>
      <Link from={[410, 530]} to={[565, 530]} at={cue(0, 0.3)} tone="cyan" arrow packetEvery={14} packetDur={12} />
      {servers.map((s) => (
        <Link
          key={s.label}
          from={[1005, 530]}
          to={[1245, s.y]}
          at={cue(1, s.delay)}
          tone={s.hot ? 'red' : 'slate'}
          dashed={!s.hot}
          arrow={s.hot}
          packetEvery={s.hot ? 9 : undefined}
          packetDur={10}
        />
      ))}
      <Card x={245} y={530} w={330} h={165} tone="cyan" icon={Users} label="BookShelf request" sub="Incoming traffic" labelSize={22} at={cue(0, 0.1)} />
      <Card
        x={785}
        y={530}
        w={440}
        h={180}
        tone="teal"
        icon={Network}
        label="Load balancer"
        sub="Wrong routing policy"
        labelSize={24}
        at={cue(0, 0.5)}
      />
      {servers.map((s) => (
        <Card
          key={s.label}
          x={1490}
          y={s.y}
          w={490}
          h={122}
          variant="outline"
          tone={s.tone}
          icon={Server}
          label={s.label}
          sub={s.sub}
          labelSize={22}
          at={cue(1, s.delay)}
          alertAt={s.hot ? cue(2, 0.3) : undefined}
          downAt={!s.hot ? cue(3, 0.3) : undefined}
          badge={s.hot ? { kind: 'x', at: cue(2, 0.9) } : undefined}
        />
      ))}
      <Chip x={785} y={850} text="Hardware & request durations decide" tone="teal" size={23} at={cue(4, 0.1)} />
    </>
  );
};

// 2. Round Robin: cycles through identical servers in fixed order A -> B -> C -> A.
const RoundRobin: FC = () => {
  const { cue } = useScene();
  const targets = [
    { y: 325, label: 'Server A', sub: 'Req 1, Req 4', tone: 'teal' as const, at: cue(0, 0.4), pkt: cue(0, 0.8) },
    { y: 505, label: 'Server B', sub: 'Req 2', tone: 'cyan' as const, at: cue(0, 1.1), pkt: cue(0, 1.5) },
    { y: 685, label: 'Server C', sub: 'Req 3', tone: 'blue' as const, at: cue(0, 1.8), pkt: cue(0, 2.2) },
  ];
  return (
    <>
      {targets.map((t) => (
        <Link key={t.label} from={[705, 505]} to={[1165, t.y]} at={t.at} tone={t.tone} arrow packetEvery={22} packetDur={14} />
      ))}
      <Card
        x={475}
        y={505}
        w={460}
        h={190}
        tone="teal"
        icon={Route}
        label="Round Robin"
        sub="Fixed order: A → B → C → A"
        labelSize={25}
        at={cue(0, 0.1)}
      />
      {targets.map((t) => (
        <Card
          key={t.label}
          x={1410}
          y={t.y}
          w={490}
          h={140}
          variant="outline"
          tone={t.tone}
          icon={Server}
          label={t.label}
          sub={t.sub}
          labelSize={24}
          at={t.at}
        />
      ))}
      <Chip x={960} y={860} text="Identical servers · Fast uniform requests" tone="green" at={cue(1, 0.3)} />
    </>
  );
};

// 3. Weighted Round Robin: proportional requests by server capacity.
const WeightedRoundRobin: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[700, 465]} to={[1095, 370]} at={cue(1, 0.2)} tone="teal" arrow label="2× requests" labelSide="above" packetEvery={10} packetDur={10} />
      <Link from={[700, 545]} to={[1095, 640]} at={cue(2, 0.2)} tone="blue" arrow label="1× requests" labelSide="below" packetEvery={20} packetDur={10} />

      <Card
        x={465}
        y={505}
        w={470}
        h={190}
        tone="cyan"
        icon={Scale}
        label="Weighted Round Robin"
        sub="Assign weight by capacity"
        labelSize={23}
        at={cue(0, 0.1)}
      />
      <Card
        x={1375}
        y={370}
        w={560}
        h={175}
        tone="teal"
        icon={Cpu}
        label="16-core server"
        sub="Weight 2 · Double traffic share"
        labelSize={25}
        at={cue(1, 0.3)}
        badge={{ kind: 'check', at: cue(1, 1.4) }}
      />
      <Card
        x={1375}
        y={640}
        w={480}
        h={150}
        variant="outline"
        tone="blue"
        icon={Server}
        label="8-core server"
        sub="Weight 1 · Baseline share"
        labelSize={23}
        at={cue(2, 0.3)}
      />
      <Chip x={960} y={855} text="Mixed server sizes · Uniform requests" tone="teal" at={cue(2, 1.2)} />
    </>
  );
};

// 4. Where Round Robin breaks: ignores current load on slow requests.
const RoundRobinBreaks: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[685, 470]} to={[1085, 340]} at={cue(3, 0.1)} tone="red" arrow label="Req 4 → still routed here" labelSide="above" packetEvery={10} packetDur={10} />
      <Link from={[685, 515]} to={[1085, 525]} at={cue(2, 0.1)} tone="green" arrow />
      <Link from={[685, 560]} to={[1085, 710]} at={cue(2, 0.3)} tone="green" arrow />

      <Card
        x={455}
        y={515}
        w={460}
        h={185}
        variant="outline"
        tone="amber"
        icon={Route}
        label="Plain Round Robin"
        sub="Ignores active load"
        labelSize={24}
        at={cue(0, 0.1)}
      />
      <Card
        x={1370}
        y={340}
        w={570}
        h={145}
        variant="outline"
        tone="amber"
        icon={Server}
        label="Server A · Req 1 & Req 4"
        sub="Stuck on 4s PDF export"
        labelSize={22}
        at={cue(1, 0.1)}
        alertAt={cue(1, 0.8)}
        badge={{ kind: 'x', at: cue(3, 0.8) }}
      />
      <Card
        x={1370}
        y={525}
        w={570}
        h={130}
        variant="outline"
        tone="green"
        icon={Server}
        label="Server B · Req 2"
        sub="5 ms cached book view"
        labelSize={22}
        at={cue(2, 0.2)}
      />
      <Card
        x={1370}
        y={710}
        w={570}
        h={130}
        variant="outline"
        tone="green"
        icon={Server}
        label="Server C · Req 3"
        sub="5 ms cached book view"
        labelSize={22}
        at={cue(2, 0.4)}
      />
      <Chip x={960} y={865} text="Slow exports stall Server A while B & C finish fast" tone="amber" size={24} at={cue(3, 1.4)} />
    </>
  );
};

// 5. Least Connections: inspects live active connection bars and routes to Server B (3).
const LeastConnections: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[530, 490]} to={[710, 345]} at={cue(2, 0.1)} tone="slate" dashed />
      <Link from={[530, 535]} to={[710, 535]} at={cue(3, 0.2)} tone="green" arrow packetEvery={12} packetDur={12} />
      <Link from={[530, 580]} to={[710, 725]} at={cue(2, 0.5)} tone="slate" dashed />

      <Card
        x={335}
        y={535}
        w={390}
        h={185}
        tone="teal"
        icon={Gauge}
        label="Least Connections"
        sub="Tracks active work now"
        labelSize={23}
        at={cue(0, 0.1)}
      />

      <Card x={890} y={345} w={360} h={135} variant="outline" tone="amber" icon={Server} label="Server A" sub="Busy" labelSize={23} at={cue(2, 0.1)} />
      <Bar x={1125} y={345} w={450} h={38} tone="amber" at={cue(2, 0.2)} dur={22} />
      <Label x={1695} y={345} w={220} size={26} font="mono" tone="amber" at={cue(2, 0.4)}>
        14 active
      </Label>

      <Card
        x={890}
        y={535}
        w={360}
        h={135}
        tone="green"
        icon={Server}
        label="Server B"
        sub="Fewest active"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 1.4) }}
      />
      <Bar x={1125} y={535} w={98} h={38} tone="green" at={cue(3, 0.2)} dur={18} />
      <Label x={1325} y={535} w={180} size={26} font="mono" tone="green" at={cue(3, 0.4)}>
        3 active
      </Label>
      <Chip x={1610} y={535} text="Next request" tone="green" size={23} at={cue(3, 1.2)} />

      <Card x={890} y={725} w={360} h={135} variant="outline" tone="blue" icon={Server} label="Server C" sub="Busy" labelSize={23} at={cue(2, 0.5)} />
      <Bar x={1125} y={725} w={355} h={38} tone="blue" at={cue(2, 0.6)} dur={22} />
      <Label x={1595} y={725} w={220} size={26} font="mono" tone="blue" at={cue(2, 0.8)}>
        11 active
      </Label>
    </>
  );
};

// 6. Weighted Least Connections: combines active connection counts with server weights.
const WeightedLeastConnections: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[495, 395]} to={[655, 480]} at={cue(0, 0.5)} tone="blue" arrow />
      <Link from={[495, 625]} to={[655, 540]} at={cue(0, 0.7)} tone="cyan" arrow />
      <Link from={[1125, 480]} to={[1285, 395]} at={cue(1, 0.2)} tone="green" arrow packetEvery={12} packetDur={12} />
      <Link from={[1125, 540]} to={[1285, 625]} at={cue(1, 0.5)} tone="blue" arrow packetEvery={22} packetDur={12} />

      <Card x={305} y={395} w={380} h={150} variant="outline" tone="blue" icon={Activity} label="Active connections" sub="Live request count" labelSize={22} at={cue(0, 0.1)} />
      <Card x={305} y={625} w={380} h={150} variant="outline" tone="cyan" icon={Scale} label="Server weights" sub="Capacity ratio" labelSize={22} at={cue(0, 0.3)} />
      <Card
        x={890}
        y={510}
        w={470}
        h={195}
        tone="teal"
        icon={Gauge}
        label="Weighted Least Conn"
        sub="Live load + capacity weights"
        labelSize={23}
        at={cue(0, 0.6)}
      />
      <Card
        x={1550}
        y={395}
        w={530}
        h={165}
        tone="green"
        icon={Cpu}
        label="16-core server"
        sub="Proportionally more open connections"
        labelSize={23}
        at={cue(1, 0.3)}
        badge={{ kind: 'check', at: cue(1, 1.4) }}
      />
      <Card
        x={1550}
        y={625}
        w={530}
        h={150}
        variant="outline"
        tone="blue"
        icon={Server}
        label="8-core server"
        sub="Fewer open connections"
        labelSize={23}
        at={cue(1, 0.6)}
      />
      <Chip x={960} y={850} text="Mixed server sizes + Varied request durations" tone="teal" at={cue(2, 0.2)} />
    </>
  );
};

// 7. IP Hash: deterministic mapping from client IP to backend server for local caching.
const IpHash: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[455, 510]} to={[615, 510]} at={cue(0, 0.3)} tone="cyan" arrow packetEvery={14} packetDur={12} />
      <Link from={[1085, 470]} to={[1295, 340]} at={cue(0, 0.9)} tone="slate" dashed />
      <Link from={[1085, 510]} to={[1295, 510]} at={cue(0, 1.1)} tone="green" arrow packetEvery={14} packetDur={12} />
      <Link from={[1085, 550]} to={[1295, 680]} at={cue(0, 1.3)} tone="slate" dashed />

      <Card x={290} y={510} w={330} h={165} tone="cyan" icon={Users} label="Client IP" sub="Distinct user addresses" labelSize={23} at={cue(0, 0.1)} />
      <Card
        x={850}
        y={510}
        w={470}
        h={180}
        variant="outline"
        tone="teal"
        icon={Hash}
        label="hash(client_ip) mod N"
        sub="Same IP → same server"
        labelSize={23}
        at={cue(0, 0.5)}
      />
      <Card x={1540} y={340} w={490} h={130} variant="outline" tone="slate" icon={Server} label="Server A" sub="Other client IPs" labelSize={22} at={cue(0, 0.9)} />
      <Card
        x={1540}
        y={510}
        w={490}
        h={145}
        tone="green"
        icon={Server}
        label="Server B · Pinned"
        sub="Local in-memory cache"
        labelSize={23}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(1, 0.9) }}
      />
      <Card x={1540} y={680} w={490} h={130} variant="outline" tone="slate" icon={Server} label="Server C" sub="Other client IPs" labelSize={22} at={cue(0, 1.3)} />
      <Chip x={960} y={855} text="Simple affinity · Risky behind shared networks" tone="amber" at={cue(2, 0.1)} />
    </>
  );
};

// 8. Myth vs reality: shared NAT dumps thousands of users onto one server.
const IpHashNatTrap: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={248} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={332}
        w={1220}
        h={104}
        variant="outline"
        tone="slate"
        label="“IP Hash spreads traffic evenly across all users automatically”"
        labelSize={23}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.2)}
      />

      <Link from={[485, 650]} to={[645, 650]} at={cue(2, 0.1)} tone="amber" arrow packetEvery={10} packetDur={10} />
      <Link from={[1045, 625]} to={[1275, 515]} at={cue(3, 0.1)} tone="red" arrow packetEvery={8} packetDur={10} />
      <Link from={[1045, 655]} to={[1275, 675]} at={cue(3, 0.3)} tone="slate" dashed />
      <Link from={[1045, 685]} to={[1275, 835]} at={cue(3, 0.4)} tone="slate" dashed />

      <Card
        x={290}
        y={650}
        w={390}
        h={175}
        variant="outline"
        tone="amber"
        icon={Building2}
        label="Office · Campus · Carrier"
        sub="Thousands of readers"
        labelSize={21}
        at={cue(1, 0.4)}
      />
      <Card
        x={845}
        y={650}
        w={400}
        h={175}
        tone="amber"
        icon={Globe}
        label="One public NAT IP"
        sub="Single hash output"
        labelSize={23}
        at={cue(2, 0.2)}
      />
      <Card
        x={1520}
        y={515}
        w={490}
        h={128}
        tone="blue"
        icon={Server}
        label="Server A · Hotspot"
        sub="All shared-NAT users dumped here"
        labelSize={21}
        at={cue(3, 0.1)}
        alertAt={cue(3, 0.3)}
        badge={{ kind: 'x', at: cue(3, 1.0) }}
      />
      <Card x={1520} y={675} w={490} h={118} variant="outline" tone="slate" icon={Server} label="Server B" sub="Sits idle" labelSize={21} at={cue(3, 0.3)} downAt={cue(3, 0.6)} />
      <Card x={1520} y={835} w={490} h={118} variant="outline" tone="slate" icon={Server} label="Server C" sub="Sits idle" labelSize={21} at={cue(3, 0.4)} downAt={cue(3, 0.6)} />
    </>
  );
};

// 9. Power of Two Random Choices: sample 2 of 500 servers and pick the less busy one.
const PowerOfTwo: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[475, 520]} to={[635, 520]} at={cue(2, 0.1)} tone="cyan" arrow packetEvery={14} packetDur={12} />
      <Link from={[1065, 485]} to={[1280, 390]} at={cue(2, 0.6)} tone="amber" dashed />
      <Link from={[1065, 555]} to={[1280, 650]} at={cue(3, 0.2)} tone="green" arrow packetEvery={12} packetDur={12} />

      <Card x={290} y={520} w={370} h={180} tone="slate" icon={Layers} label="500-server fleet" sub="Multiple load balancers" labelSize={23} at={cue(0, 0.1)} />
      <Card
        x={850}
        y={520}
        w={430}
        h={190}
        tone="teal"
        icon={Shuffle}
        label="Pick 2 at random"
        sub="Compare active counts"
        labelSize={24}
        at={cue(2, 0.2)}
      />
      <Card
        x={1525}
        y={390}
        w={490}
        h={155}
        variant="outline"
        tone="amber"
        icon={Server}
        label="Random server 1"
        sub="11 active connections"
        labelSize={23}
        at={cue(2, 0.7)}
      />
      <Card
        x={1525}
        y={650}
        w={490}
        h={165}
        tone="green"
        icon={Server}
        label="Random server 2"
        sub="3 active · Route here"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.9) }}
      />
      <Chip x={960} y={860} text="Routes to whichever of the 2 has fewer active connections" tone="teal" size={23} at={cue(3, 1.2)} />
    </>
  );
};

// 10. Why Power of Two works: matches full 500-server scan with nearly zero coordination.
const WhyPowerOfTwoWorks: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={490}
        w={670}
        h={270}
        variant="outline"
        tone="amber"
        icon={Activity}
        label="Scan all 500 servers"
        sub="Expensive global count tracking across balancers"
        labelSize={25}
        at={cue(0, 0.2)}
        warnAt={cue(1, 0.2)}
      />
      <Card
        x={1385}
        y={490}
        w={670}
        h={270}
        variant="outline"
        tone="teal"
        icon={Shuffle}
        label="Compare 2 random servers"
        sub="Nearly identical load · Zero coordination cost"
        labelSize={25}
        at={cue(0, 0.7)}
        badge={{ kind: 'check', at: cue(2, 0.2) }}
      />
      <Chip x={590} y={785} text="NGINX (random two least_conn) · Envoy" tone="cyan" size={23} at={cue(3, 0.2)} />
      <Chip x={1415} y={785} text="High-scale distributed fleets" tone="green" size={23} at={cue(3, 0.8)} />
    </>
  );
};

// 11. Choosing the right algorithm: 2x2 workload decision grid.
const ChoosingAlgorithm: FC = () => {
  const { cue } = useScene();
  const cards = [
    { x: 545, y: 405, label: 'Round Robin', sub: 'Identical servers · Fast uniform requests', tone: 'cyan' as const, variant: 'outline' as const, icon: Route, at: cue(1, 0.1) },
    { x: 1375, y: 405, label: 'Weighted Round Robin', sub: 'Mixed server sizes · Uniform requests', tone: 'blue' as const, variant: 'outline' as const, icon: Scale, at: cue(1, 1.8) },
    { x: 545, y: 665, label: 'Least Connections (+ Weighted)', sub: 'Varied durations · Live load aware', tone: 'green' as const, variant: 'outline' as const, icon: Gauge, at: cue(2, 0.1) },
    { x: 1375, y: 665, label: 'Power of Two Choices', sub: 'High-scale distributed fleets · Weighted', tone: 'teal' as const, variant: 'solid' as const, icon: Shuffle, at: cue(3, 0.3) },
  ];
  return (
    <>
      {cards.map((c) => (
        <Card
          key={c.label}
          x={c.x}
          y={c.y}
          w={740}
          h={205}
          variant={c.variant}
          tone={c.tone}
          icon={c.icon}
          label={c.label}
          sub={c.sub}
          labelSize={24}
          at={c.at}
        />
      ))}
      <Chip x={960} y={865} text="Match algorithm to server sizes & duration variance" tone="slate" size={24} at={cue(0, 0.2)} />
    </>
  );
};

// 12. Common routing mistakes to avoid.
const CommonMistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 390, bad: 'Plain Round Robin (100× variance)', fix: 'Switch to Least Connections', at: cue(1, 0.2), xAt: cue(1, 2.0), fixAt: cue(2, 0.1) },
    { y: 590, bad: 'IP Hash behind shared NAT', fix: 'Avoid single-node hotspots', at: cue(3, 0.1), xAt: cue(3, 1.2), fixAt: cue(3, 1.7) },
    { y: 790, bad: 'Equal weights (4-core + 16-core)', fix: 'Adjust weights by server capacity', at: cue(4, 0.1), xAt: cue(4, 1.6), fixAt: cue(4, 2.2) },
  ];
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[840, r.y]} to={[1000, r.y]} at={r.fixAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.bad} x={515} y={r.y} w={650} h={135} variant="outline" tone="red" label={r.bad} labelSize={22} at={r.at} badge={{ kind: 'x', at: r.xAt }} />
      ))}
      {rows.map((r) => (
        <Card key={r.fix} x={1360} y={r.y} w={720} h={135} variant="outline" tone="green" label={r.fix} labelSize={22} at={r.fixAt} />
      ))}
    </>
  );
};

// 13. Close: recap and next lesson (7.5 Reverse proxies, TLS termination and health checks).
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Round Robin & Weighted: uniform requests',
    'Least Connections: varied durations',
    'Power of Two: large distributed fleets',
  ];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.3 + i * 0.7), 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 360,
              top: 330 + i * 94,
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
            <span style={{ width: 50, height: 50, borderRadius: 50, background: theme.tones.green, color: '#04131a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Check size={32} strokeWidth={3.2} />
            </span>
            {r}
          </div>
        );
      })}
      <Card
        x={960}
        y={785}
        w={1280}
        h={140}
        variant="outline"
        icon={ArrowRight}
        label="Next · 7.5 Reverse proxies, TLS termination & health checks"
        labelSize={23}
        at={cue(1, 0.3)}
      />
      <Label x={960} y={930} size={26} font="mono" tone="slate" at={cue(2, 0.2)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: load balancer picking between Round Robin, Least Connections, and Power of Two. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1440, 295]} to={[1355, 465]} at={-1} tone="cyan" arrow />
    <Link from={[1600, 295]} to={[1685, 465]} at={-1} tone="blue" arrow />
    <Link from={[1355, 620]} to={[1440, 760]} at={-1} tone="cyan" arrow />
    <Link from={[1685, 620]} to={[1600, 760]} at={-1} tone="blue" arrow />
    <Card x={1520} y={230} w={460} h={135} tone="teal" icon={Split} label="Load balancer" sub="Smart routing policy" labelSize={25} at={-1} />
    <Card x={1355} y={545} w={275} h={155} variant="outline" tone="cyan" icon={Route} label="Round Robin" sub="Fixed & weighted" labelSize={22} at={-1} />
    <Card x={1685} y={545} w={275} h={155} variant="outline" tone="blue" icon={Gauge} label="Least Conn" sub="Live load aware" labelSize={22} at={-1} />
    <Card
      x={1520}
      y={830}
      w={460}
      h={135}
      tone="green"
      icon={Zap}
      label="Power of Two"
      sub="Scales to 500 servers"
      labelSize={25}
      at={-1}
      badge={{ kind: 'check', at: 0 }}
    />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 7.4', title: '==Load balancing== algorithms', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 14.5 },
  { Scene: RoundRobin, still: 10.6 },
  { Scene: WeightedRoundRobin, still: 10.4 },
  { Scene: RoundRobinBreaks, still: 13.0 },
  { Scene: LeastConnections, still: 13.4 },
  { Scene: WeightedLeastConnections, still: 12.2 },
  { Scene: IpHash, still: 11.8 },
  { Scene: IpHashNatTrap, still: 17.0 },
  { Scene: PowerOfTwo, still: 13.8 },
  { Scene: WhyPowerOfTwoWorks, still: 12.4 },
  { Scene: ChoosingAlgorithm, still: 13.5 },
  { Scene: CommonMistakes, still: 14.4 },
  { Scene: Close, still: 11.7 },
];
