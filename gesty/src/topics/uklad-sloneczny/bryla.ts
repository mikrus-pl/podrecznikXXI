import * as THREE from 'three';
import { mark, rng, V } from '../../playground/objects/shapes';
import { matter, type MatterOptions } from '../matter';
import { blend, copies, type Copy, noise, surface } from '../mesh';

/**
 * Bryły lodu z pierścienia, w metrach: zlepki śniegu, mniejszych brył i pyłu. Duża (ok. 6 m) ma własny, dokładny kształt,
 * pozostałe korzystają z kilku prostszych.
 */

/** Zlepek: rdzeń i przyklejone do niego mniejsze bryły. Zwraca odległość od powierzchni (ujemna w środku). */
function clod(seed: number, lumps: number, rough: number) {
  const r = rng(seed), list: number[][] = [];
  for (let i = 0; i < lumps; i++) {
    const u = r() * 2 - 1, a = r() * Math.PI * 2, q = Math.sqrt(1 - u * u), s = 0.13 + 0.36 * r() ** 2.2, d = 0.93 - s * (0.55 + 0.3 * r());
    list.push([q * Math.cos(a) * d * 1.12, u * d * 0.84, q * Math.sin(a) * d, s]);
  }
  const dents = Array.from({ length: 5 }, () => { const d = V(r() - 0.5, r() - 0.5, r() - 0.5).normalize().multiplyScalar(1.02 + r() * 0.08); return [d.x * 1.1, d.y * 0.86, d.z, 0.13 + 0.16 * r()]; });
  return (x: number, y: number, z: number) => {
    let v = Math.hypot(x / 0.8, y / 0.58, z / 0.7) * 0.66 - 0.66;
    if (v < -0.4) return v;
    for (const [a, b, c, s] of list) {
      const dx = x - a, dy = y - b, dz = z - c, q = dx * dx + dy * dy + dz * dz, far = v + s + 0.07;
      if (far > 0 && q > far * far) continue;
      v = blend(v, Math.sqrt(q) - s, 0.07);
    }
    if (v > 0.13 || v < -0.2) return v;
    for (const [a, b, c, s] of dents) v = -blend(-v, Math.hypot(x - a, y - b, z - c) - s, 0.06);
    if (Math.abs(v) < 0.09) v += rough * (0.05 * noise(x * 5 + seed, y * 5, z * 5) + 0.022 * noise(x * 13, y * 13 + seed, z * 13));
    return v;
  };
}

/** Kształt o promieniu ok. 1; `n` to gęstość siatki. */
export function lump(seed: number, n: number): THREE.BufferGeometry {
  return surface(clod(seed, 16, 1), V(-1.35, -1.15, -1.3), V(1.35, 1.15, 1.3), [n, n, n]);
}

const HERO = 3;

