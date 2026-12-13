// Scenes for lesson 3.2, "DNS resolution". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Check,
  Clock,
  Database,
  Globe,
  Layers,
  Network,
  Server,
  ShieldCheck,
  Timer,
  TriangleAlert,
  User,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import {
  Card,
  Chip,
  Label,
  Link,
  ease,
  useScene,
  useTheme,
  type SceneDef,
  type ThumbnailDef,
} from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: Reader types bookshelf.example -> DNS directory -> Router gets 198.51.100.24.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[525, 540]} to={[745, 540]} at={cue(2, 0.1)} tone="teal" arrow packetAt={cue(2, 0.8)} />
      <Link from={[1175, 540]} to={[1395, 540]} at={cue(2, 1.4)} tone="blue" arrow packetAt={cue(2, 2.0)} />
      <Card x={340} y={540} w={360} h={200} variant="outline" tone="slate" icon={User} label="Reader" sub="bookshelf.example" labelSize={26} at={cue(0, 0.2)} />
      <Card x={960} y={540} w={420} h={220} tone="teal" icon={Globe} label="DNS" sub="Global hierarchical directory" labelSize={30} at={cue(2, 0.0)} />
      <Card x={1580} y={540} w={360} h={200} variant="outline" tone="blue" icon={Network} label="Router" sub="198.51.100.24" labelSize={26} at={cue(1, 0.2)} />
      <Chip x={960} y={850} text="Every web request starts with a DNS lookup" tone="teal" size={23} at={cue(2, 2.6)} />
    </>
  );
};

// 2. Four players: Recursive resolver walks Root -> TLD -> Authoritative NS.
const FourPlayers: FC = () => {
  const { cue } = useScene();
  const tiers = [
    { y: 340, label: '1. Root servers', sub: '13 logical · hundreds physical', tone: 'blue' as const, icon: Globe, at: cue(2, 0.3) },
    { y: 575, label: '2. TLD servers', sub: '.com · .org · .example', tone: 'cyan' as const, icon: Layers, at: cue(2, 1.4) },
    { y: 810, label: '3. Authoritative NS', sub: "BookShelf's source of truth", tone: 'green' as const, icon: Server, at: cue(2, 2.5) },
  ];
  return (
    <>
      {tiers.map((t) => (
        <Link key={t.label} from={[515, 575]} to={[885, t.y]} at={t.at} tone={t.tone} arrow />
      ))}
      <Card x={315} y={575} w={390} h={220} tone="teal" icon={Network} label="Recursive resolver" sub="ISP · 1.1.1.1 · 8.8.8.8" labelSize={24} at={cue(1, 0.2)} />
      {tiers.map((t) => (
        <Card key={t.label} x={1270} y={t.y} w={760} h={170} variant="outline" tone={t.tone} icon={t.icon} label={t.label} sub={t.sub} labelSize={26} at={t.at} />
      ))}
    </>
  );
};

// 3. Step 1: Browser & OS check local caches; on a miss, ask recursive resolver.
const StepOneCacheMiss: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[415, 540]} to={[775, 540]} at={cue(2, 0.2)} tone="teal" arrow label="api.bookshelf.example" packetAt={cue(2, 0.6)} />
      <Card
        x={250}
        y={540}
        w={320}
        h={200}
        variant="outline"
        tone="amber"
        icon={User}
        label="Browser & OS"
        sub="Local cache miss"
        labelSize={24}
        at={cue(1, 0.1)}
        badge={{ kind: 'warn', at: cue(2, 0.0) }}
      />
      <Card x={960} y={540} w={360} h={200} tone="teal" icon={Network} label="Recursive resolver" sub="e.g. 1.1.1.1" labelSize={24} at={cue(2, 0.4)} />
      <Card x={1615} y={340} w={340} h={145} variant="outline" tone="slate" icon={Globe} label="Root server" sub="(.)" labelSize={22} at={cue(0, 0.3)} />
      <Card x={1615} y={540} w={340} h={145} variant="outline" tone="slate" icon={Layers} label="TLD server" sub=".example" labelSize={22} at={cue(0, 0.4)} />
      <Card x={1615} y={740} w={340} h={145} variant="outline" tone="slate" icon={Server} label="Authoritative NS" sub="bookshelf.example" labelSize={22} at={cue(0, 0.5)} />
      <Chip x={605} y={850} text="Local miss → resolver takes over" tone="amber" size={22} at={cue(2, 1.0)} />
    </>
  );
};

