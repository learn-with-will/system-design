// Scenes for lesson 4.2, "Pagination and versioning". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  Clock,
  Database,
  FileJson,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  ListFilter,
  Lock,
  RefreshCw,
  Server,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  TriangleAlert,
  User,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import {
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

/* --------------------------------------------------------------- scenes */

// 1. Hook: 500,000 books all at once crashes servers/apps; old mobile apps break on field changes.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link
        from={[560, 435]}
        to={[1210, 435]}
        at={cue(1, 0.1)}
        tone="red"
        arrow
        label="All rows at once"
        labelSide="above"
        packetEvery={24}
        packetDur={18}
      />
      <Card x={340} y={435} w={430} h={210} tone="blue" icon={BookOpen} label="BookShelf catalog" sub="500,000 books" labelSize={26} at={cue(0, 0.1)} />
      <Card
        x={1480}
        y={435}
        w={530}
        h={210}
        variant="outline"
        tone="red"
        icon={Server}
        label="Servers & mobile apps"
        sub="Crash under huge responses"
        labelSize={25}
        at={cue(1, 0.6)}
        alertAt={cue(1, 1.8)}
        badge={{ kind: 'x', at: cue(1, 2.2) }}
      />
      <Card
        x={960}
        y={715}
        w={720}
        h={165}
        variant="outline"
        tone="amber"
        icon={Smartphone}
        label="Old mobile apps"
        sub="Stay on phones for months · break on field changes"
        labelSize={25}
        at={cue(2, 0.2)}
        warnAt={cue(3, 0.4)}
        badge={{ kind: 'warn', at: cue(3, 0.8) }}
      />
      <Chip x={960} y={885} text="Paginate lists · Version changes" tone="teal" size={23} at={cue(3, 1.4)} />
    </>
  );
};

// 2. Offset pagination & deep pages: OFFSET 500000 scans and discards 500,000 rows to return 20.
const OffsetDeepPages: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[535, 510]} to={[715, 510]} at={cue(1, 0.2)} tone="amber" arrow packetEvery={24} packetDur={18} />
      <Link from={[1145, 510]} to={[1280, 510]} at={cue(2, 0.2)} tone="amber" arrow />
      <Card x={325} y={510} w={410} h={215} variant="outline" tone="blue" icon={Globe} label="Request" sub="?limit=20&offset=500000" labelSize={26} at={cue(0, 0.2)} />
      <Card x={930} y={510} w={420} h={215} variant="outline" tone="amber" icon={Database} label="Database" sub="LIMIT 20 OFFSET 500000" labelSize={26} at={cue(1, 0.4)} />
      <Counter
        x={1575}
        y={510}
        from={0}
        to={500000}
        at={cue(2, 0.4)}
        dur={55}
        appearAt={cue(2, 0.1)}
        label="Rows scanned & discarded"
        tone="amber"
        w={580}
        size={96}
      />
      <Chip x={960} y={850} text="Returns only 20 rows" tone="slate" size={23} at={cue(2, 2.5)} />
    </>
  );
};

// 3. Data drift under concurrent inserts: new review at top shifts rows down, page 2 repeats Review C.
const DataDrift: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[625, 550]} to={[1295, 550]} at={cue(2, 0.1)} tone="red" dashed arrow label="Shifts rows down" labelSide="above" />
      <Card x={380} y={550} w={480} h={245} variant="outline" tone="blue" icon={Layers} label="Page 1" sub="Review A · Review B · Review C" labelSize={26} at={cue(1, 0.1)} />
      <Card x={960} y={335} w={470} h={155} tone="green" icon={Bookmark} label="New review at top" sub="Inserted mid-scroll" labelSize={24} at={cue(1, 1.4)} />
      <Chip x={960} y={670} text="Every row shifts down by 1" tone="amber" size={21} at={cue(2, 0.3)} />
      <Card
        x={1540}
        y={550}
        w={480}
        h={245}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="Page 2"
        sub="Review C repeated · D · E"
        labelSize={26}
        at={cue(2, 0.8)}
        alertAt={cue(2, 1.5)}
        badge={{ kind: 'warn', at: cue(2, 1.8) }}
      />
      <Chip x={960} y={860} text="Data drift duplicates or skips items" tone="red" size={23} at={cue(2, 2.3)} />
    </>
  );
};

