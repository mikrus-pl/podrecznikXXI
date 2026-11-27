/**
 * Podział komórki (mitoza i podział cytoplazmy) — „każda komórka powstaje z innej komórki”.
 * Model ma 4 chromosomy (u człowieka jest ich 46); kolory chromosomów są umowne — pokazują, że każda
 * komórka potomna dostaje komplet tych samych chromosomów.
 * Elementy (id → YAML `parts`): blona, cytoplazma, jadro, chromosomy, wrzeciono.
 * Stan (`state` / `controls`):
 *   postep (0) — 0…100: 0–15 komórka rośnie i podwaja DNA, 15–32 chromosomy stają się widoczne, 32–45 ustawiają się
 *                w środku, 45–62 rozchodzą się do biegunów, 62–80 powstają dwa nowe jądra, 80–100 cytoplazma
 *                przewęża się i powstają dwie komórki potomne,
 *   odtwarzaj (false) — podział odtwarza się sam, w pętli.
 */
import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { BufferAttribute, Group, InstancedMesh, Mesh, Object3D, Quaternion, SphereGeometry, Vector3 } from "three";
import { Part, PartMaterial, SceneCanvas, damp, seeded, smooth, useSceneClock, useSceneValue } from "../kit";
import { Mitochondrion, noRaycast, pointsInEllipsoid } from "./cell-parts";

const COLORS = ["#ff4f8b", "#ffcc33", "#38e8ff", "#c6ff3d"];
const range = (u: number, a: number, b: number) => smooth((u - a) / (b - a));

/** Parametry kształtu w chwili u (0…1). */
function shape(u: number) {
  const grow = 1 + 0.12 * range(u, 0, 0.15);
  const elong = range(u, 0.45, 0.8);
  const pinch = range(u, 0.64, 1);
  const apart = range(u, 0.9, 1);
  const sx = 1 + 0.3 * elong;
  // komórki potomne: razem mają tyle cytoplazmy co komórka macierzysta (2·r³ = R³)
  const r2 = grow / Math.cbrt(2);
  const c = r2 + 0.03 + 0.15 * apart;
  const pole = 0.62 * sx * grow * (1 - pinch) + c * pinch;
  return { grow, elong, pinch, apart, sx, r2, c, pole };
}

/* ───────────────────────── błona ───────────────────────── */

