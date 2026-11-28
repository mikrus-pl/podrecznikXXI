/**
 * Poziomy organizacji organizmu człowieka – animowany „zoom”:
 * komórka mięśnia sercowego → tkanka mięśniowa serca → serce (narząd) → układ krwionośny → organizm.
 * Elementy (id → YAML `parts`): komorka, tkanka, narzad, uklad, organizm (wybór elementu = przejście na ten poziom).
 * Stan: poziom (4) – 0 komórka, 1 tkanka, 2 narząd, 3 układ narządów, 4 organizm; bicie (true) – serce bije, krew płynie.
 * Elementy nie mają znaczników – uczeń wybiera poziom z listy, przewodnika albo przełącznika pod modelem.
 * Skala między poziomami jest umowna (w rzeczywistości komórka mięśnia sercowego jest ok. 1000 razy mniejsza od serca).
 */
import { createContext, useContext, useMemo, useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import {
  CanvasTexture,
  CapsuleGeometry,
  CatmullRomCurve3,
  Color,
  DoubleSide,
  FrontSide,
  Group,
  InstancedMesh,
  MathUtils,
  Matrix4,
  MeshPhysicalMaterial,
  Object3D,
  Quaternion,
  RepeatWrapping,
  SRGBColorSpace,
  Vector3,
  type Texture,
} from "three";
import { Part, SceneCanvas, blobGeometry, partLook, seeded, smooth, useScene, useSceneClock, useSceneValue } from "../kit";
import { PartIdContext } from "../kit/context";
import { bodyGeometry } from "./body-shape";
import { noRaycast } from "./cell-parts";

type V3 = [number, number, number];

const LEVELS = ["komorka", "tkanka", "narzad", "uklad", "organizm"] as const;
/** ile razy powiększa się obraz przy przejściu z poziomu i+1 do poziomu i */
const K = [5, 4.5, 7, 1];
/** powiększenie modelu komórki w jej własnym kadrze (w tkance komórka ma skalę CELL_SCALE / K[0]) */
const CELL_SCALE = 1.25;
/** punkt w modelu poziomu i (i ≥ 1), w którym „siedzi” poziom i−1 (tam wlatuje kamera) */
const HEART_IN_BODY: V3 = [0.07, 1.1, 0.07];
/** przesunięcia modeli w ich własnym kadrze (żeby ładnie się mieściły) */
const HEART_OFFSET_Y = -0.45;
const CELL_OFFSET: V3 = [-0.32, -0.3, 0];

/* ───────────────────────── przenikanie poziomów ───────────────────────── */

const FadeCtx = createContext<{ current: number }>({ current: 1 });

interface FadeMaterialProps {
  color: string;
  glow?: string;
  baseGlow?: number;
  opacity?: number;
  glass?: boolean;
  map?: Texture | null;
  roughness?: number;
  metalness?: number;
}

/** Jak PartMaterial z zestawu, ale przezroczystość mnoży się przez „przenikanie” poziomu (FadeCtx). */
function FadeMaterial({ color, glow, baseGlow = 0.08, opacity = 1, glass = false, map = null, roughness, metalness }: FadeMaterialProps) {
  const id = useContext(PartIdContext);
  const fade = useContext(FadeCtx);
  const scene = useScene();
  const mat = useRef<MeshPhysicalMaterial>(null);
  const look = partLook(scene, id);
  const glowColor = useMemo(() => new Color(glow ?? color), [glow, color]);
  const lookOpacity = useRef(opacity);
  useFrame((_, dt) => {
    const m = mat.current;
    if (!m) return;
    const targetGlow = look.active ? 0.32 : look.hovered ? 0.22 : baseGlow;
    m.emissiveIntensity = MathUtils.damp(m.emissiveIntensity, targetGlow, 9, dt);
    lookOpacity.current = MathUtils.damp(lookOpacity.current, look.dimmed ? opacity * 0.3 : opacity, 9, dt);
    m.opacity = lookOpacity.current * fade.current;
    const transparent = glass || m.opacity < 0.995;
    if (m.transparent !== transparent) {
      m.transparent = transparent;
      m.depthWrite = !transparent;
      m.needsUpdate = true;
    }
  });
  return (
    <meshPhysicalMaterial
      ref={mat}
      color={color}
      map={map}
      emissive={glowColor}
      emissiveIntensity={baseGlow}
      roughness={roughness ?? (glass ? 0.12 : 0.42)}
      metalness={metalness ?? 0.02}
      clearcoat={glass ? 1 : 0.5}
      clearcoatRoughness={0.25}
      transparent
      depthWrite={!glass}
      opacity={opacity}
      side={glass ? DoubleSide : FrontSide}
    />
  );
}

/** Położenie, skala i przenikanie poziomu `i` przy ciągłym „zoomie” z (z = i → poziom i w kadrze). */
function levelTransform(i: number, z: number, centers: Vector3[], out: { pos: Vector3; scale: number; fade: number }) {
  out.pos.set(0, 0, 0);
  out.scale = 1;
  out.fade = 0;
  if (z <= i) {
    if (i === 0 || z < i - 1) {
      out.fade = i === 0 && z <= 0 ? 1 : 0;
      return out;
    }
    // poziom i w kadrze lub „wlatujemy” w jego punkt centers[i] (t: 0 → 1)
    const t = i - z;
    const k = K[i - 1]!;
    const c = centers[i]!;
    out.scale = k ** t;
    out.pos.copy(c).multiplyScalar(1 - smooth(t) - out.scale);
    out.fade = 1 - smooth((t - 0.4) / 0.5);
    return out;
  }
  if (z > i + 1) return out;
  // poziom i jest „wewnątrz” poziomu i+1 – wyłania się z punktu centers[i+1]
  const t = i + 1 - z;
  const k = K[i]!;
  const c = centers[i + 1]!;
  out.scale = k ** (t - 1);
  out.pos.copy(c).multiplyScalar(1 - smooth(t));
  out.fade = smooth((t - 0.12) / 0.5);
  return out;
}

function Level({ index, zoom, centers, children }: { index: number; zoom: { current: number }; centers: Vector3[]; children: ReactNode }) {
  const g = useRef<Group>(null);
  const fade = useRef(index === 4 ? 1 : 0);
  const tr = useMemo(() => ({ pos: new Vector3(), scale: 1, fade: 0 }), []);
  useFrame(() => {
    levelTransform(index, zoom.current, centers, tr);
    fade.current = tr.fade;
    const grp = g.current;
    if (!grp) return;
    grp.visible = tr.fade > 0.01;
    grp.position.copy(tr.pos);
    grp.scale.setScalar(tr.scale);
  });
  return (
    <FadeCtx.Provider value={fade}>
      <group ref={g}>{children}</group>
    </FadeCtx.Provider>
  );
}

/* ───────────────────────── komórka mięśnia sercowego ───────────────────────── */

const CELL_R = 0.42;
const CELL_LEN = 2.5;
const BRANCH = { start: new Vector3(1.05, 0.12, 0), dir: new Vector3(0.78, 0.62, 0).normalize(), len: 0.9, r: 0.3 };

/** Tekstura prążków (naprzemienne jasne i ciemne pasma, cienkie linie Z). */
function useStripes(repeat: number) {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 8;
    c.height = 128;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#ffe0ea";
    ctx.fillRect(0, 0, 8, 128);
    ctx.fillStyle = "#e0537b";
    ctx.fillRect(0, 30, 8, 68);
    ctx.fillStyle = "#b8325a";
    ctx.fillRect(0, 60, 8, 8);
    ctx.fillStyle = "#8a2447";
    ctx.fillRect(0, 0, 8, 5);
    const tex = new CanvasTexture(c);
    tex.wrapS = RepeatWrapping;
    tex.wrapT = RepeatWrapping;
    tex.repeat.set(1, repeat);
    tex.colorSpace = SRGBColorSpace;
    return tex;
  }, [repeat]);
}

