import * as THREE from 'three';
import { mark, V } from '../../playground/objects/shapes';
import { veil } from '../matter';
import { weld } from '../mesh';
import { ball } from './planety';
import { type MoonName, MOONS } from './powierzchnie';
import type { Skin } from './skora';

/** To, co widać przy planecie dopiero z bliska. Jednostką jest zawsze promień planety. */

/** Wierzchołki z położeniem oka w osiach obiektu: potrzebne wszystkiemu, co liczy drogę promienia przez powietrze. */
const EYED = /* glsl */ `
  varying vec3 vAt, vEye;
  void main() {
    vAt = position;
    vEye = (inverse(modelViewMatrix) * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }`;

/**
 * Powietrze nad brzegiem tarczy: świeci tylko tam, gdzie jest dzień. Grubość jest przesadzona, bo prawdziwą trudno zobaczyć.
 * `sun` to kierunek do Słońca w osiach obiektu, w którym powietrze wisi.
 */
export function air(color: string, thick: number, power: number, sun: THREE.Vector3): THREE.Mesh {
  const mesh = veil(new THREE.SphereGeometry(1 + thick * 6, 96, 64), {
    add: true, side: THREE.BackSide, uniforms: { uColor: { value: new THREE.Color(color) }, uThick: { value: thick }, uPower: { value: power }, uSun: { value: sun } }, vertex: EYED,
    fragment: /* glsl */ `
      varying vec3 vAt, vEye;
      uniform vec3 uColor, uSun;
      uniform float uThick, uPower, uFade;
      void main() {
        vec3 ray = normalize(vAt - vEye), low = vEye - ray * dot(vEye, ray);
        float b = max(length(low), 1e-4), h = max(0.0, b - 0.997) / uThick;
        float day = smoothstep(-0.3, 0.5, dot(low / b, uSun));
        float a = exp(-h * 1.15) * smoothstep(6.0, 3.0, h) * day;
        gl_FragColor = vec4(mix(uColor, vec3(1.0), 0.35 * exp(-h * 3.0)) * a * uPower, uFade);
      }`,
  });
  mesh.renderOrder = 2;
  return mesh;
}

/** Biegun magnetyczny nie leży tam, gdzie geograficzny: jest odsunięty o ok. 9°, w stronę Kanady. W osiach obracającej się Ziemi. */
export const POLE = V(Math.sin(0.16) * Math.cos(-1.27), Math.cos(0.16), -Math.sin(0.16) * Math.sin(-1.27));

/** Zorza: świecąca zasłona wokół bieguna magnetycznego. Zieleń u dołu, czerwień i fiolet wyżej. */
export function aurora(sun: THREE.Vector3, force: { value: number }, time: { value: number }): THREE.Group {
  const n = 260, m = 7, pos: number[] = [], up: number[] = [], index: number[] = [];
  for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { pos.push(i / n, j / m, 0); up.push(j / m); }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; index.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(index);
  const make = (pole: number) => {
    const mesh = veil(g, {
      add: true, side: THREE.DoubleSide, uniforms: { uSun: { value: sun }, uForce: force, uPole: { value: pole }, uTime: time },
      vertex: /* glsl */ `
        uniform float uTime, uPole, uForce;
        varying vec2 vP; varying vec3 vN;
        void main() {
          float a = position.x * 6.2831853, h = position.y;
          // Pierścień faluje, a silna burza spycha go dalej od bieguna.
          float lat = 0.33 + 0.09 * uForce + 0.014 * sin(a * 5.0 + uTime * 0.22) + 0.009 * sin(a * 11.0 - uTime * 0.31) + 0.006 * sin(a * 23.0 + uTime * 0.5);
          float r = 1.006 + (0.06 + 0.06 * uForce) * h;
          vec3 p = vec3(sin(lat) * cos(a), cos(lat) * uPole, sin(lat) * sin(a)) * r;
          vP = vec2(position.x, h);
          vN = normalize(mat3(modelMatrix) * p);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }`,
      fragment: /* glsl */ `
        uniform vec3 uSun;
        uniform float uTime, uForce, uFade;
        varying vec2 vP; varying vec3 vN;
        void main() {
          float a = vP.x * 6.2831853;
          vec3 q = vec3(cos(a), sin(a), 0.0);
          float beam = 0.5 + 0.5 * noise3(vec3(q.xy * 34.0, uTime * 0.35)), patch_ = smoothstep(-0.35, 0.5, noise3(vec3(q.xy * 2.6, uTime * 0.07)));
          float h = vP.y, low = smoothstep(0.0, 0.06, h) * exp(-h * 4.6), high = smoothstep(0.18, 0.5, h) * exp(-h * 2.2);
          // Po stronie dziennej zorza też jest, ale ginie w blasku.
          float night = 0.16 + 0.84 * smoothstep(0.35, -0.2, dot(normalize(vN), uSun));
          vec3 c = vec3(0.07, 1.0, 0.34) * low + vec3(0.95, 0.07, 0.24) * high * 0.95;
          gl_FragColor = vec4(c * (0.25 + 1.1 * beam) * (0.4 + 0.6 * patch_) * night * (0.95 + 0.9 * uForce), uFade);
        }`,
    });
    mesh.frustumCulled = false;
    mesh.renderOrder = 3;
    return mesh;
  };
  const group = new THREE.Group();
  group.add(make(1), make(-1));
  group.quaternion.setFromUnitVectors(V(0, 1, 0), POLE);
  return group;
}