function Membrane({ u }: { u: { current: number } }) {
  const geo = useMemo(() => new SphereGeometry(1, 96, 64), []);
  const base = useMemo(() => Float32Array.from(geo.attributes.position!.array), [geo]);
  const last = useRef(-1);
  const inner = useRef<Mesh>(null);
  useFrame(() => {
    const v = u.current;
    if (Math.abs(v - last.current) < 1e-4) return;
    last.current = v;
    const s = shape(v);
    const pos = geo.attributes.position as BufferAttribute;
    const arr = pos.array as Float32Array;
    for (let i = 0; i < arr.length; i += 3) {
      const x = base[i]!;
      const y = base[i + 1]!;
      const z = base[i + 2]!;
      // kształt 1: wydłużająca się komórka macierzysta
      const ex = x * s.grow * s.sx;
      const ey = y * s.grow;
      const ez = z * s.grow;
      // kształt 2: dwie kule potomne — każda połowa sfery „zwija się” w osobną kulę (bruzda podziałowa)
      const side = x >= 0 ? 1 : -1;
      const th = Math.acos(Math.min(1, Math.abs(x))) * 2;
      const ryz = Math.hypot(y, z) || 1;
      const tx = side * (s.c + s.r2 * Math.cos(th));
      const ty = (s.r2 * Math.sin(th) * y) / ryz;
      const tz = (s.r2 * Math.sin(th) * z) / ryz;
      const k = s.pinch;
      arr[i] = ex + (tx - ex) * k;
      arr[i + 1] = ey + (ty - ey) * k;
      arr[i + 2] = ez + (tz - ez) * k;
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
  });
  return (
    <>
      <Part id="blona" shell anchor={[-0.55, 0.85, 0.42]}>
        <mesh geometry={geo}>
          <PartMaterial color="#7ff0d0" glass opacity={0.26} baseGlow={0.06} />
        </mesh>
      </Part>
      <Part id="cytoplazma" layer={1} anchor={[0.6, -0.55, 0.5]}>
        <mesh ref={inner} geometry={geo} scale={0.95}>
          <PartMaterial color="#2ee59d" glass opacity={0.12} baseGlow={0.05} />
        </mesh>
      </Part>
    </>
  );
}

/* ───────────────────────── jądra ───────────────────────── */

function Nuclei({ u }: { u: { current: number } }) {
  const mother = useRef<Group>(null);
  const daughters = useRef<Group>(null);
  const chromatin = useMemo(() => Float32Array.from(pointsInEllipsoid(500, [0.4, 0.4, 0.4], 23).flatMap((p) => [p.x, p.y, p.z])), []);
  const small = useMemo(() => Float32Array.from(pointsInEllipsoid(260, [0.27, 0.27, 0.27], 24).flatMap((p) => [p.x, p.y, p.z])), []);
  useFrame(() => {
    const v = u.current;
    const s = shape(v);
    const m = mother.current;
    if (m) {
      const fadeOut = 1 - range(v, 0.2, 0.34);
      m.visible = fadeOut > 0.01;
      m.scale.setScalar(s.grow * (0.9 + 0.1 * fadeOut));
      m.children.forEach((ch) => {
        const mat = (ch as Mesh).material as { opacity: number } | undefined;
        if (mat) mat.opacity = (ch.userData.base as number) * fadeOut;
      });
    }
    const d = daughters.current;
    if (d) {
      const fadeIn = range(v, 0.66, 0.82);
      d.visible = fadeIn > 0.01;
      d.children.forEach((ch, i) => {
        ch.position.set((i === 0 ? -1 : 1) * s.pole, 0, 0);
        ch.scale.setScalar(0.75 + 0.25 * fadeIn);
        ch.children.forEach((g) => {
          const mat = (g as Mesh).material as { opacity: number } | undefined;
          if (mat) mat.opacity = (g.userData.base as number) * fadeIn;
        });
      });
    }
  });
  return (
    <Part id="jadro" anchor={[0, 0.1, 0.52]}>
      <group ref={mother}>
        <mesh userData={{ base: 0.42 }}>
          <sphereGeometry args={[0.48, 48, 32]} />
          <meshPhysicalMaterial color="#8b6cff" transparent opacity={0.42} roughness={0.15} clearcoat={1} depthWrite={false} emissive="#8b6cff" emissiveIntensity={0.15} />
        </mesh>
        <points userData={{ base: 0.85 }} raycast={noRaycast}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[chromatin, 3]} />
          </bufferGeometry>
          <pointsMaterial size={0.03} color="#e2d6ff" transparent opacity={0.85} depthWrite={false} />
        </points>
        <mesh userData={{ base: 1 }} position={[0.12, 0.1, 0.1]}>
          <sphereGeometry args={[0.12, 24, 16]} />
          <meshStandardMaterial color="#ff4f8b" transparent opacity={1} emissive="#ff4f8b" emissiveIntensity={0.25} />
        </mesh>
      </group>
      <group ref={daughters}>
        {[0, 1].map((i) => (
          <group key={i}>
            <mesh userData={{ base: 0.42 }}>
              <sphereGeometry args={[0.32, 40, 28]} />
              <meshPhysicalMaterial color="#8b6cff" transparent opacity={0} roughness={0.15} clearcoat={1} depthWrite={false} emissive="#8b6cff" emissiveIntensity={0.15} />
            </mesh>
            <points userData={{ base: 0.85 }} raycast={noRaycast}>
              <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[small, 3]} />
              </bufferGeometry>
              <pointsMaterial size={0.028} color="#e2d6ff" transparent opacity={0} depthWrite={false} />
            </points>
          </group>
        ))}
      </group>
    </Part>
  );
}

/* ───────────────────────── chromosomy i wrzeciono ───────────────────────── */

const N_CHROM = 4;
const CHROMATID_LEN = 0.26;

