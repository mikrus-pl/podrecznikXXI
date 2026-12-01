/**
 * Wahadło na statywie – scena do planowania doświadczenia („zmieniam jedną rzecz naraz”).
 * Elementy (id → YAML `parts`): statyw, nic, ciezarek, katomierz, stoper, wzorzec.
 * Wartości z `controls`/`state`:
 *   dlugosc    – długość wahadła w cm (od punktu zawieszenia do środka ciężarka), domyślnie 100
 *   masa       – masa ciężarka w g, domyślnie 100
 *   wychylenie – wychylenie początkowe w stopniach, domyślnie 10
 *   wzorzec    – czy pokazać obok wahadło wzorcowe (100 cm, 100 g, 10°), domyślnie true
 *   tempo      – mnożnik czasu animacji (1 = czas rzeczywisty), domyślnie 1
 *   start      – (opcjonalnie) "prawo" | "lewo": z której strony puszczamy ciężarek, domyślnie "prawo"
 *   cwiartki   – (opcjonalnie) odczyt „ile drgania za nami” w ćwiartkach (¼, ½, ¾, 1…) i gdzie jest ciężarek,
 *                domyślnie false
 *   liczDo     – (opcjonalnie) po tylu pełnych wahnięciach oba wahadła i stoper się zatrzymują (0 = bez końca), domyślnie 0
 *   pauza      – (opcjonalnie) po tylu ćwiartkach drgania (1 = mija środek, 2 = drugi skraj, 4 = pełne drganie)
 *                ruch zamiera jak stop-klatka (0 = bez pauzy), domyślnie 0
 *   proba      – (opcjonalnie) dowolna liczba; jej zmiana puszcza wahadło od nowa (np. inny krok przewodnika), domyślnie 0
 *
 * Fizyka: wahadło matematyczne bez oporu powietrza, równanie θ'' = −(g/L)·sin θ całkowane metodą RK4.
 * Okres zależy od długości i (słabo) od wychylenia, nie zależy od masy – scena to pokazuje, bo liczy ruch
 * z prawdziwego równania, a nie z gotowego wzoru.
 */
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import { DoubleSide, type Group, type Mesh } from "three";
import { Part, PartMaterial, SceneCanvas, damp, useSceneClock, useSceneValue } from "../kit";
import { C, G, GlowFloor, LiveReadout, Readout, bool, fmt, noRaycast, num, pendulumPeriod, useCanvasTexture, Settled } from "./lab";

const PIVOT_Y = 1.7;
const REF_Z = -0.5; // wahadło wzorcowe wisi za głównym
const REF_L = 1;
const REF_A = (10 * Math.PI) / 180;
const H = 1 / 600; // krok całkowania [s]

interface Swing {
  theta: number;
  omega: number;
  t: number;
  count: number;
  lastCross: number;
  /** liczba przebytych ćwiartek drgania (mijanie pionu albo skrajnego położenia) */
  quarters: number;
}

function fresh(a: number): Swing {
  return { theta: a, omega: 0, t: 0, count: 0, lastCross: 0, quarters: 0 };
}

const QUARTER = ["", "¼", "½", "¾"];
/** „1 ¾” – liczba drgań zapisana w ćwiartkach */
function quartersText(q: number) {
  const whole = Math.floor(q / 4);
  const r = q % 4;
  if (whole === 0) return r === 0 ? "0" : QUARTER[r]!;
  return r === 0 ? String(whole) : `${whole} ${QUARTER[r]}`;
}

/** Jeden krok RK4 dla θ'' = −(g/L) sin θ. `side` = +1, gdy start po prawej, −1 – po lewej. */
function step(s: Swing, L: number, h: number, side = 1) {
  const k = G / L;
  const f = (th: number) => -k * Math.sin(th);
  const k1t = s.omega;
  const k1w = f(s.theta);
  const k2t = s.omega + (h / 2) * k1w;
  const k2w = f(s.theta + (h / 2) * k1t);
  const k3t = s.omega + (h / 2) * k2w;
  const k3w = f(s.theta + (h / 2) * k2t);
  const k4t = s.omega + h * k3w;
  const k4w = f(s.theta + h * k3t);
  const prevW = s.omega;
  const prevT = s.theta;
  s.theta += (h / 6) * (k1t + 2 * k2t + 2 * k3t + k4t);
  s.omega += (h / 6) * (k1w + 2 * k2w + 2 * k3w + k4w);
  // ćwiartki: mijanie pionu (θ zmienia znak) albo skrajne położenie (ω zmienia znak)
  if ((prevT > 0) !== (s.theta > 0) && prevT !== 0) s.quarters += 1;
  if (prevW !== 0 && (prevW > 0) !== (s.omega > 0)) s.quarters += 1;
  // pełne wahnięcie: ciężarek wraca do skrajnego położenia, z którego ruszył
  // (start po prawej: ω zmienia znak z + na −; po lewej – z − na +)
  if (side * prevW > 0 && side * s.omega <= 0) {
    s.count += 1;
    s.lastCross = s.t + (h * prevW) / (prevW - s.omega);
  }
  s.t += h;
}