const branchQuat = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), BRANCH.dir);
const branchCenter = BRANCH.start.clone().addScaledVector(BRANCH.dir, BRANCH.len / 2 + 0.1);
const branchTip = BRANCH.start.clone().addScaledVector(BRANCH.dir, BRANCH.len + BRANCH.r + 0.12);

function MuscleCell() {
  const main = useStripes(26);
  const branch = useStripes(9);
  const mito = useMemo(() => {
    const rnd = seeded(4);
    return Array.from({ length: 34 }, (_, i) => {
      const row = i % 4;
      const a = (row / 4) * Math.PI * 2 + 0.4;
      return { p: [-1.45 + (Math.floor(i / 4) + rnd() * 0.3) * 0.34, Math.cos(a) * 0.27, Math.sin(a) * 0.27] as V3 };
    });
  }, []);
  return (
    <group>
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <capsuleGeometry args={[CELL_R, CELL_LEN, 12, 40]} />
        <FadeMaterial color="#ffffff" map={main} opacity={0.58} baseGlow={0.06} glow="#ff4f8b" />
      </mesh>
      <mesh position={branchCenter} quaternion={branchQuat}>
        <capsuleGeometry args={[BRANCH.r, BRANCH.len, 10, 32]} />
        <FadeMaterial color="#ffffff" map={branch} opacity={0.58} baseGlow={0.06} glow="#ff4f8b" />
      </mesh>
      {/* jądro w środku komórki */}
      <mesh scale={[0.42, 0.19, 0.19]}>
        <sphereGeometry args={[1, 32, 20]} />
        <FadeMaterial color="#8b6cff" baseGlow={0.4} />
      </mesh>
      {/* mitochondria między włókienkami – mięsień serca zużywa dużo energii */}
      {mito.map((m, i) => (
        <mesh key={i} position={m.p} rotation={[0, 0, Math.PI / 2]}>
          <capsuleGeometry args={[0.045, 0.14, 4, 10]} />
          <FadeMaterial color="#ff8a3d" baseGlow={0.3} />
        </mesh>
      ))}
      {/* wstawki: połączenia z sąsiednimi komórkami */}
      {[
        { p: [-(CELL_LEN / 2 + CELL_R) - 0.02, 0, 0] as V3, q: new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), Math.PI / 2), r: CELL_R * 0.75 },
        { p: [CELL_LEN / 2 + CELL_R + 0.02, 0, 0] as V3, q: new Quaternion().setFromAxisAngle(new Vector3(0, 0, 1), Math.PI / 2), r: CELL_R * 0.75 },
        { p: branchTip.toArray() as V3, q: branchQuat, r: BRANCH.r * 0.75 },
      ].map((d, i) => (
        <mesh key={i} position={d.p} quaternion={d.q}>
          <cylinderGeometry args={[d.r, d.r, 0.05, 32]} />
          <FadeMaterial color="#c6ff3d" baseGlow={0.45} />
        </mesh>
      ))}
    </group>
  );
}

