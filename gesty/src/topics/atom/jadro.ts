import * as THREE from 'three';
import { between, fading, mark, rng, V } from '../../playground/objects/shapes';
import { veil } from '../matter';
import { arrow, FORCE, sign } from '../znaki';
import { facing, FRONT, LOOP, type Film, RIGHT, UP } from './pokaz';

/**
 * Jądro węgla-12 w femtometrach: 6 protonów i 6 neutronów, które cały czas się poruszają. Nie mają stałych miejsc, więc w pokazie
 * ustawiają się tak, żeby było widać to, o czym mowa.
 */
export const NUCLEON = 0.84;
/** Promień kuli, w której rysujemy jądro; w pokazie większy, gdy coś do niego przylatuje. */
const REACH = 4.6;
/** Które kulki są protonami; cztery ostatnie to garstka, która zmienia węgiel w tlen. Najbliżej widza leży proton: w niego wejdziemy. */
export const PLUS = [1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 1, 1, 0, 0];
/** Kolejność liczenia protonów: od góry, zgodnie z ruchem wskazówek zegara. */
const ORDER = [0, 6, 5, 10, 2, 8, 12, 13];
/** Zwarte jądro do liczenia: protony z przodu, neutrony wyglądają zza nich. */
const CLOSE = [
  facing(0.1, 1.14, 1.42), facing(-0.16, 1.84, -0.4), facing(-0.94, -0.62, 1.5), facing(-1.6, -0.88, -0.3), facing(1.62, -0.8, -0.36), facing(0.98, -0.5, 1.46),
  facing(1.6, 0.94, 0.3), facing(0.9, 0.6, -1.46), facing(-1.5, 0.9, 0.36), facing(-1, 0.52, -1.42), facing(0.06, -1.84, 0.4), facing(-0.06, -1.08, -1.5),
];
/** Bez kleju: protony rozlatują się na boki, a neutrony zostają. */
const APART = [
  facing(0.1, 2.5, 0.3), facing(-1.3, 0.1, 0.5), facing(-3.3, -1.4, 0.3), facing(-1.2, -0.1, -1.1), facing(1.25, -0.06, 0.45), facing(3.25, -1.45, 0.3),
  facing(3.35, 1.35, 0.2), facing(0, 0.12, 0.95), facing(-3.3, 1.45, 0.2), facing(0.05, -0.12, -0.75), facing(-0.05, -2.5, 0.3), facing(1.3, 0, -1.1),
];
const GUEST = [facing(2.3, 0.86, 0.8), facing(2.34, -0.86, 0.86), facing(1.75, 0.02, -0.7), facing(3.1, 0, -0.3)];
const TAU = Math.PI * 2, smooth = THREE.MathUtils.smoothstep;

/**
 * Nukleony jako jedna, płynnie zlewająca się powierzchnia, liczona promieniami.
 * `w` nukleonu: 0 neutron, 1 proton, więcej: proton podświetlony.
 */
