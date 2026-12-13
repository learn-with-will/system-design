// Scenes for lesson 4.3, "RPC and gRPC". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowLeftRight,
  ArrowRight,
  Bell,
  Binary,
  Check,
  Code2,
  Cpu,
  FileCode,
  FileText,
  Globe,
  Layers,
  Monitor,
  Network,
  Package,
  Radio,
  Server,
  ShieldCheck,
  ShoppingCart,
  TriangleAlert,
  Truck,
  Upload,
  Warehouse,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: BookShelf internal services exchange thousands of calls/sec; repeated JSON keys and manual wrappers cause overhead and drift.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[370, 350]} to={[455, 350]} at={cue(0, 0.8)} tone="cyan" arrow packetAt={cue(0, 1.0)} packetDur={14} />
      <Link from={[685, 350]} to={[770, 350]} at={cue(0, 2.0)} tone="teal" arrow packetAt={cue(0, 2.2)} packetDur={14} />
      <Link from={[1370, 350]} to={[1455, 350]} at={cue(1, 0.5)} tone="blue" arrow packetAt={cue(1, 0.7)} packetDur={14} />

      <Card x={255} y={350} w={230} h={130} tone="cyan" icon={ShoppingCart} label="Checkout" labelSize={20} at={cue(0, 0.1)} />
      <Card x={570} y={350} w={230} h={130} tone="teal" icon={Package} label="Inventory" labelSize={20} at={cue(0, 1.2)} />
      <Card x={885} y={350} w={230} h={130} tone="green" icon={Warehouse} label="Warehouse" labelSize={20} at={cue(0, 2.4)} />
      <Card x={1255} y={350} w={230} h={130} tone="blue" icon={Truck} label="Shipping" labelSize={20} at={cue(1, 0.1)} />
      <Card x={1595} y={350} w={280} h={130} tone="violet" icon={Bell} label="Notifications" labelSize={20} at={cue(1, 0.8)} />

      <Chip x={960} y={505} text="Thousands of calls / second" tone="amber" size={23} at={cue(1, 1.6)} />

      <Card
        x={560}
        y={720}
        w={660}
        h={175}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="Repeated text JSON keys"
        sub="Wire overhead on every call"
        labelSize={23}
        at={cue(2, 0.2)}
        strikeAt={cue(2, 2.2)}
        badge={{ kind: 'x', at: cue(2, 2.5) }}
      />
      <Card
        x={1360}
        y={720}
        w={660}
        h={175}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="Manual client wrappers"
        sub="Drift across languages"
        labelSize={23}
        at={cue(2, 2.7)}
        strikeAt={cue(3, 1.3)}
        badge={{ kind: 'x', at: cue(3, 1.6) }}
      />
    </>
  );
};

// 2. REST fits public web clients; gRPC powers internal services.
const RestVsGrpcRoles: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[700, 395]} to={[1030, 395]} at={cue(0, 0.9)} tone="cyan" arrow packetEvery={36} packetDur={18} />
      <Link from={[700, 645]} to={[1030, 645]} at={cue(1, 0.9)} tone="teal" arrow packetEvery={24} packetDur={16} />

      <Card x={470} y={395} w={460} h={165} tone="cyan" icon={Globe} label="Public web clients" sub="External browsers & apps" labelSize={22} at={cue(0, 0.1)} />
      <Card x={1380} y={395} w={700} h={165} tone="cyan" icon={FileText} label="REST · JSON" sub="Text-based · Great for public edge" labelSize={24} at={cue(0, 1.3)} />

      <Card x={470} y={645} w={460} h={165} tone="teal" icon={Server} label="Internal services" sub="Backend-to-backend traffic" labelSize={22} at={cue(1, 0.1)} />
      <Card x={1380} y={645} w={700} h={165} tone="teal" icon={Zap} label="gRPC · Binary" sub="Fast internal service communication" labelSize={24} at={cue(1, 1.3)} />

      <Chip x={460} y={845} text="Strict contracts" tone="teal" size={23} at={cue(1, 2.5)} />
      <Chip x={960} y={845} text="Compact binary messages" tone="green" size={23} at={cue(2, 0.1)} />
      <Chip x={1490} y={845} text="Native streaming" tone="cyan" size={23} at={cue(2, 1.4)} />
    </>
  );
};

