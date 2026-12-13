// Scenes for lesson 3.1, "IP packets, TCP and UDP". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  Database,
  FileText,
  Flame,
  Globe,
  Headphones,
  Layers,
  Mail,
  Monitor,
  Network,
  Package,
  Phone,
  RefreshCw,
  Router,
  Server,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  Shuffle,
  TriangleAlert,
  User,
  Video,
  Wifi,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Counter, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: every network call is unreliable by default.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[345, 460]} to={[465, 460]} at={cue(0, 1.6)} tone="slate" arrow packetEvery={28} packetDur={16} />
      <Link from={[715, 460]} to={[825, 460]} at={cue(0, 2.8)} tone="slate" arrow packetEvery={28} packetDur={16} />
      <Link from={[1075, 460]} to={[1180, 460]} at={cue(1, 0.4)} tone="slate" arrow packetEvery={28} packetDur={16} />
      <Link from={[1440, 460]} to={[1555, 460]} at={cue(1, 1.4)} tone="slate" arrow packetEvery={28} packetDur={16} />

      <Card x={235} y={460} w={220} h={145} tone="cyan" icon={User} label="Reader" sub="Browser" labelSize={20} at={cue(0, 0)} />
      <Card x={590} y={460} w={250} h={145} variant="outline" tone="slate" icon={Wifi} label="Wi-Fi routers" labelSize={19} at={cue(0, 2.0)} />
      <Card x={950} y={460} w={250} h={145} variant="outline" tone="slate" icon={Network} label="Providers" sub="ISPs" labelSize={19} at={cue(1, 0.0)} />
      <Card x={1310} y={460} w={260} h={145} variant="outline" tone="blue" icon={Globe} label="Undersea" sub="Cables" labelSize={19} at={cue(1, 1.0)} />
      <Card x={1670} y={460} w={230} h={145} tone="teal" icon={Server} label="BookShelf" sub="Server" labelSize={20} at={cue(0, 0.8)} />

      <Chip x={960} y={655} text="Unreliable by default" tone="amber" at={cue(2, 0.4)} />
      <Chip x={460} y={790} text="Can drop" tone="red" icon={TriangleAlert} at={cue(3, 0.1)} />
      <Chip x={960} y={790} text="Arrive late" tone="amber" icon={Clock} at={cue(3, 0.9)} />
      <Chip x={1460} y={790} text="Out of order" tone="red" icon={Shuffle} at={cue(3, 1.7)} />
    </>
  );
};

// 2. Packet switching and IP.
const PacketSwitching: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={540}
        y={375}
        w={540}
        h={135}
        variant="outline"
        tone="red"
        icon={Phone}
        label="Old telephone line"
        sub="1 dedicated wire per call"
        labelSize={22}
        at={cue(0, 0.2)}
        strikeAt={cue(1, 0.1)}
      />
      <Card
        x={1380}
        y={375}
        w={540}
        h={135}
        tone="teal"
        icon={Network}
        label="Packet switching"
        sub="Internet slices data"
        labelSize={22}
        at={cue(1, 0.3)}
      />

      <Label x={1195} y={585} caps size={22} tone="teal" at={cue(2, 1.4)} w={400}>
        IP packet
      </Label>
      <Link from={[430, 725]} to={[650, 725]} at={cue(2, 0.6)} tone="teal" arrow packetAt={cue(2, 1.2)} packetDur={20} label="IP" />
      <Card x={290} y={725} w={280} h={150} tone="cyan" icon={FileText} label="Data" labelSize={24} at={cue(2, 0.2)} />
      <Card x={810} y={725} w={290} h={150} variant="outline" tone="blue" label="Source IP" labelSize={22} at={cue(3, 0.1)} />
      <Card x={1135} y={725} w={300} h={150} variant="outline" tone="blue" label="Destination IP" labelSize={22} at={cue(3, 0.9)} />
      <Card x={1495} y={725} w={350} h={150} tone="teal" icon={Package} label="Payload" labelSize={24} at={cue(3, 1.8)} />
    </>
  );
};

