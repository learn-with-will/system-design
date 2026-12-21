// Scenes for lesson 14.2, "The saga pattern". One entry per scene in script.md, in order.
// Timing comes from the narration: cue(i, s) is caption i's start plus s seconds.
import {
  ArrowRight,
  Ban,
  Check,
  Clock,
  CreditCard,
  Database,
  GitBranch,
  Lock,
  Package,
  RefreshCw,
  RotateCcw,
  ShoppingCart,
  TriangleAlert,
  Undo2,
  Workflow,
} from 'lucide-react';
import type { FC } from 'react';
import { Card, Chip, Label, Link, ease, useScene, useTheme, type SceneDef, type ThumbnailDef } from '@engine';

/* --------------------------------------------------------------- scenes */

// 1. Hook: Distributed lock across Orders + Inventory + external Card API vs local saga + compensating actions.
const Hook: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={525}
        w={640}
        h={300}
        variant="outline"
        tone="red"
        icon={Lock}
        label="Distributed lock across HTTP"
        sub="Orders DB + Inventory DB + External Card API · Crushes throughput"
        labelSize={23}
        at={cue(0, 0.1)}
        alertAt={cue(2, 0.2)}
        badge={{ kind: 'x', at: cue(2, 0.5) }}
      />
      <Card
        x={1385}
        y={525}
        w={640}
        h={300}
        variant="outline"
        tone="teal"
        icon={Workflow}
        label="The Saga Pattern"
        sub="Independent local transactions + compensating undo actions"
        labelSize={23}
        at={cue(3, 0.0)}
        badge={{ kind: 'check', at: cue(3, 0.5) }}
      />
    </>
  );
};

// 2. Three step types: 1. Compensatable, 2. Pivot, 3. Retryable.
const StepTypes: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[530, 520]} to={[715, 520]} at={cue(2, 0.0)} tone="blue" arrow />
      <Link from={[1165, 520]} to={[1350, 520]} at={cue(2, 0.3)} tone="teal" arrow />

      <Card
        x={330}
        y={520}
        w={400}
        h={280}
        variant="outline"
        tone="blue"
        icon={Undo2}
        label="1. Compensatable"
        sub="CreateOrder <-> CancelOrder · ReserveStock <-> ReleaseStock"
        labelSize={21}
        at={cue(1, 0.0)}
      />
      <Card
        x={940}
        y={520}
        w={450}
        h={280}
        variant="outline"
        tone="amber"
        icon={CreditCard}
        label="2. Pivot"
        sub="ChargeCard · Point of no return (go or no-go)"
        labelSize={21}
        at={cue(2, 0.0)}
      />
      <Card
        x={1570}
        y={520}
        w={440}
        h={280}
        variant="outline"
        tone="green"
        icon={RefreshCw}
        label="3. Retryable"
        sub="ConfirmOrder · ScheduleShipment (guaranteed via retries)"
        labelSize={21}
        at={cue(2, 0.4)}
        badge={{ kind: 'check', at: cue(2, 0.8) }}
      />
      <Chip x={960} y={805} text="Garcia-Molina & Salem (1987)" tone="slate" at={cue(0, 0.2)} />
    </>
  );
};

// 3. Sequence forward (steps 1-3): Orchestrator -> Orders (CreateOrder) -> Inventory (ReserveStock) -> Payments (ChargeCard DECLINED).
const SequenceForward: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[520, 515]} to={[685, 515]} at={cue(1, 0.0)} tone="blue" arrow packetAt={cue(1, 0.1)} packetDur={12} />
      <Link from={[1075, 515]} to={[1240, 515]} at={cue(2, 0.0)} tone="teal" arrow packetAt={cue(2, 0.1)} packetDur={12} />

      <Card
        x={325}
        y={515}
        w={390}
        h={235}
        variant="outline"
        tone="blue"
        icon={ShoppingCart}
        label="1. Orders: CreateOrder"
        sub="order_8842 (PENDING) · Local commit"
        labelSize={21}
        at={cue(1, 0.0)}
        badge={{ kind: 'check', at: cue(1, 0.5) }}
      />
      <Card
        x={880}
        y={515}
        w={390}
        h={235}
        variant="outline"
        tone="teal"
        icon={Package}
        label="2. Inventory: ReserveStock"
        sub="reservation_410 (qty=1) · Short TTL"
        labelSize={21}
        at={cue(2, 0.0)}
        badge={{ kind: 'check', at: cue(2, 0.5) }}
      />
      <Card
        x={1455}
        y={515}
        w={430}
        h={235}
        tone="red"
        icon={CreditCard}
        label="3. Payments: ChargeCard"
        sub="$29.99 -> DECLINED (insufficient funds)"
        labelSize={21}
        at={cue(3, 0.0)}
        alertAt={cue(3, 0.3)}
        badge={{ kind: 'x', at: cue(3, 0.5) }}
      />
      <Chip x={960} y={795} text="Each step commits locally — no cross-service locks held" tone="teal" at={cue(1, 0.3)} />
    </>
  );
};

