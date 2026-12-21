// Scenes for lesson 12.4, "API gateways". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Ban,
  Check,
  Code2,
  Gauge,
  Globe,
  KeyRound,
  Layers,
  Lock,
  Monitor,
  Package,
  RefreshCw,
  Route,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Zap,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: Direct microservice exposure forces clients to track hostnames and teams to duplicate edge plumbing.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[520, 520]} to={[815, 360]} at={cue(0, 0.3)} tone="red" dashed arrow />
      <Link from={[520, 520]} to={[815, 520]} at={cue(0, 0.5)} tone="red" dashed arrow />
      <Link from={[520, 520]} to={[815, 680]} at={cue(1, 0.1)} tone="red" dashed arrow />

      <Card x={335} y={520} w={370} h={195} variant="outline" tone="blue" icon={Globe} label="Web & mobile" sub="Tracks dozens of hosts" labelSize={22} at={cue(0, 0.1)} />
      <Card x={1010} y={360} w={390} h={130} variant="outline" tone="amber" icon={Server} label="Catalog & reviews" sub="Own JWT + rate limit" labelSize={20} at={cue(0, 0.4)} />
      <Card x={1010} y={520} w={390} h={130} variant="outline" tone="amber" icon={ShoppingCart} label="Checkout service" sub="Own JWT + CORS + TLS" labelSize={20} at={cue(0, 0.6)} />
      <Card x={1010} y={680} w={390} h={130} variant="outline" tone="amber" icon={Package} label="Shipping service" sub="Own logging + auth" labelSize={20} at={cue(1, 0.1)} />
      <Card
        x={1575}
        y={520}
        w={430}
        h={220}
        tone="red"
        icon={ShieldAlert}
        label="Edge chaos"
        sub="Breakages on refactor + duplicated code in Go, Node, Python"
        labelSize={22}
        at={cue(2, 0.1)}
        alertAt={cue(3, 0.2)}
        badge={{ kind: 'x', at: cue(3, 0.4) }}
      />
    </>
  );
};

// 2. What an API gateway is: Layer 7 reverse proxy (Envoy, Kong, AWS API Gateway, Traefik) -> one front door.
const WhatGatewayIs: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[465, 505]} to={[735, 505]} at={cue(0, 0.3)} tone="blue" arrow label="HTTPS" packetEvery={20} packetDur={14} />
      <Link from={[1195, 505]} to={[1425, 505]} at={cue(2, 0.2)} tone="green" arrow label="Clean traffic" packetEvery={20} packetDur={14} />

      <Card x={295} y={505} w={340} h={185} variant="outline" tone="blue" icon={Globe} label="Clients" sub="One public URL" labelSize={22} at={cue(0, 0.1)} />
      <Card x={965} y={505} w={460} h={215} tone="teal" icon={Shield} label="API gateway (L7 proxy)" sub="Envoy · Kong · AWS · Traefik" labelSize={23} at={cue(0, 0.4)} />
      <Card
        x={1620}
        y={505}
        w={390}
        h={185}
        variant="outline"
        tone="green"
        icon={Layers}
        label="Microservices"
        sub="Catalog · Checkout · Shipping"
        labelSize={22}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(3, 0.1) }}
      />
      <Chip x={960} y={795} text="Cross-cutting concerns handled once at the edge" tone="teal" at={cue(3, 0.2)} />
    </>
  );
};

// 3. Jobs 1 & 2: Path routing & rewriting + perimeter authentication.
const JobsRoutingAuth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        5 cross-cutting jobs · Edge routing & security
      </Label>
      <Card
        x={530}
        y={545}
        w={640}
        h={290}
        variant="outline"
        tone="blue"
        icon={Route}
        label="1. Path routing & rewriting"
        sub="/api/v1/orders → order-service.internal:8080 (backend refactors stay hidden)"
        labelSize={24}
        at={cue(1, 0.1)}
      />
      <Card
        x={1390}
        y={545}
        w={640}
        h={290}
        variant="outline"
        tone="teal"
        icon={KeyRound}
        label="2. Perimeter authentication"
        sub="Validate JWT signatures & API keys once before internal networks"
        labelSize={24}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.7) }}
      />
    </>
  );
};