// 4. Step 2: Resolver asks Root server -> referral to .example TLD servers.
const StepTwoRoot: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[420, 480]} to={[865, 480]} at={cue(0, 0.5)} tone="blue" arrow label="Who handles .example?" labelSide="above" packetAt={cue(0, 1.2)} />
      <Link from={[865, 600]} to={[420, 600]} at={cue(2, 0.2)} tone="cyan" dashed arrow label="Ask .example TLD servers" labelSide="below" packetAt={cue(2, 0.6)} />
      <Link from={[1235, 540]} to={[1415, 540]} at={cue(2, 1.0)} tone="cyan" dashed arrow />
      <Card x={260} y={540} w={310} h={200} tone="teal" icon={Network} label="Resolver" sub="1.1.1.1" labelSize={25} at={-1} />
      <Card x={1050} y={540} w={360} h={210} tone="blue" icon={Globe} label="Root server (.)" sub="13 logical · hundreds physical" labelSize={23} at={cue(0, 0.2)} />
      <Card x={1610} y={540} w={380} h={200} variant="outline" tone="cyan" icon={Layers} label="TLD server" sub=".example" labelSize={25} at={cue(2, 1.2)} />
    </>
  );
};

// 5. Step 3: Resolver asks .example TLD server -> points to BookShelf's authoritative NS.
const StepThreeTld: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[420, 480]} to={[865, 480]} at={cue(0, 0.4)} tone="cyan" arrow label="Who handles bookshelf.example?" labelSide="above" packetAt={cue(0, 1.0)} />
      <Link from={[865, 600]} to={[420, 600]} at={cue(2, 0.2)} tone="green" dashed arrow label="Ask ns1.bookshelf.example" labelSide="below" packetAt={cue(2, 0.6)} />
      <Link from={[1235, 540]} to={[1415, 540]} at={cue(2, 1.0)} tone="green" dashed arrow />
      <Card x={260} y={540} w={310} h={200} tone="teal" icon={Network} label="Resolver" sub="1.1.1.1" labelSize={25} at={-1} />
      <Card x={1050} y={540} w={360} h={210} tone="cyan" icon={Layers} label="TLD server" sub="All domains under .example" labelSize={23} at={cue(0, 0.2)} />
      <Card x={1610} y={540} w={380} h={200} variant="outline" tone="green" icon={Server} label="Authoritative NS" sub="BookShelf's DNS provider" labelSize={24} at={cue(2, 1.2)} />
    </>
  );
};

// 6. Step 4: Authoritative NS returns A record + TTL 300s; resolver caches and returns to browser.
const StepFourAuth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[950, 480]} to={[1435, 480]} at={cue(0, 0.4)} tone="green" arrow label="A record: api.bookshelf.example?" labelSide="above" packetAt={cue(0, 1.0)} />
      <Link from={[1435, 600]} to={[950, 600]} at={cue(1, 0.2)} tone="teal" dashed arrow label="198.51.100.24 · TTL 300s" labelSide="below" packetAt={cue(1, 0.6)} />
      <Link from={[625, 540]} to={[355, 540]} at={cue(2, 0.8)} tone="green" arrow label="198.51.100.24" labelSide="above" packetAt={cue(2, 1.2)} />
      <Card x={215} y={540} w={270} h={195} variant="outline" tone="green" icon={User} label="Browser" sub="198.51.100.24" labelSize={24} at={cue(2, 1.0)} badge={{ kind: 'check', at: cue(2, 2.0) }} />
      <Card x={785} y={540} w={320} h={200} tone="teal" icon={Network} label="Resolver" sub="Caches answer for 300s" labelSize={24} at={-1} />
      <Card x={1625} y={540} w={370} h={210} tone="green" icon={Server} label="Authoritative NS" sub="bookshelf.example" labelSize={24} at={cue(0, 0.2)} />
      <Chip x={960} y={850} text="Cached for 300 seconds" tone="teal" size={23} at={cue(2, 0.3)} />
    </>
  );
};

