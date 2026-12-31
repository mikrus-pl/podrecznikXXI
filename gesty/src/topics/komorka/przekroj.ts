import * as THREE from 'three';
import { fading, mark, rng, V } from '../../playground/objects/shapes';
import { matter } from '../matter';
import { along, copies, type Copy } from '../mesh';
import { domain, ellipsoid, molecule } from '../molecule';
import { stream, WARM } from '../znaki';
import { APART, ARC, crest, profile, SKIN, sway } from './fald';
import { CUTAWAY, ease, type Film, MACHINE, mod, polar, TAU } from './film';
import { COLORS, GATE } from './synteza';
import { dam } from './tama';
import { journey, type Place } from './wedrowka';

/**
 * Fałda przecięta w poprzek, tylko w pokazie: widać obie strony ściany naraz. W środku jest tłok kulek, na zewnątrz luźno,
 * w ścianach stoją pompy, a na szczycie maszynki z kołem. Wymiary w nanometrach, jak w całej fałdzie.
 */
const BALL = 1.15;
/** Pompy w przeciętych ścianach: strona (−1 na ekranie z lewej) i głębokość pod grzbietem. */
const PUMPS = [[-1, 18], [1, 23], [-1, 41], [1, 46]] as const;
/** Co ile sekund pompa przerzuca kulkę, ile kulek ma na zmianę, kiedy zaczyna i po ilu sekundach wszystko rusza od nowa. */
const BEAT = 0.9, SHIFTS = 7, FIRST = 1, FILL = 11.5;
/** Prędkość koła w radianach na sekundę i liczba kulek przy jednym kole: osiem jedzie, dwie wsiadają, trzy wysiadają. */
const SPEED = 1.5, RIDERS = 13;

