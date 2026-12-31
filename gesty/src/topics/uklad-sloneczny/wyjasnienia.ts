import * as THREE from 'three';
import { fading, mark, rng, V } from '../../playground/objects/shapes';
import { veil } from '../matter';
import { comet, HEAT, ring, stream, WARM } from '../znaki';
import type { Flow } from './oplyw';
import { type PlanetId, spot } from './planety';
import { turnOf, wedge } from './przekroj';
import { lander, plane } from './rysunki';
import type { World } from './swiaty';

/**
 * Co „Podróż po planetach” pokazuje wprost na modelach: ile ciepła dociera i ile ucieka, rzeki Marsa, wnętrze Jowisza, rok Urana,
 * wiatr Neptuna i tarczę Ziemi. Żółte groty to zawsze światło ze Słońca, pomarańczowe to ciepło. Poza podróżą nic z tego nie widać.
 */
const ACTS = { calosc: '', cieplo: '', merkury: 'merkury', wenus: 'wenus', ziemia: 'ziemia', mars: 'mars', jowisz: 'jowisz', saturn: 'saturn', uran: 'uran', neptun: 'neptun', dom: 'ziemia' } as const;
export type TourAct = keyof typeof ACTS;
const LIGHT = '#ffdc82';
const step = THREE.MathUtils.smoothstep;

/** Płaszczyzna ekranu przy planecie: w stronę widza, w prawo i w górę, w osiach modelu. */
function screen(w: World) {
  const e = w.pose.view.clone().normalize(), right = V(0, 1, 0).cross(e).normalize(), up = e.clone().cross(right);
  /** Kierunek na tarczy pod kątem `deg` (0 to prawo, 90 góra), wychylony ku widzowi o `out`. */
  return { e, right, up, at: (deg: number, r: number, out = 0) => right.clone().multiplyScalar(Math.cos(deg * Math.PI / 180)).addScaledVector(up, Math.sin(deg * Math.PI / 180)).addScaledVector(e, out).normalize().multiplyScalar(r) };
}

/** Ciepło rozchodzi się od Słońca po całym układzie i słabnie: im dalej, tym chłodniejsza barwa. */
function warmth(time: { value: number }) {
  const m = veil(new THREE.RingGeometry(0.13, 1.4, 160, 1).rotateX(-Math.PI / 2), {
    add: true, side: THREE.DoubleSide, uniforms: { uTime: time },
    fragment: /* glsl */ `
      varying vec3 vAt;
      uniform float uTime, uFade;
      void main() {
        float d = length(vAt.xz), far = smoothstep(0.12, 1.15, d);
        vec3 c = mix(vec3(1.0, 0.36, 0.05), vec3(0.62, 0.26, 0.26), smoothstep(0.0, 0.42, far));
        c = mix(c, vec3(0.1, 0.24, 0.72), smoothstep(0.3, 0.95, far));
        float wave = 0.72 + 0.28 * sin(d * 44.0 - uTime * 2.6) * (1.0 - far);
        gl_FragColor = vec4(c * wave, mix(0.55, 0.2, far) * smoothstep(1.4, 1.12, d) * uFade);
      }`,
  });
  m.renderOrder = 1;
  return m;
}

