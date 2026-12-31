import * as THREE from 'three';
import { between, fading, glow, mark, V } from '../../playground/objects/shapes';
import { matter, veil } from '../matter';
import { dye, pipe, weld } from '../mesh';
import { COLD, ghost, ring, sign, stream, WARM } from '../znaki';
import { tree } from './drzewo';
import { type BallState, CROSS, type Fan, IRIS, SHELL } from './galka';
import { brain, CABLE, head } from './glowa';
import type { Act, Scene } from './pokaz';

/**
 * Rzeczy, które w pokazie stają obok oka: drzewo i Słońce, ołówek, dzień i noc, obraz na dnie oka, a na końcu głowa z mózgiem.
 * Współrzędne są te same co w gałce. Skala jest umowna: naprawdę drzewo stoi daleko i jest setki razy większe od oka.
 */
type Vec = THREE.Vector3;
const { min, max, abs, sqrt } = Math;
const ease = (x: number) => { const t = min(1, max(0, x)); return t * t * (3 - 2 * t); };

/** Co widać w której scenie. */
type Part = 'tree' | 'whole' | 'ask' | 'sun' | 'sky' | 'pencil' | 'picture' | 'head';
const CAST: Partial<Record<Scene, Part[]>> = {
  pytanie: ['tree', 'whole', 'ask'], odbicie: ['tree', 'whole', 'sun'], dziura: ['whole'], zaslonka: ['sky'], lupa: ['tree'], ostrosc: ['tree', 'pencil'], obraz: ['tree', 'picture'],
  // Kamera wlatuje w obraz, więc musi on zostać, dopóki widać całe oko.
  czujniki: ['tree', 'picture'], mozg: ['tree', 'picture', 'head'],
};

/** Podstawa pnia. Drzewo stoi trochę w stronę widza, żeby jego obraz wypadł na tylnej połówce oka. */
const TREE = V(-2.55, -0.56, 0.5), SUN = V(-1.15, 1.4, -0.3);
/** Gdzie jeszcze staje i w jakiej skali: bliżej, żeby obraz w oku był duży, albo daleko przed całą głową. */
const CLOSE = { at: V(-2.02, -0.5, 0.43), size: 0.9 }, AWAY = { at: V(-3.9, -1.35, 0.5), size: 2 }, USUAL = { at: TREE, size: 1 };
type Stand = typeof USUAL;
/** Miejsca, od których odbija się światło: czubek drzewa, listek, bok korony i dół pnia; czubek ołówka. */
const on = (x: number, y: number, z: number) => V(x, y, z).add(TREE), TOP = on(0, 1.17, 0), LEAF = on(0.36, 0.86, 0.16), SIDE = on(0.3, 0.66, 0.28), FOOT = on(0.04, 0.1, 0.08), TIP = V(-1.55, 0.02, 0.24), FAR = V(-60, 0, 0);
const moved = (p: Vec, s: Stand) => p.clone().sub(TREE).multiplyScalar(s.size).add(s.at);

/** Ołówek ostrzem do góry, początek w czubku. */
function pencil(): THREE.BufferGeometry {
  const part = (color: string, round: number, ...line: [number, number][]) => {
    const g = new THREE.LatheGeometry(line.map(([r, y]) => new THREE.Vector2(r, y)), round);
    if (round > 6) return dye(g, color);
    // Boki ołówka są płaskie.
    const flat = g.toNonIndexed();
    flat.computeVertexNormals();
    return dye(flat, color);
  };
  return weld([
    part('#d88f8a', 24, [0.0001, -1.3], [0.045, -1.29], [0.056, -1.26], [0.056, -1.17]), part('#aeb4bd', 24, [0.059, -1.18], [0.062, -1.17], [0.062, -1.07], [0.059, -1.06]),
    part('#d99a26', 6, [0.06, -1.07], [0.06, -0.21], [0.054, -0.2]), part('#d9b083', 30, [0.055, -0.205], [0.013, -0.05]), part('#26262c', 20, [0.013, -0.05], [0.0001, 0]),
  ]);
}

/** Przyciemnia wszystko, co narysowano przed nim. */
export function dusk(color: string, k: (level: number) => number) {
  const m = fading(veil(new THREE.PlaneGeometry(2, 2), {
    depthTest: false, uniforms: { uColor: { value: new THREE.Color(color) } }, vertex: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragment: 'uniform float uFade; uniform vec3 uColor; void main() { gl_FragColor = vec4(mix(vec3(1.0), uColor, uFade), 1.0); }',
  }), k);
  Object.assign(m.material, { blending: THREE.CustomBlending, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor });
  m.renderOrder = 6.5;
  m.frustumCulled = false;
  return m;
}

