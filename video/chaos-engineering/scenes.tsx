// Scenes for lesson 15.5, "Chaos engineering and game days". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  Activity,
  ArrowRight,
  Ban,
  Bug,
  Check,
  Clock,
  EyeOff,
  FileCode2,
  Flame,
  FlaskConical,
  Globe,
  Gauge,
  OctagonX,
  Server,
  ShieldAlert,
  ShieldCheck,
  Timer,
  TriangleAlert,
  Users,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: diagrams look bulletproof until 2 a.m. AZ outage exposes hidden failures.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={380}
        y={495}
        w={500}
        h={300}
        variant="outline"
        tone="red"
        icon={Bug}
        label="Timeout Key Typo"
        sub="Circuit breaker fails silently"
        labelSize={22}
        at={cue(2, 0.0)}
        badge={{ kind: 'x', at: cue(2, 0.7) }}
      />
      <Card
        x={960}
        y={495}
        w={500}
        h={300}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="Fallback Crashes"
        sub="Null-pointer exception under load"
        labelSize={22}
        at={cue(2, 1.3)}
        badge={{ kind: 'x', at: cue(2, 2.0) }}
      />
      <Card
        x={1540}
        y={495}
        w={500}
        h={300}
        variant="outline"
        tone="red"
        icon={Globe}
        label="DNS Failover Forgotten"
        sub="2 a.m. AZ outage hits hard"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.8) }}
      />
      <Chip
        x={960}
        y={800}
        icon={TriangleAlert}
        text="Looks bulletproof on paper ≠ proven in production"
        tone="amber"
        at={cue(0, 0.2)}
      />
    </>
  );
};

// 2. Prove resilience experimentally (Netflix Chaos Monkey).
const ProveExperimentally: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={505}
        w={640}
        h={315}
        variant="outline"
        tone="slate"
        icon={TriangleAlert}
        label="Hoping It Works"
        sub="Untested architecture diagrams & assumptions"
        labelSize={23}
        at={cue(3, 0.0)}
        badge={{ kind: 'warn', at: cue(3, 0.7) }}
      />
      <Card
        x={1385}
        y={505}
        w={640}
        h={315}
        variant="outline"
        tone="teal"
        icon={FlaskConical}
        label="Chaos Engineering"
        sub="Controlled experiments · Prove resilience works"
        labelSize={23}
        at={cue(4, 0.1)}
        badge={{ kind: 'check', at: cue(4, 1.2) }}
      />
      <Chip x={960} y={810} icon={Activity} text="Pioneered by Netflix with Chaos Monkey during business hours" tone="blue" at={cue(0, 0.2)} />
    </>
  );
};

// 3. Scientific method steps 1 & 2: steady state & hypothesis.
const MethodSteps12: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[855, 505]} to={[1065, 505]} at={cue(3, 0.0)} tone="teal" arrow packetAt={cue(3, 0.2)} packetDur={14} />

      <Card
        x={530}
        y={505}
        w={650}
        h={320}
        variant="outline"
        tone="blue"
        icon={Gauge}
        label="1. Define Steady State"
        sub="Checkout ≥ 99.9% · p99 < 300 ms (not just CPU)"
        labelSize={23}
        at={cue(1, 0.1)}
      />
      <Card
        x={1390}
        y={505}
        w={650}
        h={320}
        variant="outline"
        tone="teal"
        icon={FlaskConical}
        label="2. Form Hypothesis"
        sub="2s Recs stall → breaker opens in 5s · Checkout holds"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(4, 0.5) }}
      />
      <Chip x={960} y={810} icon={Ban} text="Chaos engineering is NOT randomly unplugging servers" tone="amber" at={cue(0, 0.1)} />
    </>
  );
};

// 4. Scientific method steps 3 & 4: inject small fault & verify/harden.
const MethodSteps34: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[855, 505]} to={[1065, 505]} at={cue(2, 0.0)} tone="green" arrow packetAt={cue(2, 0.2)} packetDur={14} />

      <Card
        x={530}
        y={505}
        w={650}
        h={320}
        variant="outline"
        tone="amber"
        icon={Flame}
        label="3. Inject Small Fault"
        sub="Staging → 1% canary or 1 pod · Working hours"
        labelSize={23}
        at={cue(0, 0.1)}
      />
      <Card
        x={1390}
        y={505}
        w={650}
        h={320}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="4. Verify & Harden"
        sub="Control vs experiment · Tuesday fix beats 3 a.m. outage"
        labelSize={23}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.4) }}
      />
    </>
  );
};

