// Scenes for lesson 2.3, "Storage and memory estimation". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Archive,
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Copy,
  Cpu,
  Database,
  Flame,
  HardDrive,
  Image,
  Layers,
  ShoppingCart,
  TriangleAlert,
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

// 1. Hook: 100k daily orders + 500k books/covers; counting raw row size fills disk early.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[860, 390]} to={[560, 515]} at={cue(0, 1.4)} tone="cyan" arrow />
      <Link from={[1060, 390]} to={[1360, 515]} at={cue(1, 0.1)} tone="blue" arrow />
      <Card x={960} y={325} w={380} h={130} tone="teal" icon={BookOpen} label="BookShelf" sub="Daily & catalog data" labelSize={26} at={cue(0, 0.2)} />
      <Card x={560} y={590} w={540} h={145} variant="outline" tone="cyan" icon={ShoppingCart} label="100,000 orders / day" sub="Growing every day" labelSize={25} at={cue(0, 1.7)} />
      <Card x={1360} y={590} w={540} h={145} variant="outline" tone="blue" icon={Image} label="500,000 books & covers" sub="Catalog & images" labelSize={25} at={cue(1, 0.3)} />
      <Card x={960} y={800} w={660} h={125} variant="outline" tone="red" icon={HardDrive} label="Orders × raw row size" sub="Underestimates real production storage" labelSize={25} at={cue(2, 0.1)} strikeAt={cue(3, 0.4)} />
      <Chip x={960} y={930} text="Disk runs out earlier than planned" tone="red" icon={TriangleAlert} size={22} at={cue(3, 1.1)} />
    </>
  );
};

// 2. Disk and memory: size multi-year disk storage and expensive hot RAM.
const DiskAndMemory: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={560} y={520} w={620} h={240} variant="outline" tone="teal" icon={HardDrive} label="Multi-year disk" sub="Raw user data is often < 50% of total" labelSize={28} at={cue(0, 0.3)} />
      <Chip x={560} y={715} text="Production disk capacity" tone="teal" size={22} at={cue(0, 2.2)} />
      <Card x={1360} y={520} w={620} h={240} variant="outline" tone="amber" icon={Cpu} label="Hot memory · RAM" sub="Keep popular pages fast" labelSize={28} at={cue(1, 0.4)} />
      <Chip x={1360} y={715} text="Expensive RAM" tone="amber" size={22} at={cue(1, 1.8)} />
    </>
  );
};

// 3. Growth and overhead: parts 1 and 2 of a storage estimate.
const GrowthAndOverhead: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={275} text="Four parts of a storage estimate" tone="slate" size={22} at={cue(0, 0.3)} />
      <Card x={560} y={460} w={680} h={180} variant="outline" tone="cyan" icon={Database} label="1. Raw daily growth" sub="Daily writes × average item size" labelSize={26} at={cue(1, 0.2)} />
      <Card x={1360} y={460} w={680} h={180} variant="outline" tone="blue" icon={Layers} label="2. Metadata & indexes" sub="+20% to +50% · headers, timestamps, indexes" labelSize={25} at={cue(2, 0.2)} />
    </>
  );
};

// 4. Retention and safety copies: keep parts 1 & 2, reveal parts 3 & 4.
const RetentionAndCopies: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={275} text="Four parts of a storage estimate" tone="slate" size={22} at={-1} />
      <Card x={560} y={460} w={680} h={180} variant="outline" tone="cyan" icon={Database} label="1. Raw daily growth" sub="Daily writes × average item size" labelSize={26} at={-1} />
      <Card x={1360} y={460} w={680} h={180} variant="outline" tone="blue" icon={Layers} label="2. Metadata & indexes" sub="+20% to +50% · headers, timestamps, indexes" labelSize={25} at={-1} />
      <Card x={560} y={695} w={680} h={180} variant="outline" tone="violet" icon={Clock} label="3. Retention period" sub="× 365 × 3–5 years · legal rules & receipts" labelSize={25} at={cue(0, 0.3)} />
      <Card x={1360} y={695} w={680} h={180} variant="outline" tone="green" icon={Copy} label="4. Safety copies" sub="× 3 copies · survive a dead disk" labelSize={26} at={cue(2, 0.3)} />
      <Chip x={960} y={890} text="Often 3×–4× raw estimates" tone="amber" icon={TriangleAlert} size={23} at={cue(3, 0.2)} />
    </>
  );
};