function skinOf(centers: THREE.Vector4[]) {
  return veil(new THREE.SphereGeometry(1, 32, 20), {
    side: THREE.BackSide, uniforms: { uEye: { value: new THREE.Vector3() }, uN: { value: centers }, uCount: { value: 12 }, uReach: { value: REACH }, uGlue: { value: 0 }, uLight: { value: new THREE.Vector3(0, 1, 0) } },
    // Promień patrzenia w układzie obiektu, liczony w procesorze: w shaderze zabrakłoby dokładności przy tak małej skali.
    vertex: 'varying vec3 vAt; uniform float uReach; void main() { vAt = position * uReach; gl_Position = projectionMatrix * modelViewMatrix * vec4(vAt, 1.0); }',
    fragment: /* glsl */ `
      varying vec3 vAt;
      uniform vec3 uEye, uLight;
      uniform vec4 uN[16];
      uniform int uCount;
      uniform float uFade, uTime, uReach, uGlue;
      vec2 field(vec3 p) {
        // x: odległość do powierzchni, y: udział protonów.
        float sum = 0.0, plus = 0.0;
        for (int i = 0; i < uCount; i++) {
          vec3 q = p - uN[i].xyz;
          float e = exp(-4.2 * (length(q) - ${NUCLEON}));
          sum += e; plus += e * uN[i].w;
        }
        return vec2(-log(max(sum, 1e-30)) / 4.2, plus / max(sum, 1e-30));
      }
      void main() {
        vec3 d = normalize(vAt - uEye);
        float b = dot(uEye, d), c = dot(uEye, uEye) - uReach * uReach, q = b * b - c;
        if (q <= 0.0) discard;
        float t = max(0.0, -b - sqrt(q)), end = -b + sqrt(q);
        vec2 f = vec2(1.0, 0.0);
        bool hit = false;
        float close = 1e3, best = 0.0;
        for (int i = 0; i < 60; i++) {
          f = field(uEye + d * t);
          if (f.x < 0.004) { hit = true; break; }
          if (f.x / max(t, 1e-3) < close) { close = f.x / max(t, 1e-3); best = t; }
          t += max(0.012, f.x);
          if (t > end) break;
        }
        // Promień, który minął powierzchnię o mniej niż piksel, daje wygładzony brzeg.
        float cover = hit ? 1.0 : clamp(1.0 - close / 0.0011, 0.0, 1.0);
        if (cover <= 0.0) discard;
        if (!hit) f = field(uEye + d * best);
        vec3 p = uEye + d * (hit ? t : best);
        const vec2 e = vec2(0.012, 0.0);
        vec3 n = normalize(vec3(field(p + e.xyy).x, field(p + e.yxy).x, field(p + e.yyx).x) - f.x);
        // Wzór płynie razem ze swoim nukleonem: to pole, a nie twarda skórka.
        float w = noise3(p * 2.6 + vec3(0.0, uTime * 0.5, 0.0)), v = noise3(p * 6.5 + w * 1.4 - vec3(uTime * 0.7, 0.0, 0.0));
        n = normalize(n + 0.16 * vec3(v, w, -v));
        float kind = smoothstep(0.35, 0.65, f.y);
        vec3 base = mix(vec3(0.2, 0.32, 0.5), vec3(0.95, 0.22, 0.08), kind);
        vec3 deep = mix(vec3(0.1, 0.5, 1.0), vec3(1.0, 0.62, 0.12), kind);
        float light = max(0.0, dot(n, uLight)), back = max(0.0, dot(n, -uLight)), face = max(0.0, dot(n, -d));
        float inner = smoothstep(-0.2, 0.9, w * 0.6 + v * 0.55);
        vec3 col = base * (0.16 + 1.15 * light + 0.12 * back) + deep * (0.1 + 0.75 * inner) * pow(face, 1.5) * 0.7 + deep * pow(max(0.0, 1.0 - face), 3.0) * 0.6;
        col += vec3(1.0) * pow(max(0.0, dot(reflect(d, n), uLight)), 36.0) * 0.4;
        // Styki nukleonów są ciemniejsze.
        float near = 1.0;
        for (int i = 1; i <= 3; i++) near = min(near, 0.35 + field(p + n * 0.13 * float(i)).x / (0.13 * float(i)) * 0.75);
        col = col * clamp(near, 0.2, 1.0) + base * 0.35 * clamp(f.y - 1.0, 0.0, 1.0);
        if (uGlue > 0.0) {
          // Klej świeci na stykach, czyli tam, gdzie do dwóch nukleonów jest prawie tak samo blisko.
          float one = 9.0, two = 9.0;
          for (int i = 0; i < uCount; i++) { float l = length(p - uN[i].xyz); if (l < one) { two = one; one = l; } else two = min(two, l); }
          col = mix(col, vec3(2.0, 1.55, 0.85), smoothstep(0.3, 0.0, two - one) * (0.86 + 0.14 * v) * uGlue);
        }
        gl_FragColor = vec4(col, uFade * cover);
      }`,
  });
}

