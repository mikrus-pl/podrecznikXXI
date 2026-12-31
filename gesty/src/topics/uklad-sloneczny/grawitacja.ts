import * as THREE from 'three';
import { fading, mark, V } from '../../playground/objects/shapes';
import { veil } from '../matter';
import { arrow, FORCE, SPEED } from '../znaki';
import { crash } from './odlamki';
import { ORBITS, type PlanetId } from './planety';

/**
 * Doświadczenie do lekcji o grawitacji: Słońce znika. Wieść o tym biegnie z prędkością światła, więc każda planeta krąży dalej,
 * dopóki do niej nie dotrze, a potem leci prosto. Ziemia i Mars są ustawione tak, żeby się spotkały.
 */
/** Ile razy szybciej niż na poziomie 1 krążą tu planety i ile sekund ma rok. */
const RUSH = 3.2, YEAR = 60 / RUSH;
/** Kiedy znika Słońce i jak szybko rozchodzi się wieść (w jednostkach sceny na sekundę). */
const GONE = 1.2, LIGHT = 0.14;
const INNER = { merkury: ORBITS.mercury, wenus: ORBITS.venus, ziemia: ORBITS.earth, mars: ORBITS.mars } as const;
export type InnerId = keyof typeof INNER;
export const isInner = (id: string): id is InnerId => id in INNER;

/** Kiedy dana planeta rusza prosto i jak szybko leci. */
export const leave = (id: InnerId) => GONE + INNER[id].a / LIGHT, speed = (id: InnerId) => (2 * Math.PI * INNER[id].a) / INNER[id].years / YEAR;
/** Chwila, w której obie planety są tak samo daleko od Słońca: tam mogą się spotkać. */
export const MEET = (() => {
  const gap = (t: number) => Math.hypot(INNER.ziemia.a, speed('ziemia') * (t - leave('ziemia'))) - Math.hypot(INNER.mars.a, speed('mars') * (t - leave('mars')));
  let a = leave('mars'), b = a + 12;
  for (let i = 0; i < 50; i++) { const m = (a + b) / 2; if (gap(m) < 0) a = m; else b = m; }
  return a;
})();
/** Kąt na orbicie w chwili odlotu, w radianach; Mars tak, żeby trafił w to samo miejsce co Ziemia. */
const PHASE: Record<InnerId, number> = (() => {
  const at = (id: InnerId, phase: number) => { const d = speed(id) * (MEET - leave(id)); return phase + Math.atan2(d, INNER[id].a); }, ziemia = -1.95;
  return { merkury: 2.3, wenus: 0.75, ziemia, mars: at('ziemia', ziemia) - at('mars', 0) };
})();

/** Położenie w chwili `t` doświadczenia. */
export function where(id: InnerId, t: number, out: THREE.Vector3, shift = 0): THREE.Vector3 {
  const a = INNER[id].a, run = t - leave(id), turn = PHASE[id] + shift + Math.min(0, run) * (speed(id) / a);
  out.set(Math.cos(turn) * a, 0, -Math.sin(turn) * a);
  if (run > 0) out.addScaledVector(TMP.set(-Math.sin(turn), 0, -Math.cos(turn)), run * speed(id));
  return out;
}
const TMP = V(0, 0, 0);

interface Act { /** Od której chwili doświadczenia i dokąd; potem powtórka po przerwie albo postój. */ from: number; to: number; again?: number; trail?: boolean;
  /** Strzałki prędkości i siły oraz droga, którą Ziemia poleciałaby bez Słońca (0–1). */
  rush?: number; pull?: number; bare?: number }
const ACTS = {
  krazy: { from: -900, to: 900 },
  sila: { from: -900, to: 900, pull: 1 },
  strzalki: { from: -900, to: 900, rush: 1, pull: 1 },
  zakret: { from: -900, to: 900, pull: 1, bare: 1 },
  znika: { from: -0.4, to: leave('ziemia') - 0.05, again: 1.4, rush: 1, pull: 1 },
  prosto: { from: leave('ziemia') - 1.6, to: MEET - 0.95, again: 1.6, rush: 1, pull: 1, trail: true },
  zderzenie: { from: MEET - 2, to: MEET + 5, again: 0.8, trail: true },
  sklejanie: { from: MEET + 2.4, to: MEET + 60 },
} satisfies Record<string, Act>;
export type GravityAct = keyof typeof ACTS;

