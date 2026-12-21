// Scenes for lesson 15.1, "Partial failure, failure domains and SPoFs". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Ban,
  Check,
  Clock,
  Cloud,
  Database,
  FileCode2,
  GitBranch,
  Globe,
  HardDrive,
  Laptop,
  Layers,
  Network,
  Server,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  TriangleAlert,
  Users,
  ZapOff,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: clean laptop crash vs BookShelf partial failures while Checkout stays healthy.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={330}
        y={420}
        w={430}
        h={210}
        variant="outline"
        tone="slate"
        icon={Laptop}
        label="Single Laptop"
        sub="Runs or crashes cleanly"
        labelSize={22}
        at={cue(0, 0.1)}
      />
      <Card
        x={920}
        y={360}
        w={460}
        h={165}
        variant="outline"
        tone="amber"
        icon={ZapOff}
        label="Rack 14: Power Trip"
        sub="Single supply goes dark"
        labelSize={20}
        at={cue(1, 0.4)}
        badge={{ kind: 'warn', at: cue(1, 1.0) }}
      />
      <Card
        x={920}
        y={565}
        w={460}
        h={165}
        variant="outline"
        tone="red"
        icon={Network}
        label="AZ-B Switch: 30% Loss"
        sub="Drops packets mid-flight"
        labelSize={20}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.6) }}
      />
      <Card
        x={920}
        y={770}
        w={460}
        h={165}
        variant="outline"
        tone="red"
        icon={Database}
        label="Recs DB: 8s Queries"
        sub="Slow while other DBs run fast"
        labelSize={20}
        at={cue(3, 0.1)}
        badge={{ kind: 'warn', at: cue(3, 0.6) }}
      />
      <Label x={617} y={565} size={28} font="mono" tone="slate" caps w={120} at={cue(1, 0.0)}>
        vs
      </Label>
      <Card
        x={1525}
        y={565}
        w={420}
        h={230}
        variant="outline"
        tone="green"
        icon={ShoppingCart}
        label="Checkout: Healthy"
        sub="Serves shoppers normally"
        labelSize={22}
        at={cue(3, 1.3)}
        badge={{ kind: 'check', at: cue(3, 1.8) }}
      />
    </>
  );
};

// 2. Blast radius & tiers: Tier 1 (core revenue) vs Tier 2 (enrichment).
const BlastRadiusTiers: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={495}
        w={640}
        h={310}
        variant="outline"
        tone="green"
        icon={ShoppingCart}
        label="Tier 1: Revenue & Core UX"
        sub="Catalog · Add to cart · Checkout — must stay up"
        labelSize={23}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.8) }}
      />
      <Card
        x={1385}
        y={495}
        w={640}
        h={310}
        variant="outline"
        tone="amber"
        icon={Sparkles}
        label="Tier 2: Enrichment"
        sub="Recommendations · Carousels · Loyalty badges"
        labelSize={23}
        at={cue(3, 0.3)}
      />
      <Chip
        x={960}
        y={800}
        icon={ShieldAlert}
        text="Blast radius = max users, features, or data affected"
        tone="teal"
        at={cue(0, 0.2)}
      />
    </>
  );
};