// 4. Sequence compensate (steps 4-5): Payments DECLINED -> ReleaseStock (reservation_410) -> CancelOrder (order_8842).
const SequenceCompensate: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[515, 515]} to={[705, 515]} at={cue(1, 0.0)} tone="amber" arrow label="Compensate" packetAt={cue(1, 0.1)} packetDur={14} />
      <Link from={[1125, 515]} to={[1315, 515]} at={cue(2, 0.0)} tone="teal" arrow label="Then" packetAt={cue(2, 0.1)} packetDur={14} />

      <Card
        x={330}
        y={515}
        w={370}
        h={220}
        variant="outline"
        tone="red"
        icon={CreditCard}
        label="Pivot failed"
        sub="ChargeCard declined"
        labelSize={22}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(0, 0.5) }}
      />
      <Card
        x={915}
        y={515}
        w={420}
        h={220}
        variant="outline"
        tone="amber"
        icon={RotateCcw}
        label="4. ReleaseStock"
        sub="reservation_410 · Restores book"
        labelSize={22}
        at={cue(1, 0.1)}
        badge={{ kind: 'check', at: cue(1, 0.6) }}
      />
      <Card
        x={1525}
        y={515}
        w={420}
        h={220}
        tone="green"
        icon={Ban}
        label="5. CancelOrder"
        sub="order_8842 -> CANCELLED"
        labelSize={22}
        at={cue(2, 0.1)}
        badge={{ kind: 'check', at: cue(2, 0.6) }}
      />
      <Chip x={960} y={795} icon={Check} text="Saga finishes in a clean, consistent state" tone="green" at={cue(2, 0.5)} />
    </>
  );
};

// 5. Myth vs Fact: Compensation is a semantic undo (new forward TX), not invisible DB rollback.
const MythSemanticUndo: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Label x={960} y={265} caps size={20} tone="slate" at={cue(0, 0.1)}>
        You might think
      </Label>
      <Card
        x={960}
        y={355}
        w={1120}
        h={100}
        variant="outline"
        tone="slate"
        label="“A compensating transaction rolls back as if the write never happened”"
        labelSize={22}
        at={cue(0, 0.2)}
        strikeAt={cue(2, 0.0)}
      />
      <Card
        x={535}
        y={625}
        w={620}
        h={240}
        variant="outline"
        tone="red"
        icon={Undo2}
        label="Invisible rollback"
        sub="Local TX already committed · Others may have seen it"
        labelSize={22}
        at={cue(2, 0.1)}
        badge={{ kind: 'x', at: cue(2, 0.5) }}
      />
      <Card
        x={1385}
        y={625}
        w={620}
        h={240}
        tone="green"
        icon={Check}
        label="Semantic undo"
        sub="New forward TX (refund / CANCELLED) · Preserves full audit history"
        labelSize={22}
        at={cue(3, 0.1)}
        badge={{ kind: 'check', at: cue(4, 0.2) }}
      />
    </>
  );
};

// 6. What you give up: ACD preserved, Isolation dropped (half-finished order visible in DB).
const MissingIsolation: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card x={355} y={365} w={270} h={135} variant="outline" tone="green" icon={Check} label="Atomicity" labelSize={20} at={cue(0, 0.1)} />
      <Card x={695} y={365} w={270} h={135} variant="outline" tone="green" icon={Check} label="Consistency" labelSize={20} at={cue(0, 0.3)} />
      <Card x={1035} y={365} w={270} h={135} variant="outline" tone="green" icon={Check} label="Durability" labelSize={20} at={cue(1, 0.0)} />
      <Card x={1470} y={365} w={420} h={135} variant="outline" tone="amber" icon={TriangleAlert} label="Isolation dropped!" labelSize={21} at={cue(1, 0.3)} badge={{ kind: 'warn', at: cue(1, 0.6) }} />

      <Link from={[640, 665]} to={[1150, 665]} at={cue(2, 0.2)} tone="amber" arrow label="Half-finished row visible" packetEvery={22} packetDur={14} />
      <Card x={390} y={665} w={500} h={205} variant="outline" tone="blue" icon={Database} label="1. CreateOrder commits" sub="Order row already exists in PostgreSQL" labelSize={21} at={cue(2, 0.1)} />
      <Card x={1440} y={665} w={580} h={205} variant="outline" tone="amber" icon={CreditCard} label="Before 3. ChargeCard finishes" sub="Another request can read or edit the order" labelSize={21} at={cue(4, 0.0)} badge={{ kind: 'warn', at: cue(4, 0.3) }} />
    </>
  );
};