// 3. RPC + gRPC = Protocol Buffers + HTTP/2.
const WhatIsRpcAndGrpc: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[600, 540]} to={[730, 540]} at={cue(3, 0.1)} tone="teal" arrow packetAt={cue(3, 0.3)} packetDur={16} />
      <Link from={[1130, 495]} to={[1280, 425]} at={cue(4, 0.1)} tone="green" arrow packetAt={cue(4, 0.3)} packetDur={14} />
      <Link from={[1130, 585]} to={[1280, 655]} at={cue(4, 1.1)} tone="blue" arrow packetAt={cue(4, 1.3)} packetDur={14} />

      <Card
        x={380}
        y={540}
        w={440}
        h={240}
        tone="cyan"
        icon={Code2}
        label="RPC"
        sub="Remote Procedure Call · Looks like a local function"
        labelSize={28}
        at={cue(0, 0.2)}
      />
      <Card
        x={930}
        y={540}
        w={400}
        h={240}
        tone="teal"
        icon={Cpu}
        label="gRPC"
        sub="Open-source framework · Google"
        labelSize={28}
        at={cue(3, 0.2)}
      />
      <Card
        x={1530}
        y={425}
        w={500}
        h={175}
        tone="green"
        icon={Binary}
        label="Protocol Buffers"
        sub="Compact binary wire encoding"
        labelSize={23}
        at={cue(4, 0.2)}
      />
      <Card
        x={1530}
        y={655}
        w={500}
        h={175}
        tone="blue"
        icon={Network}
        label="HTTP/2"
        sub="Multiplexed transport"
        labelSize={23}
        at={cue(4, 1.2)}
      />
    </>
  );
};

// 4. Protobuf replaces text keys with integer tags and binary bytes.
const ProtobufBinary: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={275} text="Language-neutral schema & binary wire encoding" tone="teal" size={23} at={cue(0, 0.2)} />
      <Link from={[820, 520]} to={[1070, 520]} at={cue(2, 0.1)} tone="green" arrow label="Encode" packetAt={cue(2, 0.3)} packetDur={16} />

      <Card
        x={510}
        y={520}
        w={620}
        h={235}
        variant="outline"
        tone="amber"
        icon={FileText}
        label='Text JSON · "order_id": "ord_9912"'
        sub="Field names repeated on every request"
        labelSize={22}
        at={cue(1, 0.1)}
        strikeAt={cue(1, 2.4)}
      />
      <Card
        x={1400}
        y={520}
        w={660}
        h={235}
        tone="green"
        icon={Binary}
        label="Binary Protobuf · Tags 1, 2, 3"
        sub="Compact binary bytes on the wire"
        labelSize={23}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 2.2) }}
      />

      <Chip x={500} y={770} text="Tag 1 · order_id" tone="cyan" size={22} at={cue(2, 1.0)} />
      <Chip x={960} y={770} text="Tag 2 · total_cents" tone="teal" size={22} at={cue(2, 1.5)} />
      <Chip x={1420} y={770} text="Tag 3 · status" tone="green" size={22} at={cue(2, 2.0)} />
    </>
  );
};