// 5. The 80/20 rule for RAM: 20% hot working set serves 80% of reads.
const ParetoMemory: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={275} text="80/20 rule · Pareto principle" tone="teal" size={22} at={cue(2, 0.1)} />
      <Link from={[735, 490]} to={[1185, 490]} at={cue(2, 0.4)} tone="green" arrow packetEvery={24} packetDur={20} label="80% of reads" />
      <Card x={470} y={490} w={520} h={175} tone="teal" icon={Flame} label="20% hot working set" sub="Bestsellers & new releases" labelSize={25} at={cue(1, 0.2)} />
      <Card x={1450} y={490} w={520} h={175} tone="green" icon={Cpu} label="Hot RAM" sub="Frequently read or written" labelSize={26} at={cue(0, 0.8)} />
      <Card x={960} y={775} w={820} h={140} variant="outline" tone="slate" icon={Archive} label="10-year-old out-of-print titles" sub="Rarely opened · stays on disk" labelSize={24} at={cue(3, 0.2)} />
    </>
  );
};

// 6. The 1 TB RAM myth: 1 TB on disk does not need 1 TB of RAM.
const OneTbRamMyth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={270} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card x={960} y={360} w={840} h={115} variant="outline" tone="slate" label="1 TB on disk → needs 1 TB of RAM" labelSize={26} at={cue(0, 0.3)} strikeAt={cue(1, 0.2)} />
      <Link from={[705, 625]} to={[1125, 625]} at={cue(1, 1.0)} tone="teal" arrow packetEvery={22} packetDur={18} label="Hot 20% slice" />
      <Card x={490} y={625} w={420} h={175} variant="outline" tone="blue" icon={HardDrive} label="1 TB on disk" sub="Full dataset" labelSize={26} at={cue(1, 0.5)} />
      <Card x={1390} y={625} w={520} h={175} tone="green" icon={Cpu} label="Hot 20% in RAM" sub="Absorbs most reads" labelSize={26} at={cue(1, 1.4)} badge={{ kind: 'check', at: cue(2, 0.3) }} />
      <Chip x={960} y={845} text="Tiny fraction of the cost" tone="green" size={24} at={cue(2, 1.2)} />
    </>
  );
};

// 7. Storage tiering: hot (<30d), warm (1–12m), cold (1+ yr).
const StorageTiering: FC = () => {
  const { cue } = useScene();
  const tiers = [
    {
      y: 435,
      age: 'Hot · < 30 days',
      ageSub: 'Active orders & popular books',
      tier: 'RAM & fast NVMe SSDs',
      tierSub: 'Highest speed for active traffic',
      tone: 'red' as const,
      iconA: Flame,
      iconB: Cpu,
      at: cue(1, 0.2),
    },
    {
      y: 625,
      age: 'Warm · 1–12 months',
      ageSub: 'Recent order history',
      tier: 'Standard SSD / object storage',
      tierSub: 'Balanced cost for occasional reads',
      tone: 'amber' as const,
      iconA: Clock,
      iconB: HardDrive,
      at: cue(2, 0.2),
    },
    {
      y: 815,
      age: 'Cold · 1+ years',
      ageSub: 'Tax archives & logs',
      tier: 'Low-cost archive storage',
      tierSub: 'Compressed · stop paying for fast SSDs',
      tone: 'cyan' as const,
      iconA: Archive,
      iconB: Database,
      at: cue(3, 0.2),
    },
  ];
  return (
    <>
      <Chip x={960} y={270} text="Sort storage by age and access frequency" tone="slate" size={22} at={cue(0, 0.5)} />
      {tiers.map((t) => (
        <Link key={`${t.age}-link`} from={[610, t.y]} to={[765, t.y]} at={t.at + 6} tone={t.tone} arrow />
      ))}
      {tiers.map((t) => (
        <Card key={`${t.age}-a`} x={390} y={t.y} w={430} h={140} tone={t.tone} icon={t.iconA} label={t.age} sub={t.ageSub} labelSize={24} at={t.at} />
      ))}
      {tiers.map((t) => (
        <Card key={`${t.age}-b`} x={1220} y={t.y} w={890} h={140} variant="outline" tone={t.tone} icon={t.iconB} label={t.tier} sub={t.tierSub} labelSize={24} at={t.at + 10} />
      ))}
    </>
  );
};

