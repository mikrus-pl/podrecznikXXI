import * as THREE from 'three';
import { rng, V } from '../../playground/objects/shapes';
import { veil } from '../matter';

/**
 * Pętle gazu na Słońcu: łuki stojące na niewidocznych liniach pola magnetycznego. Kształt liczy shader, więc pętla może rosnąć,
 * skręcać się i pęknąć: jej wierzchołek odlatuje, a dół zapada się w niski, bardzo jasny rządek.
 */
export interface Arcade {
  mesh: THREE.Mesh;
  /** Skręcenie 0–1, pęknięcie 0–1 (wierzchołek odlatuje) i żar 0–1. */
  twist: { value: number }; snap: { value: number }; heat: { value: number };
  /** Środek podstawy, w promieniach Słońca. */
  foot: THREE.Vector3;
}

export function arcade(up: THREE.Vector3, size: number, count: number, seed: number, time: { value: number }, turn = 0): Arcade {
  const r = rng(seed), long = 44, round = 5, at: number[] = [], shape: number[] = [], more: number[] = [], index: number[] = [];
  for (let k = 0; k < count; k++) {
    // Pętle stoją rzędem jedna za drugą, jak zwoje sprężyny; wyższe są w środku rzędu.
    const z = (k + 0.5) / count * 2 - 1 + (r() - 0.5) * 0.1, tall = 0.55 + 0.45 * Math.sqrt(1 - z * z * 0.8), wide = 0.72 + 0.4 * r(), high = tall * (0.7 + 0.55 * r()), thin = k % 4 === 1 ? 3.4 + 2.2 * r() : 0.3 + 0.7 * r() ** 2, phase = r();
    const first = at.length / 3;
    for (let i = 0; i <= long; i++) for (let j = 0; j < round; j++) {
      at.push(i / long, (j / round) * Math.PI * 2, thin);
      shape.push(z, wide, high, phase);
      more.push(r());
      if (i < long) { const a = first + i * round + j, b = first + i * round + ((j + 1) % round); index.push(a, b, a + round, b, b + round, a + round); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setAttribute('shape', new THREE.Float32BufferAttribute(shape, 4));
  g.setIndex(index);
  const n = up.clone().normalize(), base = V(0, 1, 0).cross(n).normalize(), side = base.clone().applyAxisAngle(n, turn), along = n.clone().cross(side).normalize();
  const twist = { value: 0 }, snap = { value: 0 }, heat = { value: 0 };
  const mesh = veil(g, {
    add: true, uniforms: { uTime: time, uUp: { value: n }, uSide: { value: side }, uAlong: { value: along }, uSize: { value: size }, uTwist: twist, uSnap: snap, uHeat: heat },
    vertex: /* glsl */ `
      attribute vec4 shape;
      uniform vec3 uUp, uSide, uAlong;
      uniform float uSize, uTwist, uSnap, uTime;
      varying float vV, vPhase, vRim, vThick;
      vec3 line(float v) {
        float a = v * 3.14159265, s = -cos(a) * shape.y * 0.62, h = sin(a);
        float sway = 0.03 * sin(uTime * 0.7 + shape.w * 40.0) * h;
        // Skręcanie: stopy rozjeżdżają się wzdłuż rzędu, a pętla puchnie. Po pęknięciu zostają niskie łuki.
        float z = shape.x * (1.15 - 0.35 * uTwist) + uTwist * s * 1.7 + sway;
        float grow = shape.z * (1.0 + 0.75 * uTwist) * mix(1.0, 0.42, uSnap);
        vec3 p = normalize(uUp + (uSide * s + uAlong * z) * uSize);
        return p * (0.99 + pow(max(h, 0.0), 0.85) * grow * uSize);
      }
      void main() {
        float v = position.x;
        vec3 c = line(v), t = normalize(line(min(1.0, v + 0.012)) - line(max(0.0, v - 0.012)));
        vec3 a = normalize(cross(t, uAlong + 0.001)), b = cross(t, a);
        vec3 q = (a * cos(position.y) + b * sin(position.y));
        vec4 mv = modelViewMatrix * vec4(c + q * position.z * uSize * (0.022 + 0.01 * uTwist), 1.0);
        vRim = abs(dot(normalize(normalMatrix * q), normalize(-mv.xyz)));
        vV = v; vPhase = shape.w; vThick = position.z;
        gl_Position = projectionMatrix * mv;
      }`,
    fragment: /* glsl */ `
      uniform float uTime, uFade, uHeat, uTwist;
      varying float vV, vPhase, vRim, vThick;
      void main() {
        // Gaz płynie wzdłuż pętli w obie strony i zbiera się kłębami.
        float way = vPhase > 0.5 ? 1.0 : -1.0, k = noise3(vec3(vV * 7.0 - way * uTime * 0.55, vPhase * 60.0, uTime * 0.12)) + 0.5 * noise3(vec3(vV * 19.0 - way * uTime * 1.1, vPhase * 90.0, 2.0));
        float glow = 0.22 + 0.75 * smoothstep(-0.35, 0.9, k);
        glow *= 0.55 + 0.45 * smoothstep(0.0, 0.25, min(vV, 1.0 - vV) + 0.1);
        vec3 cool = vec3(1.0, 0.2, 0.05), hot = vec3(1.0, 0.72, 0.36);
        vec3 c = mix(cool, hot, clamp(0.25 * uTwist + uHeat + 0.25 * k, 0.0, 1.0)) * (1.0 + 2.2 * uHeat);
        // Co czwarta pętla jest gruba i rzadka: razem wyglądają jak gaz, a nie jak druty.
        float body = vThick > 2.0 ? 0.3 * pow(max(vRim, 0.0), 2.6) : pow(max(vRim, 0.0), 1.2);
        gl_FragColor = vec4(c * glow * body * 1.15, uFade);
      }`,
  });
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;
  return { mesh, twist, snap, heat, foot: n.clone() };
}

/** Błysk: rozmyta kula światła, zawsze zwrócona do widza. `power` 0–1. */
export function flash(at: THREE.Vector3, size: number, color = '#ffd9a0'): { mesh: THREE.Mesh; power: { value: number } } {
  const power = { value: 0 };
  const mesh = veil(new THREE.PlaneGeometry(2, 2), {
    add: true, depthTest: false, uniforms: { uPower: power, uSize: { value: size }, uColor: { value: new THREE.Color(color) } },
    vertex: /* glsl */ `
      varying vec2 vP;
      uniform float uSize;
      void main() {
        vP = position.xy;
        vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        mv.xy += position.xy * uSize * length(modelMatrix[0].xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragment: /* glsl */ `
      varying vec2 vP;
      uniform vec3 uColor;
      uniform float uPower, uFade;
      void main() {
        float d = length(vP), a = atan(vP.y, vP.x);
        float core = exp(-d * d * 60.0) * 3.2, halo = exp(-d * 5.0) * 0.55 * smoothstep(1.0, 0.5, d);
        float ray = pow(max(0.0, cos(a * 2.0)), 60.0) * exp(-d * 3.4) * smoothstep(1.0, 0.4, d) * 0.8;
        gl_FragColor = vec4(mix(uColor, vec3(1.0), exp(-d * 9.0)) * (core + halo + ray) * uPower, uFade * step(0.001, uPower));
      }`,
  });
  mesh.position.copy(at);
  mesh.frustumCulled = false;
  mesh.renderOrder = 6;
  return { mesh, power };
}