// 5. BookShelf .proto contract: OrderService + unary + server-streaming + numbered tags.
const ProtoContract: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const panelO = ease(frame, cue(0, 0.2), 10);
  const hl1 = ease(frame, cue(1, 0.1), 10);
  const hl2 = ease(frame, cue(2, 0.1), 10);
  const hl3 = ease(frame, cue(3, 0.1), 10);

  const lineBox = (highlight: number, tone: string, text: string, tag?: string) => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '14px 20px',
        borderRadius: 12,
        background: highlight > 0 ? alpha(tone, 14 * highlight) : 'transparent',
        border: `2px solid ${highlight > 0 ? alpha(tone, 65 * highlight) : alpha('#94a3b8', 15)}`,
        fontFamily: FONT.mono,
        fontSize: 21,
        color: highlight > 0 ? '#f8fafc' : '#94a3b8',
      }}
    >
      <span>{text}</span>
      {tag && (
        <span style={{ color: tone, fontWeight: 700, fontSize: 18, marginLeft: 12, flexShrink: 0 }}>
          {tag}
        </span>
      )}
    </div>
  );

  return (
    <>
      <Link from={[1090, 365]} to={[1170, 365]} at={cue(1, 0.1)} tone="cyan" arrow />
      <Link from={[1090, 555]} to={[1170, 555]} at={cue(2, 0.1)} tone="teal" arrow />
      <Link from={[1090, 745]} to={[1170, 745]} at={cue(3, 0.1)} tone="green" arrow />

      <div
        style={{
          position: 'absolute',
          left: 160,
          top: 265,
          width: 930,
          borderRadius: 22,
          border: `2px solid ${alpha(theme.tones.teal, 50)}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 6%, ${theme.background})`,
          boxShadow: `0 0 28px ${alpha(theme.tones.teal, 14)}`,
          padding: '26px 28px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          opacity: panelO,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
          <span style={{ fontFamily: FONT.mono, fontWeight: 700, fontSize: 22, color: theme.tones.teal }}>
            proto/order.proto
          </span>
          <span style={{ fontFamily: FONT.mono, fontSize: 19, color: theme.tones.slate }}>syntax = "proto3"</span>
        </div>

        <div style={{ fontFamily: FONT.mono, fontSize: 21, color: '#cbd5e1', fontWeight: 700 }}>
          service OrderService {'{'}
        </div>
        {lineBox(hl1, theme.tones.cyan, 'rpc GetOrder (OrderRequest) returns (OrderResponse);', '①')}
        {lineBox(hl2, theme.tones.teal, 'rpc WatchOrder (OrderRequest) returns (stream OrderStatus);', '②')}
        <div style={{ fontFamily: FONT.mono, fontSize: 21, color: '#cbd5e1', fontWeight: 700 }}>{'}'}</div>

        <div style={{ fontFamily: FONT.mono, fontSize: 21, color: '#cbd5e1', fontWeight: 700, marginTop: 6 }}>
          message OrderResponse {'{'}
        </div>
        {lineBox(hl3, theme.tones.green, 'string order_id = 1; int64 total_cents = 2; string status = 3;', '③')}
        <div style={{ fontFamily: FONT.mono, fontSize: 21, color: '#cbd5e1', fontWeight: 700 }}>{'}'}</div>
      </div>

      <Card x={1460} y={365} w={580} h={150} tone="cyan" icon={ArrowRight} label="① Unary RPC" sub="Fetch a single order" labelSize={23} at={cue(1, 0.2)} />
      <Card x={1460} y={555} w={580} h={150} tone="teal" icon={Radio} label="② Server streaming" sub="Live shipment updates" labelSize={23} at={cue(2, 0.2)} />
      <Card x={1460} y={745} w={580} h={150} tone="green" icon={Binary} label="③ Integer field tags" sub="1, 2, 3 identify fields on the wire" labelSize={23} at={cue(3, 0.2)} />
    </>
  );
};

// 6. Protobuf compiler generates strongly typed client/server code in 5 languages.
const GeneratedCode: FC = () => {
  const { cue } = useScene();
  const langs = [
    { name: 'Go', y: 290, tone: 'cyan' as const, at: cue(1, 2.2) },
    { name: 'Java', y: 410, tone: 'teal' as const, at: cue(2, 0.0) },
    { name: 'Python', y: 530, tone: 'green' as const, at: cue(2, 0.6) },
    { name: 'C#', y: 650, tone: 'blue' as const, at: cue(2, 1.1) },
    { name: 'TypeScript', y: 770, tone: 'violet' as const, at: cue(2, 1.7) },
  ];
  return (
    <>
      <Link from={[520, 530]} to={[670, 530]} at={cue(0, 0.8)} tone="teal" arrow />
      {langs.map((l) => (
        <Link key={l.name} from={[1070, 530]} to={[1330, l.y]} at={l.at - 4} tone={l.tone} arrow packetAt={l.at} packetDur={14} />
      ))}

      <Card x={340} y={530} w={360} h={195} tone="teal" icon={FileCode} label="order.proto" sub="Single source of truth" labelSize={24} at={cue(0, 0.1)} />
      <Card x={870} y={530} w={400} h={195} tone="cyan" icon={Cpu} label="Protobuf compiler" sub="Automatic codegen" labelSize={23} at={cue(0, 1.2)} />

      {langs.map((l) => (
        <Card key={l.name} x={1520} y={l.y} w={380} h={96} tone={l.tone} label={l.name} sub="Client & server types" labelSize={22} at={l.at} />
      ))}

      <Chip x={605} y={805} text="Strongly typed clients & servers" tone="green" icon={Check} size={23} at={cue(1, 0.5)} />
    </>
  );
};

// 7. HTTP/2 shares one TCP connection for parallel multiplexed streams.
const Http2Transport: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const pipeO = ease(frame, cue(1, 0.1), 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 520,
          top: 345,
          width: 880,
          height: 350,
          borderRadius: 24,
          border: `2.5px dashed ${alpha(theme.tones.teal, 55)}`,
          background: alpha(theme.tones.teal, 5),
          opacity: pipeO,
        }}
      />
      <Label x={960} y={310} caps size={21} tone="teal" at={cue(1, 0.2)}>
        One TCP connection · HTTP/2
      </Label>

      <Link from={[520, 420]} to={[1400, 420]} at={cue(1, 0.3)} tone="cyan" arrow label="Call 1 · GetOrder" packetEvery={24} packetDur={16} />
      <Link from={[520, 520]} to={[1400, 520]} at={cue(1, 0.8)} tone="teal" arrow label="Call 2 · Inventory" packetEvery={28} packetDur={16} />
      <Link from={[1400, 620]} to={[520, 620]} at={cue(2, 0.1)} tone="green" arrow label="Stream 3 · Live status" packetEvery={22} packetDur={16} />

      <Card x={330} y={520} w={320} h={280} tone="cyan" icon={Monitor} label="Client" sub="Parallel requests" labelSize={24} at={cue(0, 0.1)} />
      <Card x={1590} y={520} w={320} h={280} tone="teal" icon={Server} label="Server" sub="Continuous streams" labelSize={24} at={cue(0, 0.3)} />

      <Chip x={445} y={805} text="Multiplexing" tone="cyan" size={23} at={cue(0, 1.8)} />
      <Chip x={960} y={805} text="Header compression" tone="teal" size={23} at={cue(0, 3.0)} />
      <Chip x={1475} y={805} text="Continuous streaming" tone="green" size={23} at={cue(2, 0.3)} />
    </>
  );
};

