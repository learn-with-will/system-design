// Scenes for lesson 17.1, "Defense in depth". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Bug,
  Check,
  Code2,
  Database,
  EyeOff,
  FileCode2,
  Fingerprint,
  Globe,
  KeyRound,
  Layers,
  Lock,
  Network,
  PackageCheck,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  ShieldOff,
  TriangleAlert,
  UserCheck,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type Colour, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: castle-and-moat breaks when one outdated library lets an attacker reach Orders DB.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[535, 515]} to={[745, 515]} at={cue(0, 0.5)} tone="blue" arrow label="Trusted LAN" labelSide="above" packetAt={cue(0, 0.8)} packetDur={16} />
      <Link from={[1175, 515]} to={[1385, 515]} at={cue(1, 0.3)} tone="red" arrow label="Pivot" labelSide="above" packetAt={cue(1, 0.7)} packetDur={16} />

      <Card
        x={325}
        y={515}
        w={420}
        h={250}
        variant="outline"
        tone="blue"
        icon={Shield}
        label="Edge Firewall"
        sub="Castle-and-moat"
        labelSize={22}
        at={cue(0, 0.1)}
      />
      <Card
        x={960}
        y={515}
        w={430}
        h={250}
        variant="outline"
        tone="amber"
        icon={Bug}
        label="Reviews Pod"
        sub="Outdated image library"
        labelSize={22}
        at={cue(1, 0.0)}
        alertAt={cue(1, 0.8)}
        badge={{ kind: 'warn', at: cue(1, 0.6) }}
      />
      <Card
        x={1595}
        y={515}
        w={420}
        h={250}
        variant="outline"
        tone="red"
        icon={Database}
        label="Orders DB"
        sub="Customer emails exposed"
        labelSize={22}
        at={cue(1, 1.4)}
        badge={{ kind: 'x', at: cue(1, 2.2) }}
      />
      <Chip x={960} y={810} icon={Layers} text="Defense in depth stacks independent controls at every hop" tone="teal" at={cue(2, 0.2)} />
    </>
  );
};

// 2. Concentric layers: 5 stacked horizontal tier bars from Edge to Data.
const ConcentricLayers: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const layers: { title: string; detail: string; tone: Colour; icon: typeof Shield; at: number }[] = [
    { title: 'Edge Layer', detail: 'CDN · DDoS mitigation · WAF', tone: 'blue', icon: Globe, at: cue(1, 0.0) },
    { title: 'API Gateway', detail: 'TLS 1.3 · Rate limits · JWT validation', tone: 'teal', icon: Shield, at: cue(2, 0.0) },
    { title: 'Cluster Network', detail: 'mTLS · Kubernetes NetworkPolicy', tone: 'green', icon: Network, at: cue(3, 0.0) },
    { title: 'Application Code', detail: 'AuthZ · Tenant scoping · Input validation', tone: 'amber', icon: Code2, at: cue(4, 0.0) },
    { title: 'Data Layer', detail: 'Least-privilege DB roles · Encryption at rest', tone: 'red', icon: Database, at: cue(4, 1.3) },
  ];
  return (
    <>
      {layers.map((layer, i) => {
        const y = 305 + i * 112;
        const w = 1500 - i * 130;
        const left = 960 - w / 2;
        const o = ease(frame, layer.at, 10);
        const c = theme.tones[layer.tone as keyof typeof theme.tones] ?? theme.accent;
        const Icon = layer.icon;
        return (
          <div
            key={layer.title}
            style={{
              position: 'absolute',
              left,
              top: y - 42,
              width: w,
              height: 84,
              borderRadius: 18,
              border: `2.5px solid ${c}`,
              background: `color-mix(in srgb, ${c} 10%, #050708)`,
              boxShadow: `0 0 20px ${alpha(c, 22)}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 36px',
              boxSizing: 'border-box',
              opacity: o,
              transform: `translateY(${(1 - o) * 18}px)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 18, color: c, fontWeight: 700, fontSize: 23, letterSpacing: '0.07em', textTransform: 'uppercase' }}>
              <Icon size={28} strokeWidth={2.2} />
              {layer.title}
            </div>
            <div style={{ fontFamily: FONT.mono, fontSize: 20, fontWeight: 600, color: '#e2e8f0' }}>{layer.detail}</div>
          </div>
        );
      })}
      <Chip x={960} y={880} icon={ShieldCheck} text="One bypassed layer never exposes the whole platform" tone="teal" at={cue(4, 2.5)} />
    </>
  );
};

