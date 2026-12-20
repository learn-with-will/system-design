// Scenes for lesson 7.3, "Load balancers: Layer 4 and Layer 7". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  ArrowRight,
  Check,
  Cpu,
  Database,
  Globe,
  Layers,
  Lock,
  Network,
  Route,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Split,
  TriangleAlert,
  Users,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: four private stateless servers behind one public entry point, skipping a crashed server.
const Hook: FC = () => {
  const { cue } = useScene();
  const servers = [
    { y: 315, label: '10.0.1.11', sub: 'Healthy · ready', tone: 'green' as const, crash: false, delay: 0.2 },
    { y: 465, label: '10.0.1.12', sub: 'Crashed · skip', tone: 'amber' as const, crash: true, delay: 0.5 },
    { y: 615, label: 'API server', sub: 'Private IP · healthy', tone: 'green' as const, crash: false, delay: 0.8 },
    { y: 765, label: '10.0.1.14', sub: 'Healthy · ready', tone: 'green' as const, crash: false, delay: 1.1 },
  ];
  return (
    <>
      <Link from={[435, 540]} to={[585, 540]} at={cue(0, 0.5)} tone="cyan" arrow />
      {servers.map((s) => (
        <Link
          key={s.label}
          from={[1015, 540]}
          to={[1240, s.y]}
          at={cue(1, s.delay)}
          tone={s.crash ? 'red' : 'green'}
          dashed={s.crash}
          arrow={!s.crash}
        />
      ))}
      <Card x={265} y={540} w={340} h={165} tone="cyan" icon={Users} label="Readers" sub="Public internet" labelSize={24} at={cue(0, 0.1)} />
      <Card
        x={800}
        y={540}
        w={430}
        h={180}
        variant="outline"
        tone="teal"
        icon={Globe}
        label="One public entry point"
        sub="Hides private IPs"
        labelSize={23}
        at={cue(0, 0.6)}
      />
      {servers.map((s) => (
        <Card
          key={s.label}
          x={1470}
          y={s.y}
          w={460}
          h={118}
          variant="outline"
          tone={s.tone}
          icon={Server}
          label={s.label}
          sub={s.sub}
          labelSize={22}
          at={cue(1, s.delay)}
          alertAt={s.crash ? cue(2, 0.3) : undefined}
          downAt={s.crash ? cue(2, 0.5) : undefined}
          badge={s.crash ? { kind: 'x', at: cue(2, 1.0) } : undefined}
        />
      ))}
    </>
  );
};

// 2. What a load balancer does: one public domain hiding private server IPs.
const LoadBalancerRole: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[390, 500]} to={[725, 500]} at={cue(0, 0.4)} tone="cyan" arrow label="api.bookshelf.example" packetEvery={16} packetDur={14} />
      <Link from={[1145, 470]} to={[1390, 380]} at={cue(1, 0.2)} tone="green" arrow packetEvery={14} packetDur={14} />
      <Link from={[1145, 530]} to={[1390, 620]} at={cue(1, 0.5)} tone="green" arrow packetEvery={14} packetDur={14} />
      <Card x={235} y={500} w={310} h={165} tone="cyan" icon={Users} label="Readers" sub="Know public domain only" labelSize={23} at={cue(0, 0.1)} />
      <Card
        x={935}
        y={500}
        w={420}
        h={185}
        tone="teal"
        icon={Network}
        label="Load balancer"
        sub="One public entry point"
        labelSize={25}
        at={cue(0, 0.5)}
      />
      <Card
        x={1590}
        y={380}
        w={400}
        h={145}
        variant="outline"
        tone="green"
        icon={Server}
        label="App server 1"
        sub="Private IP · Healthy"
        labelSize={23}
        at={cue(1, 0.3)}
        badge={{ kind: 'check', at: cue(1, 1.2) }}
      />
      <Card
        x={1590}
        y={620}
        w={400}
        h={145}
        variant="outline"
        tone="green"
        icon={Server}
        label="App server 2"
        sub="Private IP · Healthy"
        labelSize={23}
        at={cue(1, 0.6)}
        badge={{ kind: 'check', at: cue(1, 1.5) }}
      />
      <Chip x={960} y={830} text="Hides private server IPs · Skips crashed machines" tone="teal" at={cue(2, 0.3)} />
    </>
  );
};

