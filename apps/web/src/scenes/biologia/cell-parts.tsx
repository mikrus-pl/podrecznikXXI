/**
 * Wspólne bryły do scen biologii: błona komórki, jądro, mitochondrium, chloroplast, aparat Golgiego,
 * siateczka śródplazmatyczna, rybosomy, ziarnistości cytozolu.
 *
 * Plik pomocniczy (bez `.scene`) — nie jest sceną. Komponenty rysują tylko geometrię z <PartMaterial>;
 * klikalność i opis daje <Part id="…"> w pliku sceny, a nazwy i teksty — YAML lekcji.
 * Proporcje są umowne (organelle są w modelu większe niż w prawdziwej komórce).
 */
import { useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame, type ThreeElements } from "@react-three/fiber";
import { BufferGeometry, CatmullRomCurve3, InstancedMesh, Matrix4, Points, Quaternion, Vector3 } from "three";
import { PartMaterial, alignY, blobGeometry, seeded, useSceneClock } from "../kit";

type GroupProps = ThreeElements["group"];
type V3 = [number, number, number];

/** Dekoracje (cząstki, punkty) nie przechwytują kliknięć. */
export const noRaycast = () => null;

/* ───────────────────────── geometrie ───────────────────────── */

export interface CellGeometryOptions {
  radius?: number;
  /** spłaszczenie / wydłużenie w osiach x, y, z */
  scale?: V3;
  /** amplituda miękkich fal powierzchni (0 = gładka kula) */
  wobble?: number;
  seed?: number;
  widthSegments?: number;
  heightSegments?: number;
}

/** Bryła komórki lub organellum: kula z miękkimi, nieregularnymi falami powierzchni (zawsze ten sam kształt dla danego `seed`). */
export function cellGeometry({ radius = 1, scale = [1, 1, 1], wobble = 0.06, seed = 1, widthSegments = 96, heightSegments = 64 }: CellGeometryOptions = {}) {
  const rnd = seeded(seed);
  const [a = 0, b = 0, c = 0, d = 0, e = 0] = Array.from({ length: 5 }, () => rnd() * Math.PI * 2);
  return blobGeometry(
    (p) => {
      const n =
        1 +
        wobble *
          (Math.sin(p.x * 2.1 + a) * Math.sin(p.y * 1.7 + b) +
            0.6 * Math.sin(p.z * 2.9 + c) * Math.cos(p.x * 1.3 + d) +
            0.4 * Math.sin(p.y * 3.7 + e));
      p.multiplyScalar(radius * n);
      p.set(p.x * scale[0], p.y * scale[1], p.z * scale[2]);
    },
    widthSegments,
    heightSegments,
  );
}

/** Punkty rozłożone równomiernie na sferze (spirala Fibonacciego). */
export function fibonacciSphere(count: number, radius = 1): Vector3[] {
  const out: Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (2 * (i + 0.5)) / count;
    const r = Math.sqrt(1 - y * y);
    const t = golden * i;
    out.push(new Vector3(Math.cos(t) * r * radius, y * radius, Math.sin(t) * r * radius));
  }
  return out;
}

/** Losowe punkty wewnątrz elipsoidy (półosie `r`), z pominięciem kuli `hole` (np. jądra). */
export function pointsInEllipsoid(count: number, r: V3, seed = 1, hole?: { center: V3; radius: number }): Vector3[] {
  const rnd = seeded(seed);
  const out: Vector3[] = [];
  let guard = 0;
  while (out.length < count && guard++ < count * 40) {
    const x = rnd() * 2 - 1;
    const y = rnd() * 2 - 1;
    const z = rnd() * 2 - 1;
    if (x * x + y * y + z * z > 1) continue;
    const p = new Vector3(x * r[0], y * r[1], z * r[2]);
    if (hole && p.distanceTo(new Vector3(...hole.center)) < hole.radius) continue;
    out.push(p);
  }
  return out;
}

/* ───────────────────────── instancje ───────────────────────── */

export interface Placement {
  position: Vector3;
  /** kierunek osi Y bryły (np. normalna powierzchni) */
  up?: Vector3;
  scale?: number;
}

/** Ustawia macierze instancji (jednorazowo — dla brył, które się nie ruszają). */
function usePlacements(ref: RefObject<InstancedMesh | null>, items: Placement[]) {
  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const m = new Matrix4();
    const q = new Quaternion();
    const s = new Vector3();
    items.forEach((it, i) => {
      if (it.up) alignY(it.up, q);
      else q.identity();
      s.setScalar(it.scale ?? 1);
      m.compose(it.position, q, s);
      mesh.setMatrixAt(i, m);
    });
    mesh.count = items.length;
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [ref, items]);
}

