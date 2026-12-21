// Scenes for lesson 12.1, "Rate limiting fundamentals". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Ban,
  Bot,
  Check,
  Clock,
  Cpu,
  Database,
  FileText,
  Gauge,
  Globe,
  KeyRound,
  Lock,
  Search,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Users,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: Scraper + login brute-force drain DB pools before customers can buy.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[540, 395]} to={[815, 515]} at={cue(0, 0.4)} tone="red" arrow label="3,000 req/s" packetEvery={16} packetDur={14} />
      <Link from={[540, 695]} to={[815, 575]} at={cue(1, 0.2)} tone="red" arrow label="10,000 / min" packetEvery={18} packetDur={14} />
      <Link from={[1205, 545]} to={[1385, 545]} at={cue(2, 0.2)} tone="red" dashed arrow label="Blocked" />

      <Card x={355} y={395} w={370} h={165} variant="outline" tone="amber" icon={Bot} label="Price bot" sub="500,000 book pages" labelSize={22} at={cue(0, 0.1)} />
      <Card x={355} y={695} w={370} h={165} variant="outline" tone="red" icon={KeyRound} label="Password script" sub="POST /api/v1/login" labelSize={22} at={cue(1, 0.0)} />
      <Card
        x={1010}
        y={545}
        w={390}
        h={190}
        tone="red"
        icon={Database}
        label="DB pools dry up"
        sub="No front-door cap"
        labelSize={23}
        at={cue(2, 0.0)}
        alertAt={cue(2, 0.4)}
        badge={{ kind: 'x', at: cue(2, 0.6) }}
      />
      <Card
        x={1585}
        y={545}
        w={400}
        h={190}
        variant="outline"
        tone="slate"
        icon={Users}
        label="Real customers"
        sub="Cannot buy books"
        labelSize={23}
        at={cue(2, 0.5)}
        downAt={cue(2, 0.9)}
      />
    </>
  );
};

// 2. What rate limiting is: 100 req in 1s -> cap 60/min -> 1..60 allowed, 61..100 HTTP 429.
const WhatItIs: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[470, 520]} to={[730, 520]} at={cue(1, 0.1)} tone="blue" arrow label="100 req in 1s" packetAt={cue(1, 0.2)} packetDur={16} />
      <Link from={[1130, 480]} to={[1380, 385]} at={cue(2, 0.1)} tone="green" arrow label="1..60 allowed" packetEvery={22} packetDur={14} />
      <Link from={[1130, 560]} to={[1380, 655]} at={cue(3, 0.1)} tone="red" arrow label="61..100 blocked" />

      <Card x={300} y={520} w={340} h={175} variant="outline" tone="blue" icon={Globe} label="API client" sub="Burst in 1 second" labelSize={22} at={cue(0, 0.1)} />
      <Card x={930} y={520} w={400} h={195} tone="teal" icon={Gauge} label="Rate limiter" sub="Cap: 60 req/min" labelSize={24} at={cue(0, 0.5)} />
      <Card
        x={1595}
        y={385}
        w={430}
        h={165}
        variant="outline"
        tone="green"
        icon={Server}
        label="BookShelf API"
        sub="Protected capacity"
        labelSize={22}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 0.7) }}
      />
      <Card
        x={1595}
        y={655}
        w={430}
        h={165}
        variant="outline"
        tone="red"
        icon={Ban}
        label="HTTP 429"
        sub="Too Many Requests · Retry-After: 30"
        labelSize={22}
        at={cue(3, 0.2)}
        badge={{ kind: 'x', at: cue(3, 0.6) }}
      />
    </>
  );
};

// 3. Jobs 1 & 2: Protect backend capacity & slow down abuse.
const JobsCapacityAbuse: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={540}
        y={520}
        w={640}
        h={310}
        variant="outline"
        tone="green"
        icon={Cpu}
        label="1. Protect capacity"
        sub="Stop runaway scripts & traffic surges before CPUs and DB pools saturate"
        labelSize={25}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.2) }}
      />
      <Card
        x={1380}
        y={520}
        w={640}
        h={310}
        variant="outline"
        tone="amber"
        icon={ShieldAlert}
        label="2. Slow down abuse"
        sub="Throttle /login credential stuffing, review spam & catalog scrapers"
        labelSize={25}
        at={cue(3, 0.1)}
        badge={{ kind: 'warn', at: cue(3, 0.8) }}
      />
      <Chip x={960} y={820} text="Jobs 1 & 2 of a rate limiter" tone="teal" at={cue(0, 0.1)} />
    </>
  );
};

