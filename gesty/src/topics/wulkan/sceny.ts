import * as THREE from 'three';
import { fading, mark, V } from '../../playground/objects/shapes';
import { veil } from '../matter';
import { pipe as tube, weld } from '../mesh';
import { arrow, CALM, FORCE, ring, stream, WARM } from '../znaki';
import { type ChamberShow, TARGET } from './komora';
import type { plug } from './korek';
import type { Olivine } from './oliwin';
import { type foam, PACE, rise, swell } from './piana';
import type { Land } from './teren';
import { pressure, wall } from './ucisk';
import { type Dials, HALF, once, PIPE, pipe, way } from './wspolne';

/** Co model robi w danym kroku pokazu. Zawsze to samo, także po cofnięciu. */
export type SceneName = 'zwykle' | 'gora' | 'lzejsza' | 'gaz' | 'tonie' | 'ucisk' | 'babel' | 'syrop' | 'pasta' | 'warstwy' | 'calosc' | 'rosnie' | 'zamyka' | 'skala' | 'kropla';
/** Sceny, w których ma być widać zielony kryształ; w pozostałych odciągałby uwagę od gazu. */
const GEM: SceneName[] = ['zwykle', 'tonie', 'rosnie', 'zamyka', 'skala', 'kropla'];
/** To, co w scenie pojawia się i znika powoli, 0–1: szeroki komin, trzy rodzaje strzałek, zbiornik bez kryształów, krople, gaz, gęsta magma, zarys góry, ostygła skała. */
const SLOW = ['wide', 'press', 'heavy', 'tight', 'plain', 'drops', 'gas', 'cool', 'today', 'cold'] as const;
type Slow = (typeof SLOW)[number];
/** Do tego ruch bąbli, jak w `foam().tick`, i ile razy szybciej niż zwykle wznosi się słup popiołu. */
interface Scene extends Partial<Record<Slow, number>> { speed?: number; grown?: number; hero?: number; lid?: number; lift?: number }
/** Pokrętła, które między scenami przechodzą płynnie, i granica, powyżej której już nic nie zmieniają. */
const SOFT = { uReach: 0.75, uRunny: 1, uFront: 2, uAsh: 2, uKick: 2, uJet: 1, uAge: 1.45 };

const step = THREE.MathUtils.smoothstep;
/** Po ilu sekundach puszcza korek. */
const BOOM = 3.2;
/** Kolejne powierzchnie rosnącej góry, od równiny do dzisiejszej, i ile trwa jedna warstwa. */
const AGES = [0.1, 0.24, 0.38, 0.52, 0.66, 0.8, 0.94, 1.08, SOFT.uAge], LAYER = 1.15, GROWING = LAYER * (AGES.length - 1);
/** Wysokość, z której normalnie wylatują popiół i iskry. */
const VENT = 0.387;

