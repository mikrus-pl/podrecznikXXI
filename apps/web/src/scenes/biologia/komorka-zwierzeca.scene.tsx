/**
 * Komórka zwierzęca (np. komórka człowieka) z organellami.
 * Elementy (id → YAML `parts`): blona, cytozol, jadro, mitochondria, rybosomy, siateczka, golgi.
 * Stan (`state` / `controls`):
 *   ruch      (true)  – ziarnistości cytozolu powoli się przesuwają,
 *   energia   (false) – z mitochondriów „iskrzy” uwalniana energia,
 *   transport (false) – pęcherzyki wędrują: siateczka → aparat Golgiego → błona (wydzielanie).
 * Proporcje umowne: organelle są dużo większe niż w prawdziwej komórce.
 */
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { CatmullRomCurve3, Group, InstancedMesh, Object3D, Vector3 } from "three";
import { Part, PartMaterial, SceneCanvas, damp, seeded, useSceneClock, useSceneValue } from "../kit";
import {
  Beads,
  Drift,
  Golgi,
  Mitochondrion,
  Nucleus,
  Reticulum,
  cellGeometry,
  noRaycast,
  pointsInEllipsoid,
  reticulumCurves,
  ribosomePlacements,
  surfacePlacements,
} from "./cell-parts";

type V3 = [number, number, number];

const CELL_R = 2.05;
const CELL_SCALE: V3 = [1.16, 0.9, 0.95];
const NUCLEUS_POS: V3 = [-0.3, 0.15, 0];
const NUCLEUS_R = 0.72;
const GOLGI_POS: V3 = [1.78, 0.32, 0.15];

/** Punkt na powierzchni elipsoidy komórki w kierunku `dir`. */
function onCell(dir: V3, shrink = 1): V3 {
  const a = CELL_R * CELL_SCALE[0] * shrink;
  const b = CELL_R * CELL_SCALE[1] * shrink;
  const c = CELL_R * CELL_SCALE[2] * shrink;
  const k = 1 / Math.sqrt((dir[0] / a) ** 2 + (dir[1] / b) ** 2 + (dir[2] / c) ** 2);
  return [dir[0] * k, dir[1] * k, dir[2] * k];
}

const MITOCHONDRIA: { p: V3; r: V3; len: number }[] = [
  { p: [1.25, -0.82, 0.55], r: [0.3, 0.4, 0.5], len: 0.55 },
  { p: [-1.5, -0.68, 0.42], r: [0.2, -0.6, -0.3], len: 0.5 },
  { p: [0.35, -1.22, -0.3], r: [0.9, 0.2, 0.1], len: 0.6 },
  { p: [-1.42, 0.86, -0.45], r: [-0.4, 0.3, 0.8], len: 0.45 },
  { p: [0.9, 1.02, -0.52], r: [0.1, 1.2, -0.4], len: 0.5 },
  { p: [-0.62, -1.12, 0.8], r: [0.5, -0.2, 0.2], len: 0.42 },
  { p: [1.62, -0.25, -0.72], r: [-0.3, 0.9, 1.4], len: 0.48 },
];

/* ─────────────── iskry energii z mitochondriów ─────────────── */

const SPARKS = 70;

