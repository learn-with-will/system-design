// Scenes for lesson 17.2, "Authentication, authorization and OAuth 2.0". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  Cookie,
  Eye,
  FileKey2,
  Fingerprint,
  Globe,
  Headphones,
  KeyRound,
  Link2Off,
  Lock,
  Scale,
  Server,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  TriangleAlert,
  UserCheck,
  Users,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type Colour, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: three BookShelf user groups + Google sign-in & third-party apps.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={390} y={505} w={420} h={255} variant="outline" tone="blue" icon={ShoppingBag} label="Shoppers" sub="Buy books & manage orders" labelSize={22} at={cue(0, 0.2)} />
      <Card x={960} y={505} w={420} h={255} variant="outline" tone="teal" icon={BookOpen} label="Publishers" sub="Upload catalog metadata" labelSize={22} at={cue(0, 1.3)} />
      <Card x={1530} y={505} w={420} h={255} variant="outline" tone="amber" icon={Headphones} label="Support Agents" sub="Issue customer refunds" labelSize={22} at={cue(0, 2.3)} />
      <Chip x={960} y={785} icon={KeyRound} text="Google sign-in + reading trackers · Never share passwords" tone="green" at={cue(1, 0.2)} />
    </>
  );
};

// 2. AuthN (401) vs AuthZ (403).
const AuthNVsAuthZ: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={530}
        w={690}
        h={375}
        variant="outline"
        tone="blue"
        icon={Fingerprint}
        label="Authentication (AuthN)"
        sub="Who you are · Passkey, MFA, OIDC ID Token, mTLS"
        labelSize={24}
        at={cue(0, 0.1)}
      />
      <Card
        x={1385}
        y={530}
        w={690}
        h={375}
        variant="outline"
        tone="teal"
        icon={ShieldCheck}
        label="Authorization (AuthZ)"
        sub="What you may do · Resource permissions"
        labelSize={24}
        at={cue(2, 0.0)}
      />
      <Chip x={535} y={805} icon={ShieldAlert} text="Failure: HTTP 401 Unauthorized" tone="red" at={cue(1, 2.5)} />
      <Chip x={1385} y={805} icon={Lock} text="Failure: HTTP 403 Forbidden" tone="amber" at={cue(2, 2.8)} />
    </>
  );
};

// 3. Authorization models: RBAC, ABAC, Policy-as-Code / ReBAC.
const AuthZModels: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={390} y={505} w={470} h={300} variant="outline" tone="blue" icon={Users} label="RBAC" sub="support_agent → POST /refunds" labelSize={23} at={cue(1, 0.0)} />
      <Card x={960} y={505} w={470} h={300} variant="outline" tone="teal" icon={Scale} label="ABAC" sub='publisher_id match · region == "EU"' labelSize={23} at={cue(2, 0.0)} />
      <Card x={1530} y={505} w={470} h={300} variant="outline" tone="green" icon={FileKey2} label="Policy / ReBAC" sub="OPA · AWS Cedar · OpenFGA" labelSize={23} at={cue(3, 0.0)} />
      <Chip x={960} y={805} icon={Check} text="Combine RBAC roles + ownership checks at the data boundary" tone="teal" at={cue(4, 0.1)} />
    </>
  );
};

// 4. OAuth 2.0 (RFC 6749) vs OpenID Connect (OIDC).
const OAuthVsOidc: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={525}
        w={690}
        h={355}
        variant="outline"
        tone="blue"
        icon={KeyRound}
        label="OAuth 2.0 (RFC 6749)"
        sub="Delegated authorization · Access Token (scope: shelf:read)"
        labelSize={24}
        at={cue(0, 0.1)}
      />
      <Card
        x={1385}
        y={525}
        w={690}
        h={355}
        variant="outline"
        tone="green"
        icon={UserCheck}
        label="OpenID Connect (OIDC)"
        sub="Authentication layer · Signed ID Token JWT (sub, email, iss)"
        labelSize={24}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.8) }}
      />
      <Chip x={960} y={810} icon={Lock} text="Third-party apps never see the shopper's password" tone="teal" at={cue(1, 1.5)} />
    </>
  );
};

