// Scenes for lesson 3.3, "TLS and HTTPS". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Check,
  Clock,
  Coffee,
  Cpu,
  Database,
  FileBadge,
  Globe,
  KeyRound,
  Lock,
  LockOpen,
  Network,
  RefreshCw,
  Server,
  ShieldAlert,
  ShieldCheck,
  ShieldOff,
  TriangleAlert,
  User,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import {
  Bar,
  Card,
  Chip,
  Counter,
  Label,
  Link,
  ease,
  useScene,
  useTheme,
  type SceneDef,
  type ThumbnailDef,
} from '@engine';

/* --------------------------------------------------------------- helpers */

const GuaranteeStrip: FC<{ active: 1 | 2 | 3; at?: number }> = ({ active, at = -1 }) => {
  const items = [
    { num: 1 as const, label: '1. Confidentiality', x: 470 },
    { num: 2 as const, label: '2. Authentication', x: 960 },
    { num: 3 as const, label: '3. Integrity', x: 1450 },
  ];
  return (
    <>
      {items.map((it) => {
        const isOn = it.num === active;
        return (
          <Card
            key={it.num}
            x={it.x}
            y={270}
            w={420}
            h={86}
            variant={isOn ? 'solid' : 'outline'}
            tone={isOn ? 'teal' : 'slate'}
            label={it.label}
            labelSize={22}
            at={at}
          />
        );
      })}
    </>
  );
};

/* --------------------------------------------------------------- scenes */

// 1. Hook: Reader on coffee shop Wi-Fi -> Public routers (snoop/inject) -> BookShelf (Plain HTTP).
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[490, 540]} to={[745, 540]} at={cue(1, 0.2)} tone="red" arrow label="Password & card" labelSide="above" packetEvery={24} packetDur={18} />
      <Link from={[1175, 540]} to={[1430, 540]} at={cue(1, 0.8)} tone="red" arrow label="Unencrypted bytes" labelSide="above" packetEvery={24} packetDur={18} />
      <Card x={300} y={540} w={370} h={210} variant="outline" tone="slate" icon={Coffee} label="Reader" sub="Coffee shop Wi-Fi" labelSize={26} at={cue(0, 0.2)} />
      <Card
        x={960}
        y={540}
        w={420}
        h={220}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="Public routers"
        sub="Snoop or inject fake content"
        labelSize={25}
        at={cue(1, 0.4)}
        alertAt={cue(2, 0.1)}
        badge={{ kind: 'warn', at: cue(2, 0.3) }}
      />
      <Card x={1620} y={540} w={370} h={210} variant="outline" tone="amber" icon={LockOpen} label="BookShelf server" sub="Plain HTTP · unencrypted" labelSize={24} at={cue(0, 0.7)} />
      <Chip x={960} y={850} text="Plain text across every network hop" tone="red" size={23} at={cue(2, 0.6)} />
    </>
  );
};

// 2. HTTPS and TLS: Reader -> glowing TLS tunnel -> BookShelf port 443 + 3 chips.
const HttpsAndTls: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[490, 495]} to={[725, 495]} at={cue(0, 0.4)} tone="teal" arrow packetEvery={22} packetDur={16} />
      <Link from={[1195, 495]} to={[1430, 495]} at={cue(0, 0.9)} tone="teal" arrow packetEvery={22} packetDur={16} />
      <Card x={305} y={495} w={360} h={205} variant="outline" tone="slate" icon={User} label="Reader" sub="Browser" labelSize={26} at={cue(0, 0.1)} />
      <Card
        x={960}
        y={495}
        w={460}
        h={225}
        tone="teal"
        icon={Lock}
        label="TLS tunnel"
        sub="HTTPS = HTTP inside TLS"
        labelSize={28}
        at={cue(0, 0.5)}
        badge={{ kind: 'check', at: cue(0, 1.4) }}
      />
      <Card x={1615} y={495} w={360} h={205} variant="outline" tone="teal" icon={Server} label="BookShelf server" sub="Port 443" labelSize={25} at={cue(0, 1.0)} />
      <Chip x={430} y={820} text="Encrypts connections" tone="teal" size={22} at={cue(1, 0.4)} />
      <Chip x={960} y={820} text="Verifies identity" tone="blue" size={22} at={cue(2, 0.1)} />
      <Chip x={1490} y={820} text="Detects tampering" tone="green" size={22} at={cue(2, 1.0)} />
    </>
  );
};