/** Kątomierz za nicią: podziałka co 1°, liczby co 10°. */
function Protractor({ radius, amplitude, side = 1 }: { radius: number; amplitude: number; side?: number }) {
  const tex = useCanvasTexture(
    1024,
    560,
    (ctx, w) => {
      const cx = w / 2;
      const cy = 24;
      const R = w / 2 - 30;
      const span = (55 * Math.PI) / 180;
      // półprzezroczyste tło łuku
      ctx.beginPath();
      ctx.arc(cx, cy, R, Math.PI / 2 - span, Math.PI / 2 + span);
      ctx.arc(cx, cy, R * 0.62, Math.PI / 2 + span, Math.PI / 2 - span, true);
      ctx.closePath();
      ctx.fillStyle = "rgba(91, 140, 255, 0.16)";
      ctx.fill();
      ctx.strokeStyle = "rgba(190, 210, 255, 0.85)";
      ctx.fillStyle = "rgba(230, 236, 255, 0.95)";
      ctx.font = `600 30px "Inter Variable", system-ui, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let d = -50; d <= 50; d++) {
        const a = (d * Math.PI) / 180;
        const big = d % 10 === 0;
        const mid = d % 5 === 0;
        const r0 = R * (big ? 0.86 : mid ? 0.91 : 0.95);
        ctx.lineWidth = big ? 4 : 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.sin(a) * r0, cy + Math.cos(a) * r0);
        ctx.lineTo(cx + Math.sin(a) * R, cy + Math.cos(a) * R);
        ctx.stroke();
        if (big) ctx.fillText(`${Math.abs(d)}°`, cx + Math.sin(a) * R * 0.76, cy + Math.cos(a) * R * 0.76);
      }
    },
    [],
  );
  const w = radius * 2 * (1024 / (1024 - 60));
  const h = w * (560 / 1024);
  return (
    <group>
      <mesh position={[0, -h / 2 + w * (24 / 1024), -0.012]} raycast={noRaycast}>
        <planeGeometry args={[w, h]} />
        <meshBasicMaterial map={tex} transparent depthWrite={false} side={DoubleSide} />
      </mesh>
      {/* klin pokazujący wychylenie początkowe */}
      <mesh position={[0, 0, -0.008]} rotation-z={-Math.PI / 2} scale-y={side}>
        <circleGeometry args={[radius * 0.6, 48, 0, amplitude]} />
        <PartMaterial color={C.lime} opacity={0.35} baseGlow={0.35} side={DoubleSide} />
      </mesh>
      {/* pion – linia odniesienia */}
      <Line points={[[0, 0, -0.006], [0, -radius, -0.006]]} color={C.lime} lineWidth={1.5} transparent opacity={0.8} />
    </group>
  );
}

/** Mały stoper na stole (odczyt czasu jest w Html obok). Wskazówka robi pełny obrót w 60 s. */
function Stopwatch({ time }: { time(): number }) {
  const hand = useRef<Group>(null);
  useFrame(() => {
    if (hand.current) hand.current.rotation.y = -((time() % 60) / 60) * Math.PI * 2;
  });
  return (
    <group rotation={[0.9, 0, 0]}>
      <mesh>
        <cylinderGeometry args={[0.11, 0.11, 0.035, 48]} />
        <PartMaterial color="#2a2f55" metalness={0.4} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.019, 0]}>
        <cylinderGeometry args={[0.092, 0.092, 0.004, 48]} />
        <PartMaterial color="#e9ecff" baseGlow={0.15} />
      </mesh>
      <group ref={hand} position={[0, 0.023, 0]}>
        <mesh position={[0, 0, -0.035]}>
          <boxGeometry args={[0.006, 0.003, 0.075]} />
          <meshStandardMaterial color={C.pink} emissive={C.pink} emissiveIntensity={0.4} />
        </mesh>
      </group>
      <mesh position={[0, 0, -0.125]} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.018, 0.018, 0.03, 20]} />
        <PartMaterial color={C.lime} baseGlow={0.3} />
      </mesh>
      <mesh position={[0, 0, -0.112]}>
        <torusGeometry args={[0.022, 0.006, 8, 24]} />
        <PartMaterial color="#9aa3d8" metalness={0.6} roughness={0.3} />
      </mesh>
    </group>
  );
}

function Stand() {
  return (
    <group>
      <RoundedBox args={[0.75, 0.04, 0.6]} radius={0.015} smoothness={3} position={[-0.68, 0.02, -0.18]}>
        <PartMaterial color="#363c6e" metalness={0.5} roughness={0.35} />
      </RoundedBox>
      <mesh position={[-0.7, 0.97, 0]}>
        <cylinderGeometry args={[0.016, 0.016, 1.9, 24]} />
        <PartMaterial color="#c9d2ff" metalness={0.85} roughness={0.22} />
      </mesh>
      {/* ramię poziome */}
      <mesh position={[-0.33, PIVOT_Y + 0.035, 0]} rotation-z={Math.PI / 2}>
        <cylinderGeometry args={[0.012, 0.012, 0.8, 20]} />
        <PartMaterial color="#c9d2ff" metalness={0.85} roughness={0.22} />
      </mesh>
      {/* łącznik (złączka) na statywie */}
      <RoundedBox args={[0.07, 0.07, 0.07]} radius={0.01} position={[-0.7, PIVOT_Y + 0.035, 0]}>
        <PartMaterial color={C.blue} metalness={0.3} roughness={0.4} />
      </RoundedBox>
      {/* poprzeczka do wahadła wzorcowego */}
      <mesh position={[0, PIVOT_Y + 0.035, REF_Z / 2]} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.01, 0.01, Math.abs(REF_Z) + 0.06, 16]} />
        <PartMaterial color="#c9d2ff" metalness={0.85} roughness={0.22} />
      </mesh>
      {/* uchwyt nici */}
      <mesh position={[0, PIVOT_Y + 0.012, 0]}>
        <sphereGeometry args={[0.022, 20, 16]} />
        <PartMaterial color={C.blue} metalness={0.3} roughness={0.4} />
      </mesh>
    </group>
  );
}

function Model() {
  const clock = useSceneClock();
  const L = num(useSceneValue<unknown>("dlugosc", 100), 100) / 100;
  const mass = num(useSceneValue<unknown>("masa", 100), 100);
  const ampDeg = num(useSceneValue<unknown>("wychylenie", 10), 10);
  const showRef = bool(useSceneValue<unknown>("wzorzec", true));
  const speed = num(useSceneValue<unknown>("tempo", 1), 1);
  const side = String(useSceneValue<unknown>("start", "prawo")) === "lewo" ? -1 : 1;
  const showQuarters = bool(useSceneValue<unknown>("cwiartki", false));
  const stopAt = Math.max(0, Math.round(num(useSceneValue<unknown>("liczDo", 0), 0)));
  const pauseQ = Math.max(0, Math.round(num(useSceneValue<unknown>("pauza", 0), 0)));
  const trial = num(useSceneValue<unknown>("proba", 0), 0);
  const amp = (ampDeg * Math.PI) / 180;

  const main = useRef<Swing>(fresh(side * amp));
  const ref = useRef<Swing>(fresh(side * REF_A));
  const last = useRef(0);
  const swingGroup = useRef<Group>(null);
  const refGroup = useRef<Group>(null);
  const bob = useRef<Mesh>(null);
  const bobScale = useRef(Math.cbrt(mass / 100));

  // nowa długość lub wychylenie → puszczamy oba wahadła od nowa, jednocześnie
  useEffect(() => {
    main.current = fresh(side * amp);
    ref.current = fresh(side * REF_A);
  }, [L, amp, side, stopAt, pauseQ, trial]);

  useFrame((_, dt) => {
    const now = clock.current;
    let elapsed = (now - last.current) * speed;
    last.current = now;
    elapsed = Math.min(elapsed, 0.1);
    for (let t = 0; t < elapsed - 1e-9; t += H) {
      // po `liczDo` pełnych wahnięciach – stop (ciężarek zostaje w położeniu startowym, stoper staje)
      if (stopAt > 0 && main.current.count >= stopAt) break;
      if (pauseQ > 0 && main.current.quarters >= pauseQ) break;
      const h = Math.min(H, elapsed - t);
      step(main.current, L, h, side);
      step(ref.current, REF_L, h, side);
    }
    if (swingGroup.current) swingGroup.current.rotation.z = main.current.theta;
    if (refGroup.current) refGroup.current.rotation.z = ref.current.theta;
    // masa nie wpływa na ruch – zmienia się tylko wielkość ciężarka (stała gęstość mosiądzu)
    bobScale.current = damp(bobScale.current, Math.cbrt(mass / 100), dt, 8);
    bob.current?.scale.setScalar(bobScale.current);
  });

  const where = () => {
    const s = main.current;
    if (stopAt > 0 && s.count >= stopAt) return "koniec pomiaru";
    if (pauseQ > 0 && s.quarters >= pauseQ) return ["na starcie", "mija środek", "na drugim skraju", "mija środek"][s.quarters % 4]!;
    const q = s.quarters % 4;
    // ćwiartki liczone od skrajnego położenia startowego
    if (q === 0) return s.quarters === 0 ? "start ze skraju" : "znów na starcie";
    if (q === 1) return "minął środek";
    if (q === 2) return "zawrócił na skraju";
    return "minął środek";
  };

  const arc = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 48; i++) {
      const a = -amp + (2 * amp * i) / 48;
      pts.push([L * Math.sin(a), PIVOT_Y - L * Math.cos(a), 0]);
    }
    return pts;
  }, [L, amp]);

  const measured = () => {
    const s = main.current;
    return s.count > 0 ? `${fmt(s.lastCross / s.count, 2)} s` : "–";
  };

  return (
    <>
      <Part id="statyw" anchor={[-0.7, 1.15, 0.05]}>
        <Stand />
      </Part>

      <Part id="katomierz" position={[0, PIVOT_Y, 0]} anchor={[-0.3, -0.36, 0.02]}>
        <Protractor radius={0.48} amplitude={amp} side={side} />
      </Part>

      {/* tor ciężarka */}
      <Line points={arc} color={C.cyan} lineWidth={1.2} dashed dashSize={0.03} gapSize={0.025} transparent opacity={0.55} />

      <group ref={swingGroup} position={[0, PIVOT_Y, 0]}>
        <Part id="nic" anchor={[0, -L * 0.62, 0.02]}>
          <mesh position={[0, -L / 2, 0]}>
            <cylinderGeometry args={[0.0035, 0.0035, L, 8]} />
            <PartMaterial color="#f4f2ff" baseGlow={0.35} />
          </mesh>
          {/* grubsza, niewidoczna otoczka – żeby nić łatwo było kliknąć */}
          <mesh position={[0, -L / 2, 0]}>
            <cylinderGeometry args={[0.03, 0.03, L, 8]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        </Part>
        <Part id="ciezarek" position={[0, -L, 0]} anchor={[0.1, -0.06, 0]}>
          <mesh ref={bob}>
            <sphereGeometry args={[0.05, 48, 32]} />
            <PartMaterial color={C.sun} metalness={0.7} roughness={0.25} baseGlow={0.12} />
          </mesh>
        </Part>
      </group>

      {showRef && (
        <Part id="wzorzec" anchor={[0, PIVOT_Y - 0.6, REF_Z]}>
        <group ref={refGroup} position={[0, PIVOT_Y, REF_Z]}>
          <mesh position={[0, -REF_L / 2, 0]}>
            <cylinderGeometry args={[0.003, 0.003, REF_L, 6]} />
            <PartMaterial color={C.cyan} opacity={0.45} baseGlow={0.3} />
          </mesh>
          <mesh position={[0, -REF_L, 0]}>
            <sphereGeometry args={[0.05, 32, 24]} />
            <PartMaterial color={C.cyan} glass opacity={0.55} baseGlow={0.35} />
          </mesh>
        </group>
        </Part>
      )}

      <Part id="stoper" position={[0.78, 0.075, 0.42]} anchor={[0, 0.12, 0]}>
        <Stopwatch time={() => main.current.t} />
      </Part>

      <LiveReadout position={[0.78, 0.36, 0.42]} label="stoper" get={() => `${fmt(main.current.t, 1)} s`} color={C.lime} />
      <LiveReadout position={[0.78, 0.62, 0.42]} label="pełne wahnięcia" get={() => String(main.current.count)} color={C.sun} small />
      {showQuarters && (
        <LiveReadout
          position={[-0.4, PIVOT_Y + 0.36, 0]}
          label="ile drgania za nami"
          get={() => `${quartersText(main.current.quarters)} · ${where()}`}
          color={C.sun}
          small
        />
      )}
      <LiveReadout position={[0.95, PIVOT_Y + 0.1, 0]} label="okres T = czas : liczba wahnięć" get={measured} color={C.lime} />
      <Readout position={[-0.25, 0.08, 0.5]} label="długość · masa" value={`${fmt(L * 100, 0)} cm · ${fmt(mass, 0)} g`} color={C.blue} small />
      {showRef && <Readout position={[0.55, PIVOT_Y - 0.55, REF_Z]} label="wzorzec" value={`T = ${fmt(pendulumPeriod(REF_L, REF_A), 2)} s`} color={C.cyan} small dim />}
    </>
  );
}

export default function WahadloScene() {
  return (
    <SceneCanvas camera={[1.15, 1.35, 3.1]} target={[0.1, 1.0, -0.12]} fov={40} minDistance={1.2} maxDistance={8} autoRotate={0.2} swing={0.35} focusDistance={2.3}>
      <Settled>
        <Model />
      </Settled>
      <GlowFloor radius={2.6} />
    </SceneCanvas>
  );
}