// 3. Blocking sync Tier 2 call takes down Tier 1 checkout.
const BlockingTier2: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[555, 465]} to={[765, 465]} at={cue(0, 0.4)} tone="amber" arrow label="Blocking sync call" packetAt={cue(0, 0.7)} packetDur={16} />
      <Link from={[1165, 465]} to={[1365, 465]} at={cue(2, 0.0)} tone="red" arrow label="Timeout ripples" packetAt={cue(2, 0.2)} packetDur={14} />

      <Card
        x={350}
        y={465}
        w={410}
        h={235}
        variant="outline"
        tone="blue"
        icon={ShoppingCart}
        label="Checkout (Tier 1)"
        sub="Waits synchronously"
        labelSize={22}
        at={cue(0, 0.1)}
      />
      <Card
        x={965}
        y={465}
        w={400}
        h={235}
        variant="outline"
        tone="amber"
        icon={Sparkles}
        label="Recommendations"
        sub="Tier 2 · Times out!"
        labelSize={22}
        at={cue(1, 0.0)}
        alertAt={cue(1, 0.8)}
        badge={{ kind: 'x', at: cue(1, 1.1) }}
      />
      <Card
        x={1575}
        y={465}
        w={420}
        h={235}
        tone="red"
        icon={ShieldAlert}
        label="Checkout Crashes!"
        sub="Tier 2 broke Tier 1"
        labelSize={22}
        at={cue(2, 0.2)}
        alertAt={cue(2, 0.4)}
        badge={{ kind: 'x', at: cue(2, 0.7) }}
      />
      <Chip
        x={960}
        y={790}
        icon={ShieldCheck}
        text="Page should load cleanly without optional enrichment"
        tone="green"
        at={cue(3, 0.1)}
      />
    </>
  );
};

// 4. Nested failure domains tree: Region us-east-1 (AZ-A/Rack 1, AZ-B/Rack 4) + Region eu-west-1 (Cell 1).
const NestedFailureDomains: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const regionO = ease(frame, cue(1, 0.1), 12);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 110,
          top: 265,
          width: 1130,
          height: 515,
          borderRadius: 24,
          border: `2.5px dashed ${alpha(theme.tones.blue, 70)}`,
          background: alpha(theme.tones.blue, 4),
          opacity: regionO,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 28,
            top: 20,
            fontFamily: FONT.sans,
            fontWeight: 700,
            fontSize: 21,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            color: theme.tones.blue,
          }}
        >
          Region: us-east-1 · Isolated power, weather & control plane
        </div>
      </div>

      <Card
        x={405}
        y={545}
        w={470}
        h={310}
        variant="outline"
        tone="blue"
        icon={Server}
        label="AZ-A · Rack 1"
        sub="Pod checkout-a1 · Independent switch & power"
        labelSize={22}
        at={cue(2, 0.1)}
      />
      <Card
        x={945}
        y={545}
        w={470}
        h={310}
        variant="outline"
        tone="green"
        icon={Server}
        label="AZ-B · Rack 4"
        sub="Pod checkout-b1 · Survives AZ-A outage"
        labelSize={22}
        at={cue(2, 0.5)}
        badge={{ kind: 'check', at: cue(2, 1.0) }}
      />
      <Card
        x={1555}
        y={525}
        w={470}
        h={350}
        variant="outline"
        tone="amber"
        icon={Globe}
        label="Region: eu-west-1"
        sub="Cell 1 (EU 0–49%) · Survives full regional outage"
        labelSize={22}
        at={cue(2, 1.6)}
      />
      <Chip
        x={960}
        y={855}
        icon={Layers}
        text="Hosts → Racks → Availability Zones → Regions"
        tone="teal"
        at={cue(0, 0.2)}
      />
    </>
  );
};