function useChromosomeLayout() {
  return useMemo(() => {
    const rnd = seeded(8);
    return Array.from({ length: N_CHROM }, (_, i) => ({
      color: COLORS[i]!,
      start: new Vector3((rnd() - 0.5) * 0.4, (rnd() - 0.5) * 0.4, (rnd() - 0.5) * 0.3),
      startRot: rnd() * Math.PI,
      plate: new Vector3(0, -0.39 + i * 0.26, (i % 2 ? 0.06 : -0.06)),
      len: CHROMATID_LEN * (0.8 + i * 0.12),
    }));
  }, []);
}

function Chromosomes({ u }: { u: { current: number } }) {
  const layout = useChromosomeLayout();
  const group = useRef<Group>(null);
  const tmp = useMemo(() => new Vector3(), []);
  useFrame(() => {
    const v = u.current;
    const s = shape(v);
    const condense = range(v, 0.14, 0.3) * (1 - range(v, 0.68, 0.82));
    const align = range(v, 0.3, 0.44);
    const split = range(v, 0.46, 0.64);
    const g = group.current;
    if (!g) return;
    g.visible = condense > 0.01;
    g.children.forEach((chrom, i) => {
      const L = layout[i]!;
      tmp.copy(L.start).lerp(L.plate, align);
      chrom.position.copy(tmp);
      chrom.rotation.set(0, 0, L.startRot * (1 - align));
      // dwie chromatydy siostrzane: razem tworzą „X”, w anafazie rozchodzą się do przeciwnych biegunów
      chrom.children.forEach((cd, k) => {
        const side = k === 0 ? -1 : 1;
        const travel = split * (s.pole - 0.05);
        cd.position.set(side * (0.035 + travel), 0, 0);
        cd.rotation.set(0, 0, side * 0.22 * (1 - split) - side * 0.5 * split * (1 - range(v, 0.62, 0.7)));
        cd.scale.set(condense, 0.35 + 0.65 * condense, condense);
      });
    });
  });
  return (
    <Part id="chromosomy" anchor={[0.12, 0.45, 0.15]}>
      <group ref={group}>
        {layout.map((L, i) => (
          <group key={i}>
            {[0, 1].map((k) => (
              <mesh key={k}>
                <capsuleGeometry args={[0.045, L.len, 6, 14]} />
                <PartMaterial color={L.color} baseGlow={0.35} />
              </mesh>
            ))}
          </group>
        ))}
      </group>
    </Part>
  );
}

const FIBERS = N_CHROM * 2 + 10;

function Spindle({ u }: { u: { current: number } }) {
  const ref = useRef<InstancedMesh>(null);
  const poles = useRef<Group>(null);
  const layout = useChromosomeLayout();
  const o = useMemo(() => new Object3D(), []);
  const a = useMemo(() => new Vector3(), []);
  const b = useMemo(() => new Vector3(), []);
  const q = useMemo(() => new Quaternion(), []);
  const up = useMemo(() => new Vector3(0, 1, 0), []);
  const d = useMemo(() => new Vector3(), []);
  const c = useMemo(() => new Vector3(), []);
  const astral = useMemo(() => {
    const rnd = seeded(4);
    return Array.from({ length: 10 }, (_, i) => new Vector3(i < 5 ? -1 : 1, (rnd() - 0.5) * 1.6, (rnd() - 0.5) * 1.6).normalize());
  }, []);
  useLayoutEffect(() => {
    ref.current?.computeBoundingSphere();
  }, []);
  useFrame(() => {
    const v = u.current;
    const s = shape(v);
    const vis = range(v, 0.26, 0.38) * (1 - range(v, 0.66, 0.78));
    const align = range(v, 0.3, 0.44);
    const split = range(v, 0.46, 0.64);
    const mesh = ref.current;
    const P = s.pole + 0.25 * (1 - split);
    if (poles.current) {
      poles.current.visible = vis > 0.01;
      poles.current.children.forEach((c, i) => {
        c.position.set((i === 0 ? -1 : 1) * P, 0, 0);
        c.scale.setScalar(vis);
      });
    }
    if (!mesh) return;
    mesh.visible = vis > 0.01;
    let n = 0;
    const put = (from: Vector3, to: Vector3) => {
      d.copy(to).sub(from);
      const len = Math.max(0.001, d.length());
      q.setFromUnitVectors(up, d.normalize());
      o.position.copy(from).add(to).multiplyScalar(0.5);
      o.quaternion.copy(q);
      o.scale.set(vis, len, vis);
      o.updateMatrix();
      mesh.setMatrixAt(n++, o.matrix);
    };
    layout.forEach((L) => {
      c.copy(L.start).lerp(L.plate, align);
      for (const side of [-1, 1]) {
        a.set(side * P, 0, 0);
        b.set(c.x + side * (0.035 + split * (s.pole - 0.05)), c.y, c.z);
        put(a, b);
      }
    });
    astral.forEach((dir) => {
      a.set(Math.sign(dir.x) * P, 0, 0);
      b.set(a.x + Math.sign(dir.x) * 0.25, dir.y * 0.35, dir.z * 0.35);
      put(a, b);
    });
    mesh.count = n;
    mesh.instanceMatrix.needsUpdate = true;
  });
  return (
    <Part id="wrzeciono" anchor={[0.55, 0.22, 0.12]}>
      <instancedMesh ref={ref} args={[undefined, undefined, FIBERS]} frustumCulled={false}>
        <cylinderGeometry args={[0.009, 0.009, 1, 6]} />
        <PartMaterial color="#c6ff3d" opacity={0.7} baseGlow={0.4} />
      </instancedMesh>
      <group ref={poles}>
        {[0, 1].map((i) => (
          <mesh key={i}>
            <sphereGeometry args={[0.06, 16, 12]} />
            <PartMaterial color="#c6ff3d" baseGlow={0.6} />
          </mesh>
        ))}
      </group>
    </Part>
  );
}