// 3. Zero Trust: never trust, always verify inside your private VPC.
const ZeroTrust: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const boxO = ease(frame, cue(0, 0.1), 12);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 250,
          top: 295,
          width: 1420,
          height: 430,
          borderRadius: 28,
          border: `2.5px dashed ${alpha(theme.tones.slate, 65)}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 3%, #050708)`,
          opacity: boxO,
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 34,
            top: 22,
            fontFamily: FONT.mono,
            fontSize: 20,
            fontWeight: 700,
            color: theme.tones.slate,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
          }}
        >
          Private VPC · Zero implicit trust
        </div>
      </div>

      <Link
        from={[745, 525]}
        to={[1175, 525]}
        at={cue(1, 0.2)}
        tone="teal"
        arrow
        label="AuthN + AuthZ + Encrypted"
        labelSide="above"
        packetEvery={54}
        packetDur={20}
      />

      <Card
        x={520}
        y={525}
        w={450}
        h={245}
        variant="outline"
        tone="blue"
        icon={Server}
        label="Service A"
        sub="Internal caller"
        labelSize={23}
        at={cue(0, 0.2)}
      />
      <Card
        x={1400}
        y={525}
        w={450}
        h={245}
        variant="outline"
        tone="green"
        icon={Lock}
        label="Service B"
        sub="Verifies every call"
        labelSize={23}
        at={cue(0, 0.5)}
        badge={{ kind: 'check', at: cue(2, 0.5) }}
      />
      <Chip x={960} y={825} icon={ShieldCheck} text="Never trust, always verify — internal or external" tone="teal" at={cue(1, 1.0)} />
    </>
  );
};

// 4. Least privilege and minimize attack surface.
const LeastPrivilegeAndSurface: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={535}
        w={690}
        h={370}
        variant="outline"
        tone="green"
        icon={UserCheck}
        label="Least Privilege"
        sub="Catalog: SELECT on books · Never DELETE on orders or SUPERUSER"
        labelSize={24}
        at={cue(0, 0.1)}
        badge={{ kind: 'check', at: cue(1, 0.6) }}
      />
      <Card
        x={1385}
        y={535}
        w={690}
        h={370}
        variant="outline"
        tone="blue"
        icon={PackageCheck}
        label="Minimize Attack Surface"
        sub="Distroless images (no shell) · Close unused ports · Private IPs only"
        labelSize={24}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(4, 0.8) }}
      />
      <Chip x={960} y={830} icon={Database} text="Never expose Postgres, Redis, or Kafka on public IPs" tone="amber" at={cue(4, 0.2)} />
    </>
  );
};

// 5. Cluster isolation with Kubernetes NetworkPolicy.
const K8sIsolation: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[715, 420]} to={[1135, 515]} at={cue(3, 0.0)} tone="red" dashed arrow label="Blocked" labelSide="above" />
      <Link from={[715, 675]} to={[1135, 580]} at={cue(2, 0.1)} tone="green" arrow label="TCP 5432 allowed" labelSide="below" packetAt={cue(2, 0.5)} packetDur={16} />

      <Card
        x={495}
        y={420}
        w={440}
        h={195}
        variant="outline"
        tone="red"
        icon={ShieldOff}
        label="Reviews Pod"
        sub="Compromised dependency"
        labelSize={21}
        at={cue(0, 0.2)}
        badge={{ kind: 'x', at: cue(3, 0.4) }}
      />
      <Card
        x={495}
        y={675}
        w={440}
        h={195}
        variant="outline"
        tone="green"
        icon={Server}
        label="Checkout API"
        sub="app: checkout-api"
        labelSize={21}
        at={cue(2, 0.0)}
        badge={{ kind: 'check', at: cue(2, 1.0) }}
      />
      <Card
        x={1380}
        y={545}
        w={490}
        h={280}
        variant="outline"
        tone="teal"
        icon={Database}
        label="Orders DB"
        sub="NetworkPolicy · Ingress :5432"
        labelSize={23}
        at={cue(1, 0.1)}
      />
      <Chip x={960} y={845} icon={Network} text="Default Kubernetes allows all pods to talk — lock it down" tone="amber" at={cue(0, 0.1)} />
    </>
  );
};

