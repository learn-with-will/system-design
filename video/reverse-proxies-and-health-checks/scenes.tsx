// Scenes for lesson 7.5, "Reverse proxies, TLS termination and health checks". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  Database,
  FileText,
  GitBranch,
  Globe,
  HeartPulse,
  Laptop,
  Layers,
  Lock,
  Minimize2,
  Radio,
  RefreshCw,
  Server,
  Shield,
  Sliders,
  Smartphone,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: offload TLS/compression/slow mobile and protect in-flight checkouts on deploy.
const Hook: FC = () => {
  const { cue } = useScene();
  const burdens = [
    { y: 315, label: 'TLS handshakes', sub: 'CPU heavy', icon: Lock, delay: 0.3 },
    { y: 495, label: 'Compression', sub: 'Gzip / Brotli', icon: Minimize2, delay: 1.4 },
    { y: 675, label: 'Slow mobile', sub: 'Trickle downloads', icon: Smartphone, delay: 2.5 },
    { y: 855, label: 'Deploy crash', sub: 'Mid-payment cut', icon: AlertTriangle, delay: 0.2, cueIdx: 2 },
  ];
  return (
    <>
      {burdens.map((b) => (
        <Link
          key={b.label}
          from={[540, b.y]}
          to={[785, 585]}
          at={cue(b.cueIdx ?? 1, b.delay)}
          tone={b.cueIdx ? 'red' : 'amber'}
          arrow
        />
      ))}
      <Link from={[1135, 585]} to={[1320, 585]} at={cue(3, 0.8)} tone="teal" arrow packetEvery={16} packetDur={14} />
      {burdens.map((b) => (
        <Card
          key={b.label}
          x={340}
          y={b.y}
          w={400}
          h={135}
          variant="outline"
          tone={b.cueIdx ? 'red' : 'amber'}
          icon={b.icon}
          label={b.label}
          sub={b.sub}
          labelSize={22}
          at={cue(b.cueIdx ?? 1, b.delay - 0.2)}
        />
      ))}
      <Card
        x={960}
        y={585}
        w={350}
        h={260}
        tone="teal"
        icon={Shield}
        label="Reverse proxy + draining"
        sub="Absorbs edge work"
        labelSize={23}
        at={cue(3, 0.5)}
        badge={{ kind: 'check', at: cue(3, 1.8) }}
      />
      <Card
        x={1540}
        y={585}
        w={440}
        h={200}
        tone="green"
        icon={Server}
        label="BookShelf API"
        sub="Catalog & checkout logic"
        labelSize={24}
        at={cue(0, 0.3)}
      />
      <Chip x={1540} y={760} text="Clean deploys · Zero crashes" tone="green" at={cue(3, 2.0)} />
    </>
  );
};

// 2. What a reverse proxy is: forward proxy (clients) vs reverse proxy (server entrance).
const ReverseProxy: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={248} caps size={20} tone="slate" at={cue(0, 0.2)}>
        Forward proxy (client side)
      </Label>
      <Link from={[540, 355]} to={[770, 355]} at={cue(0, 0.8)} tone="slate" dashed arrow />
      <Link from={[1150, 355]} to={[1380, 355]} at={cue(0, 1.2)} tone="slate" dashed arrow />
      <Card x={350} y={355} w={360} h={130} variant="outline" tone="slate" icon={Laptop} label="Client laptops" sub="Company network" labelSize={21} at={cue(0, 0.3)} />
      <Card x={960} y={355} w={360} h={130} variant="outline" tone="slate" icon={Shield} label="Forward proxy" sub="Sits next to clients" labelSize={21} at={cue(0, 0.9)} />
      <Card x={1570} y={355} w={360} h={130} variant="outline" tone="slate" icon={Globe} label="Public internet" labelSize={21} at={cue(0, 1.4)} />

      <Label x={960} y={530} caps size={22} tone="teal" at={cue(1, 0.2)}>
        Reverse proxy (server entrance)
      </Label>
      <Link from={[490, 680]} to={[745, 680]} at={cue(2, 0.2)} tone="cyan" arrow packetEvery={16} packetDur={14} />
      <Link from={[1155, 680]} to={[1455, 680]} at={cue(2, 1.0)} tone="green" arrow label="Cleaned requests" packetEvery={16} packetDur={14} />
      <Card x={315} y={680} w={350} h={160} tone="cyan" icon={Globe} label="Clients" sub="Incoming connections" labelSize={23} at={cue(1, 0.4)} />
      <Card x={950} y={680} w={410} h={185} tone="teal" icon={Shield} label="Reverse proxy" sub="NGINX · Envoy · Caddy" labelSize={25} at={cue(1, 0.8)} />
      <Card x={1625} y={680} w={340} h={160} variant="outline" tone="green" icon={Server} label="Backend fleet" sub="App servers" labelSize={23} at={cue(2, 1.2)} />
      <Chip x={960} y={860} text="Accepts connections · Forwards inward" tone="teal" at={cue(2, 1.8)} />
    </>
  );
};