/* ───────────────────────── tkanka mięśniowa serca ───────────────────────── */

function useTissueLayout() {
  return useMemo(() => {
    const rnd = seeded(12);
    const s = CELL_SCALE / K[0]!;
    const pitch = (CELL_LEN + 2 * CELL_R) * s + 0.03;
    const cells: { p: V3; branch: boolean }[] = [];
    for (let r = -6; r <= 6; r++) {
      const y = r * 0.255;
      const off = (r % 2 === 0 ? 0 : 0.5) * pitch;
      for (let c = -4; c <= 4; c++) {
        const x = c * pitch + off;
        if ((x / 2.7) ** 2 + (y / 1.75) ** 2 > 1) continue;
        const centre = r === 0 && c === 0;
        const jy = (rnd() - 0.5) * 0.03;
        const jz = (rnd() - 0.5) * 0.08;
        cells.push({ p: centre ? [0, 0, 0] : [x, y + jy, jz], branch: centre || rnd() < 0.35 });
      }
    }
    return { cells, s };
  }, []);
}

function Tissue() {
  const { cells, s } = useTissueLayout();
  const mainTex = useStripes(26);
  const branchTex = useStripes(9);
  const mainGeo = useMemo(() => new CapsuleGeometry(CELL_R, CELL_LEN, 8, 24), []);
  const branchGeo = useMemo(() => new CapsuleGeometry(BRANCH.r, BRANCH.len, 6, 18), []);
  const mainRef = useRef<InstancedMesh>(null);
  const branchRef = useRef<InstancedMesh>(null);
  const nucRef = useRef<InstancedMesh>(null);
  const discRef = useRef<InstancedMesh>(null);
  const branches = cells.filter((c) => c.branch);

  const setup = () => {
    const m = new Matrix4();
    const o = new Object3D();
    cells.forEach((c, i) => {
      o.position.set(...c.p);
      o.rotation.set(0, 0, Math.PI / 2);
      o.scale.setScalar(s);
      o.updateMatrix();
      mainRef.current?.setMatrixAt(i, o.matrix);
      o.rotation.set(0, 0, 0);
      o.scale.set(0.42 * s, 0.19 * s, 0.19 * s);
      o.updateMatrix();
      nucRef.current?.setMatrixAt(i, o.matrix);
      // wstawka na lewym końcu komórki
      o.position.set(c.p[0] - (CELL_LEN / 2 + CELL_R + 0.02) * s, c.p[1], c.p[2]);
      o.rotation.set(0, 0, Math.PI / 2);
      o.scale.setScalar(s);
      o.updateMatrix();
      discRef.current?.setMatrixAt(i, o.matrix);
    });
    branches.forEach((c, i) => {
      m.compose(new Vector3(...c.p).addScaledVector(branchCenter, s), branchQuat, new Vector3(s, s, s));
      branchRef.current?.setMatrixAt(i, m);
    });
    for (const r of [mainRef, branchRef, nucRef, discRef]) {
      if (!r.current) continue;
      r.current.instanceMatrix.needsUpdate = true;
      r.current.computeBoundingSphere();
    }
  };
  const done = useRef(false);
  useFrame(() => {
    if (done.current) return;
    setup();
    done.current = true;
  });

  return (
    <group>
      <instancedMesh ref={mainRef} args={[mainGeo, undefined, cells.length]}>
        <FadeMaterial color="#ffffff" map={mainTex} opacity={0.92} baseGlow={0.05} glow="#ff4f8b" />
      </instancedMesh>
      <instancedMesh ref={branchRef} args={[branchGeo, undefined, branches.length]}>
        <FadeMaterial color="#ffffff" map={branchTex} opacity={0.92} baseGlow={0.05} glow="#ff4f8b" />
      </instancedMesh>
      <instancedMesh ref={nucRef} args={[undefined, undefined, cells.length]}>
        <sphereGeometry args={[1, 16, 10]} />
        <FadeMaterial color="#8b6cff" baseGlow={0.3} />
      </instancedMesh>
      <instancedMesh ref={discRef} args={[undefined, undefined, cells.length]}>
        <cylinderGeometry args={[CELL_R * 0.75, CELL_R * 0.75, 0.05, 20]} />
        <FadeMaterial color="#c6ff3d" baseGlow={0.45} />
      </instancedMesh>
    </group>
  );
}

