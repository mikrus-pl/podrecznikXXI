import * as THREE from 'three';
import { mark, V } from '../../playground/objects/shapes';
import { matter, veil } from '../matter';
import { weld } from '../mesh';
import { sign, WARM } from '../znaki';

/**
 * Rzeczy dorysowane w pokazie, takie same na wszystkich poziomach: lampka (świeci = jest prąd), kurek z zasuwą i kabelek z sygnałem.
 * Kurek jest szklistym zarysem, a nie bryłą z metalu, żeby nikt nie wziął go za część układu.
 */
export interface Light { value: number }

/** Krok w stronę celu, najwyżej o `step`. */
export const toward = (now: number, to: number, step: number) => now + Math.max(-step, Math.min(step, to - now));

/** Sceny poziomu 3 widać tylko w jego okolicy: ani z wykopu nad nim, ani przy pojedynczym kranie. */
export const onStage = (level: number) => Math.max(0, Math.min(1, (level - 2.55) * 6, (3.62 - level) * 6));

/** Obrys bańki i gwintu: promień i wysokość, gdy bańka ma promień 1, a stopka stoi w zerze. */
const GLASS: [number, number][] = [[0.42, 0.78], [0.47, 0.98], [0.63, 1.22], [0.82, 1.49], [0.95, 1.77], [1, 2.05], [0.96, 2.34], [0.83, 2.61], [0.62, 2.83], [0.34, 2.96], [0, 3]];
const SCREW: [number, number][] = [[0, 0], [0.2, 0], [0.26, 0.1], [0.42, 0.16], ...[0, 1, 2].flatMap((i): [number, number][] => [[0.47, 0.24 + i * 0.2], [0.4, 0.34 + i * 0.2]]), [0.44, 0.84]];
const turned = (p: [number, number][], smooth: number) => {
  const pts = p.map(([x, y]) => new THREE.Vector2(x, y));
  return new THREE.LatheGeometry(smooth ? new THREE.SplineCurve(pts).getPoints(smooth).map((v) => v.setX(Math.max(0, v.x))) : pts, 40);
};
/** Żarnik: dwa druciki i sprężynka między nimi. */
const filament = () => {
  const coil = Array.from({ length: 41 }, (_, i) => { const u = i / 40, a = u * Math.PI * 10; return V((u - 0.5) * 0.72, 2.06 + 0.1 * Math.sin(Math.PI * u) + 0.075 * Math.cos(a), 0.075 * Math.sin(a)); });
  const wire = (p: THREE.Vector3[], n: number) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), n, 0.028, 6);
  return [wire(coil, 90), ...[-1, 1].map((s) => wire([V(s * 0.12, 0.7, 0), V(s * 0.16, 1.3, 0), V(s * 0.36, 2.1, 0)], 12))];
};

export interface Lamp {
  group: THREE.Group;
  /** 0 = ciemna, 1 = świeci. */
  on: Light;
  /** Środek bańki. */
  heart: THREE.Object3D;
}

