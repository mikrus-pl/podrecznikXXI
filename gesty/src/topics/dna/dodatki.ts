import * as THREE from 'three';
import { bubble, fading, rng, V } from '../../playground/objects/shapes';
import { matter, veil } from '../matter';
import { CALM, type Clock, COLD, ghost, person, ring, stream, WARM } from '../znaki';
import { step } from './drabina';

/**
 * Rzeczy, które w pokazie stają obok drabiny. Leżą w układzie widza: x w prawo, y w górę, z do niego.
 * Każda ma `seen`: 0–1, a przy tym, co powstaje po kolei, ile już go jest.
 */
interface Dial { value: number }
const shown = <T extends THREE.Object3D>(o: T, seen: Dial, from = 0, to = 1) => fading(o, () => step((seen.value - from) / (to - from)));

/** Cienka prosta linia między dwoma punktami. */
function rule(a: THREE.Vector3, b: THREE.Vector3) {
  const d = b.clone().sub(a), m = veil(new THREE.CylinderGeometry(0.0032, 0.0032, d.length(), 8, 1, true), {
    uniforms: { uColor: { value: new THREE.Color(CALM) } }, fragment: 'uniform vec3 uColor; uniform float uFade; void main() { gl_FragColor = vec4(uColor, 0.55 * uFade); }',
  });
  m.position.copy(a).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
  m.renderOrder = 5;
  return m;
}

/** Długa nitka zwinięta w kłębek o promieniu 0,5, w dwóch barwach, takich jak boki drabiny. */
function tangle(colors: string[]): THREE.BufferGeometry {
  const r = rng(31), p = V(0, 0, 0), go = V(1, 0, 0), points: THREE.Vector3[] = [], kick = V(0, 0, 0);
  for (let i = 0; i < 230; i++) {
    points.push(p.clone());
    go.add(kick.set(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(1.1)).normalize();
    if (p.length() > 0.4) go.addScaledVector(p, -2.6).normalize();
    p.addScaledVector(go, 0.085);
  }
  const along = 1150, round = 6, g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), along, 0.02, round);
  const pair = colors.map((c) => new THREE.Color(c)), tint = new Float32Array(g.attributes.position.count * 3);
  for (let j = 0; j <= along; j++) for (let k = 0; k <= round; k++) pair[Math.sin(j * 0.5 + (k / round) * Math.PI * 2) > 0 ? 0 : 1].toArray(tint, (j * (round + 1) + k) * 3);
  g.setAttribute('color', new THREE.BufferAttribute(tint, 3));
  return g;
}

/** Wzrost człowieka i promień kółka, które pokazuje miejsce na ciele. */
const TALL = 2, SPOT = 0.045;
/** Miejsce z `BODY` na człowieku tej wielkości. */
export const onBody = (p: THREE.Vector3) => p.clone().multiplyScalar(TALL);
/** Dwie linie jak przy lupie: od kółka do brzegów tego, co widać w powiększeniu. */
const lens = (a: THREE.Vector3, b: THREE.Vector3, high: number, seen: Dial, from: number, to: number) =>
  [1, -1].map((s) => shown(rule(V(a.x, a.y + s * SPOT, a.z), V(b.x, b.y + s * high, b.z)), seen, from, to));

/** Zarysy człowieka, a przy nich komórki w powiększeniu, każda z takim samym kłębkiem nitki w środku. Stopy stoją w zerze. */
export function people(time: Clock, colors: string[]) {
  const shape = person().scale(TALL, TALL, TALL), thread = tangle(colors);
  return () => {
    const group = new THREE.Group(), seen = { value: 0 };
    group.add(shown(ghost(shape, COLD, 0.9), seen));
    const circle = (at: THREE.Vector3, dial: Dial, from: number, to: number) => {
      const o = ring(SPOT, WARM, time, { over: true });
      o.position.copy(at);
      group.add(shown(o, dial, from, to));
    };
    /** Komórka powiększona z miejsca `from` na ciele. Z `onto` widać jeszcze, że duża nitka to kawałek tej z kłębka. */
    const cell = (from: THREE.Vector3, at: THREE.Vector3, size: number, onto?: { at: THREE.Vector3; high: number }) => {
      const dial = { value: 0 }, c = shown(new THREE.Group(), dial, 0.2, 0.5);
      c.add(bubble(1, COLD, 0.95), bubble(0.58, '#b9a2ff', 0.6), new THREE.Mesh(thread, matter({ vertexColors: true, roughness: 0.45 })));
      c.position.copy(at);
      c.scale.setScalar(size);
      circle(onBody(from), dial, 0, 0.2);
      group.add(c, ...lens(onBody(from), at, size, dial, 0.1, 0.4));
      if (!onto) return dial;
      const end = at.clone().add(V(0.36 * size, 0.02, 0.1));
      circle(end, dial, 0.6, 0.75);
      group.add(...lens(end, onto.at, onto.high, dial, 0.7, 1));
      return dial;
    };
    return { group, seen, cell };
  };
}