// 7. Common DNS record types: A, AAAA, CNAME, NS.
const RecordTypes: FC = () => {
  const { cue } = useScene();
  const rows = [
    { y: 315, type: 'A', maps: 'Name → IPv4 address', ex: 'api.bookshelf.example → 198.51.100.24', tone: 'teal' as const, at: cue(1, 0.1) },
    { y: 485, type: 'AAAA', maps: 'Name → IPv6 address', ex: 'api.bookshelf.example → 2001:db8::24', tone: 'blue' as const, at: cue(1, 2.2) },
    { y: 655, type: 'CNAME', maps: 'Alias → another domain', ex: 'www.bookshelf.example → bookshelf.example', tone: 'cyan' as const, at: cue(2, 0.2) },
    { y: 825, type: 'NS', maps: 'Domain → authoritative NS', ex: 'bookshelf.example → ns1.dnsprovider.net', tone: 'green' as const, at: cue(3, 0.2) },
  ];
  return (
    <>
      {rows.map((r) => (
        <Link key={`${r.type}-1`} from={[385, r.y]} to={[455, r.y]} at={r.at + 4} tone={r.tone} arrow />
      ))}
      {rows.map((r) => (
        <Link key={`${r.type}-2`} from={[925, r.y]} to={[995, r.y]} at={r.at + 8} tone={r.tone} arrow />
      ))}
      {rows.map((r) => (
        <Card key={`${r.type}-t`} x={270} y={r.y} w={220} h={135} tone={r.tone} label={r.type} labelSize={30} at={r.at} />
      ))}
      {rows.map((r) => (
        <Card key={`${r.type}-m`} x={690} y={r.y} w={460} h={135} variant="outline" tone={r.tone} label={r.maps} labelSize={22} at={r.at + 4} />
      ))}
      {rows.map((r) => (
        <Card key={`${r.type}-e`} x={1390} y={r.y} w={780} h={135} variant="outline" tone="slate" label={r.ex} labelSize={21} at={r.at + 8} />
      ))}
    </>
  );
};

// 8. TTL caching: browser, OS, and resolver caches shield the 13 root servers.
const TtlCaching: FC = () => {
  const { cue } = useScene();
  const caches = [
    { y: 425, label: 'Browser cache', sub: 'Reuses record locally', tone: 'cyan' as const, at: cue(1, 0.2) },
    { y: 605, label: 'OS cache', sub: 'Answers before network', tone: 'blue' as const, at: cue(1, 0.9) },
    { y: 785, label: 'Recursive resolver', sub: '198.51.100.24 · TTL 300s', tone: 'teal' as const, at: cue(1, 1.6) },
  ];
  return (
    <>
      <Chip x={960} y={260} text="TTL = seconds a cache may reuse a record" tone="slate" size={22} at={cue(2, 0.0)} />
      {caches.map((c) => (
        <Link key={c.label} from={[410, 605]} to={[605, c.y]} at={c.at} tone={c.tone} arrow />
      ))}
      <Link from={[1075, 605]} to={[1345, 605]} at={cue(2, 0.5)} tone="slate" dashed arrow label="Only on cache miss" />
      <Card x={260} y={605} w={290} h={195} variant="outline" tone="slate" icon={User} label="Web clicks" sub="Repeated lookups" labelSize={24} at={cue(0, 0.3)} />
      {caches.map((c) => (
        <Card key={c.label} x={840} y={c.y} w={460} h={140} variant="outline" tone={c.tone} icon={Database} label={c.label} sub={c.sub} labelSize={23} at={c.at} />
      ))}
      <Card
        x={1555}
        y={605}
        w={410}
        h={220}
        tone="green"
        icon={ShieldCheck}
        label="13 root servers"
        sub="Protected from every click"
        labelSize={25}
        at={cue(0, 1.1)}
        badge={{ kind: 'check', at: cue(2, 1.2) }}
      />
    </>
  );
};

// 9. Myth: changing DNS moves users instantly vs 24h (86,400s) cached TTL hitting old server.
const InstantMyth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={255} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={345}
        w={900}
        h={115}
        variant="outline"
        tone="slate"
        label="DNS edit moves all users instantly"
        sub="Reality: caches keep the old IP until TTL expires"
        labelSize={25}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.1)}
      />
      <Link from={[645, 650]} to={[1085, 565]} at={cue(1, 1.2)} tone="red" arrow label="Cached IP" packetEvery={24} packetDur={18} />
      <Link from={[645, 735]} to={[1085, 805]} at={cue(2, 0.8)} tone="slate" dashed arrow label="After TTL expires" />
      <Card x={420} y={690} w={440} h={195} tone="amber" icon={Clock} label="Cached resolver" sub="86,400s TTL (24 hours)" labelSize={25} at={cue(1, 0.7)} />
      <Card x={1380} y={565} w={580} h={155} variant="outline" tone="red" icon={TriangleAlert} label="Old server" sub="Still hit up to 24h later" labelSize={25} at={cue(1, 1.3)} />
      <Card x={1380} y={805} w={580} h={155} variant="outline" tone="teal" icon={Server} label="New server" sub="Waits for cached TTL expiry" labelSize={25} at={cue(2, 0.6)} />
    </>
  );
};

