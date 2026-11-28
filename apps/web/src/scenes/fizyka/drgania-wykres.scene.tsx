/**
 * Ciężarek na sprężynie rysuje swój ruch: pisak przy ciężarku kreśli wykres położenia na przesuwającym się papierze.
 * Elementy (id → YAML `parts`): ciezarek, sprezyna, rownowaga, wykres, amplituda, okres.
 * Wartości z `controls`/`state`:
 *   amplituda – największe wychylenie [cm], 10–50, domyślnie 30
 *   twardosc  – twardość sprężyny (1–4 razy twardsza niż najmiększa), domyślnie 1; okres T = 2 s / √twardość
 *   okres     – (opcjonalnie) okres drgań wprost w sekundach (0,5–2,5; dłuższy nie mieści dwóch grzbietów na papierze); gdy podany, zastępuje `twardosc`
 *               (dla klas, które nie mówią o twardości sprężyny); domyślnie brak
 *   kratki    – (opcjonalnie) wyraźniejsze kratki papieru (co 0,5 s) – do liczenia kratek; domyślnie false
 *   klamry    – (tylko `state` kroku) które oznaczenia pokazać: "amplituda", "okres", "obie"; przy odkrywaniu – obie
 *
 * Fizyka: drgania harmoniczne bez tłumienia, x(t) = A·cos(2πt/T). Okres nie zależy od amplitudy.
 * Papier przesuwa się o 1 jednostkę sceny na sekundę – jedna kratka siatki to 0,5 s. Wychylenie w skali 2,4 : 1.
 * Klamra okresu mierzy czas między dwoma ostatnimi grzbietami wykresu (zmierzony, nie wpisany ze wzoru).
 */
import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import type { Group, Mesh, MeshBasicMaterial } from "three";
import { Part, PartMaterial, SceneCanvas, damp, useScene, useSceneValue } from "../kit";
import { EM, useFatSegments } from "./em";
import { C, GlowFloor, LiveReadout, Readout, Settled, bool, fmt, noRaycast, num } from "./lab";

const MX = -2.75; // oś ciężarka
const TOP_Y = 2.15; // belka, na której wisi sprężyna
const PEN_X = -1.45; // pisak (prawy koniec ramienia)
const PAPER_X1 = 3.75;
const PAPER_H = 1.55; // połowa wysokości papieru
const PAPER_V = 1.0; // przesuw papieru [jedn./s]
const SCALE = 2.4; // 1 m wychylenia = 2,4 jednostki sceny
const RATE = 60; // próbek na sekundę
const NBUF = 512;
const WINDOW = (PAPER_X1 - PEN_X) / PAPER_V; // ile sekund widać na papierze
const NTRACE = Math.floor(WINDOW * RATE);
const SPRING_COILS = 13;
const SPRING_PER = 16;
const FLOOR_Y = -2.0;

class Osc {
  buf = new Float32Array(NBUF);
  head = 0;
  acc = 0;
  phase = 0;
  amp = 0.3 * SCALE;
  x = 0;
  /** czasy (wiek w s) ostatnich grzbietów – liczone na bieżąco */
  advance(dt: number, period: number, a: number) {
    let rem = dt;
    const h = 1 / RATE;
    while (this.acc + rem >= h) {
      const s = h - this.acc;
      this.phase += (2 * Math.PI * s) / period;
      this.amp = damp(this.amp, a, s, 4);
      this.head += 1;
      this.buf[this.head % NBUF] = this.amp * Math.cos(this.phase);
      rem -= s;
      this.acc = 0;
    }
    this.phase += (2 * Math.PI * rem) / period;
    this.acc += rem;
    this.x = this.amp * Math.cos(this.phase);
  }
  /** wychylenie sprzed `k` próbek (k = 0 – najnowsza) */
  sample(k: number) {
    return this.buf[(this.head - k + NBUF * 8) % NBUF]!;
  }
  /** obraz nieruchomy: wypełnij historię gotowym przebiegiem */
  fillStill(period: number, a: number) {
    this.amp = a;
    for (let k = 0; k < NBUF; k++) this.buf[(this.head - k + NBUF * 8) % NBUF] = a * Math.cos(this.phase - (2 * Math.PI * k) / RATE / period);
    this.x = a * Math.cos(this.phase);
  }
}