// 8. The four gRPC call patterns.
const FourCallPatterns: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={255} text="Four HTTP/2 communication patterns" tone="teal" size={22} at={cue(0, 0.2)} />

      <Card
        x={550}
        y={425}
        w={720}
        h={220}
        tone="cyan"
        icon={ArrowRight}
        label="Unary"
        sub="1 request → 1 response · GetOrder"
        labelSize={26}
        at={cue(1, 0.1)}
      />
      <Card
        x={1370}
        y={425}
        w={720}
        h={220}
        tone="teal"
        icon={Radio}
        label="Server streaming"
        sub="1 request → response stream · Live order updates"
        labelSize={26}
        at={cue(2, 0.1)}
      />
      <Card
        x={550}
        y={695}
        w={720}
        h={220}
        tone="green"
        icon={Upload}
        label="Client streaming"
        sub="Request stream → 1 response · Catalog batch upload"
        labelSize={26}
        at={cue(3, 0.1)}
      />
      <Card
        x={1370}
        y={695}
        w={720}
        h={220}
        tone="blue"
        icon={ArrowLeftRight}
        label="Bidirectional streaming"
        sub="Stream ↔ Stream · Both sides send independently"
        labelSize={25}
        at={cue(4, 0.1)}
      />
    </>
  );
};