/** Lampka o bańce promienia `r`, stopką w zerze; `halo` to siła blasku dookoła, a `pool` rzuca światło na podłoże pod nią. */
export function lamp(r: number, halo = 1, pool = false): Lamp {
  const group = new THREE.Group(), on = { value: 0 };
  group.scale.setScalar(r);
  const metal = new THREE.Mesh(weld([turned(SCREW, 0), ...filament()]), matter({
    color: '#b8b2a6', metalness: 0.9, roughness: 0.34, uniforms: { uOn: on },
    shine: 'vec3 shine(vec3 p, vec3 c) { return p.y > 0.95 ? vec3(1.0, 0.52, 0.16) * 5.0 * uOn : vec3(0.0); }',
  }));
  const glass = veil(turned(GLASS, 40), {
    uniforms: { uOn: on },
    fragment: /* glsl */ `
      varying vec3 vAt, vN, vV;
      uniform float uFade, uOn;
      void main() {
        vec3 n = normalize(vN), v = normalize(vV);
        float face = clamp(dot(n, v), 0.0, 1.0), rim = pow(1.0 - face, 2.2);
        // Odbicie okna i słabszy błysk z drugiej strony: po nich poznaje się szkło.
        float spark = smoothstep(0.955, 0.985, dot(n, normalize(v + vec3(-0.75, 0.95, 0.5)))) + 0.35 * smoothstep(0.97, 0.99, dot(n, normalize(v + vec3(0.8, -0.5, 0.4))));
        vec3 dark = mix(vec3(0.045, 0.06, 0.09), vec3(0.42, 0.52, 0.68), rim) + 0.7 * spark;
        vec3 lit = mix(vec3(1.0, 0.36, 0.05), vec3(1.7, 1.15, 0.5), smoothstep(0.1, 0.95, face)) + 0.25 * spark;
        gl_FragColor = vec4(mix(dark, lit, uOn), mix(0.62 + 0.36 * rim, 0.97, uOn) * uFade);
      }`,
  });
  glass.material.depthWrite = true;
  glass.renderOrder = 3;
  const glow = veil(new THREE.PlaneGeometry(2, 2), {
    add: true, depthTest: false, uniforms: { uOn: on, uPower: { value: 0.42 * halo } },
    vertex: 'varying vec2 vP; void main() { vP = position.xy; vec4 mv = modelViewMatrix * vec4(0.0, 1.95, 0.0, 1.0); mv.xy += position.xy * 3.6 * length(modelMatrix[0].xyz); gl_Position = projectionMatrix * mv; }',
    fragment: 'varying vec2 vP; uniform float uFade, uOn, uPower; void main() { float d = length(vP), k = max(0.0, 1.0 - d); gl_FragColor = vec4(vec3(1.0, 0.5, 0.14), k * k * k * uPower * uOn * uFade); }',
  });
  glow.renderOrder = 4;
  glow.frustumCulled = false;
  metal.userData.untouchable = true;
  group.add(metal, glass, glow);
  if (pool) {
    const m = veil(new THREE.CircleGeometry(3.4, 40).rotateX(-Math.PI / 2).translate(0, 0.07, 0), {
      add: true, uniforms: { uOn: on },
      fragment: 'varying vec3 vAt, vN, vV; uniform float uFade, uOn; void main() { float k = max(0.0, 1.0 - length(vAt.xz) / 3.4); gl_FragColor = vec4(vec3(1.0, 0.42, 0.08), k * k * 0.55 * uOn * uFade); }',
    });
    group.add(m);
  }
  return { group, on, heart: mark(group, V(0, 2.05, 0)) };
}

const FAINT = new THREE.Color('#8a95a6'), BRIGHT = new THREE.Color(WARM);
/** Cyfra przy lampce. Zapisuje głębię, więc obiektyw nie rozmywa jej razem z dalekim tłem; bez podanej barwy jaśnieje z lampką. `over`: na bańce. */
export function digit(text: string, high: number, color?: string, over = false) {
  const s = sign(text, high, { color: color ?? '#ffffff', over }), m = (s as THREE.Sprite).material as THREE.SpriteMaterial | undefined;
  if (m) { m.depthWrite = true; m.alphaTest = 0.06; }
  const set = (on: number) => { if (!color) m?.color.lerpColors(FAINT, BRIGHT, on); };
  set(0);
  return { sign: s, set };
}

/** Szklisty zarys w stalowej barwie; `uOn` rozgrzewa go do koloru sygnału. */
const SKETCH = /* glsl */ `
  varying vec3 vAt, vN, vV;
  uniform float uFade, uOn, uTop;
  void main() {
    if (vAt.y > uTop) discard;
    vec3 n = normalize(vN), v = normalize(vV);
    float rim = pow(max(0.0, 1.0 - abs(dot(n, v))), 1.5), light = 0.62 + 0.38 * max(0.0, dot(n, normalize(vec3(-0.45, 0.85, 0.4))));
    vec3 c = mix(vec3(0.62, 0.72, 0.86), vec3(1.0, 0.6, 0.2), uOn);
    gl_FragColor = vec4(c * light * (0.55 + 0.75 * rim), (0.42 + 0.55 * rim) * uFade);
  }`;
export const sketch = (g: THREE.BufferGeometry, on: Light, top = 1e9) => {
  const m = veil(g, { uniforms: { uOn: on, uTop: { value: top } }, fragment: SKETCH });
  m.material.depthWrite = true;
  m.renderOrder = 5;
  return m;
};

/** Pokrętło: obręcz, piasta i pięć ramion, w poziomie, o promieniu `r`. */
function wheel(r: number): THREE.BufferGeometry {
  const arms = Array.from({ length: 5 }, (_, i) => new THREE.CylinderGeometry(r * 0.065, r * 0.085, r * 0.86, 10).translate(0, r * 0.5, 0).rotateZ(-Math.PI / 2).rotateY((i / 5) * Math.PI * 2));
  return weld([new THREE.TorusGeometry(r, r * 0.115, 14, 56).rotateX(Math.PI / 2), new THREE.CylinderGeometry(r * 0.2, r * 0.24, r * 0.34, 20), ...arms]);
}

