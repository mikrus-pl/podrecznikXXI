import * as THREE from 'three';
import { fading, mark, V } from '../../playground/objects/shapes';
import { veil } from '../matter';
import { COLD, ring, sign, WARM } from '../znaki';
import { type Film, LOOP, RIGHT, UP } from './pokaz';

/** Rzeczy, które widać tylko w pokazie: zgadywanka z kropkami, stadion, ziarenka na gumkach i licznik ciężaru. */
const smooth = THREE.MathUtils.smoothstep;

/**
 * Gdzie pokaże się drobina? Najpierw ktoś zgaduje (kółko ze znakiem zapytania), a potem kropka zapala się zupełnie gdzie indziej.
 * Ostatnie kropki zostają, więc widać, że nie układają się w żadną drogę.
 */
export function hunt(spots: THREE.Vector3[], guesses: THREE.Vector3[], film: Film) {
  const EVERY = 2.1, n = spots.length, beat = { value: 0 }, still = { value: 0 }, wave = { value: 0 }, group = new THREE.Group();
  const quad = new THREE.PlaneGeometry(2, 2), g = new THREE.InstancedBufferGeometry();
  g.setIndex(quad.index);
  g.setAttribute('position', quad.attributes.position);
  g.setAttribute('spot', new THREE.InstancedBufferAttribute(new Float32Array(spots.flatMap((p, i) => [p.x, p.y, p.z, i])), 4));
  g.instanceCount = n;
  const dots = veil(g, {
    add: true, uniforms: { uBeat: beat },
    vertex: /* glsl */ `
      attribute vec4 spot;
      uniform float uBeat;
      varying vec2 vP; varying float vLight, vNew;
      void main() {
        float age = uBeat < spot.w ? -1.0 : mod(uBeat - spot.w, ${n.toFixed(1)});
        vNew = age < 0.0 ? 0.0 : exp(-age * 3.0);
        vLight = age < 0.0 ? 0.0 : smoothstep(0.0, 0.05, age) * mix(1.0, 0.5, smoothstep(0.6, 2.0, age)) * smoothstep(${(n - 1.2).toFixed(1)}, ${(n - 2.6).toFixed(1)}, age);
        vP = position.xy;
        vec4 mv = modelViewMatrix * vec4(spot.xyz, 1.0);
        mv.xy += position.xy * (0.075 + 0.05 * vNew);
        gl_Position = projectionMatrix * mv;
      }`,
    fragment: /* glsl */ `
      varying vec2 vP; varying float vLight, vNew;
      uniform float uFade;
      void main() {
        float d = length(vP), px = fwidth(d);
        if (d > 1.0) discard;
        float ball = smoothstep(0.42 + px, 0.42 - px, d), halo = (1.0 - d) * (1.0 - d);
        gl_FragColor = vec4(mix(vec3(0.42, 0.82, 0.95), vec3(1.0, 0.95, 0.85), 0.35 + 0.6 * vNew) * (ball + halo * (0.35 + vNew)), vLight * uFade);
      }`,
  });
  dots.frustumCulled = false;
  // `uTime` i `uPulse` kółka: jedno okrążenie to jedna kropka.
  const hit = ring(0.17, WARM, wave, { pulse: 1 }), guess = ring(0.085, COLD, still), here = sign('tu!', 0.085, { plate: WARM }), what = sign('?', 0.1, { color: COLD });
  let shown = 0, asked = 0;
  for (const o of [hit, here]) fading(o, () => shown);
  for (const o of [guess, what]) fading(o, () => asked);
  group.add(dots, hit, guess, here, what);
  return {
    group,
    tick() {
      if (film.act !== 'drobiny') return;
      // Na początku widać już trzy kropki.
      beat.value = 2.55 + film.sec / EVERY;
      const k = Math.floor(beat.value), f = beat.value - k;
      wave.value = Math.min(0.999, f * 2.2);
      shown = smooth(f, 0, 0.05) * (1 - smooth(f, 0.46, 0.54));
      // Chybione miejsce blednie, ale jeszcze chwilę je widać obok trafionego.
      asked = f < 0.5 ? (1 - 0.6 * smooth(f, 0, 0.08)) * (1 - smooth(f, 0.4, 0.5)) : smooth(f, 0.56, 0.66);
      hit.position.copy(spots[k % n]);
      here.position.copy(spots[k % n]).addScaledVector(UP, 0.135);
      guess.position.copy(guesses[(f < 0.5 ? k + n - 1 : k) % n]);
      what.position.copy(guess.position);
    },
  };
}

