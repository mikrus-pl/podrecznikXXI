import * as THREE from 'three';
import { rng, V } from '../../playground/objects/shapes';
import { veil } from '../matter';
import { weld } from '../mesh';
import { skin } from './skora';

/** Słońce o promieniu 1: fotosfera z granulami i plamami, korona i protuberancje. Wygładzone rozmiary granul są umowne. */
export function sun(time: { value: number }) {
  const group = new THREE.Group();
  const ball = skin(new THREE.SphereGeometry(1, 96, 64), /* glsl */ `
    /** Grupy plam w dwóch pasach po obu stronach równika. */
    float spots(vec3 n, float px) {
      float s = 0.0;
      vec3 at[7] = vec3[7](vec3(0.62, 0.3, 0.72), vec3(0.72, 0.26, 0.64), vec3(-0.35, 0.21, 0.91), vec3(-0.75, -0.3, 0.58), vec3(0.12, -0.27, 0.95), vec3(0.3, 0.24, -0.92), vec3(-0.8, 0.22, -0.55));
      float size[7] = float[7](0.075, 0.035, 0.05, 0.06, 0.04, 0.07, 0.05);
      vec3 q = n + 0.012 * vec3(noise3(n * 24.0), noise3(n * 24.0 + 9.0), noise3(n * 24.0 + 31.0));
      for (int i = 0; i < 7; i++) {
        float d = distance(q, normalize(at[i])) / size[i];
        s = max(s, 0.5 * smoothstep(1.0, 0.8, d) + 0.5 * smoothstep(0.55, 0.42, d));
      }
      return s;
    }`, { uTime: time }, { raw: /* glsl */ `
      void main() {
        vec3 n = normalize(vAt), v = normalize(uEye - vAt);
        float px = max(length(dFdx(vAt)), length(dFdy(vAt))), mu = max(0.0, dot(n, v));
        vec3 flow = vec3(0.0, uTime * 0.05, uTime * 0.03);
        float big = fbm(n * 5.0 + flow, 3, px * 5.0);
        vec3 c = cells(n * 34.0 + 0.6 * big + flow * 2.2);
        float seen = 1.0 - smoothstep(0.25, 0.7, px * 34.0);
        // Granula: jasny środek i ciemniejsze brzegi, w których gaz opada.
        float grains = mix(0.62, 0.3 + 0.7 * smoothstep(0.0, 0.3, c.y - c.x) * (0.75 + 0.5 * c.z), seen);
        float spot = spots(n, px);
        float faculae = smoothstep(0.12, 0.5, big) * (1.0 - mu) * 1.1;
        float heat = (0.62 + 0.5 * grains + 0.55 * big + faculae) * (1.0 - 0.9 * spot);
        // Ku brzegowi tarczy patrzymy w wyższe, chłodniejsze warstwy.
        float limb = 0.3 + 0.93 * mu - 0.23 * mu * mu;
        vec3 col = mix(vec3(1.0, 0.16, 0.015), vec3(1.0, 0.5, 0.13), sat(heat * limb * 1.1));
        col = mix(col, vec3(1.0, 0.78, 0.42), smoothstep(0.85, 1.6, heat * limb));
        gl_FragColor = vec4(col * heat * limb * 1.5, cover(uFade));
      }` });
  group.add(ball);

  // Korona: światło słabnące szybko z odległością, z promienistymi smugami. Płat zawsze zwrócony do oka.
  const corona = veil(new THREE.PlaneGeometry(2, 2), {
    add: true, uniforms: { uTime: time },
    vertex: /* glsl */ `
      varying vec2 vP;
      void main() {
        vP = position.xy * 5.0;
        vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        mv.xy += vP * length(modelMatrix[0].xyz);
        gl_Position = projectionMatrix * mv;
      }`,
    fragment: /* glsl */ `
      varying vec2 vP;
      uniform float uTime, uFade;
      void main() {
        float r = length(vP);
        vec2 d = vP / max(r, 1e-4);
        float ray = noise3(vec3(d * 2.6, uTime * 0.02 + r * 0.12)) + 0.6 * noise3(vec3(d * 7.0, 4.0 + uTime * 0.03 + r * 0.1)) + 0.35 * noise3(vec3(d * 18.0, 9.0 + r * 0.15));
        float a = smoothstep(0.9, 1.02, r);
        float fall = 0.55 * exp(-(r - 1.0) * 5.0) + 0.17 * exp(-(r - 1.0) * 1.5) * max(0.0, 1.0 + 0.75 * ray);
        fall *= smoothstep(5.0, 2.2, r) * a;
        gl_FragColor = vec4(mix(vec3(1.0, 0.46, 0.17), vec3(1.0, 0.74, 0.5), sat01(r * 0.4 - 0.35)) * fall, uFade);
      }`.replace('sat01(', 'smoothstep(0.0, 1.0, '),
  });
  corona.frustumCulled = false;
  corona.renderOrder = 1;
  group.add(corona);

  // Protuberancje: pętle gazu na niewidocznych liniach pola magnetycznego.
  const r = rng(77), loops: THREE.BufferGeometry[] = [];
  const feet: [number, number, number, number][] = [[0.95, 0.3, 0.1, 0.17], [-0.9, 0.42, 0.12, 0.13], [-0.6, -0.8, 0.1, 0.1], [0.45, 0.9, -0.05, 0.12], [0.75, -0.62, 0.2, 0.09]];
  for (const [x, y, z, high] of feet) {
    const up = V(x, y, z).normalize(), side = V(-y, x, 0.5 * (r() - 0.5)).cross(up).cross(up).normalize();
    for (let k = 0; k < 11; k++) {
      const wide = high * (0.45 + 0.75 * r()), h = high * (0.5 + 0.75 * r()), lean = up.clone().cross(side).multiplyScalar((r() - 0.5) * high * 0.7).addScaledVector(side, (r() - 0.5) * high * 0.5);
      const pts = Array.from({ length: 15 }, (_, i) => {
        const a = (i / 14) * Math.PI;
        return up.clone().addScaledVector(side, -Math.cos(a) * wide).normalize().multiplyScalar(0.985 + Math.sin(a) ** 0.8 * h).add(lean.clone().multiplyScalar(1 + 3 * Math.sin(a) * r()));
      });
      loops.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.0025 + 0.011 * r() ** 2, 6));
    }
  }
  const arcs = veil(weld(loops), {
    add: true, uniforms: { uTime: time },
    fragment: /* glsl */ `
      varying vec3 vAt, vN, vV;
      uniform float uTime, uFade;
      void main() {
        float k = 0.12 + 0.8 * max(0.0, 0.3 + fbm(vAt * 13.0 + vec3(0.0, uTime * 0.35, uTime * 0.2), 3, 0.0) * 2.2);
        k *= pow(abs(dot(normalize(vN), normalize(vV))), 1.3);
        gl_FragColor = vec4(vec3(1.0, 0.24, 0.07) * k * 1.25, uFade);
      }`,
  });
  arcs.renderOrder = 2;
  group.add(arcs);
  return { group, ball };
}