export interface Tap {
  group: THREE.Group;
  /** Jak bardzo odkręcony, 0–1, i czy jest sygnał. */
  open: Light; on: Light;
  /** Ustawia kurek i zasuwę tak, jak mówi `open`. */
  turn: () => void;
  plate: THREE.Object3D;
}
interface TapOptions {
  /** Promień i wysokość pokrętła. */
  r: number; y: number;
  /** Zasuwa: pół szerokości, wysokość i grubość; odkręcona chowa się powyżej `hide`. */
  half: number; high: number; deep: number; hide: number;
}
/** Kurek na trzpieniu, a pod nim zasuwa w drodze prądu. Oś trzpienia to oś Y grupy, dno drogi jest w zerze. */
export function tap(o: TapOptions): Tap {
  const group = new THREE.Group(), open = { value: 0 }, on = { value: 0 };
  const knob = sketch(wheel(o.r), on), stem = sketch(new THREE.CylinderGeometry(o.r * 0.09, o.r * 0.09, 1, 12).translate(0, 0.5, 0), on);
  const plate = sketch(new THREE.BoxGeometry(o.half * 2, o.high, o.deep).translate(0, o.high / 2, 0), on);
  knob.position.y = o.y;
  group.add(knob, stem, plate);
  const turn = () => {
    const k = open.value, lift = (o.hide - 2) * k;
    knob.rotation.y = -k * Math.PI * 2.4;
    plate.position.y = lift;
    (plate.material.uniforms.uTop as Light).value = o.hide - lift;
    stem.position.y = Math.min(o.hide, o.high + lift);
    stem.scale.y = o.y - stem.position.y;
  };
  turn();
  return { group, open, on, turn, plate: mark(plate, V(0, o.high * 0.55, o.deep / 2)) };
}

export interface Cable {
  mesh: THREE.Mesh;
  /** Podaje stan początku kabelka (0–1), a zwraca stan jego końca, do którego sygnał musi najpierw dobiec. */
  step: (on: number, dt: number) => number;
}
/** Kabelek od punktu do punktu, z łagodnymi zakrętami. Świeci tam, dokąd dobiegł sygnał; `speed` to droga na sekundę. */
export function cable(points: THREE.Vector3[], radius: number, clock: Light, speed: number): Cable {
  const path = new THREE.CurvePath<THREE.Vector3>();
  let from = points[0];
  points.forEach((p, i) => {
    if (!i) return;
    const last = points[i - 1], next = points[i + 1], bend = Math.min(radius * 4, p.distanceTo(last) * 0.5, next ? p.distanceTo(next) * 0.5 : 1e9);
    if (!next) { path.add(new THREE.LineCurve3(from, p)); return; }
    const back = p.clone().add(last.clone().sub(p).setLength(bend)), on = p.clone().add(next.clone().sub(p).setLength(bend));
    path.add(new THREE.LineCurve3(from, back));
    path.add(new THREE.QuadraticBezierCurve3(back, p, on));
    from = on;
  });
  const long = path.getLength(), was = { value: 0 }, now = { value: 0 }, front = { value: long };
  const mesh = veil(new THREE.TubeGeometry(path as unknown as THREE.Curve<THREE.Vector3>, Math.max(8, Math.round(long / radius / 1.5)), radius, 10), {
    uniforms: { uWas: was, uNow: now, uFront: front, uClock: clock, uLong: { value: long }, uR: { value: radius }, uSpeed: { value: speed } },
    vertex: 'uniform float uLong; varying vec3 vN, vV; varying float vS; void main() { vS = uv.x * uLong; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }',
    fragment: /* glsl */ `
      varying vec3 vN, vV;
      varying float vS;
      uniform float uFade, uWas, uNow, uFront, uClock, uR, uSpeed;
      void main() {
        float face = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0), on = mix(uNow, uWas, step(uFront, vS));
        // Jaśniejsze miejsca biegną razem z sygnałem.
        float run = fract(vS / uR / 26.0 - uClock * uSpeed / uR / 26.0), spot = smoothstep(0.55, 1.0, run) * smoothstep(1.0, 0.97, run);
        vec3 dark = vec3(0.075, 0.095, 0.13) * (0.5 + 0.9 * face) + vec3(0.12, 0.15, 0.2) * pow(1.0 - face, 2.0);
        vec3 lit = mix(vec3(0.75, 0.24, 0.03), vec3(1.25, 0.66, 0.2), face) * (0.85 + 0.75 * spot);
        gl_FragColor = vec4(mix(dark, lit, on), uFade);
      }`,
  });
  mesh.material.depthWrite = true;
  mesh.renderOrder = 2;
  return {
    mesh,
    step(on, dt) {
      const to = on > 0.5 ? 1 : 0;
      if (to !== now.value) { was.value = now.value; now.value = to; front.value = 0; }
      front.value = Math.min(long, front.value + dt * speed);
      return front.value < long ? was.value : to;
    },
  };
}
