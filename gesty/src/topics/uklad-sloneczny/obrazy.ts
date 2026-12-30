import * as THREE from 'three';
import { rng } from '../../playground/objects/shapes';
import { noise } from '../mesh';

/** Mapy liczone w kodzie: zarys lądów Ziemi, pasy planet olbrzymów i profil pierścieni Saturna. */

/** Uproszczone wybrzeża: długość i szerokość geograficzna w stopniach. */
const LANDS: number[][] = [
  // Ameryka Północna i Środkowa
  [-168, 66, -156, 71, -130, 70, -110, 68, -95, 72, -82, 68, -94, 59, -85, 55, -80, 51, -78, 60, -70, 61, -64, 58, -56, 52, -65, 48, -65, 44, -70, 42, -75, 38, -76, 35, -81, 31, -80, 26, -83, 29, -90, 30, -97, 27, -97, 21, -91, 18, -87, 21, -88, 16, -83, 14, -82, 9, -78, 8, -85, 11, -94, 16, -105, 20, -112, 29, -115, 31, -110, 23, -117, 33, -124, 40, -124, 48, -134, 57, -150, 60, -160, 55, -165, 60],
  // Ameryka Południowa
  [-78, 8, -72, 12, -60, 10, -51, 4, -48, -1, -35, -6, -39, -15, -41, -22, -48, -27, -54, -34, -58, -38, -65, -42, -67, -50, -69, -55, -75, -50, -73, -38, -70, -20, -76, -14, -81, -5, -79, 2],
  // Grenlandia
  [-55, 60, -44, 60, -22, 70, -20, 80, -35, 83, -60, 81, -70, 77, -55, 70],
  // Afryka
  [-6, 36, 10, 37, 11, 33, 20, 31, 32, 31, 35, 27, 43, 12, 51, 12, 41, -2, 40, -15, 35, -24, 31, -30, 20, -35, 14, -23, 13, -8, 9, 4, -8, 4, -17, 14, -16, 23],
  // Europa i Azja
  [-9, 37, -9, 43, -2, 44, -4, 48, 4, 52, 9, 54, 12, 56, 20, 55, 24, 59, 30, 60, 22, 61, 24, 66, 18, 62, 18, 57, 12, 56, 6, 58, 6, 62, 15, 68, 27, 71, 42, 67, 60, 69, 70, 73, 90, 76, 105, 78, 130, 72, 160, 70, 180, 69, 178, 63, 163, 60, 157, 51, 155, 59, 141, 59, 140, 52, 131, 43, 128, 35, 121, 40, 122, 31, 115, 23, 107, 21, 109, 12, 104, 9, 103, 2, 100, 7, 97, 17, 91, 22, 87, 21, 80, 15, 78, 8, 73, 16, 70, 22, 60, 25, 51, 28, 56, 26, 60, 22, 52, 16, 43, 13, 35, 28, 35, 36, 27, 37, 27, 40, 41, 42, 30, 46, 23, 40, 22, 37, 14, 45, 18, 40, 15, 38, 8, 44, 3, 42, -2, 37],
  [114, -22, 122, -18, 130, -12, 136, -12, 141, -17, 143, -11, 146, -19, 153, -26, 150, -37, 141, -38, 131, -32, 116, -35],
  [131, -1, 141, -3, 150, -10, 138, -8], [109, 1, 117, 7, 118, 1, 114, -4], [95, 5, 104, -2, 106, -6, 98, 1], [44, -16, 50, -15, 47, -25, 44, -23],
  [-6, 50, 1, 51, -2, 56, -5, 58], [-10, 52, -6, 53, -8, 55], [-24, 65, -14, 65, -18, 63], [130, 31, 140, 35, 142, 40, 145, 44, 140, 42, 136, 36], [167, -46, 174, -41, 178, -38, 174, -36, 172, -42], [120, 18, 126, 7, 122, 8],
  [105, -7, 114, -8, 106, -6], [-85, 22, -75, 20, -80, 23], [-74, 18, -68, 19, -72, 20], [80, 9, 82, 7, 80, 6], [120, 0, 125, 1, 121, -5], [-85, 73, -65, 68, -75, 83, -95, 80], [-120, 72, -105, 70, -105, 73],
];