// 3. Guarantee 1: Confidentiality hides passwords, cookies, orders into ciphertext.
const GuaranteeConfidentiality: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <GuaranteeStrip active={1} at={cue(0, 0.1)} />
      <Link from={[550, 565]} to={[745, 565]} at={cue(2, 0.2)} tone="teal" arrow packetEvery={24} packetDur={18} />
      <Link from={[1195, 565]} to={[1375, 565]} at={cue(2, 1.1)} tone="slate" dashed arrow label="Sees only" labelSide="above" />
      <Card x={345} y={565} w={400} h={200} variant="outline" tone="blue" icon={KeyRound} label="Secrets" sub="Passwords · cookies · orders" labelSize={24} at={cue(2, 0.0)} />
      <Card
        x={970}
        y={565}
        w={440}
        h={215}
        tone="green"
        icon={Lock}
        label="Unreadable ciphertext"
        sub="Encrypted by TLS"
        labelSize={24}
        at={cue(2, 0.5)}
        badge={{ kind: 'check', at: cue(2, 1.4) }}
      />
      <Card
        x={1580}
        y={565}
        w={400}
        h={200}
        variant="outline"
        tone="red"
        icon={ShieldOff}
        label="Eavesdropper"
        sub="Only scrambled bytes"
        labelSize={24}
        at={cue(2, 1.2)}
        badge={{ kind: 'x', at: cue(3, 0.3) }}
      />
      <Chip x={960} y={860} text="No plaintext secrets on the wire" tone="green" size={22} at={cue(3, 0.5)} />
    </>
  );
};

// 4. Guarantee 2: Authentication with X.509 certificate signed by Trusted CA.
const GuaranteeAuthentication: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <GuaranteeStrip active={2} at={-1} />
      <Link from={[530, 545]} to={[1320, 545]} at={cue(1, 0.3)} tone="blue" arrow label="X.509 certificate · signed by trusted CA" labelSide="above" packetAt={cue(1, 0.9)} />
      <Link from={[725, 845]} to={[480, 648]} at={cue(1, 0.8)} tone="cyan" dashed arrow label="Signs cert" labelSide="below" />
      <Card x={340} y={545} w={380} h={205} tone="blue" icon={Server} label="BookShelf server" sub="Presents certificate" labelSize={25} at={cue(1, 0.1)} />
      <Card x={935} y={855} w={420} h={145} variant="outline" tone="cyan" icon={FileBadge} label="Trusted CA" sub="Certificate Authority" labelSize={24} at={cue(1, 0.6)} />
      <Card
        x={1545}
        y={545}
        w={450}
        h={205}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Browser"
        sub="Matches bookshelf.example · not expired"
        labelSize={25}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 1.4) }}
      />
    </>
  );
};

// 5. Guarantee 3: Integrity via MAC catches even 1 bit modified in flight.
const GuaranteeIntegrity: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <GuaranteeStrip active={3} at={-1} />
      <Link from={[515, 565]} to={[1405, 565]} at={cue(1, 0.1)} tone="teal" arrow label="Data + MAC (message authentication code)" labelSide="above" packetAt={cue(1, 0.8)} />
      <Link from={[960, 725]} to={[960, 580]} at={cue(2, 0.2)} tone="red" arrow />
      <Card x={335} y={565} w={350} h={200} tone="teal" icon={Server} label="BookShelf server" sub="Attaches MAC" labelSize={24} at={cue(0, 0.2)} />
      <Card
        x={1585}
        y={565}
        w={350}
        h={200}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Browser"
        sub="Verifies every bit"
        labelSize={24}
        at={cue(1, 0.4)}
        badge={{ kind: 'check', at: cue(1, 1.3) }}
      />
      <Card
        x={960}
        y={800}
        w={440}
        h={150}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="Attacker"
        sub="Modifies 1 bit in flight"
        labelSize={23}
        at={cue(2, 0.0)}
        alertAt={cue(2, 0.5)}
        strikeAt={cue(2, 1.1)}
      />
      <Chip x={1585} y={800} text="Tamper detected" tone="red" size={22} at={cue(2, 1.3)} />
    </>
  );
};