// 4. Jobs 3 & 4: Fair multi-tenant sharing & product tiers.
const JobsFairnessTiers: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={520}
        y={540}
        w={600}
        h={280}
        variant="outline"
        tone="blue"
        icon={Users}
        label="3. Fair multi-tenant sharing"
        sub="Keep one noisy neighbor partner from slowing every other partner"
        labelSize={24}
        at={cue(0, 0.1)}
      />
      <Label x={1390} y={335} caps size={20} tone="teal" at={cue(2, 0.1)}>
        4. Enforce product tiers
      </Label>
      <Card
        x={1390}
        y={470}
        w={580}
        h={165}
        variant="outline"
        tone="slate"
        icon={KeyRound}
        label="Free publisher API"
        sub="60 requests / min"
        labelSize={23}
        at={cue(3, 0.1)}
      />
      <Card
        x={1390}
        y={675}
        w={580}
        h={165}
        tone="teal"
        icon={Zap}
        label="Pro tier API"
        sub="6,000 requests / min"
        labelSize={23}
        at={cue(4, 0.1)}
        badge={{ kind: 'check', at: cue(4, 0.5) }}
      />
    </>
  );
};

// 5. Speaking standard HTTP 429 with Retry-After and X-RateLimit-* headers.
const Http429Headers: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const boxO = ease(frame, cue(0, 0.2), 10);
  const retryO = ease(frame, cue(2, 0.1), 10);
  const xrlO = ease(frame, cue(3, 0.1), 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 340,
          top: 290,
          width: 1240,
          borderRadius: 22,
          border: `2.5px solid ${theme.tones.red}`,
          background: `color-mix(in srgb, ${theme.tones.red} 6%, #050708)`,
          padding: '28px 42px',
          fontFamily: FONT.mono,
          fontSize: 27,
          lineHeight: 1.55,
          color: '#e2e8f0',
          opacity: boxO,
          boxShadow: `0 0 28px ${alpha(theme.tones.red, 18)}`,
        }}
      >
        <div style={{ color: theme.tones.red, fontWeight: 700, marginBottom: 8 }}>HTTP/1.1 429 Too Many Requests</div>
        <div style={{ color: '#94a3b8' }}>Content-Type: application/json</div>
        <div style={{ opacity: retryO, color: theme.tones.amber, fontWeight: 700 }}>
          Retry-After: 30 <span style={{ color: '#94a3b8', fontWeight: 500, fontSize: 22 }}>← RFC 9110 wait seconds</span>
        </div>
        <div style={{ opacity: xrlO }}>
          <div>
            <span style={{ color: theme.tones.teal }}>X-RateLimit-Limit:</span> 60
          </div>
          <div>
            <span style={{ color: theme.tones.teal }}>X-RateLimit-Remaining:</span> 0
          </div>
          <div>
            <span style={{ color: theme.tones.teal }}>X-RateLimit-Reset:</span> 1764308430
          </div>
        </div>
      </div>
      <Chip x={960} y={830} text="Or emerging IETF RateLimit-* standard headers" tone="teal" at={cue(3, 0.6)} />
    </>
  );
};

// 6. Choosing rate-limit keys: User ID / API key vs Client IP.
const KeysUserAndIp: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={530}
        y={490}
        w={640}
        h={250}
        variant="outline"
        tone="teal"
        icon={KeyRound}
        label="User ID / API key"
        sub="Best for authenticated endpoints & SaaS tiers"
        labelSize={25}
        at={cue(0, 0.1)}
      />
      <Chip x={530} y={700} text="Misses unauthenticated /login" tone="amber" at={cue(1, 0.1)} size={22} />

      <Card
        x={1390}
        y={490}
        w={640}
        h={250}
        variant="outline"
        tone="blue"
        icon={Globe}
        label="Client IP address"
        sub="Covers /login & anonymous scrapers"
        labelSize={25}
        at={cue(2, 0.1)}
      />
      <Chip x={1390} y={700} text="Watch out: shared NAT IPs" tone="amber" at={cue(3, 0.1)} size={22} />
    </>
  );
};

