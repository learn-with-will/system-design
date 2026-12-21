// Scenes for lesson 10.3, "The CAP theorem". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Database,
  Gauge,
  Scale,
  Server,
  ShieldCheck,
  ShoppingCart,
  TriangleAlert,
  Unlink,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: Brewer 2000, Gilbert & Lynch 2002; partition forces linearizability (C) or availability (A).
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={255} caps size={20} tone="slate" at={cue(0, 0.2)}>
        Brewer 2000 · Gilbert &amp; Lynch 2002
      </Label>
      <Link from={[640, 415]} to={[1280, 415]} at={cue(3, 0.1)} tone="red" dashed label="Network partition" />
      <Link from={[800, 495]} to={[620, 610]} at={cue(4, 0.0)} tone="blue" arrow />
      <Link from={[1120, 495]} to={[1300, 610]} at={cue(4, 0.2)} tone="green" arrow />
      <Card x={430} y={415} w={420} h={160} tone="teal" icon={Server} label="Node A" sub="Cluster half" labelSize={24} at={cue(2, 0.1)} />
      <Card x={1490} y={415} w={420} h={160} tone="teal" icon={Server} label="Node B" sub="Cluster half" labelSize={24} at={cue(2, 0.3)} />
      <Card
        x={540}
        y={695}
        w={520}
        h={165}
        variant="outline"
        tone="blue"
        icon={ShieldCheck}
        label="Linearizability (C)"
        sub="Single-copy recency"
        labelSize={24}
        at={cue(4, 0.1)}
      />
      <Card
        x={1380}
        y={695}
        w={520}
        h={165}
        variant="outline"
        tone="green"
        icon={Zap}
        label="Availability (A)"
        sub="Every healthy node answers"
        labelSize={24}
        at={cue(4, 0.5)}
      />
      <Chip x={960} y={855} text="Partition forces C or A · no third option" tone="amber" at={cue(4, 1.0)} />
    </>
  );
};

// 2. Consistency defined: linearizability (10.1), not ACID constraints.
const ConsistencyDefined: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.2)}>
        Narrow formal definition · CAP Consistency (C)
      </Label>
      <Card
        x={540}
        y={495}
        w={620}
        h={215}
        tone="teal"
        icon={ShieldCheck}
        label="CAP Consistency (C)"
        sub="Linearizability · lesson 10.1"
        labelSize={25}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.8) }}
      />
      <Chip x={540} y={715} text="Latest completed write or error" tone="green" at={cue(2, 0.2)} />
      <Card
        x={1380}
        y={495}
        w={620}
        h={215}
        variant="outline"
        tone="slate"
        icon={Database}
        label="ACID Consistency"
        sub="Application data constraints"
        labelSize={25}
        at={cue(3, 0.1)}
        strikeAt={cue(3, 0.6)}
        badge={{ kind: 'x', at: cue(3, 0.8) }}
      />
    </>
  );
};

// 3. Availability defined: every non-failing node returns a non-error response; 503 or timeout violates A.
const AvailabilityDefined: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[660, 475]} to={[1080, 405]} at={cue(1, 0.1)} tone="green" arrow packetEvery={20} packetDur={16} />
      <Link from={[660, 555]} to={[1080, 675]} at={cue(3, 0.1)} tone="red" dashed />
      <Card
        x={430}
        y={515}
        w={460}
        h={205}
        tone="teal"
        icon={Server}
        label="Non-failing node"
        sub="Even when cut off from others"
        labelSize={24}
        at={cue(0, 0.2)}
      />
      <Card
        x={1410}
        y={405}
        w={660}
        h={175}
        variant="outline"
        tone="green"
        icon={Check}
        label="Non-error response"
        sub="Answers every request received"
        labelSize={24}
        at={cue(1, 0.3)}
        badge={{ kind: 'check', at: cue(2, 0.4) }}
      />
      <Card
        x={1410}
        y={675}
        w={660}
        h={175}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="503 / Timeout"
        sub="Violates CAP availability"
        labelSize={24}
        at={cue(3, 0.2)}
        badge={{ kind: 'x', at: cue(3, 1.2) }}
      />
    </>
  );
};