export function scenes(d: Dials, time: THREE.IUniform<number>, parts: { column: ReturnType<typeof foam>; burst: THREE.Object3D; cork: ReturnType<typeof plug>; room: ChamberShow; land: Land; gem: Olivine }) {
  const { column, burst, cork, room, land, gem } = parts, group = new THREE.Group(), push = pressure();
  let name: SceneName = 'zwykle', began = 0, now = 0, run = 0, flash = -1, extra = 0;
  const slow = Object.fromEntries(SLOW.map((k) => [k, 0])) as Record<Slow, number>;
  /** Kiedy pokazać dopisek: góra otwarta, ucisk na chwilę słabszy, lawa dotarła na zbocze, korek wyleciał. */
  const is = { open: false, loose: false, flowing: false, blown: false };
  /** Zielony kryształ w zbiorniku: ile urósł i o ile opadł. */
  const jewel = { grown: 1, sunk: 0 };
  group.add(push.group);

  const up = stream([V(0.1, -0.67, 0.09), V(0.055, -0.58, 0.08), V(0.004, -0.49, 0.03), V(0, -0.4, 0.025), V(0, -0.1, 0.025)], { color: CALM, width: 0.0085, time, speed: 0.9, over: true });
  const halo = ring(1, WARM, time, { over: true }), pull = arrow(FORCE, 0.0022);
  // Zarys dzisiejszej góry nad tą młodszą: przerywana linia wzdłuż obu krawędzi przekroju.
  const edge = (side: number) => Array.from({ length: 60 }, (_, i) => { const p = way(side * HALF).multiplyScalar(0.05 + 0.93 * (i / 59)); return p.setY(land.ground.height(p.x, p.z) + 0.004); });
  const outline = veil(weld([1, -1].map((side) => tube(edge(side), 0.0024, 240, 6))), {
    fragment: 'varying vec3 vAt; uniform float uFade; void main() { gl_FragColor = vec4(0.95, 0.93, 0.9, 0.8 * smoothstep(0.62, 0.58, fract(length(vAt.xz) * 26.0)) * uFade); }',
  });
  group.add(fading(up, () => slow.heavy), fading(outline, () => slow.today), fading(halo, () => (name === 'babel' ? 1 : 0)), fading(pull.group, () => (name === 'tonie' ? 1 : 0)));

  const at = (p: THREE.Vector3) => mark(group, p);
  const marks = {
    rock: at(wall(1, 0.27, -0.335)), light: at(V(0, -0.212, 0.02)), gas: at(wall(1, 0.17, -0.53)), dots: at(wall(1, 0.05, -0.575)), low: at(wall(1, 0.21, -0.375)), high: at(wall(1, 0.12, 0.31)), hero: at(V(0, 0, 0)),
    lid: at(V(0.02, 0.27, 0.07)), mouth: at(V(0.02, 0.4, 0.05)), today: at(V(0.13, 0.36, 0.1)), middle: at(V(0.02, 0.16, 0.07)), jewel: at(TARGET.clone()),
  };

  const from = V(0, 0, 0), DOWN = V(0, -1, 0);
  /** Skąd wylatują popiół i iskry i ile razy wybuch jest większy niż zwykle. */
  const vent = (y: number, size: number) => { burst.scale.setScalar(size); burst.position.y = y - VENT * size; };
  /** Każda scena dostaje sekundy od swojego początku i kręci pokrętłami, które przed chwilą wróciły na zwykłe miejsca. */
  const play: Record<SceneName, (s: number) => Scene> = {
    zwykle: () => ({}),
    // Góra jest najpierw cała, a potem wyjmujemy z niej kawałek, jak z tortu.
    gora(s) {
      land.take(s < 1.5 ? 1 - step(s, 0, 0.8) : step(s, 1.7, 3.1));
      is.open = s > 2.8;
      return {};
    },
    lzejsza: () => ({ heavy: 1, plain: 1, drops: 1 }),
    // Co kilka sekund ucisk na chwilę słabnie, a bąble od razu rosną.
    gaz(s) {
      room.loose = step(Math.sin(Math.max(0, s - 4.4) * 1.25), 0, 0.9);
      is.loose = room.loose > 0.5;
      return { tight: 1, plain: 1, gas: 1 };
    },
    // Kryształ rośnie, robi się ciężki i tonie.
    tonie(s) {
      const c = s % 12, size = step(c, 0.3, 5), fall = Math.min(0.14, 0.0052 * Math.max(0, c - 3) ** 2);
      jewel.grown = Math.max(0.02, size * (1 - step(c, 11.3, 11.9)));
      jewel.sunk = fall - 0.045;
      marks.jewel.position.copy(TARGET).y -= jewel.sunk;
      pull.set(from.copy(marks.jewel.position).setZ(0.02).setY(marks.jewel.position.y - 0.018 * size), DOWN, 0.03 + 0.022 * size, step(size, 0.4, 0.8) * (1 - step(fall, 0.09, 0.115)));
      return {};
    },
    ucisk: () => ({ wide: 1, press: 1 }),
    // Ten jeden bąbel płynie tak samo jak wszystkie inne, a kamera płynie z nim.
    babel(s) {
      const u = rise(Math.min(0.955, 0.03 + PACE * s)), y = PIPE.low + (PIPE.top - PIPE.low) * u;
      halo.position.copy(marks.hero.position.set(0, y, 0.55 * pipe(y)));
      halo.scale.setScalar(0.011 + 0.62 * pipe(0.25) * swell(u));
      return { wide: 1, press: 1, hero: u };
    },
    syrop(s) {
      d.uReach.value = 0.72 * step(s, 0.5, 7);
      d.uRunny.value = 1;
      d.uFront.value = 0.42;
      d.uAsh.value = 0.05;
      d.uKick.value = 0.62;
      is.flowing = d.uReach.value > 0.28;
      return { wide: 1, grown: 0.85 };
    },
    // Najpierw korek trzyma i bąble się tłoczą, potem wszystko wylatuje naraz, a na końcu komin znów się zatyka.
    pasta(s) {
      const every = 10, c = (s + 0.7) % every, x = c - BOOM, force = step(c, 0, BOOM), out = x > 0, shut = step(x, 5.4, 6.4);
      d.uReach.value = -1;
      d.uJet.value = 0;
      d.uFrom.value = now - x;
      d.uEvery.value = every;
      d.uKick.value = 1.25;
      d.uFront.value = out ? 1 - Math.exp(-x / 0.9) : 0.001;
      d.uAsh.value = out ? 2 * (1 - step(x, 4.4, 6.2)) : 0;
      vent(VENT, out ? 1.35 + 0.55 * step(x, 0, 3) : 1);
      flash = out ? Math.exp(-x / 0.7) : 0;
      cork.tick(now, out ? shut : 1, out ? 0 : force, x);
      is.blown = out && x < 5;
      return { wide: 1, cool: 1, grown: out ? 1.15 : 0.72 + 0.4 * force, speed: out ? 0.6 + 8 * Math.exp(-x / 0.9) : 0.35, lift: out ? 1 + 2.5 * Math.exp(-x / 1.6) : 1, lid: out ? 1 - 0.13 * shut : 0.87 };
    },
    // Każdy wybuch dokłada warstwę: lawa wylewa się, zbiega po zboczu i stygnie na starszych. Na końcu stoi dzisiejsza góra, a potem czas się cofa.
    warstwy(s) {
      const c = Math.max(0, s - 0.9) % (GROWING + 5), i = Math.floor(c / LAYER), x = c - i * LAYER;
      if (c > GROWING + 4.2) d.uAge.value = SOFT.uAge + (AGES[0] - SOFT.uAge) * step(c, GROWING + 4.2, GROWING + 5);
      if (c >= GROWING) return {};
      const age = AGES[i] + (AGES[i + 1] - AGES[i]) * step(x, 0.05, 0.6), big = Math.min(1, age);
      d.uAge.value = age;
      d.uPour.value = (0.2 + 0.45 * big) * step(x, 0, 0.55);
      d.uFresh.value = step(x, 0, 0.1) * Math.exp(-Math.max(0, x - 0.45) / 0.3);
      d.uReach.value = -1;
      d.uFront.value = 0.8;
      vent(Math.min(VENT, once(0.02, age) + 0.012), 0.35 + 0.45 * big);
      return { today: 1 };
    },
    calosc() {
      d.uKick.value = 1.3;
      vent(VENT, 1.25);
      return { wide: 1, press: 1 };
    },
    rosnie(s) { gem.show.size = 0.12 + 0.88 * step(s % 9, 0.2, 5.5); return {}; },
    zamyka(s) { gem.show.size = 0.36 + 0.64 * step(s % 8, 0.6, 5.4); gem.show.drop = true; return {}; },
    skala() { gem.show.size = 1; return { cold: 1 }; },
    kropla() { gem.show.size = 1; return { cold: 1 }; },
  };

  const keys = Object.keys(d) as (keyof Dials)[], soft = Object.keys(SOFT) as (keyof typeof SOFT)[];
  const usual = Object.fromEntries(keys.map((k) => [k, d[k].value])) as Record<keyof Dials, number>, was = { ...usual, y: 0, size: 1 };
  /** Początek sceny: pokrętła schodzą z ostatniego położenia w poprzedniej, więc nic nie wyskakuje. */
  const settle = (k: number) => {
    for (const q of soft) if (was[q] !== d[q].value) { const a = Math.min(was[q], SOFT[q]); d[q].value = a + (Math.min(d[q].value, SOFT[q]) - a) * k; }
    burst.position.y = was.y + (burst.position.y - was.y) * k;
    burst.scale.setScalar(was.size + (burst.scale.x - was.size) * k);
  };
  return {
    group, marks, is, jewel,
    get gem() { return GEM.includes(name); },
    play(next: SceneName) {
      name = next; began = now;
      for (const k of soft) was[k] = d[k].value;
      was.y = burst.position.y; was.size = burst.scale.x;
    },
    tick(t: number, dt: number, pulse: THREE.IUniform<number>) {
      now = t;
      flash = -1;
      is.open = is.loose = is.flowing = is.blown = gem.show.drop = false;
      room.loose = gem.show.size = jewel.sunk = 0;
      jewel.grown = 1;
      for (const k of keys) d[k].value = usual[k];
      vent(VENT, 1);
      cork.tick(t, 0, 0, 0);
      land.take(1);
      const s = t - began, o = play[name](s);
      if (s < 0.8) settle(step(s, 0, 0.8));
      for (const k of SLOW) {
        // Strzałki czekają, aż kamera prawie dojedzie.
        const to = s < 0.9 && (k === 'press' || k === 'heavy' || k === 'tight') ? 0 : o[k] ?? 0, gap = to - slow[k];
        slow[k] = Math.abs(gap) < 0.002 ? to : slow[k] + gap * (1 - Math.exp(-dt * 3.2));
      }
      extra += dt * ((o.lift ?? 1) - 1);
      d.uLift.value = (t + extra) * 0.42;
      d.uWide.value = slow.wide;
      if (flash >= 0) pulse.value = flash;
      column.uCool.value = slow.cool;
      gem.show.cold = slow.cold;
      room.plain = slow.plain; room.drops = slow.drops; room.gas = slow.gas;
      run += dt * PACE * (o.speed ?? 1);
      if (slow.wide > 0) column.tick(run, o);
      push.on.pipe = slow.press; push.on.down = slow.heavy; push.on.tank = slow.tight;
      // Na lewą ścianę w widoku całości patrzymy prawie z boku, więc strzałki na niej wyglądałyby jak kropki.
      push.tick(t, name === 'babel' ? 0.5 : 1, name !== 'calosc', room.loose);
    },
  };
}
