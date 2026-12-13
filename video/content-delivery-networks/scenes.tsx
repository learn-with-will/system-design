// Scenes for lesson 3.4, "Content delivery networks". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Check,
  Clock,
  Code2,
  Database,
  FileCode,
  FileText,
  Globe,
  HardDrive,
  Image,
  Layers,
  Lock,
  Monitor,
  Network,
  Package,
  RefreshCw,
  Server,
  ShieldAlert,
  ShieldCheck,
  TriangleAlert,
  Type,
  User,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Bar, Card, Chip, Counter, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: 200 KB covers, 11.1 Gbps from Virginia, ~200 ms RTT to Tokyo.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link
        from={[520, 440]}
        to={[1380, 440]}
        at={cue(2, 0.2)}
        tone="amber"
        dashed
        arrow
        label="~200 ms RTT · TCP + TLS + HTTP"
        packetEvery={32}
        packetDur={18}
      />

      <Card x={350} y={440} w={340} h={175} tone="cyan" icon={User} label="Reader" sub="Tokyo" labelSize={23} at={cue(0, 0)} />
      <Card x={1560} y={440} w={360} h={175} tone="teal" icon={Server} label="BookShelf origin" sub="Virginia" labelSize={22} at={cue(1, 0.2)} />

      <Chip x={380} y={730} text="200 KB cover images" tone="teal" icon={Image} size={23} at={cue(0, 0.4)} />
      <Chip x={960} y={730} text="11.1 Gbps peak load" tone="amber" icon={Zap} size={23} at={cue(1, 0.0)} />
      <Chip x={1540} y={730} text="Multiple cold round trips" tone="red" icon={Clock} size={23} at={cue(3, 0.2)} />
    </>
  );
};

// 2. What a CDN is: can't speed up light in fiber; place proxy copies near users.
const WhatIsCdn: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={520}
        y={380}
        w={560}
        h={155}
        variant="outline"
        tone="red"
        icon={Zap}
        label="Faster light in fiber"
        sub="Impossible physics limit"
        labelSize={22}
        at={cue(0, 0.2)}
        strikeAt={cue(0, 1.4)}
      />

      <Link from={[810, 380]} to={[1070, 380]} at={cue(0, 2.5)} tone="teal" arrow />

      <Card
        x={1380}
        y={380}
        w={600}
        h={145}
        tone="teal"
        icon={Globe}
        label="Place copies in Tokyo"
        sub="Content Delivery Network (CDN)"
        labelSize={22}
        at={cue(0, 2.7)}
      />

      <Link from={[960, 560]} to={[560, 740]} at={cue(1, 1.8)} tone="teal" arrow packetAt={cue(1, 2.1)} packetDur={16} />
      <Link from={[960, 560]} to={[1360, 740]} at={cue(2, 0.2)} tone="cyan" arrow packetAt={cue(2, 0.5)} packetDur={16} />

      <Card
        x={960}
        y={560}
        w={580}
        h={130}
        variant="outline"
        tone="teal"
        icon={Network}
        label="Global proxy servers"
        sub="Distributed CDN network"
        labelSize={22}
        at={cue(1, 0.2)}
      />

      <Chip x={560} y={790} text="Caches assets" tone="green" icon={Database} size={24} at={cue(2, 0.1)} />
      <Chip x={1360} y={790} text="Terminates connections near users" tone="cyan" icon={Lock} size={24} at={cue(2, 1.3)} />
    </>
  );
};

// 3. Edge PoPs and origin server.
const EdgePopsAndOrigin: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link
        from={[435, 470]}
        to={[735, 470]}
        at={cue(1, 0.5)}
        tone="green"
        arrow
        label="5–15 ms"
        packetEvery={24}
        packetDur={14}
      />
      <Link
        from={[1185, 470]}
        to={[1435, 470]}
        at={cue(2, 0.3)}
        tone="blue"
        dashed
        arrow
        label="Behind CDN"
      />

      <Card x={290} y={470} w={290} h={175} tone="cyan" icon={User} label="Reader" sub="Nearby city" labelSize={23} at={cue(0, 0.2)} />
      <Card
        x={960}
        y={470}
        w={450}
        h={190}
        tone="green"
        icon={Zap}
        label="Edge PoP"
        sub="Point of Presence · Internet exchange"
        labelSize={25}
        at={cue(0, 1.2)}
      />
      <Card
        x={1630}
        y={470}
        w={390}
        h={180}
        variant="outline"
        tone="blue"
        icon={HardDrive}
        label="Origin server"
        sub="Canonical source files"
        labelSize={23}
        at={cue(2, 0.5)}
      />

      <Chip x={960} y={755} text="Static requests finish in ~10 ms" tone="teal" icon={Clock} size={25} at={cue(1, 2.0)} />
    </>
  );
};

