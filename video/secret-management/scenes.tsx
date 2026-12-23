// Scenes for lesson 17.4, "Secret management and key rotation". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Bot,
  Check,
  Clock,
  Container,
  Database,
  FileCode2,
  GitBranch,
  KeyRound,
  Lock,
  RefreshCw,
  ScanSearch,
  Server,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  TriangleAlert,
  Vault,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type Colour, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: .env committed to GitHub -> force-push fails -> bots keep copies.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[490, 515]} to={[770, 515]} at={cue(2, 0.0)} tone="amber" arrow label="2 min later" labelSide="above" packetAt={cue(2, 0.4)} packetDur={14} />
      <Link from={[1150, 515]} to={[1430, 515]} at={cue(2, 1.0)} tone="red" arrow label="Scraped" labelSide="above" packetAt={cue(2, 1.4)} packetDur={14} />

      <Card x={300} y={515} w={380} h={255} variant="outline" tone="amber" icon={FileCode2} label=".env Committed" sub="Stripe key & DB password" labelSize={21} at={cue(0, 0.1)} />
      <Card x={960} y={515} w={380} h={255} variant="outline" tone="slate" icon={GitBranch} label="Force-Push" sub="Deleted from Git HEAD" labelSize={21} at={cue(2, 0.1)} badge={{ kind: 'warn', at: cue(2, 0.9) }} />
      <Card x={1620} y={515} w={380} h={255} variant="outline" tone="red" icon={Bot} label="Bots & Laptops" sub="Already copied secret" labelSize={21} at={cue(3, 0.0)} badge={{ kind: 'x', at: cue(3, 0.8) }} />
      <Chip x={960} y={810} icon={Vault} text="Replace static creds with Vault, dynamic leases & OIDC" tone="teal" at={cue(4, 0.2)} />
    </>
  );
};

// 2. Centralized vaults and workload identity.
const CentralizedVaults: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[745, 520]} to={[1175, 520]} at={cue(2, 0.2)} tone="teal" arrow label="Prove identity" labelSide="above" packetEvery={54} packetDur={20} />

      <Card x={505} y={520} w={480} h={285} variant="outline" tone="blue" icon={Server} label="Workload" sub="K8s ServiceAccount JWT · Cloud IAM role" labelSize={22} at={cue(1, 0.0)} />
      <Card x={1415} y={520} w={480} h={285} variant="outline" tone="amber" icon={Vault} label="Secret Manager" sub="Vault · AWS / GCP Secrets Manager" labelSize={22} at={cue(3, 0.0)} badge={{ kind: 'check', at: cue(4, 0.8) }} />
      <Chip x={960} y={815} icon={Lock} text="No static DB passwords baked into manifests or images" tone="green" at={cue(0, 0.2)} />
    </>
  );
};

// 3. Dynamic credentials part 1: workload login with ServiceAccount JWT.
const VaultLogin: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[705, 485]} to={[1145, 485]} at={cue(0, 0.4)} tone="blue" arrow label="K8s ServiceAccount JWT" labelSide="above" packetAt={cue(0, 0.8)} packetDur={16} />
      <Link from={[1145, 575]} to={[705, 575]} at={cue(2, 0.2)} tone="green" arrow label="Short-lived Vault token" labelSide="below" packetAt={cue(2, 0.6)} packetDur={16} />

      <Card x={485} y={530} w={440} h={275} variant="outline" tone="blue" icon={Server} label="Checkout Pod" sub="Zero hardcoded passwords" labelSize={22} at={cue(0, 0.1)} />
      <Card x={1395} y={530} w={500} h={275} variant="outline" tone="amber" icon={Vault} label="HashiCorp Vault" sub="Verifies JWT · Scoped to checkout-role" labelSize={22} at={cue(1, 0.2)} badge={{ kind: 'check', at: cue(3, 0.6) }} />
      <Chip x={960} y={815} icon={ShieldCheck} text="Cryptographic workload identity replaces static secrets" tone="teal" at={cue(1, 0.6)} />
    </>
  );
};

