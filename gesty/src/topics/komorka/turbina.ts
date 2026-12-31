import * as THREE from 'three';
import { fading, mark, rng, V } from '../../playground/objects/shapes';
import { matter, veil } from '../matter';
import { CALM, stream } from '../znaki';
import { batteries, HIDDEN } from './bateryjki';
import { ease, type Film, HERO, MACHINE, mod, polar, TAU } from './film';

/** Dodatki pokazu do jednej maszynki: droga jednej kulki na kole i bateryjki, które ładują się w kieszeniach. Wymiary w nanometrach. */
const STEP = TAU / 8;
/** Jak daleko od osi jedzie kulka: w pokazie na wierzchu koła, żeby było ją widać. */
export const RIM = 3.2;
/** Kąt koła liczony od wejścia, przy którym kulka wysiada, i ten, przy którym przestajemy ją śledzić; kąt, przy którym wsiada pierwsza. */
const OFF = TAU - 0.4, GONE = OFF + 2.6 * STEP, FIRST = 0.15 + 2 * STEP;

/** Ile bateryjek wypadło od początku kroku i czy przy pierwszej kieszeni coś właśnie wpada albo wylatuje. */
export interface Count { made: number; coming: boolean; leaving: boolean }

export function extras(film: Film, gate: number, pockets: number[]) {
  const group = new THREE.Group(), time = { value: 0 }, a = V(0, 0, 0), at = (r: number, angle: number, y: number) => polar(r, angle, y, V(0, 0, 0));
  const charging = film.only('kieszen', 'trzy'), working = film.only(...MACHINE);

  // --- kulka na kole: wsiada od dołu, jedzie prawie cały obrót i wysiada u góry ---
  const ride = (d: number, p: THREE.Vector3) => {
    if (d < 0) return polar(3.5, gate - 0.32, -5.2, p).lerp(polar(RIM, gate - 0.2, 0, a), ease(1 + d / STEP));
    if (d < OFF) return polar(RIM, gate - 0.2 - d, 0, p);
    const k = (d - OFF) / STEP;
    polar(RIM, gate + 0.2, 0, p).lerp(polar(3.6, gate + 0.3, 4.4, a), Math.min(1, k * 1.6));
    return k > 0.625 ? p.lerp(polar(9, gate + 0.75, 8, a), ease((k - 0.625) / 2.4)) : p;
  };
  const trip = fading(new THREE.Group(), film.only('kolo')), ball = new THREE.SphereGeometry(0.44, 24, 18);
  const paint = matter({ color: HERO, roughness: 0.35, wet: 0.4, rim: '#8a2a08', shine: 'vec3 shine(vec3 p, vec3 c) { return c * 0.35; }' });
  /** Zanim jedna odleci, wsiada już następna. */
  const heroes = [0, 1].map(() => {
    const m = new THREE.Mesh(ball, paint);
    // Gdy kulka jest za kołem, prześwituje przez nie.
    const through = veil(ball, { depthTest: false, uniforms: { uColor: { value: new THREE.Color(HERO) } }, fragment: 'uniform vec3 uColor; uniform float uFade; void main() { gl_FragColor = vec4(uColor, 0.45 * uFade); }' });
    through.renderOrder = 7;
    m.add(through);
    m.castShadow = true;
    trip.add(m);
    return m;
  });
  const place = (m: THREE.Mesh, d: number) => {
    const seen = d < GONE ? ease((d + STEP) / 0.3) * (1 - ease((d - GONE + 0.5) / 0.4)) : 0;
    m.scale.setScalar(Math.max(0.001, seen));
    if (seen > 0) ride(d, m.position);
  };
  trip.add(stream(Array.from({ length: 90 }, (_, i) => ride(-STEP + (i / 89) * (GONE + STEP), V(0, 0, 0))), { color: HERO, width: 0.2, time, gap: 0.95, speed: 1, over: true }));

  // --- tłok pod kołem, ten sam co w przeciętej fałdzie; gęsty przy kole, dalej coraz rzadszy ---
  const r = rng(63), crowd: THREE.Vector3[] = [], gap = 1.12;
  for (let i = 0; i < 6; i++) for (let j = -11; j <= 11; j++) for (let k = -5; k <= 8; k++) {
    const p = V((j + (i % 2) * 0.5) * gap + (r() - 0.5) * 0.5, -3.9 - i * gap * 0.85 - r() * 0.4, (k + (j % 2) * 0.5) * gap * 0.9 + (r() - 0.5) * 0.5), far = Math.hypot(p.x / 12, p.z / 8.5);
    if (r() > 0.22 + far * 0.55 && far < 1 && Math.hypot(p.x - 3.4, p.z) > 1.1) crowd.push(p);
  }
  const mass = new THREE.InstancedMesh(new THREE.SphereGeometry(0.36, 14, 10), matter({ color: '#fff1ea', roughness: 0.32, wet: 0.3, rim: '#6a2a22' }), crowd.length);
  mass.frustumCulled = false;
  mass.castShadow = mass.receiveShadow = true;

  // --- bateryjki: pusta wpada do kieszeni, a gdy ta się zaciśnie, wypada pełna; pierwsze trzy wylatują, drugie trzy wpadają ---
  const cells = batteries(6), roads = pockets.map((b) => {
    const s = b - 0.5, home = at(4.75, s - 0.06, 11.1);
    return { b, into: new THREE.CatmullRomCurve3([at(14, s + 0.5, 4.5), at(8.5, s + 0.3, 8), home]), out: new THREE.CatmullRomCurve3([home, at(8, s + 0.35, 12.8), at(15, s + 0.55, 18)]) };
  });
  /** W którą stronę kręci się oś. */
  const round = stream(Array.from({ length: 40 }, (_, i) => at(4.1, 2.9 - (i / 39) * 5.2, 5)), { color: CALM, width: 0.24, time, gap: 1.25, speed: 0.7 });
  const full = mark(group, V(0, 0, 0)), empty = mark(group, V(0, 0, 0)), count: Count = { made: 0, coming: false, leaving: false };
  const m4 = new THREE.Matrix4(), p = V(0, 0, 0), q = new THREE.Quaternion(), e = new THREE.Euler(), size = V(1, 1, 1), tint = new THREE.Color();
  /** Kąt koła na początku kroku: liczą się i lecą tylko bateryjki, które wypadły później. */
  let start = 0, before = Infinity;
  const put = (n: number, seen: number, charge: number, tilt: number) => {
    cells.setMatrixAt(n, seen > 0.01 ? m4.compose(p, q.setFromEuler(e.set(tilt * 0.35, 0, tilt * 0.5)), size.setScalar(1.25 * seen)) : HIDDEN);
    cells.setColorAt(n, tint.setRGB(charge, 0, 0));
  };

  group.add(trip, fading(mass, working), fading(cells, charging), fading(round, charging));
  group.userData.untouchable = true;
  return {
    group, count,
    marks: {
      enter: mark(group, at(3.42, gate - 0.28, -3.2)), exit: mark(group, at(4.6, gate + 0.36, 5.6)), wheel: mark(group, at(2.6, 2.4, 0.4)), axle: mark(group, V(0.4, 6.2, 1.9)),
      pocket: mark(group, at(5, 0.62, 11.4)), empty, full, whole: mark(group, V(0, 7.6, 0)), upper: mark(group, V(0, 8.8, 0)),
    },
    tick(angle: number, t: number) {
      if (!film.is(...MACHINE)) return;
      time.value = t;
      crowd.forEach((h, i) => mass.setMatrixAt(i, m4.makeTranslation(h.x + 0.16 * Math.sin(t * 2.1 + i * 1.7), h.y + 0.16 * Math.sin(t * 2.7 + i * 2.4), h.z + 0.16 * Math.sin(t * 2.4 + i * 4.1))));
      mass.instanceMatrix.needsUpdate = true;
      if (film.act === 'kolo') {
        const d = angle - FIRST, now = mod(d + STEP, TAU) - STEP;
        place(heroes[0], d < -STEP ? GONE : now);
        place(heroes[1], d < TAU - STEP ? GONE : now + TAU);
        return;
      }
      if (film.t < before) start = angle;
      before = film.t;
      count.made = 0;
      roads.forEach(({ b, into, out }, i) => {
        const x = (angle + b) / TAU, phase = mod(x, 1), go = phase / 0.92, come = (phase - 0.12) / 0.3, near = ease(come), sway = Math.sin(phase * 9);
        const made = Math.floor(x) - Math.floor((start + b) / TAU);
        count.made += made;
        out.getPoint(1 - (1 - Math.min(1, go)) ** 1.8, p);
        put(i, made ? 1 - ease((go - 0.86) / 0.14) : 0, 1, sway * Math.min(1, go * 3));
        // „Pełna” świeci się od chwili naładowania, jeszcze w kieszeni, i leci dalej razem z bateryjką.
        if (!i) { count.leaving = phase > 0.72 || (made > 0 && go < 0.85); if (phase > 0.72) out.getPoint(0, p); full.position.copy(p); }
        into.getPoint(near, p);
        put(i + 3, ease(come / 0.2), ease((phase - 0.5) / 0.22), sway * (1 - near));
        if (!i) { empty.position.copy(p); count.coming = come > 0.1 && phase < 0.5; }
      });
      cells.instanceMatrix.needsUpdate = cells.instanceColor!.needsUpdate = true;
    },
  };
}