// 10. Safe migration: lower TTL to 60-300s days ahead (> old TTL) -> cutover -> raise TTL back.
const SafeMigration: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={315} text="Lower TTL longer than the old TTL before moving" tone="amber" size={23} at={cue(2, 0.1)} />
      <Link from={[550, 585]} to={[730, 585]} at={cue(3, 0.0)} tone="teal" arrow />
      <Link from={[1190, 585]} to={[1370, 585]} at={cue(3, 1.1)} tone="green" arrow />
      <Card x={320} y={585} w={450} h={225} variant="outline" tone="amber" icon={Timer} label="1. Days in advance" sub="Lower TTL to 60–300s" labelSize={25} at={cue(1, 0.2)} />
      <Card x={960} y={585} w={450} h={225} tone="teal" icon={Zap} label="2. Cutover" sub="Point record to new IP" labelSize={26} at={cue(3, 0.1)} />
      <Card
        x={1600}
        y={585}
        w={450}
        h={225}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="3. Traffic settles"
        sub="Raise TTL back up"
        labelSize={25}
        at={cue(3, 1.2)}
        badge={{ kind: 'check', at: cue(3, 2.0) }}
      />
    </>
  );
};

// 11. Anycast: multiple data centers announce the exact same IP -> routers pick closest site.
const AnycastRouting: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[385, 540]} to={[520, 540]} at={cue(1, 0.3)} tone="blue" arrow packetAt={cue(2, 0.1)} />
      <Link from={[880, 500]} to={[1245, 405]} at={cue(2, 0.2)} tone="green" arrow label="Closest location" labelSide="above" packetEvery={24} packetDur={18} />
      <Link from={[880, 580]} to={[1245, 675]} at={cue(1, 0.8)} tone="slate" dashed arrow />
      <Card x={240} y={540} w={280} h={185} variant="outline" tone="slate" icon={User} label="User" sub="Before TCP begins" labelSize={24} at={cue(0, 0.3)} />
      <Card x={700} y={540} w={350} h={195} tone="blue" icon={Network} label="Internet routers" sub="Route to nearest site" labelSize={24} at={cue(1, 0.4)} />
      <Card
        x={1520}
        y={405}
        w={540}
        h={165}
        tone="green"
        icon={Server}
        label="Nearest data center"
        sub="Announces exact same IP"
        labelSize={25}
        at={cue(1, 0.2)}
        badge={{ kind: 'check', at: cue(2, 1.0) }}
      />
      <Card
        x={1520}
        y={675}
        w={540}
        h={165}
        variant="outline"
        tone="slate"
        icon={Server}
        label="Distant data center"
        sub="Announces exact same IP"
        labelSize={25}
        at={cue(1, 0.6)}
        downAt={cue(2, 0.6)}
      />
      <Chip x={960} y={880} text="Root DNS servers & large providers rely on Anycast" tone="teal" size={22} at={cue(3, 0.2)} />
    </>
  );
};

// 12. GeoDNS: Authoritative NS checks resolver location -> Frankfurt (Europe) or Virginia (US East).
const GeoDnsRouting: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[590, 495]} to={[1075, 405]} at={cue(3, 0.1)} tone="blue" arrow label="Europe" labelSide="above" packetAt={cue(3, 0.4)} />
      <Link from={[590, 585]} to={[1075, 675]} at={cue(3, 1.2)} tone="cyan" arrow label="US East" labelSide="below" packetAt={cue(3, 1.5)} />
      <Card x={370} y={540} w={430} h={225} tone="teal" icon={Globe} label="Authoritative NS" sub="Checks where resolver sits" labelSize={25} at={cue(1, 0.1)} />
      <Card x={1395} y={405} w={630} h={165} variant="outline" tone="blue" icon={Server} label="Frankfurt region" sub="Returned for Europe resolvers" labelSize={25} at={cue(3, 0.2)} />
      <Card x={1395} y={675} w={630} h={165} variant="outline" tone="cyan" icon={Server} label="Virginia region" sub="Returned for US East resolvers" labelSize={25} at={cue(3, 1.3)} />
      <Chip x={960} y={880} text="Latency-based routing before the first TCP packet" tone="teal" size={22} at={cue(2, 0.2)} />
    </>
  );
};