// 3. TLS termination (or bridging) and Brotli/Gzip compression.
const TlsAndCompression: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[445, 490]} to={[685, 490]} at={cue(0, 0.8)} tone="cyan" arrow label="HTTPS" packetEvery={16} packetDur={14} />
      <Link from={[1135, 490]} to={[1465, 490]} at={cue(2, 0.3)} tone="amber" dashed arrow label="TLS bridging" />
      <Card x={285} y={490} w={320} h={175} tone="cyan" icon={Globe} label="HTTPS client" sub="Browser / mobile" labelSize={23} at={cue(0, 0.3)} />
      <Card
        x={910}
        y={490}
        w={450}
        h={230}
        tone="teal"
        icon={Lock}
        label="Reverse proxy"
        sub="TLS certs & decryption · Brotli / Gzip"
        labelSize={25}
        at={cue(0, 0.6)}
      />
      <Card x={1625} y={490} w={320} h={175} tone="green" icon={Server} label="BookShelf app" sub="Clean app code" labelSize={23} at={cue(1, 0.8)} badge={{ kind: 'check', at: cue(1, 1.8) }} />

      <Card x={560} y={790} w={540} h={150} variant="outline" tone="blue" icon={Lock} label="1. TLS termination & bridging" sub="Decrypt once at edge · optional re-encrypt inside" labelSize={22} at={cue(1, 0.2)} />
      <Card x={1360} y={790} w={540} h={150} variant="outline" tone="violet" icon={Minimize2} label="2. Response compression" sub="Brotli or Gzip for JSON, HTML, and CSS" labelSize={22} at={cue(3, 0.3)} />
    </>
  );
};

// 4. Slow-client buffering: 2 ms from app -> proxy, 4 s trickle to slow 3G phone.
const SlowClientBuffering: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[535, 500]} to={[765, 500]} at={cue(0, 0.8)} tone="green" arrow label="2 ms fast read" packetAt={cue(0, 1.5)} packetDur={10} />
      <Link from={[1155, 500]} to={[1385, 500]} at={cue(2, 0.2)} tone="amber" dashed arrow label="4 s trickle" packetEvery={28} packetDur={26} />
      <Card
        x={345}
        y={500}
        w={380}
        h={190}
        tone="green"
        icon={Server}
        label="BookShelf app"
        sub="Worker freed immediately"
        labelSize={24}
        at={cue(0, 0.3)}
        badge={{ kind: 'check', at: cue(1, 0.4) }}
      />
      <Card x={960} y={500} w={390} h={190} tone="teal" icon={Layers} label="Reverse proxy" sub="Buffers full response" labelSize={24} at={cue(0, 0.6)} />
      <Card x={1575} y={500} w={380} h={190} variant="outline" tone="amber" icon={Smartphone} label="Slow 3G phone" sub="Receives bytes slowly" labelSize={24} at={cue(2, 0.4)} />
      <Chip x={960} y={775} text="App worker never blocked by slow networks" tone="green" at={cue(1, 0.8)} />
    </>
  );
};