// 5. Cell-based architecture: Cell Router splits traffic into independent cells; Cell 1 fault spares Cells 2-10.
const CellBased: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[520, 520]} to={[760, 395]} at={cue(2, 0.2)} tone="red" arrow packetAt={cue(3, 0.2)} packetDur={14} />
      <Link from={[520, 520]} to={[760, 645]} at={cue(2, 0.4)} tone="green" arrow packetEvery={24} packetDur={14} />

      <Card
        x={325}
        y={520}
        w={390}
        h={250}
        variant="outline"
        tone="blue"
        icon={Network}
        label="Thin Cell Router"
        sub="Partitions users into cells"
        labelSize={22}
        at={cue(1, 0.3)}
      />
      <Card
        x={1060}
        y={390}
        w={600}
        h={205}
        tone="red"
        icon={ShieldAlert}
        label="Cell 1: Impacted Slice"
        sub="Bad rollout or poison-pill request"
        labelSize={22}
        at={cue(3, 0.0)}
        alertAt={cue(3, 0.4)}
        badge={{ kind: 'x', at: cue(3, 0.8) }}
      />
      <Card
        x={1060}
        y={650}
        w={600}
        h={205}
        variant="outline"
        tone="green"
        icon={Layers}
        label="Cells 2 through 10"
        sub="Own app fleet, cache & DB shard · Untouched"
        labelSize={22}
        at={cue(2, 0.5)}
        badge={{ kind: 'check', at: cue(3, 1.4) }}
      />
      <Card
        x={1605}
        y={520}
        w={340}
        h={240}
        variant="outline"
        tone="slate"
        icon={Cloud}
        label="AWS & Slack"
        sub="Used at very large scale"
        labelSize={21}
        at={cue(1, 0.0)}
      />
      <Chip
        x={960}
        y={855}
        icon={TriangleAlert}
        text="Even one region fails wide on a bad config push"
        tone="amber"
        at={cue(0, 0.3)}
      />
    </>
  );
};

// 6. Kubernetes topologySpreadConstraints YAML card + 6 replicas spread across 3 zones.
const K8sZoneSpreading: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const codeO = ease(frame, cue(0, 0.1), 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 110,
          top: 295,
          width: 970,
          height: 455,
          borderRadius: 22,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '28px 36px',
          boxSizing: 'border-box',
          fontFamily: FONT.mono,
          fontSize: 22,
          lineHeight: 1.7,
          color: '#e2e8f0',
          opacity: codeO,
          boxShadow: `0 0 26px ${alpha(theme.tones.teal, 18)}`,
        }}
      >
        <div
          style={{
            color: theme.tones.teal,
            fontWeight: 700,
            fontFamily: FONT.sans,
            fontSize: 19,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 14,
          }}
        >
          <FileCode2 size={19} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          k8s/checkout-deploy.yaml
        </div>
        <div>name: bookshelf-checkout</div>
        <div style={{ color: theme.tones.blue }}>replicas: 6</div>
        <div>topologySpreadConstraints:</div>
        <div style={{ color: theme.tones.amber }}>&nbsp;&nbsp;- maxSkew: 1</div>
        <div style={{ color: theme.tones.green }}>&nbsp;&nbsp;&nbsp;&nbsp;topologyKey: topology.kubernetes.io/zone</div>
        <div style={{ color: theme.tones.red }}>&nbsp;&nbsp;&nbsp;&nbsp;whenUnsatisfiable: DoNotSchedule</div>
      </div>

      <Card x={1465} y={395} w={560} h={185} variant="outline" tone="blue" icon={Server} label="Balanced Across Zones" sub="6 replicas spread evenly (maxSkew: 1)" labelSize={20} at={cue(2, 0.2)} badge={{ kind: 'check', at: cue(2, 0.8) }} />
      <Card x={1465} y={640} w={560} h={185} variant="outline" tone="amber" icon={ShieldAlert} label="Enforced by Scheduler" sub="No zone stacking · DoNotSchedule if unbalanced" labelSize={20} at={cue(3, 0.1)} badge={{ kind: 'check', at: cue(3, 0.5) }} />

      <Chip x={960} y={860} icon={Ban} text="Refuses to schedule if maxSkew: 1 cannot be met" tone="red" at={cue(3, 0.1)} />
    </>
  );
};

// 7. Single Point of Failure definition: obvious vs hidden SPoFs.
const SpofIntro: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={495}
        w={640}
        h={310}
        variant="outline"
        tone="blue"
        icon={HardDrive}
        label="Obvious Hardware SPoFs"
        sub="Single web server · One un-replicated database"
        labelSize={23}
        at={cue(2, 0.1)}
      />
      <Card
        x={1385}
        y={495}
        w={640}
        h={310}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="Hidden SPoFs"
        sub="Shared gateways, config stores, certs & ops"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'warn', at: cue(3, 0.6) }}
      />
      <Chip
        x={960}
        y={800}
        icon={TriangleAlert}
        text="SPoF = no redundant fallback; failure stops the whole system"
        tone="amber"
        at={cue(0, 0.2)}
      />
    </>
  );
};

