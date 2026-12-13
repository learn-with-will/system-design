// Scenes for lesson 1.4, "Availability, SLIs and SLOs". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  ArrowRight,
  Ban,
  Bell,
  BookOpen,
  Calculator,
  Check,
  CircleCheck,
  CirclePause,
  Clock,
  Coins,
  CreditCard,
  Database,
  Eye,
  FileCheck,
  Gauge,
  GitBranch,
  Layers,
  Lock,
  MessageSquare,
  Package,
  Rocket,
  Server,
  ShieldCheck,
  Target,
  TriangleAlert,
  Users,
  WifiOff,
  ZapOff,
} from 'lucide-react';
import type { FC } from 'react';
import { Bar, Card, Chip, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: 100% uptime is the wrong target.
const Hook: FC = () => {
  const { cue } = useScene();
  const faults = [
    { x: 420, label: 'Dropped packets', sub: 'Networks', icon: WifiOff, at: cue(2, 0.2) },
    { x: 960, label: 'Power loss', sub: 'Data centers', icon: ZapOff, at: cue(2, 1.7) },
    { x: 1500, label: 'Bad updates', sub: 'Deploys go wrong', icon: TriangleAlert, at: cue(2, 3.3) },
  ];
  return (
    <>
      {faults.map((f) => (
        <Link key={f.label} from={[960, 555]} to={[f.x, 690]} at={f.at - 4} dashed tone="slate" width={3} />
      ))}
      <Card x={960} y={330} w={360} h={130} tone="violet" icon={Users} label="Executives" at={cue(0, 0)} />
      <Card
        x={960}
        y={500}
        w={680}
        h={110}
        variant="outline"
        tone="slate"
        icon={MessageSquare}
        label="“100% checkout uptime?”"
        labelSize={26}
        at={cue(0, 1.0)}
        strikeAt={cue(1, 0.5)}
      />
      {faults.map((f) => (
        <Card key={f.label} x={f.x} y={770} w={400} h={160} tone="red" icon={f.icon} label={f.label} sub={f.sub} at={f.at} />
      ))}
    </>
  );
};

// 2. Budget for failure: realistic target vs 100% target.
const BudgetForFailure: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={480}
        y={450}
        w={440}
        h={160}
        variant="outline"
        tone="slate"
        icon={Target}
        label="100% target"
        labelSize={28}
        at={cue(0, 0.1)}
        strikeAt={cue(0, 1.2)}
      />
      <Chip x={480} y={640} text="Costs a fortune" tone="red" icon={Coins} size={24} at={cue(0, 1.7)} />
      <Chip x={480} y={740} text="Freezes features" tone="red" icon={Lock} size={24} at={cue(0, 3.0)} />

      <Link from={[1220, 530]} to={[1110, 685]} at={cue(2, 0.5)} tone="teal" arrow />
      <Link from={[1460, 530]} to={[1570, 685]} at={cue(2, 2.0)} tone="teal" arrow />
      <Card
        x={1340}
        y={450}
        w={560}
        h={160}
        tone="teal"
        icon={ShieldCheck}
        label="Realistic target"
        sub="Manage a budget for failure"
        labelSize={26}
        at={cue(1, 0.6)}
      />
      <Card
        x={1110}
        y={760}
        w={380}
        h={150}
        variant="outline"
        tone="teal"
        icon={Gauge}
        label="Availability nines"
        labelSize={22}
        at={cue(2, 0.7)}
      />
      <Card
        x={1570}
        y={760}
        w={380}
        h={150}
        variant="outline"
        tone="blue"
        icon={BookOpen}
        label="Google SRE"
        sub="Framework"
        labelSize={22}
        at={cue(2, 2.2)}
      />
    </>
  );
};

// 3. Measuring availability: request-based vs time-based and ping checks.
const MeasuringAvailability: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={285} text="Share of time or valid requests that succeed" tone="slate" size={22} at={cue(0, 0.2)} />
      <Card
        x={530}
        y={520}
        w={700}
        h={220}
        variant="outline"
        tone="slate"
        icon={Clock}
        label="Time-based"
        sub="Uptime ÷ (Uptime + Downtime)"
        labelSize={28}
        at={cue(1, 0.2)}
      />
      <Card
        x={1390}
        y={520}
        w={700}
        h={220}
        tone="green"
        icon={CircleCheck}
        label="Request-based"
        sub="Successful ÷ Total valid requests"
        labelSize={28}
        at={cue(2, 0.4)}
        badge={{ kind: 'check', at: cue(3, 0.6) }}
      />
      <Card
        x={530}
        y={770}
        w={440}
        h={110}
        variant="outline"
        tone="slate"
        icon={Activity}
        label="Server ping check"
        labelSize={22}
        at={cue(3, 1.4)}
        strikeAt={cue(3, 2.2)}
      />
      <Chip x={1390} y={770} text="Reflects real user experience" tone="green" size={24} at={cue(3, 0.4)} />
    </>
  );
};