/** Gwiazdy: małe i nieruchome, gęstsze wzdłuż smugi Drogi Mlecznej, w barwach zależnych od temperatury. */
export function stars(count = 5200): THREE.Points {
  const r = rng(4242), pos = new Float32Array(count * 3), tint = new Float32Array(count * 3), size = new Float32Array(count);
  const pole = V(0.45, 0.62, 0.64).normalize(), d = V(0, 0, 0), c = new THREE.Color();
  for (let i = 0; i < count; i++) {
    for (;;) {
      d.set(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1);
      const l = d.length();
      if (l > 1 || l < 0.1) continue;
      d.divideScalar(l);
      if (r() < 0.22 + 0.78 * Math.exp(-((d.dot(pole) / 0.17) ** 2))) break;
    }
    d.multiplyScalar(60).toArray(pos, i * 3);
    // Im słabsze gwiazdy, tym jest ich więcej.
    const m = Math.min(1, 0.05 * Math.max(0.02, r()) ** -0.62);
    c.set(['#ffd2a1', '#fff4ea', '#f8f7ff', '#cad7ff', '#aabfff'][Math.floor(r() * 5)]).multiplyScalar(0.2 + 1.1 * m);
    c.toArray(tint, i * 3);
    size[i] = 1.05 + 1.3 * m;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('tint', new THREE.BufferAttribute(tint, 3));
  g.setAttribute('size', new THREE.BufferAttribute(size, 1));
  const o = new THREE.Points(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    // Zestaw nazw, po którym scena podaje gęstość ekranu (`uPixel`).
    uniforms: { uTime: { value: 0 }, uReveal: { value: 1 }, uGlow: { value: 0 }, uPixel: { value: 15 }, uFade: { value: 1 } },
    vertexShader: /* glsl */ `
      attribute vec3 tint; attribute float size;
      uniform float uPixel;
      varying vec3 vTint;
      void main() {
        vTint = tint;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = clamp(size * uPixel / 15.2, 1.0, 5.0);
      }`,
    fragmentShader: 'varying vec3 vTint; uniform float uFade; void main() { gl_FragColor = vec4(vTint * smoothstep(0.75, 0.2, length(gl_PointCoord - 0.5)), uFade); }',
  }));
  o.frustumCulled = false;
  o.renderOrder = -5;
  o.userData.untouchable = true;
  return o;
}