// 7. Semantic locks & idempotency: PENDING status, expiring RESERVED stock (10 min), idempotent handlers.
const SemanticLocks: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={355}
        y={525}
        w={490}
        h={290}
        variant="outline"
        tone="blue"
        icon={Clock}
        label="Explicit PENDING status"
        sub="Readers & jobs see the order is not finalized yet"
        labelSize={22}
        at={cue(1, 0.0)}
      />
      <Card
        x={960}
        y={525}
        w={520}
        h={290}
        variant="outline"
        tone="amber"
        icon={Lock}
        label="Expiring reservation"
        sub="status = RESERVED · expires in 10 minutes before permanent deduct"
        labelSize={22}
        at={cue(1, 0.4)}
      />
      <Card
        x={1565}
        y={525}
        w={490}
        h={290}
        variant="outline"
        tone="green"
        icon={RefreshCw}
        label="Idempotent steps"
        sub="Retries never double-refund or double-release stock"
        labelSize={22}
        at={cue(2, 0.2)}
        badge={{ kind: 'check', at: cue(3, 0.2) }}
      />
    </>
  );
};

// 8. Choreography vs Orchestration.
const ChoreographyVsOrchestration: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={525}
        w={650}
        h={320}
        variant="outline"
        tone="blue"
        icon={GitBranch}
        label="Choreography (Events)"
        sub="Services subscribe to OrderCreated · Best for 2-3 step flows · Hard to trace across 5+ services"
        labelSize={23}
        at={cue(1, 0.0)}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={320}
        variant="outline"
        tone="teal"
        icon={Workflow}
        label="Orchestration (Central)"
        sub="State machine commands steps & Catch branches · Best for multi-step checkout"
        labelSize={23}
        at={cue(3, 0.0)}
        badge={{ kind: 'check', at: cue(4, 0.3) }}
      />
    </>
  );
};

// 9. Durable workflow engine: Temporal / AWS Step Functions state machine with Catch compensation branch.
const DurableOrchestrator: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Link from={[420, 385]} to={[640, 385]} at={cue(2, 0.0)} tone="blue" arrow />
      <Link from={[1000, 385]} to={[1295, 385]} at={cue(2, 0.2)} tone="green" arrow label="Success" />
      <Link from={[820, 475]} to={[820, 595]} at={cue(3, 0.0)} tone="red" arrow label="Catch PaymentDeclined" />
      <Link from={[1010, 685]} to={[1295, 685]} at={cue(3, 0.3)} tone="amber" arrow />

      <Card x={260} y={385} w={320} h={175} variant="outline" tone="blue" icon={Package} label="ReserveStock" sub="Step 1" labelSize={21} at={cue(2, 0.0)} />
      <Card x={820} y={385} w={360} h={175} variant="outline" tone="amber" icon={CreditCard} label="ChargeCard" sub="Pivot Task" labelSize={21} at={cue(2, 0.1)} />
      <Card x={1515} y={385} w={440} h={175} tone="green" icon={Check} label="ConfirmOrder" sub="Succeed" labelSize={21} at={cue(2, 0.4)} badge={{ kind: 'check', at: cue(2, 0.7) }} />

      <Card x={820} y={685} w={380} h={175} variant="outline" tone="amber" icon={RotateCcw} label="ReleaseStock" sub="Compensate stock" labelSize={21} at={cue(3, 0.1)} />
      <Card x={1515} y={685} w={440} h={175} variant="outline" tone="red" icon={Ban} label="CancelOrder" sub="Fail: OrderCancelled" labelSize={21} at={cue(3, 0.4)} />

      <Chip x={960} y={885} icon={Database} text="Temporal or AWS Step Functions persists workflow state" tone="teal" at={cue(0, 0.2)} />
    </>
  );
};

