/**
 * Jak przygotować preparat świeży (mikroskopowy) – animacja krok po kroku.
 * Na szkiełku podstawowym: kropla wody → materiał (komórki nabłonka z policzka) → szkiełko nakrywkowe
 * opuszczane pod kątem (bez pęcherzyków powietrza) → kropla barwnika przy krawędzi → bibuła wciąga barwnik
 * pod szkiełko → preparat gotowy.
 * Elementy (id → YAML `parts`): szkielko-podstawowe, pipeta, kropla, patyczek, material, szkielko-nakrywkowe,
 * igla, barwnik, bibula.
 * Stan: etap (0…6) – 0 puste szkiełko, 1 kropla wody, 2 materiał, 3 szkiełko nakrywkowe, 4 kropla barwnika,
 * 5 bibuła wciąga barwnik, 6 preparat gotowy. Narzędzia same podjeżdżają, wykonują ruch i wracają na miejsce.
 */
import { useMemo, useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { Color, Euler, Group, InstancedMesh, Mesh, MeshPhysicalMaterial, Object3D, Vector3 } from "three";
import { Part, PartMaterial, SceneCanvas, seeded, smooth, useSceneValue } from "../kit";
import { noRaycast } from "./cell-parts";

type V3 = [number, number, number];
/** klatka kluczowa: [etap, położenie, obrót] */
type KF = [number, V3, V3];

const SLIDE_TOP = 0.035;
const COVER = 0.75;
const PI = Math.PI;

function sample(frames: KF[], s: number, pos: Vector3, rot: Euler) {
  const first = frames[0]!;
  const last = frames[frames.length - 1]!;
  let a = first;
  let b = first;
  let t = 0;
  if (s <= first[0]) {
    a = b = first;
  } else if (s >= last[0]) {
    a = b = last;
  } else {
    for (let i = 0; i < frames.length - 1; i++) {
      const f0 = frames[i]!;
      const f1 = frames[i + 1]!;
      if (s >= f0[0] && s <= f1[0]) {
        a = f0;
        b = f1;
        t = smooth((s - f0[0]) / Math.max(1e-6, f1[0] - f0[0]));
        break;
      }
    }
  }
  pos.set(a[1][0] + (b[1][0] - a[1][0]) * t, a[1][1] + (b[1][1] - a[1][1]) * t, a[1][2] + (b[1][2] - a[1][2]) * t);
  rot.set(a[2][0] + (b[2][0] - a[2][0]) * t, a[2][1] + (b[2][1] - a[2][1]) * t, a[2][2] + (b[2][2] - a[2][2]) * t);
}

const range = (s: number, a: number, b: number) => smooth((s - a) / (b - a));

/* ───────────────────────── klatki kluczowe narzędzi ───────────────────────── */

const PIPETTE_REST: KF = [0, [-2.55, 0.09, 1.05], [-PI / 2, 0, 0.15]];
const PIPETTE: KF[] = [
  PIPETTE_REST,
  [0.3, [0, 1.3, 0], [0, 0, 0]],
  [0.45, [0, 0.5, 0], [0, 0, 0]],
  [0.72, [0, 0.5, 0], [0, 0, 0]],
  [0.86, [0, 1.3, 0], [0, 0, 0]],
  [1.0, PIPETTE_REST[1], PIPETTE_REST[2]],
];

const SWAB_REST: V3 = [2.05, 0.08, 1.2];
const SWAB: KF[] = [
  [1.0, SWAB_REST, [-PI / 2, 0, -0.2]],
  [1.25, [0.1, 0.9, 0.15], [0.3, 0, -0.5]],
  [1.36, [0.03, 0.09, 0.02], [0.3, 0, -0.5]],
  [1.72, [0.03, 0.09, 0.02], [0.3, 0, -0.5]],
  [1.86, [0.1, 0.9, 0.15], [0.3, 0, -0.5]],
  [2.0, SWAB_REST, [-PI / 2, 0, -0.2]],
];

const COVER_REST: V3 = [1.0, 0.03, -1.05];
const COVER_KF: KF[] = [
  [2.0, COVER_REST, [0, 0, 0]],
  [2.3, [-0.38, 0.75, 0], [0, 0, PI / 4]],
  [2.42, [-0.38, SLIDE_TOP + 0.006, 0], [0, 0, PI / 4]],
  [2.92, [-0.38, SLIDE_TOP + 0.006, 0], [0, 0, 0]],
];

const NEEDLE_REST: KF = [2.0, [-2.1, 0.05, -1.0], [0, 0.4, -PI / 2]];
const NEEDLE: KF[] = [
  NEEDLE_REST,
  [2.3, [0.26, 0.9, 0.12], [0.55, 0, -0.85]],
  [2.42, [0.16, 0.56, 0.05], [0.55, 0, -0.85]],
  [2.92, [0.38, 0.07, 0.05], [0.55, 0, -0.85]],
  [3.05, [0.9, 0.7, 0.3], [0.55, 0, -0.85]],
  [3.2, NEEDLE_REST[1], NEEDLE_REST[2]],
];

const STAIN_PIPETTE_REST: V3 = [2.35, 0.34, -0.75];
const STAIN_PIPETTE: KF[] = [
  [3.0, STAIN_PIPETTE_REST, [0, 0, 0]],
  [3.3, [0.47, 1.1, 0], [0, 0, 0]],
  [3.45, [0.47, 0.36, 0], [0, 0, 0]],
  [3.72, [0.47, 0.36, 0], [0, 0, 0]],
  [3.86, [0.47, 1.1, 0], [0, 0, 0]],
  [4.0, STAIN_PIPETTE_REST, [0, 0, 0]],
];

const PAPER_REST: V3 = [-2.3, 0.02, -0.3];
const PAPER: KF[] = [
  [4.0, PAPER_REST, [0, 0.4, 0]],
  [4.25, [-0.72, 0.5, 0], [0, 0, 0]],
  [4.36, [-0.72, SLIDE_TOP + 0.012, 0], [0, 0, 0]],
  [4.92, [-0.72, SLIDE_TOP + 0.012, 0], [0, 0, 0]],
  [5.1, PAPER_REST, [0, 0.4, 0]],
];

/* ───────────────────────── narzędzia ───────────────────────── */

/** Grupa, która co klatkę ustawia się według klatek kluczowych. */
function Animated({ frames, stage, children }: { frames: KF[]; stage: { current: number }; children: ReactNode }) {
  const ref = useRef<Group>(null);
  const pos = useMemo(() => new Vector3(), []);
  const rot = useMemo(() => new Euler(), []);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    sample(frames, stage.current, pos, rot);
    g.position.copy(pos);
    g.rotation.copy(rot);
  });
  return <group ref={ref}>{children}</group>;
}