// 4. The nines ladder: every extra nine cuts downtime 10x.
const NinesLadder: FC = () => {
  const { cue } = useScene();
  const rows = [
    {
      y: 340,
      pct: '99%',
      sub: 'Two nines',
      time: '3.65 days / yr',
      barW: 440,
      arch: 'Single server · manual restarts',
      tone: 'amber' as const,
      at: cue(1, 0.1),
    },
    {
      y: 505,
      pct: '99.9%',
      sub: 'Three nines',
      time: '8.77 hours / yr',
      barW: 240,
      arch: 'Multiple servers · auto health checks',
      tone: 'teal' as const,
      at: cue(2, 0.1),
    },
    {
      y: 670,
      pct: '99.99%',
      sub: 'Four nines',
      time: '52.6 min / yr',
      barW: 110,
      arch: 'Multi-zone · zero-downtime deploys',
      tone: 'blue' as const,
      at: cue(3, 0.1),
    },
    {
      y: 835,
      pct: '99.999%',
      sub: 'Five nines',
      time: '5.26 min / yr',
      barW: 44,
      arch: 'Multi-region failover · full automation',
      tone: 'violet' as const,
      at: cue(3, 2.2),
    },
  ];
  return (
    <>
      <Label x={320} y={240} caps size={18} tone="slate" w={300} at={cue(0, 0.2)}>
        Level
      </Label>
      <Label x={730} y={240} caps size={18} tone="teal" w={520} at={cue(0, 0.2)}>
        Allowed downtime / yr (÷10 each)
      </Label>
      <Label x={1390} y={240} caps size={18} tone="slate" w={600} at={cue(0, 0.2)}>
        Typical architecture
      </Label>
      {rows.map((r) => (
        <div key={r.pct}>
          <Card x={320} y={r.y} w={300} h={124} tone={r.tone} label={r.pct} sub={r.sub} labelSize={30} at={r.at} />
          <Label x={730} y={r.y - 18} size={30} font="mono" tone={r.tone} w={440} at={r.at}>
            {r.time}
          </Label>
          <Bar x={510} y={r.y + 24} w={r.barW} h={22} tone={r.tone} at={r.at} dur={20} />
          <Card
            x={1390}
            y={r.y}
            w={700}
            h={108}
            variant="outline"
            tone="slate"
            label={r.arch}
            labelSize={21}
            at={r.at}
          />
        </div>
      ))}
    </>
  );
};