const texture = (data: Uint8Array | Uint16Array, w: number, h: number, half: boolean) => {
  const t = new THREE.DataTexture(data, w, h, THREE.RGBAFormat, half ? THREE.HalfFloatType : THREE.UnsignedByteType);
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
};

/** R: ląd (miękki brzeg), G: suchość, B: wysokość. Południk 0 w środku obrazu. */
export function earthMap(): THREE.DataTexture {
  const w = 512, h = 256;
  let land = new Float32Array(w * h);
  // Postrzępione wybrzeże: kształt z wielokąta, drobne zatoki z szumu.
  const jogX = new Float32Array(w * h), jogY = new Float32Array(w * h);
  for (let j = 0, k = 0; j < h; j++) for (let i = 0; i < w; i++, k++) {
    const x = ((i + 0.5) / w * 360 - 180) * 0.16, y = ((j + 0.5) / h * 180 - 90) * 0.16;
    jogX[k] = 2.2 * noise(x, y, 3);
    jogY[k] = 1.8 * noise(x, y, 9);
  }
  for (const p of LANDS) {
    const n = p.length / 2;
    let south = 90, north = -90, west = 180, east = -180;
    for (let i = 0; i < n; i++) { south = Math.min(south, p[i * 2 + 1]); north = Math.max(north, p[i * 2 + 1]); west = Math.min(west, p[i * 2]); east = Math.max(east, p[i * 2]); }
    for (let j = 0; j < h; j++) {
      const lat = (j + 0.5) / h * 180 - 90;
      if (lat < south || lat > north) continue;
      for (let i = 0; i < w; i++) {
        const lon = (i + 0.5) / w * 360 - 180;
        if (lon < west - 3 || lon > east + 3) continue;
        const x = lon + jogX[j * w + i], y = lat + jogY[j * w + i];
        let inside = false;
        for (let a = 0, b = n - 1; a < n; b = a++) {
          const ax = p[a * 2], ay = p[a * 2 + 1], bx = p[b * 2], by = p[b * 2 + 1];
          if (ay > y !== by > y && x < (bx - ax) * (y - ay) / (by - ay) + ax) inside = !inside;
        }
        if (inside) land[j * w + i] = 1;
      }
    }
  }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const lat = (j + 0.5) / h * 180 - 90;
    if (lat < -68 - 5 * noise(i * 0.03, 1, 1) + (i > 270 || i < 60 ? 0 : -4)) land[j * w + i] = 1;
  }
  const soft = new Float32Array(w * h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    let s = 0;
    for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) s += land[Math.max(0, Math.min(h - 1, j + b)) * w + ((i + a + w) % w)];
    soft[j * w + i] = s / 9;
  }
  land = soft;
  // Pustynie: Sahara, Arabia, Azja Środkowa, Australia, południowy zachód Ameryki, Kalahari, Atakama.
  const DRY = [[5, 23, 28, 9], [47, 23, 11, 9], [62, 38, 16, 8], [95, 42, 18, 7], [133, -25, 13, 7], [-110, 32, 9, 7], [20, -24, 7, 6], [-69, -24, 4, 9]];
  const HIGH = [[85, 32, 14, 5], [-70, -20, 4, 22], [-112, 45, 9, 14], [10, 46, 5, 2]];
  const spot = (list: number[][], lon: number, lat: number) => list.reduce((m, [a, b, x, y]) => Math.max(m, 1 - Math.hypot((lon - a) / x, (lat - b) / y) * 0.62), 0);
  const out = new Uint8Array(w * h * 4);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const lon = (i + 0.5) / w * 360 - 180, lat = (j + 0.5) / h * 180 - 90, k = (j * w + i) * 4;
    out[k] = land[j * w + i] * 255;
    out[k + 1] = Math.min(1, spot(DRY, lon, lat) * 1.9) * 255;
    out[k + 2] = spot(HIGH, lon, lat) * 255;
    out[k + 3] = 255;
  }
  const t = texture(out, w, h, false);
  t.wrapS = THREE.RepeatWrapping;
  return t;
}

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