function Pipette({ bulb = "#ff4f5e", liquid }: { bulb?: string; liquid?: string }) {
  return (
    <group>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.05, 0.02, 1.0, 24]} />
        <PartMaterial color="#e6f8ff" glass opacity={0.35} />
      </mesh>
      {liquid && (
        <mesh position={[0, 0.16, 0]}>
          <cylinderGeometry args={[0.03, 0.016, 0.3, 16]} />
          <PartMaterial color={liquid} opacity={0.85} baseGlow={0.25} />
        </mesh>
      )}
      <mesh position={[0, 1.12, 0]}>
        <capsuleGeometry args={[0.1, 0.2, 8, 20]} />
        <PartMaterial color={bulb} roughness={0.6} />
      </mesh>
    </group>
  );
}

/** Kropla tworząca się na końcu pipety i spadająca na szkiełko. */
function FallingDrop({ stage, form, fall, x, color }: { stage: { current: number }; form: [number, number]; fall: [number, number]; x: number; color: string }) {
  const ref = useRef<Mesh>(null);
  useFrame(() => {
    const m = ref.current;
    if (!m) return;
    const s = stage.current;
    const grow = range(s, form[0], form[1]);
    const drop = range(s, fall[0], fall[1]);
    m.visible = s > form[0] && s < fall[1];
    m.position.set(x, 0.46 - drop * 0.4, 0);
    m.scale.setScalar(0.06 + 0.05 * grow);
  });
  return (
    <mesh ref={ref} raycast={noRaycast}>
      <sphereGeometry args={[1, 20, 14]} />
      <meshPhysicalMaterial color={color} transparent opacity={0.7} roughness={0.05} clearcoat={1} />
    </mesh>
  );
}

/* ───────────────────────── preparat na szkiełku ───────────────────────── */

const CELLS = 22;

