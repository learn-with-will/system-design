// Scenes for lesson 4.1, "REST and HTTP semantics". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  AlertCircle,
  ArrowRight,
  Check,
  Database,
  FileText,
  Globe,
  Lock,
  Monitor,
  Network,
  RefreshCw,
  Server,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  TriangleAlert,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, FONT, Label, Link, alpha, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: ad-hoc endpoints break browser prefetching and monitoring.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[465, 420]} to={[645, 530]} at={cue(0, 0.6)} tone="cyan" arrow packetAt={cue(0, 0.8)} packetDur={16} />
      <Link from={[465, 640]} to={[645, 530]} at={cue(0, 1.2)} tone="cyan" arrow packetAt={cue(0, 1.4)} packetDur={16} />
      <Link from={[995, 505]} to={[1125, 410]} at={cue(1, 0.2)} tone="red" arrow />
      <Link from={[995, 555]} to={[1125, 650]} at={cue(1, 1.6)} tone="red" arrow />

      <Card x={300} y={420} w={330} h={150} tone="cyan" icon={Monitor} label="Web storefront" labelSize={22} at={cue(0, 0.1)} />
      <Card x={300} y={640} w={330} h={150} tone="cyan" icon={Smartphone} label="Mobile app" labelSize={22} at={cue(0, 0.8)} />
      <Card x={820} y={530} w={340} h={165} tone="teal" icon={Server} label="BookShelf API" sub="Ad-hoc endpoints" labelSize={23} at={cue(0, 0.4)} />

      <Card
        x={1440}
        y={410}
        w={620}
        h={155}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="GET /deleteBook?id=42"
        sub="Browsers prefetch deletes"
        labelSize={22}
        at={cue(1, 0.2)}
        strikeAt={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.4) }}
      />
      <Card
        x={1440}
        y={650}
        w={620}
        h={155}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label='200 OK · {"error": "failed"}'
        sub="Monitoring misses outages"
        labelSize={21}
        at={cue(1, 1.8)}
        strikeAt={cue(2, 1.3)}
        badge={{ kind: 'x', at: cue(2, 1.6) }}
      />
    </>
  );
};

// 2. What REST is: RFC 9110 conventions over HTTP.
const WhatIsRest: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[795, 470]} to={[1115, 325]} at={cue(3, 0.1)} tone="cyan" arrow packetAt={cue(3, 0.3)} packetDur={16} />
      <Link from={[795, 470]} to={[1115, 480]} at={cue(3, 0.6)} tone="green" arrow packetAt={cue(3, 0.8)} packetDur={16} />
      <Link from={[795, 470]} to={[1115, 635]} at={cue(3, 1.1)} tone="blue" arrow packetAt={cue(3, 1.3)} packetDur={16} />

      <Card
        x={495}
        y={470}
        w={590}
        h={205}
        tone="teal"
        icon={Globe}
        label="REST over HTTP"
        sub="RFC 9110 · Representational State Transfer"
        labelSize={25}
        at={cue(0, 0.2)}
      />

      <Card x={1405} y={325} w={570} h={130} tone="cyan" icon={Monitor} label="Browsers" sub="Know what is safe to prefetch" labelSize={22} at={cue(3, 0.1)} />
      <Card x={1405} y={480} w={570} h={130} tone="green" icon={Database} label="Caches" sub="Know what is safe to store" labelSize={22} at={cue(3, 0.6)} />
      <Card x={1405} y={635} w={570} h={130} tone="blue" icon={Network} label="Proxies" sub="Know what is safe to retry" labelSize={22} at={cue(3, 1.1)} />

      <Chip x={420} y={820} text="Addressable resources" tone="teal" size={23} at={cue(2, 0.2)} />
      <Chip x={960} y={820} text="Stable URLs" tone="cyan" size={23} at={cue(2, 1.4)} />
      <Chip x={1500} y={820} text="Standard methods & codes" tone="green" size={23} at={cue(1, 0.2)} />
    </>
  );
};