// 3. Avoiding a single point of failure.
const SinglePointOfFailure: FC = () => {
  const { cue } = useScene();
  const pool = [
    { x: 1380, y: 410, label: 'App server 1' },
    { x: 1690, y: 410, label: 'App server 2' },
    { x: 1380, y: 610, label: 'App server 3' },
    { x: 1690, y: 610, label: 'App server 4' },
  ];
  return (
    <>
      <Link from={[435, 510]} to={[635, 510]} at={cue(0, 0.2)} tone="red" arrow />
      <Link from={[1065, 480]} to={[1230, 410]} at={cue(1, 0.2)} tone="red" dashed />
      <Link from={[1065, 540]} to={[1230, 610]} at={cue(1, 0.2)} tone="red" dashed />
      <Card x={275} y={510} w={320} h={165} tone="cyan" icon={Users} label="Readers" sub="Blocked traffic" labelSize={23} at={cue(0, 0.1)} />
      <Card
        x={850}
        y={510}
        w={430}
        h={185}
        variant="outline"
        tone="teal"
        icon={ShieldAlert}
        label="Single load balancer"
        sub="Single point of failure"
        labelSize={24}
        at={cue(0, 0.4)}
        alertAt={cue(0, 1.8)}
        badge={{ kind: 'x', at: cue(1, 0.4) }}
      />
      {pool.map((s) => (
        <Card
          key={s.label}
          x={s.x}
          y={s.y}
          w={280}
          h={140}
          variant="outline"
          tone="green"
          icon={Server}
          label={s.label}
          sub="Healthy · unreachable"
          labelSize={20}
          at={cue(1, 0.1)}
          downAt={cue(1, 1.0)}
        />
      ))}
      <Chip x={960} y={840} text="All 4 healthy servers unreachable · Always deploy redundant pairs" tone="amber" at={cue(2, 0.2)} />
    </>
  );
};

// 4. Active-passive failover (lesson's flow diagram).
const ActivePassive: FC = () => {
  const { cue } = useScene();
  return (
    <>
      {/* Primary traffic path (fades out when primary stops answering) */}
      <Link from={[450, 415]} to={[625, 415]} at={cue(0, 0.3)} outAt={cue(1, 0.6)} tone="teal" arrow />
      <Link from={[1055, 395]} to={[1345, 365]} at={cue(0, 0.6)} outAt={cue(1, 0.6)} tone="green" arrow />
      <Link from={[1055, 435]} to={[1345, 625]} at={cue(0, 0.8)} outAt={cue(1, 0.6)} tone="green" arrow />
      {/* VRRP heartbeat link between Primary and Standby */}
      <Link from={[840, 495]} to={[840, 645]} at={cue(0, 1.2)} tone="blue" dashed />
      <Label x={1010} y={570} size={22} tone="blue" w={280} at={cue(0, 1.5)}>
        VRRP heartbeats
      </Label>
      {/* Failover path through Standby */}
      <Link from={[450, 465]} to={[625, 725]} at={cue(1, 1.0)} tone="green" arrow packetEvery={14} packetDur={14} />
      <Link from={[1055, 725]} to={[1345, 395]} at={cue(1, 1.3)} tone="green" arrow packetEvery={14} packetDur={14} />
      <Link from={[1055, 755]} to={[1345, 655]} at={cue(1, 1.5)} tone="green" arrow packetEvery={14} packetDur={14} />

      <Card
        x={275}
        y={415}
        w={350}
        h={155}
        tone="slate"
        icon={Users}
        label="Incoming traffic"
        sub="api.bookshelf.example"
        labelSize={23}
        at={cue(0, 0.1)}
      />
      <Card
        x={840}
        y={415}
        w={430}
        h={160}
        tone="teal"
        icon={Network}
        label="Primary load balancer"
        sub="Active → stops answering"
        labelSize={23}
        at={cue(0, 0.4)}
        alertAt={cue(1, 0.2)}
        downAt={cue(1, 0.6)}
        badge={{ kind: 'x', at: cue(1, 0.8) }}
      />
      <Card
        x={840}
        y={725}
        w={430}
        h={160}
        variant="outline"
        tone="blue"
        icon={ShieldCheck}
        label="Standby load balancer"
        sub="Takes over virtual IP"
        labelSize={23}
        at={cue(0, 0.9)}
        badge={{ kind: 'check', at: cue(1, 2.0) }}
      />
      <Card x={1540} y={365} w={380} h={145} variant="outline" tone="green" icon={Server} label="App server 1" sub="Healthy" labelSize={23} at={cue(0, 0.6)} />
      <Card x={1540} y={645} w={380} h={145} variant="outline" tone="green" icon={Server} label="App server 2" sub="Healthy" labelSize={23} at={cue(0, 0.8)} />
    </>
  );
};