// 3. Best-effort delivery.
const BestEffort: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 455, label: 'Out of order', sub1: 'Different router paths', icon1: Shuffle, icon2: Network, right: 'Packets take separate routes', tone: 'amber', at: cue(1, 0.1), rAt: cue(1, 1.3) },
    { y: 640, label: 'Dropped', sub1: 'No guarantee', icon1: TriangleAlert, icon2: Router, right: 'Busy router queue overflows', tone: 'red', at: cue(2, 0.0), rAt: cue(2, 0.8) },
    { y: 825, label: 'Duplicated', sub1: 'Multiple copies', icon1: Copy, icon2: RefreshCw, right: 'Link retries a frame', tone: 'violet', at: cue(2, 1.8), rAt: cue(2, 2.5) },
  ] as const;
  return (
    <>
      <Chip x={960} y={295} text="Best-effort · No promises" tone="amber" icon={TriangleAlert} at={cue(0, 0.8)} />
      {rows.map((r) => (
        <Link key={r.label} from={[810, r.y]} to={[1030, r.y]} at={r.rAt - 6} tone={r.tone} arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.label} x={560} y={r.y} w={500} h={135} tone={r.tone} icon={r.icon1} label={r.label} labelSize={23} at={r.at} />
      ))}
      {rows.map((r) => (
        <Card key={r.right} x={1350} y={r.y} w={620} h={135} variant="outline" tone={r.tone} icon={r.icon2} label={r.right} labelSize={21} at={r.rAt} />
      ))}
    </>
  );
};

// 4. Maximum Transmission Unit (MTU).
const MaximumTransmissionUnit: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={295} text="MTU · Maximum Transmission Unit" tone="slate" at={cue(0, 0.4)} />
      <Label x={960} y={405} font="mono" size={44} weight={700} tone="teal" at={cue(1, 0.3)}>
        1,500 bytes
      </Label>
      <Card
        x={380}
        y={565}
        w={260}
        h={175}
        tone="amber"
        label="IPv4 header"
        sub="20 bytes"
        labelSize={20}
        at={cue(2, 0.3)}
      />
      <Card
        x={1115}
        y={565}
        w={1150}
        h={175}
        tone="teal"
        icon={Package}
        label="Transport headers & data"
        sub="Up to 1,480 bytes"
        labelSize={28}
        at={cue(3, 0.3)}
      />
      <Chip x={960} y={810} text="Path MTU Discovery avoids silent drops" tone="blue" icon={ShieldCheck} at={cue(3, 2.0)} />
    </>
  );
};

// 5. TCP builds a reliable stream.
const TcpReliableStream: FC = () => {
  const { cue } = useScene();
  const tools = [
    { x: 410, y: 675, text: 'Sequence numbers', tone: 'teal', at: cue(1, 1.8) },
    { x: 960, y: 675, text: 'Acknowledgments', tone: 'teal', at: cue(1, 3.2) },
    { x: 1510, y: 675, text: 'Checksums', tone: 'teal', at: cue(2, 0.1) },
    { x: 410, y: 805, text: 'Automatic retries', tone: 'blue', at: cue(2, 1.1) },
    { x: 960, y: 805, text: 'Flow control', tone: 'blue', at: cue(2, 2.1) },
    { x: 1510, y: 805, text: 'Congestion control', tone: 'blue', at: cue(2, 3.1) },
  ] as const;
  return (
    <>
      <Link from={[520, 425]} to={[730, 425]} at={cue(1, 0.1)} tone="slate" arrow packetEvery={28} packetDur={16} />
      <Link from={[1190, 425]} to={[1400, 425]} at={cue(1, 0.7)} tone="green" arrow packetEvery={28} packetDur={16} />

      <Card x={330} y={425} w={380} h={155} variant="outline" tone="amber" icon={Shuffle} label="Lossy IP packets" sub="Out of order · drops" labelSize={22} at={cue(0, 0.3)} />
      <Card x={960} y={425} w={460} h={165} tone="teal" icon={Layers} label="TCP · Layer 4" sub="Reliable & ordered" labelSize={25} at={cue(1, 0.1)} />
      <Card x={1590} y={425} w={380} h={155} tone="green" icon={ShoppingCart} label="Ordered stream" sub="BookShelf checkout" labelSize={22} at={cue(1, 0.8)} />

      {tools.map((t) => (
        <Chip key={t.text} x={t.x} y={t.y} text={t.text} tone={t.tone} size={23} at={t.at} />
      ))}
    </>
  );
};

