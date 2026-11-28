/**
 * Ruch magnesu wytwarza prąd – doświadczenie Faradaya (indukcja elektromagnetyczna).
 * Cewka (kilkanaście zwojów miedzianego drutu) połączona z żaróweczką i wskaźnikiem prądu, BEZ baterii.
 * Magnes sztabkowy jeździ po prowadnicy wzdłuż osi cewki: uczeń go przeciąga albo robi to przewodnik.
 *
 * Elementy (id → YAML `parts`): cewka, magnes, zarowka, wskaznik, elektrony, pole-e.
 * Wartości z `controls`/`state`:
 *   ruch        – magnes sam jeździ tam i z powrotem (domyślnie false)
 *   tempo       – jak szybko jeździ, 0,2–2 (domyślnie 1)
 *   biegun      – którym biegunem magnes jest zwrócony w lewo, do cewki: "n" | "s" (domyślnie "n")
 *   pokaz-pole  – żółte strzałki wirowego pola elektrycznego wokół środkowego zwoju (domyślnie false)
 *   scenka      – pokaz ustawiany przez kroki przewodnika (nie ma kontrolki):
 *                 "daleko" | "obok" | "wsun" | "w-srodku" | "wysun" | "tam-i-z-powrotem" | "swobodnie"
 *
 * Fizyka (liczona z modelu):
 *   magnes = dwa bieguny ±m na końcach sztabki. Strumień przez zwój o promieniu R od bieguna odległego o d
 *   wzdłuż osi: Φ = 2π·m·sgn(d)·(1 − |d|/√(d²+R²)). Zwój, który obejmuje magnes (leży między biegunami),
 *   dostaje jeszcze strumień wnętrza magnesu 4π·m od S do N – dzięki temu Φ jest ciągły.
 *   Φ_całk = suma po zwojach, napięcie indukowane ε = −dΦ_całk/dt liczone z RZECZYWISTEGO ruchu magnesu
 *   (szybszy ruch ręką = większe ε). Wskazówka ∝ ε, jasność żarówki ∝ ε², elektrony suną z prędkością ∝ ε,
 *   przeciwnie do prądu. ε > 0 (względem normalnej +x) napędza prąd zgodnie z regułą prawej dłoni wokół +x
 *   (reguła Lenza wychodzi sama: cewka „odpycha” zbliżający się biegun).
 * Uproszczenia: brak oporu i samoindukcji (prąd ∝ ε bez opóźnienia), odwrócenie magnesu nie indukuje prądu,
 * elektrony są ogromne i szybkie, „pstryk” (magnes znika i wraca na start) to tylko powtórka pokazu.
 */
import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import {
  AdditiveBlending,
  CatmullRomCurve3,
  DoubleSide,
  Object3D,
  TubeGeometry,
  Vector3,
  type Group,
  type InstancedMesh,
  type MeshStandardMaterial,
  type PointLight,
  type Sprite,
  type SpriteMaterial,
} from "three";
import { Part, PartMaterial, SceneCanvas, damp, smooth, useScene, useSceneValue, type Vec3 } from "../kit";
import { ArrowField, EM, Glyph, useDrag } from "./em";
import { FONT, LabBench, Settled, bool, noRaycast, num, useCanvasTexture, usePuffTexture } from "./lab";

const Y0 = 0.95; // wysokość osi cewki nad stołem
const R = 0.7; // promień zwojów
const COIL_L = 1.6;
const TURNS = 12;
const TH0 = 0.75 * Math.PI; // końce drutu wychodzą z przodu, u dołu cewki
const MAG_L = 1.0;
const X_FAR = 1.95;
const X_SIDE = 1.7;
const X_OUT = 1.85;
/** najdalej w lewo: magnes przechodzi przez cewkę i wystaje z drugiej strony */
const X_MIN = -1.15;
/** dΦ/dt, przy którym wskazówka wychyla się na „1” (pełna jasność żarówki) */
const EMF_UNIT = 80;
const TWO_PI = Math.PI * 2;

