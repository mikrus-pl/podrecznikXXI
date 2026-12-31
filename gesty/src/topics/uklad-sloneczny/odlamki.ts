import * as THREE from 'three';
import { fading, rng, V } from '../../playground/objects/shapes';
import { NOISE } from '../matter';
import { flash } from './petle';

/**
 * Zderzenie dwóch planet. Jednostką jest promień Ziemi, a czas (`age`) liczy się w sekundach od uderzenia: kula pęka na kawałki,
 * odłamki się rozlatują, zwalniają i spadają z powrotem, a z tych, które zostały na orbicie, zlepia się księżyc.
 */

/** Kula pocięta na nieregularne kawałki sięgające w głąb; każdy pamięta swój kierunek i swój los. */
function pieces(cells: number, seed: number): THREE.BufferGeometry {
  const ball = new THREE.IcosahedronGeometry(1, 19), p = ball.attributes.position as THREE.BufferAttribute, r = rng(seed);
  const cores = Array.from({ length: cells }, (_, i) => {
    const y = 1 - ((i + 0.5) / cells) * 2, a = i * 2.39996, q = Math.sqrt(1 - y * y);
    return V(Math.cos(a) * q + (r() - 0.5) * 0.3, y + (r() - 0.5) * 0.3, Math.sin(a) * q + (r() - 0.5) * 0.3).normalize();
  });
  const luck = cores.map(() => [r(), r(), r()]), faces = p.count / 3, own = new Int16Array(faces), mid = V(0, 0, 0), v = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0)];
  for (let f = 0; f < faces; f++) {
    mid.set(0, 0, 0);
    for (let k = 0; k < 3; k++) mid.add(v[k].fromBufferAttribute(p, f * 3 + k));
    mid.normalize();
    let best = -2;
    cores.forEach((c, i) => { const d = c.dot(mid); if (d > best) { best = d; own[f] = i; } });
  }
  const pos: number[] = [], core: number[] = [], fate: number[] = [], deep: number[] = [], normal: number[] = [];
  const DEEP = 0.42;
  const put = (q: THREE.Vector3, k: number, cell: number, inner: number, n: THREE.Vector3) => { pos.push(q.x * k, q.y * k, q.z * k); core.push(...cores[cell].toArray()); fate.push(...luck[cell]); deep.push(inner); normal.push(n.x, n.y, n.z); };
  const key = (q: THREE.Vector3) => `${Math.round(q.x * 5e3)},${Math.round(q.y * 5e3)},${Math.round(q.z * 5e3)}`, edges = new Map<string, [number, THREE.Vector3, THREE.Vector3]>(), side = V(0, 0, 0), down = V(0, 0, 0);
  for (let f = 0; f < faces; f++) {
    for (let k = 0; k < 3; k++) v[k].fromBufferAttribute(p, f * 3 + k).normalize();
    for (const q of v) put(q, 1, own[f], 0, q);
    for (const q of [v[0], v[2], v[1]]) put(q, DEEP, own[f], 1, down.copy(q).negate());
    for (let k = 0; k < 3; k++) {
      const a = v[k].clone(), b = v[(k + 1) % 3].clone(), ka = key(a), kb = key(b), id = ka < kb ? `${ka}|${kb}` : `${kb}|${ka}`, other = edges.get(id);
      if (!other) { edges.set(id, [f, a, b]); continue; }
      if (own[other[0]] === own[f]) continue;
      // Granica dwóch kawałków: każdy dostaje własną ścianę do środka kuli.
      for (const [g, s, e] of [[f, a, b], other] as const) {
        side.crossVectors(s, e).normalize().negate();
        for (const [q, m] of [[s, 1], [s, DEEP], [e, 1], [e, 1], [s, DEEP], [e, DEEP]] as const) put(q, m, own[g], 1, side);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  for (const [name, list, size] of [['position', pos, 3], ['normal', normal, 3], ['core', core, 3], ['fate', fate, 3], ['deep', deep, 1]] as const) g.setAttribute(name, new THREE.Float32BufferAttribute(list, size));
  ball.dispose();
  return g;
}

const LAVA = /* glsl */ `
  /** Zastygająca lawa: ciemna skorupa z żarzącymi się pęknięciami. */
  vec3 lava(vec3 p, float heat) {
    vec3 w = vec3(noise3(p * 2.3), noise3(p * 2.3 + 9.0), noise3(p * 2.3 + 21.0));
    float crack = pow(max(0.0, 1.0 - abs(noise3(p * 5.2 + 1.5 * w))), 11.0), fine = pow(max(0.0, 1.0 - abs(noise3(p * 12.0 + 2.4 * w))), 9.0), f = noise3(p * 4.0 + 2.0 * w) + 0.5 * noise3(p * 11.0 + 2.0 * w);
    vec3 c = mix(vec3(0.045, 0.026, 0.024), vec3(0.8, 0.12, 0.012), smoothstep(1.1 - heat, 1.9 - heat, 0.5 + 0.5 * f));
    return c * (0.8 + 0.3 * f) + vec3(1.0, 0.36, 0.07) * (crack + 0.4 * fine) * (0.12 + 1.1 * heat);
  }`;
const solid = (fragment: string, vertex: string, uniforms: Record<string, THREE.IUniform>, side: THREE.Side = THREE.FrontSide) => new THREE.ShaderMaterial({
  side, uniforms: { uFade: { value: 1 }, ...uniforms }, vertexShader: `${NOISE}\n${vertex}`, fragmentShader: `${NOISE}\n${LAVA}\n${fragment}`,
});

export function crash(time: { value: number }, map: THREE.IUniform, push: THREE.Vector3) {
  const group = fading(new THREE.Group(), () => (age.value >= 0 ? 1 : 0)), age = { value: -1 }, shared = { uAge: age, uTime: time };

  // --- kawałki obu planet ---
  const shatter = (cells: number, seed: number, size: number, earth: boolean, from: THREE.Vector3) => {
    const m = new THREE.Mesh(pieces(cells, seed), solid(/* glsl */ `
      varying vec3 vN, vAt, vCore; varying float vDeep, vHeat;
      uniform float uAge, uFade;
      ${earth ? 'uniform sampler2D uMap;' : ''}
      void main() {
        vec3 n = normalize(vAt), c;
        if (vDeep > 0.5) c = lava(vAt * 1.6 + vCore * 4.0, vHeat) * (0.55 + 0.6 * vHeat);
        else {
          ${earth ? `vec4 g = textureLod(uMap, vec2(0.5 + atan(-n.z, n.x) / 6.2831853, 0.5 + asin(clamp(n.y, -1.0, 1.0)) / 3.14159265), 0.0);
          c = mix(vec3(0.015, 0.07, 0.2), mix(vec3(0.07, 0.13, 0.035), vec3(0.45, 0.28, 0.13), g.g), smoothstep(0.42, 0.58, g.r));
          c = mix(c, vec3(0.7), 0.5 * smoothstep(0.1, 0.5, noise3(n * 4.0) + 0.4 * noise3(n * 11.0)));` : 'c = mix(vec3(0.34, 0.11, 0.04), vec3(0.5, 0.2, 0.08), 0.5 + 0.5 * noise3(n * 5.0));'}
          // Oświetla je blask wybuchu, a brzegi się przypalają.
          float lit = 0.22 + 0.9 * exp(-uAge * 0.8) + 0.4 * max(0.0, dot(normalize(vN), vec3(0.4, 0.6, 0.7)));
          c = mix(c * lit, lava(vAt * 2.0, vHeat * 0.6), smoothstep(0.0, 2.6, uAge) * 0.7);
        }
        gl_FragColor = vec4(c, uFade);
      }`, /* glsl */ `
      attribute vec3 core, fate; attribute float deep;
      uniform float uAge; uniform vec3 uPush, uFrom;
      varying vec3 vN, vAt, vCore; varying float vDeep, vHeat;
      vec3 turn(vec3 p, vec3 a, float w) { return p * cos(w) + cross(a, p) * sin(w) + a * dot(a, p) * (1.0 - cos(w)); }
      void main() {
        float t = max(uAge, 0.0), far = 0.9 + 3.6 * fate.y * fate.y, back = fate.z < 0.88 ? smoothstep(2.6, 6.2, t + fate.y) : 0.0;
        vec3 axis = normalize(fate - 0.5 + 0.01), middle = core * 0.74, dir = normalize(core + uPush * 0.45 + (fate - 0.5) * 0.7);
        float w = (0.5 + 1.8 * fate.x) * (1.0 - exp(-t * 0.6)) * 2.0;
        vec3 p = turn(position - middle, axis, w) * mix(1.0, 0.15, back) + middle * mix(1.0, 0.2, back);
        // Rozlot zwalnia, a potem przyciąganie ściąga kawałki z powrotem.
        p += dir * far * (1.0 - exp(-t * 1.25)) * (1.0 - back) + (fate.z < 0.88 ? vec3(0.0) : dir * t * 0.55);
        vN = normalMatrix * turn(normal, axis, w);
        vAt = position; vCore = core; vDeep = deep; vHeat = 0.35 + 0.65 * exp(-t * 0.16);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p + uFrom * (1.0 - smoothstep(0.0, 1.2, t)), 1.0);
      }`, { ...shared, uPush: { value: earth ? push : push.clone().negate() }, uFrom: { value: from }, ...(earth ? { uMap: map } : {}) }));
    m.scale.setScalar(size);
    m.frustumCulled = false;
    m.userData.untouchable = true;
    group.add(fading(m, () => (age.value < 11 ? 1 : 0)));
    return m;
  };
  shatter(84, 5, 1, true, V(0, 0, 0));
  shatter(46, 11, 0.68, false, push.clone().multiplyScalar(-1.5));

  // --- nowa, roztopiona Ziemia i zlepiający się księżyc ---
  const heat = { value: 1 }, molten = () => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), solid(/* glsl */ `
      varying vec3 vAt, vN, vV; uniform float uFade, uHeat, uTime;
      void main() {
        float mu = max(0.0, dot(normalize(vN), normalize(vV)));
        gl_FragColor = vec4(lava(vAt * 1.25 + vec3(0.0, uTime * 0.02, 0.0), uHeat) * (0.35 + 0.8 * mu) + vec3(1.0, 0.25, 0.05) * uHeat * 0.35 * pow(1.0 - mu, 2.0), uFade);
      }`, 'varying vec3 vAt, vN, vV; void main() { vAt = position; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }', { uHeat: heat, uTime: time }));
    m.userData.untouchable = true;
    group.add(fading(m, () => (m.scale.x > 0.02 ? 1 : 0)));
    return m;
  };
  const core = molten(), moon = molten();

  // --- iskry i pył: część wraca, część tworzy krążek, z którego powstaje księżyc ---
  const n = 9000, r = rng(71), fate = new Float32Array(n * 4), way = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    fate.set([r(), r(), r(), r()], i * 4);
    const u = r() * 2 - 1, a = r() * Math.PI * 2, q = Math.sqrt(1 - u * u);
    way.set([q * Math.cos(a), u * 0.75, q * Math.sin(a)], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(way, 3));
  g.setAttribute('fate', new THREE.BufferAttribute(fate, 4));
  const MOON = 2.9;
  const dust = new THREE.Points(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { ...shared, uFade: { value: 1 }, uReveal: { value: 1 }, uGlow: { value: 0 }, uPixel: { value: 15 } },
    vertexShader: /* glsl */ `
      attribute vec4 fate;
      uniform float uAge, uPixel, uFade;
      varying vec4 vC;
      void main() {
        float t = max(uAge, 0.0), stay = step(0.62, fate.x);
        vec3 out_ = position * (0.6 + 5.2 * fate.y * fate.y) * (1.0 - exp(-t * (0.9 + fate.z)));
        // Krążek: bliżej planety szybciej.
        float gather = smoothstep(7.2, 10.8, t + 1.6 * fate.w), far = mix(1.9 + 2.0 * fate.y, ${MOON.toFixed(2)}, gather), lead = t * 0.75;
        float a = lead + (fate.z - 0.5) * 6.2831853 * (1.0 - gather) + t * (0.9 * pow(1.9 / far, 1.5) - 0.42) * (1.0 - gather);
        vec3 ring = vec3(cos(a) * far, (fate.w - 0.5) * 0.28 * (1.0 - gather), -sin(a) * far);
        vec3 p = mix(mix(out_, vec3(0.0), smoothstep(2.4, 5.6, t + fate.y)), mix(out_, ring, smoothstep(2.0, 5.4, t)), stay);
        float heat = exp(-t * (0.22 + 0.5 * fate.z)), gone = stay > 0.5 ? 1.0 - 0.9 * gather : 1.0 - smoothstep(3.8, 5.6, t + fate.y);
        vC = vec4(mix(vec3(0.75, 0.32, 0.14), vec3(1.0, 0.72, 0.36), heat), gone * smoothstep(0.0, 0.05, t) * (0.35 + 0.6 * heat) * uFade);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = uAge < 0.0 ? 0.0 : clamp(uPixel * length(modelMatrix[0].xyz) * (1.2 + 3.0 * fate.w * fate.w) / -mv.z, 1.2, 9.0);
      }`,
    fragmentShader: 'varying vec4 vC; void main() { float d = length(gl_PointCoord - 0.5) * 2.0; if (d > 1.0) discard; gl_FragColor = vec4(vC.rgb, vC.a * smoothstep(1.0, 0.15, d)); }',
  }));
  dust.frustumCulled = false;
  dust.renderOrder = 5;
  dust.userData.untouchable = true;
  const blast = flash(V(0, 0, 0), 9, '#ffcf8a');
  group.add(dust, blast.mesh);
  const step = THREE.MathUtils.smoothstep;
  return {
    group, moon,
    /** `t` w sekundach od uderzenia; ujemne = jeszcze nic się nie stało. */
    set(t: number) {
      age.value = t;
      const whole = step(t, 2.8, 6.4);
      core.scale.setScalar(Math.max(0.01, 1.05 * whole));
      heat.value = 1 - 0.62 * step(t, 5, 13);
      const small = step(t, 7.8, 12);
      moon.scale.setScalar(Math.max(0.01, 0.27 * small));
      const a = t * 0.75;
      moon.position.set(Math.cos(a) * MOON, 0, -Math.sin(a) * MOON);
      blast.power.value = t < 0 ? 0 : step(t, 0, 0.08) * (1.5 * Math.exp(-t / 0.4) + 0.4 * Math.exp(-t / 1.8));
    },
  };
}