function Specimen({ stage }: { stage: { current: number } }) {
  const drop = useRef<Mesh>(null);
  const cells = useRef<InstancedMesh>(null);
  const stain = useRef<Mesh>(null);
  const edge = useRef<Mesh>(null);
  const pale = useMemo(() => new Color("#f1e3d3"), []);
  const blue = useMemo(() => new Color("#5b7cff"), []);
  const o = useMemo(() => new Object3D(), []);
  const layout = useMemo(() => {
    const rnd = seeded(14);
    return Array.from({ length: CELLS }, () => {
      const a = rnd() * PI * 2;
      const r = Math.sqrt(rnd()) * 0.2;
      return { x: Math.cos(a) * r, z: Math.sin(a) * r, rot: rnd() * PI, s: 0.7 + rnd() * 0.5 };
    });
  }, []);
  useFrame(() => {
    const s = stage.current;
    const land = range(s, 0.64, 0.78);
    const flat = range(s, 2.45, 2.92);
    const smear = range(s, 1.4, 1.78);
    const spread = range(s, 4.36, 4.9);
    if (drop.current) {
      drop.current.visible = land > 0.01;
      const r = 0.26 + 0.12 * flat;
      drop.current.scale.set(r * land, (0.12 - 0.105 * flat) * land, r * land);
    }
    const mesh = cells.current;
    if (mesh) {
      mesh.visible = smear > 0.01;
      layout.forEach((c, i) => {
        // pod szkiełkiem nakrywkowym komórki rozpływają się w cienką warstwę
        const k = 1 + 0.5 * flat;
        o.position.set(c.x * k, SLIDE_TOP + 0.012 + (1 - flat) * 0.03, c.z * k);
        o.rotation.set(0, c.rot, 0);
        o.scale.set(c.s * smear, 0.25, c.s * smear * 0.8);
        o.updateMatrix();
        mesh.setMatrixAt(i, o.matrix);
      });
      mesh.instanceMatrix.needsUpdate = true;
      (mesh.material as MeshPhysicalMaterial).color.copy(pale).lerp(blue, spread);
    }
    if (stain.current) {
      stain.current.visible = spread > 0.01;
      stain.current.scale.set(Math.max(0.001, spread), 1, 1);
      // barwnik wsiąka od prawej krawędzi szkiełka nakrywkowego w stronę bibuły
      stain.current.position.x = -0.38 + COVER - (COVER / 2) * spread;
    }
    if (edge.current) {
      const appear = range(s, 3.62, 3.72);
      edge.current.visible = appear > 0.01 && spread < 0.99;
      edge.current.scale.set(0.1 * appear * (1 - spread), 0.05 * appear * (1 - spread), 0.14 * appear * (1 - spread));
    }
  });
  return (
    <group>
      <Part id="kropla" anchor={[0.14, 0.16, 0.22]}>
        <mesh ref={drop} position={[0, SLIDE_TOP, 0]}>
          <sphereGeometry args={[1, 40, 20, 0, PI * 2, 0, PI / 2]} />
          <PartMaterial color="#bfeeff" opacity={0.55} baseGlow={0.08} roughness={0.05} clearcoat={1} />
        </mesh>
      </Part>
      <Part id="material" anchor={[-0.05, 0.12, 0.05]}>
        <instancedMesh ref={cells} args={[undefined, undefined, CELLS]}>
          <cylinderGeometry args={[0.045, 0.05, 0.02, 7]} />
          <PartMaterial color="#f1e3d3" baseGlow={0.2} />
        </instancedMesh>
      </Part>
      <Part id="barwnik">
        <mesh ref={stain} position={[0, SLIDE_TOP + 0.004, 0]}>
          <boxGeometry args={[COVER, 0.004, COVER - 0.04]} />
          <PartMaterial color="#4f7bff" opacity={0.45} baseGlow={0.2} />
        </mesh>
        <mesh ref={edge} position={[0.42, SLIDE_TOP, 0]}>
          <sphereGeometry args={[1, 24, 12, 0, PI * 2, 0, PI / 2]} />
          <PartMaterial color="#3f62ff" opacity={0.8} baseGlow={0.3} />
        </mesh>
      </Part>
    </group>
  );
}

/* ───────────────────────── całość ───────────────────────── */