// 4. Partition tolerance defined: cluster keeps operating even when messages drop or delay.
const PartitionTolerance: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[650, 480]} to={[1270, 480]} at={cue(1, 0.1)} tone="red" dashed label="Dropped / delayed messages" />
      <Card
        x={440}
        y={480}
        w={420}
        h={195}
        tone="teal"
        icon={Server}
        label="Node 1"
        sub="Keeps operating"
        labelSize={24}
        at={cue(0, 0.2)}
        badge={{ kind: 'check', at: cue(1, 1.1) }}
      />
      <Card
        x={1480}
        y={480}
        w={420}
        h={195}
        tone="teal"
        icon={Server}
        label="Node 2"
        sub="Keeps operating"
        labelSize={24}
        at={cue(0, 0.4)}
        badge={{ kind: 'check', at: cue(1, 1.3) }}
      />
      <Chip x={960} y={760} text="Real networks cannot opt out of partitions" tone="amber" at={cue(2, 0.2)} />
    </>
  );
};

// 5. BookShelf partition setup: US-East buys last copy (stock 1 -> 0); fiber cut drops sync to EU-West.
const BookShelfPartitionSetup: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[435, 485]} to={[585, 485]} at={cue(2, 0.1)} tone="teal" arrow label="Buy last" packetAt={cue(2, 0.3)} packetDur={18} />
      <Link from={[975, 485]} to={[1325, 485]} at={cue(1, 0.1)} tone="red" dashed label="Fiber cut · sync dropped" />
      <Card
        x={275}
        y={485}
        w={320}
        h={175}
        tone="teal"
        icon={ShoppingCart}
        label="US Shopper"
        sub="Buys last copy"
        labelSize={22}
        at={cue(2, 0.0)}
      />
      <Card
        x={780}
        y={485}
        w={390}
        h={175}
        tone="blue"
        icon={Server}
        label="US-East Node"
        sub="stock = 1 → 0"
        labelSize={23}
        at={cue(0, 0.2)}
      />
      <Card
        x={1545}
        y={485}
        w={440}
        h={175}
        variant="outline"
        tone="amber"
        icon={Server}
        label="EU-West Node"
        sub="Unreachable · stock = 1"
        labelSize={23}
        at={cue(0, 0.5)}
        badge={{ kind: 'warn', at: cue(3, 0.6) }}
      />
      <Chip x={960} y={765} text="Sync packets never reach EU-West" tone="red" at={cue(3, 0.3)} />
    </>
  );
};

// 6. The inescapable choice: healthy isolated EU-West receives London reader's stock read.
const InescapableChoice: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[510, 470]} to={[710, 470]} at={cue(1, 0.1)} tone="green" arrow label="Read stock" packetAt={cue(1, 0.3)} packetDur={20} />
      <Link from={[1190, 430]} to={[1360, 385]} at={cue(2, 0.1)} tone="blue" arrow />
      <Link from={[1190, 510]} to={[1360, 565]} at={cue(2, 0.2)} tone="green" arrow />
      <Card
        x={330}
        y={470}
        w={360}
        h={175}
        tone="green"
        icon={BookOpen}
        label="London Reader"
        sub="Checks stock count"
        labelSize={22}
        at={cue(1, 0.0)}
      />
      <Card
        x={950}
        y={470}
        w={480}
        h={185}
        tone="amber"
        icon={Server}
        label="EU-West Node"
        sub="Alive & healthy · isolated"
        labelSize={24}
        at={cue(0, 0.2)}
      />
      <Card x={1560} y={380} w={400} h={135} variant="outline" tone="blue" label="Choose CP?" sub="Linearizability" labelSize={23} at={cue(2, 0.2)} />
      <Card x={1560} y={565} w={400} h={135} variant="outline" tone="green" label="Choose AP?" sub="Availability" labelSize={23} at={cue(2, 0.4)} />
      <Chip x={960} y={775} text="Two options · no third way out" tone="teal" at={cue(2, 0.7)} />
    </>
  );
};