// 5. Header forwarding: X-Forwarded-For and X-Forwarded-Proto.
const HeaderForwarding: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[500, 420]} to={[740, 420]} at={cue(0, 0.4)} tone="cyan" arrow label="HTTPS" />
      <Link from={[1180, 420]} to={[1420, 420]} at={cue(1, 0.2)} tone="teal" arrow label="+ headers" />
      <Card x={325} y={420} w={350} h={160} tone="cyan" icon={Globe} label="Client" sub="Real IP · HTTPS" labelSize={23} at={cue(0, 0.2)} />
      <Card x={960} y={420} w={440} h={160} tone="teal" icon={Shield} label="Reverse proxy" sub="Appends forwarded headers" labelSize={23} at={cue(0, 0.6)} />
      <Card x={1595} y={420} w={350} h={160} variant="outline" tone="blue" icon={FileText} label="Backend logs" sub="Knows real IP & scheme" labelSize={23} at={cue(1, 0.4)} />

      <Card x={580} y={725} w={580} h={170} variant="outline" tone="teal" icon={Globe} label="X-Forwarded-For" sub="Preserves real client IP address" labelSize={25} at={cue(0, 1.4)} />
      <Card x={1340} y={725} w={580} h={170} variant="outline" tone="violet" icon={Lock} label="X-Forwarded-Proto" sub="Preserves original HTTPS scheme" labelSize={25} at={cue(0, 2.5)} />
    </>
  );
};

// 6. Active vs passive health checks.
const HealthChecks: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={510}
        y={470}
        w={740}
        h={310}
        variant="outline"
        tone="teal"
        icon={HeartPulse}
        label="Active health checks"
        sub="Probe GET /healthz every 5 s · pull out after N failures"
        labelSize={28}
        at={cue(1, 0.2)}
      />
      <Chip x={510} y={740} text="Periodic probe · GET /healthz" tone="teal" at={cue(2, 0.3)} />

      <Card
        x={1410}
        y={470}
        w={740}
        h={310}
        variant="outline"
        tone="amber"
        icon={Activity}
        label="Passive health checks"
        sub="Watch live traffic · sideline HTTP 500 spikes & drops"
        labelSize={28}
        at={cue(3, 0.2)}
      />
      <Chip x={1410} y={740} text="Live traffic · HTTP 500 spikes" tone="amber" at={cue(4, 0.3)} />

      <Chip x={960} y={880} text="Two ways to detect sick servers" tone="slate" at={cue(0, 1.2)} />
    </>
  );
};

// 7. Kubernetes liveness vs readiness probes.
const LivenessReadiness: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={510}
        y={465}
        w={740}
        h={285}
        variant="outline"
        tone="red"
        icon={RefreshCw}
        label="Liveness probe"
        sub="Is the process deadlocked or wedged?"
        labelSize={30}
        at={cue(1, 0.2)}
      />
      <Chip x={510} y={705} text="Action: Restart container" tone="red" at={cue(2, 0.3)} />
      <Label x={510} y={805} font="mono" size={23} tone="slate" at={cue(1, 1.2)}>
        /healthz/live
      </Label>

      <Card
        x={1410}
        y={465}
        w={740}
        h={285}
        variant="outline"
        tone="amber"
        icon={Sliders}
        label="Readiness probe"
        sub="Is the app warmed up and connected?"
        labelSize={30}
        at={cue(3, 0.2)}
      />
      <Chip x={1410} y={705} text="Remove from pool · No restart" tone="amber" at={cue(4, 0.3)} />
      <Label x={1410} y={805} font="mono" size={23} tone="slate" at={cue(3, 1.2)}>
        /healthz/ready
      </Label>
    </>
  );
};

