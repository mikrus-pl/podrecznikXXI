import * as THREE from 'three';
import { fading, mark, rng, V } from '../../playground/objects/shapes';
import { matter, veil } from '../matter';
import { copies, type Copy, pipe, weld } from '../mesh';

/**
 * Oko w przekroju, 1 jednostka = 15 mm. Światło biegnie od lewej do prawej, wzdłuż osi X; przód (z > 0) jest odcięty.
 * Warstwy powstają przez obrót przekroju wokół osi X o pół obrotu, a cięcie zamykają płaskie pasy w z = 0.
 * Brakująca przednia połówka to lustrzane odbicie tylnej; widać ją tylko w pokazie.
 */
type Vec = THREE.Vector3;
const { cos, sin, PI, sqrt, max, min, abs } = Math;
const deg = PI / 180;
export const SHELL = { sclera: 0.8, choroid: 0.745, retina: 0.725, inner: 0.7 };
/** Kierunki z środka oka, w stopniach od osi: nerw wzrokowy poniżej, a miejsce, do którego wchodzimy, trochę powyżej. */
const NERVE = -27 * deg;
export const SPOT = 12.4 * deg;
/** Jak wysoko na dnie oka lądują skrajne promienie; daleko od nerwu, bo tam nie ma czujników. */
const LAND = 0.15;
const DISC = V(cos(NERVE), sin(NERVE), 0);
const CORNEA = { x: -0.34, r: 0.52 }, LIMBUS = 0.387;
const LENS = { x: -0.475, r: 0.315, front: 0.105, back: 0.155 };
/** Punkt, przez który światło przechodzi prosto; tu krzyżują się promienie z góry i z dołu. */
export const CROSS = V(-0.45, 0, 0);
export const IRIS = { x: -0.612, r: 0.4, rest: 0.14, thick: 0.032 };
/** Zapadnięte miejsce najostrzejszego widzenia. */
const pit = (a: number) => 0.013 * Math.exp(-(((PI - a) / (3.4 * deg)) ** 2));

/** Stan oka. `whole`: przednia połówka jest na miejscu (0–1). `fan`: wiązka z jednego miejsca przed okiem zamiast zwykłych promieni. */
export interface BallState { pupil: number; near: number; light: number; signal: number; whole: number; fan?: Fan }
/**
 * `blur`: 0, gdy wiązka schodzi się dokładnie na dnie oka, 1, gdy dopiero daleko za nim, a -1, gdy już przed nim. `on` to jasność.
 * `wide`: szeroka wiązka równoległa, której brzegi zatrzymuje zasłonka.
 */
export interface Fan { from: THREE.Vector3; blur: number; on: number; wide?: boolean }

type Curve = (t: number) => [number, number];
const arc = (r: (a: number) => number, from: number, to: number): Curve => (t) => { const a = from + (to - from) * t; return [-cos(a) * r(a), sin(a) * r(a)]; };

/** Pół obrotu krzywej (x, promień) wokół osi X; `out` obraca normalne na zewnątrz. */
function turned(curve: Curve, n: number, round: number, out: boolean, shape?: (p: Vec, a: number, t: number) => void): THREE.BufferGeometry {
  const pos: number[] = [], idx: number[] = [], p = V(0, 0, 0), row = round + 1;
  for (let i = 0; i <= n; i++) {
    const [x, r] = curve(i / n);
    for (let k = 0; k <= round; k++) { const a = (k / round) * PI; p.set(x, cos(a) * r, -sin(a) * r); shape?.(p, a, i / n); pos.push(p.x, p.y, p.z); }
  }
  for (let i = 0; i < n; i++) for (let k = 0; k < round; k++) { const a = i * row + k, b = a + 1, c = a + row, d = c + 1; if (out) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
/** Płaski pas przekroju między dwiema krzywymi, na górze i na dole; `gap` to przerwa na nerw. */
function strip(a: Curve, b: Curve, n: number, gap?: (x: number, y: number) => boolean): THREE.BufferGeometry {
  const pos: number[] = [], idx: number[] = [];
  for (const side of [1, -1]) {
    const o = pos.length / 3;
    for (let i = 0; i <= n; i++) for (const c of [a, b]) { const [x, r] = c(i / n); pos.push(x, r * side, 0); }
    for (let i = 0; i < n; i++) {
      const k = o + i * 2, x = (pos[k * 3] + pos[(k + 3) * 3]) / 2, y = (pos[k * 3 + 1] + pos[(k + 3) * 3 + 1]) / 2;
      if (gap?.(x, y)) continue;
      const t = [k, k + 1, k + 2, k + 1, k + 3, k + 2], q = (m: number) => [pos[m * 3], pos[m * 3 + 1]], [p0, p1, p2] = [q(t[0]), q(t[1]), q(t[2])];
      const up = (p1[0] - p0[0]) * (p2[1] - p0[1]) - (p1[1] - p0[1]) * (p2[0] - p0[0]) > 0;
      idx.push(...(up ? t : [t[0], t[2], t[1], t[3], t[5], t[4]]));
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 2 ? 1 : 0)), 3));
  g.setIndex(idx);
  return g;
}
const G = (v: Vec) => `vec3(${v.x.toFixed(5)}, ${v.y.toFixed(5)}, ${v.z.toFixed(5)})`;
const NEAR_NERVE = `float nerve(vec3 p) { vec3 d = ${G(DISC)}; return length(p - d * dot(p, d)); }`;

