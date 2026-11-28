/**
 * Cztery komórki obok siebie: zwierzęca, roślinna, grzyba (drożdże) i bakterii.
 * Elementy są wspólne dla wszystkich komórek – klik w „jądro” podświetla jądra we wszystkich komórkach naraz,
 * więc od razu widać, która komórka danej struktury nie ma.
 * Elementy (id → YAML `parts`): blona, cytoplazma, rybosomy, jadro, mitochondria, sciana, chloroplasty,
 * wakuola, nukleoid, rzeska.
 * Stan: ruch (true) – chloroplasty krążą z cytoplazmą, rzęska bakterii się obraca; etykiety (true) – podpisy komórek.
 * Proporcje umowne: komórka bakterii jest w rzeczywistości ok. 10 razy mniejsza od pozostałych.
 * Kamera w krokach (`camera`/`target`) – środki komórek: zwierzęca [-1.75, 1.3, 0], roślinna [1.75, 1.3, 0],
 * grzyba [-1.75, -1.35, 0], bakterii [1.45, -1.35, 0].
 */
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { CatmullRomCurve3, Group, Vector3 } from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Part, PartMaterial, SceneCanvas, seeded, useSceneClock, useSceneValue } from "../kit";
import { Beads, Chloroplast, Drift, Mitochondrion, Nucleus, cellGeometry, pointsInEllipsoid, type Placement } from "./cell-parts";

type V3 = [number, number, number];

const A: V3 = [-1.75, 1.3, 0]; // zwierzęca
const P: V3 = [1.75, 1.3, 0]; // roślinna
const Y: V3 = [-1.75, -1.35, 0]; // grzyba (drożdże)
const B: V3 = [1.45, -1.35, 0]; // bakterii

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

/* rozmiary */
const PLANT: V3 = [2.4, 1.6, 1.4];
const VACUOLE: V3 = [1.6, 1.0, 0.8];
const VAC_OFF: V3 = [0.18, -0.06, 0];
const YEAST: V3 = [0.85, 0.68, 0.68];
const BUD: { p: V3; r: number } = { p: [0.98, 0.3, 0], r: 0.34 };
const BAC_R = 0.32;
const BAC_L = 1.15;

function placements(points: Vector3[], offset: V3): Placement[] {
  const o = new Vector3(...offset);
  return points.map((p) => ({ position: p.clone().add(o) }));
}

/** Zwój DNA bakterii: splątana nić w środku komórki. */
function useNucleoid() {
  return useMemo(() => {
    const rnd = seeded(17);
    const pts: Vector3[] = [];
    const p = new Vector3(0, 0, 0);
    const d = new Vector3(1, 0, 0);
    for (let i = 0; i < 70; i++) {
      d.add(new Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(1.4)).normalize();
      p.addScaledVector(d, 0.07);
      p.set(Math.max(-0.45, Math.min(0.45, p.x)), Math.max(-0.14, Math.min(0.14, p.y)), Math.max(-0.14, Math.min(0.14, p.z)));
      pts.push(p.clone());
    }
    return new CatmullRomCurve3(pts);
  }, []);
}

/** Rzęska bakterii: śrubowata nić. */
function useFlagellum() {
  return useMemo(() => {
    const pts: Vector3[] = [];
    for (let i = 0; i <= 120; i++) {
      const t = i / 120;
      const a = t * Math.PI * 2 * 4.5;
      const r = 0.07 * Math.min(1, t * 6);
      pts.push(new Vector3(t * 1.25, Math.sin(a) * r - t * t * 0.25, Math.cos(a) * r));
    }
    return new CatmullRomCurve3(pts);
  }, []);
}

/** Położenie chloroplastu krążącego z cytoplazmą wokół wakuoli (pętla przy ścianie, z przodu i z tyłu komórki). */
function loopPoint(u: number, out: Vector3) {
  const th = u * Math.PI * 2;
  const c = Math.cos(th);
  const s = Math.sin(th);
  out.set(0.98 * Math.sign(c) * Math.abs(c) ** 0.5, 0.6 * Math.sign(s) * Math.abs(s) ** 0.5, 0);
  return out;
}