// 4. Jobs 3, 4 & 5: Rate limiting, protocol translation, response aggregation.
const JobsLimitsTranslationAgg: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={380}
        y={530}
        w={470}
        h={275}
        variant="outline"
        tone="amber"
        icon={Gauge}
        label="3. Rate limiting"
        sub="Runs distributed Redis limiter uniformly (lesson 12.3)"
        labelSize={23}
        at={cue(0, 0.1)}
      />
      <Card
        x={960}
        y={530}
        w={470}
        h={275}
        variant="outline"
        tone="teal"
        icon={Zap}
        label="4. Protocol translation"
        sub="Public REST/JSON → fast internal gRPC/Protobuf"
        labelSize={23}
        at={cue(2, 0.1)}
      />
      <Card
        x={1540}
        y={530}
        w={470}
        h={275}
        variant="outline"
        tone="green"
        icon={Layers}
        label="5. Response aggregation"
        sub="Combine multiple internal replies into one payload"
        labelSize={23}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.6) }}
      />
    </>
  );
};

// 5. Sequence part 1: Web App -> Envoy -> verify JWT & Redis rate limit (or 401/429).
const CheckoutEdgeChecks: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[480, 445]} to={[765, 445]} at={cue(1, 0.1)} tone="blue" arrow label="JSON + JWT" packetAt={cue(1, 0.2)} packetDur={14} />
      <Link from={[1185, 445]} to={[1420, 445]} at={cue(2, 0.1)} tone="green" arrow label="Valid" />
      <Link from={[975, 545]} to={[975, 675]} at={cue(3, 0.1)} tone="red" dashed arrow />

      <Card x={305} y={445} w={350} h={175} variant="outline" tone="blue" icon={Globe} label="BookShelf web app" sub="POST /api/v1/orders" labelSize={21} at={cue(0, 0.1)} />
      <Card x={975} y={445} w={420} h={195} tone="teal" icon={ShieldCheck} label="API gateway · Envoy" sub="Verify JWT + Redis limit" labelSize={22} at={cue(2, 0.0)} />
      <Card x={1605} y={445} w={370} h={175} variant="outline" tone="green" icon={Check} label="Pass inward" sub="Authorized & in quota" labelSize={22} at={cue(2, 0.4)} badge={{ kind: 'check', at: cue(2, 0.7) }} />
      <Card x={975} y={765} w={540} h={145} variant="outline" tone="red" icon={Ban} label="401 Invalid JWT · 429 Over quota" sub="Stopped right at the edge" labelSize={21} at={cue(3, 0.2)} badge={{ kind: 'x', at: cue(3, 0.6) }} />
    </>
  );
};

// 6. Sequence part 2: Envoy -> gRPC Order -> gRPC Inventory -> 201 Created JSON.
const CheckoutInternalGrpc: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[475, 465]} to={[745, 465]} at={cue(0, 0.2)} tone="teal" arrow label="gRPC CreateOrder" packetAt={cue(0, 0.3)} packetDur={14} />
      <Link from={[1165, 465]} to={[1425, 465]} at={cue(1, 0.1)} tone="blue" arrow label="ReserveStock" packetAt={cue(1, 0.2)} packetDur={14} />

      <Card x={295} y={465} w={360} h={185} tone="teal" icon={Shield} label="Envoy gateway" sub="JSON ↔ Protobuf" labelSize={22} at={cue(0, 0.1)} />
      <Card x={955} y={465} w={420} h={185} variant="outline" tone="green" icon={ShoppingCart} label="Order service" sub="Internal gRPC (HTTP/2)" labelSize={22} at={cue(0, 0.5)} />
      <Card x={1615} y={465} w={380} h={185} variant="outline" tone="blue" icon={Package} label="Inventory service" sub="Private network" labelSize={22} at={cue(1, 0.2)} />
      <Chip x={960} y={760} icon={Check} text="OrderResponse (Protobuf) → 201 Created (JSON) to browser" tone="green" at={cue(2, 0.1)} />
    </>
  );
};