/** Drobne kuleczki (rybosomy, białka błonowe, ziarnistości) jako jedna siatka instancji — klikalne w obrębie <Part>. */
export function Beads({
  items,
  radius = 0.03,
  color = "#f4f2ff",
  glow,
  baseGlow = 0.25,
  opacity = 1,
  detail = 8,
}: {
  items: Placement[];
  radius?: number;
  color?: string;
  glow?: string;
  baseGlow?: number;
  opacity?: number;
  detail?: number;
}) {
  const ref = useRef<InstancedMesh>(null);
  usePlacements(ref, items);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, Math.max(1, items.length)]}>
      <sphereGeometry args={[radius, detail, Math.max(4, Math.round(detail * 0.7))]} />
      <PartMaterial color={color} glow={glow} baseGlow={baseGlow} opacity={opacity} roughness={0.5} />
    </instancedMesh>
  );
}

/** Białka i receptory na powierzchni błony: drobne guzki rozsiane po bryle. */
export function surfacePlacements(geometry: BufferGeometry, count: number, seed = 5, lift = 0): Placement[] {
  const pos = geometry.getAttribute("position");
  const nor = geometry.getAttribute("normal");
  const rnd = seeded(seed);
  const out: Placement[] = [];
  for (let i = 0; i < count; i++) {
    const k = Math.floor(rnd() * pos.count);
    const n = new Vector3().fromBufferAttribute(nor, k).normalize();
    const p = new Vector3().fromBufferAttribute(pos, k).addScaledVector(n, lift);
    out.push({ position: p, up: n, scale: 0.7 + rnd() * 0.6 });
  }
  return out;
}

/* ───────────────────────── organelle ───────────────────────── */

export interface MitochondrionProps extends GroupProps {
  /** długość części walcowatej */
  length?: number;
  radius?: number;
  color?: string;
  /** kolor grzebieni (fałdów błony wewnętrznej) */
  accent?: string;
}

/**
 * Mitochondrium: podłużna bryła z dwiema błonami. Wewnętrzna tworzy fałdy (grzebienie),
 * na których komórka uwalnia energię z pokarmu (oddychanie komórkowe). Długa oś = X.
 */