// 7. CP vs AP: refuse with 503 (CP) vs answer 200 OK with stale stock = 1 (AP).
const CPvsAP: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[830, 420]} to={[1090, 420]} at={cue(0, 0.2)} tone="blue" arrow />
      <Link from={[830, 700]} to={[1090, 700]} at={cue(2, 0.2)} tone="amber" arrow />
      <Card
        x={540}
        y={420}
        w={580}
        h={180}
        tone="blue"
        icon={ShieldCheck}
        label="Choose Consistency (CP)"
        sub="Refuse unverified reads"
        labelSize={24}
        at={cue(0, 0.1)}
      />
      <Card
        x={1410}
        y={420}
        w={640}
        h={180}
        variant="outline"
        tone="blue"
        label="503 Service Unavailable"
        sub="Linearizable · sacrifices availability"
        labelSize={24}
        at={cue(0, 0.6)}
        badge={{ kind: 'check', at: cue(1, 0.3) }}
      />
      <Card
        x={540}
        y={700}
        w={580}
        h={180}
        tone="green"
        icon={Zap}
        label="Choose Availability (AP)"
        sub="Healthy node always answers"
        labelSize={24}
        at={cue(2, 0.1)}
      />
      <Card
        x={1410}
        y={700}
        w={640}
        h={180}
        variant="outline"
        tone="amber"
        label="200 OK · stock = 1"
        sub="Available · stale data violates C"
        labelSize={24}
        at={cue(2, 0.6)}
        badge={{ kind: 'warn', at: cue(3, 0.3) }}
      />
    </>
  );
};

// 8. Myth 1: "Pick 2 of 3" and "CA" are misleading; partitions always happen (Brewer 2012).
const MythPick2of3: FC = () => {
  const { cue } = useScene();
  const faults = [
    { x: 460, label: 'Cables cut', at: cue(1, 0.2) },
    { x: 960, label: 'Switches reboot', at: cue(1, 0.6) },
    { x: 1460, label: 'Servers freeze', at: cue(1, 1.0) },
  ];
  return (
    <>
      <Label x={960} y={248} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={330}
        w={820}
        h={98}
        variant="outline"
        tone="slate"
        label="“Pick any 2 of 3: CA, CP, or AP”"
        labelSize={24}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.1)}
      />
      {faults.map((f) => (
        <Card
          key={f.label}
          x={f.x}
          y={525}
          w={420}
          h={130}
          variant="outline"
          tone="amber"
          icon={TriangleAlert}
          label={f.label}
          labelSize={22}
          at={f.at}
        />
      ))}
      <Label x={960} y={660} caps size={20} tone="slate" at={cue(2, 0.1)}>
        Eric Brewer · CAP Twelve Years Later (2012)
      </Label>
      <Card
        x={580}
        y={775}
        w={520}
        h={140}
        variant="outline"
        tone="red"
        label="CA (No partitions)"
        sub="Not a valid runtime choice"
        labelSize={23}
        at={cue(3, 0.0)}
        strikeAt={cue(3, 0.4)}
        badge={{ kind: 'x', at: cue(3, 0.6) }}
      />
      <Card
        x={1340}
        y={775}
        w={600}
        h={140}
        tone="teal"
        label="During partition: CP or AP"
        sub="Partitions are unavoidable"
        labelSize={23}
        at={cue(3, 0.4)}
        badge={{ kind: 'check', at: cue(3, 1.0) }}
      />
    </>
  );
};

// 9. Myth 2: CAP does not apply 100% of the time; healthy clusters offer both C and A.
const MythHealthyClusters: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={285} text="CAP only forces a choice while partitioned" tone="slate" at={cue(0, 0.2)} />
      <Card
        x={540}
        y={555}
        w={600}
        h={240}
        variant="outline"
        tone="amber"
        icon={Unlink}
        label="While partitioned"
        sub="Choose C or A"
        labelSize={26}
        at={cue(1, 0.1)}
      />
      <Card
        x={1380}
        y={555}
        w={600}
        h={240}
        tone="green"
        icon={ShieldCheck}
        label="No partition (healthy)"
        sub="Offer both C and A"
        labelSize={26}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(3, 0.4) }}
      />
    </>
  );
};

// 10. Per-domain choices: BookShelf checkout & inventory = CP; reviews & catalog = AP.
const PerDomainChoices: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.2)}>
        BookShelf domains pick per workload
      </Label>
      <Card
        x={540}
        y={520}
        w={600}
        h={235}
        tone="teal"
        icon={ShoppingCart}
        label="Checkout & Inventory"
        sub="CP · fail closed"
        labelSize={26}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(1, 1.2) }}
      />
      <Card
        x={1380}
        y={520}
        w={600}
        h={235}
        variant="outline"
        tone="green"
        icon={BookOpen}
        label="Reviews & Catalog"
        sub="AP · stay online, slightly stale"
        labelSize={26}
        at={cue(2, 0.1)}
      />
      <Chip x={960} y={785} text="One company does not pick one letter" tone="teal" at={cue(0, 0.6)} />
    </>
  );
};