// 6. TLS 1.3 halves handshake latency: TLS 1.2 (2 round trips) vs TLS 1.3 (1-RTT).
const TlsOneThreeSpeed: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={520} y={445} w={680} h={250} variant="outline" tone="amber" icon={Clock} label="TLS 1.2" sub="2 round trips after TCP" labelSize={28} at={cue(0, 0.2)} />
      <Bar x={230} y={640} w={580} h={38} tone="amber" at={cue(0, 0.7)} dur={22} />
      <Bar x={230} y={705} w={580} h={38} tone="amber" at={cue(1, 0.2)} dur={22} />
      <Label x={520} y={765} size={22} tone="amber" at={cue(1, 0.6)}>
        2 round trips before first HTTP request
      </Label>

      <Card
        x={1400}
        y={445}
        w={680}
        h={250}
        tone="teal"
        icon={Zap}
        label="TLS 1.3 · RFC 8446"
        sub="1-RTT · key share in first message"
        labelSize={28}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.6) }}
      />
      <Bar x={1110} y={640} w={580} h={38} tone="teal" at={cue(2, 0.6)} dur={20} />
      <Label x={1400} y={705} size={22} tone="teal" at={cue(3, 0.2)}>
        1 round trip — latency cut in half
      </Label>

      <Chip x={960} y={880} text="Halves latency & mandates forward secrecy" tone="teal" size={23} at={cue(3, 0.8)} />
    </>
  );
};

// 7. Handshake part 1: ClientHello -> <- ServerHello + Certificate + Finished.
const HandshakePartOne: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link
        from={[515, 455]}
        to={[1405, 455]}
        at={cue(1, 0.1)}
        tone="blue"
        arrow
        label="ClientHello · cipher list + key share"
        labelSide="above"
        packetAt={cue(1, 0.7)}
      />
      <Link
        from={[1405, 625]}
        to={[515, 625]}
        at={cue(3, 0.1)}
        tone="teal"
        dashed
        arrow
        label="ServerHello + Certificate + Finished"
        labelSide="below"
        packetAt={cue(3, 0.8)}
      />
      <Card x={320} y={540} w={380} h={280} variant="outline" tone="blue" icon={Globe} label="Browser" sub="Reader's laptop" labelSize={26} at={cue(0, 0.1)} />
      <Card x={1600} y={540} w={380} h={280} tone="teal" icon={Server} label="BookShelf server" sub="Port 443 · after TCP" labelSize={25} at={cue(0, 0.3)} />
      <Chip x={960} y={860} text="1-RTT handshake · identity + key shares" tone="teal" size={23} at={cue(3, 1.5)} />
    </>
  );
};

// 8. Handshake part 2: ECDHE identical session key + Finished + GET /checkout + 200 OK.
const HandshakePartTwo: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link
        from={[515, 480]}
        to={[1405, 480]}
        at={cue(2, 0.1)}
        tone="green"
        arrow
        label="Finished + encrypted GET /checkout"
        labelSide="above"
        packetAt={cue(2, 0.6)}
      />
      <Link
        from={[1405, 635]}
        to={[515, 635]}
        at={cue(3, 0.1)}
        tone="teal"
        dashed
        arrow
        label="Encrypted HTTP 200 OK"
        labelSide="below"
        packetAt={cue(3, 0.5)}
      />
      <Card
        x={320}
        y={555}
        w={380}
        h={280}
        variant="outline"
        tone="green"
        icon={KeyRound}
        label="Browser"
        sub="Session key (ECDHE)"
        labelSize={26}
        at={cue(0, 0.2)}
        badge={{ kind: 'check', at: cue(1, 1.2) }}
      />
      <Card
        x={1600}
        y={555}
        w={380}
        h={280}
        tone="green"
        icon={KeyRound}
        label="BookShelf server"
        sub="Identical session key"
        labelSize={25}
        at={cue(0, 0.4)}
        badge={{ kind: 'check', at: cue(1, 1.2) }}
      />
      <Chip x={960} y={865} text="Secret key never crosses the wire" tone="green" size={23} at={cue(1, 1.5)} />
    </>
  );
};

