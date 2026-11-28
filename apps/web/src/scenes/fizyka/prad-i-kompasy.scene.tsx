/**
 * Prąd odchyla kompas – doświadczenie Oersteda (1820).
 * Pionowy miedziany przewód przechodzi przez szklaną płytkę, na płytce dwa pierścienie kompasów.
 *
 * Elementy (id → YAML `parts`): przewod, elektrony, kompasy, linie, plytka.
 * Wartości z `controls`/`state`:
 *   prad      – czy prąd płynie (domyślnie false)
 *   natezenie – natężenie prądu w amperach, 0–10 (domyślnie 6)
 *   kierunek  – umowny kierunek prądu: "gora" | "dol" (domyślnie "gora")
 *   linie     – czy rysować linie pola magnetycznego przewodu (domyślnie false)
 *
 * Fizyka (liczona z modelu, nie wpisana na sztywno):
 *   pole przewodu  B = K·I/r · (ŷ × r̂)   – dla prądu „w górę” okrąża przewód przeciwnie do ruchu wskazówek zegara
 *                                          (patrząc z góry); w punkcie r̂ = x̂ ma kierunek −ẑ,
 *   pole Ziemi     B_Z = (0, 0, −1)      – „północ” jest w głębi sceny; jednostką pola jest pole Ziemi,
 *   igła kompasu ustawia się wzdłuż SUMY obu pól i dochodzi do kierunku z tłumionymi drganiami
 *   (moment siły ∝ |B|·sin kąta), więc w silniejszym polu drga szybciej.
 * Elektrony suną przeciwnie do umownego kierunku prądu. Ich rozmiar i prędkość są umowne.
 */
import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { ConeGeometry, Object3D, type Group, type InstancedMesh, type MeshBasicMaterial } from "three";
import { Arrow, Part, PartMaterial, SceneCanvas, damp, seeded, useScene, useSceneClock, useSceneValue, type Vec3 } from "../kit";
import { EM } from "./em";
import { GlowFloor, Readout, Settled, bool, noRaycast, num } from "./lab";

const WIRE_BOTTOM = -1.3;
const WIRE_TOP = 2.5;
const WIRE_R = 0.085;
const PLATE_R = 2.6;
/** pole przewodu w jednostkach pola Ziemi: B = K·I/r (I w amperach, r w jednostkach sceny) */
const K_WIRE = 0.75;
/** sprężystość i tłumienie igły (moment siły ∝ |B|·sin Δ) */
const SPRING = 28;
const DAMPING = 5;

interface Compass {
  x: number;
  z: number;
  r: number;
}

const COMPASSES: Compass[] = [
  { r: 1.0, n: 8, off: 0 },
  { r: 1.9, n: 12, off: Math.PI / 12 },
].flatMap(({ r, n, off }) =>
  Array.from({ length: n }, (_, i) => {
    const a = off + (i / n) * Math.PI * 2;
    return { x: r * Math.cos(a), z: r * Math.sin(a), r };
  }),
);

/** kierunek igły dla pola (bx, bz): obrót wokół osi y, przy którym lokalna oś +x wskazuje wzdłuż pola */
const heading = (bx: number, bz: number) => Math.atan2(-bz, bx);