// 8. Sizing BookShelf orders: 1.5 KB + 33% = 2 KB/order -> 200 MB/day -> 73 GB/year.
const SizeOrders: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={270} caps size={20} tone="slate" at={cue(1, 0.1)}>
        Step 1 · Per-order size & daily growth
      </Label>
      <Card x={420} y={405} w={370} h={150} variant="outline" tone="cyan" label="1.5 KB raw" sub="Order + items" labelSize={28} at={cue(1, 1.4)} />
      <Label x={665} y={405} size={58} font="display" weight={800} tone="slate" at={cue(2, 0.1)} w={90}>
        +
      </Label>
      <Card x={945} y={405} w={430} h={150} variant="outline" tone="blue" label="~33% index" sub="Metadata overhead" labelSize={28} at={cue(2, 0.2)} />
      <Label x={1220} y={405} size={58} font="display" weight={800} tone="slate" at={cue(2, 0.9)} w={90}>
        =
      </Label>
      <Card x={1490} y={405} w={410} h={150} tone="teal" label="2 KB / order" sub="Indexed row size" labelSize={28} at={cue(2, 1.0)} />

      <Link from={[690, 705]} to={[790, 705]} at={cue(3, 0.0)} tone="slate" arrow />
      <Link from={[1200, 705]} to={[1320, 705]} at={cue(3, 1.2)} tone="teal" arrow label="× 365" />
      <Card x={445} y={705} w={470} h={170} variant="outline" tone="cyan" label="100,000 × 2 KB" sub="Daily orders" labelSize={26} at={cue(1, 0.2)} />
      <Card x={995} y={705} w={400} h={170} variant="outline" tone="blue" label="200 MB / day" sub="0.2 GB / day" labelSize={28} at={cue(3, 0.1)} />
      <Card x={1525} y={705} w={400} h={170} tone="teal" label="73 GB / year" sub="Yearly order growth" labelSize={28} at={cue(3, 1.5)} />
    </>
  );
};

// 9. Five years and three copies: 73 GB * 5 = 365 GB * 3 = 1,095 GB (~1.1 TB).
const FiveYearsAndCopies: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[525, 445]} to={[655, 445]} at={cue(0, 0.8)} tone="cyan" arrow label="× 5 yrs" />
      <Link from={[1065, 445]} to={[1215, 445]} at={cue(1, 0.2)} tone="teal" arrow label="× 3 copies" />
      <Card x={335} y={445} w={370} h={170} variant="outline" tone="cyan" label="73 GB / yr" sub="Yearly growth" labelSize={28} at={cue(0, 0.1)} />
      <Card x={860} y={445} w={400} h={170} variant="outline" tone="blue" label="365 GB" sub="5-year data" labelSize={32} at={cue(0, 1.3)} />
      <Card x={1445} y={445} w={440} h={170} tone="teal" label="1,095 GB" sub="With 3 safety copies" labelSize={32} at={cue(1, 1.0)} />
      <Card x={960} y={765} w={740} h={175} tone="green" icon={HardDrive} label="≈ 1.1 TB total" sub="Fits easily on modest SSD drives" labelSize={34} at={cue(2, 0.3)} badge={{ kind: 'check', at: cue(2, 1.6) }} />
    </>
  );
};

// 10. Book cover images: 300 GB belongs in object storage, save only URL in order DB.
const CoverImages: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[605, 370]} to={[735, 370]} at={cue(1, 0.3)} tone="cyan" arrow />
      <Link from={[1115, 370]} to={[1265, 370]} at={cue(2, 0.1)} tone="teal" arrow label="× 3" />
      <Card x={390} y={370} w={420} h={145} variant="outline" tone="cyan" label="500,000 covers" sub="200 KB average" labelSize={25} at={cue(0, 0.2)} />
      <Card x={925} y={370} w={370} h={145} variant="outline" tone="blue" label="100 GB raw" sub="Cover images" labelSize={26} at={cue(1, 0.6)} />
      <Card x={1480} y={370} w={420} h={145} tone="teal" label="300 GB total" sub="With 3 copies" labelSize={26} at={cue(2, 0.5)} />

      <Card x={465} y={715} w={540} h={175} variant="outline" tone="red" icon={TriangleAlert} label="Images in order DB" sub="Bloats backups & slows queries" labelSize={24} at={cue(3, 0.2)} strikeAt={cue(3, 1.5)} />
      <Link from={[1315, 715]} to={[1475, 715]} at={cue(4, 0.7)} tone="green" arrow label="URL only" />
      <Card x={1115} y={715} w={390} h={175} tone="green" icon={Image} label="Object storage" sub="300 GB covers" labelSize={25} at={cue(4, 0.2)} />
      <Card x={1650} y={715} w={340} h={175} variant="outline" tone="blue" icon={Database} label="Order DB" sub="Stores URL string" labelSize={25} at={cue(4, 1.0)} />
    </>
  );
};

