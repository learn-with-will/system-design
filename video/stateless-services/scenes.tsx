// Scenes for lesson 7.2, "Stateless services and session storage". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Check,
  Clock,
  Cookie,
  Database,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  Lock,
  Pin,
  RefreshCw,
  Server,
  ShieldAlert,
  ShieldCheck,
  Unlock,
  User,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: Server 2 logs out your shopper when session lives in Server 1 RAM.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[490, 485]} to={[815, 380]} at={cue(1, 0.2)} tone="teal" arrow label="1. Sign in + 2 books" packetAt={cue(1, 0.4)} packetDur={16} />
      <Link from={[490, 565]} to={[815, 670]} at={cue(2, 0.2)} tone="red" arrow label="2. Checkout" labelSide="below" packetAt={cue(2, 0.5)} packetDur={16} />
      <Card x={320} y={525} w={340} h={180} tone="cyan" icon={Globe} label="Reader browser" sub="3 API servers running" labelSize={24} at={cue(0, 0.2)} />
      <Card x={1030} y={380} w={430} h={155} tone="teal" icon={Server} label="Server 1" sub="Session in local RAM" labelSize={25} at={cue(1, 0.0)} />
      <Card
        x={1030}
        y={670}
        w={430}
        h={155}
        tone="blue"
        icon={Server}
        label="Server 2"
        sub="No session found"
        labelSize={25}
        at={cue(2, 0.1)}
        alertAt={cue(2, 1.4)}
        badge={{ kind: 'x', at: cue(2, 2.0) }}
      />
      <Card x={1560} y={525} w={340} h={155} variant="outline" tone="slate" icon={Server} label="Server 3" sub="Pool server" labelSize={24} at={cue(0, 0.5)} />
      <Chip x={960} y={880} text="Logged out mid-checkout" tone="red" at={cue(2, 2.4)} />
    </>
  );
};

// 2. The key idea: any server must answer any request.
const KeyIdea: FC = () => {
  const { cue } = useScene();
  const servers = [
    { x: 440, label: 'Server 1', at: cue(1, 0.2), checkAt: cue(2, 1.5) },
    { x: 960, label: 'Server 2', at: cue(1, 0.8), checkAt: cue(2, 2.1) },
    { x: 1480, label: 'Server 3', at: cue(1, 1.4), checkAt: cue(2, 2.7) },
  ];
  return (
    <>
      <Chip x={960} y={265} text="Any server → any request" tone="teal" at={cue(0, 0.3)} />
      {servers.map((s) => (
        <Link key={s.label} from={[960, 505]} to={[s.x, 667]} at={s.at - 4} tone="teal" width={3} arrow packetAt={s.at + 4} packetDur={14} />
      ))}
      <Card x={960} y={430} w={440} h={150} tone="cyan" icon={Globe} label="Reader browser" sub="No sticky memory needed" labelSize={25} at={cue(0, 0.1)} />
      {servers.map((s) => (
        <Card
          key={s.label}
          x={s.x}
          y={750}
          w={420}
          h={165}
          variant="outline"
          tone="teal"
          icon={Server}
          label={s.label}
          sub="No local RAM or disk state"
          labelSize={24}
          at={s.at}
          badge={{ kind: 'check', at: s.checkAt }}
        />
      ))}
    </>
  );
};

// 3. The sticky session trap.
const StickySessionTrap: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[530, 410]} to={[810, 495]} at={cue(0, 0.8)} tone="amber" arrow label="Pinned" />
      <Link from={[530, 650]} to={[810, 565]} at={cue(0, 1.1)} tone="amber" arrow label="Pinned" labelSide="below" />
      <Card x={370} y={410} w={320} h={145} tone="cyan" icon={User} label="Reader A" sub="Sticky visit" labelSize={24} at={cue(0, 0.2)} />
      <Card x={370} y={650} w={320} h={145} tone="cyan" icon={User} label="Reader B" sub="Sticky visit" labelSize={24} at={cue(0, 0.5)} />
      <Card
        x={1040}
        y={530}
        w={460}
        h={195}
        tone="amber"
        icon={Pin}
        label="Server 1"
        sub="Crash or deploy restart"
        labelSize={26}
        at={cue(0, 0.3)}
        alertAt={cue(2, 0.5)}
        badge={{ kind: 'x', at: cue(2, 1.7) }}
      />
      <Card x={1570} y={530} w={330} h={160} variant="outline" tone="slate" icon={Server} label="Server 2" sub="Cannot take over" labelSize={24} at={cue(1, 0.4)} />
      <Chip x={960} y={875} text="All pinned sessions lost" tone="red" at={cue(3, 0.4)} />
    </>
  );
};