// 6. The three-way handshake.
const ThreeWayHandshake: FC = () => {
  const { cue } = useScene();
  const steps = [
    { y: 440, from: 430, to: 1490, tone: 'cyan', dashed: false, label: '1. SYN (Seq = X)', at: cue(1, 0.2) },
    { y: 545, from: 1490, to: 430, tone: 'teal', dashed: true, label: '2. SYN-ACK (Seq = Y, Ack = X + 1)', at: cue(1, 1.5) },
    { y: 650, from: 430, to: 1490, tone: 'cyan', dashed: false, label: '3. ACK (Ack = Y + 1)', at: cue(2, 0.2) },
    { y: 765, from: 430, to: 1490, tone: 'green', dashed: false, label: 'GET /books/42', at: cue(3, 0.2) },
    { y: 870, from: 1490, to: 430, tone: 'green', dashed: true, label: '200 OK', at: cue(3, 1.7) },
  ] as const;
  return (
    <>
      <Link from={[420, 365]} to={[420, 930]} at={cue(0, 0.2)} tone="slate" dashed width={3} />
      <Link from={[1500, 365]} to={[1500, 930]} at={cue(0, 0.2)} tone="slate" dashed width={3} />
      <Card x={420} y={310} w={300} h={110} tone="cyan" icon={Monitor} label="Browser" labelSize={22} at={cue(0, 0)} />
      <Card x={1500} y={310} w={340} h={110} tone="teal" icon={Server} label="BookShelf server" labelSize={22} at={cue(0, 0)} />
      {steps.map((s) => (
        <Link
          key={s.label}
          from={[s.from, s.y]}
          to={[s.to, s.y]}
          at={s.at}
          dur={14}
          tone={s.tone}
          dashed={s.dashed}
          arrow
          label={s.label}
          packetAt={s.at}
          packetDur={18}
        />
      ))}
    </>
  );
};

// 7. Setup latency: 1-RTT across an ocean.
const SetupLatency: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[550, 390]} to={[1360, 390]} at={cue(2, 0.4)} tone="amber" arrow label="SYN →" packetAt={cue(2, 0.6)} packetDur={22} />
      <Link from={[1360, 455]} to={[550, 455]} at={cue(2, 1.8)} tone="amber" dashed arrow label="← SYN-ACK" labelSide="below" packetAt={cue(2, 2.0)} packetDur={22} />

      <Card x={380} y={420} w={340} h={150} tone="cyan" icon={Monitor} label="Browser" labelSize={23} at={cue(1, 0.2)} />
      <Card x={1540} y={420} w={360} h={150} tone="teal" icon={Server} label="BookShelf server" sub="Across an ocean" labelSize={22} at={cue(1, 0.2)} />

      <Chip x={960} y={590} text="1-RTT before data" tone="amber" icon={Clock} at={cue(2, 1.2)} />
      <Counter x={960} y={805} from={0} to={150} at={cue(4, 0.5)} appearAt={cue(4, 0.1)} dur={28} label="Handshake alone" suffix=" ms" tone="amber" w={640} size={108} />
    </>
  );
};

// 8. Head-of-line blocking.
const HeadOfLineBlocking: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[920, 420]} to={[1030, 420]} at={cue(2, 1.2)} tone="amber" arrow />
      <Link from={[920, 595]} to={[1030, 595]} at={cue(2, 1.7)} tone="amber" arrow />
      <Link from={[1295, 508]} to={[1420, 508]} at={cue(3, 0.3)} tone="red" dashed />

      <Card x={360} y={420} w={280} h={135} variant="outline" tone="red" icon={TriangleAlert} label="Packet 1" sub="Dropped" labelSize={22} at={cue(2, 0.1)} strikeAt={cue(2, 0.6)} />
      <Chip x={360} y={595} text="Resending P1" tone="amber" size={22} icon={RefreshCw} at={cue(3, 0.8)} />

      <Card x={770} y={420} w={290} h={135} variant="outline" tone="amber" icon={Package} label="Packet 2" sub="Arrived · waiting" labelSize={21} at={cue(2, 1.1)} />
      <Card x={770} y={595} w={290} h={135} variant="outline" tone="amber" icon={Package} label="Packet 3" sub="Arrived · waiting" labelSize={21} at={cue(2, 1.6)} />

      <Card x={1160} y={508} w={270} h={310} variant="outline" tone="red" icon={Clock} label="Buffer" sub="Stalled in order" labelSize={23} at={cue(3, 0.1)} alertAt={cue(3, 0.5)} />
      <Card x={1585} y={508} w={320} h={165} variant="outline" tone="slate" icon={Monitor} label="Receiver app" sub="Blocked" labelSize={23} at={cue(1, 0.2)} />

      <Chip x={960} y={830} text="Head-of-line blocking" tone="red" at={cue(0, 0.4)} />
    </>
  );
};