// 8. Stopping flapping with 3 consecutive successes (hysteresis).
const Hysteresis: FC = () => {
  const { cue } = useScene();
  const flap = [
    { x: 290, label: 'Overloaded', sub: 'Fails check', tone: 'amber' as const, at: cue(2, 0.6) },
    { x: 735, label: 'Traffic leaves', sub: 'Recovers briefly', tone: 'slate' as const, at: cue(2, 1.8) },
    { x: 1185, label: 'Added back', sub: 'Too fast', tone: 'amber' as const, at: cue(3, 0.1) },
    { x: 1630, label: 'Crashes again', sub: 'Repeats cycle', tone: 'red' as const, at: cue(3, 1.0) },
  ];
  const checks = [
    { x: 320, label: 'Success 1', at: cue(0, 0.4) },
    { x: 640, label: 'Success 2', at: cue(0, 1.1) },
    { x: 960, label: 'Success 3', at: cue(0, 1.8) },
  ];
  return (
    <>
      {flap.slice(0, 3).map((f, i) => (
        <Link key={f.label} from={[f.x + 165, 360]} to={[flap[i + 1].x - 165, 360]} at={flap[i + 1].at - 4} tone="red" arrow />
      ))}
      {flap.map((f) => (
        <Card
          key={f.label}
          x={f.x}
          y={360}
          w={330}
          h={135}
          variant="outline"
          tone={f.tone}
          label={f.label}
          sub={f.sub}
          labelSize={21}
          at={f.at}
          badge={f.tone === 'red' ? { kind: 'x', at: f.at + 10 } : undefined}
        />
      ))}
      <Chip x={960} y={495} text="Flapping without hysteresis" tone="red" at={cue(2, 0.3)} />

      <Link from={[450, 725]} to={[510, 725]} at={cue(0, 0.9)} tone="green" arrow />
      <Link from={[770, 725]} to={[830, 725]} at={cue(0, 1.6)} tone="green" arrow />
      <Link from={[1090, 725]} to={[1240, 725]} at={cue(1, 0.2)} tone="green" arrow />
      {checks.map((c) => (
        <Card
          key={c.label}
          x={c.x}
          y={725}
          w={260}
          h={135}
          variant="outline"
          tone="green"
          icon={CheckCircle2}
          label={c.label}
          labelSize={22}
          at={c.at}
        />
      ))}
      <Card
        x={1485}
        y={725}
        w={490}
        h={155}
        tone="green"
        icon={Server}
        label="Rejoin pool"
        sub="3 consecutive successes"
        labelSize={24}
        at={cue(1, 0.4)}
        badge={{ kind: 'check', at: cue(1, 1.0) }}
      />
      <Chip x={960} y={895} text="Hysteresis stops flapping" tone="teal" at={cue(1, 0.8)} />
    </>
  );
};

// 9. Connection draining: new traffic -> v2, in-flight checkouts finish on v1.
const ConnectionDraining: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[480, 420]} to={[725, 420]} at={cue(2, 0.2)} tone="cyan" arrow packetEvery={15} packetDur={13} />
      <Link from={[1125, 420]} to={[1440, 420]} at={cue(2, 0.7)} tone="green" arrow label="100% new traffic" packetEvery={15} packetDur={13} />
      <Link from={[480, 730]} to={[1390, 730]} at={cue(3, 0.2)} tone="amber" dashed arrow label="No new requests · finish open checkouts" />

      <Card x={310} y={420} w={340} h={160} tone="cyan" icon={Globe} label="New requests" sub="Incoming users" labelSize={23} at={cue(2, 0.1)} />
      <Card x={925} y={420} w={400} h={180} tone="teal" icon={GitBranch} label="Reverse proxy / LB" sub="Stops new calls to v1" labelSize={23} at={cue(1, 0.2)} />
      <Card
        x={1615}
        y={420}
        w={350}
        h={160}
        tone="green"
        icon={Server}
        label="BookShelf v2"
        sub="Accepting 100% new traffic"
        labelSize={22}
        at={cue(2, 0.9)}
        badge={{ kind: 'check', at: cue(2, 1.8) }}
      />

      <Card x={310} y={730} w={340} h={160} variant="outline" tone="amber" icon={CreditCard} label="In-flight checkouts" sub="Active payments" labelSize={22} at={cue(3, 0.1)} />
      <Card
        x={1600}
        y={730}
        w={420}
        h={165}
        variant="outline"
        tone="amber"
        icon={Clock}
        label="BookShelf v1 (draining)"
        sub="Finishes open requests, then exits"
        labelSize={22}
        at={cue(0, 0.5)}
      />
      <Chip x={960} y={890} text="Connection draining" tone="teal" at={cue(1, 0.4)} />
    </>
  );
};