export function section(film: Film, pair: [Place, Place]) {
  const cut = pair[0].at.x, top = crest(cut), r = rng(31), time = { value: 0 };
  /** Patrzymy od strony −X, więc `ahead(d)` to miejsce o d bliżej widza niż cięcie. */
  const ahead = (d: number) => cut - d;
  /** Miejsce w szczelinie: `y` od grzbietu w dół, `z` od środka szczeliny. */
  const slit = (d: number, y: number, z: number) => V(ahead(d), top + y, sway(cut, y) + z);
  /** Przekrój widać też w locie na poziom 4, dopóki prosty model nie ustąpi tam dokładnemu. */
  let deep = false;
  const on = () => film.is(...CUTAWAY) || (!deep && film.is(...MACHINE));
  const group = fading(new THREE.Group(), () => (on() ? 1 : 0));

  // --- przecięta ściana: dwa rzędy główek i ogonki między nimi, z miejscem na pompy i maszynki ---
  const heads: Copy[] = [], tails: Copy[] = [], step = 0.93, reach = ARC + 108;
  const taken = (s: number) => [0.76, -0.76].some((a) => Math.abs(s - a * APART) < 3.6) || PUMPS.some(([side, d]) => Math.abs(s - side * (ARC + d)) < 5.4);
  for (let row = 0; row < 2; row++) for (let s = -reach + row * step * 0.5; s < reach; s += step) {
    if (taken(s)) continue;
    const c = profile(s), x = ahead(-0.35 - row * 0.85);
    for (const k of [1, -1]) {
      const at = (o: number, dx = 0) => V(x + dx, c.y + c.ny * o + top, c.z + c.nz * o + sway(cut, c.y));
      heads.push({ at: at(k * (2.05 + (r() - 0.5) * 0.3), (r() - 0.5) * 0.3), size: 0.46 + r() * 0.06 });
      for (const q of [-1, 1]) tails.push({ at: at(k * 1.02, q * 0.18), turn: along(V((r() - 0.5) * 0.4, -k * c.ny + (r() - 0.5) * 0.4, -k * c.nz)) });
    }
  }
  const edge = [
    copies(new THREE.SphereGeometry(1, 12, 9), matter({ color: COLORS.head, roughness: 0.42, wet: 0.3, rim: '#3a3220' }), heads),
    copies(new THREE.CapsuleGeometry(0.15, 1.4, 2, 6), matter({ color: COLORS.tail, roughness: 0.6, rim: '#2a2110' }), tails),
  ];

  // --- pompy: dwie szczęki z kanałem pośrodku, otwartym raz na zewnątrz, raz do środka ---
  const center = V(3.75, 0.9, 0), jaw = molecule(domain(401, ellipsoid(center, V(2.4, 5.2, 3.1)), center, 5.4, 300), 0.5, 1.4).translate(-center.x, -center.y, 0);
  const pumps = PUMPS.map(([side, d]) => {
    const c = profile(side * (ARC + d)), at = V(cut, c.y + top, c.z + sway(cut, c.y));
    return { side, at, turn: new THREE.Matrix4().makeBasis(V(0, 1, 0), V(0, 0, side), V(side, 0, 0)).setPosition(at) };
  });
  const twice = pumps.flatMap((s) => [s, s]).map((s) => ({ at: s.at, color: new THREE.Color('#ffffff') }));
  const jaws = copies(jaw, matter({ color: '#8f7fe0', roughness: 0.45, wet: 0.3, rim: '#1d1a2d', relief: 'float relief(vec3 p, float px) { return 0.14 * fbm(p * 1.1, 3, px * 1.1); }' }), twice);
  const crumbs = copies(new THREE.DodecahedronGeometry(1, 0), matter({ color: '#d9a35a', roughness: 0.8, flat: true, rim: '#5a3a14' }), twice);

  // --- kulki: miejsca w tłoku ułożone jak kule w pudełku, trochę rozsypane, a w głębi coraz rzadsze ---
  const width = (y: number) => (y < 0 ? APART + 1.5 * (1 - Math.exp(y / 30)) : Math.sqrt(Math.max(0, APART * APART - y * y))) - SKIN - BALL - 0.25;
  const spots: THREE.Vector3[] = [], gap = 2.5;
  for (let i = 0; i < 17; i++) for (let j = 0; j < 47; j++) for (let k = -5; k <= 5; k++) {
    const x = ahead(0.7 - i * gap * 0.84 - r() * 0.5), y = 6.2 - (j + (i % 2) * 0.5) * gap * 0.88 - r() * 0.7, z = (k + (j % 2) * 0.5) * gap + (r() - 0.5) * 0.9;
    if (r() < 0.2 + i * 0.045 || Math.abs(z) > width(y) || (y > 0 && Math.hypot(y, z) > APART - SKIN - BALL - 0.25)) continue;
    if (i < 3 && PUMPS.some(([side, d]) => Math.abs(y + d) < 6.4 && z * side > APART - 6.2)) continue;
    spots.push(V(x, y + crest(x), z + sway(x, y)));
  }
  /** Te, które przerzucają pompy: skąd pompa bierze kulkę i gdzie ona potem zostaje. */
  const shifts = pumps.flatMap((s, j) => Array.from({ length: SHIFTS }, (_, i) => {
    const goal = s.at.clone().add(V(-0.5, 7, -s.side * 9)), k = spots.reduce((b, q, n) => (q.x < ahead(-6) && q.distanceTo(goal) < spots[b].distanceTo(goal) ? n : b), 0);
    return { s, home: spots.splice(k, 1)[0], first: FIRST + j * BEAT * 0.25 + i * BEAT, from: s.at.clone().add(V((0.6 - r()) * 12, (r() - 0.5) * 34, s.side * (15 + r() * 30))) };
  }));
  const crowd = spots.map((at) => ({ at, born: r() < 0.04 ? -1 : 0.5 + 6 * (0.82 * ((at.y - top + 78) / 84) + 0.18 * r()) }));
  const loose = Array.from({ length: 20 }, (_, i) => V(ahead(5 - r() * 16), top + 24 - r() * 84, (i % 2 ? 1 : -1) * (19 + r() * 46)));
  const balls = new THREE.InstancedMesh(new THREE.SphereGeometry(BALL, 16, 12), matter({ color: '#fff1ea', roughness: 0.32, wet: 0.3, rim: '#6a2a22' }), crowd.length + shifts.length + loose.length + RIDERS * 2);
  balls.frustumCulled = false;

  // --- jedna wyróżniona: w kroku o pompach wpada z innymi, a potem szuka wyjścia i trafia na koło tej maszynki, do której wejdziemy ---
  const corners = [slit(2.4, -21, 3), slit(2.4, -14.5, -width(-14.5)), slit(2.4, -6.5, width(-6.5)), slit(2.4, 5.2, -0.6)];
  const hero = journey(film, time, corners, pair[0], BALL, SPEED), CHOSEN = 1;
  const wheel = (radius: number, a: number, y: number) => polar(radius, a, y, V(0, 0, 0)).applyQuaternion(pair[0].turn).add(pair[0].at);

  // --- groty: którędy pompy pchają kulki i, obok tamy, że wychodzą przez koło tak jak woda ---
  const pushes = fading(new THREE.Group(), film.only('pompy'));
  pushes.add(...pumps.map((s) => stream([s.at.clone().add(V(-4, 0, s.side * 9)), s.at.clone().add(V(-4, 0, -s.side * 6.4))], { color: WARM, width: 0.85, time, gap: 3.8, speed: 0.8, over: true })));
  const escape = fading(stream([slit(4, -26, 0), slit(4, -10, 1), wheel(4.6, 3.6, -3.6), wheel(4.8, 2.9, 1), wheel(8, 2, 1.5), wheel(19, 1.5, 0)], { color: WARM, width: 0.95, time, gap: 4.6, speed: 1.1, over: true }), film.only('rzeka'));
  const river = dam(time);
  river.group.position.set(cut, top - 40, -54);
  river.group.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(V(0, 0, 1), V(0, 1, 0), V(-1, 0, 0)));

  group.add(...edge, jaws, balls, fading(crumbs, film.only('pompy')), fading(hero.ball, film.only('pompy', 'powrot')));
  for (const o of group.children) o.castShadow = o.receiveShadow = true;
  group.add(hero.group, pushes, escape, fading(river.group, film.only('rzeka')));
  group.traverse((o) => { o.userData.untouchable = true; });

  const near = (d: number, y: number, z: number) => mark(group, pumps[0].at.clone().add(V(-d, y, z)));
  const marks = {
    center: mark(group, slit(0, -19, 0)), wide: mark(group, V(cut, top - 14, -28)), gate: mark(group, V(cut, top - 1, 3)), pump: near(3, 3.6, -3), crumb: near(3.5, 6.6, -10.5),
    inside: mark(group, slit(1, -25, 2)), tight: mark(group, slit(1, -12.5, -2)), outside: mark(group, V(cut, top - 34, -30)), out: mark(group, V(cut, top - 14, 27)),
    wheel: mark(group, wheel(3, Math.PI, 0.6)), water: river.water, mill: river.wheel,
  };

  // --- ruch ---
  const m4 = new THREE.Matrix4(), half = new THREE.Matrix4().makeRotationY(Math.PI), hinge = new THREE.Matrix4(), tint = new THREE.Color(), size = V(1, 1, 1), q4 = new THREE.Quaternion(), e3 = new THREE.Euler();
  const p = V(0, 0, 0), a = V(0, 0, 0), b = V(0, 0, 0);
  let n = 0, angle = 0;
  const put = (at: THREE.Vector3, k = 1) => { const s = Math.max(0.001, k); balls.setMatrixAt(n++, m4.makeScale(s, s, s).setPosition(at)); };
  const shake = (v: THREE.Vector3, i: number, t: number, by: number) => v.set(v.x + by * 0.6 * Math.sin(t * 2.3 + i * 1.7), v.y + by * Math.sin(t * 2.9 + i * 2.4), v.z + by * Math.sin(t * 2.6 + i * 4.1));

  /** Szczęki są otwarte na zewnątrz, a w chwili przerzutu przeskakują do środka. Każdy przerzut kosztuje okruch. */
  const pump = (c: number, filling: boolean) => pumps.forEach((s, j) => {
    const late = c - FIRST - j * BEAT * 0.25, turn = Math.floor((late + 0.3) / BEAT), busy = turn >= 0 && (!filling || turn < SHIFTS), q = late - turn * BEAT;
    const swing = busy ? ease(q / 0.12) * (1 - ease((q - 0.36) / 0.2)) : 0, flash = busy && q > 0 ? Math.exp(-q / 0.13) : 0;
    hinge.makeRotationZ(-0.24 + 0.48 * swing).setPosition(center.x, center.y, 0);
    for (const k of [0, 1]) {
      m4.copy(s.turn);
      if (k) m4.multiply(half);
      jaws.setMatrixAt(j * 2 + k, m4.multiply(hinge));
      jaws.setColorAt(j * 2 + k, tint.setScalar(1 + 1.1 * flash));
      const wait = mod(k * BEAT - late, BEAT * 2), due = Math.round((late + wait) / BEAT), seen = due >= 0 && due < SHIFTS ? 1.15 * ease((1.7 - wait) / 0.4) * ease(wait / 0.1) : 0;
      p.copy(s.at).add(a.set(-1 - 5 * wait, 3.6 + 5 * wait, s.side * (5.4 + 9 * wait)));
      crumbs.setMatrixAt(j * 2 + k, m4.compose(p, q4.setFromEuler(e3.set(wait * 3 + j, wait * 2, k)), size.setScalar(Math.max(0.001, seen))));
    }
  });

  /** Droga kulki przez pompę, `k` sekund od przerzutu: spod ściany do kanału, a potem na swoje miejsce w tłoku. */
  const pass = ({ home, from, s: { at, side } }: (typeof shifts)[number], i: number, k: number, t: number) => {
    a.copy(from).add(b.set(0, 2 * Math.sin(t * 0.6 + i * 2), side * 2 * Math.sin(t * 0.7 + i)));
    // Obok tamy nic nie może przed nią latać, więc po tej stronie kulki czekają tuż przy ścianie.
    if (film.act === 'rzeka' && side < 0) a.z = at.z + (a.z - at.z) * 0.28;
    b.copy(at).setX(ahead(1.2));
    if (k < -0.3) p.copy(a).lerp(b.setZ(at.z + side * 8.4), ease((k + 1.4) / 1.1));
    else if (k < 0) p.copy(b).setZ(at.z + side * (8.4 - 7.4 * ease((k + 0.3) / 0.3)));
    else if (k < 0.24) p.copy(b).setZ(at.z + side * (1 - 7 * ease(k / 0.24)));
    else p.copy(b).setZ(at.z - side * 6).lerp(home, ease((k - 0.24) / 0.8));
    return shake(p, i + 90, t, 0.35);
  };

  /** Kulka przy kole maszynki `m`; miejsce przy wejściu i wyjściu jest puste. */
  const ride = (m: Place, i: number) => {
    const beat = mod(angle / (TAU / 8), 1);
    let k = 1;
    if (i < 8) {
      const at = (i / 8) * TAU + 0.3 - angle - GATE;
      polar(3.3, at + GATE, 0, p);
      if (Math.abs(Math.atan2(Math.sin(at), Math.cos(at))) < 0.3) k = 0;
    } else if (i < 10) {
      const x = (beat + i - 8) / 2;
      polar(2.6, GATE - 1.4, -10, p).lerp(polar(3.4, GATE - 0.34, -5, a), ease(x * 1.6));
      if (x > 0.62) p.lerp(polar(3.3, GATE - 0.24, 0, b), ease((x - 0.62) / 0.38));
    } else {
      const x = (beat + i - 10) / 3;
      polar(3.3, GATE + 0.24, 0, p).lerp(polar(4.7, GATE + 0.5, 5, a), ease(x * 3));
      if (x > 0.33) p.lerp(polar(24, 1.5, 9, b), ease((x - 0.33) / 0.67));
      k = 1 - ease((x - 0.86) / 0.14);
    }
    p.applyQuaternion(m.turn).add(m.at);
    return k;
  };

  return {
    group, marks, cut,
    get on() { return on(); },
    /** Kąt kół obu maszynek na przekroju. */
    get angle() { return angle; },
    tick(clock: number, dt: number, inside: boolean) {
      deep = inside;
      if (!on()) return;
      // Napełnianie zaczyna się od opróżnienia, więc przejście z pełnego tłoku nie jest skokiem.
      const filling = film.act === 'pompy', c = filling ? (film.t + FILL - 0.6) % FILL : clock, full = filling ? 1 - ease((c - FILL + 0.6) / 0.5) : 1, round = SHIFTS * BEAT;
      time.value = clock;
      if (film.act === 'powrot') angle = hero.start + film.t * SPEED; else if (!filling) angle += SPEED * dt;
      river.tick(clock);
      pump(c, filling);
      n = 0;
      crowd.forEach((h, i) => {
        const k = filling ? ease((c - h.born) / 0.9) : 1;
        p.copy(h.at).y -= (1 - k) * 12;
        put(shake(p, i, clock, 0.5), k * full);
      });
      shifts.forEach((h, i) => {
        const k = filling ? c - h.first : mod(clock - h.first + 1.7, round) - 1.7, seen = filling ? full : ease((k + 1.7) / 0.3) * (1 - ease((k - round + 2.2) / 0.4));
        put(pass(h, i, k, clock), seen);
        if (filling && i === CHOSEN) { hero.ball.position.copy(p); hero.ball.scale.setScalar(Math.max(0.001, seen)); }
      });
      loose.forEach((h, i) => put(shake(p.copy(h), i, clock * 0.32, 4), film.act === 'rzeka' && h.z < -24 ? 0 : 1));
      for (const m of pair) for (let i = 0; i < RIDERS; i++) { const k = ride(m, i); put(p, filling ? 0 : k); }
      balls.instanceMatrix.needsUpdate = jaws.instanceMatrix.needsUpdate = jaws.instanceColor!.needsUpdate = crumbs.instanceMatrix.needsUpdate = true;
      if (film.act === 'powrot') hero.tick();
    },
  };
}