// 5. Myth vs fact: never start blindly in production.
const MythStartInProd: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={355}
        w={1180}
        h={100}
        variant="outline"
        tone="slate"
        label="“You must run chaos experiments in production right away”"
        labelSize={22}
        at={cue(0, 0.2)}
        strikeAt={cue(1, 0.0)}
      />
      <Link from={[860, 640]} to={[1060, 640]} at={cue(3, 0.3)} tone="green" arrow packetAt={cue(3, 0.5)} packetDur={14} />
      <Card
        x={535}
        y={640}
        w={650}
        h={260}
        variant="outline"
        tone="blue"
        icon={ShieldCheck}
        label="1. Guardrails & Staging"
        sub="Metrics · Auto-rollbacks · Kill switches first"
        labelSize={22}
        at={cue(2, 0.0)}
        badge={{ kind: 'check', at: cue(2, 1.4) }}
      />
      <Card
        x={1385}
        y={640}
        w={650}
        h={260}
        variant="outline"
        tone="green"
        icon={FlaskConical}
        label="2. Graduate to Production"
        sub="Small blast radius once truly confident"
        labelSize={22}
        at={cue(3, 0.5)}
        badge={{ kind: 'check', at: cue(3, 1.8) }}
      />
    </>
  );
};

// 6. Declarative Chaos Mesh YAML card.
const ChaosMeshYaml: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const codeO = ease(frame, cue(0, 0.1), 10);
  const hlDelay = frame >= cue(3, 0.0);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 290,
          top: 295,
          width: 1340,
          height: 445,
          borderRadius: 24,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '32px 44px',
          boxSizing: 'border-box',
          fontFamily: FONT.mono,
          fontSize: 27,
          lineHeight: 1.72,
          color: '#e2e8f0',
          opacity: codeO,
          boxShadow: `0 0 28px ${alpha(theme.tones.teal, 18)}`,
        }}
      >
        <div
          style={{
            color: theme.tones.teal,
            fontWeight: 700,
            fontFamily: FONT.sans,
            fontSize: 20,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 14,
          }}
        >
          <FileCode2 size={20} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          chaos/recs-latency.yaml
        </div>
        <div>kind: NetworkChaos</div>
        <div>action: delay</div>
        <div>mode: fixed-percent</div>
        <div style={{ color: theme.tones.blue }}>value: "10"</div>
        <div
          style={{
            background: hlDelay ? alpha(theme.tones.amber, 18) : 'transparent',
            borderRadius: 8,
            padding: '2px 10px',
            margin: '2px -10px',
            color: theme.tones.amber,
          }}
        >
          latency: "2000ms"&nbsp;&nbsp;# jitter: "200ms"
        </div>
        <div style={{ color: theme.tones.green }}>duration: "2m"</div>
      </div>
      <Chip x={960} y={840} icon={Server} text="Chaos Mesh · LitmusChaos · AWS Fault Injection Service" tone="teal" at={cue(0, 0.2)} />
    </>
  );
};

// 7. Built-in guardrails: value "10" & duration "2m".
const SafetyGuardrails: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={510}
        w={650}
        h={320}
        variant="outline"
        tone="teal"
        icon={ShieldCheck}
        label='value: "10"'
        sub="Caps fault to 10% of Recs pods · Small blast radius"
        labelSize={25}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(1, 1.4) }}
      />
      <Card
        x={1385}
        y={510}
        w={650}
        h={320}
        variant="outline"
        tone="green"
        icon={Timer}
        label='duration: "2m"'
        sub="Auto-reverts even if laptop disconnects mid-test"
        labelSize={25}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.3) }}
      />
    </>
  );
};

// 8. Game days: test humans, runbooks, and alert pipelines.
const GameDays: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[545, 515]} to={[735, 515]} at={cue(1, 0.2)} tone="blue" arrow packetAt={cue(2, 0.1)} packetDur={14} />
      <Link from={[1185, 515]} to={[1375, 515]} at={cue(3, 0.0)} tone="green" arrow packetAt={cue(3, 0.1)} packetDur={14} />

      <Card
        x={330}
        y={515}
        w={430}
        h={250}
        variant="outline"
        tone="blue"
        icon={Users}
        label="Quarterly Game Day"
        sub="Dedicated 2-hour session"
        labelSize={21}
        at={cue(1, 0.0)}
      />
      <Card
        x={960}
        y={515}
        w={450}
        h={250}
        variant="outline"
        tone="amber"
        icon={Flame}
        label="Simulate Real Disaster"
        sub="Failover orders-db · Payment black-hole"
        labelSize={20}
        at={cue(2, 0.0)}
      />
      <Card
        x={1590}
        y={515}
        w={430}
        h={250}
        variant="outline"
        tone="green"
        icon={Clock}
        label="Measure vs RTO"
        sub="Actual detection & recovery time"
        labelSize={21}
        at={cue(3, 0.0)}
        badge={{ kind: 'check', at: cue(3, 0.8) }}
      />
      <Chip x={960} y={810} icon={Users} text="Tools test software · Game Days test people, runbooks & alerts" tone="teal" at={cue(0, 0.1)} />
    </>
  );
};