/** Warstwa gazu dookoła planety, przesadnie gruba: najgęstsza na brzegu tarczy, z wyraźną górną granicą. */
function shell(r: number, color: string, power: number) {
  const m = veil(new THREE.SphereGeometry(r, 96, 64), {
    uniforms: { uR: { value: r }, uPower: { value: power }, uColor: { value: new THREE.Color(color) } },
    vertex: 'varying vec3 vAt, vEye; void main() { vAt = position; vEye = (inverse(modelViewMatrix) * vec4(0.0, 0.0, 0.0, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragment: /* glsl */ `
      varying vec3 vAt, vEye;
      uniform vec3 uColor;
      uniform float uR, uFade, uPower;
      void main() {
        vec3 ray = normalize(vAt - vEye);
        float b = length(vEye - ray * dot(vEye, ray)), full = sqrt(uR * uR - 1.0);
        float deep = sqrt(max(0.0, uR * uR - b * b)), way = b < 1.0 ? (deep - sqrt(max(0.0, 1.0 - b * b))) / full : deep / full;
        gl_FragColor = vec4(uColor, (uPower * way + 0.34 * smoothstep(uR - 0.025, uR - 0.004, b)) * uFade);
      }`,
  });
  m.renderOrder = 3;
  return m;
}

/** Wnętrze Jowisza: gaz, w którym drobinki są coraz bliżej siebie, i nigdzie nie ma powierzchni. */
function depth(w: World, time: { value: number }) {
  const cut = wedge(w, /* glsl */ `
    void main() {
      float r = length(vAt.xy * vec2(1.0, 1.07)), f = noise3(vec3(vAt.xy * 6.0, 2.0)) + 0.5 * noise3(vec3(vAt.xy * 17.0, 5.0));
      vec3 c = mix(vec3(0.15, 0.045, 0.02), vec3(0.4, 0.23, 0.125), smoothstep(0.1, 1.0, r)) * (1.0 + 0.14 * f);
      c += vec3(0.95, 0.36, 0.09) * 0.4 * exp(-r * 4.2);
      gl_FragColor = vec4(mix(c, vec3(0.62, 0.47, 0.32), smoothstep(0.93, 1.0, r)), uFade);
    }`, time, { flat: 0.935, aside: 0.52, wide: 0.66 });
  const r = rng(17), count = 1500;
  for (const face of cut.faces) {
    const at = new Float32Array(count * 3), look = new Float32Array(count * 2);
    for (let i = 0; i < count; i++) {
      // Gęstość rośnie ku środkowi kilkadziesiąt razy.
      let q = 0, a = 0;
      do { q = Math.sqrt(r()); a = (r() - 0.5) * Math.PI; } while (r() > Math.exp(-4.1 * q));
      at.set([q * 0.975 * Math.cos(a), q * 0.975 * 0.935 * Math.sin(a), 0], i * 3);
      look.set([r(), q], i * 2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(at, 3));
    g.setAttribute('look', new THREE.BufferAttribute(look, 2));
    const dots = new THREE.Points(g, new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, uniforms: { uFade: { value: 1 }, uTime: { value: 0 }, uReveal: { value: 1 }, uGlow: { value: 0 }, uPixel: { value: 15 } },
      vertexShader: /* glsl */ `
        attribute vec2 look;
        uniform float uTime, uPixel;
        varying float vQ;
        void main() {
          vQ = look.y;
          vec3 p = position + 0.012 * vec3(sin(uTime * 1.6 + look.x * 90.0), cos(uTime * 1.9 + look.x * 70.0), 0.0);
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          gl_Position = projectionMatrix * mv;
          gl_Position.z -= 0.0008 * gl_Position.w;
          gl_PointSize = clamp(68.5 * uPixel * length(modelMatrix[0].xyz) * mix(0.013, 0.021, look.y) / -mv.z, 1.5, 24.0);
        }`,
      fragmentShader: 'varying float vQ; uniform float uFade; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(mix(vec3(1.0, 0.68, 0.36), vec3(1.0, 0.9, 0.74), vQ), smoothstep(1.0, 0.7, d) * 0.8 * uFade); }',
    }));
    dots.userData.untouchable = true;
    dots.renderOrder = 2;
    face.add(dots);
  }
  return cut;
}

/** `tour.on`: trwa podróż, więc rysunki pomocnicze, o których żaden krok nie mówi, są schowane. */
export function guide(near: Record<PlanetId, World>, home: THREE.Object3D, shield: Flow, saturn: { plate: THREE.Object3D; boulder: THREE.Object3D }, time: { value: number }, tour: { on: boolean }) {
  let act: TourAct | null = null, began = 0, landed = false, now = 0, eastward = 0;
  /** Część jednego kroku: poza nim jej nie widać. */
  const part = (name: TourAct, parent: THREE.Object3D, ...list: THREE.Object3D[]) => {
    const g = fading(new THREE.Group(), () => (act === name ? 1 : 0));
    g.add(...list);
    parent.add(g);
    return g;
  };
  const heat = (id: PlanetId) => near[id].planet.mesh.material.uniforms.uHeat.value as THREE.Vector3;
  const lightOf = (w: World, list: [number, number][], long = 0.95, width = 0.022) => {
    const p = V(0, 1, 0).addScaledVector(w.lit, -w.lit.y).normalize(), q = w.lit.clone().cross(p);
    return list.map(([a, b]) => { const end = w.lit.clone().addScaledVector(p, a).addScaledVector(q, b).normalize().multiplyScalar(1.03); return stream([end.clone().addScaledVector(w.lit, long), end], { color: LIGHT, width, time, speed: 1.5 }); });
  };
  for (const id of ['merkury', 'wenus', 'ziemia'] as const) near[id].light(-1);

  // --- Merkury: ciepło ucieka z nocnej strony, bo nic go nie trzyma ---
  const mercury = screen(near.merkury);
  part('merkury', near.merkury.around, ...lightOf(near.merkury, [[0.55, 0], [0, 0.1], [-0.55, 0]]),
    ...[52, 20, -14, -48].map((deg) => stream([mercury.at(deg, 1.02, 0.3), mercury.at(deg, 1.62, 0.08)], { color: HEAT, width: 0.024, time, speed: 1 })));

  // --- Wenus: gruba warstwa gazu przepuszcza światło, a ciepło oddaje z powrotem ---
  const venus = screen(near.wenus), gas = shell(1.17, '#e2bd7e', 0.4);
  /** Droga ciepła, które raz po raz wraca do gruntu: skoki po `wide` stopni i na wysokość `rise`. */
  const hops = (s: ReturnType<typeof screen>, from: number, count: number, wide: number, rise: number) => stream(
    Array.from({ length: count * 6 + 1 }, (_, i) => s.at(from + (i / 6) * wide, 1.025 + rise * Math.abs(Math.sin((Math.PI * i) / 6)), 0.12)), { color: HEAT, width: 0.02, time, speed: 1.1 });
  part('wenus', near.wenus.around, gas, ...lightOf(near.wenus, [[0.5, -0.1], [0, 0.1], [-0.5, -0.1]], 1.05), ...[96, 24, -48].map((deg) => hops(venus, deg, 4, -15, 0.115)), hops(venus, 236, 3, -15, 0.115));

  // --- Ziemia: część ciepła wraca, a część ucieka ---
  const earth = screen(near.ziemia);
  part('ziemia', near.ziemia.around, shell(1.115, '#6fa8ff', 0.3), ...lightOf(near.ziemia, [[0.5, 0], [0, 0.1], [-0.5, 0]]), hops(earth, 74, 2, -15, 0.075), hops(earth, -24, 2, -15, 0.075),
    ...[34, -4].map((deg) => stream([earth.at(deg, 1.03, 0.2), earth.at(deg, 1.5, 0.05)], { color: HEAT, width: 0.02, time, speed: 0.9 })));

  // --- Jowisz: lądownik spada w coraz gęstszy gaz ---
  const jove = near.jowisz, deep = depth(jove, time), probe = lander(), crushed = ring(0.2, WARM, time), fall = turnOf(jove.front + 0.74).multiplyScalar(0.86).setY(0.5).normalize();
  probe.quaternion.setFromUnitVectors(V(0, 1, 0), fall);
  part('jowisz', jove.planet.holder, probe, crushed);
  const probeAt = mark(jove.planet.holder, fall), bottom = mark(jove.planet.holder, turnOf(jove.front + 1.18).multiplyScalar(0.34).setY(-0.18));

  // --- Uran: Słońce oświetla raz jeden biegun, raz drugi ---
  const uran = near.uran, axis = V(0, 1, 0).applyQuaternion(uran.planet.holder.quaternion), front = screen(uran).e.addScaledVector(axis, -screen(uran).e.dot(axis)).normalize();
  const beams = [-0.42, 0, 0.42].map((x) => stream([V(x, 1.95, 0), V(x, 1.12, 0)], { color: LIGHT, width: 0.022, time, speed: 1.5 }));
  const sunbeam = part('uran', uran.around, ...beams), back = uran.planet.holder.quaternion.clone().invert(), flip = V(0, 1, 0);

  // --- Neptun: podmuch wiatru i samolot na wyścigi, w prawdziwej proporcji prędkości ---
  const nep = near.neptun, SPAN = 1.18, lane = (lat: number, r: number) => (u: number, out: THREE.Vector3) => out.copy(spot(THREE.MathUtils.radToDeg(nep.front + SPAN - 2 * SPAN * u), lat, r));
  const arc = (lat: number, r = 1.035) => { const f = lane(lat, r); return Array.from({ length: 25 }, (_, i) => f(i / 24, V(0, 0, 0))); };
  const gusts = [[-1.5, 0.034, 0], [2.2, 0.02, 0.04], [-5, 0.018, 0.07], [0.6, 0.014, 0.12]].map(([lat, width, late]) => Object.assign(comet(arc(lat), { color: '#d8ecff', width, tail: 0.42 }), { late }));
  const jet = plane(), jetLane = lane(24, 1.05), jetAt = new THREE.Group(), gustAt = mark(nep.near, V(0, 0, 1));
  jet.scale.setScalar(0.2);
  jetAt.add(jet);
  part('neptun', nep.near, ...gusts, jetAt);
  const star = veil(new THREE.PlaneGeometry(2, 2), {
    add: true, vertex: 'varying vec2 vP; void main() { vP = position.xy; vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); mv.xy += position.xy * 0.34 * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }',
    fragment: 'varying vec2 vP; uniform float uFade; void main() { float d = length(vP); vec2 q = abs(vP); float ray = exp(-min(q.x, q.y) * 60.0) * exp(-max(q.x, q.y) * 5.0); gl_FragColor = vec4(vec3(1.0, 0.93, 0.8) * (3.0 * smoothstep(0.075, 0.03, d) + 0.55 * exp(-d * 9.0) + 0.5 * ray) * smoothstep(1.0, 0.7, d), uFade); }',
  }), nepView = screen(nep);
  star.position.copy(nepView.at(134, 1.62));
  part('neptun', nep.around, star);

  const marks = {
    hot: mark(near.merkury.around, V(0, 0, 1)), night: mark(near.merkury.around, V(0, 0, 1)), venusDay: mark(near.wenus.around, V(0, 0, 1)), venusNight: mark(near.wenus.around, V(0, 0, 1)),
    gas: mark(near.wenus.around, venus.at(118, 1.12)), escape: mark(near.merkury.around, mercury.at(20, 1.36, 0.14)), stays: mark(near.ziemia.around, earth.at(60, 1.08, 0.12)), leaves: mark(near.ziemia.around, earth.at(-4, 1.34, 0.1)),
    sea: mark(near.ziemia.planet.spin, spot(-24, 4)), river: mark(near.mars.planet.spin, spot(-42, 31)), ice: mark(near.mars.planet.spin, spot(-80, 84)),
    probe: probeAt, bottom, north: mark(uran.near, V(0, 1, 0)), south: mark(uran.near, V(0, -1, 0)), jet: jetAt, gust: gustAt, star, nose: shield.nose,
  };
  for (const [m, w, k] of [[marks.hot, near.merkury, 1], [marks.night, near.merkury, -1], [marks.venusDay, near.wenus, 1], [marks.venusNight, near.wenus, -1]] as const) {
    const s = screen(w), flat = w.lit.clone().addScaledVector(s.e, -w.lit.dot(s.e)).normalize();
    m.position.copy(s.e).multiplyScalar(0.62).addScaledVector(flat, k * 0.72).addScaledVector(s.up, -0.18).normalize();
  }
  /** Na całym układzie: gdzie jest gorąco, a gdzie zimno. */
  const disc = fading(warmth(time), () => (act === 'cieplo' ? 1 : 0)), warm = mark(disc, V(-0.2, 0, 0.06)), cold = mark(disc, V(0.98, 0, 0.56)), marsAir = near.mars.sky!.material as THREE.ShaderMaterial;

  /** Rok Urana w skrócie: dzień na jednym biegunie, obrót o pół drogi dookoła Słońca, dzień na drugim. */
  const year = () => { const t = now % 13; return { turn: step(t, 3, 8.4), dim: Math.max(step(t, 12.3, 12.9), now < 13 ? 0 : 1 - step(t, 0, 0.5)) }; };
  /** Mars: najpierw mokry, potem wysycha i zostaje taki, jak dziś. */
  const wet = () => { const t = now % 16; return (1 - step(t, 4.2, 9)) * (now < 16 ? 1 : step(t, 0, 1.2)); };

  return {
    disc, marks: { ...marks, ...saturn, warm, cold },
    get act() { return act; },
    get on() { return act !== null; },
    /** Ile sekund trwa krok, licząc od chwili, gdy kamera dolatuje. */
    get now() { return now; },
    get wet() { return wet() > 0.5; },
    get flipped() { return year().turn > 0.5; },
    /** O ile dalej na wschód ustawić planetę: na Marsie rzeki są za krawędzią zwykłego widoku. */
    lean(id: PlanetId) { return id === 'mars' ? eastward : 0; },
    play(name: TourAct | null) {
      act = name;
      tour.on = name !== null;
      began = time.value;
      landed = false;
      now = 0;
      if (name === 'dom') shield.show.value = 0;
    },
    /** `chosen` i `level`: gdzie jest widz; czas kroku rusza dopiero na miejscu. */
    tick(t: number, dt: number, chosen: string, level: number) {
      const place = act ? ACTS[act] : '';
      if (!landed && act && (place ? chosen === place && level > 1.96 : level < 1.04)) { landed = true; began = t; }
      now = landed ? t - began : 0;
      const come = (from: number, long = 1.4) => step(now, from, from + long), u = (id: PlanetId) => near[id].planet.mesh.material.uniforms;
      heat('merkury').set(0.95, 0.02, act === 'merkury' ? 0.86 * come(0.4) : 0);
      heat('wenus').set(1, 0.97, act === 'wenus' ? 0.62 * come(1.6) : 0);
      u('wenus').uBare.value = act === 'wenus' ? come(0.1, 1.8) : 0;
      eastward += ((act === 'mars' ? 0.72 : 0) - eastward) * (1 - Math.exp(-dt * 1.6));
      const water = act === 'mars' ? wet() : 0;
      u('mars').uWet.value = water;
      marsAir.uniforms.uThick.value = 0.008 + 0.008 * water;
      marsAir.uniforms.uPower.value = 0.4 + 0.5 * water;
      (marsAir.uniforms.uColor.value as THREE.Color).set('#e8a878').lerp(SKY, water * 0.8);
      deep.set(act === 'jowisz' ? come(0.3, 1.8) : 0);
      if (act === 'jowisz') {
        const run = Math.max(0, now - 1.8) % 8, down = step(run, 0, 6) * 0.35 + 0.65 * (run / 6), r = 1.62 - 0.98 * Math.min(1, down), squash = step(run, 5.6, 6.1);
        probeAt.position.copy(fall).multiplyScalar(r + 0.05);
        probe.position.copy(fall).multiplyScalar(r);
        const size = 0.17 * (now < 1.8 ? 0 : 1) * (1 - step(run, 6.3, 6.9));
        probe.scale.set(size * (1 + 0.5 * squash), size * (1 - 0.8 * squash), size * (1 + 0.5 * squash));
        crushed.position.copy(probe.position);
        crushed.material.uniforms.uR.value = 0.001 + 0.2 * step(run, 5.7, 6.4) * (1 - step(run, 6.4, 6.9));
      }
      if (act === 'uran') {
        const { turn, dim } = year(), a = THREE.MathUtils.degToRad(10 + 160 * turn);
        uran.lit.copy(axis).multiplyScalar(Math.cos(a)).addScaledVector(front, Math.sin(a)).normalize();
        uran.lean.copy(uran.lit).applyQuaternion(back);
        sunbeam.quaternion.setFromUnitVectors(flip, uran.lit);
        u('uran').uLamp.value = 1 - 0.9 * dim;
      }
      if (act === 'neptun') {
        const run = Math.max(0, now - 0.4) % 6.4, wind = run / 2.4;
        // Podmuch zostaje na mecie, a samolot jest wtedy dopiero w połowie drogi.
        for (const g of gusts) g.head.value = Math.min(0.98 - g.late * 0.5, wind - g.late) + (run > 5.6 ? run - 5.6 : 0);
        lane(-1.5, 1.05)(Math.min(0.96, wind), gustAt.position);
        const x = Math.min(1, wind * (900 / 2100)), hide = step(run, 5.6, 6.2) + 1 - step(run, 0, 0.4);
        jetLane(0.06 + x * 0.9, jetAt.position);
        // Samolot leży płasko na niebie planety, dziobem w stronę lotu.
        jetLane(0.07 + x * 0.9, FWD).sub(jetAt.position).normalize();
        OUT.copy(jetAt.position).normalize();
        jetAt.quaternion.setFromRotationMatrix(BASIS.makeBasis(FWD, SIDE.crossVectors(OUT, FWD), OUT));
        jet.scale.setScalar(0.2 * Math.max(0.001, 1 - hide));
      }
      if (act === 'dom') {
        shield.group.position.copy(home.position);
        shield.group.scale.setScalar(home.scale.x * 0.84);
        shield.show.value += (1 - shield.show.value) * (1 - Math.exp(-dt * 1.1));
        shield.clock.value = -1;
        shield.guard.value = 1;
        shield.press.value = shield.faint.value = shield.open.value = shield.strip.value = 0;
      }
    },
  };
}
export type Guide = ReturnType<typeof guide>;
const SKY = new THREE.Color('#9cc4ff'), FWD = V(0, 0, 0), OUT = V(0, 0, 0), SIDE = V(0, 0, 0), BASIS = new THREE.Matrix4();