// 9. Hybrid encryption: Asymmetric (handshake, CPU-heavy) -> Symmetric (AES-GCM / ChaCha20-Poly1305, gigabit).
const HybridEncryption: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[790, 540]} to={[1130, 540]} at={cue(2, 0.2)} tone="teal" arrow label="Switch after handshake" labelSide="above" packetAt={cue(3, 0.2)} />
      <Card
        x={480}
        y={540}
        w={600}
        h={270}
        variant="outline"
        tone="blue"
        icon={Cpu}
        label="Asymmetric (handshake)"
        sub="Proves identity · agrees on key · CPU-heavy"
        labelSize={26}
        at={cue(0, 0.2)}
      />
      <Card
        x={1440}
        y={540}
        w={600}
        h={270}
        tone="teal"
        icon={Zap}
        label="Symmetric (data)"
        sub="AES-GCM · ChaCha20-Poly1305 · gigabit speeds"
        labelSize={26}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 1.4) }}
      />
      <Chip x={960} y={850} text="Asymmetric once · fast symmetric for traffic" tone="teal" size={22} at={cue(3, 1.6)} />
    </>
  );
};

// 10. Forward secrecy: ephemeral ECDHE keys discarded -> stolen private key cannot decrypt past traffic.
const ForwardSecrecy: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[1160, 540]} to={[760, 540]} at={cue(2, 0.4)} tone="red" dashed arrow label="Cannot decrypt past traffic" labelSide="above" />
      <Card
        x={475}
        y={540}
        w={560}
        h={250}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Recorded past sessions"
        sub="Temporary ECDHE keys discarded"
        labelSize={25}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.8) }}
      />
      <Card
        x={1445}
        y={540}
        w={560}
        h={250}
        variant="outline"
        tone="red"
        icon={KeyRound}
        label="Stolen private key"
        sub="Compromised years later"
        labelSize={25}
        at={cue(2, 0.1)}
        alertAt={cue(2, 0.6)}
        strikeAt={cue(3, 0.2)}
        badge={{ kind: 'x', at: cue(3, 0.5) }}
      />
      <Chip x={960} y={850} text="Ephemeral keys created and discarded per session" tone="green" size={22} at={cue(0, 0.5)} />
    </>
  );
};

// 11. Myth: HTTPS protects data inside DB vs TLS encrypts ONLY in transit (at rest needs Ch. 17).
const InTransitMyth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={245} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={335}
        w={980}
        h={115}
        variant="outline"
        tone="slate"
        label="HTTPS protects data inside the database"
        sub="Actually: TLS encrypts only in transit over the wire"
        labelSize={25}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.1)}
      />
      <Link from={[435, 675]} to={[735, 675]} at={cue(1, 0.8)} tone="green" arrow label="Encrypted in transit" labelSide="above" packetEvery={24} packetDur={18} />
      <Link from={[1165, 675]} to={[1445, 675]} at={cue(2, 0.6)} tone="amber" dashed arrow label="Plain bytes arrive" labelSide="above" />
      <Card x={265} y={675} w={330} h={195} variant="outline" tone="green" icon={Globe} label="Browser" sub="TLS encrypted" labelSize={24} at={cue(1, 0.5)} />
      <Card x={950} y={675} w={420} h={195} tone="teal" icon={Server} label="BookShelf server" sub="Decrypted on arrival" labelSize={24} at={cue(2, 0.1)} />
      <Card
        x={1645}
        y={675}
        w={390}
        h={195}
        variant="outline"
        tone="amber"
        icon={Database}
        label="Database & backups"
        sub="Needs encryption at rest · Ch. 17"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'warn', at: cue(3, 1.2) }}
      />
    </>
  );
};

// 12. Common mistakes: disabling certificate checks + letting certificates expire.
const CertificateMistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    {
      y: 420,
      bad: 'Disable cert checks',
      badSub: 'rejectUnauthorized: false · curl -k',
      good: 'Verify certificates',
      goodSub: 'Stops server impersonation',
      badAt: cue(1, 0.1),
      strikeAt: cue(1, 1.8),
      goodAt: cue(2, 0.2),
    },
    {
      y: 710,
      bad: 'Expired certificates',
      badSub: 'Blocks browsers · instant outage',
      good: 'Automate renewals',
      goodSub: "ACME · Let's Encrypt",
      badAt: cue(3, 0.1),
      strikeAt: cue(3, 1.8),
      goodAt: cue(4, 0.1),
    },
  ];
  return (
    <>
      {rows.map((r) => (
        <Link key={`${r.bad}-l`} from={[865, r.y]} to={[1055, r.y]} at={r.goodAt - 4} tone="green" arrow />
      ))}
      {rows.map((r) => (
        <Card
          key={r.bad}
          x={500}
          y={r.y}
          w={720}
          h={205}
          variant="outline"
          tone="red"
          icon={TriangleAlert}
          label={r.bad}
          sub={r.badSub}
          labelSize={25}
          at={r.badAt}
          strikeAt={r.strikeAt}
        />
      ))}
      {rows.map((r) => (
        <Card
          key={r.good}
          x={1420}
          y={r.y}
          w={720}
          h={205}
          variant="outline"
          tone="green"
          icon={RefreshCw}
          label={r.good}
          sub={r.goodSub}
          labelSize={25}
          at={r.goodAt}
          badge={{ kind: 'check', at: r.goodAt + 12 }}
        />
      ))}
    </>
  );
};