// 11. Sizing hot memory: 400 MB hot catalog + 4 GB active carts ≈ 4.4 GB working set.
const SizeHotMemory: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={410} y={480} w={480} h={210} variant="outline" tone="cyan" icon={BookOpen} label="Hot catalog · top 20%" sub="100,000 × 4 KB = 400 MB" labelSize={23} at={cue(1, 0.2)} />
      <Label x={700} y={480} size={62} font="display" weight={800} tone="slate" at={cue(3, 0.1)} w={80}>
        +
      </Label>
      <Card x={990} y={480} w={480} h={210} variant="outline" tone="blue" icon={ShoppingCart} label="Active carts" sub="2,000,000 × 2 KB = 4 GB" labelSize={24} at={cue(3, 0.3)} />
      <Label x={1280} y={480} size={62} font="display" weight={800} tone="slate" at={cue(4, 0.3)} w={80}>
        =
      </Label>
      <Card x={1545} y={480} w={410} h={210} tone="teal" icon={Cpu} label="≈ 4.4 GB" sub="Total hot working set" labelSize={32} at={cue(4, 0.6)} />
      <Chip x={960} y={790} text="Hot working set = catalog + active carts" tone="slate" size={24} at={cue(4, 1.2)} />
    </>
  );
};

// 12. Leave RAM headroom: never zero headroom; leave ≥ 2× headroom -> 16 GB RAM.
const RamHeadroom: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={960} y={355} w={680} h={130} variant="outline" tone="red" icon={TriangleAlert} label="Zero RAM headroom" sub="Overhead, connection buffers & spikes" labelSize={25} at={cue(0, 0.3)} strikeAt={cue(0, 1.6)} />
      <Link from={[685, 675]} to={[945, 675]} at={cue(2, 0.5)} tone="green" arrow label="≥ 2× headroom" />
      <Card x={460} y={675} w={440} h={185} variant="outline" tone="cyan" label="4.4 GB working set" sub="Hot catalog + active carts" labelSize={24} at={cue(2, 0.1)} />
      <Card x={1315} y={675} w={720} h={200} tone="green" icon={Cpu} label="16 GB provisioned RAM" sub="Safe room for overhead & spikes" labelSize={28} at={cue(3, 0.2)} badge={{ kind: 'check', at: cue(3, 1.4) }} />
    </>
  );
};

// 13. Close: Chapter 2 recap + Next 3.1 IP packets, TCP and UDP.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Raw + 20–50% indexes + years + 3× copies',
    'Images in object storage, URL in database',
    'Hot 20% in RAM + ≥ 2× headroom',
    'Hot · warm · cold storage tiering',
  ];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.2 + i * 0.45), 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 380,
              top: 280 + i * 82,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 31,
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
            }}
          >
            <span style={{ width: 46, height: 46, borderRadius: 46, background: theme.tones.green, color: '#04131a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Check size={28} strokeWidth={3.2} />
            </span>
            {r}
          </div>
        );
      })}
      <Card x={960} y={765} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 3.1 IP packets, TCP and UDP" sub="Chapter 3 · Networking and the web" labelSize={26} at={cue(1, 0.2)} />
      <Label x={960} y={920} size={26} font="mono" tone="slate" at={cue(2, 0.2)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: three storage & memory tiers (DB 1.1 TB, Object 300 GB, Hot RAM 16 GB). */
const ThumbArt: FC = () => (
  <>
    <Link from={[1520, 345]} to={[1520, 465]} at={-1} tone="slate" arrow />
    <Link from={[1520, 615]} to={[1520, 735]} at={-1} tone="slate" arrow />
    <Card x={1520} y={270} w={450} h={150} tone="teal" icon={Database} label="Database · 5 yrs" sub="1.1 TB · 3× copies" labelSize={26} at={-1} />
    <Card x={1520} y={540} w={450} h={150} tone="cyan" icon={Image} label="Object storage" sub="300 GB covers" labelSize={26} at={-1} />
    <Card x={1520} y={810} w={450} h={150} tone="green" icon={Cpu} label="Hot RAM · 20%" sub="16 GB tier" labelSize={26} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 2.3', title: 'Storage and ==memory== estimation', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 11.8 },
  { Scene: DiskAndMemory, still: 9.8 },
  { Scene: GrowthAndOverhead, still: 12.0 },
  { Scene: RetentionAndCopies, keep: true, still: 14.5 },
  { Scene: ParetoMemory, still: 11.5 },
  { Scene: OneTbRamMyth, still: 12.2 },
  { Scene: StorageTiering, still: 18.2 },
  { Scene: SizeOrders, still: 14.5 },
  { Scene: FiveYearsAndCopies, still: 12.8 },
  { Scene: CoverImages, still: 15.5 },
  { Scene: SizeHotMemory, still: 15.8 },
  { Scene: RamHeadroom, still: 13.0 },
  { Scene: Close, still: 14.5 },
];