/** Kompasy: podstawki i igły rysowane instancjami; igły liczone jak małe magnesy w polu wypadkowym. */
function Compasses({ current }: { current: RefObject<number> }) {
  const scene = useScene();
  const north = useRef<InstancedMesh>(null);
  const south = useRef<InstancedMesh>(null);
  const bases = useRef<InstancedMesh>(null);
  const rims = useRef<InstancedMesh>(null);
  const pivots = useRef<InstancedMesh>(null);
  const o = useMemo(() => new Object3D(), []);
  const geo = useMemo(() => {
    // płaski „listek” igły: ostrosłup o podstawie w osi obrotu i wierzchołku na końcu igły
    const tip = () => new ConeGeometry(0.062, 0.25, 4).rotateZ(-Math.PI / 2).translate(0.125, 0, 0).scale(1, 0.25, 1);
    return { north: tip(), south: tip().rotateY(Math.PI) };
  }, []);
  const state = useMemo(() => {
    const n = COMPASSES.length;
    const theta = new Float32Array(n).fill(heading(0, -1));
    const omega = new Float32Array(n);
    return { theta, omega, placed: false };
  }, []);

  useFrame((_, rawDt) => {
    const nMesh = north.current;
    const sMesh = south.current;
    if (!nMesh || !sMesh) return;
    if (!state.placed && bases.current && rims.current && pivots.current) {
      COMPASSES.forEach((c, i) => {
        o.rotation.set(0, 0, 0);
        o.position.set(c.x, 0.03, c.z);
        o.updateMatrix();
        bases.current!.setMatrixAt(i, o.matrix);
        o.position.set(c.x, 0.06, c.z);
        o.rotation.set(Math.PI / 2, 0, 0);
        o.updateMatrix();
        rims.current!.setMatrixAt(i, o.matrix);
        o.rotation.set(0, 0, 0);
        o.position.set(c.x, 0.085, c.z);
        o.updateMatrix();
        pivots.current!.setMatrixAt(i, o.matrix);
      });
      bases.current.instanceMatrix.needsUpdate = true;
      rims.current.instanceMatrix.needsUpdate = true;
      pivots.current.instanceMatrix.needsUpdate = true;
      state.placed = true;
    }
    const I = current.current;
    const dt = Math.min(rawDt, 0.05);
    const h = dt / 3;
    for (let i = 0; i < COMPASSES.length; i++) {
      const c = COMPASSES[i]!;
      const cx = c.x / c.r;
      const cz = c.z / c.r;
      const bw = (K_WIRE * I) / c.r;
      // ŷ × r̂ = (cz, 0, −cx)
      const bx = bw * cz;
      const bz = -1 + bw * -cx;
      const target = heading(bx, bz);
      const strength = Math.hypot(bx, bz);
      if (!scene.motion) {
        state.theta[i] = target;
        state.omega[i] = 0;
      } else {
        let th = state.theta[i]!;
        let om = state.omega[i]!;
        for (let k = 0; k < 3; k++) {
          om += (-SPRING * strength * Math.sin(th - target) - DAMPING * om) * h;
          th += om * h;
        }
        state.theta[i] = th;
        state.omega[i] = om;
      }
      o.position.set(c.x, 0.085, c.z);
      o.rotation.set(0, state.theta[i]!, 0);
      o.updateMatrix();
      nMesh.setMatrixAt(i, o.matrix);
      sMesh.setMatrixAt(i, o.matrix);
    }
    nMesh.instanceMatrix.needsUpdate = true;
    sMesh.instanceMatrix.needsUpdate = true;
  });

  const n = COMPASSES.length;
  return (
    <>
      <instancedMesh ref={bases} args={[undefined, undefined, n]} frustumCulled={false}>
        <cylinderGeometry args={[0.28, 0.28, 0.06, 40]} />
        <PartMaterial color="#14132a" roughness={0.85} metalness={0} clearcoat={0} />
      </instancedMesh>
      <instancedMesh ref={rims} args={[undefined, undefined, n]} frustumCulled={false}>
        <torusGeometry args={[0.28, 0.016, 10, 48]} />
        <PartMaterial color={EM.metal} metalness={0.7} roughness={0.3} />
      </instancedMesh>
      <instancedMesh ref={pivots} args={[undefined, undefined, n]} frustumCulled={false}>
        <sphereGeometry args={[0.022, 12, 10]} />
        <PartMaterial color={EM.metal} metalness={0.7} roughness={0.3} />
      </instancedMesh>
      <instancedMesh ref={north} args={[geo.north, undefined, n]} frustumCulled={false}>
        <PartMaterial color="#5b45d6" glow={EM.B} baseGlow={0.75} roughness={0.8} clearcoat={0} envMapIntensity={0.1} />
      </instancedMesh>
      <instancedMesh ref={south} args={[geo.south, undefined, n]} frustumCulled={false}>
        <PartMaterial color="#7d829f" glow={EM.metal} baseGlow={0.08} roughness={0.8} clearcoat={0} envMapIntensity={0.1} />
      </instancedMesh>
    </>
  );
}

const N_E = 34;