// 10. Myth: deep health checks against every database and payment gateway.
const DeepChecksMyth: FC = () => {
  const { cue } = useScene();
  const servers = [
    { x: 460, label: 'BookShelf 1' },
    { x: 960, label: 'BookShelf 2' },
    { x: 1460, label: 'BookShelf 3' },
  ];
  return (
    <>
      <Label x={960} y={248} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={330}
        w={980}
        h={100}
        variant="outline"
        tone="slate"
        label="“/healthz should check every DB & payment gateway”"
        labelSize={24}
        at={cue(0, 0.3)}
        strikeAt={cue(2, 0.1)}
      />

      {servers.map((s) => (
        <Link key={s.label} from={[960, 560]} to={[s.x, 695]} at={cue(2, 1.0)} tone="red" arrow />
      ))}
      <Card x={960} y={505} w={460} h={120} tone="amber" icon={CreditCard} label="Payment API hiccup" sub="10 seconds down" labelSize={23} at={cue(2, 0.4)} />

      {servers.map((s, i) => (
        <Card
          key={s.label}
          x={s.x}
          y={750}
          w={360}
          h={125}
          variant="outline"
          tone="amber"
          icon={Server}
          label={s.label}
          sub="Fails health check"
          labelSize={22}
          at={cue(2, 1.1 + i * 0.2)}
          alertAt={cue(3, 0.2)}
          badge={{ kind: 'x', at: cue(3, 0.5 + i * 0.15) }}
        />
      ))}

      <Chip x={610} y={900} text="Total outage · all ejected" tone="red" at={cue(3, 1.4)} />
      <Chip x={1310} y={900} text="Keep liveness local & fast" tone="green" at={cue(3, 2.4)} />
    </>
  );
};

// 11. Putting NGINX TLS/compression/headers and Kubernetes probes together.
const ConfigTogether: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[800, 520]} to={[1120, 520]} at={cue(1, 0.3)} tone="teal" arrow label="Proxies to pods" packetEvery={16} packetDur={14} />
      <Card
        x={470}
        y={520}
        w={660}
        h={310}
        variant="outline"
        tone="teal"
        icon={Shield}
        label="NGINX edge proxy"
        sub="Port 443 TLS · Gzip · X-Forwarded-*"
        labelSize={28}
        at={cue(0, 0.3)}
      />
      <Card
        x={1450}
        y={520}
        w={660}
        h={310}
        variant="outline"
        tone="blue"
        icon={HeartPulse}
        label="Kubernetes probes"
        sub="/healthz/live (10s) · /healthz/ready (5s · 3✓)"
        labelSize={28}
        at={cue(1, 0.4)}
        badge={{ kind: 'check', at: cue(2, 0.6) }}
      />
      <Chip x={960} y={810} text="Broken servers isolated before users notice" tone="green" at={cue(2, 0.3)} />
    </>
  );
};