// 7. Route & global caps paired with per-user caps.
const KeysRouteGlobal: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[520, 515]} to={[765, 420]} at={cue(0, 0.4)} tone="amber" arrow />
      <Link from={[520, 515]} to={[765, 635]} at={cue(1, 0.1)} tone="teal" arrow />
      <Link from={[1185, 420]} to={[1410, 515]} at={cue(1, 0.2)} tone="green" arrow />
      <Link from={[1185, 635]} to={[1410, 515]} at={cue(1, 0.2)} tone="green" arrow />

      <Card x={335} y={515} w={370} h={185} variant="outline" tone="blue" icon={FileText} label="Expensive routes" sub="PDF export · Search" labelSize={23} at={cue(0, 0.1)} />
      <Card x={975} y={420} w={420} h={155} variant="outline" tone="amber" icon={Search} label="Route / global cap" sub="Protects shared CPU" labelSize={22} at={cue(0, 0.5)} />
      <Card
        x={975}
        y={635}
        w={420}
        h={155}
        variant="outline"
        tone="teal"
        icon={Users}
        label="+ Per-user cap"
        sub="Stops one user hogging it"
        labelSize={22}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(1, 0.5) }}
      />
      <Card
        x={1605}
        y={515}
        w={390}
        h={185}
        tone="green"
        icon={ShieldCheck}
        label="Fair route budget"
        sub="Available to everyone"
        labelSize={23}
        at={cue(1, 0.4)}
        badge={{ kind: 'check', at: cue(1, 0.7) }}
      />
    </>
  );
};

// 8. Myth vs fact: IP-only limiting fails behind shared NAT.
const MythIpOnly: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={355}
        w={1000}
        h={100}
        variant="outline"
        tone="slate"
        label="“Client IP rate limiting is enough for every endpoint”"
        labelSize={23}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.1)}
      />
      <Link from={[640, 625]} to={[765, 625]} at={cue(2, 0.1)} tone="amber" arrow />
      <Link from={[1165, 625]} to={[1295, 625]} at={cue(3, 0.1)} tone="green" arrow />
      <Card x={420} y={625} w={440} h={195} variant="outline" tone="amber" icon={Users} label="Campus & mobile" sub="Hundreds of readers" labelSize={22} at={cue(1, 0.2)} />
      <Card x={965} y={625} w={400} h={195} variant="outline" tone="red" icon={Globe} label="1 Shared NAT IP" sub="Innocent readers blocked" labelSize={22} at={cue(2, 0.2)} badge={{ kind: 'x', at: cue(2, 0.6) }} />
      <Card
        x={1525}
        y={625}
        w={460}
        h={195}
        tone="green"
        icon={KeyRound}
        label="User ID / API key"
        sub="Loose IP cap only for abuse"
        labelSize={22}
        at={cue(3, 0.2)}
        badge={{ kind: 'check', at: cue(4, 0.2) }}
      />
    </>
  );
};

// 9. Mistake 1: returning HTTP 500 or 403 instead of 429.
const MistakeStatusCodes: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        Mistake 1
      </Label>
      <Link from={[710, 440]} to={[1160, 540]} at={cue(2, 0.1)} tone="green" arrow />
      <Link from={[710, 670]} to={[1160, 570]} at={cue(2, 0.1)} tone="green" arrow />

      <Card
        x={470}
        y={440}
        w={480}
        h={165}
        variant="outline"
        tone="red"
        icon={Server}
        label="HTTP 500"
        sub="Looks like a server outage"
        labelSize={24}
        at={cue(1, 0.1)}
        strikeAt={cue(1, 0.6)}
      />
      <Card
        x={470}
        y={670}
        w={480}
        h={165}
        variant="outline"
        tone="red"
        icon={Ban}
        label="HTTP 403"
        sub="Looks like a banned account"
        labelSize={24}
        at={cue(1, 0.3)}
        strikeAt={cue(1, 0.8)}
      />
      <Card
        x={1435}
        y={555}
        w={550}
        h={240}
        tone="green"
        icon={ShieldCheck}
        label="HTTP 429 Too Many Requests"
        sub="Clear throttling signal for clients & monitors"
        labelSize={24}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(3, 0.2) }}
      />
    </>
  );
};