// 6. NetworkPolicy YAML card.
const NetworkPolicyYaml: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const codeO = ease(frame, cue(0, 0.0), 10);
  const hlAllow = frame >= cue(2, 0.1);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 330,
          top: 315,
          width: 1260,
          height: 410,
          borderRadius: 24,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '28px 46px',
          boxSizing: 'border-box',
          fontFamily: FONT.mono,
          fontSize: 23,
          lineHeight: 1.56,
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
            fontSize: 19,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 14,
          }}
        >
          <FileCode2 size={19} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          k8s/orders-db-netpol.yaml
        </div>
        <div style={{ color: '#94a3b8' }}>kind: NetworkPolicy</div>
        <div>metadata: &#123; name: orders-db-ingress, namespace: bookshelf-prod &#125;</div>
        <div>spec:</div>
        <div style={{ color: theme.tones.blue }}>&nbsp;&nbsp;podSelector: &#123; matchLabels: &#123; app: orders-db &#125; &#125;</div>
        <div>&nbsp;&nbsp;policyTypes: [Ingress]</div>
        <div
          style={{
            background: hlAllow ? alpha(theme.tones.green, 16) : 'transparent',
            borderRadius: 8,
            padding: '2px 10px',
            margin: '4px -10px',
            color: theme.tones.green,
          }}
        >
          &nbsp;&nbsp;ingress:
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;- from: [podSelector: &#123; app: checkout-api &#125;]
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;ports: [&#123; protocol: TCP, port: 5432 &#125;]
        </div>
      </div>
      <Chip x={960} y={845} icon={ShieldCheck} text="Every other caller in the cluster is denied on port 5432" tone="green" at={cue(3, 0.1)} />
    </>
  );
};

// 7. IDOR / BOLA: changing 8842 to 8843 exposes another shopper's order.
const IdorAttack: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[765, 510]} to={[1155, 510]} at={cue(0, 0.6)} tone="red" arrow label="GET /api/v1/orders/8843" labelSide="above" packetAt={cue(0, 1.2)} packetDur={18} />

      <Card
        x={505}
        y={510}
        w={520}
        h={270}
        variant="outline"
        tone="amber"
        icon={Globe}
        label="Logged-in Shopper"
        sub="Edits URL: 8842 → 8843"
        labelSize={22}
        at={cue(0, 0.1)}
      />
      <Card
        x={1415}
        y={510}
        w={520}
        h={270}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="Orders API"
        sub="No owner check · Leaks address"
        labelSize={22}
        at={cue(1, 0.1)}
        alertAt={cue(1, 0.7)}
        badge={{ kind: 'x', at: cue(1, 1.2) }}
      />
      <Chip x={960} y={815} icon={TriangleAlert} text="BOLA / IDOR · #1 on OWASP API Security Top 10" tone="red" at={cue(2, 0.2)} />
    </>
  );
};

// 8. Ownership-scoped SQL card.
const OwnershipSql: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const codeO = ease(frame, cue(0, 0.0), 10);
  const hlScope = frame >= cue(0, 0.8);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 280,
          top: 325,
          width: 1360,
          height: 360,
          borderRadius: 24,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '34px 48px',
          boxSizing: 'border-box',
          fontFamily: FONT.mono,
          fontSize: 27,
          lineHeight: 1.68,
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
            fontSize: 19,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 14,
          }}
        >
          <FileCode2 size={19} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          get-order-safe.sql
        </div>
        <div style={{ color: '#94a3b8' }}>-- $1 = order_id, $2 = verified JWT user_id</div>
        <div>SELECT id, status, total_cents, created_at</div>
        <div>FROM orders</div>
        <div>WHERE id = $1</div>
        <div
          style={{
            background: hlScope ? alpha(theme.tones.green, 18) : 'transparent',
            borderRadius: 8,
            padding: '2px 12px',
            margin: '4px -12px',
            color: theme.tones.green,
            fontWeight: 700,
          }}
        >
          &nbsp;&nbsp;AND customer_id = $2;
        </div>
      </div>
      <Chip x={960} y={815} icon={KeyRound} text="$2 from verified JWT · Parameterized against SQL injection" tone="green" at={cue(2, 0.2)} />
    </>
  );
};