function Chloroplasts() {
  const group = useRef<Group>(null);
  const clock = useSceneClock();
  const moving = useSceneValue("ruch", true);
  const shift = useRef(0);
  const last = useRef(0);
  const items = useMemo(() => Array.from({ length: 14 }, (_, i) => ({ u: (i % 7) / 7 + (i >= 7 ? 0.07 : 0), z: i >= 7 ? -0.53 : 0.53 })), []);
  const tmp = useMemo(() => new Vector3(), []);
  useFrame(() => {
    const dt = clock.current - last.current;
    last.current = clock.current;
    if (moving) shift.current += dt * 0.025;
    group.current?.children.forEach((ch, i) => {
      const it = items[i]!;
      const sgn = it.z > 0 ? 1 : -1;
      loopPoint(it.u + sgn * shift.current, tmp);
      ch.position.set(tmp.x, tmp.y, it.z);
      ch.rotation.set(Math.PI / 2, 0, Math.atan2(tmp.y, tmp.x) + Math.PI / 2, "ZYX");
    });
  });
  return (
    <group ref={group} position={P}>
      {items.map((_, i) => (
        <Chloroplast key={i} size={0.2} />
      ))}
    </group>
  );
}

function Flagellum() {
  const ref = useRef<Group>(null);
  const clock = useSceneClock();
  const moving = useSceneValue("ruch", true);
  const curve = useFlagellum();
  const spin = useRef(0);
  const last = useRef(0);
  useFrame(() => {
    const dt = clock.current - last.current;
    last.current = clock.current;
    if (moving) spin.current += dt * 9;
    if (ref.current) ref.current.rotation.x = spin.current;
  });
  return (
    <group position={add(B, [BAC_L / 2 + BAC_R + 0.02, 0, 0])}>
      <group ref={ref}>
        <mesh>
          <tubeGeometry args={[curve, 160, 0.02, 8, false]} />
          <PartMaterial color="#ffcc33" baseGlow={0.35} />
        </mesh>
      </group>
    </group>
  );
}

function Label({ position, children }: { position: V3; children: string }) {
  const show = useSceneValue("etykiety", true);
  if (!show) return null;
  return (
    <Html position={position} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
      <div
        style={{
          whiteSpace: "nowrap",
          font: "600 12px/1.2 var(--font-body, sans-serif)",
          color: "#eafff6",
          background: "rgba(8, 10, 28, 0.72)",
          border: "1px solid rgba(46, 229, 157, 0.4)",
          borderRadius: 999,
          padding: "3px 10px",
        }}
      >
        {children}
      </div>
    </Html>
  );
}

