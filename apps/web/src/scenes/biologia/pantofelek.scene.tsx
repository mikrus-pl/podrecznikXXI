/**
 * Pantofelek (Paramecium) — scena wzorcowa zestawu scen.
 * Elementy (id → YAML `parts`): rzeski, blona, cytoplazma, jadro-duze, jadro-male,
 * wodniczka-tetniaca, wodniczka-pokarmowa, bruzda, cytostom, otwor-odbytowy.
 * Stan z kroków przewodnika (`state`): feeding (pokarm wpływa do otworu gębowego), swim (pantofelek płynie).
 */
import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  BufferGeometry,
  CapsuleGeometry,
  CatmullRomCurve3,
  CylinderGeometry,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  Object3D,
  Quaternion,
  Vector3,
} from "three";
import { Part, PartMaterial, SceneCanvas, alignY, blobGeometry, damp, sampleSurface, seeded, useScene, useSceneClock, useSceneValue } from "../kit";

const L = 2.4; // połowa długości ciała
const MOUTH_A = { x: 1.8, y: 0.3 }; // początek bruzdy gębowej (przód)
const MOUTH_B = { x: 0.15, y: -0.12 }; // koniec bruzdy = otwór gębowy

const noRaycast = () => null;

/** Zwężenie ciała wzdłuż osi (x w zakresie −1…1): tępy przód, zaostrzony tył. */
function taper(xu: number) {
  let f = 1;
  if (xu < -0.3) f *= 1 - 0.45 * Math.pow((-xu - 0.3) / 0.7, 1.5);
  if (xu > 0.55) f *= 1 - 0.1 * ((xu - 0.55) / 0.45);
  return f;
}

/** Głębokość bruzdy gębowej w punkcie (x, y) przedniej (+z) strony ciała. */
function grooveDepth(x: number, y: number) {
  const dx = MOUTH_B.x - MOUTH_A.x;
  const dy = MOUTH_B.y - MOUTH_A.y;
  let t = ((x - MOUTH_A.x) * dx + (y - MOUTH_A.y) * dy) / (dx * dx + dy * dy);
  t = Math.min(1, Math.max(0, t));
  const cx = MOUTH_A.x + dx * t;
  const cy = MOUTH_A.y + dy * t;
  const d2 = (x - cx) ** 2 + (y - cy) ** 2;
  const w = Math.exp(-d2 / (2 * 0.2 * 0.2)) * Math.min(1, t / 0.2);
  return (0.08 + 0.24 * t) * w;
}

function deformBody(p: Vector3) {
  const f = taper(p.x);
  p.set(p.x * L, p.y * 0.92 * f, p.z * 0.78 * f);
  if (p.z > 0) p.z = Math.max(0.05, p.z - grooveDepth(p.x, p.y));
}

/** Punkt na przedniej powierzchni ciała nad (x, y). */
function surfacePoint(x: number, y: number, lift = 0): Vector3 {
  const xu = x / L;
  const f = taper(xu);
  const yu = y / (0.92 * f);
  const zu = Math.sqrt(Math.max(0, 1 - xu * xu - yu * yu));
  const z = Math.max(0.05, 0.78 * f * zu - grooveDepth(x, y));
  return new Vector3(x, y, z + lift);
}

function deformNucleus(p: Vector3) {
  // jądro duże: fasolka lekko wygięta, z delikatnie nierówną powierzchnią
  const bump = 1 + 0.04 * Math.sin(p.x * 9) * Math.sin(p.y * 7 + p.z * 5);
  p.set(p.x * 0.66 * bump, p.y * 0.36 * bump, p.z * 0.33 * bump);
  p.y -= 0.16 * (p.x / 0.66) ** 2;
}

/* ───────────────────────── rzęski ───────────────────────── */

const CILIA = 1800;
const CILIUM_LEN = 0.11;