// 3. Plural nouns in the URL, HTTP method expresses the action.
const PluralNouns: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={520} y={290} caps size={22} tone="red" at={cue(2, 0.1)}>
        Verb URLs (avoid)
      </Label>
      <Label x={1360} y={290} caps size={22} tone="green" at={cue(1, 0.1)}>
        Plural nouns + HTTP method
      </Label>

      <Link from={[815, 445]} to={[1025, 445]} at={cue(2, 0.4)} tone="green" arrow />
      <Link from={[815, 685]} to={[1025, 685]} at={cue(2, 0.8)} tone="green" arrow />

      <Card
        x={520}
        y={445}
        w={580}
        h={165}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="/getBooks"
        sub="Action belongs in HTTP method"
        labelSize={24}
        at={cue(2, 0.1)}
        strikeAt={cue(2, 0.8)}
        badge={{ kind: 'x', at: cue(2, 1.0) }}
      />
      <Card
        x={520}
        y={685}
        w={580}
        h={165}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="/createOrder"
        sub="Ad-hoc verb endpoint"
        labelSize={24}
        at={cue(2, 0.4)}
        strikeAt={cue(2, 1.1)}
        badge={{ kind: 'x', at: cue(2, 1.3) }}
      />

      <Card
        x={1360}
        y={445}
        w={660}
        h={165}
        tone="green"
        icon={Check}
        label="GET /api/v1/books"
        sub="Plural resource · HTTP GET reads"
        labelSize={23}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(1, 1.1) }}
      />
      <Card
        x={1360}
        y={685}
        w={660}
        h={165}
        tone="teal"
        icon={Check}
        label="POST /api/v1/users/482/orders"
        sub="Plural nouns · HTTP POST creates"
        labelSize={22}
        at={cue(1, 0.9)}
        badge={{ kind: 'check', at: cue(1, 1.8) }}
      />
    </>
  );
};

// 4. Safe vs idempotent guarantees under RFC 9110.
const SafeVsIdempotent: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={295} text="RFC 9110 · Infrastructure guarantees" tone="teal" icon={ShieldCheck} size={23} at={cue(0, 0.2)} />

      <Card
        x={560}
        y={540}
        w={690}
        h={260}
        tone="cyan"
        icon={ShieldCheck}
        label="Safe method"
        sub="Does not change server state · Clients & crawlers call freely"
        labelSize={26}
        at={cue(1, 0.2)}
      />
      <Card
        x={1360}
        y={540}
        w={690}
        h={260}
        tone="teal"
        icon={RefreshCw}
        label="Idempotent"
        sub="Sent 1× or 10× → exact same final server state"
        labelSize={26}
        at={cue(2, 0.2)}
      />

      <Chip x={560} y={765} text="No server side effects" tone="cyan" size={22} at={cue(1, 2.0)} />
      <Chip x={1360} y={765} text="Same final state on retry" tone="teal" size={22} at={cue(2, 2.0)} />
    </>
  );
};