// 9. Myth vs fact: UUIDs alone do not fix IDOR.
const MythUuids: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={245} caps size={19} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={335}
        w={1080}
        h={94}
        variant="outline"
        tone="slate"
        label="“Random UUIDs instead of 8842 / 8843 fix IDOR”"
        labelSize={21}
        at={cue(0, 0.2)}
        strikeAt={cue(1, 0.0)}
      />
      <Card
        x={535}
        y={650}
        w={650}
        h={280}
        variant="outline"
        tone="red"
        icon={Fingerprint}
        label="UUID Alone"
        sub="Obscurity only · Leaks in URL, ticket, log"
        labelSize={23}
        at={cue(1, 0.2)}
        badge={{ kind: 'x', at: cue(2, 0.8) }}
      />
      <Card
        x={1385}
        y={650}
        w={650}
        h={280}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="Server Owner Check"
        sub="WHERE id = $1 AND customer_id = $2"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 1.3) }}
      />
    </>
  );
};

// 10. Mistakes 1 & 2: implicit internal trust & shared admin DB user.
const MistakesInternalAndAdmin: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={525}
        w={650}
        h={335}
        variant="outline"
        tone="red"
        icon={Network}
        label="Implicit Internal Trust"
        sub="SSRF runs inside cluster · Pair NetworkPolicy + mTLS"
        labelSize={22}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(1, 0.5) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={335}
        variant="outline"
        tone="red"
        icon={Database}
        label="One Shared Admin DB User"
        sub="SQLi in Reviews dumps or drops Payments"
        labelSize={22}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.5) }}
      />
    </>
  );
};

// 11. Mistakes 3 & 4: UI-only hiding & unpatched dependencies.
const MistakesUiAndPatches: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={525}
        w={650}
        h={335}
        variant="outline"
        tone="red"
        icon={EyeOff}
        label="UI-Only Button Hiding"
        sub="curl still hits POST /api/v1/refunds"
        labelSize={22}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(1, 0.6) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={335}
        variant="outline"
        tone="red"
        icon={Bug}
        label="Unpatched Libraries"
        sub="Log4Shell & OpenSSL CVEs · Automate SBOM in CI"
        labelSize={22}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.6) }}
      />
    </>
  );
};

// 12. Close: recap checklist + next lesson 17.2.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Stack edge, gateway, cluster, app & data controls',
    'Zero Trust: least privilege, NetworkPolicy & mTLS',
    'Enforce ownership checks server-side to stop IDOR',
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
              left: 245,
              top: 325 + i * 92,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 27,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            <span style={{ width: 50, height: 50, borderRadius: 50, background: theme.tones.green, color: '#04131a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Check size={32} strokeWidth={3.2} />
            </span>
            {r}
          </div>
        );
      })}
      <Card x={960} y={785} w={1220} h={140} variant="outline" icon={ArrowRight} label="Next · 17.2 Auth, authorization & OAuth 2.0" labelSize={23} at={cue(2, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: stacked concentric security shields in the right zone. */
const ThumbArt: FC = () => {
  const layers: { label: string; w: number; tone: Colour; y: number }[] = [
    { label: 'Edge · WAF', w: 510, tone: 'blue', y: 365 },
    { label: 'Gateway · TLS 1.3', w: 450, tone: 'teal', y: 445 },
    { label: 'Cluster · mTLS', w: 390, tone: 'green', y: 525 },
    { label: 'App · AuthZ', w: 330, tone: 'amber', y: 605 },
    { label: 'Data · Roles', w: 270, tone: 'red', y: 685 },
  ];
  return (
    <>
      <Card x={1520} y={535} w={600} h={470} variant="outline" tone="teal" label="" at={-1} />
      {layers.map((l) => (
        <Card key={l.label} x={1520} y={l.y} w={l.w} h={62} variant="outline" tone={l.tone} label={l.label} labelSize={19} at={-1} />
      ))}
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 17.1', title: '==Defense== in depth', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 13.8 },
  { Scene: ConcentricLayers, still: 22.3 },
  { Scene: ZeroTrust, still: 14.2 },
  { Scene: LeastPrivilegeAndSurface, still: 17.7 },
  { Scene: K8sIsolation, still: 16.0 },
  { Scene: NetworkPolicyYaml, still: 15.2 },
  { Scene: IdorAttack, still: 19.0 },
  { Scene: OwnershipSql, still: 17.1 },
  { Scene: MythUuids, still: 14.9 },
  { Scene: MistakesInternalAndAdmin, still: 15.2 },
  { Scene: MistakesUiAndPatches, still: 15.0 },
  { Scene: Close, still: 15.6 },
];