/** Stadion wielkości chmury, narysowany samymi liniami: trybuny i boisko. Leży poziomo, środek boiska wypada w jądrze. */
export function stadium() {
  const group = new THREE.Group(), n = 160, m = 10, pos: number[] = [], uv: number[] = [], index: number[] = [];
  const edge = (a: number, x: number, z: number) => ((Math.abs(Math.cos(a)) / x) ** 3 + (Math.abs(Math.sin(a)) / z) ** 3) ** (-1 / 3);
  for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) {
    const a = (i / n) * Math.PI * 2, v = j / m, r = edge(a, 0.74, 0.54) * (1 - v) + edge(a, 1.24, 1.04) * v;
    pos.push(Math.cos(a) * r, 0.03 + 0.34 * v ** 1.25, Math.sin(a) * r);
    uv.push(i / n, v);
    if (i < n && j < m) { const o = i * (m + 1) + j, q = o + m + 1; index.push(o, q, o + 1, q, q + 1, o + 1); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  const paint = { uColor: { value: new THREE.Color(COLD) } }, line = `
    // Z bliska linia nie grubieje dalej: w locie na środek boiska zasłoniłaby cały ekran.
    float line(float d, float w) { float px = max(1e-6, fwidth(d)); w = min(w, 2.5 * px); return smoothstep(w + px, w, abs(d)); }
    // Co 1 powtarza się kreska; grubość piksela trzeba wziąć sprzed zawinięcia, bo inaczej linie są postrzępione.
    float lines(float x, float w) { float px = max(1e-6, fwidth(x)); return smoothstep(w + px, w, abs(fract(x) - 0.5)); }`;
  const stands = veil(g, {
    add: true, side: THREE.DoubleSide, uniforms: paint,
    vertex: 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragment: /* glsl */ `
      varying vec2 vU; uniform vec3 uColor; uniform float uFade; ${line}
      void main() {
        float rows = lines(vU.y * 9.0, 0.05), gates = lines(vU.x * 36.0, 0.018), rim = line(vU.y - 1.0, 0.03) + line(vU.y, 0.03);
        gl_FragColor = vec4(uColor, (0.05 + 0.24 * rows + 0.2 * gates + 0.8 * rim) * uFade);
      }`,
  });
  // Boisko 105 × 68 m; `q` jest w metrach od środka.
  const pitch = veil(new THREE.PlaneGeometry(1.2, 0.8).rotateX(-Math.PI / 2), {
    add: true, side: THREE.DoubleSide, uniforms: paint,
    fragment: /* glsl */ `
      varying vec3 vAt; uniform vec3 uColor; uniform float uFade; ${line}
      float box(vec2 p, vec2 b) { vec2 d = abs(p) - b; return max(d.x, d.y); }
      void main() {
        vec2 q = vAt.xz * 96.0, s = vec2(abs(q.x) - 52.5, q.y);
        float inside = step(box(q, vec2(52.8, 34.3)), 0.0), w = 0.22;
        float a = line(box(q, vec2(52.5, 34.0)), w) + inside * (line(q.x, w) + line(length(q) - 9.15, w) + line(box(s, vec2(16.5, 20.15)), w) + line(box(s, vec2(5.5, 9.16)), w));
        gl_FragColor = vec4(mix(uColor, vec3(1.0), 0.5), (min(1.0, a) * 0.85 + inside * 0.05) * uFade);
      }`,
  });
  stands.renderOrder = pitch.renderOrder = 4;
  group.add(stands, pitch);
  return { group, rim: mark(group, V(1.18, 0.37, 0.25)) };
}

/**
 * Trzy ziarenka na gumkach, w jednostkach promienia kulki i przodem do widza. Luźna gumka jest gruba, a naciągnięta cienka i jasna.
 * Dwa zapasowe ziarenka powstają, gdy gumka pęknie: jedno zostaje w kulce, drugie odlatuje z tym wyrwanym.
 * Dookoła jest licznik ciężaru: sto kresek, z których jedna to ziarenka, a reszta to energia.
 */
export function grains(film: Film) {
  const group = new THREE.Group(), pearls = fading(new THREE.Group(), () => Math.min(1, film.on.plain + film.on.gauge));
  const dim = { value: 1 }, heat = { value: 1 }, warm = { value: 0 }, wave = { value: 0 }, lit = { value: 100 };
  const balls = [0, 1, 2, 3, 4].map((i) => veil(new THREE.SphereGeometry(0.115, 40, 28), {
    uniforms: { uDim: dim, uWarm: i > 2 ? warm : { value: 0 } },
    fragment: /* glsl */ `
      varying vec3 vN, vV; uniform float uFade, uDim, uWarm;
      void main() {
        vec3 n = normalize(vN), v = normalize(vV), l = vec3(-0.45, 0.65, 0.61); float f = max(0.0, dot(n, v));
        vec3 c = mix(vec3(0.16, 0.17, 0.24), vec3(0.8, 0.8, 0.78), smoothstep(-0.35, 0.95, dot(n, l))) + vec3(0.6, 0.3, 0.12) * pow(1.0 - f, 3.0) + 0.5 * pow(max(0.0, dot(reflect(-l, n), v)), 40.0);
        // Nowe ziarenko świeci jeszcze energią, z której powstało.
        c = mix(c, vec3(1.25, 0.62, 0.16) * (0.45 + 0.75 * f), uWarm);
        gl_FragColor = vec4(c * uDim, uFade * smoothstep(0.0, 0.22, f));
      }`,
  }));
  const bands = [0, 1, 2, 3].map(() => veil(new THREE.CylinderGeometry(1, 1, 1, 20, 40, true).translate(0, 0.5, 0), {
    uniforms: { uLong: { value: 1 }, uTight: { value: 0 }, uTime: { value: 0 }, uHeat: heat },
    vertex: /* glsl */ `
      uniform float uLong, uTight, uTime;
      varying vec3 vN, vV;
      void main() {
        // Guma: rozciągnięta robi się cienka w środku, a przy końcach zostaje grubsza.
        float y = position.y, end = 2.0 * y - 1.0, r = mix(0.05, 0.016 + 0.024 * end * end * end * end, uTight), sway = (1.0 - uTight) * 0.016 * sin(3.1415927 * y);
        vec3 p = vec3(position.x * r + sway * sin(y * 9.0 + uTime * 2.2), y * uLong, position.z * r + sway * cos(y * 7.0 - uTime * 1.7));
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        vN = normalMatrix * vec3(normal.x, 0.0, normal.z); vV = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,
    fragment: /* glsl */ `
      varying vec3 vN, vV; uniform float uFade, uTight, uHeat;
      void main() {
        float f = abs(dot(normalize(vN), normalize(vV)));
        vec3 c = mix(vec3(0.75, 0.2, 0.03), vec3(1.0, 0.5, 0.12), f) + vec3(0.9, 0.75, 0.45) * pow(f, 6.0) * (0.25 + 1.1 * uTight);
        gl_FragColor = vec4(c * uHeat, uFade * smoothstep(0.0, 0.3, f));
      }`,
  }));
  const dial = fading(veil(new THREE.PlaneGeometry(2, 2), {
    uniforms: { uLit: lit },
    vertex: 'varying vec2 vP; void main() { vP = position.xy; vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); mv.xy += position.xy * 1.3 * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }',
    fragment: /* glsl */ `
      varying vec2 vP; uniform float uFade, uLit;
      void main() {
        float r = length(vP), at = fract(atan(vP.x, vP.y) / 6.2831853 + 1.0) * 100.0, k = floor(at), px = fwidth(r) * 1.2, side = abs(at - k - 0.5) / 100.0 * 6.2831853 * r;
        float bar = smoothstep(0.02 + px, 0.02, side) * smoothstep(0.985 + px, 0.985, r) * smoothstep(0.915 - px, 0.915, r), on = clamp(uLit - k, 0.0, 1.0);
        vec3 c = k < 0.5 ? vec3(0.95, 0.97, 1.0) : vec3(0.95, 0.4, 0.07);
        gl_FragColor = vec4(mix(vec3(0.5), c, on), bar * mix(0.16, 1.0, on) * uFade);
      }`,
  }), () => film.on.gauge);
  // Czy gumka pękła, jak mocno widać odlatującą parę i cyfrę na wyrwanym ziarenku.
  let torn = false, pair = 1, second = 1;
  const digits = [1, 2, 3].map((k) => fading(sign(String(k), 0.14, { color: '#10131a' }), () => film.on.plain * (k === 2 ? second : 1)));
  const snap = fading(ring(0.42, WARM, wave, { pulse: 1 }), () => (wave.value > 0 && wave.value < 1 ? 1 : 0));
  fading(balls[1], () => pair);
  fading(balls[3], () => (torn ? 1 : 0));
  for (const o of [balls[4], bands[3]]) fading(o, () => (torn ? pair : 0));
  for (const [order, list] of [[3, bands], [4, balls], [5, digits], [6, [dial]]] as const) for (const o of list) { o.renderOrder = order; o.frustumCulled = false; }
  pearls.add(...bands, ...balls, ...digits, snap);
  group.add(pearls, dial);

  const REST = 0.38, OFF = 3, up = V(0, 1, 0), dir = V(0, 0, 0), hub = V(0, 0, 0), far = [REST, REST, REST], tight = [0, 0, 0];
  /** Płynie bez przerwy, także przy zmianie kroku. */
  let time = 0;
  /** Ziarenko na promieniu `far`; pierwsze jest u góry, następne zgodnie z ruchem wskazówek zegara. */
  const put = (o: THREE.Object3D, i: number, radius: number) => {
    const turn = Math.PI * (0.5 - i * (2 / 3)) + 0.14 * Math.sin(time * 0.35);
    o.position.set(0, 0, 0).addScaledVector(RIGHT, Math.cos(turn) * radius).addScaledVector(UP, Math.sin(turn) * radius);
  };
  const link = (i: number, from: THREE.Vector3, to: THREE.Vector3, pull: number) => {
    // Gumka zaczyna się tuż za węzłem, więc trzy końce schodzą się bez szpary.
    const long = Math.max(1e-6, dir.copy(to).sub(from).length()), u = bands[i].material.uniforms;
    bands[i].quaternion.setFromUnitVectors(up, dir.divideScalar(long));
    bands[i].position.copy(from).addScaledVector(dir, -0.03);
    u.uLong.value = long + 0.03;
    u.uTight.value = pull;
    u.uTime.value = time;
  };
  const band = mark(group, V(0, 0, 0));
  return {
    group, band, fresh: balls[4], torn: () => torn,
    tick() {
      const { act, sec, dt, on } = film, turn = sec / 2.8, f = (turn % 1) * 2.8, ease = 1 - Math.exp(-dt * 14);
      time += dt;
      dim.value = 1 - 0.55 * on.gauge;
      heat.value = 1 + on.gauge * (0.7 + 0.25 * Math.sin(time * 2));
      if (act === 'waga') lit.value = 1 + 99 * smooth(sec, 1.6, 5);
      // Wyrywanie: gumka pęka w chwili OFF. Pod koniec powtórki para znika, a nowe ziarenko w kulce zostaje i dostaje jej numer.
      let c = act === 'wyrwanie' ? sec % LOOP : 0;
      pair = 1 - smooth(c, 9.1, 9.5);
      second = c > 9.5 ? smooth(c, 9.5, 9.9) : pair;
      if (c > 9.5) { if (torn) far[1] = REST; c = 0; pair = 1; }
      torn = c > OFF;
      warm.value = pair * (0.6 + 0.4 * Math.exp(-Math.max(0, c - OFF)));
      wave.value = Math.max(0, Math.min(1, (c - OFF) / 0.8));
      const out = 0.95 * smooth(c, 0.4, OFF) + 0.3 * smooth(c, OFF, 8), back = smooth(c, OFF, OFF + 0.45);
      for (let i = 0; i < 3; i++) {
        // Ziarenka po kolei próbują uciec i wracają.
        const flee = act === 'ziarenka' && Math.floor(turn) % 3 === i ? smooth(f, 0.1, 1.1) * (1 - smooth(f, 2.1, 2.4)) : 0;
        const pull = i === 1 && c > 0 ? smooth(c, 0.4, 2.2) * (1 - back) : flee;
        // Po zmianie kroku dojeżdżają na miejsce, zamiast skakać.
        far[i] += (REST + 0.44 * flee + (i === 1 ? out : 0) - far[i]) * ease;
        tight[i] += (pull - tight[i]) * ease;
        put(balls[i], i, far[i]);
        digits[i].position.copy(balls[i].position);
      }
      put(balls[3], 1, 0.74 + (REST - 0.74) * back);
      put(balls[4], 1, 0.82 + (far[1] - 0.27 - 0.82) * back);
      put(snap, 1, 0.78);
      // Węzeł leży pośrodku trzech ziarenek, które są w kulce.
      hub.copy(balls[1].position);
      if (torn) hub.lerp(balls[3].position, smooth(c, OFF, OFF + 0.2));
      hub.add(balls[0].position).add(balls[2].position).multiplyScalar(1 / 3);
      for (let i = 0; i < 3; i++) link(i, hub, balls[i === 1 && torn ? 3 : i].position, tight[i]);
      link(3, balls[4].position, balls[1].position, 0);
      band.position.copy(hub).lerp(balls[0].position, 0.5);
    },
  };
}