export function Mitochondrion({ length = 0.55, radius = 0.16, color = "#ff8a3d", accent = "#ffcc33", ...group }: MitochondrionProps) {
  const cristae = useMemo(() => {
    const n = Math.max(3, Math.round((length + radius) / 0.1));
    const span = length + radius * 1.1;
    return Array.from({ length: n }, (_, i) => ({ y: -span / 2 + ((i + 0.5) * span) / n, side: i % 2 ? 1 : -1 }));
  }, [length, radius]);
  return (
    <group {...group}>
      <group rotation={[0, 0, Math.PI / 2]}>
        <mesh>
          <capsuleGeometry args={[radius, length, 10, 28]} />
          <PartMaterial color={color} opacity={0.5} baseGlow={0.14} roughness={0.3} />
        </mesh>
        <mesh scale={[0.86, 0.95, 0.86]}>
          <capsuleGeometry args={[radius, length, 8, 24]} />
          <PartMaterial color={color} opacity={0.32} baseGlow={0.1} />
        </mesh>
        {cristae.map((c, i) => (
          <mesh key={i} position={[c.side * radius * 0.24, c.y, 0]} scale={[radius * 0.74, 0.02, radius * 0.78]}>
            <sphereGeometry args={[1, 20, 10]} />
            <PartMaterial color={accent} baseGlow={0.3} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export interface NucleusProps extends GroupProps {
  radius?: number;
  color?: string;
  nucleolusColor?: string;
  /** liczba porów w otoczce jądrowej */
  pores?: number;
  /** pokaż jąderko */
  nucleolus?: boolean;
  seed?: number;
  /** przezroczystość otoczki */
  opacity?: number;
}

/** Jądro komórkowe: otoczka z porami, nici chromatyny (DNA) i jąderko. */
export function Nucleus({
  radius = 0.7,
  color = "#8b6cff",
  nucleolusColor = "#ff4f8b",
  pores = 80,
  nucleolus = true,
  seed = 3,
  opacity = 0.45,
  ...group
}: NucleusProps) {
  const envelope = useMemo(() => cellGeometry({ radius, wobble: 0.035, seed, widthSegments: 64, heightSegments: 44 }), [radius, seed]);
  const porePlaces = useMemo<Placement[]>(
    () => fibonacciSphere(pores, radius * 1.0).map((p) => ({ position: p, up: p.clone().normalize(), scale: 1 })),
    [pores, radius],
  );
  const chromatin = useMemo(() => {
    // nici chromatyny: kilkanaście krętych „ścieżek” w środku jądra
    const rnd = seeded(seed + 10);
    const out: number[] = [];
    for (let t = 0; t < 16; t++) {
      const p = new Vector3((rnd() - 0.5) * radius, (rnd() - 0.5) * radius, (rnd() - 0.5) * radius);
      const dir = new Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize();
      for (let k = 0; k < 46; k++) {
        dir.add(new Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(0.7)).normalize();
        p.addScaledVector(dir, radius * 0.045);
        if (p.length() > radius * 0.82) p.multiplyScalar(0.8);
        out.push(p.x, p.y, p.z);
      }
    }
    return Float32Array.from(out);
  }, [radius, seed]);
  return (
    <group {...group}>
      <mesh geometry={envelope}>
        <PartMaterial color={color} glass opacity={opacity} baseGlow={0.14} />
      </mesh>
      <PoreRing places={porePlaces} radius={radius * 0.045} color="#d9ccff" />
      <points raycast={noRaycast}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[chromatin, 3]} />
        </bufferGeometry>
        <pointsMaterial size={radius * 0.05} color="#e2d6ff" transparent opacity={0.8} depthWrite={false} sizeAttenuation />
      </points>
      {nucleolus && (
        <mesh position={[radius * 0.22, radius * 0.12, radius * 0.18]}>
          <sphereGeometry args={[radius * 0.3, 32, 24]} />
          <PartMaterial color={nucleolusColor} baseGlow={0.22} roughness={0.55} />
        </mesh>
      )}
    </group>
  );
}

function PoreRing({ places, radius, color }: { places: Placement[]; radius: number; color: string }) {
  const ref = useRef<InstancedMesh>(null);
  usePlacements(ref, places);
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, places.length]}>
      <torusGeometry args={[radius, radius * 0.38, 6, 14]} />
      <PartMaterial color={color} baseGlow={0.3} />
    </instancedMesh>
  );
}

export interface ChloroplastProps extends GroupProps {
  size?: number;
  color?: string;
  grana?: string;
}

/** Chloroplast: soczewkowata bryła z zielonym barwnikiem (chlorofilem) i stosami błon (granami). Długa oś = X. */
export function Chloroplast({ size = 0.4, color = "#3ddc6e", grana = "#16a34a", ...group }: ChloroplastProps) {
  const stacks = [-0.5, -0.17, 0.17, 0.5];
  return (
    <group {...group}>
      <mesh scale={[size, size * 0.42, size * 0.62]}>
        <sphereGeometry args={[1, 40, 24]} />
        <PartMaterial color={color} opacity={0.55} baseGlow={0.18} roughness={0.3} />
      </mesh>
      {stacks.map((x, i) =>
        [-1.5, -0.5, 0.5, 1.5].map((k) => (
          <mesh key={`${i}-${k}`} position={[x * size, k * size * 0.07, ((i % 2) - 0.5) * size * 0.12]}>
            <cylinderGeometry args={[size * 0.15, size * 0.15, size * 0.05, 18]} />
            <PartMaterial color={grana} baseGlow={0.2} />
          </mesh>
        )),
      )}
      <mesh>
        <boxGeometry args={[size * 1.4, size * 0.018, size * 0.1]} />
        <PartMaterial color={grana} baseGlow={0.15} opacity={0.8} />
      </mesh>
    </group>
  );
}

export interface GolgiProps extends GroupProps {
  size?: number;
  color?: string;
}

/** Aparat Golgiego: stos wygiętych, spłaszczonych woreczków i odrywające się pęcherzyki. */
export function Golgi({ size = 0.5, color = "#ff6fb0", ...group }: GolgiProps) {
  const sacs = useMemo(() => Array.from({ length: 5 }, (_, i) => ({ R: size * (0.7 + i * 0.14), arc: Math.PI * (0.62 - i * 0.06) })), [size]);
  const vesicles = useMemo(() => {
    const out: V3[] = [];
    sacs.forEach((s, i) => {
      if (i % 2) return;
      for (const sgn of [-1, 1]) {
        const a = Math.PI / 2 + sgn * (s.arc / 2 + 0.16);
        out.push([Math.cos(a) * s.R, Math.sin(a) * s.R, (i - 2) * size * 0.06]);
      }
    });
    return out;
  }, [sacs, size]);
  return (
    <group {...group}>
      {sacs.map((s, i) => (
        <mesh key={i} rotation={[0, 0, Math.PI / 2 - s.arc / 2]} scale={[1, 1, 3.4]}>
          <torusGeometry args={[s.R, size * 0.045, 10, 44, s.arc]} />
          <PartMaterial color={color} baseGlow={0.2} />
        </mesh>
      ))}
      {vesicles.map((v, i) => (
        <mesh key={i} position={v}>
          <sphereGeometry args={[size * 0.07, 16, 12]} />
          <PartMaterial color={color} baseGlow={0.25} opacity={0.85} />
        </mesh>
      ))}
    </group>
  );
}

/** Krzywe siateczki śródplazmatycznej: łuki oplatające jądro (w lokalnym układzie jądra). */
export function reticulumCurves({ inner = 0.9, outer = 1.35, count = 6, seed = 4 } = {}): CatmullRomCurve3[] {
  const rnd = seeded(seed);
  return Array.from({ length: count }, (_, i) => {
    const r = inner + ((outer - inner) * i) / Math.max(1, count - 1);
    const start = rnd() * Math.PI * 2;
    const span = Math.PI * (0.7 + rnd() * 0.5);
    const tilt = (rnd() - 0.5) * 1.6;
    const pts: Vector3[] = [];
    for (let k = 0; k <= 16; k++) {
      const a = start + (span * k) / 16;
      const wob = 1 + 0.06 * Math.sin(k * 1.9 + i);
      const p = new Vector3(Math.cos(a) * r * wob, Math.sin(a) * r * wob * 0.9, 0.12 * Math.sin(k * 1.3 + i * 2));
      p.applyAxisAngle(new Vector3(1, 0, 0), tilt);
      pts.push(p);
    }
    return new CatmullRomCurve3(pts);
  });
}

/** Siateczka śródplazmatyczna: sieć kanalików (rury wzdłuż krzywych). */
export function Reticulum({ curves, color = "#38e8ff", thickness = 0.03 }: { curves: CatmullRomCurve3[]; color?: string; thickness?: number }) {
  return (
    <group>
      {curves.map((c, i) => (
        <mesh key={i}>
          <tubeGeometry args={[c, 90, thickness, 8, false]} />
          <PartMaterial color={color} baseGlow={0.18} opacity={0.85} />
        </mesh>
      ))}
    </group>
  );
}

/** Rozmieszczenie rybosomów: część na siateczce (szorstkiej), część swobodnie w cytozolu. */
export function ribosomePlacements(curves: CatmullRomCurve3[], free: Vector3[], perCurve = 26, seed = 9): Placement[] {
  const rnd = seeded(seed);
  const out: Placement[] = free.map((p) => ({ position: p, scale: 0.8 + rnd() * 0.4 }));
  for (const c of curves) {
    for (let k = 0; k < perCurve; k++) {
      const p = c.getPointAt((k + rnd() * 0.6) / perCurve);
      p.add(new Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).multiplyScalar(0.09));
      out.push({ position: p, scale: 0.8 + rnd() * 0.4 });
    }
  }
  return out;
}