/** Ramka o zaokrąglonych rogach wokół kilku liter. */
function frame(w: number, h: number) {
  const m = veil(new THREE.PlaneGeometry(w + 0.02, h + 0.02), {
    depthTest: false, uniforms: { uHalf: { value: new THREE.Vector2(w / 2, h / 2) }, uColor: { value: new THREE.Color(WARM) } },
    fragment: /* glsl */ `
      varying vec3 vAt;
      uniform vec2 uHalf;
      uniform vec3 uColor;
      uniform float uFade;
      void main() {
        vec2 q = abs(vAt.xy) - uHalf + 0.03;
        float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.03, px = max(1e-5, fwidth(d));
        float line = smoothstep(0.0022 + px, 0.0022, abs(d + 0.0025)), inside = smoothstep(px, 0.0, d);
        gl_FragColor = vec4(uColor, max(line, inside * 0.13) * uFade);
      }`,
  });
  m.renderOrder = 7;
  return m;
}

/**
 * Trójki liter i koraliki, które z nich powstają. `seen` to liczba gotowych trójek, a `rows` to wysokości ich środków. Każda trójka
 * dostaje kolejno ramkę, strzałki do koralika, koralik i sznurek od poprzedniego.
 */
export function beads(rows: number[], x: { letters: number; bead: number }, high: number, colors: string[], time: Clock) {
  const R = 0.074, group = new THREE.Group(), seen = { value: 0 }, all = rows.map((y, k) => {
    const box = frame(0.128, high), way = stream([V(x.letters + 0.075, y, 0.17), V(x.bead - R * 1.15, y, 0.1)], { color: WARM, width: 0.011, time, gap: 0.05 });
    const bead = new THREE.Mesh(new THREE.SphereGeometry(R, 48, 32), matter({ color: colors[k], roughness: 0.34, wet: 0.6, rim: '#2a2230' }));
    const long = k ? rows[k - 1] - y : 0, cord = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 1, 12).translate(0, -0.5, 0), matter({ color: '#e9ddc8', roughness: 0.6 }));
    box.position.set(x.letters, y, 0.16);
    bead.position.set(x.bead, y, 0);
    bead.castShadow = bead.receiveShadow = true;
    cord.position.set(x.bead, y + long, 0);
    group.add(shown(box, seen, k, k + 0.25), shown(way, seen, k + 0.15, k + 0.4), shown(bead, seen, k + 0.35, k + 0.4));
    if (k) group.add(shown(cord, seen, k + 0.5, k + 0.52));
    return { bead, cord, way, long };
  });
  return {
    group, seen,
    tick() {
      all.forEach(({ bead, cord, way, long }, k) => {
        const t = seen.value - k;
        way.reach.value = step((t - 0.15) / 0.3);
        bead.scale.setScalar(Math.max(0.01, step((t - 0.35) / 0.3)));
        cord.scale.y = Math.max(0.001, long * step((t - 0.5) / 0.4));
      });
    },
  };
}

/** Komórka, która dzieli się na dwie: dwie bańki, a z każdej widać tylko jej stronę. Są wyższe niż szersze, żeby zmieściła się nitka. */
export function division() {
  const group = new THREE.Group(), seen = { value: 0 }, apart = { value: 0 }, size = { value: 1 };
  for (const s of [1, -1]) {
    const m = veil(new THREE.SphereGeometry(1, 96, 64), {
      add: true, uniforms: { uApart: apart, uSize: size, uSign: { value: s }, uColor: { value: new THREE.Color(COLD) } },
      vertex: /* glsl */ `
        uniform float uApart, uSize, uSign;
        varying vec3 vN, vV;
        varying float vSide;
        void main() {
          vec3 wide = vec3(0.75, 1.0, 0.75), p = position * wide * uSize + vec3(uApart * uSign, 0.0, 0.0);
          vSide = p.x * uSign;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vN = normalMatrix * (normal / wide);
          vV = -mv.xyz;
          gl_Position = projectionMatrix * mv;
        }`,
      fragment: /* glsl */ `
        varying vec3 vN, vV;
        varying float vSide;
        uniform vec3 uColor;
        uniform float uFade;
        void main() {
          if (vSide < 0.0) discard;
          float rim = pow(max(0.0, 1.0 - abs(dot(normalize(vN), normalize(vV)))), 2.4);
          gl_FragColor = vec4(uColor, (0.045 + rim * 0.85) * uFade);
        }`,
    });
    m.frustumCulled = false;
    group.add(shown(m, seen));
  }
  return { group, seen, apart, size };
}
