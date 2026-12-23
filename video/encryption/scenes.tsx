// Scenes for lesson 17.3, "Encryption in transit and at rest". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Cable,
  Check,
  Cloud,
  Database,
  FileKey2,
  FileLock2,
  FileText,
  Gauge,
  Globe,
  HardDrive,
  Hash,
  KeyRound,
  Lock,
  RefreshCw,
  ScrollText,
  Server,
  ShieldAlert,
  ShieldCheck,
  ShieldOff,
  TriangleAlert,
  Webhook,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: three attack vectors exposing plaintext invoices & tax IDs.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={390} y={505} w={420} h={255} variant="outline" tone="slate" icon={Cable} label="Fiber Switch Tap" sub="Traffic on the wire" labelSize={22} at={cue(0, 0.2)} />
      <Card x={960} y={505} w={420} h={255} variant="outline" tone="slate" icon={HardDrive} label="Stolen SSD" sub="Decommissioned disk" labelSize={22} at={cue(0, 1.5)} />
      <Card x={1530} y={505} w={420} h={255} variant="outline" tone="slate" icon={Cloud} label="S3 Backup Snapshot" sub="Stored archive" labelSize={22} at={cue(1, 0.2)} />
      <Chip x={960} y={795} icon={TriangleAlert} text="Without encryption: invoices, addresses & tax IDs exposed" tone="amber" at={cue(2, 0.2)} />
    </>
  );
};

// 2. External transit: TLS 1.3 + HSTS + Forward Secrecy.
const Tls13External: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[740, 520]} to={[1180, 520]} at={cue(1, 0.2)} tone="green" arrow label="HTTPS · TLS 1.3 + HSTS" labelSide="above" packetEvery={54} packetDur={20} />

      <Card x={515} y={520} w={450} h={260} variant="outline" tone="blue" icon={Globe} label="Browser" sub="Never downgrades to HTTP" labelSize={23} at={cue(0, 0.1)} />
      <Card x={1405} y={520} w={450} h={260} variant="outline" tone="green" icon={ShieldCheck} label="BookShelf Edge" sub="TLS 1.3 termination" labelSize={23} at={cue(1, 0.5)} badge={{ kind: 'check', at: cue(2, 0.6) }} />
      <Chip x={960} y={810} icon={Lock} text="1-RTT handshake · Forward secrecy via ephemeral ECDHE" tone="teal" at={cue(2, 0.1)} />
    </>
  );
};

// 3. Internal transit: mTLS inside a Zero Trust cluster.
const MtlsInternal: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[740, 480]} to={[1180, 480]} at={cue(1, 0.3)} tone="green" arrow label="Client X.509 Cert" labelSide="above" packetAt={cue(2, 0.1)} packetDur={16} />
      <Link from={[1180, 570]} to={[740, 570]} at={cue(1, 0.6)} tone="teal" arrow label="Server X.509 Cert" labelSide="below" packetAt={cue(2, 0.8)} packetDur={16} />

      <Card x={515} y={525} w={450} h={270} variant="outline" tone="blue" icon={Server} label="Checkout Service" sub="Short-lived cert" labelSize={22} at={cue(0, 0.1)} />
      <Card x={1405} y={525} w={450} h={270} variant="outline" tone="green" icon={Lock} label="Payments Service" sub="Mutual TLS verified" labelSize={22} at={cue(1, 0.1)} badge={{ kind: 'check', at: cue(3, 0.5) }} />
      <Chip x={960} y={815} icon={ShieldCheck} text="Istio / Linkerd · Backed by SPIFFE / SPIRE" tone="blue" at={cue(1, 0.8)} />
    </>
  );
};

// 4. At rest & envelope encryption: DEK wrapped by KEK in HSM.
const EnvelopeConcept: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[840, 520]} to={[1080, 520]} at={cue(3, 0.1)} tone="amber" arrow label="Wrapped by" labelSide="above" packetAt={cue(4, 0.1)} packetDur={16} />

      <Card
        x={530}
        y={520}
        w={620}
        h={310}
        variant="outline"
        tone="teal"
        icon={FileLock2}
        label="Data Encryption Key (DEK)"
        sub="Encrypts 500 MB locally · AES-256-GCM"
        labelSize={22}
        at={cue(0, 0.2)}
      />
      <Card
        x={1390}
        y={520}
        w={620}
        h={310}
        variant="outline"
        tone="amber"
        icon={KeyRound}
        label="Key Encryption Key (KEK)"
        sub="Master key inside Cloud KMS HSM"
        labelSize={22}
        at={cue(3, 0.2)}
        badge={{ kind: 'check', at: cue(4, 0.8) }}
      />
      <Chip x={960} y={810} icon={Database} text="Avoid shipping 500 MB backups to KMS on every write" tone="teal" at={cue(1, 0.2)} />
    </>
  );
};