// 5. PKCE Part 1: Authorize with SHA-256 code_challenge.
const PkceAuthorize: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[695, 485]} to={[1155, 485]} at={cue(2, 0.0)} tone="blue" arrow label="GET /authorize (code_challenge)" labelSide="above" packetAt={cue(2, 0.4)} packetDur={16} />
      <Link from={[1155, 575]} to={[695, 575]} at={cue(3, 0.0)} tone="green" arrow label="One-time auth_code" labelSide="below" packetAt={cue(3, 0.4)} packetDur={16} />

      <Card
        x={485}
        y={530}
        w={420}
        h={280}
        variant="outline"
        tone="blue"
        icon={Globe}
        label="BookShelf App"
        sub="Keeps secret code_verifier"
        labelSize={22}
        at={cue(0, 0.1)}
      />
      <Card
        x={1400}
        y={530}
        w={490}
        h={280}
        variant="outline"
        tone="teal"
        icon={ShieldCheck}
        label="Identity Provider"
        sub="SHA-256 challenge · openid scope"
        labelSize={22}
        at={cue(2, 0.4)}
        badge={{ kind: 'check', at: cue(3, 1.0) }}
      />
      <Chip x={960} y={820} icon={KeyRound} text="RFC 7636 · Mandatory in OAuth 2.1" tone="teal" at={cue(0, 0.3)} />
    </>
  );
};

// 6. PKCE Part 2: Exchange code + verifier over TLS POST, then call API.
const PkceExchange: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[550, 520]} to={[740, 520]} at={cue(0, 0.4)} tone="teal" arrow label="POST /token" labelSide="above" packetAt={cue(0, 0.8)} packetDur={14} />
      <Link from={[1180, 520]} to={[1370, 520]} at={cue(2, 0.1)} tone="green" arrow label="Bearer JWT" labelSide="above" packetAt={cue(2, 0.4)} packetDur={14} />

      <Card
        x={340}
        y={520}
        w={420}
        h={265}
        variant="outline"
        tone="blue"
        icon={Globe}
        label="BookShelf App"
        sub="auth_code + code_verifier"
        labelSize={21}
        at={cue(0, 0.1)}
      />
      <Card
        x={960}
        y={520}
        w={440}
        h={265}
        variant="outline"
        tone="teal"
        icon={KeyRound}
        label="Token Endpoint"
        sub="ID + Access (15m) + Refresh"
        labelSize={21}
        at={cue(1, 0.1)}
      />
      <Card
        x={1580}
        y={520}
        w={420}
        h={265}
        variant="outline"
        tone="green"
        icon={Server}
        label="BookShelf API"
        sub="GET /api/v1/shelf · 200 OK"
        labelSize={21}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 1.4) }}
      />
      <Chip x={960} y={810} icon={Lock} text="Tokens arrive over direct TLS POST — never in URL history" tone="green" at={cue(0, 0.8)} />
    </>
  );
};

// 7. Myth vs fact: Implicit Flow is deprecated in OAuth 2.1.
const MythImplicitFlow: FC = () => {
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
        label="“Implicit Flow returning tokens in #fragment is fine for SPAs”"
        labelSize={20}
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
        icon={Link2Off}
        label="Implicit Flow"
        sub="Deprecated · Leaks in history, Referer, redirects"
        labelSize={23}
        at={cue(1, 0.2)}
        badge={{ kind: 'x', at: cue(2, 0.3) }}
      />
      <Card
        x={1385}
        y={650}
        w={650}
        h={280}
        variant="outline"
        tone="green"
        icon={Cookie}
        label="Code + PKCE / BFF"
        sub="HttpOnly · Secure · SameSite=Lax cookies"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 1.3) }}
      />
    </>
  );
};

// 8. Validating JWTs: all five claims.
const ValidateJwtClaims: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const claims: { num: string; title: string; detail: string; tone: Colour; at: number }[] = [
    { num: '1', title: 'Signature', detail: 'Verify via IdP JWKS · reject alg: "none"', tone: 'blue', at: cue(1, 0.0) },
    { num: '2', title: 'exp', detail: 'Short lifetime (5–15 min) + rotating refresh tokens', tone: 'teal', at: cue(3, 0.0) },
    { num: '3', title: 'iss', detail: 'Exact trusted Identity Provider URL', tone: 'green', at: cue(4, 0.0) },
    { num: '4', title: 'aud', detail: 'Matches https://api.bookshelf.example', tone: 'amber', at: cue(4, 0.9) },
    { num: '5', title: 'scope', detail: 'Explicitly permits action (e.g., orders:write)', tone: 'teal', at: cue(4, 1.8) },
  ];
  return (
    <>
      {claims.map((cl, i) => {
        const y = 305 + i * 108;
        const o = ease(frame, cl.at, 10);
        const c = theme.tones[cl.tone as keyof typeof theme.tones] ?? theme.accent;
        return (
          <div
            key={cl.num}
            style={{
              position: 'absolute',
              left: 260,
              top: y - 40,
              width: 1400,
              height: 80,
              borderRadius: 16,
              border: `2.5px solid ${c}`,
              background: `color-mix(in srgb, ${c} 9%, #050708)`,
              boxShadow: `0 0 18px ${alpha(c, 20)}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 36px',
              boxSizing: 'border-box',
              opacity: o,
              transform: `translateX(${(1 - o) * -24}px)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 20, color: c, fontWeight: 700, fontSize: 23, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              <span style={{ width: 38, height: 38, borderRadius: 38, background: c, color: '#04131a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT.mono, fontSize: 20, fontWeight: 800 }}>
                {cl.num}
              </span>
              {cl.title}
            </div>
            <div style={{ fontFamily: FONT.mono, fontSize: 20, fontWeight: 600, color: '#e2e8f0' }}>{cl.detail}</div>
          </div>
        );
      })}
      <Chip x={960} y={865} icon={ShieldCheck} text="Never trust a decoded JWT payload without all five checks" tone="green" at={cue(0, 0.2)} />
    </>
  );
};

// 9. JWTs are Base64URL-encoded, NOT encrypted.
const JwtEncodedNotEncrypted: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[765, 515]} to={[1155, 515]} at={cue(2, 0.1)} tone="amber" arrow label="Base64URL decode" labelSide="above" packetAt={cue(2, 0.5)} packetDur={16} />

      <Card
        x={505}
        y={515}
        w={520}
        h={275}
        variant="outline"
        tone="blue"
        icon={FileKey2}
        label="Signed JWT"
        sub="header.payload.signature"
        labelSize={23}
        at={cue(0, 0.1)}
      />
      <Card
        x={1415}
        y={515}
        w={520}
        h={275}
        variant="outline"
        tone="amber"
        icon={Eye}
        label="Readable JSON"
        sub="Anyone can decode in one line"
        labelSize={23}
        at={cue(2, 0.2)}
        badge={{ kind: 'warn', at: cue(3, 0.6) }}
      />
      <Chip x={960} y={810} icon={TriangleAlert} text="Never put passwords, card numbers, or secrets in a JWT" tone="red" at={cue(4, 0.1)} />
    </>
  );
};