function EnergySparks() {
  const ref = useRef<InstancedMesh>(null);
  const clock = useSceneClock();
  const on = useSceneValue("energia", false);
  const vis = useRef(0);
  const o = useMemo(() => new Object3D(), []);
  const sparks = useMemo(() => {
    const rnd = seeded(31);
    return Array.from({ length: SPARKS }, (_, i) => {
      const m = MITOCHONDRIA[i % MITOCHONDRIA.length]!;
      return {
        from: new Vector3(...m.p),
        dir: new Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(),
        phase: rnd(),
        speed: 0.35 + rnd() * 0.3,
      };
    });
  }, []);
  useFrame((_, dt) => {
    vis.current = damp(vis.current, on ? 1 : 0, dt, 3);
    const mesh = ref.current;
    if (!mesh) return;
    mesh.visible = vis.current > 0.02;
    if (!mesh.visible) return;
    sparks.forEach((s, i) => {
      const u = (clock.current * s.speed + s.phase) % 1;
      o.position.copy(s.from).addScaledVector(s.dir, 0.15 + u * 0.9);
      o.scale.setScalar(vis.current * Math.sin(u * Math.PI) * 1.2);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, SPARKS]} raycast={noRaycast} frustumCulled={false}>
      <octahedronGeometry args={[0.035, 0]} />
      <meshBasicMaterial color="#ffe27a" transparent opacity={0.95} depthWrite={false} toneMapped={false} />
    </instancedMesh>
  );
}

/* ─────────────── transport pęcherzyków: siateczka → Golgi → błona ─────────────── */

const VESICLES = 5;

function VesicleTransport() {
  const group = useRef<Group>(null);
  const clock = useSceneClock();
  const on = useSceneValue("transport", false);
  const vis = useRef(0);
  const path = useMemo(() => {
    const exit = onCell([1, 0.55, 0.45], 0.97);
    return new CatmullRomCurve3([
      new Vector3(NUCLEUS_POS[0] + 1.05, NUCLEUS_POS[1] + 0.2, 0.35),
      new Vector3(1.2, 0.35, 0.3),
      new Vector3(GOLGI_POS[0] - 0.45, GOLGI_POS[1], GOLGI_POS[2] + 0.1),
      new Vector3(GOLGI_POS[0] - 0.05, GOLGI_POS[1] + 0.2, GOLGI_POS[2] + 0.2),
      new Vector3(...exit),
    ]);
  }, []);
  const tmp = useMemo(() => new Vector3(), []);
  useFrame((_, dt) => {
    vis.current = damp(vis.current, on ? 1 : 0, dt, 3);
    const g = group.current;
    if (!g) return;
    g.visible = vis.current > 0.02;
    g.children.forEach((ch, i) => {
      const u = (clock.current * 0.11 + i / VESICLES) % 1;
      path.getPointAt(u, tmp);
      ch.position.copy(tmp);
      // pęcherzyk „wtapia się” w błonę na końcu drogi
      const fade = u > 0.9 ? (1 - u) / 0.1 : u < 0.06 ? u / 0.06 : 1;
      ch.scale.setScalar(vis.current * fade);
    });
  });
  return (
    <group ref={group}>
      {Array.from({ length: VESICLES }, (_, i) => (
        <mesh key={i} raycast={noRaycast}>
          <sphereGeometry args={[0.075, 20, 14]} />
          <meshStandardMaterial color="#ffb3dd" emissive="#ff6fb0" emissiveIntensity={0.6} transparent opacity={0.9} />
        </mesh>
      ))}
    </group>
  );
}

/* ───────────────────────── komórka ───────────────────────── */

function AnimalCell() {
  const root = useRef<Group>(null);
  const clock = useSceneClock();
  const moving = useSceneValue("ruch", true);
  const body = useMemo(() => cellGeometry({ radius: CELL_R, scale: CELL_SCALE, wobble: 0.05, seed: 2 }), []);
  const inner = useMemo(() => cellGeometry({ radius: CELL_R * 0.94, scale: CELL_SCALE, wobble: 0.05, seed: 2, widthSegments: 64, heightSegments: 44 }), []);
  const proteins = useMemo(() => surfacePlacements(body, 320, 8, 0.005), [body]);
  const granules = useMemo(
    () =>
      pointsInEllipsoid(700, [CELL_R * CELL_SCALE[0] * 0.9, CELL_R * CELL_SCALE[1] * 0.9, CELL_R * CELL_SCALE[2] * 0.9], 12, {
        center: NUCLEUS_POS,
        radius: NUCLEUS_R + 0.05,
      }),
    [],
  );
  const erCurves = useMemo(() => {
    const local = reticulumCurves({ inner: NUCLEUS_R + 0.16, outer: NUCLEUS_R + 0.62, count: 6, seed: 4 });
    const off = new Vector3(...NUCLEUS_POS);
    return local.map((c) => new CatmullRomCurve3(c.points.map((p) => p.clone().add(off))));
  }, []);
  const ribosomes = useMemo(() => {
    const free = pointsInEllipsoid(170, [CELL_R * CELL_SCALE[0] * 0.85, CELL_R * CELL_SCALE[1] * 0.85, CELL_R * CELL_SCALE[2] * 0.85], 41, {
      center: NUCLEUS_POS,
      radius: NUCLEUS_R + 0.1,
    });
    return ribosomePlacements(erCurves, free, 24, 9);
  }, [erCurves]);
  const erAnchor = useMemo(() => erCurves[2]!.getPointAt(0.5).toArray() as V3, [erCurves]);
  const riboAnchor = useMemo(() => {
    // znacznik przy rybosomie najbliżej kamery
    let best = ribosomes[0]!.position;
    for (const r of ribosomes) if (r.position.z > best.z && Math.abs(r.position.y) < 0.9) best = r.position;
    return best.toArray() as V3;
  }, [ribosomes]);
  const sway = useRef(1);

  useFrame((_, dt) => {
    const g = root.current;
    if (!g) return;
    // komórka delikatnie „oddycha” i kołysze się; staje, gdy ruch jest wyłączony
    sway.current = damp(sway.current, moving ? 1 : 0, dt, 2);
    const t = clock.current;
    g.rotation.y = 0.12 * Math.sin(t * 0.25) * sway.current;
    g.scale.set(1 + 0.012 * Math.sin(t * 0.9) * sway.current, 1 - 0.01 * Math.sin(t * 0.9) * sway.current, 1);
  });

  return (
    <group ref={root}>
      <Part id="blona" shell anchor={onCell([-0.55, 0.62, 0.58])}>
        <mesh geometry={body}>
          <PartMaterial color="#7ff0d0" glass opacity={0.24} baseGlow={0.05} />
        </mesh>
        <Beads items={proteins} radius={0.034} color="#c6ff3d" baseGlow={0.35} />
      </Part>

      <Part id="cytozol" layer={1} anchor={[1.15, -0.95, 1.05]}>
        <mesh geometry={inner}>
          <PartMaterial color="#2ee59d" glass opacity={0.12} baseGlow={0.06} />
        </mesh>
        <Drift points={granules} speed={moving ? 1 : 0} color="#d4fff1" size={0.028} opacity={0.5} />
      </Part>

      <Part id="jadro" position={NUCLEUS_POS} anchor={[0, 0, NUCLEUS_R + 0.02]}>
        <Nucleus radius={NUCLEUS_R} seed={3} />
      </Part>

      <Part id="siateczka" anchor={erAnchor}>
        <Reticulum curves={erCurves} color="#38e8ff" thickness={0.032} />
      </Part>

      <Part id="rybosomy" anchor={riboAnchor}>
        <Beads items={ribosomes} radius={0.03} color="#fff1b8" glow="#ffcc33" baseGlow={0.35} detail={6} />
      </Part>

      <Part id="golgi" position={GOLGI_POS} rotation={[0.2, 0, Math.PI / 2]} anchor={[0, 0.5, 0.35]}>
        <Golgi size={0.5} color="#ff6fb0" />
      </Part>

      <Part id="mitochondria" anchor={[MITOCHONDRIA[0]!.p[0], MITOCHONDRIA[0]!.p[1], MITOCHONDRIA[0]!.p[2] + 0.22]}>
        {MITOCHONDRIA.map((m, i) => (
          <Mitochondrion key={i} position={m.p} rotation={m.r} length={m.len} radius={0.15} />
        ))}
      </Part>

      <EnergySparks />
      <VesicleTransport />
    </group>
  );
}

export default function KomorkaZwierzecaScene() {
  return (
    <SceneCanvas camera={[0.8, 1.3, 8.1]} fov={38} minDistance={2} maxDistance={13} autoRotate={0.22} swing={0.55} focusDistance={2.7}>
      <AnimalCell />
    </SceneCanvas>
  );
}