// 12. Common mistakes.
const Mistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    {
      y: 375,
      bad: 'Trusting caller X-Forwarded-For',
      fix: 'Only trust your own edge reverse proxy',
      icon: Globe,
      at: cue(1, 0.2),
      xAt: cue(1, 1.0),
      fixAt: cue(1, 2.2),
    },
    {
      y: 575,
      bad: 'External checks in liveness',
      fix: 'Healthy pods restart in a crash loop',
      icon: Activity,
      at: cue(2, 0.2),
      xAt: cue(2, 1.0),
      fixAt: cue(3, 0.2),
    },
    {
      y: 775,
      bad: 'Zero draining delay',
      fix: 'Drops active checkouts · triggers retries',
      icon: Zap,
      at: cue(4, 0.2),
      xAt: cue(4, 1.0),
      fixAt: cue(4, 2.2),
    },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[810, r.y]} to={[965, r.y]} at={r.fixAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card
          key={r.bad}
          x={500}
          y={r.y}
          w={620}
          h={140}
          variant="outline"
          tone="red"
          icon={r.icon}
          label={r.bad}
          labelSize={22}
          at={r.at}
          badge={{ kind: 'x', at: r.xAt }}
        />
      ))}
      {rows.map((r) => (
        <Card key={r.fix} x={1360} y={r.y} w={780} h={140} variant="outline" tone="amber" label={r.fix} labelSize={23} at={r.fixAt} />
      ))}
    </>
  );
};

// 13. Close: Track 1 done, next Chapter 8 / Lesson 8.1.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Reverse proxy: TLS, compression, buffering',
    'Probes: liveness, readiness, hysteresis',
    'Connection draining: zero-downtime deploys',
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
              left: 420,
              top: 325 + i * 94,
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
      <Card
        x={960}
        y={780}
        w={1100}
        h={145}
        variant="outline"
        icon={ArrowRight}
        label="Next · 8.1 Single-leader replication"
        sub="Track 2: scale the database across multiple machines"
        labelSize={26}
        at={cue(3, 0.4)}
      />
      <Label x={960} y={930} size={26} font="mono" tone="slate" at={cue(4, 0.3)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: reverse proxy shielding and draining deploys. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1480, 325]} to={[1480, 445]} at={-1} tone="cyan" arrow />
    <Link from={[1430, 625]} to={[1340, 745]} at={-1} tone="green" arrow />
    <Link from={[1530, 625]} to={[1620, 745]} at={-1} tone="amber" dashed arrow />
    <Card x={1480} y={255} w={460} h={135} tone="cyan" icon={Globe} label="HTTPS clients" sub="TLS · Compression · 3G" labelSize={23} at={-1} />
    <Card x={1480} y={535} w={480} h={175} tone="teal" icon={Shield} label="Reverse proxy" sub="TLS · Probes · Draining" labelSize={26} at={-1} />
    <Card x={1330} y={820} w={265} h={140} tone="green" icon={Server} label="v2 live" sub="100% traffic" labelSize={22} at={-1} badge={{ kind: 'check', at: -1 }} />
    <Card x={1630} y={820} w={265} h={140} variant="outline" tone="amber" icon={Clock} label="v1 drain" sub="Finish open" labelSize={22} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 7.5', title: 'Reverse proxies and ==health checks==', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 15.2 },
  { Scene: ReverseProxy, still: 13.6 },
  { Scene: TlsAndCompression, still: 16.0 },
  { Scene: SlowClientBuffering, still: 10.4 },
  { Scene: HeaderForwarding, still: 10.0 },
  { Scene: HealthChecks, still: 16.0 },
  { Scene: LivenessReadiness, still: 14.2 },
  { Scene: Hysteresis, still: 12.8 },
  { Scene: ConnectionDraining, still: 13.6 },
  { Scene: DeepChecksMyth, still: 13.0 },
  { Scene: ConfigTogether, still: 14.5 },
  { Scene: Mistakes, still: 16.8 },
  { Scene: Close, still: 18.5 },
];