function Cilia({ body }: { body: BufferGeometry }) {
  const ref = useRef<InstancedMesh>(null);
  const clock = useSceneClock();
  const swim = useSceneValue("swim", false);
  const speed = useRef(5);
  const geo = useMemo(() => new CylinderGeometry(0.004, 0.009, CILIUM_LEN, 4, 1).translate(0, CILIUM_LEN / 2, 0), []);
  const roots = useMemo(() => {
    const pts = sampleSurface(body, CILIA, 11);
    const X = new Vector3(1, 0, 0);
    return pts.map(({ position, normal }) => {
      const axis = new Vector3().crossVectors(normal, X);
      if (axis.lengthSq() < 1e-4) axis.set(0, 1, 0);
      axis.normalize();
      return { position, base: alignY(normal), axis, phase: position.x * 2.6 + position.y * 0.6 };
    });
  }, [body]);

  const m = useMemo(() => new Matrix4(), []);
  const q = useMemo(() => new Quaternion(), []);
  const bend = useMemo(() => new Quaternion(), []);
  const one = useMemo(() => new Vector3(1, 1, 1), []);

  const update = (t: number) => {
    const mesh = ref.current;
    if (!mesh) return;
    roots.forEach((r, i) => {
      // fala metachroniczna: rzęski biją po kolei, jak łan zboża na wietrze
      const s = Math.sin(t * speed.current - r.phase);
      const angle = 0.55 * s + 0.25 * Math.max(0, s) ** 3;
      bend.setFromAxisAngle(r.axis, angle);
      q.multiplyQuaternions(bend, r.base);
      m.compose(r.position, q, one);
      mesh.setMatrixAt(i, m);
    });
    mesh.instanceMatrix.needsUpdate = true;
  };

  useLayoutEffect(() => {
    update(0);
    ref.current?.computeBoundingSphere();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roots]);

  useFrame((_, dt) => {
    speed.current = damp(speed.current, swim ? 11 : 5, dt, 2);
    update(clock.current);
  });

  return (
    <instancedMesh ref={ref} args={[geo, undefined, CILIA]}>
      <PartMaterial color="#bdefff" glow="#7fe9ff" baseGlow={0.3} roughness={0.5} opacity={0.7} />
    </instancedMesh>
  );
}

/* ───────────────────── wodniczki tętniące ───────────────────── */