// 13. Cold connection latency: TCP (1-RTT) + TLS 1.3 (1-RTT) -> Counter to 300 ms across an ocean.
const ColdConnectionLatency: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[660, 415]} to={[995, 515]} at={cue(1, 0.4)} tone="blue" arrow />
      <Link from={[660, 685]} to={[995, 585]} at={cue(1, 1.2)} tone="teal" arrow />
      <Card x={420} y={415} w={470} h={190} variant="outline" tone="blue" icon={Network} label="TCP handshake" sub="1-RTT" labelSize={26} at={cue(1, 0.1)} />
      <Card x={420} y={685} w={470} h={190} variant="outline" tone="teal" icon={Lock} label="TLS 1.3 handshake" sub="1-RTT" labelSize={26} at={cue(1, 0.9)} />
      <Counter x={1360} y={550} from={0} to={300} at={cue(2, 0.1)} dur={36} appearAt={cue(1, 1.4)} label="2 full round trips across an ocean" suffix=" ms" tone="amber" w={720} size={136} />
      <Chip x={960} y={880} text="Before the first byte of HTML arrives" tone="amber" size={23} at={cue(2, 1.8)} />
    </>
  );
};

// 14. Close: recap checklist + Next lesson 3.4 Content delivery networks.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Confidentiality · authentication · integrity',
    'TLS 1.3 handshake in 1-RTT',
    'Hybrid encryption & forward secrecy',
    'In transit only · automate cert renewals',
  ];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.1 + i * 0.45), 10);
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
      <Card x={960} y={775} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 3.4 Content delivery networks" labelSize={26} at={cue(1, 0.2)} />
      <Label x={960} y={925} size={26} font="mono" tone="slate" at={cue(2, 0.2)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: Browser -> TLS 1.3 · 1-RTT -> Encrypted HTTPS. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1500, 335]} to={[1500, 470]} at={-1} tone="slate" arrow />
    <Link from={[1500, 610]} to={[1500, 745]} at={-1} tone="slate" arrow />
    <Card x={1500} y={265} w={450} h={140} tone="blue" icon={Globe} label="Browser" sub="ClientHello + key share" labelSize={25} at={-1} />
    <Card x={1500} y={540} w={450} h={140} tone="teal" icon={ShieldCheck} label="TLS 1.3 · 1-RTT" sub="X.509 cert · ECDHE" labelSize={25} at={-1} />
    <Card x={1500} y={815} w={450} h={140} tone="green" icon={Lock} label="Encrypted HTTPS" sub="Forward secrecy" labelSize={25} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 3.3', title: '==TLS== and HTTPS', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 13.5 },
  { Scene: HttpsAndTls, still: 12.8 },
  { Scene: GuaranteeConfidentiality, still: 14.5 },
  { Scene: GuaranteeAuthentication, still: 12.5 },
  { Scene: GuaranteeIntegrity, still: 9.0 },
  { Scene: TlsOneThreeSpeed, still: 14.2 },
  { Scene: HandshakePartOne, still: 13.8 },
  { Scene: HandshakePartTwo, still: 13.0 },
  { Scene: HybridEncryption, still: 12.2 },
  { Scene: ForwardSecrecy, still: 13.8 },
  { Scene: InTransitMyth, still: 16.5 },
  { Scene: CertificateMistakes, still: 16.5 },
  { Scene: ColdConnectionLatency, still: 14.2 },
  { Scene: Close, still: 12.2 },
];