// 4. Dynamic credentials part 2: 1-hour ephemeral Postgres lease.
const DynamicPostgresLease: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[490, 520]} to={[770, 520]} at={cue(0, 0.3)} tone="blue" arrow label="GET creds" labelSide="above" packetAt={cue(0, 0.7)} packetDur={14} />
      <Link from={[1150, 520]} to={[1430, 520]} at={cue(1, 0.2)} tone="green" arrow label="CREATE ROLE" labelSide="above" packetAt={cue(1, 0.6)} packetDur={14} />

      <Card x={300} y={520} w={380} h={265} variant="outline" tone="blue" icon={Server} label="Checkout Pod" sub="Connects as ephemeral user" labelSize={21} at={cue(0, 0.1)} />
      <Card x={960} y={520} w={380} h={265} variant="outline" tone="amber" icon={Vault} label="HashiCorp Vault" sub="/database/creds/checkout-rw" labelSize={21} at={cue(0, 0.6)} />
      <Card x={1620} y={520} w={380} h={265} variant="outline" tone="green" icon={Database} label="Orders Postgres" sub="v_checkout_9a1f · TTL 1h" labelSize={21} at={cue(1, 0.3)} badge={{ kind: 'check', at: cue(2, 0.5) }} />
      <Chip x={960} y={815} icon={Clock} text="Lease expires after 1h · Vault revokes role · Blast radius = 1 pod" tone="amber" at={cue(2, 0.1)} />
    </>
  );
};

// 5. Zero-downtime dual-key rotation (4 steps).
const DualKeyRotation: FC = () => {
  const { cue } = useScene();
  const steps: { x: number; tone: Colour; label: string; sub: string; at: number; check?: boolean }[] = [
    { x: 280, tone: 'blue', label: '1. Create v2', sub: 'Alongside active v1', at: cue(1, 0.4) },
    { x: 735, tone: 'teal', label: '2. Verify Both', sub: 'Accept v1 + v2 (kid)', at: cue(2, 0.0) },
    { x: 1190, tone: 'amber', label: '3. Sign w/ v2', sub: 'Flip all issuers', at: cue(3, 0.0) },
    { x: 1645, tone: 'green', label: '4. Revoke v1', sub: 'After grace period', at: cue(3, 1.3), check: true },
  ];
  return (
    <>
      <Link from={[465, 515]} to={[550, 515]} at={cue(1, 1.0)} tone="slate" arrow />
      <Link from={[920, 515]} to={[1005, 515]} at={cue(2, 1.0)} tone="slate" arrow />
      <Link from={[1375, 515]} to={[1460, 515]} at={cue(3, 0.6)} tone="slate" arrow />

      {steps.map((s) => (
        <Card
          key={s.label}
          x={s.x}
          y={515}
          w={370}
          h={250}
          variant="outline"
          tone={s.tone}
          icon={RefreshCw}
          label={s.label}
          sub={s.sub}
          labelSize={21}
          at={s.at}
          badge={s.check ? { kind: 'check', at: cue(3, 2.0) } : undefined}
        />
      ))}
      <Chip x={960} y={805} icon={ShieldCheck} text="Verify zero v1 traffic in metrics before revoking v1" tone="green" at={cue(3, 1.0)} />
    </>
  );
};

// 6. Myth vs fact: Kubernetes Base64 Secrets in Git.
const MythBase64: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={245} caps size={19} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={335}
        w={1120}
        h={94}
        variant="outline"
        tone="slate"
        label="“Base64 Kubernetes Secret manifests in Git are safe”"
        labelSize={21}
        at={cue(0, 0.2)}
        strikeAt={cue(2, 0.0)}
      />
      <Card
        x={535}
        y={650}
        w={650}
        h={280}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="Base64 Encoding"
        sub="echo <val> | base64 -d · 1 ms plaintext"
        labelSize={22}
        at={cue(2, 0.2)}
        badge={{ kind: 'x', at: cue(2, 1.4) }}
      />
      <Card
        x={1385}
        y={650}
        w={650}
        h={280}
        variant="outline"
        tone="green"
        icon={ShieldCheck}
        label="External Secrets / SOPS"
        sub="Synced at runtime · Encrypted via KMS"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(4, 0.8) }}
      />
    </>
  );
};