// 7. Envoy route YAML configuration card.
const EnvoyRouteConfig: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const boxO = ease(frame, cue(0, 0.1), 10);
  const l1 = ease(frame, cue(1, 0.1), 10);
  const l2 = ease(frame, cue(2, 0.1), 10);
  const l3 = ease(frame, cue(3, 0.1), 10);
  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 340,
          top: 280,
          width: 1240,
          borderRadius: 22,
          border: `2.5px solid ${theme.tones.teal}`,
          background: `color-mix(in srgb, ${theme.tones.teal} 7%, #050708)`,
          padding: '28px 42px',
          fontFamily: FONT.mono,
          fontSize: 25,
          lineHeight: 1.58,
          color: '#e2e8f0',
          opacity: boxO,
          boxShadow: `0 0 28px ${alpha(theme.tones.teal, 18)}`,
        }}
      >
        <div style={{ color: theme.tones.teal, fontWeight: 700, fontFamily: FONT.sans, fontSize: 19, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 10 }}>
          <Code2 size={19} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 10 }} />
          conf/envoy-routes.yaml
        </div>
        <div>- match: &#123; prefix: <span style={{ color: theme.tones.green }}>&quot;/api/v1/orders&quot;</span> &#125;</div>
        <div style={{ paddingLeft: 24, opacity: l1 }}>
          route: &#123; cluster: <span style={{ color: theme.tones.blue }}>order_service_cluster</span>, timeout: <span style={{ color: theme.tones.amber }}>3s</span> &#125;
        </div>
        <div style={{ paddingLeft: 24, opacity: l2 }}>
          retry_policy: &#123; retry_on: &quot;5xx&quot;, num_retries: <span style={{ color: theme.tones.amber }}>2</span> &#125;
        </div>
        <div style={{ paddingLeft: 24, opacity: l3, color: theme.tones.teal }}>
          jwt_authn: &#123; provider_name: &quot;bookshelf_auth&quot; &#125;
        </div>
      </div>
      <Chip x={960} y={815} text="Declarative edge policy without touching service code" tone="green" at={cue(3, 0.3)} />
    </>
  );
};

// 8. Backend for Frontend (BFF): Shared edge TLS/WAF/limits -> Web BFF & Mobile BFF.
const BffPattern: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[485, 515]} to={[765, 390]} at={cue(2, 0.1)} tone="blue" arrow />
      <Link from={[485, 515]} to={[765, 650]} at={cue(2, 0.3)} tone="teal" arrow />
      <Link from={[1205, 390]} to={[1445, 515]} at={cue(3, 0.1)} tone="green" arrow />
      <Link from={[1205, 650]} to={[1445, 515]} at={cue(3, 0.1)} tone="green" arrow />

      <Card x={305} y={515} w={360} h={185} variant="outline" tone="slate" icon={Shield} label="Shared edge" sub="TLS · WAF · Coarse limits" labelSize={22} at={cue(3, 0.2)} />
      <Card x={985} y={390} w={440} h={175} variant="outline" tone="blue" icon={Monitor} label="Web BFF" sub="Rich desktop tables" labelSize={23} at={cue(2, 0.2)} />
      <Card x={985} y={650} w={440} h={175} tone="teal" icon={Smartphone} label="Mobile BFF" sub="Compact iOS & Android payloads" labelSize={23} at={cue(2, 0.4)} />
      <Card x={1635} y={515} w={380} h={185} variant="outline" tone="green" icon={Layers} label="Domain services" sub="Focused backend APIs" labelSize={22} at={cue(0, 0.1)} badge={{ kind: 'check', at: cue(4, 0.1) }} />
    </>
  );
};

// 9. Myth vs fact: Keep domain business logic out of the API gateway.
const MythBusinessLogic: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={355}
        w={1040}
        h={100}
        variant="outline"
        tone="slate"
        label="“Put pricing, discounts, and order rules inside the API gateway”"
        labelSize={22}
        at={cue(0, 0.3)}
        strikeAt={cue(2, 0.1)}
      />
      <Card
        x={540}
        y={625}
        w={640}
        h={230}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="Monolithic bottleneck"
        sub="Untestable, tightly coupled · Every team fights over edits"
        labelSize={24}
        at={cue(2, 0.2)}
        badge={{ kind: 'x', at: cue(2, 0.7) }}
      />
      <Card
        x={1380}
        y={625}
        w={640}
        h={230}
        tone="green"
        icon={ShieldCheck}
        label="Infrastructure only"
        sub="Routing · Auth · Rate limiting · Telemetry"
        labelSize={24}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(3, 0.6) }}
      />
    </>
  );
};

