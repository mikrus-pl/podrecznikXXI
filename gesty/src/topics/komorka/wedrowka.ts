import * as THREE from 'three';
import { fading, V } from '../../playground/objects/shapes';
import { matter } from '../matter';
import { ring, stream } from '../znaki';
import { ease, type Film, HERO, mod, polar, TAU } from './film';
import { GATE } from './synteza';

export interface Place { at: THREE.Vector3; turn: THREE.Quaternion }

/** Ile sekund trwa przelot od ściany do ściany, dojście do koła, wyjście i przerwa przed następną wędrówką. */
const HOP = 0.62, CLIMB = 1, LEAVE = 2.3, PAUSE = 0.6, WAIT = 0.4;

/**
 * Wędrówka jednej kulki przez przeciętą fałdę: odbija się w kolejnych rogach, wsiada na koło, objeżdża je i wylatuje tam, gdzie luźno.
 * Ślad ciągnie się za nią, więc także na zatrzymanym obrazie widać, że droga była jedna.
 */
export function journey(film: Film, time: { value: number }, corners: THREE.Vector3[], machine: Place, radius: number, speed: number) {
  const group = fading(new THREE.Group(), film.only('powrot')), last = corners.length - 1, on = HOP * last + CLIMB, off = on + (TAU - 0.48) / speed, end = off + LEAVE;
  const wheel = (r: number, a: number, y: number, out: THREE.Vector3) => polar(r, a, y, out).applyQuaternion(machine.turn).add(machine.at);
  const way = (...p: [number, number, number][]) => p.map(([r, a, y]) => wheel(r, a, y, V(0, 0, 0)));
  const into = new THREE.CatmullRomCurve3([corners[last], ...way([2.4, GATE - 1.9, -8], [3.6, GATE - 0.5, -4.6], [3.4, GATE - 0.24, 0])], false, 'centripetal');
  const out = new THREE.CatmullRomCurve3(way([3.4, GATE + 0.24, 0], [4.8, GATE + 0.6, 4.8], [11, 1.35, 7], [26, 1.5, 9]), false, 'centripetal');
  /** Gdzie jest kulka po `t` sekundach wędrówki. */
  const trip = (t: number, p: THREE.Vector3) => {
    if (t < HOP * last) { const k = Math.max(0, t) / HOP, i = Math.floor(k); return p.lerpVectors(corners[i], corners[i + 1], k - i); }
    if (t < on) return into.getPoint(ease((t - HOP * last) / CLIMB), p);
    if (t < off) return wheel(3.4, GATE - 0.24 - (t - on) * speed, 0, p);
    return out.getPoint(ease((t - off) / LEAVE), p);
  };

  const ball = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.2, 24, 18), matter({ color: HERO, roughness: 0.35, wet: 0.4, rim: '#8a2a08', shine: 'vec3 shine(vec3 p, vec3 c) { return c * 0.35; }' }));
  const N = 240, path = Array.from({ length: N + 1 }, (_, i) => trip((i / N) * end, V(0, 0, 0)));
  const trail = stream(path.filter((_, i) => i % 2 === 0), { color: HERO, width: 0.62, time, gap: 2.7, speed: 0.9, over: true });
  /** Jaką część drogi kulka ma za sobą w kolejnych chwilach: na odbicia i na kole biegnie nierówno. */
  const done = path.reduce<number[]>((s, q, i) => [...s, i ? s[i - 1] + q.distanceTo(path[i - 1]) : 0], []);
  const beat = { value: 9 }, knock = ring(3.2, HERO, beat, { pulse: 1, over: true });
  group.add(trail, fading(knock, () => (beat.value < 0.99 ? 1 : 0)));
  return {
    group, ball,
    /** Kąt koła na początku kroku: taki, żeby kulka trafiła dokładnie na wolne miejsce. */
    start: 0.54 + 8 * TAU - (WAIT + on) * speed,
    tick() {
      const t = film.t < WAIT ? 0 : mod(film.t - WAIT, end + PAUSE), hit = Math.floor(t / HOP), k = Math.min(1, t / end) * N, i = Math.min(N - 1, Math.floor(k));
      trip(Math.min(t, end), ball.position);
      ball.scale.setScalar(Math.max(0.001, ease(t / 0.25) * (1 - ease((t - end) / 0.4))));
      trail.reach.value = t > end + 0.35 ? 0 : (done[i] + (done[i + 1] - done[i]) * (k - i)) / done[N];
      beat.value = hit >= 1 && hit <= last ? (t - hit * HOP) / 0.5 : 9;
      if (hit >= 1 && hit <= last) knock.position.copy(corners[hit]);
    },
  };
}