// 7. Try it Step 1: Vault dynamic role CLI card.
const VaultCliCard: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const codeO = ease(frame, cue(0, 0.0), 10);
  const hlTtl = frame >= cue(3, 0.0);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 240,
          top: 300,
          width: 1440,
          height: 400,
          borderRadius: 24,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '30px 46px',
          boxSizing: 'border-box',
          fontFamily: FONT.mono,
          fontSize: 23,
          lineHeight: 1.62,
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
          <Terminal size={19} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          Vault Dynamic Postgres Role
        </div>
        <div style={{ color: '#94a3b8' }}>vault secrets enable database</div>
        <div style={{ color: theme.tones.blue }}>vault write database/roles/checkout-rw db_name=bookshelf-orders \</div>
        <div>&nbsp;&nbsp;GRANT SELECT, INSERT, UPDATE ON TABLE public.orders \</div>
        <div
          style={{
            background: hlTtl ? alpha(theme.tones.green, 18) : 'transparent',
            borderRadius: 8,
            padding: '2px 10px',
            margin: '4px -10px',
            color: theme.tones.green,
            fontWeight: 700,
          }}
        >
          &nbsp;&nbsp;default_ttl=&quot;1h&quot; max_ttl=&quot;24h&quot;
        </div>
        <div style={{ color: theme.tones.amber }}>vault read database/creds/checkout-rw</div>
      </div>
      <Chip x={960} y={810} icon={Database} text="Fresh unique username & password minted on every call" tone="green" at={cue(4, 0.1)} />
    </>
  );
};

// 8. Try it Step 2: Keyless GitHub Actions OIDC YAML card.
const GithubOidcCard: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const codeO = ease(frame, cue(0, 0.0), 10);
  const hlPerm = frame >= cue(1, 0.1);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 260,
          top: 300,
          width: 1400,
          height: 395,
          borderRadius: 24,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '30px 46px',
          boxSizing: 'border-box',
          fontFamily: FONT.mono,
          fontSize: 23,
          lineHeight: 1.62,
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
          .github/workflows/deploy.yaml
        </div>
        <div
          style={{
            background: hlPerm ? alpha(theme.tones.green, 18) : 'transparent',
            borderRadius: 8,
            padding: '2px 10px',
            margin: '2px -10px',
            color: theme.tones.green,
            fontWeight: 700,
          }}
        >
          permissions: &#123; id-token: write, contents: read &#125;
        </div>
        <div style={{ color: '#94a3b8' }}>steps:</div>
        <div>&nbsp;&nbsp;- uses: aws-actions/configure-aws-credentials@v4</div>
        <div style={{ color: theme.tones.blue }}>&nbsp;&nbsp;&nbsp;&nbsp;with: role-to-assume: arn:aws:iam::...:bookshelf-gh-deploy</div>
        <div style={{ color: theme.tones.amber }}>&nbsp;&nbsp;- run: ./scripts/deploy-checkout.sh</div>
      </div>
      <Chip x={960} y={810} icon={KeyRound} text="Exchanged with AWS STS for 15-minute temporary credentials" tone="green" at={cue(3, 0.1)} />
    </>
  );
};