// 5. The 0.09% myth: 99.9% -> 99.99% cuts downtime 10x.
const MythNine: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const barVis = ease(frame, cue(3, 0.1), 10);
  const deployFill = ease(frame, cue(3, 0.4), 20);
  return (
    <>
      <Label x={960} y={255} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={345}
        w={880}
        h={106}
        variant="outline"
        tone="slate"
        label="“99.9% → 99.99% is a tiny +0.09% gain”"
        labelSize={24}
        at={cue(0, 0.1)}
        strikeAt={cue(2, 0.1)}
      />
      <Link from={[760, 555]} to={[1160, 555]} at={cue(2, 1.0)} tone="red" arrow label="10× smaller" />
      <Card
        x={540}
        y={555}
        w={440}
        h={148}
        variant="outline"
        tone="amber"
        label="8.77 hours / yr"
        sub="99.9% (Three nines)"
        labelSize={28}
        at={cue(2, 0.5)}
      />
      <Card
        x={1380}
        y={555}
        w={440}
        h={148}
        tone="blue"
        label="52.6 min / yr"
        sub="99.99% (Four nines)"
        labelSize={28}
        at={cue(2, 1.8)}
      />
      <div
        style={{
          position: 'absolute',
          left: 460,
          top: 745,
          width: 1000,
          height: 74,
          borderRadius: 16,
          border: `2.5px solid ${theme.tones.blue}`,
          background: alpha(theme.tones.blue, 8),
          overflow: 'hidden',
          opacity: barVis,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            height: '100%',
            width: 190 * deployFill,
            background: theme.tones.red,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#04131a',
            fontWeight: 800,
            fontSize: 22,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
          }}
        >
          {deployFill > 0.4 ? '10 min' : ''}
        </div>
        <div
          style={{
            marginLeft: 'auto',
            paddingRight: 28,
            color: theme.tones.blue,
            fontWeight: 700,
            fontSize: 24,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          52.6 min yearly budget
        </div>
      </div>
      <Chip x={960} y={905} text="10 min bad deploy ≈ 1/5 of the year" tone="red" size={24} at={cue(3, 1.2)} />
    </>
  );
};

// 6. SLI, SLO, and SLA.
const SliSloSla: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[620, 485]} to={[740, 485]} at={cue(2, 0.0)} tone="slate" arrow />
      <Link from={[1180, 485]} to={[1300, 485]} at={cue(4, 0.0)} tone="slate" arrow />
      <Card x={400} y={485} w={440} h={220} tone="cyan" icon={Activity} label="SLI" sub="Measures reality" labelSize={36} at={cue(0, 0.1)} />
      <Card x={960} y={485} w={440} h={220} tone="teal" icon={Target} label="SLO" sub="Internal target" labelSize={36} at={cue(2, 0.1)} />
      <Card
        x={1520}
        y={485}
        w={440}
        h={220}
        tone="amber"
        icon={FileCheck}
        label="SLA"
        sub="Legal customer promise"
        labelSize={36}
        at={cue(4, 0.1)}
      />
      <Card
        x={400}
        y={765}
        w={440}
        h={140}
        variant="outline"
        tone="cyan"
        label="< 300 ms · no 5xx"
        sub="Checkout requests"
        labelSize={22}
        at={cue(1, 0.4)}
      />
      <Card
        x={960}
        y={765}
        w={440}
        h={140}
        variant="outline"
        tone="teal"
        label="99.9% / 30 days"
        sub="Rolling window"
        labelSize={22}
        at={cue(3, 0.3)}
      />
      <Card
        x={1520}
        y={765}
        w={440}
        h={140}
        variant="outline"
        tone="amber"
        label="Penalties or credits"
        sub="If floor is breached"
        labelSize={22}
        at={cue(4, 1.5)}
      />
    </>
  );
};

// 7. Keep a buffer: set your SLA looser than your SLO.
const KeepBuffer: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const scaleO = ease(frame, cue(0, 0.3), 12);
  const bufferO = ease(frame, cue(2, 0.1), 12);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 623,
          top: 290,
          width: 34,
          height: 580,
          borderRadius: 17,
          overflow: 'hidden',
          border: `2px solid ${alpha(theme.tones.slate, 45)}`,
          opacity: scaleO,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{ height: 140, background: alpha(theme.tones.teal, 85) }} />
        <div
          style={{
            height: 220,
            background: `linear-gradient(180deg, ${alpha(theme.tones.green, 70)}, ${alpha(theme.tones.amber, 70)})`,
            opacity: 0.45 + 0.55 * bufferO,
          }}
        />
        <div style={{ flex: 1, background: alpha(theme.tones.red, 80) }} />
      </div>

      <Link from={[530, 430]} to={[623, 430]} at={cue(0, 0.8)} tone="teal" width={4} />
      <Card
        x={340}
        y={430}
        w={380}
        h={115}
        tone="teal"
        icon={Target}
        label="Internal SLO"
        sub="99.9%"
        labelSize={25}
        at={cue(0, 0.8)}
      />

      <Link from={[530, 650]} to={[623, 650]} at={cue(1, 0.2)} tone="amber" width={4} />
      <Card
        x={340}
        y={650}
        w={380}
        h={115}
        tone="amber"
        icon={FileCheck}
        label="External SLA"
        sub="99.5%"
        labelSize={25}
        at={cue(1, 0.2)}
      />

      <Link from={[665, 540]} to={[940, 540]} at={cue(2, 0.1)} tone="green" dashed arrow />
      <Card
        x={1280}
        y={540}
        w={680}
        h={170}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Safety buffer"
        sub="Spot trouble and fix it early"
        labelSize={26}
        at={cue(2, 0.1)}
      />

      <Link from={[665, 780]} to={[940, 780]} at={cue(2, 2.2)} tone="red" dashed arrow />
      <Card
        x={1280}
        y={780}
        w={680}
        h={130}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="Below 99.5% → Contract breach"
        sub="Refunds and SLA penalties"
        labelSize={22}
        at={cue(2, 2.2)}
      />
    </>
  );
};