// 4. Static files return straight from the edge.
const StaticAtEdge: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[390, 375]} to={[390, 820]} at={cue(0, 0.2)} tone="slate" dashed width={3} />
      <Link from={[980, 375]} to={[980, 820]} at={cue(1, 0.2)} tone="green" dashed width={3} />
      <Link from={[1560, 375]} to={[1560, 650]} at={cue(3, 0.2)} tone="slate" dashed width={3} />
      <Link from={[1560, 740]} to={[1560, 820]} at={cue(3, 0.2)} tone="slate" dashed width={3} />

      <Card x={390} y={320} w={300} h={115} tone="cyan" icon={User} label="Reader" sub="Tokyo" labelSize={21} at={cue(0, 0)} />
      <Card x={980} y={320} w={340} h={115} tone="green" icon={Zap} label="Edge PoP" sub="Tokyo · 8 ms away" labelSize={21} at={cue(1, 0.2)} />
      <Card
        x={1560}
        y={320}
        w={340}
        h={115}
        variant="outline"
        tone="slate"
        icon={Server}
        label="Origin server"
        sub="Virginia · 180 ms"
        labelSize={21}
        at={cue(3, 0.3)}
        downAt={cue(3, 1.0)}
      />

      <Link
        from={[410, 505]}
        to={[960, 505]}
        at={cue(1, 1.4)}
        tone="cyan"
        arrow
        label="GET /covers/book-42.a8f1c2.webp"
        packetAt={cue(1, 1.6)}
        packetDur={16}
      />
      <Chip x={685} y={580} text="Anycast DNS · TCP + TLS ~16 ms" tone="teal" size={20} at={cue(2, 0.2)} />

      <Link
        from={[960, 695]}
        to={[410, 695]}
        at={cue(3, 0.2)}
        tone="green"
        dashed
        arrow
        label="200 OK · Cache HIT (200 KB)"
        packetAt={cue(3, 0.4)}
        packetDur={16}
      />

      <Chip x={1560} y={695} text="Origin never touched" tone="green" icon={ShieldCheck} size={22} at={cue(3, 1.4)} />
    </>
  );
};

// 5. Offloading static bandwidth: 90%–98%.
const OffloadBandwidth: FC = () => {
  const { cue } = useScene();
  const assets = [
    { y: 365, text: 'Cover images', icon: Image, at: cue(0, 0.5) },
    { y: 495, text: 'CSS', icon: FileCode, at: cue(0, 1.4) },
    { y: 625, text: 'JS bundles', icon: Code2, at: cue(0, 2.2) },
    { y: 755, text: 'Fonts', icon: Type, at: cue(0, 3.2) },
  ];
  return (
    <>
      {assets.map((a) => (
        <Link key={a.text} from={[485, a.y]} to={[685, 560]} at={a.at + 6} tone="teal" arrow />
      ))}
      <Link from={[1250, 560]} to={[1430, 560]} at={cue(2, 0.2)} tone="slate" dashed />

      {assets.map((a) => (
        <Chip key={a.text} x={335} y={a.y} text={a.text} tone="cyan" icon={a.icon} size={23} at={a.at} />
      ))}

      <Card
        x={960}
        y={470}
        w={540}
        h={195}
        tone="green"
        icon={Layers}
        label="CDN edge PoPs"
        sub="90%–98% of static traffic"
        labelSize={25}
        at={cue(1, 0.2)}
      />
      <Bar x={690} y={635} w={540} h={42} tone="green" at={cue(1, 0.9)} dur={26} />
      <Label x={960} y={715} caps size={21} tone="green" at={cue(1, 1.4)}>
        Requests &amp; bandwidth absorbed
      </Label>

      <Card
        x={1605}
        y={560}
        w={340}
        h={175}
        variant="outline"
        tone="blue"
        icon={ShieldCheck}
        label="Origin server"
        sub="Shielded from static load"
        labelSize={22}
        at={cue(2, 0.3)}
      />
    </>
  );
};