/* ───────────────────────── całość ───────────────────────── */

const MITO = [
  { p: new Vector3(-0.62, 0.42, 0.25), r: [0.3, 0.2, 0.6] as [number, number, number] },
  { p: new Vector3(-0.58, -0.5, -0.2), r: [0.1, 0.5, -0.4] as [number, number, number] },
  { p: new Vector3(0.6, 0.45, -0.25), r: [0.4, -0.2, 1.2] as [number, number, number] },
  { p: new Vector3(0.64, -0.38, 0.3), r: [0.2, 0.3, -0.7] as [number, number, number] },
];

function Mitochondria({ u }: { u: { current: number } }) {
  const group = useRef<Group>(null);
  useFrame(() => {
    const s = shape(u.current);
    group.current?.children.forEach((c, i) => {
      const m = MITO[i]!;
      const x0 = m.p.x * s.grow * s.sx * 0.95;
      const x1 = Math.sign(m.p.x) * (s.c + 0.1);
      c.position.set(x0 + (x1 - x0) * s.pinch, m.p.y * s.grow * (1 - 0.08 * s.pinch), m.p.z * s.grow * (1 - 0.08 * s.pinch));
    });
  });
  return (
    <group ref={group}>
      {MITO.map((m, i) => (
        <Mitochondrion key={i} rotation={m.r} length={0.2} radius={0.07} />
      ))}
    </group>
  );
}

function Division() {
  const target = Math.max(0, Math.min(100, Number(useSceneValue<number>("postep", 0)))) / 100;
  const auto = !!useSceneValue("odtwarzaj", false);
  const clock = useSceneClock();
  const u = useRef(target);
  const loop = useRef(0);
  const last = useRef(0);
  useFrame((_, dt) => {
    const step = clock.current - last.current;
    last.current = clock.current;
    if (auto) {
      // ok. 13 s na cały podział, potem chwila przerwy i od nowa
      loop.current = (loop.current + step * 0.075) % 1.15;
      u.current = Math.min(1, loop.current);
    } else {
      loop.current = u.current;
      u.current = damp(u.current, target, dt, 2.2);
    }
  });
  return (
    <group rotation={[0.12, -0.25, 0]}>
      <Membrane u={u} />
      <Nuclei u={u} />
      <Chromosomes u={u} />
      <Spindle u={u} />
      <Mitochondria u={u} />
    </group>
  );
}

export default function PodzialKomorkiScene() {
  return (
    <SceneCanvas camera={[0.2, 0.9, 5.6]} fov={38} minDistance={2} maxDistance={11} autoRotate={0.2} swing={0.4} focusDistance={2.4}>
      <Division />
    </SceneCanvas>
  );
}