// 4. Cursor pagination: client sends opaque bookmark -> direct index seek -> stable next 20 items.
const CursorPagination: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link
        from={[405, 520]}
        to={[785, 520]}
        at={cue(1, 0.2)}
        tone="teal"
        arrow
        label="?limit=20&cursor=eyJ0..."
        labelSide="above"
        packetEvery={24}
        packetDur={18}
      />
      <Link from={[1205, 520]} to={[1465, 520]} at={cue(3, 0.2)} tone="green" arrow packetAt={cue(3, 0.6)} />
      <Card x={250} y={520} w={300} h={205} variant="outline" tone="slate" icon={User} label="Client" sub="Sends last cursor" labelSize={25} at={cue(0, 0.2)} />
      <Card
        x={995}
        y={520}
        w={410}
        h={220}
        tone="teal"
        icon={Database}
        label="BookShelf DB"
        sub="Direct index seek · no discard"
        labelSize={25}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.5) }}
      />
      <Card x={1650} y={520} w={360} h={205} variant="outline" tone="green" icon={ListFilter} label="Next 20 items" sub="Stable · no duplicates or skips" labelSize={24} at={cue(3, 0.4)} />
      <Chip x={960} y={850} text="Opaque bookmark token to indexed position" tone="teal" size={23} at={cue(2, 0.5)} />
    </>
  );
};

// 5. Offset vs cursor trade-off: page jumps vs fast, stable next/previous navigation.
const OffsetVsCursor: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={520}
        y={475}
        w={700}
        h={265}
        variant="outline"
        tone="amber"
        icon={Clock}
        label="Offset pagination"
        sub="/books?limit=20&offset=500000"
        labelSize={27}
        at={cue(1, 0.1)}
      />
      <Chip x={520} y={685} text="Jump to page 42 · Supported" tone="blue" size={21} at={cue(1, 0.9)} />
      <Chip x={520} y={775} text="Slow deep pages · Data drift" tone="amber" size={21} at={cue(1, 1.8)} />

      <Card
        x={1400}
        y={475}
        w={700}
        h={265}
        tone="teal"
        icon={Zap}
        label="Cursor (keyset)"
        sub="/books?limit=20&cursor=eyJ0..."
        labelSize={27}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.8) }}
      />
      <Chip x={1400} y={685} text="Next / Previous only · Fast seek" tone="green" size={21} at={cue(2, 1.0)} />
      <Chip x={1400} y={775} text="Stable · no duplicates or skips" tone="teal" size={21} at={cue(3, 0.4)} />
    </>
  );
};

// 6. Myth: sorting by created_at alone vs (created_at, id) tie-breaker.
const TieBreakerMyth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={245} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={340}
        w={1020}
        h={120}
        variant="outline"
        tone="slate"
        label="Sorting by created_at alone is enough"
        sub="Actually: two reviews can share the exact same timestamp"
        labelSize={25}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.1)}
      />
      <Link from={[725, 585]} to={[1075, 665]} at={cue(2, 0.2)} tone="green" arrow />
      <Link from={[725, 765]} to={[1075, 685]} at={cue(2, 0.4)} tone="green" arrow />
      <Card x={450} y={585} w={540} h={135} variant="outline" tone="amber" icon={Clock} label="Review rev_8818" sub="2026-11-10 14:22:00Z" labelSize={22} at={cue(1, 0.5)} />
      <Card x={450} y={765} w={540} h={135} variant="outline" tone="amber" icon={Clock} label="Review rev_8819" sub="2026-11-10 14:22:00Z" labelSize={22} at={cue(1, 1.1)} />
      <Card
        x={1405}
        y={675}
        w={650}
        h={220}
        tone="green"
        icon={KeyRound}
        label="(created_at, id)"
        sub="Unique tie-breaker · no rows skipped"
        labelSize={28}
        at={cue(2, 0.3)}
        badge={{ kind: 'check', at: cue(2, 1.8) }}
      />
    </>
  );
};

// 7. Try it: OFFSET 500000 -> (created_at, id) < cursor -> next_cursor (Base64).
const TryItKeyset: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[540, 530]} to={[710, 530]} at={cue(1, 0.5)} tone="teal" arrow />
      <Link from={[1208, 530]} to={[1375, 530]} at={cue(2, 0.1)} tone="green" arrow packetAt={cue(2, 0.6)} />
      <Card
        x={325}
        y={530}
        w={420}
        h={235}
        variant="outline"
        tone="red"
        icon={Clock}
        label="OFFSET 500000"
        sub="book_id = 42 · scans 500,000 rows"
        labelSize={24}
        at={cue(0, 0.1)}
        strikeAt={cue(1, 0.2)}
      />
      <Card
        x={960}
        y={530}
        w={485}
        h={235}
        variant="outline"
        tone="teal"
        icon={Database}
        label="(created_at, id) < cursor"
        sub="LIMIT 20 · direct index seek"
        labelSize={22}
        at={cue(1, 0.6)}
      />
      <Card
        x={1600}
        y={530}
        w={440}
        h={235}
        tone="green"
        icon={FileJson}
        label="next_cursor (Base64)"
        sub="has_more: true · hides DB columns"
        labelSize={23}
        at={cue(2, 0.3)}
        badge={{ kind: 'check', at: cue(2, 1.4) }}
      />
      <Chip x={960} y={850} text="Page 1 = Page 25,000 · same millisecond index lookup" tone="teal" size={23} at={cue(3, 0.3)} />
    </>
  );
};