// 8. The error budget: 100% - SLO.
const ErrorBudget: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[960, 550]} to={[540, 670]} at={cue(3, 0.3)} tone="slate" arrow />
      <Link from={[960, 550]} to={[1380, 670]} at={cue(4, 0.0)} tone="slate" arrow />
      <Card
        x={960}
        y={345}
        w={1020}
        h={140}
        tone="teal"
        icon={Calculator}
        label="Error budget = 100% − SLO"
        sub="Allowed failure over a rolling window"
        labelSize={30}
        at={cue(0, 0.2)}
      />
      <Chip x={960} y={510} text="99.9% SLO  →  0.1% budget (30 days)" tone="amber" size={24} at={cue(2, 0.2)} />
      <Card
        x={540}
        y={775}
        w={560}
        h={200}
        variant="outline"
        tone="amber"
        icon={Clock}
        label="43.2 minutes"
        sub="Allowed downtime / 30 days"
        labelSize={34}
        at={cue(3, 0.5)}
      />
      <Card
        x={1380}
        y={775}
        w={560}
        h={200}
        variant="outline"
        tone="amber"
        icon={TriangleAlert}
        label="1,000 bad requests"
        sub="Per 1,000,000 valid requests"
        labelSize={30}
        at={cue(4, 0.2)}
      />
    </>
  );
};

// 9. Error budgets govern release pace.
const BudgetGovernsReleases: FC = () => {
  const { cue } = useScene();
  const branches = [
    { x: 380, label: 'Healthy (> 50% left)', sub: 'Ship features normally', tone: 'green' as const, icon: Rocket, at: cue(1, 0.2) },
    { x: 960, label: 'Running low (< 20%)', sub: 'Extra review on risky changes', tone: 'amber' as const, icon: Eye, at: cue(2, 0.2) },
    {
      x: 1540,
      label: 'Exhausted (0% left)',
      sub: 'Pause launches · fix reliability',
      tone: 'red' as const,
      icon: CirclePause,
      at: cue(3, 0.2),
    },
  ];
  return (
    <>
      {branches.map((b) => (
        <Link key={b.label} from={[960, 410]} to={[b.x, 600]} at={b.at - 6} tone={b.tone} arrow />
      ))}
      <Card
        x={960}
        y={340}
        w={580}
        h={140}
        tone="teal"
        icon={Gauge}
        label="30-day error budget"
        sub="100% − SLO · clear release rule"
        labelSize={26}
        at={cue(0, 0.2)}
      />
      {branches.map((b) => (
        <Card key={b.label} x={b.x} y={710} w={480} h={210} tone={b.tone} icon={b.icon} label={b.label} sub={b.sub} labelSize={24} at={b.at} />
      ))}
    </>
  );
};

// 10. Serial dependencies multiply downward.
const SerialDependencies: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[600, 410]} to={[780, 410]} at={cue(0, 1.5)} tone="slate" arrow />
      <Link from={[1140, 410]} to={[1320, 410]} at={cue(1, 0.1)} tone="slate" arrow />
      <Card x={420} y={410} w={360} h={155} tone="teal" icon={Package} label="Inventory" sub="99.9%" labelSize={26} at={cue(0, 0.8)} />
      <Card x={960} y={410} w={360} h={155} tone="teal" icon={CreditCard} label="Payment" sub="99.9%" labelSize={26} at={cue(0, 1.6)} />
      <Card
        x={1500}
        y={410}
        w={360}
        h={155}
        tone="teal"
        icon={Database}
        label="Order storage"
        sub="99.9%"
        labelSize={26}
        at={cue(1, 0.2)}
      />
      <Card
        x={960}
        y={665}
        w={960}
        h={150}
        variant="outline"
        tone="red"
        label="0.999 × 0.999 × 0.999 = 99.7%"
        sub="Composite availability (below 99.9% SLO)"
        labelSize={32}
        at={cue(2, 0.2)}
      />
      <Chip x={960} y={865} text="26.27 hours / yr · 3× more downtime" tone="red" icon={TriangleAlert} size={26} at={cue(4, 0.1)} />
    </>
  );
};