// 11. Continuous SLOs: CAP treats A as binary 100%, real engineering uses SLOs like 99.95% + fallbacks.
const ContinuousSLOs: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={540}
        y={525}
        w={600}
        h={240}
        variant="outline"
        tone="slate"
        icon={Scale}
        label="CAP Availability"
        sub="Binary · 100% of healthy nodes"
        labelSize={26}
        at={cue(0, 0.2)}
      />
      <Card
        x={1380}
        y={525}
        w={600}
        h={240}
        tone="teal"
        icon={Gauge}
        label="Real Engineering"
        sub="Continuous SLOs · 99.95% + fallbacks"
        labelSize={26}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.5) }}
      />
      <Chip x={960} y={790} text="Graceful fallbacks beat all-or-nothing" tone="teal" at={cue(3, 0.2)} />
    </>
  );
};

// 12. Common mistakes: calling a distributed DB CA, CAP C = ACID C, CAP for healthy latency.
const CommonMistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    {
      y: 365,
      bad: 'Distributed DB as “CA”',
      why: 'Networked clusters eventually partition',
      icon: Server,
      at: cue(1, 0.0),
      xAt: cue(1, 0.7),
      whyAt: cue(2, 0.1),
    },
    {
      y: 555,
      bad: 'CAP C = ACID C',
      why: 'CAP C means linearizability',
      icon: Database,
      at: cue(3, 0.0),
      xAt: cue(3, 0.7),
      whyAt: cue(3, 1.1),
    },
    {
      y: 745,
      bad: 'CAP for healthy latency',
      why: 'PACELC covers healthy latency',
      icon: Clock,
      at: cue(4, 0.0),
      xAt: cue(4, 0.7),
      whyAt: cue(4, 1.1),
    },
  ] as const;
  return (
    <>
      {rows.map((r) => (
        <Link key={r.bad} from={[810, r.y]} to={[980, r.y]} at={r.whyAt - 4} tone="slate" arrow />
      ))}
      {rows.map((r) => (
        <Card
          key={r.bad}
          x={500}
          y={r.y}
          w={620}
          h={145}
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
        <Card key={r.why} x={1360} y={r.y} w={760} h={145} variant="outline" tone="amber" label={r.why} labelSize={22} at={r.whyAt} />
      ))}
    </>
  );
};

// 13. Close: recap + next lesson 10.4 The PACELC theorem.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = ['Partition: choose C (CP) or A (AP)', 'No “CA” for distributed clusters', 'CP checkout & inventory · AP reviews'];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.2 + i * 0.5), 10);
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
      <Card x={960} y={785} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 10.4 The PACELC theorem" labelSize={25} at={cue(2, 0.2)} />
      <Label x={960} y={930} size={26} font="mono" tone="slate" at={cue(3, 0.1)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: network partition splitting into CP vs AP, with CA crossed out. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1430, 380]} to={[1375, 520]} at={-1} tone="teal" arrow />
    <Link from={[1620, 380]} to={[1675, 520]} at={-1} tone="green" arrow />
    <Card x={1525} y={305} w={480} h={150} tone="amber" icon={Unlink} label="Partition (P)" sub="Cluster split in two" labelSize={24} at={-1} />
    <Card x={1355} y={615} w={270} h={185} tone="teal" icon={ShieldCheck} label="CP" sub="Linearizable" labelSize={26} at={-1} />
    <Card x={1695} y={615} w={270} h={185} variant="outline" tone="green" icon={Zap} label="AP" sub="Available" labelSize={26} at={-1} />
    <Chip x={1525} y={810} text="No “CA” in real clusters" tone="red" at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 10.3', title: 'The ==CAP== theorem', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 17.5 },
  { Scene: ConsistencyDefined, still: 14.4 },
  { Scene: AvailabilityDefined, still: 15.1 },
  { Scene: PartitionTolerance, still: 11.8 },
  { Scene: BookShelfPartitionSetup, still: 12.2 },
  { Scene: InescapableChoice, still: 11.7 },
  { Scene: CPvsAP, still: 15.8 },
  { Scene: MythPick2of3, still: 15.9 },
  { Scene: MythHealthyClusters, still: 13.3 },
  { Scene: PerDomainChoices, still: 10.9 },
  { Scene: ContinuousSLOs, still: 15.5 },
  { Scene: CommonMistakes, still: 15.9 },
  { Scene: Close, still: 18.6 },
];
