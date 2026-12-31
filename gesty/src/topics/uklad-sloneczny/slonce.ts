import * as THREE from 'three';
import { rng, V } from '../../playground/objects/shapes';
import { veil } from '../matter';
import { arcade, flash } from './petle';
import { skin } from './skora';

/** Miejsce głównego wybuchu: prawy brzeg tarczy, po stronie, po której w pokazie stoi Ziemia. */
export const SITE = V(0.93, 0.17, 0.325).normalize();
/** Grupy plam: kierunek i rozmiar. Pierwsza leży pod pętlami, które wybuchają, druga pośrodku tarczy. */
const SPOTS: [number, number, number, number][] = [
  [0.93, 0.17, 0.325, 0.085], [0.87, 0.1, 0.48, 0.05], [0.2, 0.27, 0.94, 0.1], [0.345, 0.225, 0.91, 0.062], [0.29, 0.325, 0.9, 0.036],
  [-0.56, -0.3, 0.77, 0.072], [-0.43, -0.265, 0.86, 0.042], [0.3, 0.24, -0.92, 0.07], [-0.8, 0.22, -0.55, 0.05],
];

/** Słońce o promieniu 1: wrząca powierzchnia z plamami, korona i pętle gazu. Bąble są większe niż naprawdę, bo prawdziwych by nie było widać. */
export function sun(time: { value: number }) {
  const group = new THREE.Group();
  const ball = skin(new THREE.SphereGeometry(1, 160, 100), /* glsl */ `
    /** x: ciemność plamy, y: jasny gaz dookoła niej. */
    vec2 spots(vec3 n, float px) {
      float dark = 0.0, warm = 0.0;
      vec4 at[${SPOTS.length}] = vec4[${SPOTS.length}](${SPOTS.map((s) => `vec4(${s.map((x) => x.toFixed(3)).join(', ')})`).join(', ')});
      vec3 q = n + 0.014 * vec3(noise3(n * 24.0), noise3(n * 24.0 + 9.0), noise3(n * 24.0 + 31.0));
      for (int i = 0; i < ${SPOTS.length}; i++) {
        vec3 c = normalize(at[i].xyz);
        float r = distance(q, c), d = r / at[i].w;
        if (d > 5.0) continue;
        // Półcień z promienistych włókien i czarny środek.
        float hair = noise3(normalize(q - c + 1e-5) * 11.0 + d * 0.7 + at[i].w * 50.0) * (1.0 - smoothstep(0.2, 0.6, px / at[i].w * 6.0));
        float half_ = smoothstep(1.05, 0.88, d) * (0.42 + 0.17 * hair), core = smoothstep(0.62, 0.46, d + 0.07 * hair);
        dark = max(dark, max(half_, 0.96 * core));
        warm = max(warm, exp(-pow(d / 2.6, 2.0)));
      }
      return vec2(dark, warm);
    }`, { uTime: time }, { raw: /* glsl */ `
      void main() {
        vec3 n = normalize(vAt), v = normalize(uEye - vAt);
        float px = max(length(dFdx(vAt)), length(dFdy(vAt))), mu = max(0.0, dot(n, v));
        vec3 flow = vec3(0.0, uTime * 0.05, uTime * 0.03);
        float big = fbm(n * 4.6 + flow, 3, px * 4.6), mid = fbm(n * 13.0 + 1.4 * big + flow * 2.0, 3, px * 13.0);
        // Bąbel: jasny środek i ciemniejsze brzegi, w których gaz opada.
        vec3 c = cells(n * 58.0 + 1.6 * mid + flow * 3.4);
        float seen = 1.0 - smoothstep(0.25, 0.75, px * 58.0), grain = mix(0.62, 0.5 + 0.34 * smoothstep(0.0, 0.5, c.y - c.x) * (0.5 + 0.9 * c.z) + 0.16 * fbm(n * 120.0 + flow * 5.0, 2, px * 120.0), seen);
        vec2 s = spots(n, px);
        // Ciemne nitki chłodniejszego gazu zawieszone nad tarczą.
        float thread = smoothstep(0.93, 0.99, 1.0 - abs(noise3(n * vec3(2.6, 5.2, 2.6) + 3.0 + 0.35 * mid))) * smoothstep(0.1, 0.45, noise3(n * 1.7 + 11.0));
        float heat = 0.34 + 0.46 * grain + 0.42 * big + 0.24 * mid + s.y * (0.22 + 0.5 * max(0.0, mid + 0.25)) + smoothstep(0.1, 0.5, big) * (1.0 - mu) * 0.8;
        heat *= (1.0 - 0.93 * s.x) * (1.0 - 0.5 * thread * (1.0 - s.x));
        // Ku brzegowi tarczy patrzymy w wyższe, chłodniejsze warstwy.
        float limb = 0.3 + 0.93 * mu - 0.23 * mu * mu, h = heat * limb;
        vec3 col = mix(vec3(0.42, 0.045, 0.004), vec3(1.0, 0.33, 0.045), smoothstep(0.05, 0.62, h));
        col = mix(col, vec3(1.0, 0.72, 0.34), smoothstep(0.6, 1.35, h));
        gl_FragColor = vec4(col * (0.22 + h) * mix(1.45, 1.22, uNear), cover(uFade));
      }` });
  group.add(ball);

  // Korona: światło słabnące szybko z odległością, z promienistymi smugami. Płat zawsze zwrócony do oka.
  const near = { value: 0 };
  const corona = veil(new THREE.PlaneGeometry(2, 2), {
    add: true, uniforms: { uTime: time, uNear: near },
    vertex: /* glsl */ `
      varying vec2 vP;
      void main() {
        vP = position.xy * 5.0;
        vec4 mv = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        // Płat prostopadły do linii oko–Słońce, a nie do ekranu: przy brzegu kadru korona rozeszłaby się z tarczą. Z bliska
        // widać też trochę mniej niż połowę kuli, więc brzeg tarczy leży dalej niż jeden promień.
        float unit = length(modelMatrix[0].xyz), away = max(1.02, length(mv.xyz) / unit);
        vec3 to = normalize(-mv.xyz), side = normalize(cross(vec3(0.0, 1.0, 0.0), to)), top = cross(to, side);
        mv.xyz += (side * vP.x + top * vP.y) * unit / sqrt(1.0 - 1.0 / (away * away));
        gl_Position = projectionMatrix * mv;
      }`,
    fragment: /* glsl */ `
      varying vec2 vP;
      uniform float uTime, uFade, uNear;
      void main() {
        float r = length(vP);
        vec2 d = vP / max(r, 1e-4);
        float ray = noise3(vec3(d * 2.6, uTime * 0.02 + r * 0.12)) + 0.6 * noise3(vec3(d * 7.0, 4.0 + uTime * 0.03 + r * 0.1)) + 0.35 * noise3(vec3(d * 18.0, 9.0 + r * 0.15));
        float a = smoothstep(0.9, 1.02, r);
        float fall = 0.55 * exp(-(r - 1.0) * 5.0) + 0.17 * exp(-(r - 1.0) * 1.5) * max(0.0, 1.0 + 0.75 * ray);
        // Z bliska przygaszona, żeby nie zalewała pętli przy brzegu tarczy.
        fall *= smoothstep(5.0, 2.2, r) * a * mix(1.0, 0.62, uNear);
        gl_FragColor = vec4(mix(vec3(1.0, 0.46, 0.17), vec3(1.0, 0.74, 0.5), smoothstep(0.0, 1.0, r * 0.4 - 0.35)) * fall, uFade);
      }`,
  });
  corona.frustumCulled = false;
  corona.renderOrder = 1;
  group.add(corona);

  const main = arcade(SITE, 0.19, 30, 77, time, 0.5), blast = flash(SITE.clone().multiplyScalar(1.07), 0.62);
  const others = [arcade(V(-0.86, 0.46, 0.2), 0.15, 20, 12, time, 1.1), arcade(V(-0.62, -0.74, 0.25), 0.12, 16, 31, time, 0.2), arcade(V(0.32, 0.93, 0.16), 0.13, 16, 45, time, 0.8), arcade(V(0.55, -0.8, 0.22), 0.1, 14, 58, time, 1.4)];
  group.add(main.mesh, blast.mesh, ...others.map((o) => o.mesh));
  others.forEach((o, i) => { o.twist.value = 0.15 + 0.12 * i; });
  return { group, ball, main, blast, near, others };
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