// 5. Active-active load balancers sharing Anycast IP / DNS pool.
const ActiveActive: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={275} text="Anycast IP or DNS pool" tone="cyan" at={cue(1, 0.2)} />
      <Link from={[465, 575]} to={[695, 435]} at={cue(2, 0.1)} tone="teal" arrow packetEvery={12} packetDur={14} />
      <Link from={[465, 575]} to={[695, 715]} at={cue(2, 0.3)} tone="teal" arrow packetEvery={12} packetDur={14} />
      <Link from={[1145, 435]} to={[1365, 545]} at={cue(2, 0.6)} tone="green" arrow packetEvery={12} packetDur={14} />
      <Link from={[1145, 715]} to={[1365, 605]} at={cue(2, 0.8)} tone="green" arrow packetEvery={12} packetDur={14} />

      <Card x={285} y={575} w={360} h={170} tone="cyan" icon={Users} label="Incoming traffic" sub="Split across live pairs" labelSize={23} at={cue(0, 0.1)} />
      <Card
        x={920}
        y={435}
        w={450}
        h={160}
        tone="teal"
        icon={Network}
        label="Load balancer 1"
        sub="Serving live traffic"
        labelSize={24}
        at={cue(1, 0.3)}
        badge={{ kind: 'check', at: cue(3, 0.2) }}
      />
      <Card
        x={920}
        y={715}
        w={450}
        h={160}
        tone="teal"
        icon={Network}
        label="Load balancer 2"
        sub="Serving live traffic"
        labelSize={24}
        at={cue(1, 0.7)}
        badge={{ kind: 'check', at: cue(3, 0.5) }}
      />
      <Card
        x={1575}
        y={575}
        w={420}
        h={195}
        variant="outline"
        tone="green"
        icon={Server}
        label="Healthy backend pool"
        sub="All machines active"
        labelSize={24}
        at={cue(2, 0.4)}
      />
    </>
  );
};

// 6. Two layers of the network stack: Layer 4 vs Layer 7.
const TwoLayers: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={285} text="Two layers of the network stack" tone="slate" at={cue(0, 0.2)} />
      <Card
        x={550}
        y={555}
        w={640}
        h={235}
        variant="outline"
        tone="cyan"
        icon={Zap}
        label="Layer 4 · Transport"
        sub="TCP / UDP · Routes fast on IP & port"
        labelSize={26}
        at={cue(1, 0.1)}
      />
      <Chip x={550} y={765} text="IP addresses & ports only" tone="cyan" size={23} at={cue(1, 1.3)} />
      <Card
        x={1370}
        y={555}
        w={640}
        h={235}
        variant="outline"
        tone="teal"
        icon={Layers}
        label="Layer 7 · Application"
        sub="HTTP / HTTPS / gRPC · Decrypts TLS"
        labelSize={26}
        at={cue(2, 0.1)}
      />
      <Chip x={1370} y={765} text="URL paths, headers & cookies" tone="teal" size={23} at={cue(2, 1.5)} />
    </>
  );
};

// 7. Layer 4 transport routing: wire speed, TLS pass-through, NAT / DSR.
const Layer4Routing: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[520, 480]} to={[715, 480]} at={cue(0, 0.6)} tone="cyan" arrow packetEvery={9} packetDur={10} />
      <Link from={[1195, 480]} to={[1385, 480]} at={cue(2, 0.2)} tone="green" arrow packetEvery={9} packetDur={10} />
      <Card
        x={325}
        y={480}
        w={390}
        h={175}
        tone="slate"
        icon={Activity}
        label="TCP / UDP packets"
        sub="Source & dest IP + port"
        labelSize={23}
        at={cue(0, 0.2)}
      />
      <Card
        x={955}
        y={480}
        w={480}
        h={195}
        tone="cyan"
        icon={Zap}
        label="Layer 4 balancer"
        sub="TLS pass-through · NAT or DSR"
        labelSize={25}
        at={cue(1, 0.2)}
      />
      <Card
        x={1585}
        y={480}
        w={390}
        h={175}
        variant="outline"
        tone="green"
        icon={Server}
        label="Backend pool"
        sub="Minimal CPU work"
        labelSize={24}
        at={cue(3, 0.2)}
      />
      <Chip x={610} y={770} text="Millions of packets / sec" tone="cyan" size={24} at={cue(4, 0.2)} />
      <Chip x={1310} y={770} text="AWS NLB · Linux IPVS · HAProxy TCP" tone="slate" size={23} at={cue(4, 0.8)} />
    </>
  );
};