export function eyeball() {
  const group = new THREE.Group(), solid = new THREE.Group();
  group.add(solid);
  /** `closed`: jak bardzo oko jest całe, czyli z przednią połówką. */
  const pupil = { value: IRIS.rest }, bulge = { value: 1 }, time = { value: 0 }, closed = { value: 0 };
  const other = fading(new THREE.Group(), () => closed.value);
  other.scale.z = -1;
  group.add(other);
  const add = (g: THREE.BufferGeometry, m: THREE.Material) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; solid.add(o); return o; };
  /** Płaski przekrój: gdy oko jest całe, chowa się, bo przez szybkę widać byłoby jego brzeg. */
  const slice = (g: THREE.BufferGeometry, m: THREE.Material) => fading(add(g, m), () => 1 - closed.value);
  /** Część, którą ma też przednia połówka. `flip` odwraca tam głębię faktury, żeby wzór nie był lustrzanym odbiciem. */
  const both = (g: THREE.BufferGeometry, skin: (flip: string) => THREE.Material) => {
    const o = new THREE.Mesh(g, skin('-1.0'));
    o.castShadow = o.receiveShadow = true;
    other.add(o);
    return add(g, skin('1.0'));
  };
  const hole = (r: number) => (x: number, y: number) => x > 0 && abs(x * DISC.y - y * DISC.x) < r;
  const front = Math.asin(LIMBUS / SHELL.sclera), side = Math.asin(0.43 / SHELL.choroid), edge = 62 * deg;

  // --- ściana: twardówka, naczyniówka, siatkówka ---
  const S = (r: number, from: number): Curve => arc(() => r, from, PI), inner = arc((a) => SHELL.inner + pit(a), edge, PI);
  const open = 'float keep(vec3 p) { return p.x < 0.0 ? 1.0 : nerve(p) - HOLE; }';
  both(turned(S(SHELL.sclera, front), 120, 120, true), (flip) => matter({
    color: '#c9c1b8', roughness: 0.5, wet: 0.4, rim: '#5a4a48',
    tint: `vec3 tint(vec3 p, vec3 c, float px) {
      // Drobne naczynka na białku, gęstsze ku przodowi.
      p.z *= ${flip};
      float v = min(abs(noise3(p * 7.0 + 0.6 * noise3(p * 19.0))), abs(noise3(p * 11.0 + 9.0)));
      return mix(c * (1.0 + 0.05 * fbm(p * 14.0, 3, px * 14.0)), vec3(0.72, 0.16, 0.13), smoothstep(mix(0.035, 0.016, uClosed), mix(0.008, 0.0, uClosed), v) * mix(0.55, 0.3, uClosed));
    }`, uniforms: { uClosed: closed },
  }));
  const wall = (color: string, k: string) => matter({ color, roughness: 0.6, wet: 0.3, tint: `vec3 tint(vec3 p, vec3 c, float px) { return c * (1.0 + ${k} * fbm(vec3(p.x * 30.0, p.y * 30.0, length(p) * 160.0), 3, px * 160.0)); }` });
  slice(strip(S(SHELL.sclera, front), S(SHELL.choroid, front), 200, hole(0.082)), wall('#efe7da', '0.18'));
  slice(strip(S(SHELL.choroid, side), S(SHELL.retina, side), 200, hole(0.066)), wall('#5a1a18', '0.5'));
  slice(strip(S(SHELL.retina, edge), inner, 260, hole(0.06)), wall('#e9a27c', '0.2'));
  add(turned(S(SHELL.choroid, side), 40, 90, false).translate(0, 0, -0.0005), matter({ color: '#4a1614', roughness: 0.7, head: NEAR_NERVE, keep: open.replace('HOLE', '0.05') }));
  /** Jasność: plamki ciepłej, wiadomości w nerwie, plamki chłodnej. Plamka to miejsce i ostrość. */
  const glow = { value: V(0, 0, 0) }, spot = sqrt(SHELL.inner ** 2 - LAND ** 2), warm = { value: new THREE.Vector4(spot, -LAND, 0, 700) }, cold = { value: new THREE.Vector4(spot, LAND, 0, 700) };
  add(turned(inner, 160, 140, false), matter({
    color: '#d06a3c', roughness: 0.5, wet: 0.5, rim: '#5a1c0c', head: NEAR_NERVE, uniforms: { uGlow: glow, uWarm: warm, uCold: cold },
    tint: `vec3 tint(vec3 p, vec3 c, float px) {
      float d = nerve(p), y = length(p - vec3(${SHELL.inner.toFixed(2)}, 0.0, 0.0));
      c *= 1.0 + 0.2 * fbm(p * 26.0, 3, px * 26.0);
      c = mix(c, vec3(0.42, 0.12, 0.06), 0.55 * smoothstep(0.17, 0.02, y));
      return p.x > 0.0 ? mix(c, vec3(0.98, 0.78, 0.5), smoothstep(0.075, 0.055, d)) : mix(c * 0.55, c, smoothstep(-0.32, -0.2, p.x));
    }`,
    shine: `vec3 shine(vec3 p, vec3 c) {
      // Plamki światła tam, gdzie zbiegają się promienie: z góry trafiają na dół i odwrotnie.
      vec3 a = p - uWarm.xyz, b = p - uCold.xyz;
      return (uGlow.x * vec3(1.0, 0.72, 0.25) * exp(-dot(a, a) * uWarm.w) + uGlow.z * vec3(0.35, 0.75, 1.0) * exp(-dot(b, b) * uCold.w)) * 1.4;
    }`,
  }));

  // --- naczynia na dnie oka: wychodzą z tarczy nerwu i omijają miejsce najostrzejszego widzenia ---
  const r = rng(11), red: THREE.BufferGeometry[] = [], blue: THREE.BufferGeometry[] = [];
  const on = (a: number, b: number) => { // a: w górę i w dół, b: w głąb, w radianach od osi
    const d = V(cos(a) * cos(b), sin(a) * cos(b), -sin(b)); return d.multiplyScalar(SHELL.inner - 0.004);
  };
  const branch = (from: [number, number], heading: number, length: number, size: number, list: THREE.BufferGeometry[], depth: number, curl: number) => {
    let [a, b] = from, h = heading;
    const pts = [on(a, max(0.01, b))], steps = 14;
    for (let i = 0; i < steps; i++) {
      h += curl / steps + (r() - 0.5) * 0.3;
      a += sin(h) * (length / steps); b += (cos(h) * (length / steps)) / max(0.3, cos(b));
      if (b < 0.012 || a * a + (b / 1.0) ** 2 < 0.02 || abs(a) > 1.35 || b > 1.5) break;
      pts.push(on(a, b));
      if (depth > 0 && i > 1 && i % (depth > 1 ? 3 : 4) === 0) branch([a, b], h + (r() < 0.5 ? -1 : 1) * (0.5 + r() * 0.4), length * (0.42 + r() * 0.2), size * 0.6, list, depth - 1, (r() - 0.5) * 0.8);
    }
    if (pts.length > 2) list.push(pipe(pts, size, pts.length * 4, 6));
  };
  for (const [heading, length, curl] of [[1.25, 1.25, -0.2], [0.75, 1.5, 0.5], [-0.9, 1.1, 0.3], [-0.35, 1.3, -0.1], [0.2, 1.2, 0.35]] as const) {
    branch([NERVE, 0.02], heading, length, 0.0072, red, 2, curl);
    branch([NERVE - 0.01, 0.03], heading - 0.16, length * 0.95, 0.0088, blue, 2, curl);
  }
  add(weld(red), matter({ color: '#c02a20', roughness: 0.35, wet: 0.6 }));
  add(weld(blue), matter({ color: '#6e1a26', roughness: 0.35, wet: 0.6 }));

  // --- nerw wzrokowy: pęczek włókien w osłonce ---
  const away = V(0.93, -0.37, 0).normalize(), root = DISC.clone().multiplyScalar(SHELL.inner + 0.01);
  const frame = new THREE.Matrix4().makeBasis(away, V(-away.y, away.x, 0), V(0, 0, 1)).setPosition(root);
  const tube = (ra: number): Curve => (t) => [0.02 + t * 0.62, ra + 0.012 * sin(t * 5) - 0.02 * max(0, 0.12 - t) * 8];
  const nerve = (g: THREE.BufferGeometry) => g.applyMatrix4(frame);
  both(nerve(turned((t) => { const [x, y] = tube(0.118)(t); return [x + 0.06, y]; }, 30, 40, true)), () => matter({ color: '#e6dccb', roughness: 0.5, wet: 0.4, relief: 'float relief(vec3 p, float px) { return 0.006 * fbm(p * 16.0, 3, px * 16.0); }' }));
  add(nerve(strip((t) => { const [x, y] = tube(0.118)(t); return [x + 0.06, y]; }, (t) => { const [x, y] = tube(0.09)(t); return [x + 0.06, y]; }, 30)), wall('#e8d8c0', '0.2'));
  add(nerve(new THREE.PlaneGeometry(0.7, 0.176, 40, 12).translate(0.35, 0, 0.0002)), matter({
    color: '#f2c98a', roughness: 0.55, wet: 0.3, uniforms: { uTime: time, uGlow: glow }, head: `float across(vec3 p) { return dot(p - ${G(root)}, ${G(V(-away.y, away.x, 0))}); } float way(vec3 p) { return dot(p - ${G(root)}, ${G(away)}); }`,
    tint: 'vec3 tint(vec3 p, vec3 c, float px) { return c * (0.86 + 0.34 * noise3(vec3(across(p) * 170.0, way(p) * 5.0, 0.0)) * (1.0 - smoothstep(0.3, 1.0, px * 170.0))); }',
    // Wiadomości biegną włóknami w stronę mózgu.
    shine: 'vec3 shine(vec3 p, vec3 c) { float row = floor(across(p) * 90.0), s = fract(way(p) * 2.6 - uTime * 0.7 + hash3(vec3(row, 3.0, 7.0)) * 5.0); return vec3(1.0, 0.8, 0.35) * uGlow.y * smoothstep(0.75, 0.95, s) * smoothstep(1.0, 0.97, s) * 0.8; }',
  }));

  // --- rogówka, ciecz i ciało rzęskowe ---
  const dome = (r: number): Curve => { const top = Math.asin(LIMBUS / CORNEA.r); return (t) => [CORNEA.x - cos(t * top) * r, sin(t * top) * r]; };
  const glass = (color: string, base: string) => `
    varying vec3 vAt, vN, vV;
    uniform float uFade, uClosed;
    void main() {
      vec3 n = normalize(vN), v = normalize(vV);
      float e = max(0.0, 1.0 - abs(dot(n, v))), g = pow(e, 2.2);
      vec3 h = normalize(vec3(-0.45, 0.75, 0.65) + v);
      float s = pow(max(0.0, abs(dot(n, h))), 90.0);
      gl_FragColor = vec4(${color} * (0.75 + 0.5 * g) + vec3(1.0) * s * 1.3, min(1.0, ${base} + g * 0.55 + s) * uFade);
    }`;
  const window = turned(dome(CORNEA.r), 40, 80, true);
  for (const g of [group, other]) {
    const cornea = veil(window, { fragment: glass('vec3(0.66, 0.84, 0.95)', '0.05 * (1.0 - uClosed)'), uniforms: { uClosed: closed }, side: THREE.DoubleSide });
    cornea.renderOrder = 6;
    g.add(cornea);
  }
  slice(strip(dome(CORNEA.r), dome(CORNEA.r - 0.036), 60), matter({ color: '#a9cbdc', roughness: 0.25, wet: 0.8, tint: 'vec3 tint(vec3 p, vec3 c, float px) { return c * (1.0 + 0.1 * noise3(vec3(p.xy * 50.0, 0.0))); }' }));
  const bodyCurve: [number, number][] = [[-0.655, 0.405], [-0.6, 0.4], [-0.555, 0.372], [-0.5, 0.378], [-0.44, 0.43], [-0.36, 0.52], [-0.24, 0.62], [-0.18, 0.705]];
  const line: Curve = (t) => { const f = t * (bodyCurve.length - 1), i = min(bodyCurve.length - 2, Math.floor(f)), k = f - i; return [bodyCurve[i][0] + (bodyCurve[i + 1][0] - bodyCurve[i][0]) * k, bodyCurve[i][1] + (bodyCurve[i + 1][1] - bodyCurve[i][1]) * k]; };
  const wallAt: Curve = (t) => { const [x] = line(t); return [x, sqrt(max(0, SHELL.choroid ** 2 - x * x))]; };
  const folds = matter({ color: '#6e2f2a', roughness: 0.6, wet: 0.4, rim: '#2a0c0a', relief: 'float relief(vec3 p, float px) { return 0.004 * fbm(p * 40.0, 3, px * 40.0); }' });
  add(turned(line, 50, 320, false, (p, a, t) => { const w = Math.exp(-(((t - 0.36) / 0.16) ** 2)) * 0.032 * (0.5 + 0.5 * cos(a * 72)), l = Math.hypot(p.y, p.z); p.y -= (p.y / l) * w; p.z -= (p.z / l) * w; }), folds);
  slice(strip(wallAt, line, 50).translate(0, 0, 0.0015), wall('#b0574a', '0.45'));

  // --- tęczówka: zasłonka, która zmienia średnicę dziury ---
  const half = IRIS.thick / 2, irisCurve: Curve = (t) => {
    const path: [number, number][] = [[-half, IRIS.r], [-half * 1.5, 0.3], [-half * 1.25, IRIS.rest + 0.02], [-half * 0.5, IRIS.rest], [half * 0.5, IRIS.rest], [half, IRIS.rest + 0.02], [half, IRIS.r]];
    const f = t * (path.length - 1), i = min(path.length - 2, Math.floor(f)), k = f - i;
    return [IRIS.x + path[i][0] + (path[i + 1][0] - path[i][0]) * k, path[i][1] + (path[i + 1][1] - path[i][1]) * k];
  };
  const squeeze = { uniforms: { uPupil: pupil }, moveStep: 0.004, move: `vec3 move(vec3 p) { float q = max(1e-4, length(p.yz)), k = uPupil + (q - ${IRIS.rest}) * (${IRIS.r} - uPupil) / ${(IRIS.r - IRIS.rest).toFixed(4)}; return vec3(0.0, p.yz * (k / q - 1.0)); }` };
  both(turned(irisCurve, 96, 220, true), (flip) => matter({
    ...squeeze, color: '#4d8aa0', roughness: 0.55, wet: 0.35, side: THREE.DoubleSide,
    head: `float ringAt(vec3 p) { return clamp((length(p.yz) - ${IRIS.rest}) / ${(IRIS.r - IRIS.rest).toFixed(4)}, 0.0, 1.0); }
      float fibre(vec3 p, float px) { float a = atan(p.y, -p.z * ${flip}), q = ringAt(p); return fbm(vec3(cos(a) * 21.0, sin(a) * 21.0, q * 2.2), 4, px * 90.0) + 0.5 * noise3(vec3(cos(a) * 7.0, sin(a) * 7.0, q * 5.0)); }`,
    tint: `vec3 tint(vec3 p, vec3 c, float px) {
      if (p.x > ${IRIS.x.toFixed(3)}) return vec3(0.07, 0.035, 0.03);
      float q = ringAt(p), f = fibre(p, px);
      c = mix(vec3(0.7, 0.42, 0.14), c, smoothstep(0.08, 0.42, q + 0.14 * f));
      c = mix(c, vec3(0.05, 0.09, 0.12), smoothstep(0.84, 1.0, q) * 0.8 + smoothstep(0.05, 0.0, q));
      return c * (0.85 + 0.85 * f);
    }`,
    relief: 'float relief(vec3 p, float px) { return 0.007 * fibre(p, px); }',
  }));
  const irisCut = new THREE.Shape();
  irisCut.moveTo(-half, IRIS.r); irisCut.lineTo(-half * 1.5, 0.3); irisCut.lineTo(-half * 1.25, IRIS.rest + 0.02); irisCut.quadraticCurveTo(0, IRIS.rest - 0.012, half, IRIS.rest + 0.02); irisCut.lineTo(half, IRIS.r);
  const flat = new THREE.ShapeGeometry(irisCut, 8).translate(IRIS.x, 0, 0.0004), low = flat.clone().scale(1, -1, 1);
  const li = low.index!; for (let i = 0; i < li.count; i += 3) { const a = li.getX(i); li.setX(i, li.getX(i + 1)); li.setX(i + 1, a); }
  const ln = low.attributes.normal; for (let i = 0; i < ln.count; i++) ln.setXYZ(i, 0, 0, 1);
  slice(weld([flat, low]), matter({ ...squeeze, color: '#8a5a3a', roughness: 0.6 }));

  // W całym oku przez dziurę nic nie widać: w środku jest ciemno.
  other.add(new THREE.Mesh(new THREE.CircleGeometry(0.3, 48).rotateY(-PI / 2).translate(IRIS.x + 0.02, 0, 0), matter({ color: '#020203', roughness: 0.9, env: 0, side: THREE.DoubleSide })));

  // --- soczewka: przezroczysta, a gdy patrzymy z bliska, grubsza ---
  const lensCurve: Curve = (t) => { const a = t * PI, u = sin(a), c = cos(a); return [(c > 0 ? -LENS.front : LENS.back) * Math.abs(c) ** 1.25, LENS.r * u ** 0.92]; };
  const swell = /* glsl */ `
    uniform float uBulge;
    varying vec3 vAt, vN, vV;
    void main() {
      vec3 p = position, n = normal;
      float k = p.x < 0.0 ? uBulge : 1.0 + 0.35 * (uBulge - 1.0);
      p.x *= k; n.x /= k;
      vAt = position;
      vec4 mv = modelViewMatrix * vec4(p, 1.0);
      vN = normalMatrix * n; vV = -mv.xyz;
      gl_Position = projectionMatrix * mv;
    }`;
  const lens = new THREE.Group();
  lens.position.x = LENS.x;
  const skin = veil(turned(lensCurve, 60, 90, true), { vertex: swell, fragment: glass('vec3(0.8, 0.9, 1.0)', '0.08'), uniforms: { uBulge: bulge, uClosed: closed }, side: THREE.DoubleSide });
  const cutLens = veil(strip(lensCurve, (t) => [lensCurve(t)[0], 0], 60).translate(0, 0, 0.0008), {
    vertex: swell, uniforms: { uBulge: bulge }, fragment: `
      varying vec3 vAt, vN, vV;
      uniform float uFade;
      void main() {
        // Soczewka narasta warstwami jak cebula.
        float d = length(vec2(vAt.x / (vAt.x < 0.0 ? ${LENS.front} : ${LENS.back}), vAt.y / ${LENS.r})), w = 0.5 + 0.5 * sin(d * 46.0);
        gl_FragColor = vec4(mix(vec3(0.62, 0.82, 0.96), vec3(0.98, 0.95, 0.82), smoothstep(0.7, 0.0, d)) * 0.8, (0.2 + 0.05 * w + 0.6 * smoothstep(0.93, 1.0, d)) * uFade);
      }`,
  });
  skin.renderOrder = 4; cutLens.renderOrder = 5;
  lens.add(skin, cutLens);
  group.add(lens);
  // Nitki, na których wisi.
  const threads: Copy[] = [], up = V(0, 1, 0);
  for (let i = 0; i <= 64; i++) for (const dx of [-0.035, 0.03]) {
    const a = (i / 64) * PI, d = V(0, cos(a), -sin(a)), p = d.clone().multiplyScalar(LENS.r - 0.008).setX(LENS.x + dx * 0.8), q = d.clone().multiplyScalar(0.385).setX(-0.52 + dx * 1.5), v = q.clone().sub(p);
    threads.push({ at: p.clone().addScaledVector(v, 0.5), turn: new THREE.Quaternion().setFromUnitVectors(up, v.clone().normalize()), size: V(1, v.length(), 1) });
  }
  const strings = copies(new THREE.CylinderGeometry(0.0016, 0.0016, 1, 5, 1, true), matter({ color: '#aebcc8', roughness: 0.4, wet: 0.3 }), threads);
  solid.add(strings);

  // --- mięśnie, które obracają oko ---
  const muscle: THREE.BufferGeometry[] = [];
  for (const s of [1, -1]) {
    const path = new THREE.CatmullRomCurve3([V(-0.3, 0.765, 0), V(0.02, 0.85, 0), V(0.4, 0.81, 0), V(0.8, 0.62, 0), V(1.08, 0.46, 0)]), g = new THREE.BoxGeometry(1, 1, 1, 60, 6, 16), a = g.attributes.position as THREE.BufferAttribute, o = V(0, 0, 0), t = V(0, 0, 0);
    for (let i = 0; i < a.count; i++) {
      const u = min(1, max(0, a.getX(i) + 0.5)), y = a.getY(i), z = a.getZ(i) - 0.5, fat = 0.022 + 0.085 * sin(min(1, u * 1.15) * PI * 0.62) ** 1.4;
      path.getPointAt(u, o); path.getTangentAt(u, t);
      const round = sqrt(max(0.05, 1 - (z * 1.0) ** 2 * 0.9));
      a.setXYZ(i, o.x - t.y * y * fat * round, (o.y + t.x * y * fat * round) * s, z * (0.24 - 0.05 * u));
    }
    if (s < 0) { const x = g.index!; for (let i = 0; i < x.count; i += 3) { const k = x.getX(i); x.setX(i, x.getX(i + 1)); x.setX(i + 1, k); } }
    g.deleteAttribute('normal');
    g.computeVertexNormals();
    muscle.push(g);
  }
  // Mięśnie też się chowają: całe oko ma być samą kulką, taką jak w lustrze.
  slice(weld(muscle), matter({
    color: '#a8382e', roughness: 0.5, wet: 0.4, rim: '#3c0d0c',
    tint: 'vec3 tint(vec3 p, vec3 c, float px) { c = mix(vec3(0.9, 0.82, 0.74), c, smoothstep(-0.26, 0.02, p.x)); return c * (1.0 + 0.4 * fbm(vec3(p.x * 6.0, p.y * 90.0, p.z * 70.0), 3, px * 90.0)); }',
  }));

  // --- promienie światła ---
  const RAYS = 5, MANY = 9, PARTS = 4, FAR = -1.75, high = beam('vec3(1.0, 0.7, 0.22)'), down = beam('vec3(0.3, 0.72, 1.0)');
  function beam(color: string) {
    const m = veil(new THREE.CylinderGeometry(1, 1, 1, 8, 1, true), { add: true, side: THREE.DoubleSide, uniforms: { uLight: { value: 1 }, uFrom: { value: FAR } }, fragment: `
      varying vec3 vAt, vN, vV;
      uniform float uFade, uTime, uLight, uFrom;
      void main() {
        float s = fract(vAt.x * 2.2 - uTime * 0.55), w = smoothstep(0.0, 0.5, s) * smoothstep(1.0, 0.86, s);
        gl_FragColor = vec4(${color} * (0.26 + 0.6 * w) * uLight, uFade * (0.45 + 0.5 * w) * smoothstep(uFrom, uFrom + 0.55, vAt.x));
      }` });
    const o = new THREE.InstancedMesh(m.geometry, m.material, MANY * PARTS);
    o.count = RAYS * PARTS;
    o.frustumCulled = false; o.userData.untouchable = true; o.renderOrder = 8;
    group.add(o);
    return o;
  }
  const m4 = new THREE.Matrix4(), turn = new THREE.Quaternion(), size = V(1, 1, 1), dir = V(0, 0, 0), mid = V(0, 0, 0), pts = Array.from({ length: PARTS + 1 }, () => V(0, 0, 0));
  /** Kładzie `i`-ty promień wzdłuż `pts`. */
  const lay = (mesh: THREE.InstancedMesh, i: number, thick: number) => {
    for (let k = 0; k < PARTS; k++) {
      dir.subVectors(pts[k + 1], pts[k]);
      const l = max(1e-6, dir.length());
      mesh.setMatrixAt(i * PARTS + k, m4.compose(mid.addVectors(pts[k], pts[k + 1]).multiplyScalar(0.5), turn.setFromUnitVectors(up, dir.divideScalar(l)), size.set(thick, l, thick)));
    }
    mesh.instanceMatrix.needsUpdate = true;
  };
  /** Miejsca, w których promień na wysokości `h` wchodzi do soczewki i z niej wychodzi. */
  const lensIn = (h: number) => LENS.x - LENS.front * bulge.value * (1 - (h / LENS.r) ** 2), lensOut = (h: number) => LENS.x + LENS.back * (1 + 0.35 * (bulge.value - 1)) * (1 - (h / LENS.r) ** 2);
  /** Zwykłe światło: z daleka, z góry i z dołu. */
  const shine = () => {
    for (const [mesh, s] of [[high, 1], [down, -1]] as const) for (let i = 0; i < RAYS; i++) {
      const u = (i / (RAYS - 1)) * 2 - 1, hl = u * pupil.value * 0.82, hc = hl * 1.22 + 0.038 * s;
      const xc = CORNEA.x - sqrt(CORNEA.r ** 2 - hc * hc), slope = -0.14 * s;
      pts[0].set(FAR, hc + slope * (FAR - xc), 0.004);
      pts[1].set(xc, hc, 0.004);
      pts[2].set(lensIn(hl), hl + 0.008 * s, 0.004);
      pts[3].set(LENS.x + LENS.back * (1 - (hl / LENS.r) ** 2), hl * 0.86 - 0.006 * s, 0.004);
      pts[4].set(spot, -LAND * s, 0.002);
      lay(mesh, i, 0.0042);
    }
  };
  const way = V(0, 0, 0), focus = V(0, 0, 0), WALL = SHELL.inner - 0.004;
  /** Jak daleko z `p` w kierunku `d` jest dno oka. */
  const reach = (p: Vec, d: Vec) => { const k = p.dot(d); return -k + sqrt(max(0, k * k - p.lengthSq() + WALL * WALL)); };
  /** Punkt na wysokości `h` obok promienia, który biegnie przez środek prosto. */
  const beside = (p: Vec, x: number, h: number) => { p.copy(CROSS).addScaledVector(way, (x - CROSS.x) / way.x); p.y += h; };
  /** Światło z jednego miejsca: rozchodzi się, a szybka i soczewka zbierają je w `focus`. */
  const gather = ({ from, blur, wide }: Fan) => {
    way.subVectors(CROSS, from).normalize();
    const sharp = reach(CROSS, way), n = wide ? MANY : RAYS;
    focus.copy(CROSS).addScaledVector(way, sharp * (1 + (blur > 0 ? 0.8 : 0.45) * blur));
    for (let i = 0; i < n; i++) {
      const h = ((i / (n - 1)) * 2 - 1) * (wide ? 0.35 : pupil.value);
      if (wide) beside(pts[0], FAR, h * 1.12); else pts[0].copy(from);
      beside(pts[1], -0.8, h * 1.12);
      pts[1].x = CORNEA.x - sqrt(max(0, CORNEA.r ** 2 - pts[1].y ** 2 - pts[1].z ** 2));
      beside(pts[2], lensIn(h), h * 0.95);
      beside(pts[3], lensOut(h), h * 0.84);
      dir.subVectors(focus, pts[3]).normalize();
      pts[4].copy(pts[3]).addScaledVector(dir, reach(pts[3], dir));
      // Co nie trafia w dziurę, kończy się na zasłonce.
      if (abs(h) > pupil.value + 1e-6) for (let k = 2; k <= PARTS; k++) beside(pts[k], IRIS.x - half * 1.3, h);
      lay(high, i, 0.0062);
    }
    const p = warm.value, spread = 1 + 9 * abs(blur) * (pupil.value / IRIS.rest);
    way.multiplyScalar(sharp).add(CROSS);
    p.set(way.x, way.y, way.z, 900 / (spread * spread));
  };
  const at = (x: number, y: number, z = 0.01) => mark(group, V(x, y, z));
  const irisMark = at(IRIS.x - 0.02, 0.29), hollow = at(IRIS.x, 0);
  return {
    group,
    /** Obrys przedniej szybki oka: tabliczki o przodzie oka mają go nie zasłaniać. */
    front: [-0.74, -0.4, 0, 0.4, 0.74].map((a) => at(CORNEA.x - Math.cos(a) * CORNEA.r, Math.sin(a) * CORNEA.r)),
    marks: {
      cornea: at(CORNEA.x - 0.505, -0.12), pupil: hollow, iris: irisMark, lens: at(LENS.x + 0.06, -0.17), nerve: at(root.x + away.x * 0.4, root.y + away.y * 0.4), muscle: at(0.4, 0.85), white: at(-0.05, -0.79), image: at(spot, 0.0),
    },
    tick(t: number, state: BallState) {
      const { fan } = state, light = fan?.on ?? state.light;
      time.value = t;
      closed.value = state.whole;
      pupil.value = state.pupil;
      bulge.value = 1 + 0.85 * state.near;
      for (const m of [high, down]) {
        const u = m.material.uniforms;
        u.uTime.value = t;
        u.uLight.value = fan && m === down ? 0 : light;
        u.uFrom.value = fan && !fan.wide ? -9 : FAR;
        m.count = (fan?.wide ? MANY : RAYS) * PARTS;
      }
      // Rozmazana plamka jest duża i słaba.
      glow.value.set(light / (fan ? 1 + 2.2 * abs(fan.blur) : 1), state.signal, fan ? 0 : light);
      if (fan) gather(fan);
      else { warm.value.set(spot, -LAND, 0, 700); shine(); }
    },
  };
}