/** Elektrony w przewodzie: bez prądu tylko drgają w miejscu, z prądem suną przeciwnie do umownego kierunku. */
function Electrons({ current }: { current: RefObject<number> }) {
  const clock = useSceneClock();
  const scene = useScene();
  const ref = useRef<InstancedMesh>(null);
  const seeds = useMemo(() => {
    const rnd = seeded(11);
    return Array.from({ length: N_E }, (_, i) => ({
      u: (i + rnd() * 0.6) / N_E,
      a: rnd() * Math.PI * 2,
      r: 0.012 + rnd() * 0.038,
      p: rnd() * Math.PI * 2,
      f: 5 + rnd() * 6,
    }));
  }, []);
  const shift = useRef(0);
  const o = useMemo(() => new Object3D(), []);
  useFrame((_, dt) => {
    const mesh = ref.current;
    if (!mesh) return;
    const len = WIRE_TOP - WIRE_BOTTOM - 0.2;
    // elektrony są ujemne: płyną przeciwnie do umownego kierunku prądu
    shift.current -= ((current.current * 0.06) / len) * Math.min(dt, 0.05) * scene.motion;
    const t = clock.current;
    for (let i = 0; i < N_E; i++) {
      const s = seeds[i]!;
      let u = (s.u + shift.current) % 1;
      if (u < 0) u += 1;
      o.position.set(
        Math.cos(s.a) * s.r + 0.01 * Math.sin(t * s.f + s.p),
        WIRE_BOTTOM + 0.1 + u * len + 0.018 * Math.sin(t * s.f * 0.8 + s.p * 2),
        Math.sin(s.a) * s.r + 0.01 * Math.cos(t * s.f * 1.1 + s.p),
      );
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, N_E]} frustumCulled={false}>
      <sphereGeometry args={[0.034, 16, 12]} />
      <PartMaterial color={EM.minus} baseGlow={0.75} roughness={0.7} clearcoat={0} envMapIntensity={0.2} />
    </instancedMesh>
  );
}

/** Linie pola magnetycznego przewodu: okręgi z grotami. Jaśniejsze bliżej przewodu i przy większym prądzie. */
const RINGS: { r: number; y: number; k: number }[] = [
  { r: 0.5, y: 0.03, k: 1 },
  { r: 1.45, y: 0.03, k: 0.62 },
  { r: 2.35, y: 0.03, k: 0.4 },
  { r: 0.5, y: 1.35, k: 0.55 },
  { r: 0.5, y: -0.75, k: 0.55 },
];
const HEADS = RINGS.flatMap((ring, ri) => {
  const n = ring.r < 1 ? 3 : ring.r < 2 ? 4 : 6;
  return Array.from({ length: n }, (_, i) => ({ ri, a: ((i + 0.5 * (ri % 2)) / n) * Math.PI * 2 }));
});