// 4. Externalizing state into shared stores.
const ExternalizingState: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[490, 540]} to={[660, 540]} at={cue(0, 0.4)} tone="teal" arrow packetAt={cue(2, 0.4)} packetDur={16} />
      <Link from={[1060, 495]} to={[1260, 340]} at={cue(0, 1.2)} tone="green" arrow />
      <Link from={[1060, 540]} to={[1260, 540]} at={cue(1, 0.0)} tone="blue" arrow />
      <Link from={[1060, 585]} to={[1260, 740]} at={cue(1, 1.0)} tone="violet" arrow />
      <Card x={320} y={540} w={340} h={170} tone="cyan" icon={Globe} label="Reader browser" sub="Request 1 & Request 2" labelSize={24} at={cue(0, 0.1)} />
      <Card x={860} y={540} w={400} h={190} tone="teal" icon={Layers} label="Server pool" sub="Server 1 & Server 2 · Stateless" labelSize={25} at={cue(0, 0.5)} />
      <Card x={1480} y={340} w={440} h={135} variant="outline" tone="green" icon={Database} label="Shared Redis" sub="Sessions & carts" labelSize={24} at={cue(0, 1.4)} />
      <Card x={1480} y={540} w={440} h={135} variant="outline" tone="blue" icon={Database} label="PostgreSQL" sub="Books & orders" labelSize={24} at={cue(1, 0.1)} />
      <Card x={1480} y={740} w={440} h={135} variant="outline" tone="violet" icon={HardDrive} label="Object storage" sub="Uploaded files" labelSize={24} at={cue(1, 1.1)} />
      <Chip x={960} y={910} text="Kill, upgrade, or auto-scale in seconds" tone="green" at={cue(2, 1.2)} />
    </>
  );
};

// 5. Two ways to handle sessions: centralized Redis vs signed JWTs.
const TwoDesigns: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={275} text="Sessions outside app server RAM" tone="teal" at={cue(0, 0.2)} />
      <Link from={[960, 320]} to={[560, 445]} at={cue(1, 0.3)} tone="green" arrow />
      <Link from={[960, 320]} to={[1360, 445]} at={cue(1, 1.9)} tone="blue" arrow />
      <Card x={560} y={575} w={560} h={250} variant="outline" tone="green" icon={Database} label="Centralized Redis" sub="Shared session store" labelSize={28} at={cue(1, 0.5)} />
      <Card x={1360} y={575} w={560} h={250} variant="outline" tone="blue" icon={KeyRound} label="Signed JWT" sub="RFC 7519 · Client-carried token" labelSize={28} at={cue(1, 2.1)} />
      <Chip x={560} y={790} text="Server-side store" tone="green" size={23} at={cue(1, 1.2)} />
      <Chip x={1360} y={790} text="User ID · Roles · Expiration" tone="blue" size={23} at={cue(3, 1.4)} />
    </>
  );
};

// 6. Trade network speed for instant logout.
const SpeedVsLogout: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={530}
        y={500}
        w={640}
        h={240}
        variant="outline"
        tone="green"
        icon={Database}
        label="Redis session store"
        sub="1 network call · ~0.5 ms"
        labelSize={27}
        at={cue(0, 0.2)}
        badge={{ kind: 'check', at: cue(1, 1.4) }}
      />
      <Card
        x={1390}
        y={500}
        w={640}
        h={240}
        variant="outline"
        tone="blue"
        icon={KeyRound}
        label="JWT access token"
        sub="Local CPU check · 0 network calls"
        labelSize={27}
        at={cue(2, 0.2)}
        badge={{ kind: 'warn', at: cue(3, 0.4) }}
      />
      <Chip x={530} y={735} text="Instant logout · DEL session:<id>" tone="green" size={23} at={cue(1, 0.4)} />
      <Chip x={1390} y={735} text="Hard to revoke until expiry" tone="amber" size={23} at={cue(3, 0.2)} />
    </>
  );
};