// 8. Layer 7 application routing: terminates TLS, inspects URL path & headers.
const Layer7Routing: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[420, 550]} to={[565, 550]} at={cue(0, 0.3)} tone="teal" arrow />
      <Link from={[985, 495]} to={[1320, 335]} at={cue(2, 0.2)} tone="blue" arrow packetEvery={16} packetDur={14} />
      <Link from={[985, 550]} to={[1320, 550]} at={cue(3, 0.1)} tone="green" arrow packetEvery={16} packetDur={14} />
      <Link from={[985, 605]} to={[1320, 765]} at={cue(3, 0.8)} tone="amber" arrow packetEvery={16} packetDur={14} />

      <Card x={260} y={550} w={320} h={165} tone="slate" icon={Lock} label="HTTPS request" sub="TCP + TLS + HTTP" labelSize={23} at={cue(0, 0.1)} />
      <Card
        x={775}
        y={550}
        w={420}
        h={195}
        tone="teal"
        icon={Route}
        label="Layer 7 balancer"
        sub="Terminates TLS · Reads HTTP"
        labelSize={24}
        at={cue(1, 0.1)}
      />
      <Card
        x={1565}
        y={335}
        w={480}
        h={145}
        variant="outline"
        tone="blue"
        icon={Database}
        label="Catalog pool"
        sub="/api/v1/books/* · Read-optimized"
        labelSize={23}
        at={cue(2, 0.3)}
      />
      <Card
        x={1565}
        y={550}
        w={480}
        h={145}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Checkout pool"
        sub="/api/v1/checkout/* · Dedicated"
        labelSize={23}
        at={cue(3, 0.2)}
      />
      <Card
        x={1565}
        y={765}
        w={480}
        h={145}
        variant="outline"
        tone="amber"
        icon={Split}
        label="Canary server"
        sub="X-Beta: true · Beta header"
        labelSize={23}
        at={cue(3, 1.0)}
      />
    </>
  );
};

// 9. Layer 4 vs Layer 7 comparison table summary.
const LayerTradeoffs: FC = () => {
  const { cue } = useScene();
  const l4 = [
    { y: 420, label: 'IP & port only · Opaque payload', sub: 'No content inspection', tone: 'cyan' as const, at: cue(0, 0.2) },
    { y: 590, label: 'TLS pass-through', sub: 'Extremely fast · Very low CPU', tone: 'cyan' as const, at: cue(0, 1.4) },
    { y: 760, label: 'AWS NLB · Linux IPVS', sub: 'HAProxy (TCP mode)', tone: 'slate' as const, at: cue(1, 0.2) },
  ];
  const l7 = [
    { y: 420, label: 'URL paths, headers & cookies', sub: 'Content-based routing', tone: 'teal' as const, at: cue(2, 0.2) },
    { y: 590, label: 'Terminates TLS & certificates', sub: 'Slight latency & CPU cost', tone: 'teal' as const, at: cue(2, 1.2) },
    { y: 760, label: 'AWS ALB · NGINX · Envoy', sub: 'HAProxy (HTTP mode)', tone: 'slate' as const, at: cue(3, 0.2) },
  ];
  return (
    <>
      <Label x={535} y={285} caps size={24} tone="cyan" w={500} at={cue(0, 0.1)}>
        Layer 4 · Transport
      </Label>
      <Label x={1385} y={285} caps size={24} tone="teal" w={500} at={cue(2, 0.1)}>
        Layer 7 · Application
      </Label>
      {l4.map((r) => (
        <Card key={r.label} x={535} y={r.y} w={690} h={135} variant="outline" tone={r.tone} icon={Cpu} label={r.label} sub={r.sub} labelSize={22} at={r.at} />
      ))}
      {l7.map((r) => (
        <Card key={r.label} x={1385} y={r.y} w={690} h={135} variant="outline" tone={r.tone} icon={Layers} label={r.label} sub={r.sub} labelSize={22} at={r.at} />
      ))}
    </>
  );
};