// 10. Mistakes 1 & 2: Domain logic in gateway & single un-replicated gateway.
const MistakesLogicAndSpof: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={530}
        y={530}
        w={640}
        h={300}
        variant="outline"
        tone="red"
        icon={Lock}
        label="Mistake 1: Domain logic"
        sub="Keep discounts, inventory checks & checkout inside domain services"
        labelSize={24}
        at={cue(1, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.2) }}
      />
      <Card
        x={1390}
        y={530}
        w={640}
        h={300}
        variant="outline"
        tone="red"
        icon={Server}
        label="Mistake 2: Single gateway"
        sub="Deploy statelessly across multiple availability zones"
        labelSize={24}
        at={cue(3, 0.1)}
        badge={{ kind: 'x', at: cue(4, 0.2) }}
      />
    </>
  );
};

// 11. Mistake 3: Blindly retrying non-idempotent POST /orders on 504 timeout.
const MistakeBlindRetries: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        Mistake 3 · Blind POST retries
      </Label>
      <Link from={[530, 540]} to={[765, 540]} at={cue(1, 0.1)} tone="amber" arrow label="Retry" packetAt={cue(1, 0.2)} packetDur={14} />
      <Link from={[1185, 540]} to={[1405, 540]} at={cue(3, 0.1)} tone="red" arrow />

      <Card x={345} y={540} w={370} h={185} variant="outline" tone="amber" icon={RefreshCw} label="504 Timeout" sub="Gateway retry rule" labelSize={22} at={cue(1, 0.0)} />
      <Card x={975} y={540} w={420} h={185} variant="outline" tone="red" icon={ShoppingCart} label="POST /orders" sub="No idempotency key" labelSize={22} at={cue(2, 0.1)} />
      <Card
        x={1595}
        y={540}
        w={390}
        h={185}
        tone="red"
        icon={ShieldAlert}
        label="Double charges!"
        sub="Solved in Chapter 13"
        labelSize={22}
        at={cue(3, 0.1)}
        alertAt={cue(3, 0.4)}
        badge={{ kind: 'x', at: cue(3, 0.6) }}
      />
    </>
  );
};

// 12. Close: Chapter 12 done -> Chapter 13 (13.1 Network uncertainty and timeouts).
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'One public front door for routing, auth, limits & translation',
    'Use Web & Mobile BFFs when payloads diverge',
    'Deploy across zones · Keep domain logic out',
  ];
  return (
    <>
      {recap.map((r, i) => {
        const o = ease(frame, cue(0, 0.1) + i * 14, 10);
        return (
          <div
            key={r}
            style={{
              position: 'absolute',
              left: 330,
              top: 325 + i * 92,
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: o,
              transform: `translateX(${(1 - o) * -30}px)`,
              fontWeight: 700,
              fontSize: 30,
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
      <Card x={960} y={785} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 13.1 Network uncertainty and timeouts" labelSize={26} at={cue(2, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(3, 0.1)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: Web/Mobile -> API Gateway · Envoy (JWT · 429 · gRPC) -> Order & Inventory. */
const ThumbArt: FC = () => {
  return (
    <>
      <Link from={[1490, 625]} to={[1570, 500]} at={-1} tone="green" arrow />
      <Link from={[1490, 625]} to={[1570, 750]} at={-1} tone="blue" arrow />
      <Card x={1330} y={625} w={320} h={175} tone="teal" icon={Shield} label="API gateway · Envoy" sub="JWT · 429 · gRPC" labelSize={19} at={-1} />
      <Card x={1720} y={500} w={300} h={145} variant="outline" tone="green" icon={ShoppingCart} label="Order service" sub="Internal gRPC" labelSize={19} at={-1} badge={{ kind: 'check', at: -1 }} />
      <Card x={1720} y={750} w={300} h={145} variant="outline" tone="blue" icon={Package} label="Inventory" sub="Private network" labelSize={19} at={-1} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 12.4', title: '==API== gateways', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 17.5 },
  { Scene: WhatGatewayIs, still: 15.0 },
  { Scene: JobsRoutingAuth, still: 15.5 },
  { Scene: JobsLimitsTranslationAgg, still: 16.8 },
  { Scene: CheckoutEdgeChecks, still: 18.4 },
  { Scene: CheckoutInternalGrpc, still: 16.2 },
  { Scene: EnvoyRouteConfig, still: 13.4 },
  { Scene: BffPattern, still: 15.8 },
  { Scene: MythBusinessLogic, still: 15.4 },
  { Scene: MistakesLogicAndSpof, still: 15.4 },
  { Scene: MistakeBlindRetries, still: 13.3 },
  { Scene: Close, still: 14.6 },
];
