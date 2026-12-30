import * as THREE from 'three';
import { V } from '../../playground/objects/shapes';
import type { Copy } from '../mesh';

/**
 * Wspólne miary i klocki. Początek wszystkich układów współrzędnych leży w jednym tranzystorze, do którego schodzimy:
 * dzięki temu przy powiększeniu miliony razy liczby w shaderach zostają dokładne.
 *
 * Wzór: technologia klasy 7 nm z tranzystorami FinFET (odstęp bramek 57 nm, odstęp żeberek 30 nm, żeberko 6 × 52 nm,
 * komórka wysoka na 240 nm, 14 warstw miedzi).
 */

/** Jednostka sceny to 20 mm. */
export const MM = 1 / 20, UM = MM / 1e3, NM = MM / 1e6;

/** Pręt o przekroju ściętego trapezu, długi na 1 wzdłuż X, szeroki na 1 (Z) i wysoki na 1 (od y = 0). Końce proste. */
export function bar(chamfer = 0.12, taper = 0.06): THREE.BufferGeometry {
  const c = chamfer, t = taper;
  const ring: [number, number][] = [[-0.5 + t, 0], [0.5 - t, 0], [0.5, 1 - c], [0.5 - c, 1], [-0.5 + c, 1], [-0.5, 1 - c]];
  const pos: number[] = [], idx: number[] = [];
  ring.forEach(([z0, y0], i) => {
    const [z1, y1] = ring[(i + 1) % ring.length], o = pos.length / 3;
    pos.push(-0.5, y0, z0, 0.5, y0, z0, 0.5, y1, z1, -0.5, y1, z1);
    idx.push(o, o + 2, o + 1, o, o + 3, o + 2);
  });
  for (const s of [-1, 1]) {
    const o = pos.length / 3;
    for (const [z, y] of ring) pos.push(s * 0.5, y, z);
    for (let i = 1; i < ring.length - 1; i++) if (s > 0) idx.push(o, o + i + 1, o + i); else idx.push(o, o + i, o + i + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  // Ściany pręta patrzą na zewnątrz niezależnie od kolejności punktów.
  const p = g.attributes.position, a = V(0, 0, 0), b = V(0, 0, 0), d = V(0, 0, 0), mid = V(0, 0.5, 0);
  for (let i = 0; i < idx.length; i += 3) {
    a.fromBufferAttribute(p, idx[i]); b.fromBufferAttribute(p, idx[i + 1]).sub(a); d.fromBufferAttribute(p, idx[i + 2]).sub(a);
    if (b.cross(d).dot(a.sub(mid)) < 0) { const k = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = k; }
  }
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export const SIDE = new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), Math.PI / 2);

/** Pręt wzdłuż osi X albo Z, od–do, jako jedna kopia `bar`. */
export function rod(axis: 'x' | 'z', from: number, to: number, across: number, y: number, w: number, h: number, color?: THREE.Color): Copy {
  const m = (from + to) / 2, l = to - from;
  return axis === 'x'
    ? { at: V(m, y, across), size: V(l, h, w), color }
    : { at: V(across, y, m), size: V(l, h, w), turn: SIDE, color };
}

/** Prostopadłościan od–do, bez dna, jeśli niepotrzebne. */
export function block(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): THREE.BufferGeometry {
  return new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
}

export interface Rect { x0: number; x1: number; z0: number; z1: number }

/** Ramka: prostokąt z prostokątną dziurą, jako cztery części. */
export function around4(o: Rect, h: Rect): Rect[] {
  return [
    { x0: o.x0, x1: o.x1, z0: o.z0, z1: h.z0 }, { x0: o.x0, x1: o.x1, z0: h.z1, z1: o.z1 },
    { x0: o.x0, x1: h.x0, z0: h.z0, z1: h.z1 }, { x0: h.x1, x1: o.x1, z0: h.z0, z1: h.z1 },
  ].filter((r) => r.x1 - r.x0 > 1e-9 && r.z1 - r.z0 > 1e-9);
}

/** Odcinki [a, b] bez dziury [h0, h1]. */
export const minus = (a: number, b: number, h0: number, h1: number): [number, number][] =>
  ([[a, Math.min(b, h0)], [Math.max(a, h1), b]] as [number, number][]).filter(([p, q]) => q > p + 1e-9);

/** Wzory gasnące, zanim staną się mniejsze od piksela; `px` w tych samych jednostkach co x. */
export const PATTERN = /* glsl */ `
  float hash2(vec2 i) { vec3 q = fract(vec3(i.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  /** Paski: 1 na pasku, 0 w przerwie; z daleka średnia. */
  float stripes(float x, float period, float duty, float px) {
    float f = abs(fract(x / period) - 0.5) * period, w = max(px, 1e-9) * 0.75;
    float s = 1.0 - smoothstep(-w, w, f - 0.5 * duty * period);
    return mix(s, duty, smoothstep(0.22, 0.5, px / period));
  }
  float seen(float size, float px) { return 1.0 - smoothstep(0.2, 0.5, px / size); }
`;
