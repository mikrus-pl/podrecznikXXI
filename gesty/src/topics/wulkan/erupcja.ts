import * as THREE from 'three';
import { rng, V } from '../../playground/objects/shapes';
import { matter, veil } from '../matter';
import { BEAT, type Dials, f, FLOOR, G, HEAT, noiseTexture, RIM, SHAPES, soften, TEXNOISE, way } from './wspolne';

/** Komin z magmą, wybuchy i słup popiołu. */

/** Kierunek światła zachodzącego słońca. */
export const SUN = way(-1.28).multiplyScalar(Math.cos(0.27)).setY(Math.sin(0.27)).normalize();
const WIND = way(1.9);
const START = V(0, FLOOR + 0.012, 0), TALL = 0.9, R0 = 0.026, SPREAD = 0.33;

/** Słup magmy od stropu komory do dna krateru, w całości: przecięto tylko skały wokół niego. */
export function conduit(time: THREE.IUniform<number>, pulse: THREE.IUniform<number>, dials: Dials): THREE.Mesh {
  const line: THREE.Vector2[] = [], from = -0.48, steps = 150;
  const wide = (y: number) => 0.0155 + 0.005 * Math.exp(-(y - from) / 0.022) + 0.0125 * Math.exp((y - FLOOR) / 0.028) + 0.0014 * Math.sin(y * 31) + 0.001 * Math.sin(y * 74 + 1);
  for (let i = 0; i <= steps; i++) { const y = from + (FLOOR + 0.004 - from) * (i / steps); line.push(new THREE.Vector2(wide(y), y)); }
  const top = wide(FLOOR + 0.004);
  for (let i = 1; i <= 8; i++) line.push(new THREE.Vector2(Math.max(0.0001, top * (1 - i / 8)), FLOOR + 0.004 + 0.003 * Math.sin((i / 8) * Math.PI * 0.5)));
  const m = new THREE.Mesh(new THREE.LatheGeometry(line, 72), matter({
    color: '#3a1208', roughness: 0.42, keep: 'float keep(vec3 p) { return once(0.02, uAge) - p.y; }', env: 0.5, uniforms: { uT: time, uN: { value: noiseTexture() }, uPulse: pulse, uAge: dials.uAge },
    head: `${TEXNOISE}${HEAT}${SHAPES}
      float gB, gS;
      /** Pęcherze: komórki jadące w górę, tym większe, im bliżej krateru. x = kopuła pęcherza, y = jego brzeg. */
      vec2 foam(vec3 p) {
        float up = clamp((p.y + 0.5) / 0.8, 0.0, 1.0), a = atan(p.x, p.z);
        vec2 best = vec2(0.0);
        for (int i = 0; i < 2; i++) {
          float k = i == 0 ? 95.0 : 190.0, v = i == 0 ? 6.4 : 9.5;
          vec2 q = vec2(a / 6.2831853 * (i == 0 ? 10.0 : 20.0), p.y * k - uT * v);
          vec2 id = floor(q), at = fract(q) - 0.5;
          float los = hash3(vec3(mod(id.x, i == 0 ? 10.0 : 20.0), id.y, float(i) + 3.0));
          float big = (0.06 + 0.40 * up * up) * step(1.0 - 0.14 - 0.36 * up, los) * (0.35 + 0.65 * fract(los * 17.0));
          if (big <= 0.05) continue;
          float d = length(at - (vec2(fract(los * 31.0), fract(los * 57.0)) - 0.5) * (0.9 - 2.0 * big)) / big;
          if (d < 1.0) best = vec2(sqrt(1.0 - d * d), smoothstep(0.55, 0.95, d));
        }
        // Wielki pęcherz: dochodzi do krateru w chwili wybuchu.
        float ph = fract(uT / ${f(BEAT)}), y = mix(-0.5, ${f(FLOOR)}, ph), len = 0.012 + 0.03 * ph * ph;
        float dy = (p.y - y) / len, e = max(abs(dy), abs(dy) * 0.9);
        if (e < 1.0) { float b = sqrt(1.0 - e * e); if (b > best.x) best = vec2(0.75 * b, 0.8 * smoothstep(0.6, 0.97, e)); }
        return best;
      }`,
    tint: 'vec3 tint(vec3 p, vec3 c, float px) { vec2 b = foam(p); gB = b.x; gS = b.y; return c; }',
    relief: 'float relief(vec3 p, float px) { return 0.0032 * foam(p).x; }',
    shine: /* glsl */ `vec3 shine(vec3 p, vec3 c) {
      vec3 q = vec3(p.x, p.y - uT * 0.055, p.z);
      float n = tfbm(q * vec3(95.0, 34.0, 95.0), 3);
      float top = smoothstep(${f(FLOOR - 0.001)}, ${f(FLOOR + 0.003)}, p.y);
      // Na dnie krateru lawa stygnie w ciemną, popękaną błonę.
      float t = 1110.0 + 150.0 * n - 90.0 * gB * (1.0 - gS) + 95.0 * gS;
      if (top > 0.0) { vec3 k = cells(vec3(p.xz * 190.0, uT * 0.12)); t = mix(t, 850.0 + 330.0 * smoothstep(0.3, 0.02, k.y - k.x) + 160.0 * uPulse, top); }
      return heat(t);
    }`,
  }));
  m.name = 'komin';
  soften(m.material as THREE.Material, -0.478, -0.448);
  return m;
}