// 9. UDP lightweight datagrams.
const UdpDatagrams: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={500} y={300} text="No handshake" tone="green" at={cue(0, 0.5)} />
      <Chip x={960} y={300} text="8-byte header" tone="teal" at={cue(1, 0.8)} />
      <Chip x={1420} y={300} text="No retries" tone="amber" at={cue(0, 2.0)} />

      <Link from={[485, 485]} to={[1435, 485]} at={cue(1, 1.3)} tone="green" arrow label="Instant datagrams (0 setup)" packetEvery={22} packetDur={15} />
      <Link from={[485, 710]} to={[860, 710]} at={cue(2, 0.1)} tone="red" dashed />

      <Card x={335} y={590} w={290} h={290} tone="cyan" icon={Monitor} label="Sender" labelSize={24} at={cue(0, 0.1)} />
      <Card x={1585} y={590} w={290} h={290} tone="teal" icon={Server} label="Receiver" labelSize={24} at={cue(0, 0.1)} />
      <Card x={1060} y={710} w={380} h={135} variant="outline" tone="red" icon={TriangleAlert} label="Dropped packet" sub="Stays lost" labelSize={22} at={cue(2, 0.3)} strikeAt={cue(2, 0.9)} />
    </>
  );
};

// 10. TCP versus UDP.
const TcpVsUdp: FC = () => {
  const { cue } = useScene();
  const tcpUses = [
    { y: 560, text: 'Web pages', icon: Globe, at: cue(0, 2.1) },
    { y: 685, text: 'Databases', icon: Database, at: cue(0, 3.0) },
    { y: 810, text: 'Email', icon: Mail, at: cue(0, 3.9) },
  ];
  const udpUses = [
    { y: 560, text: 'DNS lookups', icon: Network, at: cue(1, 1.8) },
    { y: 685, text: 'Voice & video calls', icon: Video, at: cue(1, 2.8) },
    { y: 810, text: 'Live games', icon: Flame, at: cue(1, 4.0) },
  ];
  return (
    <>
      <Card x={540} y={375} w={660} h={155} tone="teal" icon={ShieldCheck} label="TCP" sub="1-RTT · Retries · 20–60 B header" labelSize={28} at={cue(0, 0.2)} />
      <Card x={1380} y={375} w={660} h={155} tone="cyan" icon={Zap} label="UDP" sub="0 setup · Best-effort · 8 B header" labelSize={28} at={cue(1, 0.2)} />
      {tcpUses.map((u) => (
        <Chip key={u.text} x={540} y={u.y} text={u.text} tone="teal" icon={u.icon} size={24} at={u.at} />
      ))}
      {udpUses.map((u) => (
        <Chip key={u.text} x={1380} y={u.y} text={u.text} tone="cyan" icon={u.icon} size={24} at={u.at} />
      ))}
    </>
  );
};

// 11. Live traffic and HTTP/3 (QUIC).
const MythAndHttp3: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={280} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={375}
        w={680}
        h={115}
        variant="outline"
        tone="slate"
        label="“TCP is always better”"
        labelSize={27}
        at={cue(0, 0.2)}
        strikeAt={cue(1, 0.1)}
      />

      <Card
        x={540}
        y={615}
        w={590}
        h={165}
        variant="outline"
        tone="amber"
        icon={Headphones}
        label="Voice call · live game"
        sub="200 ms old audio only adds lag"
        labelSize={23}
        at={cue(1, 0.5)}
      />
      <Chip x={540} y={785} text="Skip old frames" tone="amber" size={23} at={cue(1, 2.7)} />

      <Card
        x={1380}
        y={615}
        w={640}
        h={165}
        tone="teal"
        icon={Zap}
        label="HTTP/3 (QUIC) over UDP"
        sub="Reliable independent streams"
        labelSize={23}
        at={cue(2, 0.3)}
      />
      <Chip x={1380} y={785} text="No cross-file blocking" tone="green" icon={Check} size={23} at={cue(3, 0.3)} />
    </>
  );
};

// 12. Common mistakes: connection reuse and live video.
const ConnectionAndMediaMistakes: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[805, 445]} to={[1075, 445]} at={cue(2, 0.0)} tone="green" arrow />
      <Link from={[805, 735]} to={[1075, 735]} at={cue(3, 2.5)} tone="green" arrow />

      <Card
        x={510}
        y={445}
        w={580}
        h={165}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="New TCP per request"
        sub="Repeats 1-RTT every call"
        labelSize={22}
        at={cue(1, 0.2)}
        strikeAt={cue(1, 1.8)}
      />
      <Card
        x={1395}
        y={445}
        w={620}
        h={165}
        tone="green"
        icon={RefreshCw}
        label="Keep-alive & pools"
        sub="Reuse open connections"
        labelSize={23}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 1.1) }}
      />

      <Card
        x={510}
        y={735}
        w={580}
        h={165}
        variant="outline"
        tone="red"
        icon={Video}
        label="TCP for live video"
        sub="1 dropped frame freezes stream"
        labelSize={22}
        at={cue(3, 0.2)}
        strikeAt={cue(3, 2.0)}
      />
      <Card
        x={1395}
        y={735}
        w={620}
        h={165}
        tone="cyan"
        icon={Zap}
        label="UDP for live media"
        sub="Smoothly skips 1 frame"
        labelSize={23}
        at={cue(3, 2.7)}
        badge={{ kind: 'check', at: cue(3, 3.6) }}
      />
    </>
  );
};