// 7. Compare cookie size and role freshness.
const SizeAndRoles: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={710} y={295} caps size={24} tone="green" weight={700} at={cue(0, 0.1)}>
        Redis session
      </Label>
      <Label x={1370} y={295} caps size={24} tone="amber" weight={700} at={cue(1, 0.1)}>
        JWT access token
      </Label>

      <Label x={250} y={460} caps size={21} tone="slate" w={320} at={cue(0, 0.3)}>
        Cookie / header size
      </Label>
      <Card x={710} y={460} w={520} h={155} variant="outline" tone="green" icon={Cookie} label="~36-byte random ID" sub="Tiny session pointer" labelSize={24} at={cue(0, 0.5)} />
      <Card x={1370} y={460} w={520} h={155} variant="outline" tone="amber" icon={Cookie} label="Hundreds of bytes" sub="Sent on every request" labelSize={24} at={cue(1, 0.2)} />

      <Label x={250} y={715} caps size={21} tone="slate" w={320} at={cue(0, 2.5)}>
        Role freshness
      </Label>
      <Card
        x={710}
        y={715}
        w={520}
        h={155}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Always up to date"
        sub="Read fresh from Redis"
        labelSize={24}
        at={cue(0, 2.8)}
        badge={{ kind: 'check', at: cue(0, 3.8) }}
      />
      <Card
        x={1370}
        y={715}
        w={520}
        h={155}
        variant="outline"
        tone="amber"
        icon={Clock}
        label="Stale until refresh"
        sub="Frozen until token expires"
        labelSize={24}
        at={cue(2, 0.2)}
        badge={{ kind: 'warn', at: cue(2, 1.4) }}
      />
    </>
  );
};

// 8. The JWT encryption myth.
const JwtMyth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={270} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={360}
        w={860}
        h={110}
        variant="outline"
        tone="slate"
        label="“JWTs are encrypted and hide private data”"
        labelSize={25}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.2)}
      />
      <Link from={[550, 600]} to={[740, 600]} at={cue(1, 1.4)} tone="amber" arrow />
      <Link from={[1180, 600]} to={[1360, 600]} at={cue(2, 0.1)} tone="red" arrow />
      <Card x={360} y={600} w={380} h={160} tone="blue" icon={KeyRound} label="Signed JWT (JWS)" sub="Not encrypted" labelSize={24} at={cue(1, 0.6)} />
      <Card x={960} y={600} w={440} h={160} tone="amber" icon={Unlock} label="Base64URL decoded" sub="Readable by anyone" labelSize={24} at={cue(1, 2.0)} />
      <Card
        x={1560}
        y={600}
        w={400}
        h={160}
        tone="red"
        icon={ShieldAlert}
        label="Readable payload"
        sub="sub: usr_482 · role: reader"
        labelSize={24}
        at={cue(2, 0.2)}
        badge={{ kind: 'x', at: cue(2, 1.4) }}
      />
      <Chip x={960} y={845} text="Never store passwords or secrets" tone="red" at={cue(2, 1.8)} />
    </>
  );
};

// 9. The hybrid compromise: short-lived JWTs + Redis refresh tokens.
const HybridCompromise: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[520, 495]} to={[880, 405]} at={cue(1, 0.1)} tone="teal" arrow packetAt={cue(1, 0.5)} packetDur={16} />
      <Link from={[520, 575]} to={[880, 665]} at={cue(2, 0.1)} tone="green" arrow packetAt={cue(2, 0.5)} packetDur={16} />
      <Card x={360} y={535} w={320} h={185} tone="cyan" icon={Globe} label="Client" sub="Access + refresh pair" labelSize={24} at={cue(0, 0.2)} />
      <Card x={1220} y={405} w={680} h={165} variant="outline" tone="teal" icon={KeyRound} label="Short-lived JWT" sub="5–15 minutes · Fast local API checks" labelSize={26} at={cue(1, 0.3)} />
      <Card
        x={1220}
        y={665}
        w={680}
        h={165}
        variant="outline"
        tone="green"
        icon={RefreshCw}
        label="Redis refresh token"
        sub="Longer-lived · Instant revocation"
        labelSize={26}
        at={cue(2, 0.3)}
        badge={{ kind: 'check', at: cue(3, 0.6) }}
      />
      <Chip x={960} y={875} text="Fast checks + immediate logout" tone="green" at={cue(3, 1.2)} />
    </>
  );
};

// 10. Try it: refactoring login from local RAM to Redis.
const RefactorToRedis: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[760, 480]} to={[1160, 480]} at={cue(1, 0.8)} tone="teal" arrow label="Refactor" />
      <Card
        x={480}
        y={480}
        w={560}
        h={205}
        variant="outline"
        tone="red"
        icon={Server}
        label="Local RAM map"
        sub="sessions = new Map()"
        labelSize={26}
        at={cue(0, 0.2)}
        strikeAt={cue(1, 0.4)}
        badge={{ kind: 'x', at: cue(1, 0.6) }}
      />
      <Card
        x={1440}
        y={480}
        w={560}
        h={205}
        variant="outline"
        tone="green"
        icon={Database}
        label="Shared Redis session"
        sub="EX 86400 · 24-hour TTL"
        labelSize={26}
        at={cue(1, 1.2)}
        badge={{ kind: 'check', at: cue(1, 2.8) }}
      />
      <Chip x={480} y={775} text="HttpOnly · Secure · SameSite=Lax" tone="cyan" size={23} at={cue(2, 0.5)} />
      <Chip x={1440} y={775} text="Global logout < 1 ms" tone="green" size={23} at={cue(3, 1.2)} />
    </>
  );
};