/* ───────────────────────── serce ───────────────────────── */

function deformVentricles(p: Vector3) {
  const y = p.y;
  const f = y < 0 ? 1 - 0.62 * Math.pow(-y, 1.7) : 1 - 0.12 * y * y;
  p.set(p.x * 0.98 * f, y * 1.15, p.z * 0.8 * f);
}

const VENT = { pos: new Vector3(0.12, -0.35, 0), rot: [-0.22, 0, 0.48] as V3 };

function tube(points: V3[]) {
  return new CatmullRomCurve3(points.map((p) => new Vector3(...p)));
}

function useHeartModel() {
  return useMemo(() => {
    const ventricles = blobGeometry(deformVentricles, 80, 56);
    const aorta = tube([
      [0.02, 0.55, 0.12],
      [0.0, 1.2, 0.12],
      [0.05, 1.7, 0.0],
      [0.32, 1.95, -0.25],
      [0.62, 1.72, -0.5],
      [0.66, 1.1, -0.62],
      [0.62, 0.45, -0.66],
    ]);
    const branches = [
      tube([[0.12, 1.85, -0.08], [0.02, 2.2, -0.1], [-0.02, 2.45, -0.1]]),
      tube([[0.32, 1.95, -0.25], [0.32, 2.3, -0.28], [0.3, 2.5, -0.3]]),
      tube([[0.52, 1.88, -0.4], [0.68, 2.2, -0.45], [0.75, 2.42, -0.48]]),
    ];
    const pulmonary = tube([
      [0.32, 0.55, 0.42],
      [0.4, 1.05, 0.4],
      [0.38, 1.4, 0.25],
      [0.15, 1.55, 0.0],
    ]);
    const pulmonaryL = tube([[0.38, 1.4, 0.25], [0.75, 1.5, 0.05], [1.15, 1.45, -0.2]]);
    const pulmonaryR = tube([[0.15, 1.55, 0.0], [-0.35, 1.5, -0.25], [-0.85, 1.42, -0.35]]);
    const svc = tube([[-0.62, 0.75, -0.05], [-0.62, 1.4, -0.08], [-0.6, 2.2, -0.1]]);
    const ivc = tube([[-0.55, 0.3, -0.2], [-0.52, -0.2, -0.25], [-0.5, -0.6, -0.28]]);
    const pulVeins = [
      tube([[0.45, 0.85, -0.45], [0.85, 0.95, -0.55], [1.15, 1.0, -0.6]]),
      tube([[0.2, 0.85, -0.5], [-0.15, 0.95, -0.65], [-0.45, 1.0, -0.7]]),
    ];
    const coronary = tube([
      [0.15, 0.62, 0.62],
      [0.3, 0.2, 0.7],
      [0.48, -0.25, 0.62],
      [0.62, -0.7, 0.42],
      [0.66, -1.05, 0.18],
    ]);
    // punkt na przedniej ścianie komory, w który „wlatujemy” w stronę tkanki
    const m = new Matrix4().compose(VENT.pos, new Quaternion().setFromEuler(new Object3D().rotation.set(...VENT.rot)), new Vector3(1, 1, 1));
    const d = new Vector3(0.15, -0.3, 1).normalize();
    deformVentricles(d);
    const entry = d.applyMatrix4(m);
    return { ventricles, aorta, branches, pulmonary, pulmonaryL, pulmonaryR, svc, ivc, pulVeins, coronary, entry };
  }, []);
}