// 8. Hidden SPoFs part 1: compute/network & storage fixes.
const HiddenSpofsInfra: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[805, 415]} to={[1030, 415]} at={cue(1, 0.0)} tone="green" arrow label="Fix" />
      <Link from={[805, 695]} to={[1030, 695]} at={cue(3, 0.0)} tone="green" arrow label="Fix" />

      <Card
        x={475}
        y={415}
        w={660}
        h={205}
        variant="outline"
        tone="red"
        icon={Network}
        label="1 NAT Gateway / LB"
        sub="Compute & network SPoF"
        labelSize={22}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(0, 0.7) }}
      />
      <Card
        x={1385}
        y={415}
        w={710}
        h={205}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Active-Active Across ≥ 2 AZs"
        sub="Multi-AZ redundant gateway & load balancer fleet"
        labelSize={22}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(1, 0.6) }}
      />

      <Card
        x={475}
        y={695}
        w={660}
        h={205}
        variant="outline"
        tone="red"
        icon={Database}
        label="Single PostgreSQL Primary"
        sub="Storage SPoF with no standby"
        labelSize={22}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.7) }}
      />
      <Card
        x={1385}
        y={695}
        w={710}
        h={205}
        variant="outline"
        tone="green"
        icon={Database}
        label="Multi-AZ Standby + Failover"
        sub="Sync / semi-sync standby with automated promotion"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.6) }}
      />
    </>
  );
};

// 9. Hidden SPoFs part 2: shared control plane & third-party/operational fixes.
const HiddenSpofsOps: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[805, 415]} to={[1030, 415]} at={cue(1, 0.0)} tone="green" arrow label="Fix" />
      <Link from={[805, 695]} to={[1030, 695]} at={cue(3, 0.0)} tone="green" arrow label="Fix" />

      <Card
        x={475}
        y={415}
        w={660}
        h={205}
        variant="outline"
        tone="red"
        icon={Database}
        label="Uncached Config DB"
        sub="Read by every service on every request"
        labelSize={22}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(0, 0.7) }}
      />
      <Card
        x={1385}
        y={415}
        w={710}
        h={205}
        variant="outline"
        tone="green"
        icon={HardDrive}
        label="Local Cache + Fallback"
        sub="In-memory cache with last-known-good values"
        labelSize={22}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(1, 0.6) }}
      />

      <Card
        x={475}
        y={695}
        w={660}
        h={205}
        variant="outline"
        tone="red"
        icon={Users}
        label="Single DNS / TLS / Root Eng"
        sub="Third-party & operational SPoFs"
        labelSize={22}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.7) }}
      />
      <Card
        x={1385}
        y={695}
        w={710}
        h={205}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Multi-DNS · ACME · Runbooks"
        sub="Automated cert renewal & documented procedures"
        labelSize={22}
        at={cue(3, 0.2)}
        badge={{ kind: 'check', at: cue(4, 0.1) }}
      />
    </>
  );
};

// 10. Myth vs fact: 3 web replicas alone still leave SPoFs.
const MythThreeReplicas: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={355}
        w={1160}
        h={100}
        variant="outline"
        tone="slate"
        label="“3 web app replicas automatically eliminate SPoFs”"
        labelSize={22}
        at={cue(0, 0.2)}
        strikeAt={cue(1, 0.0)}
      />
      <Card
        x={390}
        y={640}
        w={490}
        h={260}
        variant="outline"
        tone="red"
        icon={Cloud}
        label="All 3 in One AZ"
        sub="One zone outage kills every pod"
        labelSize={22}
        at={cue(1, 0.3)}
        badge={{ kind: 'x', at: cue(1, 0.9) }}
      />
      <Card
        x={960}
        y={640}
        w={490}
        h={260}
        variant="outline"
        tone="red"
        icon={Database}
        label="1 Un-replicated Primary"
        sub="Shared PostgreSQL DB still fails solo"
        labelSize={21}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.7) }}
      />
      <Card
        x={1530}
        y={640}
        w={490}
        h={260}
        variant="outline"
        tone="red"
        icon={Server}
        label="1 Brittle Config Server"
        sub="Live feature flags share one fault"
        labelSize={21}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.7) }}
      />
    </>
  );
};