// 10. Mistake 2: slow hot-path rate limiter adding 50 ms.
const MistakeHotPath: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(1, 0.0)}>
        Mistake 2 · Every API call hot path
      </Label>
      <Card
        x={540}
        y={540}
        w={580}
        h={240}
        variant="outline"
        tone="red"
        icon={Clock}
        label="50 ms per request"
        sub="Slows down every single API call"
        labelSize={25}
        at={cue(0, 0.2)}
        strikeAt={cue(0, 0.9)}
        badge={{ kind: 'x', at: cue(1, 0.2) }}
      />
      <Card
        x={1380}
        y={540}
        w={580}
        h={240}
        tone="green"
        icon={Zap}
        label="~1 ms or less"
        sub="Fast hot-path allow or block decision"
        labelSize={25}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.6) }}
      />
    </>
  );
};

// 11. Mistake 3: same 600 req/min limit on GET /books/42 and POST /login.
const MistakeLoginCap: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        Mistake 3 · Per-route sensitivity
      </Label>
      <Card
        x={540}
        y={540}
        w={600}
        h={240}
        variant="outline"
        tone="green"
        icon={FileText}
        label="GET /books/42"
        sub="600 req/min · Fine for catalog browsing"
        labelSize={25}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(1, 0.7) }}
      />
      <Card
        x={1380}
        y={540}
        w={600}
        h={240}
        tone="red"
        icon={Lock}
        label="POST /login"
        sub="600 req/min · Invites brute-force attacks"
        labelSize={25}
        at={cue(2, 0.1)}
        alertAt={cue(2, 0.5)}
        badge={{ kind: 'x', at: cue(2, 0.7) }}
      />
      <Chip x={1380} y={760} text="Needs a much tighter cap" tone="amber" at={cue(2, 0.8)} size={22} />
    </>
  );
};

// 12. Close: Recap + next lesson 12.2.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Prevent overload, abuse, noisy neighbors & enforce tiers',
    'Reject fast with HTTP 429 + Retry-After',
    'Key by user ID or API key over shared NAT IPs',
  ];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.1) + i * 14, 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 340,
              top: 325 + i * 92,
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
            <span style={{ width: 50, height: 50, borderRadius: 50, background: theme.tones.green, color: '#04131a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Check size={32} strokeWidth={3.2} />
            </span>
            {r}
          </div>
        );
      })}
      <Card x={960} y={785} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 12.2 Rate limiting algorithms" labelSize={26} at={cue(2, 0.2)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(3, 0.2)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: Rate Limiter splitting 1..60 allowed (green) from 61..100 HTTP 429 (red). */
const ThumbArt: FC = () => {
  return (
    <>
      <Link from={[1385, 530]} to={[1475, 395]} at={-1} tone="green" arrow />
      <Link from={[1385, 530]} to={[1475, 665]} at={-1} tone="red" arrow />
      <Card x={1245} y={530} w={280} h={170} tone="teal" icon={Shield} label="Rate limiter" sub="60 req/min cap" labelSize={20} at={-1} />
      <Card x={1655} y={395} w={360} h={155} variant="outline" tone="green" icon={Check} label="1..60 Allowed" sub="BookShelf API" labelSize={21} at={-1} badge={{ kind: 'check', at: -1 }} />
      <Card x={1655} y={665} w={360} h={155} variant="outline" tone="red" icon={Ban} label="HTTP 429" sub="61..100 · Retry-After: 30" labelSize={21} at={-1} badge={{ kind: 'x', at: -1 }} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 12.1', title: '==Rate limiting== fundamentals', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 15.5 },
  { Scene: WhatItIs, still: 16.8 },
  { Scene: JobsCapacityAbuse, still: 15.6 },
  { Scene: JobsFairnessTiers, still: 14.6 },
  { Scene: Http429Headers, still: 17.8 },
  { Scene: KeysUserAndIp, still: 17.8 },
  { Scene: KeysRouteGlobal, still: 10.8 },
  { Scene: MythIpOnly, still: 16.8 },
  { Scene: MistakeStatusCodes, still: 16.2 },
  { Scene: MistakeHotPath, still: 10.8 },
  { Scene: MistakeLoginCap, still: 14.1 },
  { Scene: Close, still: 16.8 },
];