// 9. Comparing three practices: fault injection, Game Days, blameless postmortems.
const ThreePractices: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={380}
        y={520}
        w={500}
        h={320}
        variant="outline"
        tone="blue"
        icon={FlaskConical}
        label="Fault Injection"
        sub="Bad timeouts & fallbacks · Auto-abort trigger"
        labelSize={22}
        at={cue(0, 0.1)}
      />
      <Card
        x={960}
        y={520}
        w={500}
        h={320}
        variant="outline"
        tone="amber"
        icon={Users}
        label="Game Day"
        sub="Stale runbooks & IAM · Support notified · Stop button"
        labelSize={22}
        at={cue(2, 0.1)}
      />
      <Card
        x={1540}
        y={520}
        w={500}
        h={320}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Blameless Postmortem"
        sub="Systemic flaws · Concrete action items"
        labelSize={22}
        at={cue(4, 0.1)}
        badge={{ kind: 'check', at: cue(4, 1.0) }}
      />
    </>
  );
};

// 10. Mistakes 1 & 2: no observability & skipping kill switch.
const MistakesObsAndKill: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={515}
        w={650}
        h={315}
        variant="outline"
        tone="red"
        icon={EyeOff}
        label="No Real-Time Observability"
        sub="Misses hidden customer harm on steady-state SLIs"
        labelSize={22}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.1) }}
      />
      <Card
        x={1385}
        y={515}
        w={650}
        h={315}
        variant="outline"
        tone="red"
        icon={OctagonX}
        label="Skipping the Kill Switch"
        sub="Need one-click & automated abort trigger"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(4, 0.6) }}
      />
    </>
  );
};

// 11. Mistakes 3 & 4: only killing pods & secret surprise attacks.
const MistakesGreyAndSurprise: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={515}
        w={650}
        h={315}
        variant="outline"
        tone="red"
        icon={Activity}
        label="Only Killing Pods"
        sub="Test latency, packet loss, DNS, full disk & TLS expiry"
        labelSize={22}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.3) }}
      />
      <Card
        x={1385}
        y={515}
        w={650}
        h={315}
        variant="outline"
        tone="red"
        icon={Ban}
        label="Secret Surprise Attacks"
        sub="Causes outages & burnout · Announce Game Days"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(4, 0.4) }}
      />
    </>
  );
};

// 12. Close: mirrors lesson closing line -> Next 16.1 Monitoring, observability and the three pillars.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Steady state → hypothesize → inject → verify',
    'Bound blast radius, duration & auto-abort triggers',
    'Test grey failures & run announced Game Days',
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
              left: 255,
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
      <Card x={960} y={785} w={1220} h={140} variant="outline" icon={ArrowRight} label="Next · 16.1 Monitoring, observability and the three pillars" labelSize={24} at={cue(2, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: Inject 2s fault -> Verify steady state holds. */
const ThumbArt: FC = () => {
  return (
    <>
      <Link from={[1415, 385]} to={[1575, 385]} at={-1} tone="amber" arrow />
      <Link from={[1695, 465]} to={[1520, 590]} at={-1} tone="green" arrow />
      <Card x={1295} y={385} w={240} h={155} variant="outline" tone="blue" icon={Gauge} label="Steady State" sub="p99 < 300 ms" labelSize={19} at={-1} />
      <Card x={1695} y={385} w={245} h={155} tone="amber" icon={FlaskConical} label="Inject Fault" sub="+2s · 10% pods" labelSize={19} at={-1} badge={{ kind: 'warn', at: -1 }} />
      <Card x={1500} y={665} w={330} h={155} variant="outline" tone="green" icon={ShieldCheck} label="Holds & Hardens" sub="Proven resilience" labelSize={19} at={-1} badge={{ kind: 'check', at: -1 }} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 15.5', title: '==Chaos== engineering', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 15.7 },
  { Scene: ProveExperimentally, still: 16.3 },
  { Scene: MethodSteps12, still: 20.3 },
  { Scene: MethodSteps34, still: 16.0 },
  { Scene: MythStartInProd, still: 16.7 },
  { Scene: ChaosMeshYaml, still: 18.0 },
  { Scene: SafetyGuardrails, still: 16.5 },
  { Scene: GameDays, still: 15.6 },
  { Scene: ThreePractices, still: 17.9 },
  { Scene: MistakesObsAndKill, still: 15.2 },
  { Scene: MistakesGreyAndSurprise, still: 17.2 },
  { Scene: Close, still: 13.8 },
];