// 11. Common mistakes: CI/CD blast radius, 6-month cold standby, correlated NTP/DNS/TLS expiry.
const CommonMistakes: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={380}
        y={525}
        w={500}
        h={310}
        variant="outline"
        tone="red"
        icon={GitBranch}
        label="Shared CI/CD Deploy"
        sub="1 bad push hits 3 DCs · Use canary rollouts"
        labelSize={22}
        at={cue(0, 0.2)}
        badge={{ kind: 'x', at: cue(2, 0.1) }}
      />
      <Card
        x={960}
        y={525}
        w={500}
        h={310}
        variant="outline"
        tone="red"
        icon={Clock}
        label="Untested Cold Standby"
        sub="6 months idle · Stale creds & rules"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.8) }}
      />
      <Card
        x={1540}
        y={525}
        w={500}
        h={310}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="Correlated Failures"
        sub="Shared NTP, DNS, or TLS cert expiry"
        labelSize={22}
        at={cue(4, 0.1)}
        badge={{ kind: 'x', at: cue(4, 0.7) }}
      />
    </>
  );
};

// 12. Close: Recap + Next 15.2 Circuit breakers.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Isolate Tier 1 flows from Tier 2 enrichment',
    'Spread across hosts, racks, AZs, regions & cells',
    'Audit and remove hidden SPoFs beyond compute',
  ];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.1) + i * 12, 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 265,
              top: 325 + i * 92,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 28,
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
      <Card x={960} y={785} w={980} h={140} variant="outline" icon={ArrowRight} label="Next · 15.2 Circuit breakers" labelSize={26} at={cue(2, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: Cell Router isolating a fault in Cell 1 while Cell 2 & 3 stay healthy. */
const ThumbArt: FC = () => {
  return (
    <>
      <Link from={[1380, 405]} to={[1530, 345]} at={-1} tone="red" arrow />
      <Link from={[1380, 560]} to={[1530, 625]} at={-1} tone="green" arrow />
      <Card x={1275} y={485} w={215} h={175} variant="outline" tone="blue" icon={Network} label="Router" sub="Cell split" labelSize={19} at={-1} />
      <Card x={1690} y={345} w={315} h={160} tone="red" icon={ShieldAlert} label="Cell 1 Fault" sub="Contained!" labelSize={20} at={-1} badge={{ kind: 'x', at: -1 }} />
      <Card x={1690} y={625} w={315} h={160} variant="outline" tone="green" icon={Layers} label="Cells 2–10" sub="Healthy & live" labelSize={20} at={-1} badge={{ kind: 'check', at: -1 }} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 15.1', title: '==Failure domains== and SPoFs', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 16.0 },
  { Scene: BlastRadiusTiers, still: 15.3 },
  { Scene: BlockingTier2, still: 12.4 },
  { Scene: NestedFailureDomains, still: 16.1 },
  { Scene: CellBased, still: 17.2 },
  { Scene: K8sZoneSpreading, still: 15.1 },
  { Scene: SpofIntro, still: 13.6 },
  { Scene: HiddenSpofsInfra, still: 16.4 },
  { Scene: HiddenSpofsOps, still: 18.8 },
  { Scene: MythThreeReplicas, still: 16.3 },
  { Scene: CommonMistakes, still: 17.7 },
  { Scene: Close, still: 17.3 },
];