// 6. Dynamic API calls: TLS terminated nearby + warm backbone link.
const DynamicApiCalls: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[390, 375]} to={[390, 880]} at={cue(0, 0.2)} tone="slate" dashed width={3} />
      <Link from={[960, 375]} to={[960, 880]} at={cue(0, 0.2)} tone="green" dashed width={3} />
      <Link from={[1530, 375]} to={[1530, 880]} at={cue(0, 0.2)} tone="blue" dashed width={3} />

      <Card x={390} y={315} w={290} h={110} tone="cyan" icon={User} label="Reader" sub="Tokyo" labelSize={21} at={cue(0, 0)} />
      <Card x={960} y={315} w={320} h={110} tone="green" icon={Zap} label="Edge PoP" sub="Tokyo · 8 ms" labelSize={21} at={cue(0, 0)} />
      <Card x={1530} y={315} w={320} h={110} tone="blue" icon={Server} label="Origin" sub="Virginia · 180 ms" labelSize={21} at={cue(0, 0)} />

      <Link
        from={[410, 460]}
        to={[940, 460]}
        at={cue(0, 0.8)}
        tone="cyan"
        arrow
        label="GET /api/v1/account"
        packetAt={cue(0, 1.0)}
        packetDur={16}
      />
      <Link
        from={[980, 560]}
        to={[1510, 560]}
        at={cue(1, 0.2)}
        tone="amber"
        arrow
        label="Warm backbone link"
        packetAt={cue(1, 0.4)}
        packetDur={18}
      />
      <Link
        from={[1510, 665]}
        to={[980, 665]}
        at={cue(1, 2.5)}
        tone="blue"
        dashed
        arrow
        label="200 OK · Account JSON"
        packetAt={cue(1, 2.7)}
        packetDur={18}
      />
      <Link
        from={[940, 770]}
        to={[410, 770]}
        at={cue(2, 0.2)}
        tone="green"
        dashed
        arrow
        label="200 OK · TLS at 8 ms"
        packetAt={cue(2, 0.4)}
        packetDur={16}
      />
    </>
  );
};

// 7. Cache-Control headers (RFC 9111).
const CacheControlHeaders: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={290} text="RFC 9111 · HTTP Response" tone="slate" icon={FileText} size={22} at={cue(0, 0.2)} />
      <Card
        x={960}
        y={420}
        w={1360}
        h={125}
        variant="outline"
        tone="teal"
        label="cache-control: public, max-age=31536000, immutable"
        sub="HTTP/2 200 OK"
        labelSize={25}
        at={cue(0, 1.2)}
      />

      <Card
        x={380}
        y={705}
        w={460}
        h={195}
        tone="cyan"
        icon={Globe}
        label="public"
        sub="Shared CDN caches store the file"
        labelSize={25}
        at={cue(1, 0.1)}
      />
      <Card
        x={960}
        y={705}
        w={520}
        h={195}
        tone="teal"
        icon={Clock}
        label="max-age=31536000"
        sub="1 full year · 365 × 86,400 s"
        labelSize={24}
        at={cue(2, 0.1)}
      />
      <Card
        x={1540}
        y={705}
        w={460}
        h={195}
        tone="green"
        icon={ShieldCheck}
        label="immutable"
        sub="URL never changes · skip re-checks"
        labelSize={25}
        at={cue(3, 0.1)}
      />
    </>
  );
};

// 8. Cache busting with content hashes.
const ContentHashBusting: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={270} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={365}
        w={780}
        h={120}
        variant="outline"
        tone="slate"
        label="“1-year max-age traps old styles”"
        labelSize={24}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.0)}
      />

      <Link from={[530, 660]} to={[815, 580]} at={cue(2, 0.4)} tone="slate" dashed />
      <Link from={[530, 660]} to={[815, 765]} at={cue(2, 0.8)} tone="green" arrow packetAt={cue(2, 1.1)} packetDur={16} />

      <Card
        x={340}
        y={660}
        w={370}
        h={155}
        tone="cyan"
        icon={FileCode}
        label="New HTML deploy"
        sub="Points to new hashed URL"
        labelSize={22}
        at={cue(2, 0.1)}
      />

      <Card
        x={1220}
        y={565}
        w={780}
        h={130}
        variant="outline"
        tone="slate"
        icon={FileText}
        label="app.a8f1c2.css"
        sub="Old cached file · stays harmless"
        labelSize={24}
        at={cue(3, 0.3)}
        downAt={cue(3, 1.0)}
      />
      <Card
        x={1220}
        y={765}
        w={780}
        h={145}
        tone="green"
        icon={RefreshCw}
        label="app.9d4e01.css"
        sub="Brand-new URL · fetches immediately"
        labelSize={25}
        at={cue(2, 1.2)}
        badge={{ kind: 'check', at: cue(2, 2.2) }}
      />
    </>
  );
};