// 8. Safe vs breaking API changes: optional field safe; remove/rename/type-change breaks apps.
const SafeVsBreaking: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={500}
        y={530}
        w={680}
        h={280}
        tone="green"
        icon={ShieldCheck}
        label="Safe change"
        sub="Add a new optional JSON field"
        labelSize={29}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(1, 1.5) }}
      />
      <Card
        x={1395}
        y={530}
        w={780}
        h={280}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="Breaking changes"
        sub="Remove · price_cents → amount_cents · Number → string"
        labelSize={27}
        at={cue(2, 0.1)}
        alertAt={cue(3, 0.4)}
        badge={{ kind: 'x', at: cue(3, 0.9) }}
      />
      <Chip x={960} y={855} text="Never make a breaking change in place" tone="red" size={22} at={cue(3, 1.2)} />
    </>
  );
};

// 9. Explicit URI versioning: /api/v1/books and /api/v2/books + route, log, cache, deprecate.
const UriVersioning: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[595, 455]} to={[1035, 385]} at={cue(1, 0.1)} tone="blue" arrow packetEvery={26} packetDur={18} />
      <Link from={[595, 555]} to={[1035, 625]} at={cue(1, 0.7)} tone="teal" arrow packetEvery={26} packetDur={18} />
      <Card x={380} y={505} w={420} h={220} variant="outline" tone="slate" icon={GitBranch} label="API router" sub="Major redesign" labelSize={26} at={cue(0, 0.2)} />
      <Card x={1380} y={385} w={680} h={180} variant="outline" tone="blue" icon={Server} label="/api/v1/books" sub="Existing mobile clients keep working" labelSize={28} at={cue(1, 0.2)} />
      <Card
        x={1380}
        y={625}
        w={680}
        h={180}
        tone="teal"
        icon={Server}
        label="/api/v2/books"
        sub="Explicit major redesign"
        labelSize={28}
        at={cue(1, 0.8)}
        badge={{ kind: 'check', at: cue(1, 1.6) }}
      />
      <Chip x={420} y={855} text="Route" tone="blue" size={22} at={cue(2, 0.2)} />
      <Chip x={780} y={855} text="Log" tone="cyan" size={22} at={cue(2, 0.6)} />
      <Chip x={1140} y={855} text="Cache" tone="teal" size={22} at={cue(2, 1.0)} />
      <Chip x={1500} y={855} text="Deprecate" tone="green" size={22} at={cue(2, 1.4)} />
    </>
  );
};

// 10. Expand and contract: 1. Expand -> 2. Migrate -> 3. Contract.
const ExpandAndContract: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[555, 530]} to={[735, 530]} at={cue(2, 0.0)} tone="teal" arrow packetAt={cue(2, 0.4)} />
      <Link from={[1185, 530]} to={[1365, 530]} at={cue(3, 0.0)} tone="green" arrow packetAt={cue(3, 0.4)} />
      <Card x={330} y={530} w={440} h={245} variant="outline" tone="blue" icon={Layers} label="1. Expand" sub="Serve price_cents + amount_cents" labelSize={26} at={cue(1, 0.1)} />
      <Card x={960} y={530} w={440} h={245} variant="outline" tone="teal" icon={RefreshCw} label="2. Migrate" sub="Web & mobile read amount_cents" labelSize={26} at={cue(2, 0.2)} />
      <Card
        x={1590}
        y={530}
        w={440}
        h={245}
        tone="green"
        icon={Check}
        label="3. Contract"
        sub="Remove price_cents · 0 clients reading"
        labelSize={26}
        at={cue(3, 0.2)}
        badge={{ kind: 'check', at: cue(3, 1.4) }}
      />
      <Chip x={960} y={850} text="Avoids unnecessary version bumps" tone="teal" size={23} at={cue(0, 1.2)} />
    </>
  );
};