/** Strumień pola magnesu przez całą cewkę. `sign` = +1: biegun N jest lewym końcem magnesu. */
function coilFlux(xm: number, sign: number): number {
  const xN = xm - (sign * MAG_L) / 2;
  const xS = xm + (sign * MAG_L) / 2;
  let sum = 0;
  for (let k = 0; k < TURNS; k++) {
    const xk = -COIL_L / 2 + (COIL_L * (k + 0.5)) / TURNS;
    const dN = xk - xN;
    const dS = xk - xS;
    sum += TWO_PI * (dN >= 0 ? 1 : -1) * (1 - Math.abs(dN) / Math.hypot(dN, R));
    sum -= TWO_PI * (dS >= 0 ? 1 : -1) * (1 - Math.abs(dS) / Math.hypot(dS, R));
    // zwój obejmuje magnes: strumień wnętrza magnesu płynie od S do N
    if (dN * dS < 0) sum += 2 * TWO_PI * (xN > xS ? 1 : -1);
  }
  return sum;
}

/** Stan symulacji – wspólny dla magnesu, wskaźnika, żarówki, elektronów i strzałek pola. */
interface Sim {
  x: number;
  dragTo: number;
  dragging: boolean;
  hasGrab: boolean;
  grab: number;
  manual: boolean;
  name: string;
  t: number;
  from: number;
  pop: number;
  popTo: number;
  popped: boolean;
  phi: number;
  sign: number;
  prevFlux: number;
  emf: number;
  needle: number;
  glow: number;
  ePhase: number;
}

function helixPoint(t: number, out: Vector3) {
  const th = TH0 + TWO_PI * TURNS * t;
  return out.set(-COIL_L / 2 + COIL_L * t, Y0 + R * Math.cos(th), R * Math.sin(th));
}

const END_Y = Y0 + R * Math.cos(TH0);
const END_Z = R * Math.sin(TH0);
const BULB: Vec3 = [-0.9, 0, 1.5];
const METER: Vec3 = [0.9, 0, 1.5];

/** Przewody od prawego końca cewki przez wskaźnik i żaróweczkę do lewego końca. */
const LEAD_POINTS: Vec3[] = [
  [COIL_L / 2, END_Y, END_Z],
  [0.93, 0.3, 0.78],
  [1.0, 0.06, 1.12],
  [METER[0], 0.06, METER[2]],
  [0.45, 0.06, 1.74],
  [-0.45, 0.06, 1.74],
  [BULB[0], 0.06, BULB[2]],
  [-1.0, 0.06, 1.12],
  [-0.93, 0.3, 0.78],
  [-COIL_L / 2, END_Y, END_Z],
];

function useCircuit() {
  return useMemo(() => {
    const v = new Vector3();
    const helix: Vector3[] = [];
    for (let i = 0; i <= TURNS * 48; i++) helix.push(helixPoint(i / (TURNS * 48), v).clone());
    const helixCurve = new CatmullRomCurve3(helix);
    const leadCurve = new CatmullRomCurve3(
      LEAD_POINTS.map((p) => new Vector3(...p)),
      false,
      "catmullrom",
      0.35,
    );
    const coilGeo = new TubeGeometry(helixCurve, TURNS * 72, 0.032, 8, false);
    const leadGeo = new TubeGeometry(leadCurve, 180, 0.026, 8, false);
    // zamknięta ścieżka elektronów o stałym kroku: cewka (lewy → prawy koniec), potem przewody z powrotem
    const helixLen = TURNS * Math.hypot(TWO_PI * R, COIL_L / TURNS);
    const leadLen = leadCurve.getLength();
    const k1 = 1600;
    const k2 = Math.round((k1 * leadLen) / helixLen);
    const path = new Float32Array((k1 + k2) * 3);
    for (let i = 0; i < k1; i++) {
      helixPoint(i / k1, v);
      path.set([v.x, v.y, v.z], i * 3);
    }
    leadCurve.getSpacedPoints(k2).forEach((p, i) => {
      if (i < k2) path.set([p.x, p.y, p.z], (k1 + i) * 3);
    });
    return { coilGeo, leadGeo, path, count: k1 + k2, length: helixLen + leadLen };
  }, []);
}