// 9. Guardrails and result.
const GuardrailsResult: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={390} y={525} w={470} h={310} variant="outline" tone="green" icon={Database} label="Zero Static DB Creds" sub="1h ephemeral Vault leases" labelSize={22} at={cue(0, 0.1)} badge={{ kind: 'check', at: cue(0, 1.0) }} />
      <Card x={960} y={525} w={470} h={310} variant="outline" tone="green" icon={KeyRound} label="Zero Static AWS Keys" sub="15m GitHub OIDC tokens" labelSize={22} at={cue(1, 0.1)} badge={{ kind: 'check', at: cue(1, 1.0) }} />
      <Card x={1530} y={525} w={470} h={310} variant="outline" tone="teal" icon={ScanSearch} label="Pre-Commit Scanners" sub="gitleaks · trufflehog" labelSize={22} at={cue(2, 0.1)} badge={{ kind: 'check', at: cue(3, 0.6) }} />
      <Chip x={960} y={815} icon={ShieldCheck} text="Accidental leaks blocked before leaving a developer's laptop" tone="teal" at={cue(3, 0.2)} />
    </>
  );
};

// 10. Mistakes 1 & 2: Docker ENV/ARG secrets & skipping secret scanning.
const MistakesDockerAndScanning: FC = () => {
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
        icon={Container}
        label="Secrets in Docker ENV / ARG"
        sub="Visible in docker history · Inject via tmpfs"
        labelSize={22}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(1, 0.8) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={335}
        variant="outline"
        tone="red"
        icon={ScanSearch}
        label="Skipping Secret Scanning"
        sub="Enable gitleaks & GitHub push protection"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(4, 0.6) }}
      />
    </>
  );
};

// 11. Mistakes 3 & 4: emergency-only rotation & rebasing instead of revoking.
const MistakesRotationAndRebase: FC = () => {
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
        icon={Clock}
        label="Emergency-Only Rotation"
        sub="3 a.m. outages · Automate 30–90 days or 1h"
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
        icon={ShieldAlert}
        label="Rebasing Instead of Revoking"
        sub="Bots already scraped it · Rotate immediately"
        labelSize={22}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.8) }}
      />
    </>
  );
};

// 12. Close: recap + Chapter 18 closing line + next lesson 18.1.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Centralized Vault · Dynamic short-lived DB leases',
    'Zero-downtime dual-key rotation (v1 + v2 overlap)',
    'Keyless GitHub Actions OIDC · No Base64 secrets in Git',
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
              left: 225,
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
      <Card x={960} y={785} w={1220} h={140} variant="outline" icon={ArrowRight} label="Next · 18.1 Monoliths and microservices" labelSize={24} at={cue(2, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: Vault dynamic leases + dual-key rotation + keyless OIDC. */
const ThumbArt: FC = () => {
  return (
    <>
      <Card x={1520} y={535} w={600} h={460} variant="outline" tone="teal" label="" at={-1} />
      <Card x={1380} y={440} w={250} h={150} variant="outline" tone="amber" icon={Vault} label="Vault" sub="1h DB Lease" labelSize={20} at={-1} />
      <Card x={1660} y={440} w={250} h={150} variant="outline" tone="green" icon={RefreshCw} label="Dual-Key" sub="v1 + v2" labelSize={20} at={-1} />
      <Card x={1520} y={645} w={530} h={135} variant="outline" tone="blue" icon={KeyRound} label="Keyless OIDC CI/CD" sub="15-min AWS STS temp creds" labelSize={20} at={-1} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 17.4', title: '==Secret== management & rotation', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 19.6 },
  { Scene: CentralizedVaults, still: 20.8 },
  { Scene: VaultLogin, still: 15.6 },
  { Scene: DynamicPostgresLease, still: 13.6 },
  { Scene: DualKeyRotation, still: 18.0 },
  { Scene: MythBase64, still: 20.1 },
  { Scene: VaultCliCard, still: 14.9 },
  { Scene: GithubOidcCard, still: 15.6 },
  { Scene: GuardrailsResult, still: 15.8 },
  { Scene: MistakesDockerAndScanning, still: 18.5 },
  { Scene: MistakesRotationAndRebase, still: 17.1 },
  { Scene: Close, still: 15.7 },
];