function Heart() {
  const h = useHeartModel();
  const vent = useRef<Group>(null);
  const atria = useRef<Group>(null);
  const clock = useSceneClock();
  const beating = useSceneValue("bicie", true);
  useFrame(() => {
    if (!beating) return;
    // „lub-dub”: najpierw kurczą się przedsionki, chwilę później komory
    const c = (clock.current % 0.9) / 0.9;
    const ventK = c > 0.18 && c < 0.48 ? Math.sin(((c - 0.18) / 0.3) * Math.PI) : 0;
    const atrK = c < 0.18 ? Math.sin((c / 0.18) * Math.PI) : 0;
    vent.current?.scale.setScalar(1 - 0.06 * ventK);
    atria.current?.scale.setScalar(1 - 0.07 * atrK);
  });
  const red = "#ff3b5c";
  const blue = "#4f7bff";
  return (
    <group>
      <group ref={vent}>
        <mesh geometry={h.ventricles} position={VENT.pos} rotation={VENT.rot}>
          <FadeMaterial color="#e8436d" baseGlow={0.1} roughness={0.5} />
        </mesh>
        <mesh>
          <tubeGeometry args={[h.coronary, 48, 0.03, 8, false]} />
          <FadeMaterial color="#ff8a6b" baseGlow={0.25} />
        </mesh>
      </group>
      <group ref={atria}>
        <mesh position={[-0.58, 0.62, 0.05]} scale={[0.42, 0.46, 0.42]}>
          <sphereGeometry args={[1, 40, 28]} />
          <FadeMaterial color="#d93a64" baseGlow={0.1} roughness={0.5} />
        </mesh>
        <mesh position={[0.38, 0.75, -0.42]} scale={[0.4, 0.36, 0.38]}>
          <sphereGeometry args={[1, 40, 28]} />
          <FadeMaterial color="#d93a64" baseGlow={0.1} roughness={0.5} />
        </mesh>
        <mesh position={[-0.42, 0.85, 0.38]} scale={[0.22, 0.14, 0.16]} rotation={[0, 0, -0.5]}>
          <sphereGeometry args={[1, 24, 16]} />
          <FadeMaterial color="#e0486f" baseGlow={0.1} />
        </mesh>
      </group>
      <mesh>
        <tubeGeometry args={[h.aorta, 80, 0.17, 20, false]} />
        <FadeMaterial color={red} baseGlow={0.14} />
      </mesh>
      {h.branches.map((b, i) => (
        <mesh key={i}>
          <tubeGeometry args={[b, 24, 0.065, 12, false]} />
          <FadeMaterial color={red} baseGlow={0.14} />
        </mesh>
      ))}
      <mesh>
        <tubeGeometry args={[h.pulmonary, 48, 0.15, 18, false]} />
        <FadeMaterial color="#6c7bff" baseGlow={0.14} />
      </mesh>
      {[h.pulmonaryL, h.pulmonaryR].map((b, i) => (
        <mesh key={i}>
          <tubeGeometry args={[b, 32, 0.09, 14, false]} />
          <FadeMaterial color="#6c7bff" baseGlow={0.14} />
        </mesh>
      ))}
      {[h.svc, h.ivc].map((b, i) => (
        <mesh key={i}>
          <tubeGeometry args={[b, 32, 0.13, 16, false]} />
          <FadeMaterial color={blue} baseGlow={0.14} />
        </mesh>
      ))}
      {h.pulVeins.map((b, i) => (
        <mesh key={i}>
          <tubeGeometry args={[b, 24, 0.07, 12, false]} />
          <FadeMaterial color="#ff6b8a" baseGlow={0.14} />
        </mesh>
      ))}
    </group>
  );
}