const N_E = 132;
const N_ARROWS = 10;

/** Elektrony w drucie: stoją, gdy magnes stoi; ruszają wszystkie naraz, gdy zmienia się pole w cewce. */
function Electrons({ sim, path, count }: { sim: RefObject<Sim>; path: Float32Array; count: number }) {
  const ref = useRef<InstancedMesh>(null);
  const o = useMemo(() => new Object3D(), []);
  useFrame(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const phase = sim.current.ePhase;
    for (let i = 0; i < N_E; i++) {
      let u = (i / N_E + phase) % 1;
      if (u < 0) u += 1;
      const f = u * count;
      const a = Math.floor(f) % count;
      const b = (a + 1) % count;
      const k = f - Math.floor(f);
      o.position.set(
        path[a * 3]! + (path[b * 3]! - path[a * 3]!) * k,
        path[a * 3 + 1]! + (path[b * 3 + 1]! - path[a * 3 + 1]!) * k,
        path[a * 3 + 2]! + (path[b * 3 + 2]! - path[a * 3 + 2]!) * k,
      );
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, N_E]} frustumCulled={false}>
      <sphereGeometry args={[0.046, 14, 10]} />
      <PartMaterial color={EM.minus} baseGlow={0.7} roughness={0.7} clearcoat={0} envMapIntensity={0.2} />
    </instancedMesh>
  );
}

