import * as THREE from 'three';
import { rng } from '../../playground/objects/shapes';
import { noise } from '../mesh';

/** Obrazy liczone w kodzie: pasy planet olbrzymów i profil pierścieni Saturna (mapa Ziemi jest w `mapa.ts`). */

export const texture = (data: Uint8Array | Uint16Array, w: number, h: number, half: boolean) => {
  const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat, half ? THREE.HalfFloatType : THREE.UnsignedByteType);
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
};

/** Barwy pasów: pary [szerokość geograficzna, kolor] od bieguna południowego; na osi obrazu sinus szerokości. */
export function bands(list: [number, string][], fine: number, seed: number): THREE.DataTexture {
  const w = 512, out = new Uint16Array(w * 4), a = new THREE.Color(), b = new THREE.Color();
  for (let i = 0; i < w; i++) {
    const lat = THREE.MathUtils.radToDeg(Math.asin(Math.max(-1, Math.min(1, (i + 0.5) / w * 2 - 1))));
    let k = 0;
    while (k < list.length - 2 && list[k + 1][0] < lat) k++;
    const u = Math.max(0, Math.min(1, (lat - list[k][0]) / (list[k + 1][0] - list[k][0])));
    a.set(list[k][1]).lerp(b.set(list[k + 1][1]), u * u * (3 - 2 * u));
    const f = 1 + fine * (noise(lat * 0.35, seed, 1) + 0.6 * noise(lat * 0.9, seed, 5) + 0.4 * noise(lat * 2.1, seed, 8));
    [a.r * f, a.g * f, a.b * f, 1].forEach((v, c) => { out[i * 4 + c] = THREE.DataUtils.toHalfFloat(Math.max(0, v)); });
  }
  return texture(out, w, 1, true);
}

/** Promień równikowy Saturna w kilometrach; wszystkie promienie pierścieni w jego częściach. */
export const RS = 60268;
export const RING = { inner: 66900 / RS, outer: 141200 / RS };

/**
 * Profil pierścieni: R = grubość optyczna, G = jasność lodu (0–1), B = ciepło barwy. Granice, przerwy i wąskie pierścionki
 * według tabel PDS Ring-Moon Systems Node; drobne pasma pomiędzy nimi są losowe, ale o prawdziwej głębokości.
 */
export function ringProfile(): { map: THREE.DataTexture; tau: (r: number) => number } {
  const w = 4096, raw = new Float32Array(w), out = new Uint16Array(w * 4), r = rng(1610);
  const GAPS: [number, number][] = [[77748, 77926], [87343, 87610], [88686, 88723], [90200, 90221], [117570, 117930], [118188, 118284], [118590, 118628], [118930, 118967], [119845, 120086], [120231, 120244], [133423, 133745], [136487, 136522]];
  const LETS: [number, number, number][] = [[77867, 77890, 1.2], [87480, 87539, 1.4], [88702, 88719, 1], [90138, 90200, 1.2], [117806, 117824, 0.8], [118234, 118263, 0.9], [120037, 120078, 0.6], [133575, 133595, 0.12]];
  // Płaskie wyniesienia w pierścieniu C i wąskie fale gęstości w pierścieniu A.
  const PLATEAUS = [76300, 77200, 79250, 82050, 83000, 84750, 84950, 85700, 85930, 86400, 86600, 89000, 89850, 90480].map((at) => [at, 60 + r() * 170, 0.25 + r() * 0.2]);
  const WAVES = [123300, 124400, 125200, 126800, 128600, 129800, 130700, 131590, 132300, 133900, 134800, 135650, 136200];
  const n = (x: number, f: number, s: number) => noise(x * f / 1000, s, 0.5);
  const rough = (x: number, s: number) => 0.5 * n(x, 0.7, s) + 0.45 * n(x, 2.3, s + 3) + 0.4 * n(x, 6, s + 7) + 0.3 * n(x, 15, s + 11) + 0.2 * n(x, 32, s + 17);
  const lerp = THREE.MathUtils.lerp, step = THREE.MathUtils.smoothstep;
  const at = (km: number) => {
    let t = 0;
    if (km < 74491) t = 0.0035 + 0.02 * Math.exp(-(((km - 71710) / 60) ** 2)) + 0.012 * Math.exp(-(((km - 67580) / 60) ** 2)) + 0.004 * step(km, 72000, 74491);
    else if (km < 91975) {
      t = lerp(0.06, 0.13, step(km, 78000, 90000)) * (1 + 0.5 * rough(km, 1));
      for (const [c, half, tau] of PLATEAUS) t = Math.max(t, tau * step(half + 25 - Math.abs(km - c), 0, 25));
    } else if (km < 117570) {
      const k = (km - 91975) / 25595;
      // B1 z łagodnymi falami, B2 pełne ostrych pasm, B3 prawie nieprzejrzysty, B4 znów rzadszy.
      const base = k < 0.27 ? lerp(0.9, 1.35, k / 0.27) : k < 0.47 ? 1.9 : k < 0.85 ? 3.4 : 2.3;
      const amp = k < 0.27 ? 0.55 : k < 0.47 ? 1.25 : k < 0.85 ? 0.75 : 0.95;
      t = Math.max(0.35, base * (1 + amp * rough(km, 5)));
    } else if (km < 122050) {
      t = 0.085 * (1 + 0.8 * rough(km, 9));
      if (km > 120305) t = lerp(0.1, 0.16, step(km, 120305, 122050)) * (1 + 0.3 * rough(km, 9));
    } else if (km < 136770) {
      t = lerp(0.95, 0.52, step(km, 122050, 126500)) + 0.14 * step(km, 133745, 136000);
      t *= 1 + 0.2 * rough(km, 13);
      for (const c of WAVES) { const d = km - c; if (d > 0 && d < 420) t += 0.38 * Math.exp(-d / 150) * Math.max(0, Math.cos(d * d / 9000)); }
    } else t = 0.0012;
    for (const [a, b] of GAPS) if (km > a && km < b) t = 0.0008;
    for (const [a, b, tau] of LETS) if (km > a - 9 && km < b + 9) t = Math.max(t, tau);
    // Pierścień F: wąski, z kilku splecionych pasemek.
    t += 0.22 * Math.exp(-(((km - 140180) / 45) ** 2)) + 0.05 * Math.exp(-(((km - 140330) / 90) ** 2)) + 0.04 * Math.exp(-(((km - 139980) / 60) ** 2));
    return t;
  };
  const span = RING.outer - RING.inner;
  for (let i = 0; i < w; i++) {
    const km = (RING.inner + (i + 0.5) / w * span) * RS;
    const t = raw[i] = at(km);
    const b = step(km, 90800, 94500) * (1 - step(km, 117300, 117700)), a = step(km, 121800, 122700);
    const bright = (0.3 + 0.5 * b * (1 + 0.75 * rough(km, 5)) + 0.3 * a * (1 + 0.25 * rough(km, 13))) * (1 + 0.16 * n(km, 3, 21) + 0.12 * n(km, 11, 25)), warm = 0.35 + 0.55 * b * (1 - 0.35 * step(km, 104000, 116000)) + 0.12 * a + 0.12 * n(km, 1.7, 31);
    [t, bright, warm, 1].forEach((v, c) => { out[i * 4 + c] = THREE.DataUtils.toHalfFloat(v); });
  }
  return { map: texture(out, w, 1, true), tau: (x) => raw[Math.max(0, Math.min(w - 1, Math.floor((x - RING.inner) / span * w)))] };
}