// 5. The five core HTTP methods table.
const MethodTable: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const rows = [
    { method: 'GET', safe: 'Yes', idem: 'Yes', action: 'Read book #42 or list orders', code: '200 OK', safeTone: 'green', idemTone: 'green', at: cue(0, 0.2) },
    { method: 'POST', safe: 'No', idem: 'No', action: 'Create a new order', code: '201 Created', safeTone: 'red', idemTone: 'red', at: cue(2, 0.2) },
    { method: 'PUT', safe: 'No', idem: 'Yes', action: "Replace a book's full record", code: '200 OK / 204', safeTone: 'amber', idemTone: 'green', at: cue(1, 0.1) },
    { method: 'PATCH', safe: 'No', idem: 'Not guaranteed', action: 'Apply a partial update', code: '200 OK', safeTone: 'amber', idemTone: 'amber', at: cue(1, 2.4) },
    { method: 'DELETE', safe: 'No', idem: 'Yes', action: 'Remove a review', code: '200 OK / 204', safeTone: 'amber', idemTone: 'green', at: cue(1, 1.1) },
  ] as const;

  const headerO = ease(frame, cue(0, 0), 10);
  const cols = [150, 170, 260, 560, 280];
  const cell = (w: number, text: string, color: string, mono = false, bold = false) => (
    <div
      style={{
        width: w,
        fontFamily: mono ? FONT.mono : FONT.sans,
        fontWeight: bold ? 700 : 500,
        fontSize: mono ? 24 : 23,
        color,
        paddingRight: 16,
        boxSizing: 'border-box',
      }}
    >
      {text}
    </div>
  );

  return (
    <>
      <div
        style={{
          position: 'absolute',
          left: 220,
          top: 265,
          width: 1480,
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
        <div style={{ width: cols[0] }}>Method</div>
        <div style={{ width: cols[1] }}>Safe?</div>
        <div style={{ width: cols[2] }}>Idempotent?</div>
        <div style={{ width: cols[3] }}>BookShelf action</div>
        <div style={{ width: cols[4] }}>Success code</div>
      </div>

      {rows.map((r, i) => {
        const o = ease(frame, r.at, 10);
        const y = 315 + i * 112;
        const accent = r.method === 'POST' ? theme.tones.red : r.method === 'PATCH' ? theme.tones.amber : theme.tones.teal;
        return (
          <div
            key={r.method}
            style={{
              position: 'absolute',
              left: 220,
              top: y,
              width: 1480,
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
            {cell(cols[0], r.method, accent, true, true)}
            {cell(cols[1], r.safe, theme.tones[r.safeTone], false, true)}
            {cell(cols[2], r.idem, theme.tones[r.idemTone], false, true)}
            {cell(cols[3], r.action, '#e2e8f0')}
            {cell(cols[4], r.code, theme.tones.cyan, true, true)}
          </div>
        );
      })}
    </>
  );
};

// 6. DELETE repeats cleanly vs POST doubles orders.
const DeleteVsPost: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link
        from={[745, 390]}
        to={[1025, 390]}
        at={cue(0, 1.3)}
        tone="green"
        arrow
        label="Idempotent"
        packetAt={cue(0, 1.5)}
        packetDur={16}
      />
      <Link
        from={[745, 635]}
        to={[1025, 635]}
        at={cue(1, 1.3)}
        tone="red"
        arrow
        label="Not idempotent"
        packetAt={cue(1, 1.5)}
        packetDur={16}
      />

      <Card
        x={470}
        y={390}
        w={540}
        h={155}
        variant="outline"
        tone="green"
        icon={RefreshCw}
        label="DELETE review #7 (2×)"
        sub="Called twice in a row"
        labelSize={23}
        at={cue(0, 0.1)}
      />
      <Card
        x={1355}
        y={390}
        w={650}
        h={155}
        tone="green"
        icon={Check}
        label="Review #7 stays gone"
        sub="Identical final state"
        labelSize={23}
        at={cue(0, 1.7)}
        badge={{ kind: 'check', at: cue(0, 2.5) }}
      />

      <Card
        x={470}
        y={635}
        w={540}
        h={155}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="POST /api/v1/orders (2×)"
        sub="Retried after timeout"
        labelSize={22}
        at={cue(1, 0.1)}
      />
      <Card
        x={1355}
        y={635}
        w={650}
        h={155}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="2 orders · charged twice"
        sub="Duplicate creation & payment"
        labelSize={23}
        at={cue(1, 1.7)}
        alertAt={cue(1, 2.5)}
        badge={{ kind: 'x', at: cue(1, 2.9) }}
      />

      <Chip x={960} y={830} text="Chapter 13 · Idempotency keys make POST retries safe" tone="teal" icon={Lock} size={23} at={cue(2, 0.2)} />
    </>
  );
};

// 7. The PATCH myth: setting price is idempotent, appending/incrementing is not.
const PatchMyth: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={21} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={355}
        w={800}
        h={120}
        variant="outline"
        tone="slate"
        label="“PATCH is always idempotent”"
        labelSize={25}
        at={cue(0, 0.3)}
        strikeAt={cue(1, 0.0)}
      />

      <Card
        x={540}
        y={605}
        w={660}
        h={205}
        tone="green"
        icon={Check}
        label="price_cents = 1999"
        sub="Same result every call · Idempotent"
        labelSize={24}
        at={cue(1, 0.3)}
        badge={{ kind: 'check', at: cue(1, 1.8) }}
      />
      <Card
        x={1380}
        y={605}
        w={660}
        h={205}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="Append tag / +1 counter"
        sub="Changes state every call · Not idempotent"
        labelSize={24}
        at={cue(2, 0.2)}
        badge={{ kind: 'x', at: cue(2, 1.8) }}
      />

      <Chip x={960} y={825} text="RFC 9110 · PATCH is not guaranteed idempotent" tone="amber" size={23} at={cue(3, 0.2)} />
    </>
  );
};