/** Ziarnistości cytozolu: drobinki, które powoli się przesuwają (ruch cytoplazmy). */
export function Drift({
  points,
  color = "#c9fff0",
  size = 0.03,
  opacity = 0.5,
  speed = 1,
  amplitude = 0.05,
}: {
  points: Vector3[];
  color?: string;
  size?: number;
  opacity?: number;
  /** 0 = stoją */
  speed?: number;
  amplitude?: number;
}) {
  const ref = useRef<Points>(null);
  const clock = useSceneClock();
  const base = useMemo(() => Float32Array.from(points.flatMap((p) => [p.x, p.y, p.z])), [points]);
  const live = useMemo(() => base.slice(), [base]);
  useFrame(() => {
    const geo = ref.current?.geometry;
    const attr = geo?.getAttribute("position");
    if (!attr || speed === 0) return;
    const t = clock.current * speed;
    const arr = attr.array as Float32Array;
    for (let i = 0; i < arr.length; i += 3) {
      const ph = i * 0.37;
      arr[i] = base[i]! + amplitude * Math.sin(t * 0.7 + ph);
      arr[i + 1] = base[i + 1]! + amplitude * Math.cos(t * 0.55 + ph * 1.3);
      arr[i + 2] = base[i + 2]! + amplitude * Math.sin(t * 0.6 + ph * 0.7);
    }
    attr.needsUpdate = true;
  });
  return (
    <points ref={ref} raycast={noRaycast}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[live, 3]} />
      </bufferGeometry>
      <pointsMaterial size={size} color={color} transparent opacity={opacity} depthWrite={false} sizeAttenuation />
    </points>
  );
}