/* ───────────────────────── układ krwionośny w ciele ───────────────────────── */

function mirrorPath(points: V3[]): V3[][] {
  return [points, points.map(([x, y, z]) => [-x, y, z] as V3)];
}

function useVessels() {
  return useMemo(() => {
    const arteries: V3[][] = [
      [[0.05, 1.2, 0.06], [0.03, 1.36, 0.02], [0.02, 1.43, -0.02], [0.06, 1.34, -0.07], [0.05, 1.0, -0.08], [0.04, 0.6, -0.08], [0.02, 0.2, -0.06], [0, 0.1, -0.04]],
      ...mirrorPath([[0, 0.1, -0.04], [0.1, 0.0, -0.02], [0.18, -0.4, 0.0], [0.2, -0.98, 0.01], [0.21, -1.6, 0.0], [0.21, -1.95, 0.02], [0.22, -2.02, 0.12]]),
      ...mirrorPath([[0.02, 1.43, -0.02], [0.05, 1.56, 0.0], [0.07, 1.76, 0.02], [0.06, 1.98, 0.05]]),
      ...mirrorPath([[0.02, 1.43, -0.02], [0.2, 1.46, 0.0], [0.42, 1.38, 0.0], [0.52, 1.0, 0.0], [0.59, 0.7, 0.01], [0.66, 0.25, 0.04], [0.72, -0.1, 0.05]]),
    ];
    const veins: V3[][] = [
      [[-0.02, 1.16, 0.03], [-0.08, 1.3, 0.0], [-0.08, 1.42, -0.02]],
      ...mirrorPath([[-0.08, 1.42, -0.02], [0.1, 1.56, -0.04], [0.12, 1.78, -0.03], [0.1, 1.98, 0.0]]),
      ...mirrorPath([[-0.08, 1.42, -0.02], [0.24, 1.48, -0.04], [0.45, 1.35, -0.04], [0.56, 0.96, -0.04], [0.63, 0.68, -0.03], [0.71, 0.25, 0.0], [0.76, -0.08, 0.02]]),
      [[0.0, 1.0, 0.0], [-0.05, 0.6, -0.02], [-0.05, 0.1, -0.02], [0, 0.04, -0.02]],
      ...mirrorPath([[0, 0.04, -0.02], [0.13, -0.02, 0.0], [0.23, -0.4, 0.02], [0.25, -0.98, 0.03], [0.24, -1.6, 0.02], [0.24, -1.94, 0.03]]),
    ];
    const curve = (pts: V3[]) => new CatmullRomCurve3(pts.map((p) => new Vector3(...p)));
    return { arteries: arteries.map(curve), veins: veins.map(curve) };
  }, []);
}

const FLOW = 90;