// 11. Common mistakes: raw SQL columns in cursor & unbounded ?limit=1000000.
const PaginationMistakes: FC = () => {
  const { cue } = useScene();
  const rows = [
    {
      y: 420,
      bad: 'Raw SQL columns in cursor',
      badSub: 'Clients craft cursors · breaks on rename',
      badIcon: TriangleAlert,
      good: 'Opaque Base64 cursor',
      goodSub: 'Internal sorting stays hidden',
      goodIcon: Lock,
      badAt: cue(1, 0.1),
      strikeAt: cue(2, 0.2),
      goodAt: cue(2, 0.6),
    },
    {
      y: 710,
      bad: 'Unbounded ?limit=1000000',
      badSub: 'Can knock over your server',
      badIcon: TriangleAlert,
      good: 'Server-side max (100)',
      goodSub: 'Safe, bounded page size',
      goodIcon: SlidersHorizontal,
      badAt: cue(3, 0.1),
      strikeAt: cue(3, 1.5),
      goodAt: cue(4, 0.2),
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
          icon={r.badIcon}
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
          icon={r.goodIcon}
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

// 12. Mistake: breaking /api/v1 in place -> expand & contract or release /api/v2.
const BreakingV1Mistake: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[775, 480]} to={[1075, 405]} at={cue(2, 0.1)} tone="green" arrow />
      <Link from={[775, 600]} to={[1075, 675]} at={cue(2, 0.7)} tone="teal" arrow />
      <Card
        x={460}
        y={540}
        w={620}
        h={245}
        variant="outline"
        tone="red"
        icon={Smartphone}
        label="Breaking /api/v1 in place"
        sub="Old mobile builds active for months"
        labelSize={25}
        at={cue(0, 0.2)}
        alertAt={cue(1, 0.2)}
        strikeAt={cue(1, 1.2)}
        badge={{ kind: 'x', at: cue(1, 1.5) }}
      />
      <Card
        x={1410}
        y={405}
        w={660}
        h={195}
        variant="outline"
        tone="green"
        icon={RefreshCw}
        label="Expand and contract"
        sub="Safe in-version field evolution"
        labelSize={25}
        at={cue(2, 0.3)}
        badge={{ kind: 'check', at: cue(2, 1.2) }}
      />
      <Card
        x={1410}
        y={675}
        w={660}
        h={195}
        tone="teal"
        icon={GitBranch}
        label="Release /api/v2"
        sub="Clean break for major redesigns"
        labelSize={25}
        at={cue(2, 0.9)}
        badge={{ kind: 'check', at: cue(2, 1.8) }}
      />
    </>
  );
};

// 13. Close: recap checklist + Next lesson 4.3 RPC and gRPC.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Cursor pagination · composite (created_at, id) index',
    'Opaque Base64 cursors · server-side limit cap (100)',
    'Explicit /api/v1/ URI versioning',
    'Expand · migrate · contract for safe field changes',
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
              left: 280,
              top: 265 + i * 84,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 29,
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
      <Card x={960} y={775} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 4.3 RPC and gRPC" labelSize={26} at={cue(1, 0.2)} />
      <Label x={960} y={925} size={26} font="mono" tone="slate" at={cue(2, 0.2)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: Cursor pagination -> URI versioning -> Expand & contract. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1500, 335]} to={[1500, 470]} at={-1} tone="slate" arrow />
    <Link from={[1500, 610]} to={[1500, 745]} at={-1} tone="slate" arrow />
    <Card x={1500} y={265} w={470} h={140} tone="blue" icon={ListFilter} label="Cursor pagination" sub="(created_at, id) · keyset seek" labelSize={24} at={-1} />
    <Card x={1500} y={540} w={470} h={140} tone="teal" icon={GitBranch} label="URI versioning" sub="/api/v1/ → /api/v2/" labelSize={24} at={-1} />
    <Card x={1500} y={815} w={470} h={140} tone="green" icon={RefreshCw} label="Expand & contract" sub="Zero breaking changes" labelSize={24} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 4.2', title: '==Pagination== and versioning', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 14.0 },
  { Scene: OffsetDeepPages, still: 14.8 },
  { Scene: DataDrift, still: 11.8 },
  { Scene: CursorPagination, still: 12.5 },
  { Scene: OffsetVsCursor, still: 14.0 },
  { Scene: TieBreakerMyth, still: 13.0 },
  { Scene: TryItKeyset, still: 13.6 },
  { Scene: SafeVsBreaking, still: 14.8 },
  { Scene: UriVersioning, still: 11.8 },
  { Scene: ExpandAndContract, still: 14.8 },
  { Scene: PaginationMistakes, still: 16.2 },
  { Scene: BreakingV1Mistake, still: 11.2 },
  { Scene: Close, still: 14.0 },
];