export interface Moon {
  /** Obracający się uchwyt: miejsce księżyca. */
  holder: THREE.Group; mesh: Skin; orbit: THREE.Group; line: THREE.Object3D; place: (t: number) => void;
}

/** Droga księżyca: kropkowana, żeby nikt nie wziął jej za pierścień. */
const THREAD = {
  transparent: true, depthWrite: false,
  vertexShader: 'attribute float way; varying float vWay; void main() { vWay = way; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: 'varying float vWay; uniform float uFade, uStrong; void main() { gl_FragColor = vec4(vec3(0.6, 0.72, 0.9), uStrong * step(0.62, fract(vWay)) * uFade); }',
};

/** Księżyc na swojej drodze; `days` ujemne, gdy krąży w przeciwną stronę. Zawsze tą samą stroną do planety. */
export function moon(kind: MoonName, o: { at: number; size: number; days: number; start: number; tilt?: number; seconds: number; shape?: [number, number, number] }, time: { value: number }): Moon {
  const holder = new THREE.Group(), mesh = ball(MOONS[kind], { uTime: time }, 72), orbit = new THREE.Group();
  holder.add(mesh);
  holder.scale.setScalar(o.size);
  if (o.shape) mesh.scale.set(...o.shape);
  orbit.rotation.x = THREE.MathUtils.degToRad(o.tilt ?? 0);
  orbit.add(holder);
  const n = 360, ring = new Float32Array(n * 3), way = new Float32Array(n), dots = Math.round(o.at * 46);
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; ring.set([Math.cos(a) * o.at, 0, Math.sin(a) * o.at], i * 3); way[i] = (i / n) * dots; }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(ring, 3));
  g.setAttribute('way', new THREE.BufferAttribute(way, 1));
  const line = new THREE.LineLoop(g, new THREE.ShaderMaterial({ ...THREAD, uniforms: { uFade: { value: 1 }, uStrong: { value: 0.34 } } }));
  line.userData.untouchable = true;
  orbit.add(line);
  const place = (t: number) => {
    const a = THREE.MathUtils.degToRad(o.start) + (t / o.seconds / o.days) * Math.PI * 2;
    holder.position.set(Math.cos(a) * o.at, 0, -Math.sin(a) * o.at);
    holder.rotation.y = a + Math.PI;
  };
  place(0);
  return { holder, mesh, orbit, line, place };
}

/**
 * Wąskie, ciemne pierścienie. Każdy ma promień, szerokość i jasność; szerokość nie schodzi poniżej jednego punktu obrazu,
 * bo inaczej by znikały. `arcs`: ostatni pierścień jest gęstszy tylko w kilku miejscach, jak u Neptuna.
 */