// 11. Protect critical paths and avoid a 100% SLO.
const ProtectCriticalPaths: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[660, 390]} to={[1000, 325]} at={cue(1, 0.4)} tone="green" arrow />
      <Link from={[660, 390]} to={[1000, 460]} at={cue(1, 1.8)} tone="green" arrow />
      <Card
        x={440}
        y={390}
        w={440}
        h={150}
        tone="teal"
        icon={Layers}
        label="Critical dependency"
        sub="To hit 99.9% overall"
        labelSize={23}
        at={cue(0, 0.2)}
      />
      <Card
        x={1280}
        y={325}
        w={560}
        h={105}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Higher availability"
        labelSize={23}
        at={cue(1, 0.6)}
      />
      <Card
        x={1280}
        y={460}
        w={560}
        h={105}
        variant="outline"
        tone="green"
        icon={GitBranch}
        label="Fallback path"
        labelSize={23}
        at={cue(1, 2.0)}
      />

      <Link from={[660, 755]} to={[1000, 755]} at={cue(3, 0.1)} tone="red" arrow />
      <Card
        x={440}
        y={755}
        w={440}
        h={150}
        variant="outline"
        tone="red"
        icon={Ban}
        label="100% SLO"
        sub="Zero error budget"
        labelSize={28}
        at={cue(2, 0.2)}
        strikeAt={cue(2, 1.2)}
      />
      <Card
        x={1280}
        y={755}
        w={560}
        h={150}
        tone="red"
        icon={Lock}
        label="Every release blocked"
        sub="Even one dropped packet breaks the goal"
        labelSize={23}
        at={cue(3, 0.8)}
      />
    </>
  );
};

// 12. Alert on error-budget burn rate, not raw CPU.
const AlertOnBurnRate: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={540}
        y={490}
        w={620}
        h={235}
        tone="green"
        icon={Server}
        label="90% CPU · Fast 200 OK"
        sub="Users get fast, valid responses"
        labelSize={26}
        at={cue(1, 0.2)}
        badge={{ kind: 'check', at: cue(1, 3.6) }}
      />
      <Card
        x={1380}
        y={490}
        w={620}
        h={235}
        tone="red"
        icon={Server}
        label="5% CPU · 500 Errors"
        sub="Users see broken checkout"
        labelSize={26}
        at={cue(2, 0.2)}
        alertAt={cue(2, 2.2)}
        badge={{ kind: 'x', at: cue(2, 2.5) }}
      />
      <Chip x={540} y={685} text="Not an outage" tone="green" size={24} at={cue(1, 3.6)} />
      <Chip x={1380} y={685} text="Real outage" tone="red" size={24} at={cue(2, 2.5)} />
      <Chip x={960} y={870} text="Page on fast error-budget burn" tone="teal" icon={Bell} size={26} at={cue(0, 0.4)} />
    </>
  );
};

// 13. Close: Chapter 1 recap, then Chapter 2 lesson 2.1.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Each nine cuts downtime 10×',
    'SLI, SLO, SLA & error budget',
    'Serial dependencies multiply down',
    'Page on user-facing burn rate',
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
              left: 430,
              top: 275 + i * 86,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 32,
              letterSpacing: '0.06em',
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
              }}
            >
              <Check size={30} strokeWidth={3.2} />
            </span>
            {r}
          </div>
        );
      })}
      <Card
        x={960}
        y={765}
        w={1180}
        h={145}
        variant="outline"
        icon={ArrowRight}
        label="Next · 2.1 Data units and latency numbers"
        sub="Chapter 2: Back-of-the-envelope capacity estimation"
        labelSize={26}
        at={cue(1, 0.3)}
      />
      <Label x={960} y={925} size={26} font="mono" tone="slate" at={cue(1, 1.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: SLI, SLO, and SLA stacked on the right. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1510, 338]} to={[1510, 457]} at={-1} tone="slate" arrow />
    <Link from={[1510, 613]} to={[1510, 732]} at={-1} tone="slate" arrow />
    <Card x={1510} y={260} w={460} h={155} tone="cyan" icon={Activity} label="SLI" sub="Measures reality" labelSize={32} at={-1} />
    <Card x={1510} y={535} w={460} h={155} tone="teal" icon={Target} label="SLO · 99.9%" sub="8.77 h / yr budget" labelSize={30} at={-1} />
    <Card x={1510} y={810} w={460} h={155} tone="amber" icon={FileCheck} label="SLA · 99.5%" sub="Customer promise" labelSize={30} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 1.4', title: 'Availability, ==SLIs and SLOs==', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 14.2 },
  { Scene: BudgetForFailure, still: 12.8 },
  { Scene: MeasuringAvailability, still: 15.8 },
  { Scene: NinesLadder, still: 16.5 },
  { Scene: MythNine, still: 14.3 },
  { Scene: SliSloSla, still: 16.8 },
  { Scene: KeepBuffer, still: 12.2 },
  { Scene: ErrorBudget, still: 14.0 },
  { Scene: BudgetGovernsReleases, still: 12.8 },
  { Scene: SerialDependencies, still: 14.8 },
  { Scene: ProtectCriticalPaths, still: 13.0 },
  { Scene: AlertOnBurnRate, still: 14.3 },
  { Scene: Close },
];