export function gravity(time: { value: number }, map: THREE.IUniform) {
  const group = new THREE.Group();
  const v = V(0, 0, 0), dir = V(0, 0, 0), spot = where('ziemia', MEET, V(0, 0, 0)).clone();
  const along = where('ziemia', MEET + 0.1, V(0, 0, 0)).sub(spot).normalize();
  const boom = crash(time, map, along);
  boom.group.position.copy(spot);
  boom.group.scale.setScalar(ORBITS.earth.size);
  // Zderzenie oglądamy trochę z góry, więc krążek odłamków pochyla się ku widzowi.
  boom.group.rotation.set(0.3, 0, -0.12);
  // Te same barwy co w scenie z działem Newtona w tej lekcji: prędkość niebieska, siła fioletowa.
  const rush = arrow(SPEED, 0.0032), pull = arrow(FORCE, 0.0032);
  // Kreskowana droga na wprost i trzy małe strzałki, które ściągają z niej Ziemię na okrąg.
  const bare = dashes(), drops = [0.13, 0.215, 0.3].map((s) => ({ s, a: arrow(FORCE, 0.0025) })), ahead = mark(group, V(0, 0, 0));

  // Wieść o zniknięciu: rosnący okrąg w płaszczyźnie orbit.
  const radius = { value: 0 };
  const wave = veil(new THREE.PlaneGeometry(2.4, 2.4).rotateX(-Math.PI / 2), {
    add: true, side: THREE.DoubleSide, uniforms: { uR: radius },
    fragment: /* glsl */ `
      varying vec3 vAt; uniform float uR, uFade;
      void main() {
        float d = length(vAt.xz) - uR, px = max(fwidth(d), 1e-5);
        float line = smoothstep(px * 1.6, 0.0, abs(d)), glow = exp(-max(0.0, -d) * 40.0) * step(d, 0.0) * 0.07;
        gl_FragColor = vec4(vec3(1.0, 0.86, 0.6) * (line * 0.4 + glow), uFade * step(0.002, uR) * smoothstep(1.0, 0.45, uR));
      }`,
  });
  wave.renderOrder = 4;

  // Przerywana linia prostej drogi Ziemi od miejsca, w którym przestała skręcać.
  const start = where('ziemia', leave('ziemia'), V(0, 0, 0)).clone(), long = { value: 0 };
  const trail = dashes(long);
  trail.position.copy(start);
  trail.quaternion.setFromUnitVectors(V(0, 1, 0), along);
  let act: GravityAct = 'krazy', began = 0, now = -900, seen = 1;
  /** Punkt na froncie ostatniego światła, od strony widza. */
  const front = mark(group, V(0, 0, 0));
  let share = { rush: 0, pull: 1, bare: 0 };
  group.add(fading(bare, () => (share.bare > 0.01 ? 1 : 0)), ...drops.map((d) => d.a.group));
  group.add(boom.group, rush.group, pull.group, fading(wave, () => (now > GONE && now < MEET ? 1 : 0)), fading(trail, () => ((ACTS[act] as Act).trail && long.value > 0.01 && now < MEET + 0.2 ? 1 : 0)));

  /** O ile planety są przesunięte na orbitach względem doświadczenia: po zmianie kroku dojeżdżają na miejsce, zamiast skakać. */
  const drift: Record<InnerId, number> = { merkury: 0, wenus: 0, ziemia: 0, mars: 0 };
  const step = THREE.MathUtils.smoothstep, wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
  const turnAt = (id: InnerId, t: number) => PHASE[id] + Math.min(0, t - leave(id)) * (speed(id) / INNER[id].a);
  return {
    group, front, spot: mark(group, spot), rush: rush.tip, pull: pull.tip,
    /** Koniec drogi, którą Ziemia poleciałaby bez Słońca, i miejsce na jej dawnej orbicie. */
    ahead, old: mark(group, V(Math.cos(-0.35) * INNER.ziemia.a, 0, -Math.sin(-0.35) * INNER.ziemia.a)),
    /** Ile minut leci już ostatnie światło; do Ziemi ma ich 8 z kawałkiem. */
    get minutes() { return Math.min(8, Math.max(0, Math.floor(((now - GONE) / (leave('ziemia') - GONE)) * 8.32))); },
    /** Jak mocno widać planety; gaśnie na chwilę, gdy doświadczenie zaczyna się od nowa. */
    presence(id: string) { return isInner(id) ? seen * ((id === 'ziemia' || id === 'mars') && now >= MEET ? 0 : 1) : 1; },
    get sun() { return now < GONE ? 1 : Math.max(0, 1 - (now - GONE) / 0.4); },
    /** Błysk w chwili zniknięcia. */
    get puff() { const t = now - GONE - 0.3; return t < 0 || t > 2 ? 0 : step(t, 0, 0.1) * Math.exp(-t / 0.35); },
    /** 1: planeta w świetle Słońca, 0: ostatnie światło już ją minęło. */
    lamp(id: string) { return isInner(id) ? 1 - step(now, leave(id) - 0.12, leave(id) + 0.25) : 1; },
    place(id: InnerId, out: THREE.Vector3) { return where(id, now, out, drift[id]); },
    play(name: GravityAct) {
      const old = now;
      act = name;
      began = time.value;
      const next = (ACTS[name] as Act).from;
      // Z orbity na orbitę planety dojeżdżają; z rozlotu trzeba zacząć od nowa.
      for (const id of Object.keys(INNER) as InnerId[]) drift[id] = old < leave(id) && next < leave(id) ? wrap(turnAt(id, old) + drift[id] - turnAt(id, next)) : 0;
    },
    tick(t: number, dt: number) {
      const a: Act = ACTS[act], run = t - began, span = a.to - a.from;
      let local = run;
      if (a.again !== undefined) local = run % (span + a.again);
      now = a.from + Math.min(span, local);
      // Koniec i początek powtórki: krótkie ściemnienie zamiast skoku.
      const left = a.again !== undefined ? span + a.again - local : 9;
      seen = Math.min(1, left / 0.35, run < span && a.from < GONE + 0.01 ? 1 : local / 0.35);
      for (const id of Object.keys(drift) as InnerId[]) drift[id] *= Math.exp(-dt * 2.6);
      radius.value = Math.max(0, now - GONE) * LIGHT;
      front.position.set(Math.cos(0.5) * radius.value, 0, Math.sin(0.5) * radius.value);
      where('ziemia', now, v, drift.ziemia);
      const free = now > leave('ziemia'), turn = turnAt('ziemia', now) + drift.ziemia, size = ORBITS.earth.size, ease = 1 - Math.exp(-dt * 3.5);
      for (const k of ['rush', 'pull', 'bare'] as const) share[k] += ((a[k] ?? 0) - share[k]) * ease;
      dir.set(-Math.sin(turn), 0, -Math.cos(turn));
      rush.set(TMP2.copy(v).addScaledVector(dir, size * 1.15), dir, 0.13 * share.rush, now < MEET ? seen * share.rush : 0);
      bare.position.copy(v);
      bare.quaternion.setFromUnitVectors(UP, dir);
      bare.scale.y = LONG;
      ahead.position.copy(v).addScaledVector(dir, LONG);
      for (const { s, a: drop } of drops) {
        // Z miejsca na prostej do miejsca, w którym Ziemia naprawdę będzie.
        const on = turn + s / INNER.ziemia.a;
        TMP2.copy(v).addScaledVector(dir, s);
        TMP.set(Math.cos(on) * INNER.ziemia.a, 0, -Math.sin(on) * INNER.ziemia.a).sub(TMP2);
        const far = TMP.length();
        drop.set(TMP2, TMP.normalize(), far, seen * share.bare);
      }
      // Siła Słońca znika dokładnie wtedy, gdy dociera wieść.
      const force = 1 - step(now, leave('ziemia') - 0.05, leave('ziemia') + 0.3);
      dir.copy(v).normalize().negate();
      pull.set(TMP2.copy(v).addScaledVector(dir, size * 1.15), dir, 0.1 * force * share.pull, seen * share.pull * force);
      long.value = free ? Math.min(MEET - leave('ziemia'), now - leave('ziemia')) * speed('ziemia') : 0;
      trail.scale.y = Math.max(0.001, long.value);
      boom.set(now - MEET);
    },
  };
}
const TMP2 = V(0, 0, 0), UP = V(0, 1, 0);
/** Jak długi kawałek prostej drogi rysujemy przed Ziemią. */
const LONG = 0.34;

/** Kreskowana linia o długości 1 wzdłuż osi y; `long`: jej prawdziwa długość, żeby kreski miały stały rozmiar. */
function dashes(long: { value: number } = { value: LONG }) {
  const m = veil(new THREE.CylinderGeometry(0.0016, 0.0016, 1, 8, 1, true).translate(0, 0.5, 0), {
    uniforms: { uLong: long },
    vertex: 'varying float vY; uniform float uLong; void main() { vY = position.y * uLong; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragment: 'varying float vY; uniform float uFade; void main() { gl_FragColor = vec4(vec3(0.62, 0.76, 0.96), 0.85 * step(0.45, fract(vY * 46.0)) * uFade); }',
  });
  m.renderOrder = 4;
  return m;
}
export type Gravity = ReturnType<typeof gravity>;
/** Które planety widać w doświadczeniu. */
export const INNER_IDS = Object.keys(INNER) as Extract<PlanetId, InnerId>[];