// 9. Cold-cache stampede: 200 edge PoPs hit origin simultaneously.
const ColdCacheStampede: FC = () => {
  const { cue } = useScene();
  const pops = [
    { y: 340, label: 'Tokyo Edge PoP', at: cue(0, 0.8) },
    { y: 500, label: 'London Edge PoP', at: cue(0, 1.5) },
    { y: 660, label: 'Sydney Edge PoP', at: cue(0, 2.2) },
    { y: 820, label: '… 200 global PoPs', at: cue(0, 2.9) },
  ];
  return (
    <>
      {pops.map((p) => (
        <Link
          key={p.label}
          from={[610, p.y]}
          to={[985, 495]}
          at={cue(1, 0.4)}
          tone="red"
          arrow
          packetAt={cue(1, 0.6)}
          packetDur={16}
        />
      ))}

      {pops.map((p) => (
        <Card
          key={p.label}
          x={400}
          y={p.y}
          w={410}
          h={115}
          variant="outline"
          tone="amber"
          icon={TriangleAlert}
          label={p.label}
          sub="Cache miss"
          labelSize={20}
          at={p.at}
        />
      ))}

      <Card
        x={1335}
        y={440}
        w={680}
        h={180}
        tone="teal"
        icon={Server}
        label="BookShelf origin"
        sub="Virginia · overwhelmed by misses"
        labelSize={24}
        at={cue(0, 0.2)}
        alertAt={cue(2, 0.2)}
        badge={{ kind: 'warn', at: cue(2, 0.5) }}
      />

      <Counter
        x={1335}
        y={735}
        from={0}
        to={200}
        at={cue(1, 0.8)}
        appearAt={cue(1, 0.3)}
        dur={36}
        label="Simultaneous origin requests"
        tone="red"
        w={680}
        size={112}
      />
    </>
  );
};

// 10. Origin shields collapse 200 misses into 1.
const OriginShield: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link
        from={[535, 505]}
        to={[735, 505]}
        at={cue(1, 0.2)}
        tone="amber"
        arrow
        label="200 misses"
        packetAt={cue(1, 0.4)}
        packetDur={16}
      />
      <Link
        from={[1185, 505]}
        to={[1385, 505]}
        at={cue(2, 1.0)}
        tone="green"
        arrow
        label="1 fetch"
        packetAt={cue(2, 1.2)}
        packetDur={16}
      />

      <Card
        x={335}
        y={505}
        w={390}
        h={195}
        variant="outline"
        tone="blue"
        icon={Globe}
        label="200 edge PoPs"
        sub="1st miss + 199 PoPs"
        labelSize={23}
        at={cue(0, 0.2)}
      />
      <Card
        x={960}
        y={505}
        w={440}
        h={215}
        tone="teal"
        icon={ShieldCheck}
        label="Origin shield"
        sub="1 regional cache tier"
        labelSize={26}
        at={cue(0, 1.0)}
      />
      <Card
        x={1585}
        y={505}
        w={390}
        h={195}
        tone="green"
        icon={Server}
        label="BookShelf origin"
        sub="Serves file once"
        labelSize={23}
        at={cue(2, 1.4)}
        badge={{ kind: 'check', at: cue(3, 0.2) }}
      />

      <Chip x={960} y={760} text="199 PoPs fetch from the shield" tone="green" icon={Check} size={24} at={cue(2, 0.3)} />
    </>
  );
};

// 11. Mistake 1: setting Cache-Control: public on personalized pages.
const MistakePublicPrivate: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[840, 415]} to={[1070, 415]} at={cue(2, 0.1)} tone="red" arrow />

      <Card
        x={520}
        y={415}
        w={640}
        h={175}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="public on /api/v1/account"
        sub="Cache-Control on personal route"
        labelSize={22}
        at={cue(1, 0.2)}
        strikeAt={cue(1, 2.2)}
      />
      <Card
        x={1400}
        y={415}
        w={640}
        h={175}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="Leaks private address"
        sub="Shared edge PoP serves wrong reader"
        labelSize={22}
        at={cue(2, 0.3)}
        alertAt={cue(2, 1.0)}
        badge={{ kind: 'x', at: cue(2, 1.4) }}
      />

      <Card
        x={960}
        y={730}
        w={1040}
        h={180}
        tone="green"
        icon={Lock}
        label="Cache-Control: private, no-store"
        sub="Safe rule for sensitive personal responses"
        labelSize={26}
        at={cue(3, 0.2)}
        badge={{ kind: 'check', at: cue(3, 1.2) }}
      />
    </>
  );
};