export function core(film: Film) {
  const group = new THREE.Group(), seen = between(0.4, 2.35), r = rng(12), icosa: THREE.Vector3[] = [], g = (1 + Math.sqrt(5)) / 2;
  for (const a of [-1, 1]) for (const b of [-g, g]) icosa.push(V(0, a, b), V(a, b, 0), V(b, 0, a));
  // Promień rozkładu nukleonów w węglu-12 to ok. 2,3 fm; trochę nieregularnie, jak w kropli.
  const homes = icosa.map((p) => p.normalize().multiplyScalar(1.62 + r() * 0.42));
  homes.sort((a, b) => b.z - a.z);
  const wander = PLUS.map(() => ({ a: r() * TAU, b: r() * TAU, c: r() * TAU, s: 1.3 + r() * 1.1 }));
  // Garstka, która zmienia węgiel w tlen, poza pokazem czeka daleko z boku.
  const away = GUEST.map((p) => p.clone().add(facing(9, 0.6)));
  const spots = [...homes, ...away].map((p) => p.clone()), centers = spots.map((p, i) => new THREE.Vector4(p.x, p.y, p.z, PLUS[i])), balls = spots.map(() => mark(group, V(0, 0, 0)));
  const skin = fading(skinOf(centers), seen), u = skin.material.uniforms;

  const lit = PLUS.map(() => 0), signs = fading(new THREE.Group(), seen);
  const digits = ORDER.map((ball, k) => fading(sign(String(k + 1), 0.9, { color: '#2a0d02' }), () => film.on.count * lit[ball]));
  const pushes = ORDER.slice(0, 6).map((ball) => ({ ball, ...arrow(FORCE, 0.05) }));
  for (const x of pushes) x.set(FRONT, UP, 0);
  signs.add(...digits, ...pushes.map((x) => x.group));
  group.add(skin, signs);
  // Dopiski wskazują brzeg kulki, bo na środku jest cyfra, a klej na styku dwóch kulek z przodu.
  const [second, sixth, seam] = [0, 1, 2].map(() => mark(group, V(0, 0, 0))), side = [facing(0.68, 0.2), facing(-0.68, 0.2)];

  /** Dokąd zmierza kulka w tym kroku; bez pokazu na swoje zwykłe miejsce. */
  const goal = (i: number, out: THREE.Vector3) => {
    const { act, sec } = film, c = sec % LOOP;
    if (!act) return out.copy(i < 12 ? homes[i] : away[i - 12]);
    // Garstka przylatuje, przykleja się i odpada, więc widać, że razem z nią zmienia się cały okruszek.
    const join = act === 'tlen' ? smooth(c, 0.6, 2.2) * (1 - smooth(c, 8.6, 9.9)) : 0;
    if (i >= 12) return out.copy(away[i - 12]).lerp(GUEST[i - 12], join);
    const free = act === 'odpychanie' ? smooth(c, 0.8, 3) * (1 - smooth(c, 8.4, 9.8)) : act === 'klej' ? 1 - smooth(sec, 0, 1.2) + 0.03 * Math.max(0, Math.sin(sec * 2.4)) : 0;
    return out.copy(CLOSE[i]).lerp(APART[i], free).addScaledVector(RIGHT, -0.85 * join);
  };
  /** Siła, z jaką odpychają proton wszystkie pozostałe. */
  const force = (i: number, out: THREE.Vector3) => {
    out.set(0, 0, 0);
    for (let j = 0; j < 12; j++) if (j !== i && PLUS[j]) { const k = Math.max(0.5, spots[i].distanceTo(spots[j])) ** -3; out.addScaledVector(spots[i], k).addScaledVector(spots[j], -k); }
    return out;
  };
  const p = V(0, 0, 0), way = V(0, 0, 0);
  let sway = 0.3, stuck = 0;
  return {
    group, skin, balls, second, sixth, seam, push: pushes[1].tip,
    neutron: balls[homes.findIndex((h, i) => !PLUS[i] && h.x > 0.3)],
    tick(t: number, level: number) {
      const { act, sec, dt, on } = film, c = sec % LOOP;
      // Im bliżej jednego protonu, tym spokojniej: ten na środku kadru nie może uciekać.
      const still = Math.max(0, Math.min(1, level - 2));
      sway += ((act ? 0.09 : 0.3) - sway) * (1 - Math.exp(-dt * 4));
      for (let i = 0; i < 16; i++) {
        const s = spots[i], w = wander[i], k = i ? sway : sway * (1 - still);
        // W głębi kulki się nie przestawiają: oglądamy tam wnętrze jednej z nich.
        if (level < 2.6) { goal(i, p); s.lerp(p, s.distanceTo(p) < 1e-3 ? 1 : 1 - Math.exp(-dt * 9)); }
        centers[i].set(s.x + k * Math.sin(t * w.s + w.a), s.y + k * Math.sin(t * w.s * 1.13 + w.b), s.z + k * Math.sin(t * w.s * 0.91 + w.c), PLUS[i] + lit[i] * on.count);
        balls[i].position.set(centers[i].x, centers[i].y, centers[i].z);
      }
      for (let k = 0; k < 8; k++) {
        if (act === 'licz') lit[ORDER[k]] = smooth(sec, 0.5 + k * 0.6, 0.8 + k * 0.6) * (k < 6 ? 1 : 0);
        if (act === 'tlen') lit[ORDER[k]] = k < 6 ? 1 : smooth(c, k * 0.6 - 1, k * 0.6 - 0.7) * (1 - smooth(c, 8.3, 8.7));
        digits[k].position.copy(balls[ORDER[k]].position);
      }
      if (act === 'klej') stuck = smooth(sec, 1, 1.5);
      const more = spots[12].distanceTo(away[0]) > 0.5;
      u.uCount.value = more ? 16 : 12;
      u.uReach.value = more ? 13 : REACH;
      u.uGlue.value = on.glue * stuck * (0.93 + 0.07 * Math.sin(t * 6));
      u.uTime.value = t;
      second.position.copy(balls[ORDER[1]].position).add(side[0]);
      sixth.position.copy(balls[ORDER[5]].position).add(side[1]);
      seam.position.copy(balls[2].position).add(balls[5].position).multiplyScalar(0.5).addScaledVector(FRONT, 0.3);
      for (const x of pushes) {
        const f = force(x.ball, way).length();
        x.set(p.copy(balls[x.ball].position).addScaledVector(way.divideScalar(Math.max(1e-6, f)), NUCLEON + 0.08), way, (0.6 + 0.75 * Math.min(1, f)) * (0.5 + 0.5 * on.push), Math.min(1, on.push * 2));
      }
    },
  };
}