// 10. Myth vs reality: large systems chain Layer 4 and Layer 7.
const ChainingL4L7: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={355}
        w={1040}
        h={108}
        variant="outline"
        tone="slate"
        label="“Pick either Layer 4 or Layer 7 for your whole architecture”"
        labelSize={23}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.2)}
      />

      <Link from={[375, 650]} to={[505, 650]} at={cue(2, 0.2)} tone="cyan" arrow packetEvery={14} packetDur={12} />
      <Link from={[855, 650]} to={[985, 650]} at={cue(3, 0.1)} tone="teal" arrow packetEvery={14} packetDur={12} />
      <Link from={[1375, 650]} to={[1495, 650]} at={cue(3, 1.0)} tone="green" arrow packetEvery={14} packetDur={12} />

      <Card x={240} y={650} w={270} h={170} tone="slate" icon={Globe} label="Internet" sub="Raw traffic" labelSize={22} at={cue(2, 0.1)} />
      <Card x={680} y={650} w={350} h={180} tone="cyan" icon={Zap} label="Layer 4 edge" sub="Absorbs raw traffic" labelSize={23} at={cue(2, 0.4)} />
      <Card
        x={1180}
        y={650}
        w={390}
        h={180}
        tone="teal"
        icon={Layers}
        label="Layer 7 proxies"
        sub="Envoy / NGINX · TLS & paths"
        labelSize={23}
        at={cue(3, 0.3)}
      />
      <Card
        x={1660}
        y={650}
        w={330}
        h={170}
        variant="outline"
        tone="green"
        icon={Server}
        label="Backend pools"
        sub="Routed by path"
        labelSize={22}
        at={cue(3, 1.2)}
        badge={{ kind: 'check', at: cue(3, 2.2) }}
      />
      <Chip x={960} y={865} text="Actually: large cloud systems chain both" tone="green" at={cue(1, 0.5)} />
    </>
  );
};

// 11. The HTTP/2 and gRPC catch: Layer 4 pins the connection; Layer 7 distributes individual calls.
const GrpcHttp2Catch: FC = () => {
  const { cue } = useScene();
  return (
    <>
      {/* Top row: Layer 4 pins one TCP connection */}
      <Link from={[505, 425]} to={[675, 425]} at={cue(1, 0.3)} tone="amber" arrow />
      <Link from={[1005, 405]} to={[1250, 360]} at={cue(2, 0.2)} tone="red" arrow packetEvery={8} packetDur={10} />
      <Link from={[1005, 455]} to={[1250, 515]} at={cue(2, 0.5)} tone="slate" dashed />

      <Card
        x={320}
        y={425}
        w={370}
        h={155}
        tone="amber"
        icon={Activity}
        label="gRPC over HTTP/2"
        sub="Thousands of calls · 1 TCP conn"
        labelSize={22}
        at={cue(0, 0.2)}
      />
      <Card
        x={840}
        y={425}
        w={330}
        h={155}
        variant="outline"
        tone="red"
        icon={Zap}
        label="Layer 4"
        sub="Pins whole connection"
        labelSize={23}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(2, 1.4) }}
      />
      <Card
        x={1470}
        y={360}
        w={440}
        h={125}
        tone="blue"
        icon={Server}
        label="Server 1"
        sub="Absorbs all calls"
        labelSize={22}
        at={cue(2, 0.3)}
        alertAt={cue(2, 1.0)}
      />
      <Card
        x={1470}
        y={515}
        w={440}
        h={115}
        variant="outline"
        tone="slate"
        icon={Server}
        label="Server 2"
        sub="Sits idle"
        labelSize={22}
        at={cue(2, 0.4)}
        downAt={cue(2, 0.8)}
      />

      {/* Bottom row: Layer 7 spreads individual gRPC calls */}
      <Link from={[505, 765]} to={[675, 765]} at={cue(3, 0.2)} tone="teal" arrow />
      <Link from={[1005, 745]} to={[1250, 700]} at={cue(3, 1.2)} tone="green" arrow packetEvery={12} packetDur={12} />
      <Link from={[1005, 785]} to={[1250, 840]} at={cue(3, 1.4)} tone="green" arrow packetEvery={12} packetDur={12} />

      <Card
        x={320}
        y={765}
        w={370}
        h={155}
        variant="outline"
        tone="teal"
        icon={Activity}
        label="gRPC over HTTP/2"
        sub="Individual RPC calls"
        labelSize={22}
        at={cue(3, 0.1)}
      />
      <Card
        x={840}
        y={765}
        w={330}
        h={155}
        tone="teal"
        icon={Layers}
        label="Layer 7 (Envoy)"
        sub="Spreads per call"
        labelSize={23}
        at={cue(3, 0.4)}
        badge={{ kind: 'check', at: cue(3, 2.2) }}
      />
      <Card x={1470} y={700} w={440} h={115} variant="outline" tone="green" icon={Server} label="Server 1" sub="Balanced load" labelSize={22} at={cue(3, 1.3)} />
      <Card x={1470} y={840} w={440} h={115} variant="outline" tone="green" icon={Server} label="Server 2" sub="Balanced load" labelSize={22} at={cue(3, 1.5)} />
    </>
  );
};