// 11. Common mistakes: local disk and localStorage.
const MistakesDiskAndStorage: FC = () => {
  const { cue } = useScene();
  const rows = [
    {
      y: 430,
      bad: 'Local container disk',
      badSub: '/tmp or /uploads · Vanishes on restart',
      fix: 'Object storage',
      fixSub: 'Shared across servers · Durable',
      icon: HardDrive,
      at: cue(1, 0.2),
      xAt: cue(2, 0.1),
      fixAt: cue(2, 1.2),
      checkAt: cue(2, 2.2),
    },
    {
      y: 705,
      bad: 'Browser localStorage',
      badSub: 'Readable by XSS bugs',
      fix: 'HttpOnly + Secure cookie',
      fixSub: 'Blocks JavaScript theft',
      icon: Lock,
      at: cue(3, 0.2),
      xAt: cue(4, 0.1),
      fixAt: cue(4, 0.5),
      checkAt: cue(4, 1.4),
    },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[810, r.y]} to={[1030, r.y]} at={r.fixAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card key={r.bad} x={520} y={r.y} w={580} h={160} variant="outline" tone="red" label={r.bad} sub={r.badSub} labelSize={24} at={r.at} badge={{ kind: 'x', at: r.xAt }} />
      ))}
      {rows.map((r) => (
        <Card
          key={r.fix}
          x={1370}
          y={r.y}
          w={680}
          h={160}
          variant="outline"
          tone="green"
          icon={r.icon}
          label={r.fix}
          sub={r.fixSub}
          labelSize={24}
          at={r.fixAt}
          badge={{ kind: 'check', at: r.checkAt }}
        />
      ))}
    </>
  );
};

// 12. Common mistake: 30-day JWTs with no revocation plan.
const MistakeLongJwt: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[800, 530]} to={[1120, 530]} at={cue(2, 0.1)} tone="green" arrow label="Keep short-lived" />
      <Card
        x={510}
        y={530}
        w={580}
        h={220}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="30-day JWT"
        sub="No revocation plan · Month of access"
        labelSize={27}
        at={cue(0, 0.4)}
        alertAt={cue(1, 0.4)}
        badge={{ kind: 'x', at: cue(1, 0.6) }}
      />
      <Card
        x={1410}
        y={530}
        w={580}
        h={220}
        variant="outline"
        tone="green"
        icon={Clock}
        label="5–15 min access JWT"
        sub="Paired with Redis refresh"
        labelSize={27}
        at={cue(2, 0.4)}
        badge={{ kind: 'check', at: cue(2, 1.4) }}
      />
    </>
  );
};

// 13. Close: stateless servers ready for load balancing (7.3).
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['No local sessions or uploads', 'Redis, PostgreSQL, and object storage', 'Short-lived JWTs + Redis refresh'];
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
      <Card x={960} y={790} w={1160} h={140} variant="outline" icon={ArrowRight} label="Next · 7.3 Load balancers: Layer 4 and Layer 7" labelSize={26} at={cue(1, 0.6)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(1, 1.4)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: stateless server pool reading sessions from shared Redis. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1500, 340]} to={[1500, 470]} at={-1} tone="slate" arrow />
    <Link from={[1500, 610]} to={[1500, 740]} at={-1} tone="slate" arrow />
    <Card x={1500} y={270} w={450} h={140} tone="cyan" icon={Globe} label="Reader browser" sub="Request 1 & Request 2" labelSize={25} at={-1} />
    <Card x={1500} y={540} w={450} h={140} tone="teal" icon={Layers} label="Stateless pool" sub="Server 1 & Server 2" labelSize={25} at={-1} />
    <Card x={1500} y={810} w={450} h={140} tone="green" icon={Database} label="Shared Redis" sub="Sessions & carts" labelSize={25} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 7.2', title: '==Stateless== services & sessions', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 13.0 },
  { Scene: KeyIdea, still: 14.0 },
  { Scene: StickySessionTrap, still: 13.0 },
  { Scene: ExternalizingState, still: 13.5 },
  { Scene: TwoDesigns, still: 15.8 },
  { Scene: SpeedVsLogout, still: 15.0 },
  { Scene: SizeAndRoles, still: 13.5 },
  { Scene: JwtMyth, still: 16.0 },
  { Scene: HybridCompromise, still: 14.5 },
  { Scene: RefactorToRedis, still: 16.5 },
  { Scene: MistakesDiskAndStorage, still: 15.6 },
  { Scene: MistakeLongJwt, still: 13.5 },
  { Scene: Close, still: 11.2 },
];