// 5. Envelope encryption flow: GenerateDataKey -> Encrypt locally -> S3.
const EnvelopeFlow: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[490, 520]} to={[770, 520]} at={cue(0, 0.4)} tone="amber" arrow label="DataKey" labelSide="above" packetAt={cue(0, 0.8)} packetDur={14} />
      <Link from={[1150, 520]} to={[1430, 520]} at={cue(3, 0.0)} tone="green" arrow label="PUT + DEK" labelSide="above" packetAt={cue(3, 0.4)} packetDur={14} />

      <Card
        x={300}
        y={520}
        w={380}
        h={265}
        variant="outline"
        tone="blue"
        icon={Server}
        label="BookShelf Service"
        sub="Encrypts PDF · Zeroes DEK"
        labelSize={21}
        at={cue(0, 0.1)}
      />
      <Card
        x={960}
        y={520}
        w={380}
        h={265}
        variant="outline"
        tone="amber"
        icon={KeyRound}
        label="Cloud KMS (HSM)"
        sub="KEK never leaves HSM"
        labelSize={21}
        at={cue(0, 0.6)}
      />
      <Card
        x={1620}
        y={520}
        w={380}
        h={265}
        variant="outline"
        tone="green"
        icon={Cloud}
        label="Object Storage (S3)"
        sub="invoice.pdf.enc + Wrapped DEK"
        labelSize={21}
        at={cue(3, 0.2)}
        badge={{ kind: 'check', at: cue(4, 0.5) }}
      />
      <Chip x={960} y={810} icon={Lock} text="On read: KMS Decrypt(Wrapped DEK) → decrypt PDF locally" tone="blue" at={cue(4, 0.1)} />
    </>
  );
};

// 6. Three wins of envelope encryption.
const EnvelopeWins: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={390} y={515} w={470} h={310} variant="outline" tone="blue" icon={Gauge} label="Speed" sub="GB/s AES-NI · 32-byte DEKs" labelSize={23} at={cue(1, 0.0)} />
      <Card x={960} y={515} w={470} h={310} variant="outline" tone="amber" icon={ScrollText} label="Audit & Revocation" sub="IAM-checked Decrypt logs" labelSize={23} at={cue(2, 0.0)} />
      <Card x={1530} y={515} w={470} h={310} variant="outline" tone="green" icon={RefreshCw} label="Key Rotation" sub="Re-wrap DEKs · ~99% lower bill" labelSize={23} at={cue(3, 0.0)} badge={{ kind: 'check', at: cue(3, 1.5) }} />
      <Chip x={960} y={815} icon={Cloud} text="S3 Bucket Keys derive short-lived DEKs locally" tone="green" at={cue(3, 0.8)} />
    </>
  );
};

// 7. Myth vs fact: transparent disk encryption does not stop SQLi.
const MythDiskEncryption: FC = () => {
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
        label="“EBS/RDS AES-256 disk encryption stops SQL injection”"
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
        icon={Database}
        label="Disk Encryption Only"
        sub="DB decrypts pages automatically · SQLi sees plaintext"
        labelSize={22}
        at={cue(2, 0.2)}
        badge={{ kind: 'x', at: cue(2, 1.6) }}
      />
      <Card
        x={1385}
        y={650}
        w={650}
        h={280}
        variant="outline"
        tone="green"
        icon={FileKey2}
        label="Field-Level Encryption"
        sub="App encrypts tax_id & routing # before DB write"
        labelSize={22}
        at={cue(4, 0.1)}
        badge={{ kind: 'check', at: cue(4, 1.4) }}
      />
    </>
  );
};

// 8. Password hashing with Argon2id.
const PasswordHashing: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={525}
        w={660}
        h={350}
        variant="outline"
        tone="red"
        icon={ShieldOff}
        label="Encrypt or SHA-256 / MD5"
        sub="Reversible or GPUs crack billions/sec"
        labelSize={23}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.8) }}
      />
      <Card
        x={1385}
        y={525}
        w={660}
        h={350}
        variant="outline"
        tone="green"
        icon={Hash}
        label="Argon2id + Random Salt"
        sub="Memory-hard · Slow by design · Unique per user"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(4, 0.8) }}
      />
      <Chip x={960} y={820} icon={Lock} text="Also acceptable: scrypt or bcrypt with unique random salt" tone="teal" at={cue(4, 0.2)} />
    </>
  );
};