// 10. Mistakes 1 & 2: non-idempotent ReleaseStock (+1 phantom inventory) & out-of-order CancelReservation.
const MistakesIdempotencyOrder: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={525}
        w={650}
        h={310}
        variant="outline"
        tone="red"
        icon={RefreshCw}
        label="Mistake 1: Blind +1 retry"
        sub="Duplicate ReleaseStock adds phantom inventory · Key by reservation_id once"
        labelSize={23}
        at={cue(1, 0.0)}
        badge={{ kind: 'x', at: cue(2, 0.2) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={310}
        variant="outline"
        tone="red"
        icon={Clock}
        label="Mistake 2: Out-of-order cancel"
        sub="CancelReservation arrives before ReserveStock · Record tombstone"
        labelSize={23}
        at={cue(3, 0.0)}
        badge={{ kind: 'x', at: cue(3, 0.5) }}
      />
    </>
  );
};

// 11. Mistakes 3 & 4: stuffing business rules into orchestrator & dual-write gap between Postgres and Kafka.
const MistakesLogicDualWrite: FC = () => {
  const { cue } = useScene();
  return (
    <>
      <Card
        x={535}
        y={525}
        w={650}
        h={310}
        variant="outline"
        tone="red"
        icon={Workflow}
        label="Mistake 3: Fat orchestrator"
        sub="Never calculate tax rates or inspect DB tables inside the orchestrator"
        labelSize={23}
        at={cue(0, 0.1)}
        badge={{ kind: 'x', at: cue(1, 0.2) }}
      />
      <Card
        x={1385}
        y={525}
        w={650}
        h={310}
        variant="outline"
        tone="amber"
        icon={Database}
        label="Mistake 4: Dual-write gap"
        sub="PostgreSQL commit + Kafka OrderCreated are still two separate systems"
        labelSize={23}
        at={cue(2, 0.1)}
        badge={{ kind: 'warn', at: cue(4, 0.2) }}
      />
    </>
  );
};

// 12. Close: Recap + next lesson 14.3 The transactional outbox.
const Close: FC = () => {
  const { cue, frame } = useScene();
  const theme = useTheme();
  const recap = [
    'Replace locks with local transactions & compensating actions',
    'Guard missing isolation with PENDING states & expiring holds',
    'Choreography for 2-3 steps · Orchestration for complex flows',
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
      <Card x={960} y={785} w={1100} h={140} variant="outline" icon={ArrowRight} label="Next · 14.3 The transactional outbox" labelSize={26} at={cue(3, 0.1)} />
      <Label x={960} y={935} size={26} font="mono" tone="slate" at={cue(3, 0.5)}>
        learn-with-will.github.io/system-design
      </Label>
    </>
  );
};

/** Thumbnail art: CreateOrder -> ReserveStock -> ChargeCard (Declined) -> Compensate. */
const ThumbArt: FC = () => {
  return (
    <>
      <Link from={[1430, 385]} to={[1550, 385]} at={-1} tone="teal" arrow />
      <Link from={[1690, 460]} to={[1500, 595]} at={-1} tone="amber" arrow />
      <Card x={1310} y={385} w={240} h={150} variant="outline" tone="blue" icon={ShoppingCart} label="CreateOrder" sub="Local TX" labelSize={18} at={-1} badge={{ kind: 'check', at: -1 }} />
      <Card x={1690} y={385} w={270} h={150} variant="outline" tone="red" icon={CreditCard} label="ChargeCard" sub="Pivot declined" labelSize={18} at={-1} badge={{ kind: 'x', at: -1 }} />
      <Card x={1500} y={675} w={420} h={160} variant="outline" tone="amber" icon={RotateCcw} label="Compensate backwards" sub="ReleaseStock -> CancelOrder" labelSize={20} at={-1} badge={{ kind: 'check', at: -1 }} />
    </>
  );
};

export const thumbnail: ThumbnailDef = { kicker: 'Lesson 14.2', title: 'The ==saga== pattern', Art: ThumbArt };

export const scenes: SceneDef[] = [
  { Scene: Hook, still: 16.5 },
  { Scene: StepTypes, still: 15.8 },
  { Scene: SequenceForward, still: 16.2 },
  { Scene: SequenceCompensate, still: 14.1 },
  { Scene: MythSemanticUndo, still: 15.6 },
  { Scene: MissingIsolation, still: 15.9 },
  { Scene: SemanticLocks, still: 16.4 },
  { Scene: ChoreographyVsOrchestration, still: 17.2 },
  { Scene: DurableOrchestrator, still: 16.1 },
  { Scene: MistakesIdempotencyOrder, still: 16.5 },
  { Scene: MistakesLogicDualWrite, still: 15.3 },
  { Scene: Close, still: 17.4 },
];