export function surroundings(act: Act) {
  const group = new THREE.Group(), time = { value: 0 }, now: Record<Part, number> = { tree: 0, whole: 0, ask: 0, sun: 0, sky: 0, pencil: 0, picture: 0, head: 0 }, parts = Object.keys(now) as Part[];
  let day = 1;
  const outside = between(0, 1.43), is = (s: Scene) => act.scene === s, { beats } = act;
  /** Wszystko stąd widać tylko na poziomie 1 i tylko wtedy, gdy gra w scenie. */
  const put = <T extends THREE.Object3D>(o: T, k: () => number): T => { group.add(fading(o, (level) => outside(level) * k())); return o; };
  const at = (p: Vec) => mark(group, p), solid = (g: THREE.BufferGeometry, m: THREE.Material) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o; };
  const vec = (v: Vec) => `vec3(${v.toArray().map((n) => n.toFixed(4)).join(', ')})`;

  // --- drzewo, a na nim blask Słońca ---
  const oak = tree().scale(0.98, 0.98, 0.98).translate(TREE.x, TREE.y, TREE.z), lit = { value: 0 }, heart = V(TREE.x, TREE.y + 0.78, TREE.z), sunny = SUN.clone().sub(heart).normalize();
  const plant = put(solid(oak, matter({
    vertexColors: true, roughness: 0.72, side: THREE.DoubleSide, uniforms: { uSun: lit },
    shine: `vec3 shine(vec3 p, vec3 c) { vec3 d = p - ${vec(heart)}; return c * uSun * smoothstep(-0.1, 0.9, dot(d, ${vec(sunny)}) / max(0.05, length(d))) * 0.9; }`,
  })), () => now.tree);
  const disc = put(new THREE.Group(), () => now.sun);
  disc.position.copy(SUN);
  disc.add(veil(new THREE.SphereGeometry(0.13, 32, 20), { fragment: 'uniform float uFade; void main() { gl_FragColor = vec4(vec3(1.0, 0.8, 0.42) * 2.4, uFade); }' }));
  for (const [size, power] of [[0.26, 0.4], [0.5, 0.16], [0.95, 0.07]]) { const halo = glow(size, '#ffc766'); halo.material.uniforms.uStrength.value = power; disc.add(halo); }

  // --- światło w drodze ---
  /** Strumień, który w swojej scenie rusza po `from` sekundach i przez `long` dociera do końca. */
  const flow = (scene: Scene, from: number, points: Vec[], { color = WARM, width = 0.024, long = 1, over = false } = {}) => {
    const s = put(stream(points, { color, width, gap: width * 6, time, speed: 1.1, over }), () => (beats[scene].clock > from ? beats[scene].on : 0));
    s.userData.tick = () => { s.reach.value = ease((beats[scene].clock - from) / long); };
  };
  /** Dokąd na dnie oka trafia światło z miejsca `p`. */
  const lands = (p: Vec, r = SHELL.inner - 0.03) => { const d = CROSS.clone().sub(p).normalize(), k = CROSS.dot(d); return CROSS.clone().addScaledVector(d, -k + sqrt(k * k - CROSS.lengthSq() + r * r)); };
  const hole = V(-0.66, 0, 0), up = moved(TOP, CLOSE), low = moved(FOOT, CLOSE);
  for (const [i, p] of [TOP, SIDE, FOOT].entries()) {
    flow('odbicie', 0.5, [SUN.clone().lerp(p, 0.14).add(V((i - 1) * 0.05, 0, 0)), p], { color: '#ffe9b8', width: 0.018 });
    flow('odbicie', 1.5, [p, hole]);
  }
  for (const [y, z] of [[0.3, 0.1], [0.12, -0.3], [-0.05, 0.34], [-0.26, -0.12], [0.02, 0.02]]) flow('dziura', 0.6, [V(-1.75, y, z), V(-0.72, y * 0.16, z * 0.16), V(-0.5, 0, 0)], { width: 0.018 });
  flow('obraz', 0.7, [up, lands(up)], { long: 1.6 });
  flow('obraz', 0.7, [low, lands(low)], { color: COLD, long: 1.6 });
  const leafLands = lands(LEAF), tipLands = lands(TIP);
  for (const [p, from] of [[LEAF, 0], [leafLands, 1.4]] as const) put(ring(0.075, WARM, time, { over: true }), () => beats.lupa.on * ease(beats.lupa.clock - from)).position.copy(p);

  // --- obraz drzewa: ta sama siatka, której każdy punkt przeszedł przez skrzyżowanie promieni i wylądował na dnie oka ---
  const image = (place: string, uniforms: Record<string, THREE.IUniform>, bright: number) => {
    const m = veil(oak, {
      side: THREE.DoubleSide, uniforms: { uLit: { value: sunny }, ...uniforms },
      vertex: `uniform vec3 uLit; uniform mat4 uPlace; varying vec3 vC;
        void main() { vC = color * (0.75 + 1.1 * max(0.0, dot(normalize(normal), uLit))) * ${bright.toFixed(2)}; vec3 at = position; ${place} gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.0); }`,
      fragment: 'varying vec3 vC; uniform float uFade; void main() { gl_FragColor = vec4(vC, uFade); }',
    });
    m.material.vertexColors = m.material.depthWrite = true;
    m.frustumCulled = false;
    return m;
  };
  put(image(/* glsl */ `
    at = (uPlace * vec4(at, 1.0)).xyz;
    vec3 o = ${vec(CROSS)}, d = normalize(o - at);
    float k = dot(o, d), size = length(uPlace[0].xyz), far = distance(o, at) - distance(o, (uPlace * vec4(${vec(heart)}, 1.0)).xyz);
    // Bliższe listki muszą zasłaniać dalsze, więc leżą odrobinę wyżej nad dnem.
    at = o + d * (-k + sqrt(max(0.0, k * k - dot(o, o) + ${((SHELL.inner - 0.004) ** 2).toFixed(5)})) - 0.016 * clamp(0.5 - far / size, 0.0, 1.0));`, { uPlace: { value: plant.matrix } }, 1.25), () => now.picture);

  // --- ołówek przed okiem ---
  const pen = put(solid(pencil(), matter({ vertexColors: true, roughness: 0.45, wet: 0.25 })), () => now.pencil);
  // Cień liści wyglądałby na nim jak plamy.
  pen.receiveShadow = false;

  // --- dzień i noc ---
  const sky = put(veil(new THREE.PlaneGeometry(2, 2), {
    vertex: 'varying vec2 vP; void main() { vP = position.xy; gl_Position = vec4(position.xy, 0.99999, 1.0); }',
    fragment: 'varying vec2 vP; uniform float uFade; void main() { gl_FragColor = vec4(mix(vec3(0.34, 0.5, 0.62), vec3(0.1, 0.24, 0.42), smoothstep(-0.7, 1.0, vP.y)), uFade); }',
  }), () => now.sky * day);
  sky.renderOrder = -5;
  sky.frustumCulled = false;
  group.add(dusk('#667088', (level) => outside(level) * now.sky * (1 - day)));

  // --- głowa: oko na swoim miejscu, a z tyłu mózgu to samo drzewo, już nieodwrócone ---
  const MM = 0.048, skull = put(new THREE.Group(), () => now.head), shell = ghost(head(), COLD, 0.8);
  // Wokół oka zarys ma otwór, żeby nie zasłaniał jego wnętrza.
  shell.material.fragmentShader = shell.material.fragmentShader.replace('varying vec3 vN, vV;', 'varying vec3 vAt, vN, vV;').replace('* uFade', '* uFade * smoothstep(17.0, 20.0, length(vAt.xy))');
  skull.scale.setScalar(MM);
  skull.add(shell, ghost(brain(), '#e9a3a0', 0.75));
  const cable = CABLE.map((p) => p.clone().multiplyScalar(MM)), idea = CABLE[CABLE.length - 1].clone().add(V(-10, 24, 34)).multiplyScalar(MM);
  put(ghost(pipe([V(0.95, -0.46, 0), ...cable.slice(1)], 0.1, 40, 10), WARM, 0.55), () => now.head);
  flow('mozg', 0.6, [moved(SIDE, AWAY), hole], { width: 0.07 });
  flow('mozg', 1.4, [V(0.72, -0.34, 0.02), ...cable.slice(1)], { width: 0.07, long: 1.4, over: true });
  const thought = put(image('', {}, 1.5), () => beats.mozg.on * ease((beats.mozg.clock - 2.4) / 0.8));
  thought.renderOrder = 6;
  thought.scale.setScalar(1.5);
  thought.position.copy(idea).addScaledVector(V(TREE.x, TREE.y + 0.55, TREE.z), -1.5);

  const ask = put(sign('?', 0.62, { color: WARM }), () => now.ask);
  ask.position.set(-1.52, 0.12, 0.25);

  const fan: Fan = { from: LEAF, blur: 0, on: 0, wide: false }, state: BallState = { pupil: 0.14, near: 0, light: 0, signal: 0, whole: 0 }, spot = at(V(0, 0, 0)), rim = at(V(0, 0, 0)), stand = V(0, 0, 0);
  /** Światło z jednego miejsca. */
  const beam = (from: Vec, light: number, blur = 0, wide = false) => { fan.from = from; fan.on = light; fan.blur = blur; fan.wide = wide; state.fan = fan; };
  return {
    group,
    marks: {
      wide: at(V(-1.22, 0.12, 0)), whole: at(V(-0.34, 0.02, 0)), desk: at(V(-1, 0.06, 0)), bounce: at(TOP.clone().lerp(hole, 0.66)), hole: at(V(-0.62, 0, 0)), rim, leaf: at(LEAF), glass: at(V(-0.79, 0.2, 0.01)), lens: at(V(-0.47, 0.31, 0.01)), point: at(leafLands), spot,
      inside: at(V(-0.72, 0.04, 0)), topImage: at(lands(up)), footImage: at(lands(low)), head: at(V(1.75, 0.5, -0.4)), cable: at(cable[2]), idea: at(idea),
    },
    /** Co się właśnie dzieje, do dopisków. */
    is: { day: () => day > 0.5, thick: () => state.near > 0.5, sharp: () => fan.on > 0.5 && abs(fan.blur) < 0.15, blurred: () => fan.on > 0.5 && abs(fan.blur) > 0.4 },
    /** Stan oka, którego wymaga scena, albo `null`, gdy oko ma żyć po swojemu. */
    tick(t: number, dt: number): BallState | null {
      const { scene } = act, cast = (scene && CAST[scene]) || [], clock = scene ? beats[scene].clock : 0;
      time.value = t;
      for (const k of parts) now[k] += ((cast.includes(k) ? 1 : 0) - now[k]) * min(1, dt * 3.5);
      lit.value += ((is('pytanie') ? 0 : 1) - lit.value) * min(1, dt * 2);
      const to = is('obraz') || is('czujniki') ? CLOSE : is('mozg') ? AWAY : USUAL, k = plant.scale.x + (to.size - plant.scale.x) * min(1, dt * 3);
      plant.position.lerp(stand.copy(TREE).multiplyScalar(-to.size).add(to.at), min(1, dt * 3));
      plant.scale.setScalar(k);
      pen.position.copy(TIP).y -= 0.9 * (1 - now.pencil);
      if (!scene) return null;
      Object.assign(state, { pupil: 0.14, near: 0, signal: is('mozg') ? 1 : 0.15, whole: now.whole, fan: undefined });
      if (is('zaslonka')) {
        // Dzień i noc na zmianę: gdy światła ubywa, dziura rośnie.
        const f = (clock + 0.6) % 10;
        day = 1 - ease((f - 4.6) / 1.2) * (1 - ease((f - 8.8) / 1.2));
        state.pupil = 0.27 - 0.16 * day;
        beam(FAR, (0.3 + 0.65 * day) * ease((clock - 0.5) / 0.8), 0, true);
      } else if (is('lupa')) {
        state.pupil = 0.19;
        beam(LEAF, ease((clock - 0.6) / 0.8));
      } else if (is('ostrosc')) {
        // Najpierw ołówek: soczewka dopiero po chwili grubieje. Potem znów drzewo i soczewka robi się cienka.
        const f = clock % 12, close = f < 6.6;
        state.pupil = 0.17;
        state.near = ease((f - 1.9) / 1.1) * (1 - ease((f - 8) / 1.1));
        if (close) beam(TIP, ease((f - 0.6) / 0.5) * (1 - ease((f - 6) / 0.5)), 1 - state.near); else beam(LEAF, ease((f - 6.7) / 0.5) * (1 - ease((f - 11.4) / 0.5)), -state.near);
        spot.position.copy(close ? tipLands : leafLands);
      }
      // Wiązka z poprzedniej sceny gaśnie w miejscu.
      if (!state.fan && fan.on > 0.01) { fan.on -= fan.on * min(1, dt * 7); state.fan = fan; }
      rim.position.set(IRIS.x, -state.pupil, 0.01);
      return state;
    },
  };
}