/** Iskry i bomby: tory rzutu ukośnego liczone w shaderze, smuga wzdłuż prędkości. */
export function sparks(time: THREE.IUniform<number>, dials: Dials): THREE.Mesh {
  const n = 760, r = rng(404), corner: number[] = [], seed: number[] = [], idx: number[] = [];
  for (let i = 0; i < n; i++) {
    const s = [r(), r(), r()];
    for (const [x, y] of [[-1, 0], [1, 0], [-1, 1], [1, 1]]) { corner.push(x, y, i / n); seed.push(...s); }
    idx.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 2, i * 4 + 1, i * 4 + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(corner, 3));
  g.setAttribute('seed', new THREE.Float32BufferAttribute(seed, 3));
  g.setIndex(idx);
  g.boundingSphere = new THREE.Sphere(V(0, 0.4, 0), 0.5);
  const m = veil(g, {
    add: true, side: THREE.DoubleSide, uniforms: { uT: time, uFrom: dials.uFrom, uEvery: dials.uEvery, uKick: dials.uKick, uJet: dials.uJet },
    vertex: /* glsl */ `
      attribute vec3 seed;
      uniform float uT, uFrom, uEvery, uKick, uJet;
      varying vec3 vHot;
      varying vec2 vQ;
      ${SHAPES.slice(SHAPES.indexOf('float cone'))}
      float h1(float x) { x = fract(x * 0.1031); x *= x + 33.33; x *= x + x; return fract(x); }
      const float FALL = 0.125;
      vec3 way(vec3 v, float t) { float drag = 1.0 / (1.0 + 0.10 * t); return vec3(0.0, ${f(FLOOR + 0.008)}, 0.0) + vec3(v.x * t * drag, v.y * t - 0.5 * FALL * t * t, v.z * t * drag); }
      void main() {
        float i = position.z;
        // Większość wylatuje w wybuchu, reszta tryska bez przerwy.
        bool jet = i > 0.86;
        float beat = jet ? 1.7 : uEvery, shift = jet ? seed.x * 1.7 : seed.x * seed.x * 1.7;
        float clock = uT - uFrom - shift, k = floor(clock / beat), age = clock - k * beat;
        float a = 6.2831853 * h1(k * 7.31 + seed.y * 311.0), tilt = h1(k * 3.7 + seed.z * 173.0), force = h1(k * 11.9 + seed.x * 97.0 + seed.y * 13.0);
        float up = (jet ? 0.075 : 0.105 + 0.125 * force) * (0.85 + 0.3 * h1(k * 5.1));
        float side = (jet ? 0.014 : 0.068) * sqrt(tilt);
        vec3 v = vec3(sin(a) * side, up, cos(a) * side) * uKick;
        vec3 p = way(v, age), q = way(v, max(0.0, age - 0.055));
        float r = length(p.xz), low = r < ${f(RIM)} ? ${f(FLOOR)} : cone(r), under = low - p.y;
        float live = (1.0 - smoothstep(-0.002, 0.012, under)) * smoothstep(0.0, 0.05, age) * (jet ? uJet : 1.0);
        vec4 A = modelViewMatrix * vec4(p, 1.0), B = modelViewMatrix * vec4(q, 1.0);
        vec2 d = A.xy - B.xy;
        d = dot(d, d) > 0.0 ? normalize(d) : vec2(0.0, 1.0);
        float big = (jet ? 0.0011 : mix(0.0007, 0.0024, pow(seed.z, 7.0))) * length(modelMatrix[0].xyz) * live;
        vec4 at = mix(B, A, position.y);
        at.xy += vec2(-d.y, d.x) * position.x * big + d * (position.y * 2.0 - 1.0) * big;
        vQ = vec2(position.x, position.y);
        float cool = exp(-age * 0.55);
        vHot = mix(vec3(0.9, 0.09, 0.01), vec3(2.5, 0.85, 0.16), cool) * (0.4 + 0.7 * cool);
        gl_Position = projectionMatrix * at;
      }`,
    fragment: /* glsl */ `
      uniform float uFade;
      varying vec3 vHot;
      varying vec2 vQ;
      void main() {
        float s = max(0.0, 1.0 - vQ.x * vQ.x) * smoothstep(0.0, 0.8, vQ.y - 0.35 * vQ.x * vQ.x) * smoothstep(1.0, 0.86, vQ.y + 0.12 * vQ.x * vQ.x);
        gl_FragColor = vec4(vHot, s * uFade);
      }`,
  });
  m.name = 'iskry';
  m.renderOrder = 3;
  return m;
}