// 10. Mistakes 1 & 2: access token as login proof & localStorage JWTs.
const MistakesProofAndStorage: FC = () => {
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
        icon={KeyRound}
        label="Access Token as Login Proof"
        sub="Validate OIDC ID Token + nonce + aud"
        labelSize={22}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(1, 0.7) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={335}
        variant="outline"
        tone="red"
        icon={Cookie}
        label="JWTs in localStorage"
        sub="XSS steals tokens · Use HttpOnly BFF cookies"
        labelSize={22}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.7) }}
      />
    </>
  );
};

// 11. Mistakes 3 & 4: missing aud check & 30-day access tokens.
const MistakesAudAndExpiry: FC = () => {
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
        icon={ShieldAlert}
        label="Missing aud Check"
        sub="Valid token from another app gets accepted"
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
        icon={Clock}
        label="30-Day Access Tokens"
        sub="Cannot revoke instantly · Use 5–15 min + refresh"
        labelSize={22}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(3, 0.8) }}
      />
    </>
  );
};

// 12. Close: recap + next lesson 17.3.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'AuthN (401) proves identity · AuthZ (403) checks access',
    'OAuth 2.0 delegates access · OIDC proves login',
    'Auth Code + PKCE · Verify sig, exp, iss, aud, scope',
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
      <Card x={960} y={785} w={1220} h={140} variant="outline" icon={ArrowRight} label="Next · 17.3 Encryption in transit and at rest" labelSize={23} at={cue(2, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: AuthN / AuthZ split feeding an OAuth 2.0 + PKCE card. */
const ThumbArt: FC = () => {
  return (
    <>
      <Card x={1520} y={535} w={600} h={460} variant="outline" tone="teal" label="" at={-1} />
      <Card x={1380} y={440} w={250} h={150} variant="outline" tone="blue" icon={Fingerprint} label="AuthN" sub="401" labelSize={20} at={-1} />
      <Card x={1660} y={440} w={250} h={150} variant="outline" tone="green" icon={ShieldCheck} label="AuthZ" sub="403" labelSize={20} at={-1} />
      <Card x={1520} y={645} w={530} h={135} variant="outline" tone="amber" icon={KeyRound} label="OAuth 2.0 + PKCE" sub="OIDC ID Token · 5–15m JWT" labelSize={20} at={-1} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 17.2', title: '==Auth== & OAuth 2.0', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 13.3 },
  { Scene: AuthNVsAuthZ, still: 15.0 },
  { Scene: AuthZModels, still: 19.4 },
  { Scene: OAuthVsOidc, still: 15.4 },
  { Scene: PkceAuthorize, still: 16.1 },
  { Scene: PkceExchange, still: 14.1 },
  { Scene: MythImplicitFlow, still: 17.9 },
  { Scene: ValidateJwtClaims, still: 21.7 },
  { Scene: JwtEncodedNotEncrypted, still: 19.1 },
  { Scene: MistakesProofAndStorage, still: 16.2 },
  { Scene: MistakesAudAndExpiry, still: 17.3 },
  { Scene: Close, still: 15.5 },
];