function Bracket({ refs, mats }: { refs: { bar: RefObject<Mesh | null>; a: RefObject<Mesh | null>; b: RefObject<Mesh | null> }; mats: RefObject<MeshBasicMaterial[]> }) {
  const set = (i: number) => (m: MeshBasicMaterial | null) => {
    if (m) mats.current[i] = m;
  };
  return (
    <>
      <mesh ref={refs.bar} raycast={noRaycast}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial ref={set(0)} color={EM.text} transparent opacity={0} toneMapped={false} />
      </mesh>
      <mesh ref={refs.a} raycast={noRaycast}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial ref={set(1)} color={EM.text} transparent opacity={0} toneMapped={false} />
      </mesh>
      <mesh ref={refs.b} raycast={noRaycast}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial ref={set(2)} color={EM.text} transparent opacity={0} toneMapped={false} />
      </mesh>
    </>
  );
}

function Model() {
  const scene = useScene();
  const ampCm = num(useSceneValue<unknown>("amplituda", 30), 30);
  const twardosc = Math.max(0.25, num(useSceneValue<unknown>("twardosc", 1), 1));
  const klamry = String(useSceneValue<unknown>("klamry", "obie"));
  const kratki = bool(useSceneValue<unknown>("kratki", false));
  const explore = scene.step < 0;
  const showA = explore || klamry === "obie" || klamry === "amplituda";
  const showT = explore || klamry === "obie" || klamry === "okres";
  const okres = num(useSceneValue<unknown>("okres", 0), 0);
  // okres podany wprost (0,5–2,5 s) ma pierwszeństwo przed twardością sprężyny
  const period = okres > 0 ? Math.min(2.5, Math.max(0.5, okres)) : 2 / Math.sqrt(twardosc);
  const a = (ampCm / 100) * SCALE;
  const selected = scene.active ?? scene.focus;

  const osc = useMemo(() => new Osc(), []);
  const warmed = useRef(false);
  const trace = useFatSegments(NTRACE, { color: C.cyan, width: 2.6, opacity: 0.99, fade: (i) => Math.max(0.25, 1 - i / NTRACE) });
  const spring = useFatSegments(SPRING_COILS * SPRING_PER, { color: EM.metal, width: 1.8 });
  const grid = useFatSegments(16, kratki ? { color: "#6a71ab", width: 1.6 } : { color: "#33365c", width: 1 });

  const mass = useRef<Group>(null);
  const arm = useRef<Mesh>(null);
  const A = { bar: useRef<Mesh>(null), a: useRef<Mesh>(null), b: useRef<Mesh>(null) };
  const T = { bar: useRef<Mesh>(null), a: useRef<Mesh>(null), b: useRef<Mesh>(null) };
  const aMats = useRef<MeshBasicMaterial[]>([]);
  const tMats = useRef<MeshBasicMaterial[]>([]);
  const aLabel = useRef<Group>(null);
  const tLabel = useRef<Group>(null);
  const aText = useRef<HTMLSpanElement>(null);
  const tText = useRef<HTMLSpanElement>(null);
  const alpha = useRef({ a: 0, t: 0 });
  const measured = useRef(period);
  const clock = useRef(0);

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    if (!warmed.current) {
      warmed.current = true;
      osc.amp = a;
      for (let k = 0; k < WINDOW * RATE + 10; k++) osc.advance(1 / RATE, period, a);
    }
    if (scene.motion > 0) {
      osc.advance(dt, period, a);
      clock.current += dt;
    } else osc.fillStill(period, a);

    const y = osc.x;
    mass.current?.position.set(MX, y, 0);
    if (arm.current) arm.current.position.y = y;

    // ── sprężyna od belki do ciężarka ──
    const top = TOP_Y - 0.08;
    const bottom = y + 0.32;
    const sa = spring.array;
    let o = 0;
    const n = SPRING_COILS * SPRING_PER;
    let px = 0;
    let py = 0;
    let pz = 0;
    for (let k = 0; k <= n; k++) {
      const u = k / n;
      const th = (2 * Math.PI * k) / SPRING_PER;
      const r = u < 0.04 || u > 0.96 ? 0.04 : 0.17;
      const x = MX + r * Math.cos(th);
      const yy = top + (bottom - top) * u;
      const z = r * Math.sin(th);
      if (k > 0) {
        sa[o++] = px;
        sa[o++] = py;
        sa[o++] = pz;
        sa[o++] = x;
        sa[o++] = yy;
        sa[o++] = z;
      }
      px = x;
      py = yy;
      pz = z;
    }
    spring.commit();

    // ── wykres na papierze ──
    const ta = trace.array;
    o = 0;
    for (let k = 0; k < NTRACE; k++) {
      const x0 = PEN_X + (k / RATE) * PAPER_V;
      const x1 = PEN_X + ((k + 1) / RATE) * PAPER_V;
      ta[o++] = x0;
      ta[o++] = k === 0 ? y : osc.sample(k - 1);
      ta[o++] = 0.02;
      ta[o++] = x1;
      ta[o++] = osc.sample(k);
      ta[o++] = 0.02;
    }
    trace.commit();

    // ── siatka papieru: pionowe kreski co 0,5 s jadą z papierem ──
    const ga = grid.array;
    o = 0;
    const shift = ((clock.current * PAPER_V) % 0.5 + 0.5) % 0.5;
    for (let k = 0; k < 16; k++) {
      const x = PEN_X + shift + k * 0.5;
      const on = x <= PAPER_X1;
      ga[o++] = on ? x : -999;
      ga[o++] = -PAPER_H + 0.05;
      ga[o++] = 0.005;
      ga[o++] = on ? x : -999;
      ga[o++] = PAPER_H - 0.05;
      ga[o++] = 0.005;
    }
    grid.commit();

    // ── grzbiety: dwa ostatnie (nie tuż przy pisaku) ──
    let p1 = -1;
    let p2 = -1;
    for (let k = 2; k < NTRACE - 2; k++) {
      const v = osc.sample(k);
      if (v > 0.6 * osc.amp && v >= osc.sample(k - 1) && v > osc.sample(k + 1)) {
        if (k / RATE < 0.3) continue;
        if (p1 < 0) p1 = k;
        else {
          p2 = k;
          break;
        }
      }
    }
    let targetA = 0;
    let targetT = 0;
    if (p1 > 0) {
      const xa = PEN_X + (p1 / RATE) * PAPER_V;
      const top1 = osc.sample(p1);
      // klamra amplitudy: od linii równowagi do grzbietu
      A.bar.current?.position.set(xa, top1 / 2, 0.04);
      A.bar.current?.scale.set(0.022, Math.max(0.01, top1), 0.022);
      A.a.current?.position.set(xa, 0, 0.04);
      A.a.current?.scale.set(0.16, 0.022, 0.022);
      A.b.current?.position.set(xa, top1, 0.04);
      A.b.current?.scale.set(0.16, 0.022, 0.022);
      aLabel.current?.position.set(xa - 0.62, top1 / 2, 0.04);
      const fade = Math.min(1, (p1 / RATE - 0.3) / 0.25) * Math.min(1, (period + 0.25 - p1 / RATE) / 0.2);
      targetA = Math.max(0, fade) * (showA ? 1 : 0);
      const s = `A = ${fmt((top1 / SCALE) * 100, 0)} cm`;
      if (aText.current && aText.current.textContent !== s) aText.current.textContent = s;
      if (p2 > 0) {
        const xb = PEN_X + (p2 / RATE) * PAPER_V;
        const yb = Math.max(top1, osc.sample(p2)) + 0.32;
        T.bar.current?.position.set((xa + xb) / 2, yb, 0.04);
        T.bar.current?.scale.set(xb - xa, 0.022, 0.022);
        T.a.current?.position.set(xa, yb - 0.08, 0.04);
        T.a.current?.scale.set(0.022, 0.18, 0.022);
        T.b.current?.position.set(xb, yb - 0.08, 0.04);
        T.b.current?.scale.set(0.022, 0.18, 0.022);
        tLabel.current?.position.set((xa + xb) / 2, yb + 0.27, 0.04);
        measured.current = (p2 - p1) / RATE;
        targetT = Math.max(0, fade) * (showT ? 1 : 0);
        const st = `T = ${fmt(measured.current, 2)} s`;
        if (tText.current && tText.current.textContent !== st) tText.current.textContent = st;
      }
    }
    if (scene.motion === 0) {
      targetA = showA ? 1 : 0;
      targetT = showT ? 1 : 0;
    }
    const dimA = selected && selected !== "amplituda" && selected !== "wykres" ? 0.3 : 1;
    const dimT = selected && selected !== "okres" && selected !== "wykres" ? 0.3 : 1;
    alpha.current.a = damp(alpha.current.a, targetA * dimA, dt, 12);
    alpha.current.t = damp(alpha.current.t, targetT * dimT, dt, 12);
    for (const m of aMats.current) m.opacity = alpha.current.a * 0.95;
    for (const m of tMats.current) m.opacity = alpha.current.t * 0.95;
    const boxA = aText.current?.parentElement?.parentElement;
    if (boxA) boxA.style.opacity = String(Math.min(1, alpha.current.a * 1.2));
    const boxT = tText.current?.parentElement?.parentElement;
    if (boxT) boxT.style.opacity = String(Math.min(1, alpha.current.t * 1.2));
  });

  const paperW = PAPER_X1 - PEN_X + 0.15;
  return (
    <>
      {/* ───── statyw ───── */}
      <mesh position={[MX - 0.55, TOP_Y - 0.06 - (TOP_Y - FLOOR_Y) / 2, -0.35]} raycast={noRaycast}>
        <cylinderGeometry args={[0.05, 0.05, TOP_Y - FLOOR_Y, 16]} />
        <meshStandardMaterial color="#4b5085" metalness={0.4} roughness={0.4} />
      </mesh>
      <mesh position={[MX - 0.2, TOP_Y, -0.18]} rotation-z={Math.PI / 2} raycast={noRaycast}>
        <cylinderGeometry args={[0.05, 0.05, 0.9, 16]} />
        <meshStandardMaterial color="#4b5085" metalness={0.4} roughness={0.4} />
      </mesh>

      <Part id="sprezyna" anchor={[MX + 0.2, 1.3, 0.1]}>
        <mesh position={[MX, 1.1, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 1.9, 10]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        <primitive object={spring.object} />
      </Part>

      <group ref={mass}>
        <Part id="ciezarek" anchor={[0.3, 0, 0.3]}>
          <RoundedBox args={[0.6, 0.6, 0.6]} radius={0.1} smoothness={4}>
            <PartMaterial color="#6a70b4" roughness={0.35} metalness={0.15} />
          </RoundedBox>
        </Part>
      </group>
      {/* ramię z pisakiem */}
      <mesh ref={arm} position={[(MX + 0.3 + PEN_X) / 2, 0, 0.02]} rotation-z={Math.PI / 2} raycast={noRaycast}>
        <cylinderGeometry args={[0.025, 0.025, PEN_X - MX - 0.3, 10]} />
        <meshStandardMaterial color={EM.metal} metalness={0.6} roughness={0.3} />
      </mesh>

      {/* ───── papier i wykres ───── */}
      <Part id="wykres" anchor={[1.4, -1.25, 0.05]} layer={1}>
        <mesh position={[PEN_X + paperW / 2 - 0.05, 0, -0.02]}>
          <planeGeometry args={[paperW, PAPER_H * 2]} />
          <PartMaterial color="#1b1c34" roughness={0.9} clearcoat={0} />
        </mesh>
        <primitive object={grid.object} />
        <primitive object={trace.object} />
      </Part>

      {/* linia równowagi: przez ciężarek i przez cały papier */}
      <Part id="rownowaga" anchor={[MX - 0.55, 0, 0.2]}>
        {Array.from({ length: 26 }, (_, i) => {
          const x = MX - 0.5 + i * 0.25;
          return (
            <mesh key={i} position={[x, 0, 0.03]} raycast={i === 0 ? undefined : noRaycast}>
              <boxGeometry args={[0.13, 0.02, 0.02]} />
              <meshBasicMaterial color="#b9bce0" transparent opacity={0.7} toneMapped={false} />
            </mesh>
          );
        })}
        <mesh position={[MX - 0.45, 0, 0.03]}>
          <boxGeometry args={[0.4, 0.3, 0.1]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </Part>

      <Part id="amplituda" anchor={[0.4, 0.75, 0.1]}>
        <Bracket refs={A} mats={aMats} />
        <group ref={aLabel}>
          <Readout position={[0, 0, 0]} value={<span ref={aText}>A</span>} color={EM.text} small />
        </group>
      </Part>
      <Part id="okres" anchor={[1.4, 1.5, 0.1]}>
        <Bracket refs={T} mats={tMats} />
        <group ref={tLabel}>
          <Readout position={[0, 0, 0]} value={<span ref={tText}>T</span>} color={EM.text} small />
        </group>
      </Part>

      <LiveReadout position={[1.4, PAPER_H + 0.45, 0]} label="częstotliwość" get={() => `f = 1 / T = ${fmt(1 / period, 2)} Hz`} color={EM.energy} small />
      <Readout position={[2.7, -PAPER_H - 0.25, 0]} value="1 kratka = 0,5 s" color="#7d80a8" small dim />
    </>
  );
}

export default function DrganiaWykresScene() {
  return (
    <SceneCanvas camera={[0.1, 0.6, 10.2]} target={[0.2, 0.05, 0]} fov={40} minDistance={3} maxDistance={18} autoRotate={0.1} swing={0.16} focusDistance={4.2} maxPolarAngle={Math.PI * 0.6}>
      <Settled>
        <Model />
      </Settled>
      <GlowFloor radius={5.5} y={FLOOR_Y} color="#5b6699" grid={false} />
    </SceneCanvas>
  );
}