/** Wskaźnik prądu: zero pośrodku, wychylenie w prawo albo w lewo. */
function Meter({ sim }: { sim: RefObject<Sim> }) {
  const needle = useRef<Group>(null);
  const face = useCanvasTexture(
    512,
    320,
    (ctx, w, h) => {
      ctx.fillStyle = "#d9daec";
      ctx.fillRect(0, 0, w, h);
      const cx = w / 2;
      const cy = h * 0.9;
      const rad = h * 0.7;
      ctx.strokeStyle = "#23213f";
      ctx.fillStyle = "#23213f";
      ctx.lineCap = "round";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, Math.PI * 1.5 - 0.92, Math.PI * 1.5 + 0.92);
      ctx.stroke();
      for (let i = -4; i <= 4; i++) {
        const a = (i / 4) * 0.84;
        const r0 = rad * (i === 0 ? 0.8 : 0.88);
        ctx.lineWidth = i === 0 ? 8 : 5;
        ctx.beginPath();
        ctx.moveTo(cx + Math.sin(a) * r0, cy - Math.cos(a) * r0);
        ctx.lineTo(cx + Math.sin(a) * rad, cy - Math.cos(a) * rad);
        ctx.stroke();
      }
      ctx.font = `700 44px ${FONT}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("0", cx, cy - rad * 0.62);
    },
    [],
  );
  useFrame(() => {
    // dodatnie ε → wskazówka w prawo (patrząc od przodu to obrót ujemny wokół z)
    if (needle.current) needle.current.rotation.z = -sim.current.needle;
  });
  return (
    <group rotation-x={-0.42}>
      <RoundedBox args={[0.78, 0.54, 0.2]} radius={0.05} smoothness={4} position={[0, 0.27, 0]}>
        <PartMaterial color="#2a2f55" metalness={0.3} roughness={0.45} />
      </RoundedBox>
      <mesh position={[0, 0.29, 0.102]} raycast={noRaycast}>
        <planeGeometry args={[0.64, 0.4]} />
        <meshBasicMaterial map={face} toneMapped={false} />
      </mesh>
      <group ref={needle} position={[0, 0.13, 0.108]}>
        <mesh position={[0, 0.135, 0]} raycast={noRaycast}>
          <boxGeometry args={[0.016, 0.27, 0.004]} />
          <meshBasicMaterial color="#e0406c" toneMapped={false} />
        </mesh>
      </group>
      <mesh position={[0, 0.13, 0.11]} rotation-x={Math.PI / 2} raycast={noRaycast}>
        <cylinderGeometry args={[0.03, 0.03, 0.012, 20]} />
        <meshBasicMaterial color="#23213f" toneMapped={false} />
      </mesh>
    </group>
  );
}

/** Żaróweczka: świeci tym jaśniej, im większy prąd (∝ ε²). */
function Bulb({ sim }: { sim: RefObject<Sim> }) {
  const filament = useRef<MeshStandardMaterial>(null);
  const halo = useRef<Sprite>(null);
  const haloMat = useRef<SpriteMaterial>(null);
  const light = useRef<PointLight>(null);
  const puff = usePuffTexture();
  useFrame(() => {
    const g = sim.current.glow;
    if (filament.current) filament.current.emissiveIntensity = 0.04 + 3.2 * g;
    if (halo.current) halo.current.scale.setScalar(0.3 + 0.75 * g);
    if (haloMat.current) haloMat.current.opacity = 0.85 * g;
    if (light.current) light.current.intensity = 5 * g;
  });
  return (
    <group>
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.085, 0.1, 0.16, 28]} />
        <PartMaterial color="#3a3f6b" metalness={0.6} roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.34, 0]}>
        <sphereGeometry args={[0.17, 40, 28]} />
        <PartMaterial color="#fff6dd" glass opacity={0.22} iridescence={0} />
      </mesh>
      <mesh position={[0, 0.33, 0]} rotation-x={Math.PI / 2} raycast={noRaycast}>
        <torusGeometry args={[0.05, 0.009, 8, 28]} />
        <meshStandardMaterial ref={filament} color="#6b5a3a" emissive="#ffd98a" emissiveIntensity={0.04} toneMapped={false} />
      </mesh>
      <sprite ref={halo} position={[0, 0.34, 0]} raycast={noRaycast}>
        <spriteMaterial ref={haloMat} map={puff} color="#ffe9b3" transparent opacity={0} depthWrite={false} blending={AdditiveBlending} toneMapped={false} />
      </sprite>
      <pointLight ref={light} position={[0, 0.36, 0]} color="#ffdf9e" intensity={0} distance={2.6} decay={2} />
    </group>
  );
}

/** Linie pola magnesu (model dwóch biegunów) w płaszczyznach pionowej i poziomej – jadą razem z magnesem. */
function useMagnetLines(): Vec3[][] {
  return useMemo(() => {
    const lines: Vec3[][] = [];
    const xn = -MAG_L / 2;
    const xs = MAG_L / 2;
    for (const h of [0.4, 0.66, 0.9]) {
      // kąt wyjścia z bieguna N, przy którym linia przechodzi nad środkiem magnesu na wysokości h
      const a = Math.acos(2 * Math.cos(Math.atan((2 * h) / MAG_L)) - 1);
      let x = xn + 0.06 * Math.cos(a);
      let r = 0.06 * Math.sin(a);
      const pts: [number, number][] = [[x, r]];
      for (let i = 0; i < 900; i++) {
        const a3 = Math.hypot(x - xn, r) ** 3;
        const b3 = Math.hypot(x - xs, r) ** 3;
        let fx = (x - xn) / a3 - (x - xs) / b3;
        let fr = r / a3 - r / b3;
        const n = Math.hypot(fx, fr);
        fx /= n;
        fr /= n;
        x += fx * 0.02;
        r += fr * 0.02;
        pts.push([x, r]);
        if (Math.hypot(x - xs, r) < 0.07) break;
      }
      for (let q = 0; q < 4; q++) {
        const c = Math.cos((q * Math.PI) / 2);
        const s = Math.sin((q * Math.PI) / 2);
        lines.push(pts.map(([px, pr]) => [px, pr * c, pr * s] as Vec3));
      }
    }
    return lines;
  }, []);
}

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

function Model() {
  const scene = useScene();
  const auto = bool(useSceneValue<unknown>("ruch", false));
  const tempo = num(useSceneValue<unknown>("tempo", 1), 1);
  const sign = useSceneValue<string>("biegun", "n") === "s" ? -1 : 1;
  const scenka = useSceneValue<string>("scenka", "");
  const showE = bool(useSceneValue<unknown>("pokaz-pole", false)) || scene.active === "pole-e" || scene.focus === "pole-e";
  const circuit = useCircuit();
  const lines = useMagnetLines();

  const sim = useRef<Sim>({
    x: X_FAR,
    dragTo: X_FAR,
    dragging: false,
    hasGrab: false,
    grab: 0,
    manual: false,
    name: "",
    t: 0,
    from: X_FAR,
    pop: 0,
    popTo: 0,
    popped: false,
    phi: 0,
    sign: 1,
    prevFlux: Number.NaN,
    emf: 0,
    needle: 0,
    glow: 0,
    ePhase: 0,
  });
  const magnet = useRef<Group>(null);
  const flip = useRef<Group>(null);
  const hint = useRef<Group>(null);

  // nowy krok przewodnika → nowy pokaz; magnes przeskakuje na miejsce startu „pstrykiem” (bez indukcji)
  useEffect(() => {
    const s = sim.current;
    s.name = scenka;
    s.t = 0;
    s.manual = false;
    const rest: Record<string, number> = { daleko: X_FAR, obok: X_SIDE, wsun: 0, "w-srodku": 0, wysun: X_OUT };
    if (!scene.motion) {
      // ograniczenie ruchu: od razu stan końcowy pokazu
      const end = rest[scenka];
      if (end !== undefined) {
        s.x = end;
        s.prevFlux = Number.NaN;
      }
      return;
    }
    const jump = (to: number) => {
      if (Math.abs(s.x - to) > 0.03) {
        s.pop = 1e-4;
        s.popTo = to;
        s.popped = false;
      }
    };
    if (scenka === "daleko") jump(X_FAR);
    else if (scenka === "obok" && s.x < X_SIDE - 0.02) jump(X_SIDE);
    else if (scenka === "wsun" && s.x < X_SIDE - 0.25) jump(X_SIDE);
    else if (scenka === "w-srodku" || scenka === "wysun") jump(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scenka, scene.step]);

  const drag = useDrag({
    normal: [0, 0, 1],
    point: [0, Y0, 0],
    onStart: () => {
      const s = sim.current;
      s.dragging = true;
      s.manual = true;
      s.hasGrab = false;
      s.dragTo = s.x;
      s.pop = 0;
      s.popped = false;
    },
    onDrag: (p) => {
      const s = sim.current;
      if (!s.hasGrab) {
        s.grab = s.x - p.x;
        s.hasGrab = true;
      }
      s.dragTo = clamp(p.x + s.grab, X_MIN, X_FAR);
    },
    onEnd: () => {
      sim.current.dragging = false;
    },
  });

  useFrame((_, rawDt) => {
    const dt = Math.min(rawDt, 0.05);
    const s = sim.current;
    const m = scene.motion;
    let teleported = false;
    const oscillate = auto || s.name === "tam-i-z-powrotem";

    if (s.dragging) {
      s.x = damp(s.x, s.dragTo, dt, 22);
    } else if (s.pop > 0) {
      s.pop += dt / 0.4;
      if (!s.popped && s.pop >= 0.5) {
        s.x = s.popTo;
        s.popped = true;
        teleported = true;
      }
      if (s.pop >= 1) s.pop = 0;
    } else if (oscillate) {
      s.phi += TWO_PI * 0.22 * tempo * dt * m;
      if (m) s.x = damp(s.x, 0.95 + 0.95 * Math.cos(s.phi), dt, 14);
    } else if (!s.manual && m) {
      s.t += dt;
      const WAIT = 0.9;
      const MOVE = 1.5;
      const HOLD = 2.6;
      if (s.name === "obok") {
        // spokojne dosunięcie z daleka: tak wolno, że wskazówka ledwie drgnie
        s.x = s.x > X_SIDE ? Math.max(X_SIDE, s.x - 0.3 * dt) : s.x;
      } else if (s.name === "wsun" || s.name === "wysun") {
        const start = s.name === "wsun" ? X_SIDE : 0;
        const end = s.name === "wsun" ? 0 : X_OUT;
        if (s.t < WAIT) s.from = s.x;
        else if (s.t < WAIT + MOVE) s.x = s.from + (end - s.from) * smooth((s.t - WAIT) / MOVE);
        else if (s.t < WAIT + MOVE + HOLD) s.x = end;
        else {
          // powtórka pokazu
          s.pop = 1e-4;
          s.popTo = start;
          s.popped = false;
          s.t = 0;
        }
      }
    }

    // ε = −dΦ/dt z rzeczywistego ruchu magnesu
    const flux = coilFlux(s.x, sign);
    if (teleported || Number.isNaN(s.prevFlux) || s.sign !== sign) {
      s.prevFlux = flux;
      s.sign = sign;
    }
    const raw = dt > 0 ? -(flux - s.prevFlux) / dt / EMF_UNIT : 0;
    s.prevFlux = flux;
    s.emf = damp(s.emf, clamp(raw, -2.5, 2.5), dt, 14);
    if (Math.abs(s.emf) < 1e-4) s.emf = 0;

    s.needle = damp(s.needle, clamp(s.emf, -1.15, 1.15) * 0.84, dt, 14);
    const glowTarget = Math.min(1, s.emf * s.emf);
    s.glow = damp(s.glow, glowTarget, dt, glowTarget > s.glow ? 18 : 5);
    // prąd płynie zgodnie ze ścieżką dla ε > 0, elektrony – przeciwnie
    s.ePhase -= s.emf * 0.035 * dt;

    if (magnet.current) {
      magnet.current.position.x = s.x;
      const k = s.pop > 0 ? Math.abs(1 - 2 * s.pop) : 1;
      magnet.current.scale.setScalar(Math.max(0.001, k * k * (3 - 2 * k)));
    }
    if (flip.current) flip.current.rotation.y = m ? damp(flip.current.rotation.y, sign > 0 ? 0 : Math.PI, dt, 10) : sign > 0 ? 0 : Math.PI;
    if (hint.current) hint.current.visible = !s.dragging && !oscillate && (s.manual || s.name === "" || s.name === "swobodnie");
  });

  return (
    <>
      <LabBench size={[5.6, 0.16, 3.6]} position={[0.45, -0.08, 0.55]} />

      {/* prowadnica magnesu */}
      <mesh position={[0.45, Y0, 0]} rotation-z={Math.PI / 2} raycast={noRaycast}>
        <cylinderGeometry args={[0.016, 0.016, 4.7, 12]} />
        <meshStandardMaterial color="#5a5f8f" metalness={0.6} roughness={0.35} />
      </mesh>
      {[-1.9, 2.8].map((x) => (
        <mesh key={x} position={[x, Y0 / 2, 0]} raycast={noRaycast}>
          <cylinderGeometry args={[0.03, 0.045, Y0 + 0.06, 14]} />
          <meshStandardMaterial color="#3a3f6b" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}

      {/* cewka: drut + przezroczysta rurka (karkas) na dwóch podporach */}
      <Part id="cewka" anchor={[-COIL_L / 2 + 0.1, Y0 + R * 0.25, R]}>
        <mesh geometry={circuit.coilGeo}>
          <PartMaterial color={EM.copper} metalness={0.55} roughness={0.35} baseGlow={0.1} />
        </mesh>
      </Part>
      <Part id="cewka" shell>
        <mesh position={[0, Y0, 0]} rotation-z={Math.PI / 2}>
          <cylinderGeometry args={[R - 0.06, R - 0.06, COIL_L + 0.3, 56, 1, true]} />
          <PartMaterial color="#b8c4ff" glass opacity={0.12} iridescence={0} />
        </mesh>
      </Part>
      {[-0.72, 0.72].map((x) => (
        <RoundedBox key={x} args={[0.1, Y0 - R + 0.08, 0.5]} radius={0.03} position={[x, (Y0 - R + 0.08) / 2, 0]} raycast={noRaycast}>
          <meshStandardMaterial color="#2c3058" metalness={0.3} roughness={0.5} />
        </RoundedBox>
      ))}
      <mesh geometry={circuit.leadGeo} raycast={noRaycast}>
        <meshStandardMaterial color={EM.copper} metalness={0.55} roughness={0.38} />
      </mesh>

      <Part id="elektrony" anchor={[0.96, 0.24, 0.9]}>
        <Electrons sim={sim} path={circuit.path} count={circuit.count} />
      </Part>

      <Part id="zarowka" position={BULB} anchor={[0, 0.56, 0]}>
        <Bulb sim={sim} />
      </Part>

      <Part id="wskaznik" position={METER} anchor={[0, 0.58, -0.1]}>
        <Meter sim={sim} />
      </Part>

      <Part id="pole-e" anchor={[0, Y0 + R + 0.2, 0]}>
        <ArrowField
          count={N_ARROWS}
          color={EM.E}
          width={0.03}
          head={0.17}
          anchor="center"
          update={(w) => {
            const e = sim.current.emf;
            const a = Math.min(1, Math.abs(e));
            const dir = e >= 0 ? 1 : -1;
            const r = R + 0.19;
            for (let i = 0; i < N_ARROWS; i++) {
              if (!showE || a < 0.03) {
                w.hide(i);
                continue;
              }
              const th = (i / N_ARROWS) * TWO_PI;
              // pole wirowe: styczne do zwoju, zwrot zgodny z kierunkiem prądu, który napędza
              w.set(i, 0, Y0 + r * Math.cos(th), r * Math.sin(th), 0, -Math.sin(th) * dir, Math.cos(th) * dir, 0.2 + 0.2 * a, 0.5 + 0.5 * a);
            }
          }}
        />
      </Part>

      <group ref={magnet} position={[X_FAR, Y0, 0]}>
        <Part id="magnes" anchor={[MAG_L / 2 + 0.16, 0.02, 0.12]}>
          <group ref={flip}>
            <RoundedBox args={[MAG_L / 2 + 0.02, 0.34, 0.34]} radius={0.045} smoothness={4} position={[-MAG_L / 4, 0, 0]}>
              <PartMaterial color="#6a55e0" glow={EM.B} baseGlow={0.5} roughness={0.5} />
            </RoundedBox>
            <RoundedBox args={[MAG_L / 2 + 0.02, 0.34, 0.34]} radius={0.045} smoothness={4} position={[MAG_L / 4, 0, 0]}>
              <PartMaterial color={EM.metal} baseGlow={0.06} roughness={0.5} />
            </RoundedBox>
            <Glyph text="N" color="#ffffff" size={0.3} position={[-MAG_L / 4, 0, 0]} onTop />
            <Glyph text="S" color={EM.ink} size={0.3} position={[MAG_L / 4, 0, 0]} onTop />
          </group>
          {/* większy, niewidoczny uchwyt – łatwiej złapać magnes palcem, także wewnątrz cewki */}
          <mesh {...drag}>
            <boxGeometry args={[MAG_L + 0.3, 0.7, 0.7]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} side={DoubleSide} />
          </mesh>
        </Part>
        {lines.map((pts, i) => (
          <Line key={i} points={pts} color={EM.B} lineWidth={1.4} transparent opacity={0.34} depthWrite={false} raycast={noRaycast} />
        ))}
        <group ref={hint} position={[0, 0.48, 0]}>
          <Glyph text="↔" color={EM.text} size={0.34} onTop />
        </group>
      </group>
    </>
  );
}

export default function MagnesICewkaScene() {
  return (
    <SceneCanvas
      camera={[2.9, 2.05, 5.25]}
      target={[0.6, 0.62, 0.3]}
      fov={40}
      minDistance={2.5}
      maxDistance={16}
      autoRotate={0.12}
      swing={0.22}
      focusDistance={3.6}
      maxPolarAngle={Math.PI / 2 - 0.04}
    >
      <Settled>
        <Model />
      </Settled>
    </SceneCanvas>
  );
}