// 9. Cryptographic primitive 2x2 grid.
const PrimitiveMap: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={535} y={405} w={670} h={215} variant="outline" tone="blue" icon={Globe} label="Network Transport" sub="TLS 1.3 externally · mTLS internally" labelSize={23} at={cue(1, 0.0)} />
      <Card x={1385} y={405} w={670} h={215} variant="outline" tone="teal" icon={FileLock2} label="Files, DB & PII Fields" sub="AES-256-GCM + KMS envelope encryption" labelSize={23} at={cue(2, 0.0)} />
      <Card x={535} y={675} w={670} h={215} variant="outline" tone="green" icon={Hash} label="User Passwords" sub="Argon2id + unique per-user random salt" labelSize={23} at={cue(3, 0.0)} />
      <Card x={1385} y={675} w={670} h={215} variant="outline" tone="amber" icon={Webhook} label="Webhooks & API Integrity" sub="HMAC-SHA256 authenticity check" labelSize={23} at={cue(3, 1.5)} />
    </>
  );
};

// 10. Mistakes 1 & 2: reusing AES-GCM nonces & logging DEKs / PII.
const MistakesNoncesAndLogs: FC = () => {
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
        label="Reusing AES-GCM Nonces"
        sub="Breaks confidentiality & auth · Use libsodium / Tink"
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
        icon={FileText}
        label="Logging DEKs or PII"
        sub="Decrypted tax_id printed into CloudWatch"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(3, 1.4) }}
      />
    </>
  );
};

// 11. Mistakes 3 & 4: ECB / unauthenticated CBC & SHA-256 for passwords.
const MistakesEcbAndSha: FC = () => {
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
        icon={Lock}
        label="ECB or Unauthenticated CBC"
        sub="Padding oracles & tampering · Use AEAD (GCM / ChaCha20)"
        labelSize={22}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.5) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={335}
        variant="outline"
        tone="red"
        icon={Hash}
        label="SHA-256 for Passwords"
        sub="Too fast for passwords · Always use Argon2id"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(3, 1.2) }}
      />
    </>
  );
};

// 12. Close: recap + next lesson 17.4.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'TLS 1.3 externally · mTLS internally',
    'AES-256-GCM + KMS envelope encryption at rest',
    'Field encryption for PII · Argon2id for passwords',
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
      <Card x={960} y={785} w={1220} h={140} variant="outline" icon={ArrowRight} label="Next · 17.4 Secret management & key rotation" labelSize={23} at={cue(2, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(2, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: TLS 1.3 / mTLS + KMS envelope (DEK wrapped by KEK). */
const ThumbArt: FC = () => {
  return (
    <>
      <Card x={1520} y={535} w={600} h={460} variant="outline" tone="teal" label="" at={-1} />
      <Card x={1380} y={440} w={250} h={150} variant="outline" tone="blue" icon={Globe} label="TLS 1.3" sub="mTLS" labelSize={20} at={-1} />
      <Card x={1660} y={440} w={250} h={150} variant="outline" tone="green" icon={Hash} label="Argon2id" sub="Passwords" labelSize={20} at={-1} />
      <Card x={1520} y={645} w={530} h={135} variant="outline" tone="amber" icon={KeyRound} label="KMS Envelope" sub="DEK wrapped by HSM KEK" labelSize={20} at={-1} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 17.3', title: '==Encryption== in transit & at rest', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 16.9 },
  { Scene: Tls13External, still: 17.0 },
  { Scene: MtlsInternal, still: 17.8 },
  { Scene: EnvelopeConcept, still: 19.9 },
  { Scene: EnvelopeFlow, still: 17.8 },
  { Scene: EnvelopeWins, still: 19.3 },
  { Scene: MythDiskEncryption, still: 20.4 },
  { Scene: PasswordHashing, still: 17.4 },
  { Scene: PrimitiveMap, still: 18.8 },
  { Scene: MistakesNoncesAndLogs, still: 14.9 },
  { Scene: MistakesEcbAndSha, still: 18.6 },
  { Scene: Close, still: 14.1 },
];