// 9. REST versus gRPC comparison table.
const RestVsGrpcTable: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const rows = [
    { dim: 'Data format', rest: 'Readable JSON text', grpc: 'Compact binary Protobuf', tone: 'teal' as const, at: cue(0, 0.2) },
    { dim: 'Browser', rest: 'Native in every browser', grpc: 'Needs gRPC-Web proxy', tone: 'cyan' as const, at: cue(0, 1.6) },
    { dim: 'Debugging', rest: 'Easy with curl & DevTools', grpc: 'Needs gRPC tools (grpcurl)', tone: 'blue' as const, at: cue(1, 0.2) },
    { dim: 'Contract', rest: 'Optional (OpenAPI spec)', grpc: 'Mandatory .proto + codegen', tone: 'green' as const, at: cue(3, 0.2) },
    { dim: 'Streaming', rest: 'Limited (SSE / WebSockets)', grpc: 'Native (all 4 patterns)', tone: 'teal' as const, at: cue(4, 0.2) },
  ];

  const headerO = ease(frame, cue(0, 0), 10);
  const cols = [260, 620, 620];
  const cell = (w: number, text: string, color: string, bold = false) => (
    <div style={{ width: w, fontFamily: FONT.sans, fontWeight: bold ? 700 : 500, fontSize: 24, color, paddingRight: 18, boxSizing: 'border-box' }}>
      {text}
    </div>
  );

  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 190,
          top: 265,
          width: 1540,
          display: 'flex',
          alignItems: 'center',
          padding: '0 28px',
          boxSizing: 'border-box',
          opacity: headerO,
          fontWeight: 700,
          fontSize: 19,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          color: theme.tones.slate,
        }}
      >
        <div style={{ width: cols[0] }}>Dimension</div>
        <div style={{ width: cols[1], color: theme.tones.cyan }}>REST (JSON over HTTP)</div>
        <div style={{ width: cols[2], color: theme.tones.teal }}>gRPC (Protobuf over HTTP/2)</div>
      </div>

      {rows.map((r, i) => {
        const o = ease(frame, r.at, 10);
        const y = 315 + i * 112;
        const accent = theme.tones[r.tone];
        return (
          <div
            key={r.dim}
            style={{
              position: 'absolute',
              left: 190,
              top: y,
              width: 1540,
              height: 92,
              borderRadius: 18,
              border: `2px solid ${alpha(accent, 45)}`,
              background: `color-mix(in srgb, ${accent} 7%, ${theme.background})`,
              boxShadow: `0 0 18px ${alpha(accent, 14)}`,
              display: 'flex',
              alignItems: 'center',
              padding: '0 28px',
              boxSizing: 'border-box',
              opacity: o,
              transform: `translateY(${(1 - o) * 14}px)`,
            }}
          >
            {cell(cols[0], r.dim, accent, true)}
            {cell(cols[1], r.rest, '#e2e8f0')}
            {cell(cols[2], r.grpc, '#f8fafc', true)}
          </div>
        );
      })}
    </>
  );
};

// 10. Myth vs fact: REST at the public edge, gRPC between internal services.
const MythVsFact: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={255} caps size={21} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={345}
        w={940}
        h={115}
        variant="outline"
        tone="slate"
        label="“gRPC is strictly better — use it everywhere”"
        labelSize={24}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.0)}
        badge={{ kind: 'x', at: cue(1, 0.2) }}
      />

      <Link from={[540, 585]} to={[760, 585]} at={cue(3, 0.1)} tone="cyan" arrow label="REST · JSON" packetAt={cue(3, 0.3)} packetDur={16} />
      <Link from={[1160, 585]} to={[1380, 585]} at={cue(3, 0.8)} tone="teal" arrow label="gRPC · HTTP/2" packetAt={cue(3, 1.0)} packetDur={16} />

      <Card
        x={340}
        y={585}
        w={400}
        h={185}
        tone="cyan"
        icon={Globe}
        label="Browsers"
        sub="Cannot speak raw gRPC"
        labelSize={23}
        at={cue(1, 0.4)}
      />
      <Card
        x={960}
        y={585}
        w={400}
        h={185}
        tone="green"
        icon={ShieldCheck}
        label="Public edge"
        sub="Readable JSON & proxy"
        labelSize={23}
        at={cue(2, 0.2)}
      />
      <Card
        x={1580}
        y={585}
        w={400}
        h={185}
        tone="teal"
        icon={Server}
        label="Internal services"
        sub="High-volume RPC calls"
        labelSize={23}
        at={cue(3, 1.2)}
      />

      <Chip x={960} y={805} text="REST at public edge · gRPC between internal services" tone="teal" size={23} at={cue(3, 1.8)} />
    </>
  );
};

// 11. Mistake 1: never renumber an existing Protobuf field tag; mark removed numbers reserved.
const MistakeRenumber: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={275} text="Field tags are the binary keys on the wire" tone="amber" size={23} at={cue(2, 0.1)} />
      <Link from={[820, 535]} to={[1100, 535]} at={cue(4, 0.1)} tone="green" arrow />

      <Card
        x={490}
        y={535}
        w={660}
        h={250}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="order_id = 1 → = 4"
        sub="Breaks every deployed client immediately"
        labelSize={25}
        at={cue(1, 0.1)}
        strikeAt={cue(3, 1.4)}
        alertAt={cue(3, 2.0)}
        badge={{ kind: 'x', at: cue(3, 2.3) }}
      />
      <Card
        x={1430}
        y={535}
        w={660}
        h={250}
        tone="green"
        icon={Check}
        label="reserved 1;"
        sub="Retire removed numbers safely"
        labelSize={26}
        at={cue(4, 0.2)}
        badge={{ kind: 'check', at: cue(4, 1.5) }}
      />
    </>
  );
};