/** Powtarzalna próbka zbitego śniegu: grudki (R) i kraterki po ziarnach (G). Czytanie z niej jest dużo tańsze niż szum liczony w pikselu. */
function grit(): THREE.Data3DTexture {
  const n = 64, r = rng(8), out = new Uint16Array(n ** 3 * 2), low = new Float32Array(n ** 3), pit = new Float32Array(n ** 3);
  for (const [cells, amp] of [[5, 0.55], [11, 0.3], [23, 0.17]]) {
    const v = Float32Array.from({ length: cells ** 3 }, () => r() * 2 - 1);
    const at = Array.from({ length: n }, (_, i) => { const x = (i / n) * cells, a = Math.floor(x), t = x - a; return [a, (a + 1) % cells, t * t * (3 - 2 * t)]; });
    for (let k = 0, o = 0; k < n; k++) for (let j = 0; j < n; j++) for (let i = 0; i < n; i++, o++) {
      const [x0, x1, u] = at[i], [y0, y1, w] = at[j], [z0, z1, q] = at[k];
      const row = (y: number, z: number) => { const b = (y + z * cells) * cells; return v[b + x0] + (v[b + x1] - v[b + x0]) * u; };
      const a = row(y0, z0) + (row(y1, z0) - row(y0, z0)) * w, b = row(y0, z1) + (row(y1, z1) - row(y0, z1)) * w;
      low[o] += amp * 1.5 * (a + (b - a) * q);
    }
  }
  for (let c = 0; c < 46; c++) {
    const x = r() * n, y = r() * n, z = r() * n, s = 2.2 + 5.5 * r() ** 2.5, m = Math.ceil(s * 1.3);
    for (let k = -m; k <= m; k++) for (let j = -m; j <= m; j++) for (let i = -m; i <= m; i++) {
      const px = Math.floor(x) + i, py = Math.floor(y) + j, pz = Math.floor(z) + k, d = Math.hypot(px - x, py - y, pz - z) / s;
      if (d > 1.3) continue;
      const o = ((px + n) % n) + n * (((py + n) % n) + n * ((pz + n) % n));
      pit[o] = Math.max(pit[o], (s / 7.7) * (1 - THREE.MathUtils.smoothstep(d, 0.35, 1.05)));
    }
  }
  for (let i = 0; i < low.length; i++) { out[i * 2] = THREE.DataUtils.toHalfFloat(low[i]); out[i * 2 + 1] = THREE.DataUtils.toHalfFloat(pit[i]); }
  const t = new THREE.Data3DTexture(out, n, n, n);
  t.format = THREE.RGFormat;
  t.type = THREE.HalfFloatType;
  t.wrapS = t.wrapT = t.wrapR = THREE.RepeatWrapping;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

export interface Ice { sun: { value: THREE.Vector3 }; planet: { value: THREE.Vector3 } }

/**
 * Wspólny lód: śnieżna, matowa powierzchnia i ciepły blask Saturna po stronie planety. Światło w lodzie rozprasza się
 * pod powierzchnią, więc granica cienia jest łagodna i niebieskawa. `glow` to dodatkowe światło: `vec3 glow(vec3 p, vec3 c, vec3 n)`.
 */
export function icy(o: MatterOptions, ice: Ice, glow = 'vec3 glow(vec3 p, vec3 c, vec3 n) { return seep(c, n); }'): THREE.MeshStandardMaterial {
  const m = matter({ ...o, uniforms: { ...o.uniforms, uSunV: ice.sun, uPlanet: ice.planet }, head: `${o.head ?? ''}
    vec3 seep(vec3 c, vec3 n) { float k = dot(n, uSunV); return c * vec3(0.32, 0.56, 0.92) * 0.13 * smoothstep(-0.65, 0.1, k) * smoothstep(0.55, 0.0, k); }
    ${glow}` });
  const before = m.onBeforeCompile;
  m.onBeforeCompile = (s, renderer) => {
    before.call(m, s, renderer);
    s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.8, 0.52) * 0.085 * max(0.0, 0.35 + 0.65 * dot(normal, uPlanet)) + glow(vAt, diffuseColor.rgb, normal);`);
  };
  return m;
}

export function boulder(ice: Ice) {
  const group = new THREE.Group(), body = new THREE.Group();
  group.add(body);
  const f = clod(5, 46, 1.15);
  const shape = surface(f, V(-1.3, -1.12, -1.25), V(1.3, 1.12, 1.25), [84, 74, 80]);
  const half = { value: V(0, 1, 0) };
  const rock = new THREE.Mesh(shape, icy({
    color: '#dfe3e6', roughness: 0.82, env: 1, uniforms: { uHalf: half, uGrit: { value: grit() } },
    head: /* glsl */ `
      varying vec2 vMask;`,
    relief: /* glsl */ `float relief(vec3 p, float px) {
      float snow = 1.0 - 0.7 * vMask.x;
      vec3 q = p.yzx * 1.37 + 0.31;
      // Te same grudki w czterech skalach; drobne kraterki i dziurki siedzą w drugim kanale.
      float big = 0.03 * texture(uGrit, p * 0.8).r + 0.013 * texture(uGrit, q * 1.9).r;
      float fine = 0.0052 * texture(uGrit, p * 6.1).r + 0.0021 * texture(uGrit, q * 14.0).r;
      return big * (0.45 + 0.55 * snow) + fine * snow - 0.03 * texture(uGrit, p * 0.93 + 0.4).g - 0.0095 * texture(uGrit, q * 2.4).g;
    }`,
    tint: /* glsl */ `vec3 tint(vec3 p, vec3 c, float px) {
      float k = vMask.x, d = vMask.y, f = 0.55 * texture(uGrit, p * 1.6 + 0.2).r + 0.35 * texture(uGrit, p.zxy * 5.0).r;
      vec3 col = c * (0.93 + 0.22 * f);
      col = mix(col, vec3(0.5, 0.65, 0.73) * (0.9 + 0.6 * f), 0.7 * k);
      // Rdzawy pył zbiera się plamami; to zaledwie ułamek masy bryły.
      col = mix(col, vec3(0.5, 0.36, 0.25), 0.5 * d * (1.0 - 0.6 * k) * smoothstep(-0.25, 0.35, f + 0.1));
      return col;
    }`,
  }, ice, /* glsl */ `vec3 glow(vec3 p, vec3 c, vec3 n) {
      vec3 col = seep(c, n) * (1.0 + 1.6 * vMask.x);
      // Płaskie ścianki kryształków: błysk tylko wtedy, gdy ścianka odbija Słońce prosto do oka.
      vec3 q = p * 46.0, i = floor(q), at = fract(q) - 0.5;
      vec3 a = vec3(hash3(i), hash3(i + 31.0), hash3(i + 57.0)) - 0.5;
      float face = dot(normalize(a + 1e-4), uHalf), lit = smoothstep(0.0, 0.25, dot(n, uSunV));
      float glint = pow(max(0.0, face), 420.0) * smoothstep(0.2, 0.04, length(at - a * 0.4));
      return col + vec3(0.92, 0.97, 1.0) * glint * lit * 20.0;
    }`));
  // Gdzie lód jest odsłonięty i przejrzysty (x), a gdzie zebrał się pył (y): liczone raz, w wierzchołkach.
  const v = shape.attributes.position, mask = new Float32Array(v.count * 2), ramp = THREE.MathUtils.smoothstep;
  for (let i = 0; i < v.count; i++) {
    const x = v.getX(i), y = v.getY(i), z = v.getZ(i);
    mask[i * 2] = ramp(frost(x, y, z), 0.1, 0.42);
    mask[i * 2 + 1] = ramp(wave(x * 1.7 + 11, y * 1.7 + 11, z * 1.7 + 11) + 0.5 * wave(x * 4.7, y * 4.7, z * 4.7), -0.05, 0.6);
  }
  shape.setAttribute('aMask', new THREE.BufferAttribute(mask, 2));
  const paint = rock.material, before = paint.onBeforeCompile;
  paint.onBeforeCompile = (s, renderer) => {
    before.call(paint, s, renderer);
    s.vertexShader = s.vertexShader.replace('void main() {', 'attribute vec2 aMask;\nvarying vec2 vMask;\nvoid main() { vMask = aMask;');
  };
  rock.scale.setScalar(HERO);
  rock.castShadow = rock.receiveShadow = true;
  body.add(rock);

  // --- okruchy na powierzchni ---
  const r = rng(99);
  const ray = (d: THREE.Vector3) => {
    let s = 1.35;
    for (let k = 0; k < 60; k++) { const v = f(d.x * s, d.y * s, d.z * s); if (v < 0.002) break; s -= Math.max(0.002, v * 0.7); }
    return s * HERO;
  };
  const dir = () => { const u = r() * 2 - 1, a = r() * Math.PI * 2, q = Math.sqrt(1 - u * u); return V(q * Math.cos(a), u, q * Math.sin(a)); };
  const turn = () => new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 6, r() * 6, r() * 6));
  const list: Copy[] = [];
  for (let i = 0; i < 1300; i++) {
    const d = dir(), size = Math.min(0.24, 0.022 * Math.max(0.004, r()) ** -0.5);
    list.push({ at: d.clone().multiplyScalar(ray(d) + size * 0.25), turn: turn(), size, color: new THREE.Color(r() < 0.75 ? '#e6eaec' : r() < 0.5 ? '#a9c3cf' : '#a58c74') });
  }
  const chip = lump(21, 8);
  const crumbs = copies(chip, icy({ own: true, roughness: 0.8, relief: 'float relief(vec3 p, float px) { return 0.09 * fbm(p * 4.0, 3, px * 4.0); }' }, ice), list);
  crumbs.castShadow = crumbs.receiveShadow = true;
  body.add(crumbs);
  // --- luźne ziarna: jedne osiadają, inne odpadają ---
  const LOOSE = 170;
  const loose = Array.from({ length: LOOSE }, (_, i) => {
    const a = dir(), b = a.clone().addScaledVector(dir(), 0.55).normalize();
    return { a, b, ra: ray(a), rb: ray(b), size: 0.02 + 0.075 * r() ** 3, time: 16 + r() * 26, phase: r() * 50, high: 0.25 + 1.3 * r() ** 2, leaves: i % 4 === 0, axis: dir(), quick: 0.3 + r() * 1.2 };
  });
  const dust = new THREE.InstancedMesh(chip, crumbs.material, LOOSE);
  dust.frustumCulled = false;
  dust.castShadow = dust.receiveShadow = true;
  body.add(dust);

  const m4 = new THREE.Matrix4(), p = V(0, 0, 0), q = new THREE.Quaternion(), size = V(1, 1, 1), back = new THREE.Matrix4();
  const axis = V(0.18, 0.96, -0.2).normalize();
  const tick = (t: number, level: number, sun: THREE.Vector3, camera?: THREE.Camera) => {
    // Rzeczywisty obrót takiej bryły trwa wiele godzin.
    body.quaternion.setFromAxisAngle(axis, 0.4 + t * 0.045);
    if (level > 2.9) {
      for (let i = 0; i < LOOSE; i++) {
        const g = loose[i], c = (t + g.phase) / g.time, k = c - Math.floor(c);
        // Spoczynek, powolny lot po łuku i znów spoczynek; co czwarte ziarno odlatuje na zawsze.
        const fly = Math.max(0, Math.min(1, (k - 0.2) / 0.55)), grow = Math.min(1, k / 0.06, (1 - k) / 0.06);
        if (g.leaves) p.copy(g.a).multiplyScalar(g.ra + g.size * 0.3 + fly * fly * 5.5).addScaledVector(g.b, fly * 1.8);
        else p.copy(g.a).lerp(g.b, fly).normalize().multiplyScalar(g.ra + (g.rb - g.ra) * fly + g.size * 0.3 + g.high * 4 * fly * (1 - fly));
        q.setFromAxisAngle(g.axis, g.phase + fly * g.quick * 6);
        dust.setMatrixAt(i, m4.compose(p, q, size.setScalar(g.size * Math.max(0.001, grow * (g.leaves ? 1 - fly * 0.4 : 1)))));
      }
      dust.instanceMatrix.needsUpdate = true;
    }
    if (camera) {
      back.copy(rock.matrixWorld).invert();
      half.value.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(back).normalize().add(p.copy(sun).transformDirection(back)).normalize();
    }
  };
  tick(0, 4, V(0, 1, 0));
  /** Miejsca podpisów: gdy bryła się obróci, podpis przechodzi na najbliższe podobne miejsce po widocznej stronie. */
  const spots = Array.from({ length: 420 }, dir).map((d) => {
    const at = d.clone().multiplyScalar(ray(d)), q = at.clone().divideScalar(HERO);
    return { d, at, ice: frost(q.x, q.y, q.z), out: at.length() };
  });
  const kinds = {
    snow: spots.filter((s) => s.ice < -0.1), ice: spots.filter((s) => s.ice > 0.42), lump: spots.filter((s) => s.out > HERO * 0.93),
    crumb: list.filter((c) => (c.size as number) > 0.12).map((c) => ({ d: c.at.clone().normalize(), at: c.at })),
  };
  const labels = Object.entries({ snow: V(-0.35, 0.55, 0.75), ice: V(0.35, 0.35, 0.85), lump: V(0.65, -0.3, 0.7), crumb: V(-0.3, -0.4, 0.85) }).map(([k, want]) => ({
    want: want.normalize(), list: kinds[k as keyof typeof kinds], node: mark(body, V(0, 0, 0)), now: -1,
  }));
  const see = new THREE.Matrix4(), aim = V(0, 0, 0);
  /** `view` obraca osie ekranu w osie poziomu; `dt` 0 ustawia od razu. */
  const point = (camera: THREE.Camera | undefined, dt: number) => {
    if (camera) see.copy(body.matrixWorld).invert().multiply(camera.matrixWorld); else see.makeRotationFromQuaternion(q.copy(body.quaternion).invert());
    for (const l of labels) {
      aim.copy(l.want).transformDirection(see);
      if (l.now < 0 || l.list[l.now].d.dot(aim) < 0.72) {
        let best = -2;
        l.list.forEach((c, i) => { const k = c.d.dot(aim); if (k > best) { best = k; l.now = i; } });
      }
      l.node.position.lerp(l.list[l.now].at, dt > 0 ? 1 - Math.exp(-dt * 5) : 1);
    }
  };
  point(undefined, 0);
  return { group, body, tick, point, labels: { snow: labels[0].node, ice: labels[1].node, lump: labels[2].node, crumb: labels[3].node }, radius: HERO };
}

const frost = (x: number, y: number, z: number) => wave(x * 2.1 + 5, y * 2.1 + 5, z * 2.1 + 5) + 0.45 * wave(x * 5.3 + 1, y * 5.3 + 1, z * 5.3 + 1);

/** Ten sam szum co `noise3` w shaderach. */
function wave(x: number, y: number, z: number): number {
  const f = (v: number) => v - Math.floor(v), s = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const h = (a: number, b: number, c: number) => { a = f(a * 0.1031); b = f(b * 0.103); c = f(c * 0.0973); const d = a * (c + 31.32) + b * (b + 31.32) + c * (a + 31.32); return f((a + d + b + d) * (c + d)); };
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), u = s(x - i), v = s(y - j), w = s(z - k), m = (a: number, b: number, t: number) => a + (b - a) * t;
  const face = (c: number) => m(m(h(i, j, c), h(i + 1, j, c), u), m(h(i, j + 1, c), h(i + 1, j + 1, c), u), v);
  return 2 * m(face(k), face(k + 1), w) - 1;
}