// 12. Mistakes 2 & 3: unversioned filenames and missing origin shields.
const MistakesUnversionedAndShields: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[805, 435]} to={[1075, 435]} at={cue(1, 0.3)} tone="green" arrow />
      <Link from={[805, 730]} to={[1075, 730]} at={cue(3, 0.3)} tone="green" arrow />

      <Card
        x={500}
        y={435}
        w={600}
        h={170}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="styles.css + 1-year max-age"
        sub="Forces slow manual cache purges"
        labelSize={21}
        at={cue(0, 0.2)}
        strikeAt={cue(0, 2.0)}
      />
      <Card
        x={1405}
        y={435}
        w={640}
        h={170}
        tone="green"
        icon={RefreshCw}
        label="Content-hashed filename"
        sub="Instant updates on every deploy"
        labelSize={23}
        at={cue(1, 0.5)}
        badge={{ kind: 'check', at: cue(1, 1.4) }}
      />

      <Card
        x={500}
        y={730}
        w={600}
        h={170}
        variant="outline"
        tone="red"
        icon={Server}
        label="No origin shield on launch"
        sub="Hundreds of PoPs overwhelm origin"
        labelSize={21}
        at={cue(2, 0.2)}
        strikeAt={cue(2, 2.2)}
      />
      <Card
        x={1405}
        y={730}
        w={640}
        h={170}
        tone="teal"
        icon={ShieldCheck}
        label="Origin shield tier"
        sub="Collapses misses into one origin fetch"
        labelSize={23}
        at={cue(3, 0.5)}
        badge={{ kind: 'check', at: cue(3, 1.4) }}
      />
    </>
  );
};

// 13. Close: recap, then Chapter 4 (4.1 REST and HTTP semantics).
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Edge PoPs cut round-trip latency and offload static bandwidth',
    'Static hits at the edge · warm links speed up dynamic API calls',
    '1-year Cache-Control + content-hashed filenames for instant updates',
    'Origin shield collapses 200 PoP misses into 1 origin fetch',
  ];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.3 + i * 0.6), 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 260,
              top: 280 + i * 84,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 26,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            <span
              style={{
                width: 46,
                height: 46,
                borderRadius: 46,
                background: theme.tones.green,
                color: '#04131a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Check size={28} strokeWidth={3.2} />
            </span>
            {r}
          </div>
        );
      })}
      <Card x={960} y={765} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 4.1 REST and HTTP semantics" labelSize={26} at={cue(1, 0.2)} />
      <Label x={960} y={915} size={26} font="mono" tone="slate" at={cue(2, 0.2)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: Tokyo reader hitting a nearby edge PoP while the Virginia origin stays shielded. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1500, 440]} to={[1500, 610]} at={-1} tone="green" dashed />
    <Card x={1500} y={355} w={500} h={165} tone="cyan" icon={User} label="Reader · Tokyo" sub="Static + dynamic traffic" labelSize={25} at={-1} />
    <Card x={1500} y={695} w={540} h={185} tone="green" icon={Zap} label="Edge PoP · 8 ms" sub="90%–98% cached · Origin shield" labelSize={25} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 3.4', title: 'Content ==delivery== networks', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 13.5 },
  { Scene: WhatIsCdn, still: 12.5 },
  { Scene: EdgePopsAndOrigin, still: 12.5 },
  { Scene: StaticAtEdge, still: 13.8 },
  { Scene: OffloadBandwidth, still: 11.5 },
  { Scene: DynamicApiCalls, still: 14.5 },
  { Scene: CacheControlHeaders, still: 13.5 },
  { Scene: ContentHashBusting, still: 13.5 },
  { Scene: ColdCacheStampede, still: 11.2 },
  { Scene: OriginShield, still: 12.0 },
  { Scene: MistakePublicPrivate, still: 13.2 },
  { Scene: MistakesUnversionedAndShields, still: 13.5 },
  { Scene: Close, still: 11.5 },
];