// 12. Mistakes 2 & 3: keep public 3rd-party APIs JSON and use Layer 7 load balancing for HTTP/2.
const MistakesPublicAndL7: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[800, 405]} to={[1040, 405]} at={cue(1, 0.2)} tone="green" arrow />
      <Link from={[660, 680]} to={[920, 680]} at={cue(2, 0.5)} tone="teal" arrow label="Ch. 7 fix" />

      <Card
        x={490}
        y={405}
        w={620}
        h={175}
        variant="outline"
        tone="amber"
        icon={TriangleAlert}
        label="gRPC for public 3rd-party API"
        sub="Hard for external partners to inspect"
        labelSize={22}
        at={cue(0, 0.1)}
        strikeAt={cue(0, 1.8)}
        badge={{ kind: 'x', at: cue(0, 2.1) }}
      />
      <Card
        x={1400}
        y={405}
        w={720}
        h={175}
        tone="green"
        icon={Check}
        label="Plain JSON over HTTPS"
        sub="Partners test with curl in 10 seconds"
        labelSize={23}
        at={cue(1, 0.4)}
        badge={{ kind: 'check', at: cue(1, 2.0) }}
      />

      <Card
        x={410}
        y={680}
        w={500}
        h={190}
        variant="outline"
        tone="red"
        icon={Network}
        label="1 HTTP/2 TCP link"
        sub="Connection balancer pins 1 server"
        labelSize={22}
        at={cue(3, 0.2)}
        alertAt={cue(4, 1.2)}
        badge={{ kind: 'x', at: cue(4, 1.5) }}
      />
      <Card
        x={1340}
        y={680}
        w={840}
        h={190}
        tone="teal"
        icon={Layers}
        label="Layer 7 load balancing"
        sub="Distributes multiplexed gRPC calls across servers"
        labelSize={24}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(2, 1.5) }}
      />
    </>
  );
};

// 13. Close: recap, then lesson 4.4 (GraphQL).
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'gRPC combines binary Protocol Buffers with HTTP/2',
    '.proto contracts generate typed clients across languages',
    'REST for public browser APIs · gRPC for internal backend calls',
  ];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.2 + i * 0.65), 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 220,
              top: 295 + i * 100,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 26,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            <span
              style={{
                width: 46,
                height: 46,
                borderRadius: 46,
                background: theme.tones.green,
                color: '#04131a',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Check size={28} strokeWidth={3.2} />
            </span>
            {r}
          </div>
        );
      })}
      <Card
        x={960}
        y={735}
        w={1100}
        h={140}
        variant="outline"
        icon={ArrowRight}
        label="Next · 4.4 GraphQL"
        labelSize={26}
        at={cue(1, 0.2)}
      />
      <Label x={960} y={895} size={26} font="mono" tone="slate" at={cue(2, 0.4)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: .proto binary Protobuf contract flowing over HTTP/2 streaming. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1500, 440]} to={[1500, 610]} at={-1} tone="green" arrow />
    <Card x={1500} y={355} w={540} h={165} tone="teal" icon={FileCode} label="order.proto · Protobuf" sub="Binary tags 1 · 2 · 3" labelSize={24} at={-1} />
    <Card x={1500} y={695} w={540} h={185} tone="cyan" icon={Zap} label="HTTP/2 Streaming" sub="Unary · Server · Client · Bi-di" labelSize={25} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 4.3', title: 'RPC and ==gRPC==', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 17.0 },
  { Scene: RestVsGrpcRoles, still: 12.8 },
  { Scene: WhatIsRpcAndGrpc, still: 14.5 },
  { Scene: ProtobufBinary, still: 14.8 },
  { Scene: ProtoContract, still: 13.2 },
  { Scene: GeneratedCode, still: 11.2 },
  { Scene: Http2Transport, still: 12.1 },
  { Scene: FourCallPatterns, still: 17.8 },
  { Scene: RestVsGrpcTable, still: 18.0 },
  { Scene: MythVsFact, still: 17.2 },
  { Scene: MistakeRenumber, still: 16.0 },
  { Scene: MistakesPublicAndL7, still: 20.8 },
  { Scene: Close, still: 13.8 },
];