// 13. Common mistakes: 24h TTL before move, TTL = 0 permanently, DNS-only instant failover.
const CommonMistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    {
      y: 335,
      bad: '24h TTL before migration',
      badSub: 'Splits traffic up to a day',
      good: 'Lower TTL days ahead',
      goodSub: 'Longer than the old TTL',
      badAt: cue(1, 0.1),
      strikeAt: cue(1, 1.4),
      goodAt: cue(1, 1.8),
    },
    {
      y: 565,
      bad: 'TTL = 0 permanently',
      badSub: 'Adds latency & query bills',
      good: 'Keep sensible caching',
      goodSub: 'Shields authoritative DNS',
      badAt: cue(2, 0.1),
      strikeAt: cue(2, 1.5),
      goodAt: cue(2, 1.9),
    },
    {
      y: 795,
      bad: 'DNS-only instant failover',
      badSub: 'Tiny TTLs ignored · cached conns',
      good: 'Minutes, not milliseconds',
      goodSub: 'Never rely solely on DNS',
      badAt: cue(3, 0.1),
      strikeAt: cue(3, 2.0),
      goodAt: cue(3, 2.6),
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
          x={515}
          y={r.y}
          w={690}
          h={165}
          variant="outline"
          tone="red"
          icon={TriangleAlert}
          label={r.bad}
          sub={r.badSub}
          labelSize={23}
          at={r.badAt}
          strikeAt={r.strikeAt}
        />
      ))}
      {rows.map((r) => (
        <Card
          key={r.good}
          x={1405}
          y={r.y}
          w={690}
          h={165}
          variant="outline"
          tone="green"
          icon={Check}
          label={r.good}
          sub={r.goodSub}
          labelSize={23}
          at={r.goodAt}
          badge={{ kind: 'check', at: r.goodAt + 12 }}
        />
      ))}
    </>
  );
};

// 14. Close: recap checklist + Next lesson 3.3 TLS and HTTPS.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Resolver → Root → TLD → Authoritative',
    'Records: A · AAAA · CNAME · NS',
    'TTL trades speed for propagation',
    'Anycast & GeoDNS steer to nearby regions',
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
      <Card x={960} y={775} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 3.3 TLS and HTTPS" labelSize={26} at={cue(1, 0.2)} />
      <Label x={960} y={925} size={26} font="mono" tone="slate" at={cue(2, 0.2)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: bookshelf.example -> Root / TLD / Auth -> 198.51.100.24. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1500, 335]} to={[1500, 470]} at={-1} tone="slate" arrow />
    <Link from={[1500, 610]} to={[1500, 745]} at={-1} tone="slate" arrow />
    <Card x={1500} y={265} w={450} h={140} tone="blue" icon={Globe} label="bookshelf.example" sub="Human domain name" labelSize={25} at={-1} />
    <Card x={1500} y={540} w={450} h={140} tone="teal" icon={Layers} label="Root → TLD → Auth" sub="Recursive lookup" labelSize={25} at={-1} />
    <Card x={1500} y={815} w={450} h={140} tone="green" icon={Server} label="198.51.100.24" sub="Cached IP · TTL 300s" labelSize={25} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 3.2', title: '==DNS== resolution', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 12.6 },
  { Scene: FourPlayers, still: 10.8 },
  { Scene: StepOneCacheMiss, still: 10.5 },
  { Scene: StepTwoRoot, still: 12.0 },
  { Scene: StepThreeTld, still: 10.4 },
  { Scene: StepFourAuth, still: 12.0 },
  { Scene: RecordTypes, still: 13.2 },
  { Scene: TtlCaching, still: 13.2 },
  { Scene: InstantMyth, still: 15.8 },
  { Scene: SafeMigration, still: 11.0 },
  { Scene: AnycastRouting, still: 15.8 },
  { Scene: GeoDnsRouting, still: 11.6 },
  { Scene: CommonMistakes, still: 16.4 },
  { Scene: Close, still: 10.5 },
];