// 8. HTTP status code families (2xx, 3xx, 4xx, 5xx).
const StatusCodeFamilies: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Chip x={960} y={275} text="Shared language · Clients · Caches · Alerts" tone="teal" size={22} at={cue(0, 0.2)} />

      <Card
        x={540}
        y={455}
        w={720}
        h={215}
        tone="green"
        icon={Check}
        label="2xx · Success"
        sub="200 OK · 201 Created · 204 No Content"
        labelSize={25}
        at={cue(1, 0.1)}
      />
      <Card
        x={1380}
        y={455}
        w={720}
        h={215}
        tone="cyan"
        icon={ArrowRight}
        label="3xx · Redirect"
        sub="301 Moved · 302 Found · 304 Not Modified"
        labelSize={25}
        at={cue(1, 1.8)}
      />
      <Card
        x={540}
        y={725}
        w={720}
        h={215}
        variant="outline"
        tone="amber"
        icon={TriangleAlert}
        label="4xx · Client error"
        sub="400 · 401 · 403 · 404 · 409 · 429 · Do not blindly retry"
        labelSize={25}
        at={cue(2, 0.1)}
      />
      <Card
        x={1380}
        y={725}
        w={720}
        h={215}
        variant="outline"
        tone="red"
        icon={Server}
        label="5xx · Server error"
        sub="500 · 502 · 503 · 504 · Often retryable"
        labelSize={25}
        at={cue(3, 0.1)}
      />
    </>
  );
};

// 9. Try it: creating an order returns 201 Created + Location header.
const CreateOrderFlow: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[440, 380]} to={[440, 810]} at={cue(0, 0.1)} tone="cyan" dashed width={3} />
      <Link from={[1480, 380]} to={[1480, 810]} at={cue(0, 0.1)} tone="teal" dashed width={3} />

      <Card x={440} y={320} w={320} h={115} tone="cyan" icon={Monitor} label="Client" sub="Web / mobile app" labelSize={22} at={cue(0, 0)} />
      <Card x={1480} y={320} w={360} h={115} tone="teal" icon={Server} label="BookShelf API" sub="api.bookshelf.example" labelSize={21} at={cue(0, 0.2)} />

      <Link
        from={[460, 485]}
        to={[1460, 485]}
        at={cue(1, 0.2)}
        tone="cyan"
        arrow
        label="POST /api/v1/users/usr_482/orders"
        packetAt={cue(1, 0.4)}
        packetDur={18}
      />
      <Chip x={960} y={560} text="bk_42 · quantity 2 · USD" tone="slate" size={20} at={cue(1, 1.4)} />

      <Link
        from={[1460, 685]}
        to={[460, 685]}
        at={cue(2, 0.2)}
        tone="green"
        dashed
        arrow
        label="201 Created · ord_9912 (total_cents: 3800)"
        packetAt={cue(2, 0.4)}
        packetDur={18}
      />
      <Chip x={960} y={810} text="Location: /api/v1/users/usr_482/orders/ord_9912" tone="green" icon={Check} size={22} at={cue(2, 1.8)} />
    </>
  );
};

// 10. Try it: clear 4xx errors and resulting guarantees.
const ClearErrorsAndResult: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[765, 385]} to={[1035, 385]} at={cue(1, 0.3)} tone="amber" arrow />
      <Link from={[765, 590]} to={[1035, 590]} at={cue(1, 2.4)} tone="amber" arrow />

      <Card
        x={480}
        y={385}
        w={560}
        h={145}
        variant="outline"
        tone="slate"
        icon={TriangleAlert}
        label="Negative quantity"
        sub="Invalid request payload"
        labelSize={22}
        at={cue(1, 0.1)}
      />
      <Card
        x={1380}
        y={385}
        w={680}
        h={145}
        variant="outline"
        tone="amber"
        icon={AlertCircle}
        label="400 Bad Request"
        sub="Client mistake · fix input"
        labelSize={24}
        at={cue(1, 0.5)}
      />

      <Card
        x={480}
        y={590}
        w={560}
        h={145}
        variant="outline"
        tone="slate"
        icon={FileText}
        label="Missing bk_42"
        sub="Book ID does not exist"
        labelSize={22}
        at={cue(1, 2.2)}
      />
      <Card
        x={1380}
        y={590}
        w={680}
        h={145}
        variant="outline"
        tone="amber"
        icon={AlertCircle}
        label="404 Not Found"
        sub="Resource missing"
        labelSize={24}
        at={cue(1, 2.6)}
      />

      <Chip x={355} y={795} text="Exact URL in Location" tone="teal" size={22} at={cue(0, 0.4)} />
      <Chip x={960} y={795} text="4xx vs 5xx monitoring" tone="green" size={22} at={cue(2, 0.2)} />
      <Chip x={1565} y={795} text="Proxies never cache POST" tone="cyan" size={22} at={cue(3, 0.2)} />
    </>
  );
};