function FieldRings({ current, show }: { current: RefObject<number>; show: boolean }) {
  const group = useRef<Group>(null);
  const mats = useRef<(MeshBasicMaterial | null)[]>([]);
  const fade = useRef(0);
  const shown = useRef(1);
  // grot z wierzchołkiem w stronę −z; obrót wokół y o −a ustawia go wzdłuż (sin a, 0, −cos a)
  const head = useMemo(() => new ConeGeometry(0.055, 0.17, 14).rotateX(-Math.PI / 2), []);
  useFrame((_, dt) => {
    const I = current.current;
    const sign = I >= 0 ? 1 : -1;
    const want = show && Math.abs(I) > 0.05 ? Math.min(1, 0.35 + Math.abs(I) / 9) : 0;
    // zmiana kierunku prądu: linie gasną, odwracają się i zapalają na nowo
    const target = sign === shown.current ? want : 0;
    fade.current = damp(fade.current, target, dt, 9);
    if (sign !== shown.current && fade.current < 0.04) shown.current = sign;
    const g = group.current;
    if (!g) return;
    g.visible = fade.current > 0.01;
    // odbicie lustrzane odwraca zwrot obiegu (grotów)
    g.scale.z = shown.current;
    RINGS.forEach((ring, i) => {
      const m = mats.current[i];
      if (m) m.opacity = fade.current * ring.k;
    });
  });
  return (
    <group ref={group} visible={false}>
      {RINGS.map((ring, i) => (
        <group key={i} position={[0, ring.y, 0]}>
          <mesh rotation-x={Math.PI / 2} raycast={noRaycast}>
            <torusGeometry args={[ring.r, 0.013, 8, 96]} />
            <meshBasicMaterial
              ref={(m) => {
                mats.current[i] = m;
              }}
              color={EM.B}
              transparent
              opacity={0}
              depthWrite={false}
              toneMapped={false}
            />
          </mesh>
          {HEADS.filter((h) => h.ri === i).map((h, j) => (
            // prąd w górę: pole biegnie w stronę malejącego kąta, czyli (sin a, 0, −cos a)
            <mesh key={j} geometry={head} position={[ring.r * Math.cos(h.a), 0, ring.r * Math.sin(h.a)]} rotation={[0, -h.a, 0]} raycast={noRaycast}>
              <meshBasicMaterial color={EM.B} transparent opacity={0.95 * ring.k + 0.05} toneMapped={false} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

const UP_FROM: Vec3 = [0.34, 1.3, 0];
const UP_TO: Vec3 = [0.34, 2.15, 0];
const EL_FROM: Vec3 = [-0.34, 2.15, 0];
const EL_TO: Vec3 = [-0.34, 1.3, 0];
const NORTH_FROM: Vec3 = [1.5, 0.035, -1.35];
const NORTH_TO: Vec3 = [1.5, 0.035, -2.05];

function Model() {
  const scene = useScene();
  const on = bool(useSceneValue<unknown>("prad", false));
  const amps = num(useSceneValue<unknown>("natezenie", 6), 6);
  const up = useSceneValue<string>("kierunek", "gora") !== "dol";
  const lines = bool(useSceneValue<unknown>("linie", false)) || scene.active === "linie" || scene.focus === "linie";
  const flowing = on && amps > 0;

  /** prąd ze znakiem (+ w górę), wygładzony, żeby igły i elektrony nie skakały */
  const current = useRef(0);
  useFrame((_, dt) => {
    const target = on ? (up ? amps : -amps) : 0;
    current.current = scene.motion ? damp(current.current, target, dt, 12) : target;
  });

  return (
    <>
      <Part id="plytka" shell anchor={[-1.75, 0.03, 1.75]}>
        <mesh position={[0, -0.02, 0]}>
          <cylinderGeometry args={[PLATE_R, PLATE_R, 0.04, 96]} />
          <PartMaterial color="#a9b8ff" glass opacity={0.16} />
        </mesh>
        <mesh rotation-x={Math.PI / 2} position={[0, -0.02, 0]}>
          <torusGeometry args={[PLATE_R, 0.022, 10, 120]} />
          <PartMaterial color={EM.metal} metalness={0.6} roughness={0.35} opacity={0.8} />
        </mesh>
      </Part>
      {/* nóżki płytki */}
      {[0.5, 2.6, 4.7].map((a) => (
        <mesh key={a} position={[2.35 * Math.cos(a), -0.67, 2.35 * Math.sin(a)]} raycast={noRaycast}>
          <cylinderGeometry args={[0.03, 0.03, 1.26, 12]} />
          <meshStandardMaterial color="#3a3f6b" metalness={0.5} roughness={0.4} />
        </mesh>
      ))}

      <Part id="przewod" shell anchor={[0.06, 2.3, 0.08]}>
        <mesh position={[0, (WIRE_TOP + WIRE_BOTTOM) / 2, 0]}>
          <cylinderGeometry args={[WIRE_R, WIRE_R, WIRE_TOP - WIRE_BOTTOM, 32]} />
          <PartMaterial color={EM.copper} glass opacity={0.34} baseGlow={0.12} iridescence={0} />
        </mesh>
        {[WIRE_TOP, WIRE_BOTTOM].map((y) => (
          <mesh key={y} position={[0, y, 0]}>
            <cylinderGeometry args={[0.13, 0.13, 0.14, 24]} />
            <PartMaterial color="#3a3f6b" metalness={0.6} roughness={0.35} />
          </mesh>
        ))}
      </Part>

      <Part id="elektrony" anchor={[0.07, 0.72, 0.07]}>
        <Electrons current={current} />
      </Part>

      <Part id="kompasy" anchor={[1.0, 0.16, 0]}>
        <Compasses current={current} />
      </Part>

      <Part id="linie" anchor={[0, 0.06, 1.45]}>
        <FieldRings current={current} show={lines} />
      </Part>

      {/* kierunek prądu (umowny) i kierunek ruchu elektronów */}
      {flowing && (
        <>
          <Arrow from={up ? UP_FROM : UP_TO} to={up ? UP_TO : UP_FROM} color={EM.energy} width={0.028} head={0.2} />
          <Readout position={[0.86, 2.12, 0]} label="prąd" value={up ? "↑" : "↓"} color={EM.energy} small />
          <Arrow from={up ? EL_FROM : EL_TO} to={up ? EL_TO : EL_FROM} color={EM.minus} width={0.028} head={0.2} />
          <Readout position={[-0.98, 2.12, 0]} label="elektrony" value={up ? "↓" : "↑"} color={EM.minus} small />
        </>
      )}

      {/* strona świata: tam wskazują igły, gdy prąd nie płynie */}
      <Arrow from={NORTH_FROM} to={NORTH_TO} color="#d9dcef" width={0.02} head={0.16} opacity={0.75} />
      <Readout position={[1.5, 0.34, -2.3]} label="pole Ziemi" value="północ" color="#d9dcef" small dim />
    </>
  );
}

export default function PradIKompasyScene() {
  return (
    <SceneCanvas camera={[2.5, 4.6, 6.0]} target={[0, 0.4, 0]} fov={40} minDistance={2.5} maxDistance={15} autoRotate={0.15} swing={0.3} focusDistance={3.4}>
      <Settled>
        <Model />
      </Settled>
      <GlowFloor radius={3.6} y={-1.3} color="#5b6cff" />
    </SceneCanvas>
  );
}