export function rings(list: [number, number, number][], color: string, sun: THREE.Vector3, flat: number, arcs = false): THREE.Mesh {
  const inner = list[0][0] - 0.06, outer = list[list.length - 1][0] + 0.06;
  const mesh = veil(new THREE.RingGeometry(inner, outer, 240, 1).rotateX(-Math.PI / 2), {
    side: THREE.DoubleSide, uniforms: { uSun: { value: sun }, uColor: { value: new THREE.Color(color) } }, vertex: EYED,
    fragment: /* glsl */ `
      varying vec3 vAt, vEye;
      uniform vec3 uSun, uColor;
      uniform float uFade;
      void main() {
        float r = length(vAt.xz), px = max(fwidth(r), 1e-5), a = 0.0;
        vec3 ring[${list.length}] = vec3[${list.length}](${list.map((l) => `vec3(${l.map((x) => x.toFixed(4)).join(', ')})`).join(', ')});
        for (int i = 0; i < ${list.length}; i++) {
          float w = max(ring[i].y, px * 0.8), k = (r - ring[i].x) / w, s = ring[i].z * exp(-k * k);
          ${arcs ? `if (i == ${list.length - 1}) { float g = atan(vAt.z, vAt.x); s *= 0.5 + 1.8 * (exp(-pow((g - 0.5) / 0.09, 2.0)) + exp(-pow((g - 0.85) / 0.06, 2.0)) + exp(-pow((g - 1.15) / 0.07, 2.0))); }` : ''}
          a = max(a, s);
        }
        // Cień planety na pierścieniach.
        vec3 k = vec3(1.0, ${(1 / flat).toFixed(4)}, 1.0), p = vAt * k, d = normalize(uSun * k);
        float along = dot(p, d), miss = sqrt(max(0.0, dot(p, p) - along * along));
        float day = along > 0.0 ? 1.0 : smoothstep(0.99, 1.02, miss);
        gl_FragColor = vec4(uColor * (0.05 + 0.95 * day), a * uFade);
      }`,
  });
  mesh.renderOrder = 3;
  return mesh;
}

/** Oś obrotu: rysunek pomocniczy, przerywana kreska przez bieguny. */
export function axle(long = 1.55): THREE.Mesh {
  const mesh = veil(new THREE.CylinderGeometry(0.0085, 0.0085, long * 2, 8, 1, true), {
    vertex: 'varying float vY; void main() { vY = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragment: 'varying float vY; uniform float uFade; void main() { gl_FragColor = vec4(vec3(0.66, 0.78, 0.95), 0.85 * step(0.42, fract(abs(vY) * 11.0)) * uFade); }',
  });
  mesh.renderOrder = 1;
  return mesh;
}

/** Płaska strzałka wokół równika: w którą stronę obraca się planeta. */
export function turning(r: number, from: number, to: number, y = 0): THREE.Mesh {
  const n = 60, parts: THREE.BufferGeometry[] = [], way = Math.sign(to - from), half = 0.026;
  const pos: number[] = [], index: number[] = [];
  const end = to - way * 0.17;
  for (let i = 0; i <= n; i++) {
    const a = from + (end - from) * (i / n), w = half * Math.min(1, 0.25 + i / n);
    pos.push(Math.cos(a) * r, y - w, -Math.sin(a) * r, Math.cos(a) * r, y + w, -Math.sin(a) * r);
    if (i < n) index.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
  }
  const k = pos.length / 3;
  pos.push(Math.cos(end) * r, y - half * 2.7, -Math.sin(end) * r, Math.cos(end) * r, y + half * 2.7, -Math.sin(end) * r, Math.cos(to) * r, y, -Math.sin(to) * r);
  index.push(k, k + 1, k + 2);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(index);
  parts.push(g);
  const mesh = veil(weld(parts), {
    side: THREE.DoubleSide,
    fragment: 'uniform float uFade; void main() { gl_FragColor = vec4(vec3(1.0, 0.62, 0.2), 0.92 * uFade); }',
  });
  mesh.renderOrder = 4;
  return mesh;
}

/** Punkt na kuli w podanym kierunku, w osiach nieobracającego się otoczenia planety. */
export const toward = (parent: THREE.Object3D) => {
  const m = mark(parent, V(0, 0, 1));
  return { mark: m, set: (x: number, y: number, z: number) => m.position.set(x, y, z).normalize() };
};