function ContractileVacuole({ position, normal, offset }: { position: [number, number, number]; normal: [number, number, number]; offset: number }) {
  const core = useRef<Mesh>(null);
  const canals = useRef<Group>(null);
  const clock = useSceneClock();
  const { dirs, quat } = useMemo(() => {
    const n = new Vector3(...normal).normalize();
    const u = new Vector3(1, 0, 0).sub(n.clone().multiplyScalar(n.x)).normalize();
    const v = new Vector3().crossVectors(n, u);
    const list = Array.from({ length: 7 }, (_, k) => {
      const a = (k / 7) * Math.PI * 2 + 0.3;
      return u.clone().multiplyScalar(Math.cos(a)).add(v.clone().multiplyScalar(Math.sin(a)));
    });
    return { dirs: list, quat: list.map((d) => alignY(d)) };
  }, [normal]);
  const canalGeo = useMemo(() => new CapsuleGeometry(0.03, 0.3, 4, 10), []);

  useFrame(() => {
    // cykl ~4 s: kanaliki zbierają wodę → pęcherzyk rośnie → gwałtowny skurcz (wypchnięcie wody)
    const c = ((clock.current + offset) % 4) / 4;
    const fill = c < 0.82 ? c / 0.82 : 1 - (c - 0.82) / 0.18;
    const s = 0.45 + 0.6 * fill;
    core.current?.scale.setScalar(s);
    canals.current?.children.forEach((ch) => {
      const k = 1.25 - 0.6 * fill;
      ch.scale.set(k, 1, k);
    });
  });

  return (
    <group position={position}>
      <mesh ref={core}>
        <sphereGeometry args={[0.2, 32, 24]} />
        <PartMaterial color="#38e8ff" opacity={0.85} baseGlow={0.3} />
      </mesh>
      <group ref={canals}>
        {dirs.map((d, i) => (
          <mesh key={i} geometry={canalGeo} position={d.clone().multiplyScalar(0.36)} quaternion={quat[i]}>
            <PartMaterial color="#7ff3ff" opacity={0.75} baseGlow={0.2} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ───────────────────── wodniczki pokarmowe ───────────────────── */

const FOOD_VACUOLES = 7;

function FoodVacuoles() {
  const group = useRef<Group>(null);
  const clock = useSceneClock();
  const items = useMemo(() => {
    const rnd = seeded(5);
    return Array.from({ length: FOOD_VACUOLES }, (_, i) => ({ phase: (i / FOOD_VACUOLES) * Math.PI * 2, r: 0.11 + rnd() * 0.07 }));
  }, []);
  useFrame(() => {
    // cyklóza: cytoplazma krąży i niesie wodniczki; w drodze pokarm się trawi, wodniczka maleje
    const t = clock.current * 0.12;
    group.current?.children.forEach((ch, i) => {
      const it = items[i]!;
      const a = it.phase + t;
      ch.position.set(1.3 * Math.cos(a), -0.08 + 0.3 * Math.sin(a), 0.04 + 0.16 * Math.sin(2 * a));
      const digest = 0.55 + 0.45 * (0.5 + 0.5 * Math.cos(a - 0.4));
      ch.scale.setScalar(digest);
    });
  });
  return (
    <group ref={group}>
      {items.map((it, i) => (
        <mesh key={i}>
          <sphereGeometry args={[it.r, 24, 18]} />
          <PartMaterial color={i % 2 ? "#ffcc33" : "#b8e04a"} opacity={0.92} baseGlow={0.18} />
        </mesh>
      ))}
    </group>
  );
}

/* ───────────────────── tło: drobinki w wodzie, pokarm ───────────────────── */

function WaterParticles() {
  const ref = useRef<BufferGeometry>(null);
  const clock = useSceneClock();
  const swim = useSceneValue("swim", false);
  const flow = useRef(0.05);
  const base = useMemo(() => {
    const rnd = seeded(3);
    return Float32Array.from({ length: 420 * 3 }, (_, i) => (i % 3 === 0 ? (rnd() - 0.5) * 14 : (rnd() - 0.5) * 7));
  }, []);
  const offset = useRef(0);
  const last = useRef(0);
  useFrame((_, dt) => {
    flow.current = damp(flow.current, swim ? 1.6 : 0.05, dt, 2);
    const dtc = clock.current - last.current;
    last.current = clock.current;
    offset.current += dtc * flow.current;
    const attr = ref.current?.getAttribute("position");
    if (!attr) return;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < arr.length; i += 3) {
      arr[i] = ((((base[i]! - offset.current + 7) % 14) + 14) % 14) - 7;
      arr[i + 1] = base[i + 1]! + 0.08 * Math.sin(clock.current * 0.5 + i);
      arr[i + 2] = base[i + 2]!;
    }
    attr.needsUpdate = true;
  });
  return (
    <points raycast={noRaycast}>
      <bufferGeometry ref={ref}>
        <bufferAttribute attach="attributes-position" args={[base.slice(), 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.035} color="#9fdcff" transparent opacity={0.55} depthWrite={false} sizeAttenuation />
    </points>
  );
}

const FOOD = 26;

/** Bakterie i drobiny pokarmu zagarniane rzęskami do bruzdy i otworu gębowego. */
function FoodStream({ mouth }: { mouth: Vector3 }) {
  const ref = useRef<InstancedMesh>(null);
  const clock = useSceneClock();
  const feeding = useSceneValue("feeding", false);
  const vis = useRef(0);
  const paths = useMemo(() => {
    const rnd = seeded(9);
    return Array.from({ length: FOOD }, (_, i) => ({
      start: new Vector3(mouth.x + 0.6 + rnd() * 1.8, mouth.y + (rnd() - 0.3) * 1.6, mouth.z + 0.9 + rnd() * 1.2),
      swirl: rnd() * Math.PI * 2,
      k: i / FOOD,
    }));
  }, [mouth]);
  const o = useMemo(() => new Object3D(), []);
  useFrame((_, dt) => {
    vis.current = damp(vis.current, feeding ? 1 : 0, dt, 3);
    const mesh = ref.current;
    if (!mesh) return;
    mesh.visible = vis.current > 0.02;
    paths.forEach((p, i) => {
      const u = (clock.current * 0.22 + p.k) % 1;
      const e = u * u;
      o.position.lerpVectors(p.start, mouth, e);
      o.position.x += 0.15 * Math.sin(u * 9 + p.swirl) * (1 - e);
      o.position.y += 0.15 * Math.cos(u * 7 + p.swirl) * (1 - e);
      o.scale.setScalar(vis.current * (u > 0.94 ? (1 - u) / 0.06 : 1));
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, FOOD]} raycast={noRaycast} frustumCulled={false}>
      <capsuleGeometry args={[0.018, 0.045, 2, 6]} />
      <meshStandardMaterial color="#b8ff5a" emissive="#9be15d" emissiveIntensity={0.6} />
    </instancedMesh>
  );
}

/** Drobne ziarnistości w cytoplazmie. */
function Granules() {
  const positions = useMemo(() => {
    const rnd = seeded(21);
    const out: number[] = [];
    while (out.length < 520 * 3) {
      const x = (rnd() * 2 - 1) * 0.92;
      const y = (rnd() * 2 - 1) * 0.92;
      const z = (rnd() * 2 - 1) * 0.92;
      if (x * x + y * y + z * z > 0.85) continue;
      const f = taper(x);
      out.push(x * L * 0.9, y * 0.8 * f, z * 0.62 * f);
    }
    return Float32Array.from(out);
  }, []);
  return (
    <points raycast={noRaycast}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#c9f1ff" transparent opacity={0.45} depthWrite={false} />
    </points>
  );
}

/* ───────────────────────── całość ───────────────────────── */

function Paramecium() {
  const root = useRef<Group>(null);
  const scene = useScene();
  const clock = useSceneClock();
  const roll = useRef(1);
  const body = useMemo(() => blobGeometry(deformBody, 128, 72), []);
  const inner = useMemo(() => body.clone().scale(0.9, 0.86, 0.8), [body]);
  const nucleus = useMemo(() => blobGeometry(deformNucleus, 64, 40), []);
  const mouth = useMemo(() => surfacePoint(MOUTH_B.x, MOUTH_B.y, -0.02), []);
  const anus = useMemo(() => surfacePoint(-1.6, -0.32, 0.0), []);
  const groove = useMemo(() => {
    const pts = Array.from({ length: 14 }, (_, i) => {
      const t = i / 13;
      return surfacePoint(MOUTH_A.x + (MOUTH_B.x - MOUTH_A.x) * t, MOUTH_A.y + (MOUTH_B.y - MOUTH_A.y) * t, 0.03);
    });
    return new CatmullRomCurve3(pts);
  }, []);
  const gullet = useMemo(() => {
    const dir = new Vector3(-0.5, -0.1, -1).normalize();
    return { pos: mouth.clone().add(dir.clone().multiplyScalar(0.22)), quat: alignY(dir.clone().negate()) };
  }, [mouth]);

  useFrame((_, dt) => {
    const g = root.current;
    if (!g) return;
    // pantofelek płynie, obracając się wokół długiej osi; zatrzymuje się, gdy uczeń coś ogląda
    const calm = scene.active || scene.focus || scene.hovered ? 0 : 1;
    roll.current = damp(roll.current, calm, dt, 2);
    g.rotation.x = 0.32 * Math.sin(clock.current * 0.35) * roll.current;
    g.position.y = 0.06 * Math.sin(clock.current * 0.8) * roll.current;
  });

  return (
    <group ref={root} rotation={[0, 0, 0.06]}>
      <Part id="blona" shell anchor={[-0.7, 0.86, 0.25]}>
        <mesh geometry={body}>
          <PartMaterial color="#8fe9ff" glass opacity={0.26} baseGlow={0.05} />
        </mesh>
      </Part>

      <Part id="rzeski" anchor={[2.15, 0.6, 0.3]}>
        <Cilia body={body} />
      </Part>

      <Part id="cytoplazma" layer={1} anchor={[-1.15, -0.22, 0.32]}>
        <mesh geometry={inner}>
          <PartMaterial color="#2fa6c9" glass opacity={0.2} baseGlow={0.08} />
        </mesh>
        <Granules />
      </Part>

      <Part id="jadro-duze" position={[-0.15, 0.12, -0.05]} rotation={[0, 0, 0.12]} anchor={[0, 0.05, 0.34]}>
        <mesh geometry={nucleus}>
          <PartMaterial color="#ff4f8b" baseGlow={0.12} roughness={0.55} />
        </mesh>
      </Part>

      <Part id="jadro-male" position={[0.32, 0.36, 0.0]} anchor={[0, 0, 0.14]}>
        <mesh>
          <sphereGeometry args={[0.12, 32, 24]} />
          <PartMaterial color="#b48cff" baseGlow={0.2} />
        </mesh>
      </Part>

      <Part id="wodniczka-tetniaca" anchor={[1.25, 0.42, -0.05]}>
        <ContractileVacuole position={[1.25, 0.36, -0.28]} normal={[0, 0.55, -0.83]} offset={0} />
        <ContractileVacuole position={[-1.2, 0.3, -0.25]} normal={[0, 0.55, -0.83]} offset={2} />
      </Part>

      <Part id="wodniczka-pokarmowa" anchor={[-0.55, -0.38, 0.12]}>
        <FoodVacuoles />
      </Part>

      <Part id="bruzda" anchor={[1.05, 0.12, 0.62]}>
        <mesh>
          <tubeGeometry args={[groove, 48, 0.045, 10, false]} />
          <PartMaterial color="#c6ff3d" opacity={0.55} baseGlow={0.25} />
        </mesh>
      </Part>

      <Part id="cytostom" anchor={[mouth.x, mouth.y, mouth.z + 0.06]}>
        <mesh position={mouth} quaternion={alignY(new Vector3(0.1, -0.15, 1))}>
          <torusGeometry args={[0.12, 0.035, 12, 32]} />
          <PartMaterial color="#ffcc33" baseGlow={0.3} />
        </mesh>
        {/* gardziel: kanał, którym pokarm wędruje w głąb komórki */}
        <mesh position={gullet.pos} quaternion={gullet.quat}>
          <coneGeometry args={[0.1, 0.42, 20, 1, true]} />
          <PartMaterial color="#ffb347" opacity={0.7} baseGlow={0.2} />
        </mesh>
      </Part>

      <Part id="otwor-odbytowy" anchor={[anus.x, anus.y, anus.z + 0.05]}>
        <mesh position={anus} quaternion={alignY(new Vector3(-0.2, -0.3, 1))}>
          <torusGeometry args={[0.075, 0.028, 10, 28]} />
          <PartMaterial color="#ff8a3d" baseGlow={0.3} />
        </mesh>
      </Part>

      <FoodStream mouth={mouth} />
    </group>
  );
}

export default function PantofelekScene() {
  return (
    <SceneCanvas camera={[0.8, 1.5, 6.6]} fov={38} minDistance={2.2} maxDistance={12} autoRotate={0.25} swing={0.5} focusDistance={3.9}>
      <Paramecium />
      <WaterParticles />
    </SceneCanvas>
  );
}
