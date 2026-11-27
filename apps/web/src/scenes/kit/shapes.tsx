import { useMemo, type ReactNode } from "react";
import { useThree } from "@react-three/fiber";
import { BufferGeometry, Mesh, Quaternion, SphereGeometry, Vector3 } from "three";
import { MeshSurfaceSampler } from "three/examples/jsm/math/MeshSurfaceSampler.js";
import type { Vec3 } from "./context";

/** Powtarzalny generator liczb losowych (ten sam układ przy każdym wczytaniu). */
export function seeded(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13;
    s ^= s >>> 17;
    s ^= s << 5;
    return ((s >>> 0) % 1_000_000) / 1_000_000;
  };
}

/**
 * Kula „ulepiona” funkcją deformującą — do brył organicznych (komórki, organelle, narządy).
 * `deform` dostaje punkt sfery jednostkowej i może go dowolnie przesunąć (zmienia `p` w miejscu).
 */
export function blobGeometry(deform: (p: Vector3) => void, widthSegments = 96, heightSegments = 64): BufferGeometry {
  const g = new SphereGeometry(1, widthSegments, heightSegments);
  const pos = g.attributes.position!;
  const p = new Vector3();
  for (let i = 0; i < pos.count; i++) {
    p.fromBufferAttribute(pos, i);
    deform(p);
    pos.setXYZ(i, p.x, p.y, p.z);
  }
  g.computeVertexNormals();
  return g;
}

export function useBlob(deform: (p: Vector3) => void, deps: unknown[], widthSegments = 96, heightSegments = 64) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return useMemo(() => blobGeometry(deform, widthSegments, heightSegments), deps);
}

export interface SurfacePoint {
  position: Vector3;
  normal: Vector3;
}

/** Losowe punkty na powierzchni bryły (np. rzęski, kosmki, receptory). */
export function sampleSurface(geometry: BufferGeometry, count: number, seed = 7): SurfacePoint[] {
  const sampler = new MeshSurfaceSampler(new Mesh(geometry));
  // setRandomGenerator istnieje w three.js, ale brakuje go w typach @types/three
  (sampler as unknown as { setRandomGenerator(f: () => number): void }).setRandomGenerator(seeded(seed));
  sampler.build();
  const out: SurfacePoint[] = [];
  for (let i = 0; i < count; i++) {
    const position = new Vector3();
    const normal = new Vector3();
    sampler.sample(position, normal);
    out.push({ position, normal });
  }
  return out;
}

const UP = new Vector3(0, 1, 0);

/** Kwaternion obracający oś Y na zadany kierunek (do ustawiania walców i stożków wzdłuż wektora). */
export function alignY(dir: Vector3, out = new Quaternion()) {
  return out.setFromUnitVectors(UP, dir.clone().normalize());
}

export interface ArrowProps {
  from: Vec3;
  to: Vec3;
  color?: string;
  /** grubość trzonu */
  width?: number;
  /** długość grotu */
  head?: number;
  opacity?: number;
}

/** Strzałka 3D (wektor siły, prędkości, kierunek przepływu). */
export function Arrow({ from, to, color = "#c6ff3d", width = 0.05, head = 0.28, opacity = 1 }: ArrowProps) {
  const { mid, len, quat, tip } = useMemo(() => {
    const a = new Vector3(...from);
    const b = new Vector3(...to);
    const dir = b.clone().sub(a);
    const total = dir.length();
    const shaft = Math.max(total - head, 0.001);
    const n = dir.clone().normalize();
    return {
      len: shaft,
      quat: alignY(n),
      mid: a.clone().add(n.clone().multiplyScalar(shaft / 2)),
      tip: a.clone().add(n.clone().multiplyScalar(shaft + head / 2)),
    };
  }, [from, to, head]);
  const transparent = opacity < 1;
  return (
    <group>
      <mesh position={mid} quaternion={quat}>
        <cylinderGeometry args={[width, width, len, 16]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} transparent={transparent} opacity={opacity} />
      </mesh>
      <mesh position={tip} quaternion={quat}>
        <coneGeometry args={[width * 2.8, head, 24]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.35} transparent={transparent} opacity={opacity} />
      </mesh>
    </group>
  );
}

/**
 * Skala, przy której model o zadanej szerokości (i opcjonalnie wysokości) mieści się w kadrze kamery
 * oddalonej o `distance`. Płótno bywa wąskie (panel obok sceny, telefon) — szerokie modele trzeba wtedy zmniejszyć.
 */
export function useFitScale(width: number, distance: number, { height, fov = 40, margin = 0.9 }: { height?: number; fov?: number; margin?: number } = {}) {
  const aspect = useThree((s) => s.size.width / Math.max(1, s.size.height));
  // na wąskim płótnie SceneCanvas sam odsuwa kamerę (portraitDolly) — widać wtedy więcej
  const visibleH = 2 * distance * portraitDolly(aspect) * Math.tan((fov * Math.PI) / 360);
  const byWidth = (visibleH * aspect * margin) / width;
  const byHeight = height ? (visibleH * margin) / height : Infinity;
  return Math.min(1, byWidth, byHeight);
}

/**
 * Kadr sceny autor ustawia na komputerze — płótno obok panelu kroków ma proporcje ok. FRAME_ASPECT : 1.
 * Na węższym płótnie (telefon w pionie) kamera odsuwa się o ten współczynnik, żeby w poziomie mieściło się
 * tyle samo modelu — inaczej szerokie sceny (kilka komórek obok siebie, pokój) uciekają za brzegi.
 */
export const FRAME_ASPECT = 1.1;
export function portraitDolly(aspect: number): number {
  return Math.min(2.2, Math.max(1, FRAME_ASPECT / Math.max(0.3, aspect)));
}

/** Grupa, która zmniejsza zawartość tak, żeby zmieściła się w kadrze (zob. useFitScale). */
export function Fit({ width, height, distance, fov, margin, children }: { width: number; height?: number; distance: number; fov?: number; margin?: number; children: ReactNode }) {
  const k = useFitScale(width, distance, { height, fov, margin });
  return <group scale={k}>{children}</group>;
}