const axis = (h: number, out: THREE.Vector3) => out.copy(WIND).multiplyScalar(0.44 * h ** 1.55).add(START).setY(START.y + h);

/** Słup popiołu: chmura liczona wzdłuż promienia. Kłęby rosną razem z szerokością słupa, bo szum jest rozpięty w skali logarytmicznej. */
export function plume(time: THREE.IUniform<number>, pulse: THREE.IUniform<number>, eye: THREE.IUniform<THREE.Vector3>, dials: Dials): THREE.Mesh {
  const rows = 40, round = 22, pos: number[] = [], idx: number[] = [], c = V(0, 0, 0);
  for (let j = 0; j <= rows; j++) {
    const h = (TALL * 1.04 * j) / rows;
    axis(h, c);
    const r = (R0 + SPREAD * h) * 1.3;
    for (let i = 0; i <= round; i++) { const a = (i / round) * Math.PI * 2; pos.push(c.x + Math.sin(a) * r, c.y, c.z + Math.cos(a) * r); }
    if (j < rows) for (let i = 0; i < round; i++) { const a = j * (round + 1) + i, b = a + round + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  }
  const lid = pos.length / 3;
  axis(TALL * 1.04, c); pos.push(c.x, c.y, c.z);
  for (let i = 0; i < round; i++) idx.push(rows * (round + 1) + i, rows * (round + 1) + i + 1, lid);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = veil(g, {
    uniforms: { uT: time, uN: { value: noiseTexture() }, uPulse: pulse, uEye: eye, uFront: dials.uFront, uLift: dials.uLift, uAsh: dials.uAsh },
    fragment: /* glsl */ `
      varying vec3 vAt;
      uniform float uT, uFade, uPulse, uFront, uLift, uAsh;
      uniform vec3 uEye;
      uniform mediump sampler3D uN;
      const vec3 SUN = ${G(SUN)}, WIND = ${G(WIND)};
      vec2 tex(vec3 x, float lod) { return textureLod(uN, x * 0.125, lod).rg; }
      float wide(float h) { return ${f(R0)} + ${f(SPREAD)} * h; }
      vec3 off(vec3 p, float h) { return p - vec3(0.0, p.y, 0.0) - WIND * 0.44 * pow(max(h, 0.0), 1.55); }
      float dens(vec3 p, int detail) {
        float h = p.y - ${f(START.y)};
        if (h < 0.0 || h > ${f(TALL * 1.03)} || h > uFront) return 0.0;
        float R = wide(h);
        vec3 o = off(p, h) / R;
        // Czoło wznoszącej się chmury jest zaokrąglone.
        float rr = length(o) / (uFront > 2.0 ? 1.0 : sqrt(clamp((uFront - h) / (0.85 * wide(uFront)), 1e-4, 1.0)));
        if (rr > 1.32) return 0.0;
        vec3 q = vec3(o.x, log(R) / ${f(SPREAD)} - uLift, o.z);
        // Kłęby wywijają się na zewnątrz: środek unosi się szybciej niż brzeg.
        q.y += 0.3 * rr * rr;
        vec2 a = tex(q * 1.45, 0.0);
        vec2 b = tex(q * 3.1 + vec3(3.1, uT * 0.05, 1.7), 0.0);
        float d = 1.0 - rr + (a.g - 0.42) * 1.0 + (b.g - 0.42) * 0.62;
        if (detail > 0) {
          vec2 c = tex(q * 6.7 + vec3(b.r, a.r, 0.0) * 1.2, 0.0);
          d += (c.g - 0.45) * 0.28;
          if (detail > 1) d += (tex(q * 14.0 + a.r * 2.0, 0.0).g - 0.45) * 0.12;
        }
        // U góry słup rozwiewa się i rzednie.
        float thin = smoothstep(${f(TALL)}, ${f(TALL * 0.45)}, h + 0.16 * (a.r - 0.5));
        return max(0.0, d - 0.42 - 0.5 * (1.0 - thin)) * (0.35 + 0.65 * thin) * uAsh;
      }
      void main() {
        vec3 dir = normalize(vAt - uEye);
        float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
        float t = 0.0, clear = 1.0;
        vec3 sum = vec3(0.0);
        float R = wide(max(0.0, vAt.y - ${f(START.y)}));
        t = grain * 0.04 * R;
        for (int i = 0; i < 44; i++) {
          vec3 p = vAt + dir * t;
          float h = p.y - ${f(START.y)};
          R = wide(max(0.0, h));
          float stepLen = 0.066 * R;
          if (h < -0.01 || h > ${f(TALL * 1.05)}) break;
          if (i > 3 && length(off(p, h)) > 1.42 * R) break;
          float d = dens(p, 2);
          if (d > 0.004) {
            // Ile kłębów stoi na drodze słońca: stąd cienie w chmurze.
            float shade = dens(p + SUN * R * 0.10, 1) + 1.6 * dens(p + SUN * R * 0.28, 0) + 2.4 * dens(p + SUN * R * 0.62, 0);
            float open = 1.0 - clamp(1.2 * dens(p + vec3(0.0, R * 0.22, 0.0), 0), 0.0, 1.0);
            float sun = exp(-shade * 4.2), thick = 1.0 - exp(-d * 9.0);
            // Popiół jest ciemny, para jaśniejsza; więcej popiołu tuż po wybuchu, nisko w słupie.
            vec3 body = mix(vec3(0.13, 0.12, 0.118), vec3(0.31, 0.29, 0.285), smoothstep(0.03, 0.7, h)) / max(1.0, uAsh);
            vec3 light = vec3(3.3, 1.72, 0.92) * sun * (0.45 + 0.85 * thick) + vec3(0.26, 0.33, 0.52) * (0.2 + 0.8 * open) + vec3(0.07, 0.05, 0.055);
            // Od dołu chmurę oświetla lawa.
            light += vec3(6.0, 1.5, 0.22) * (0.6 + 1.2 * uPulse) * exp(-h * 15.0) * (0.35 + 0.65 * (1.0 - thick));
            float a = 1.0 - exp(-d * stepLen / R * 42.0);
            sum += clear * a * body * light;
            clear *= 1.0 - a;
            if (clear < 0.02) break;
          }
          t += stepLen * (d > 0.004 ? 1.0 : 1.35);
        }
        float alpha = 1.0 - clear;
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(sum / max(alpha, 1e-3), alpha * uFade);
      }`,
  });
  m.name = 'słup popiołu';
  m.renderOrder = 2;
  return m;
}