// 11. Mistakes 1 & 2: mutating via GET and returning 200 OK for errors.
const MistakesGetAndFake200: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[825, 425]} to={[1045, 425]} at={cue(2, 0.1)} tone="red" arrow />
      <Link from={[825, 705]} to={[1045, 705]} at={cue(4, 0.1)} tone="red" arrow />

      <Card
        x={505}
        y={425}
        w={630}
        h={175}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label="GET /deleteBook?id=42"
        sub="Changing data with GET"
        labelSize={22}
        at={cue(1, 0.1)}
        strikeAt={cue(1, 1.4)}
      />
      <Card
        x={1400}
        y={425}
        w={690}
        h={175}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="Bots & pre-fetchers delete data"
        sub="Follow GET links automatically"
        labelSize={22}
        at={cue(2, 0.2)}
        alertAt={cue(2, 1.2)}
        badge={{ kind: 'x', at: cue(2, 1.5) }}
      />

      <Card
        x={505}
        y={705}
        w={630}
        h={175}
        variant="outline"
        tone="red"
        icon={TriangleAlert}
        label='200 OK · {"error": "Not found"}'
        sub="Wrapping errors in 200 OK"
        labelSize={21}
        at={cue(3, 0.1)}
        strikeAt={cue(3, 1.4)}
      />
      <Card
        x={1400}
        y={705}
        w={690}
        h={175}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="Healthy alerts · cached errors"
        sub="Dashboards miss real outages"
        labelSize={22}
        at={cue(4, 0.2)}
        alertAt={cue(4, 1.2)}
        badge={{ kind: 'x', at: cue(4, 1.5) }}
      />
    </>
  );
};

// 12. Mistake 3: mixing up 401 Unauthorized and 403 Forbidden.
const Mistake401Vs403: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={540}
        y={525}
        w={680}
        h={260}
        tone="amber"
        icon={Lock}
        label="401 Unauthorized"
        sub="Reader is not signed in"
        labelSize={27}
        at={cue(1, 0.1)}
      />
      <Card
        x={1380}
        y={525}
        w={680}
        h={260}
        variant="outline"
        tone="red"
        icon={ShieldAlert}
        label="403 Forbidden"
        sub="Signed in, but lacks permission"
        labelSize={27}
        at={cue(2, 0.1)}
      />

      <Chip x={540} y={760} text="Authentication missing" tone="amber" size={23} at={cue(1, 1.8)} />
      <Chip x={1380} y={760} text="Permission denied" tone="red" size={23} at={cue(2, 1.8)} />
    </>
  );
};

// 13. Close: recap, then lesson 4.2 (Pagination and versioning).
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'REST: plural noun URLs + standard HTTP verbs',
    'RFC 9110: GET safe & idempotent · PUT & DELETE idempotent · POST neither',
    'Accurate 2xx, 4xx & 5xx codes keep clients, caches & alerts honest',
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
        label="Next · 4.2 Pagination and versioning"
        labelSize={26}
        at={cue(1, 0.2)}
      />
      <Label x={960} y={895} size={26} font="mono" tone="slate" at={cue(2, 0.2)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: plural REST endpoint returning 201 Created under RFC 9110. */
const ThumbArt: FC = () => (
  <>
    <Link from={[1500, 440]} to={[1500, 610]} at={-1} tone="green" arrow />
    <Card x={1500} y={355} w={540} h={165} tone="teal" icon={Server} label="POST /api/v1/orders" sub="Plural nouns · HTTP verb" labelSize={24} at={-1} />
    <Card x={1500} y={695} w={540} h={185} tone="green" icon={Check} label="201 Created" sub="2xx · 4xx · 5xx · RFC 9110" labelSize={26} at={-1} />
  </>
);

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 4.1', title: '==REST== and HTTP semantics', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 11.2 },
  { Scene: WhatIsRest, still: 14.8 },
  { Scene: PluralNouns, still: 11.2 },
  { Scene: SafeVsIdempotent, still: 15.8 },
  { Scene: MethodTable, still: 14.5 },
  { Scene: DeleteVsPost, still: 13.0 },
  { Scene: PatchMyth, still: 15.8 },
  { Scene: StatusCodeFamilies, still: 15.0 },
  { Scene: CreateOrderFlow, still: 11.8 },
  { Scene: ClearErrorsAndResult, still: 15.4 },
  { Scene: MistakesGetAndFake200, still: 15.2 },
  { Scene: Mistake401Vs403, still: 11.4 },
  { Scene: Close, still: 11.5 },
];