// 12. Common load balancing mistakes to avoid.
const CommonMistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 390, bad: 'Single load balancer instance', fix: 'Deploy redundant pairs across AZs', tone: 'green' as const, at: cue(1, 0.2), xAt: cue(1, 1.6), fixAt: cue(1, 2.2) },
    { y: 590, bad: 'Layer 4 for HTTP/2 or gRPC', fix: 'Use Layer 7 to spread individual calls', tone: 'green' as const, at: cue(2, 0.2), xAt: cue(2, 1.4), fixAt: cue(2, 2.0) },
    { y: 790, bad: 'Layer 7 for raw TCP (PostgreSQL)', fix: 'Keep non-HTTP streams behind Layer 4', tone: 'green' as const, at: cue(3, 0.2), xAt: cue(3, 1.6), fixAt: cue(3, 2.2) },
  ];
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[815, r.y]} to={[985, r.y]} at={r.fixAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.bad} x={505} y={r.y} w={620} h={135} variant="outline" tone="red" label={r.bad} labelSize={22} at={r.at} badge={{ kind: 'x', at: r.xAt }} />
      ))}
      {rows.map((r) => (
        <Card key={r.fix} x={1355} y={r.y} w={740} h={135} variant="outline" tone={r.tone} label={r.fix} labelSize={22} at={r.fixAt} />
      ))}
    </>
  );
};

// 13. Close: recap and next lesson (7.4 Load balancing algorithms).
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Redundant pairs: active-passive or active-active',
    'Layer 4: wire-speed IP & port routing',
    'Layer 7: TLS, paths, headers & gRPC',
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
              left: 340,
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
      <Card x={960} y={790} w={1160} h={140} variant="outline" icon={ArrowRight} label="Next · 7.4 Load balancing algorithms" labelSize={25} at={cue(2, 0.4)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(3, 0.3)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: one load balancer fanning across Layer 4 and Layer 7 into healthy backend servers. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1440, 295]} to={[1360, 465]} at={-1} tone="cyan" arrow />
    <Link from={[1600, 295]} to={[1680, 465]} at={-1} tone="teal" arrow />
    <Link from={[1360, 620]} to={[1440, 760]} at={-1} tone="cyan" arrow />
    <Link from={[1680, 620]} to={[1600, 760]} at={-1} tone="teal" arrow />
    <Card x={1520} y={230} w={460} h={135} tone="teal" icon={Network} label="Load balancer" sub="One public entry point" labelSize={25} at={-1} />
    <Card x={1360} y={545} w={265} h={155} variant="outline" tone="cyan" icon={Zap} label="Layer 4" sub="IP & port · Fast" labelSize={24} at={-1} />
    <Card x={1680} y={545} w={265} h={155} variant="outline" tone="teal" icon={Layers} label="Layer 7" sub="Paths & TLS" labelSize={24} at={-1} />
    <Card
      x={1520}
      y={830}
      w={460}
      h={135}
      tone="green"
      icon={Shield}
      label="Healthy pool"
      sub="Redundant pairs"
      labelSize={25}
      at={-1}
      badge={{ kind: 'check', at: 0 }}
    />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 7.3', title: '==Load balancers==: L4 & L7', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 12.2 },
  { Scene: LoadBalancerRole, still: 11.4 },
  { Scene: SinglePointOfFailure, still: 12.2 },
  { Scene: ActivePassive, still: 10.6 },
  { Scene: ActiveActive, still: 10.2 },
  { Scene: TwoLayers, still: 11.6 },
  { Scene: Layer4Routing, still: 14.2 },
  { Scene: Layer7Routing, still: 13.8 },
  { Scene: LayerTradeoffs, still: 15.8 },
  { Scene: ChainingL4L7, still: 15.2 },
  { Scene: GrpcHttp2Catch, still: 15.8 },
  { Scene: CommonMistakes, still: 17.2 },
  { Scene: Close, still: 13.8 },
];