// 13. Common mistakes: blocking all ICMP.
const BlockingIcmp: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[525, 445]} to={[785, 445]} at={cue(0, 0.8)} tone="teal" arrow packetAt={cue(0, 1.0)} packetDur={18} />
      <Link from={[1135, 445]} to={[1395, 445]} at={cue(2, 0.9)} tone="red" dashed />

      <Card x={360} y={445} w={330} h={155} tone="teal" icon={Server} label="BookShelf server" sub="Large response" labelSize={21} at={cue(0, 0.2)} />
      <Card
        x={960}
        y={445}
        w={350}
        h={155}
        tone="amber"
        icon={ShieldAlert}
        label="Firewall"
        sub="Blocks all ICMP"
        labelSize={23}
        at={cue(0, 1.4)}
        alertAt={cue(1, 0.3)}
        badge={{ kind: 'x', at: cue(1, 0.7) }}
      />
      <Card
        x={1560}
        y={445}
        w={330}
        h={155}
        variant="outline"
        tone="slate"
        icon={Monitor}
        label="Browser"
        sub="Hangs silently"
        labelSize={22}
        at={cue(2, 0.8)}
        downAt={cue(2, 1.2)}
      />

      <Link from={[875, 765]} to={[1075, 765]} at={cue(1, 2.0)} tone="red" arrow />
      <Card
        x={580}
        y={765}
        w={580}
        h={140}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="ICMP Fragmentation Needed"
        sub="Dropped at firewall"
        labelSize={20}
        at={cue(1, 0.2)}
        strikeAt={cue(1, 1.6)}
      />
      <Card
        x={1375}
        y={765}
        w={580}
        h={140}
        variant="outline"
        tone="red"
        label="Path MTU Discovery"
        sub="Breaks · large replies hang"
        labelSize={22}
        at={cue(1, 2.2)}
      />
    </>
  );
};

// 14. Close: recap, then next lesson.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'IP: best-effort packets (1,500 B MTU)',
    'TCP: reliable stream · 1-RTT · head-of-line blocking',
    'UDP: 8-byte datagrams · zero setup delay',
    'HTTP/3 (QUIC): reliable streams over UDP',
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
              left: 380,
              top: 285 + i * 84,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 30,
              letterSpacing: '0.05em',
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
                flexShrink: 0,
              }}
            >
              <Check size={30} strokeWidth={3.2} />
            </span>
            {r}
          </div>
        );
      })}
      <Card x={960} y={765} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 3.2 DNS resolution" labelSize={26} at={cue(1, 0.2)} />
      <Label x={960} y={915} size={26} font="mono" tone="slate" at={cue(1, 1.0)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: TCP and UDP stacked above the best-effort IP packet layer. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1500, 635]} to={[1340, 470]} at={-1} tone="slate" arrow />
    <Link from={[1500, 635]} to={[1660, 470]} at={-1} tone="slate" arrow />
    <Card x={1340} y={385} w={270} h={160} tone="teal" icon={ShieldCheck} label="TCP" sub="Reliable · 1-RTT" labelSize={26} at={-1} />
    <Card x={1660} y={385} w={270} h={160} tone="cyan" icon={Zap} label="UDP" sub="8-byte · Instant" labelSize={26} at={-1} />
    <Card x={1500} y={725} w={520} h={165} variant="outline" tone="amber" icon={Package} label="IP packets" sub="Best-effort · 1,500 B MTU" labelSize={26} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 3.1', title: 'IP packets, ==TCP== and UDP', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 13.5 },
  { Scene: PacketSwitching, still: 13.8 },
  { Scene: BestEffort, still: 11.2 },
  { Scene: MaximumTransmissionUnit, still: 13.6 },
  { Scene: TcpReliableStream, still: 14.8 },
  { Scene: ThreeWayHandshake, still: 13.0 },
  { Scene: SetupLatency, still: 14.8 },
  { Scene: HeadOfLineBlocking, still: 11.4 },
  { Scene: UdpDatagrams, still: 11.8 },
  { Scene: TcpVsUdp, still: 11.5 },
  { Scene: MythAndHttp3, still: 17.8 },
  { Scene: ConnectionAndMediaMistakes, still: 14.4 },
  { Scene: BlockingIcmp, still: 11.4 },
  { Scene: Close, still: 11.2 },
];