function BloodFlow({ curves, color, reverse }: { curves: CatmullRomCurve3[]; color: string; reverse?: boolean }) {
  const ref = useRef<InstancedMesh>(null);
  const clock = useSceneClock();
  const beating = useSceneValue("bicie", true);
  const fade = useContext(FadeCtx);
  const o = useMemo(() => new Object3D(), []);
  const items = useMemo(() => {
    const rnd = seeded(reverse ? 3 : 4);
    return Array.from({ length: FLOW }, (_, i) => ({ c: curves[i % curves.length]!, phase: rnd(), speed: 0.12 + rnd() * 0.05 }));
  }, [curves, reverse]);
  const t = useRef(0);
  const last = useRef(0);
  useFrame(() => {
    const dt = clock.current - last.current;
    last.current = clock.current;
    if (beating) t.current += dt;
    const mesh = ref.current;
    if (!mesh) return;
    items.forEach((it, i) => {
      let u = (t.current * it.speed + it.phase) % 1;
      if (reverse) u = 1 - u;
      it.c.getPointAt(u, o.position);
      o.scale.setScalar(fade.current);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, FLOW]} raycast={noRaycast} frustumCulled={false}>
      <sphereGeometry args={[0.022, 8, 6]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </instancedMesh>
  );
}

function CirculatorySystem({ body }: { body: ReturnType<typeof bodyGeometry> }) {
  const v = useVessels();
  return (
    <group>
      <mesh geometry={body}>
        <FadeMaterial color="#8fe9ff" glass opacity={0.15} baseGlow={0.05} />
      </mesh>
      <group position={HEART_IN_BODY} scale={1 / K[2]!}>
        <Heart />
      </group>
      {v.arteries.map((c, i) => (
        <mesh key={`a${i}`}>
          <tubeGeometry args={[c, 64, i === 0 ? 0.028 : 0.017, 8, false]} />
          <FadeMaterial color="#ff3b5c" baseGlow={0.35} />
        </mesh>
      ))}
      {v.veins.map((c, i) => (
        <mesh key={`v${i}`}>
          <tubeGeometry args={[c, 64, i === 0 || i === 5 ? 0.026 : 0.017, 8, false]} />
          <FadeMaterial color="#4f7bff" baseGlow={0.35} />
        </mesh>
      ))}
      <BloodFlow curves={v.arteries} color="#ffb3c0" />
      <BloodFlow curves={v.veins} color="#b3c6ff" reverse />
    </group>
  );
}

/* ───────────────────────── całość ───────────────────────── */

function Organisation() {
  const scene = useScene();
  const fromState = Number(useSceneValue<number>("poziom", 4));
  const activeIdx = scene.active ? LEVELS.indexOf(scene.active as (typeof LEVELS)[number]) : -1;
  const target = activeIdx >= 0 ? activeIdx : Math.min(4, Math.max(0, fromState));
  const zoom = useRef(target);
  const body = useMemo(() => bodyGeometry(), []);
  const heart = useHeartModel();
  // punkt „wejścia” w poziom niższy: C = (element w modelu wyższego poziomu) − (przesunięcie modelu niższego poziomu) / K
  const centers = useMemo(
    () => [
      new Vector3(),
      new Vector3(-CELL_OFFSET[0] / K[0]!, -CELL_OFFSET[1] / K[0]!, 0),
      heart.entry.clone().add(new Vector3(0, HEART_OFFSET_Y, 0)),
      new Vector3(HEART_IN_BODY[0], HEART_IN_BODY[1] - HEART_OFFSET_Y / K[2]!, HEART_IN_BODY[2]),
      new Vector3(),
    ],
    [heart],
  );
  const root = useRef<Group>(null);
  const clock = useSceneClock();

  useFrame((_, dt) => {
    const d = target - zoom.current;
    // płynny „zoom”, ale nie szybciej niż ok. 0,9 poziomu na sekundę
    const step = Math.sign(d) * Math.min(Math.abs(d), Math.max(0.004, Math.min(0.9 * dt, Math.abs(d) * 2.2 * dt)));
    zoom.current += step;
    if (root.current) root.current.rotation.y = 0.15 * Math.sin(clock.current * 0.2);
  });

  return (
    <group ref={root}>
      <Level index={4} zoom={zoom} centers={centers}>
        <Part id="organizm">
          <mesh geometry={body}>
            <FadeMaterial color="#9fd8ff" opacity={0.96} baseGlow={0.08} roughness={0.35} />
          </mesh>
        </Part>
      </Level>
      <Level index={3} zoom={zoom} centers={centers}>
        <Part id="uklad">
          <CirculatorySystem body={body} />
        </Part>
      </Level>
      <Level index={2} zoom={zoom} centers={centers}>
        <Part id="narzad">
          <group position={[0, HEART_OFFSET_Y, 0]}>
            <Heart />
          </group>
        </Part>
      </Level>
      <Level index={1} zoom={zoom} centers={centers}>
        <Part id="tkanka">
          <Tissue />
        </Part>
      </Level>
      <Level index={0} zoom={zoom} centers={centers}>
        <Part id="komorka">
          <group position={CELL_OFFSET} scale={CELL_SCALE}>
            <MuscleCell />
          </group>
        </Part>
      </Level>
    </group>
  );
}

export default function PoziomyOrganizacjiScene() {
  return (
    <SceneCanvas camera={[0, 0.25, 7.6]} target={[0, 0, 0]} fov={38} minDistance={3} maxDistance={12} autoRotate={0.15} swing={0.35}>
      <Organisation />
    </SceneCanvas>
  );
}