function Cells() {
  const animal = useMemo(() => cellGeometry({ radius: 1, scale: [1.15, 0.9, 0.95], wobble: 0.05, seed: 2, widthSegments: 80, heightSegments: 56 }), []);
  const animalIn = useMemo(() => cellGeometry({ radius: 0.94, scale: [1.15, 0.9, 0.95], wobble: 0.05, seed: 2, widthSegments: 64, heightSegments: 44 }), []);
  const wall = useMemo(() => new RoundedBoxGeometry(...PLANT, 6, 0.2), []);
  const plantMem = useMemo(() => new RoundedBoxGeometry(PLANT[0] - 0.13, PLANT[1] - 0.13, PLANT[2] - 0.13, 6, 0.16), []);
  const vacuole = useMemo(() => new RoundedBoxGeometry(...VACUOLE, 6, 0.3), []);
  const nucleoid = useNucleoid();

  const ribo = useMemo(
    () => [
      ...placements(pointsInEllipsoid(46, [0.95, 0.72, 0.75], 3, { center: [0, 0, 0], radius: 0.42 }), A),
      ...placements(pointsInEllipsoid(40, [1.05, 0.68, 0.6], 4, { center: VAC_OFF, radius: 0.0 }), P).filter((p) => {
        const q = p.position.clone().sub(new Vector3(...P)).sub(new Vector3(...VAC_OFF));
        return Math.abs(q.x) > VACUOLE[0] / 2 || Math.abs(q.y) > VACUOLE[1] / 2 || Math.abs(q.z) > VACUOLE[2] / 2;
      }),
      ...placements(pointsInEllipsoid(36, [0.72, 0.56, 0.56], 5, { center: [0, 0, 0], radius: 0.36 }), Y),
      ...placements(pointsInEllipsoid(46, [BAC_L / 2 + 0.15, 0.22, 0.22], 6), B),
    ],
    [],
  );
  const granules = useMemo(
    () => [
      ...placements(pointsInEllipsoid(160, [1.0, 0.75, 0.8], 7), A).map((p) => p.position),
      ...placements(pointsInEllipsoid(120, [0.75, 0.58, 0.58], 8), Y).map((p) => p.position),
      ...placements(pointsInEllipsoid(80, [BAC_L / 2 + 0.2, 0.24, 0.24], 9), B).map((p) => p.position),
    ],
    [],
  );

  return (
    <group>
      {/* ───── ściana komórkowa: roślina (celuloza), grzyb (z chityną), bakteria ───── */}
      <Part id="sciana" shell anchor={add(P, [-1.02, 0.66, 0.6])}>
        <mesh geometry={wall} position={P}>
          <PartMaterial color="#c6ff3d" glass opacity={0.34} baseGlow={0.12} />
        </mesh>
        <mesh position={Y} scale={[YEAST[0] + 0.07, YEAST[1] + 0.07, YEAST[2] + 0.07]}>
          <sphereGeometry args={[1, 64, 44]} />
          <PartMaterial color="#ffcc33" glass opacity={0.32} baseGlow={0.1} />
        </mesh>
        <mesh position={add(Y, BUD.p)}>
          <sphereGeometry args={[BUD.r + 0.06, 48, 32]} />
          <PartMaterial color="#ffcc33" glass opacity={0.32} baseGlow={0.1} />
        </mesh>
        <mesh position={B} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[BAC_R + 0.06, BAC_L, 12, 40]} />
          <PartMaterial color="#ff9f5a" glass opacity={0.36} baseGlow={0.12} />
        </mesh>
      </Part>

      {/* ───── błona komórkowa: wszystkie cztery komórki ───── */}
      <Part id="blona" shell anchor={add(A, [-0.62, 0.62, 0.55])}>
        <mesh geometry={animal} position={A}>
          <PartMaterial color="#7ff0d0" glass opacity={0.3} baseGlow={0.08} />
        </mesh>
        <mesh geometry={plantMem} position={P}>
          <PartMaterial color="#7ff0d0" glass opacity={0.16} baseGlow={0.05} />
        </mesh>
        <mesh position={Y} scale={YEAST}>
          <sphereGeometry args={[1, 56, 40]} />
          <PartMaterial color="#7ff0d0" glass opacity={0.18} baseGlow={0.05} />
        </mesh>
        <mesh position={add(Y, BUD.p)}>
          <sphereGeometry args={[BUD.r, 40, 28]} />
          <PartMaterial color="#7ff0d0" glass opacity={0.18} baseGlow={0.05} />
        </mesh>
        <mesh position={B} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[BAC_R, BAC_L, 12, 40]} />
          <PartMaterial color="#7ff0d0" glass opacity={0.2} baseGlow={0.06} />
        </mesh>
      </Part>

      {/* ───── cytoplazma ───── */}
      <Part id="cytoplazma" layer={1} anchor={add(Y, [-0.35, -0.38, 0.5])}>
        <mesh geometry={animalIn} position={A}>
          <PartMaterial color="#2ee59d" glass opacity={0.12} baseGlow={0.06} />
        </mesh>
        <mesh geometry={plantMem} position={P} scale={0.96}>
          <PartMaterial color="#2ee59d" glass opacity={0.1} baseGlow={0.05} />
        </mesh>
        <mesh position={Y} scale={[YEAST[0] - 0.05, YEAST[1] - 0.05, YEAST[2] - 0.05]}>
          <sphereGeometry args={[1, 48, 32]} />
          <PartMaterial color="#2ee59d" glass opacity={0.12} baseGlow={0.05} />
        </mesh>
        <mesh position={B} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[BAC_R - 0.04, BAC_L, 10, 32]} />
          <PartMaterial color="#2ee59d" glass opacity={0.14} baseGlow={0.05} />
        </mesh>
        <Drift points={granules} color="#d4fff1" size={0.024} opacity={0.45} amplitude={0.03} />
      </Part>

      {/* ───── rybosomy: we wszystkich komórkach ───── */}
      <Part id="rybosomy" anchor={add(B, [0.3, 0.12, 0.25])}>
        <Beads items={ribo} radius={0.026} color="#fff1b8" glow="#ffcc33" baseGlow={0.35} detail={6} />
      </Part>

      {/* ───── jądro: zwierzęca, roślinna, grzyba ───── */}
      <Part id="jadro" anchor={add(A, [0, 0, 0.4])}>
        <Nucleus radius={0.38} position={A} pores={36} seed={5} />
        <Nucleus radius={0.27} position={add(P, [-0.86, 0.42, 0.18])} pores={24} seed={6} />
        <Nucleus radius={0.24} position={add(Y, [-0.28, 0.12, 0.1])} pores={22} seed={7} />
      </Part>

      {/* ───── mitochondria: zwierzęca, roślinna, grzyba ───── */}
      <Part id="mitochondria" anchor={add(A, [0.62, -0.38, 0.45])}>
        <Mitochondrion position={add(A, [0.62, -0.38, 0.3])} rotation={[0.2, 0.3, 0.5]} length={0.26} radius={0.085} />
        <Mitochondrion position={add(A, [-0.62, -0.3, 0.25])} rotation={[0.1, -0.4, -0.4]} length={0.22} radius={0.08} />
        <Mitochondrion position={add(A, [0.35, 0.5, -0.3])} rotation={[0.4, 0.2, 1.2]} length={0.24} radius={0.08} />
        <Mitochondrion position={add(P, [-0.95, -0.5, 0.2])} rotation={[0, 0.3, 1.4]} length={0.2} radius={0.07} />
        <Mitochondrion position={add(P, [0.95, 0.45, -0.25])} rotation={[0.3, 0, 1.6]} length={0.2} radius={0.07} />
        <Mitochondrion position={add(Y, [0.2, -0.38, 0.25])} rotation={[0.2, 0.1, 0.2]} length={0.2} radius={0.07} />
        <Mitochondrion position={add(Y, [-0.45, -0.25, -0.3])} rotation={[0.1, 0.5, -0.5]} length={0.18} radius={0.065} />
      </Part>

      {/* ───── wakuola: roślinna (duża, centralna), grzyba ───── */}
      <Part id="wakuola" anchor={add(P, [0.4, -0.1, 0.42])}>
        <mesh geometry={vacuole} position={add(P, VAC_OFF)}>
          <PartMaterial color="#38e8ff" glass opacity={0.3} baseGlow={0.1} />
        </mesh>
        <mesh position={add(Y, [0.3, 0.12, -0.05])}>
          <sphereGeometry args={[0.3, 40, 28]} />
          <PartMaterial color="#38e8ff" glass opacity={0.36} baseGlow={0.1} />
        </mesh>
      </Part>

      {/* ───── chloroplasty: tylko roślinna ───── */}
      <Part id="chloroplasty" anchor={add(P, [0.0, 0.62, 0.62])}>
        <Chloroplasts />
      </Part>

      {/* ───── bakteria: nukleoid (DNA bez jądra) i rzęska ───── */}
      <Part id="nukleoid" anchor={add(B, [-0.1, 0.05, 0.24])}>
        <group position={B}>
          <mesh>
            <tubeGeometry args={[nucleoid, 260, 0.022, 6, false]} />
            <PartMaterial color="#b48cff" baseGlow={0.3} />
          </mesh>
          {/* plazmidy: małe, koliste cząsteczki DNA */}
          <mesh position={[0.42, -0.1, 0.1]} rotation={[0.6, 0.3, 0]}>
            <torusGeometry args={[0.055, 0.012, 8, 28]} />
            <PartMaterial color="#d6bfff" baseGlow={0.35} />
          </mesh>
          <mesh position={[-0.45, 0.1, -0.08]} rotation={[1.1, 0, 0.4]}>
            <torusGeometry args={[0.05, 0.012, 8, 28]} />
            <PartMaterial color="#d6bfff" baseGlow={0.35} />
          </mesh>
        </group>
      </Part>

      <Part id="rzeska" anchor={add(B, [BAC_L / 2 + BAC_R + 0.75, -0.08, 0.1])}>
        <Flagellum />
      </Part>

      <Label position={add(A, [0, -1.12, 0])}>komórka zwierzęca</Label>
      <Label position={add(P, [0, -1.0, 0])}>komórka roślinna</Label>
      <Label position={add(Y, [0.15, -0.95, 0])}>komórka grzyba (drożdże)</Label>
      <Label position={add(B, [0.15, -0.62, 0])}>komórka bakterii</Label>
    </group>
  );
}

export default function CzteryKomorkiScene() {
  return (
    <SceneCanvas camera={[0.55, 0.9, 8.7]} target={[0.15, -0.05, 0]} fov={40} minDistance={2} maxDistance={15} autoRotate={0.2} swing={0.35} focusDistance={2.6}>
      <Cells />
    </SceneCanvas>
  );
}