function Preparation() {
  const target = Math.max(0, Math.min(6, Number(useSceneValue<number>("etap", 0))));
  const stage = useRef(target);
  const slide = useRef<Group>(null);
  const paper = useRef<Mesh>(null);
  const white = useMemo(() => new Color("#f6f4ee"), []);
  const tinted = useMemo(() => new Color("#9fb4ff"), []);

  useFrame((_, dt) => {
    const d = target - stage.current;
    // ok. 2 s na etap; przy przeskoku o kilka etapów – szybciej
    const speed = Math.abs(d) > 1.5 ? 1.4 : 0.5;
    stage.current += Math.sign(d) * Math.min(Math.abs(d), speed * Math.min(dt, 0.05));
    const s = stage.current;
    const ready = range(s, 5.1, 5.9);
    if (slide.current) {
      slide.current.position.y = 0.25 * ready;
      slide.current.rotation.x = 0.35 * ready;
    }
    const pm = paper.current?.material as MeshPhysicalMaterial | undefined;
    pm?.color.copy(white).lerp(tinted, range(s, 4.5, 4.95));
  });

  return (
    <group position={[0, -0.25, 0]}>
      {/* blat */}
      <RoundedBox args={[6.2, 0.1, 3.0]} radius={0.05} smoothness={4} position={[0, -0.06, 0]} raycast={noRaycast}>
        <meshStandardMaterial color="#1b1f3a" roughness={0.9} />
      </RoundedBox>

      <group ref={slide}>
        <Part id="szkielko-podstawowe" anchor={[-1.05, SLIDE_TOP + 0.02, 0.36]}>
          <mesh position={[0, SLIDE_TOP / 2, 0]}>
            <boxGeometry args={[2.6, SLIDE_TOP, 0.85]} />
            <PartMaterial color="#dff7ff" glass opacity={0.3} baseGlow={0.05} />
          </mesh>
          {/* matowe pole do podpisu preparatu */}
          <mesh position={[-1.0, SLIDE_TOP + 0.001, 0]} rotation={[-PI / 2, 0, 0]}>
            <planeGeometry args={[0.5, 0.8]} />
            <PartMaterial color="#f4f2ff" opacity={0.6} />
          </mesh>
        </Part>
        <Specimen stage={stage} />
        <Animated frames={COVER_KF} stage={stage}>
          <Part id="szkielko-nakrywkowe" anchor={[COVER / 2 + 0.2, 0.03, 0.3]}>
            <mesh position={[COVER / 2, 0.006, 0]}>
              <boxGeometry args={[COVER, 0.012, COVER]} />
              <PartMaterial color="#e8fbff" glass opacity={0.36} baseGlow={0.06} />
            </mesh>
          </Part>
        </Animated>
      </group>

      <Animated frames={PIPETTE} stage={stage}>
        <Part id="pipeta" anchor={[0.12, 1.1, 0]}>
          <Pipette />
        </Part>
      </Animated>
      <FallingDrop stage={stage} form={[0.48, 0.62]} fall={[0.62, 0.69]} x={0} color="#cfefff" />

      <Animated frames={SWAB} stage={stage}>
        <Part id="patyczek" anchor={[0.1, 0.9, 0]}>
          <mesh>
            <capsuleGeometry args={[0.06, 0.12, 8, 16]} />
            <PartMaterial color="#ffffff" roughness={0.9} baseGlow={0.1} />
          </mesh>
          <mesh position={[0, 0.7, 0]}>
            <cylinderGeometry args={[0.022, 0.022, 1.3, 12]} />
            <PartMaterial color="#e8d9b5" roughness={0.7} />
          </mesh>
        </Part>
      </Animated>

      <Animated frames={NEEDLE} stage={stage}>
        <Part id="igla" anchor={[0.1, 0.6, 0]}>
          <mesh position={[0, 0.25, 0]}>
            <cylinderGeometry args={[0.008, 0.004, 0.5, 8]} />
            <PartMaterial color="#d9e2f2" metalness={0.8} roughness={0.2} />
          </mesh>
          <mesh position={[0, 0.85, 0]}>
            <cylinderGeometry args={[0.045, 0.04, 0.7, 16]} />
            <PartMaterial color="#8b6cff" roughness={0.5} />
          </mesh>
        </Part>
      </Animated>

      {/* barwnik: buteleczka z pipetą (znacznik przy buteleczce) */}
      <Part id="barwnik" position={[2.35, 0, -0.75]} anchor={[0.24, 0.42, 0.1]}>
        <mesh position={[0, 0.24, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.48, 28]} />
          <PartMaterial color="#dff3ff" glass opacity={0.3} />
        </mesh>
        <mesh position={[0, 0.15, 0]}>
          <cylinderGeometry args={[0.18, 0.18, 0.3, 28]} />
          <PartMaterial color="#3f62ff" opacity={0.8} baseGlow={0.25} />
        </mesh>
      </Part>
      <Animated frames={STAIN_PIPETTE} stage={stage}>
        <Part id="barwnik">
          <Pipette bulb="#3f62ff" liquid="#4f7bff" />
        </Part>
      </Animated>
      <FallingDrop stage={stage} form={[3.47, 3.58]} fall={[3.58, 3.65]} x={0.47} color="#4f7bff" />

      <Animated frames={PAPER} stage={stage}>
        <Part id="bibula" anchor={[-0.1, 0.08, 0.22]}>
          <mesh ref={paper}>
            <boxGeometry args={[0.7, 0.012, 0.42]} />
            <PartMaterial color="#f6f4ee" roughness={0.95} />
          </mesh>
        </Part>
      </Animated>
    </group>
  );
}

export default function PreparatScene() {
  return (
    <SceneCanvas camera={[0.35, 3.0, 4.7]} target={[0, -0.15, 0]} fov={38} minDistance={1.6} maxDistance={11} autoRotate={0.15} swing={0.35} focusDistance={2.2} maxPolarAngle={1.45}>
      <Preparation />
    </SceneCanvas>
  );
}
