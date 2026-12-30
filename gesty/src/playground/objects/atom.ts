import * as THREE from 'three';
import { around, between, type Body, bubble, cloud, EMBER, fading, glow, ICE, lines, mark, PAPER, V } from './shapes';

/**
 * Atom węgla-12 w trzech poziomach:
 *   1. jądro i dwie powłoki z elektronami,
 *   2. jądro: 6 protonów i 6 neutronów, w każdym trzy kwarki,
 *   3. wnętrze jednego nukleonu: kwarki, gluony i pary wirtualne.
 * Proporcje między poziomami są umowne: prawdziwe jądro jest ok. 60 tysięcy razy mniejsze od atomu.
 */
const NUCLEON = 0.082;
const COLORS = ['#ff4a4a', '#4dff7c', '#5a8cff'].map((c) => new THREE.Color(c));
const ANTI = ['#4dffff', '#ff5ce0', '#fff04d'].map((c) => new THREE.Color(c));

/** Sprężyna gluonu między dwoma punktami; dopisuje odcinki do `out`. */
function spring(out: Float32Array, at: number, a: THREE.Vector3, b: THREE.Vector3, steps: number, coils: number, radius: number, phase: number): number {
  const along = b.clone().sub(a);
  const u = new THREE.Vector3(0.31, 0.87, 0.38).cross(along).normalize();
  const w = along.clone().normalize().cross(u);
  const p = new THREE.Vector3(), q = new THREE.Vector3();
  const point = (t: number, o: THREE.Vector3) => {
    const s = Math.sin(Math.PI * t) ** 0.5 * radius;
    const k = t * coils * Math.PI * 2 + phase;
    return o.copy(a).addScaledVector(along, t).addScaledVector(u, Math.cos(k) * s).addScaledVector(w, Math.sin(k) * s);
  };
  for (let i = 0; i < steps; i++) {
    point(i / steps, p).toArray(out, at);
    point((i + 1) / steps, q).toArray(out, at + 3);
    at += 6;
  }
  return at;
}

function springs(strands: number, steps: number, coils: number, radius: number) {
  const data = new Float32Array(3 * strands * steps * 6);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(data, 3));
  const update = (quarks: THREE.Vector3[], t: number) => {
    let at = 0;
    const center = quarks[0].clone().add(quarks[1]).add(quarks[2]).divideScalar(3);
    quarks.forEach((q, i) => {
      for (let s = 0; s < strands; s++) at = spring(data, at, q, center, steps, coils, radius * (1 - s * 0.22), t * 5 + i * 2 + (s / strands) * Math.PI * 2);
    });
    g.attributes.position.needsUpdate = true;
  };
  return { g, update };
}

/**
 * Chmura elektronowa: gęstsza tam, gdzie elektron bywa częściej, czyli przy obu powłokach.
 * Liczona wzdłuż promienia patrzenia, więc to prawdziwa mgła z grubością, a nie rozsypane kropki.
 */
function haze(inner: number, outer: number) {
  const size = outer * 1.3;
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.BackSide, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uFade: { value: 1 }, uShell: { value: new THREE.Vector3(inner, outer, size) } },
    vertexShader: /* glsl */ `
      varying vec3 vTo, vEye;
      void main() {
        vTo = position;
        vEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vTo, vEye;
      uniform float uTime, uFade;
      uniform vec3 uShell;
      float hash(vec3 p) { p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float noise(vec3 x) {
        vec3 i = floor(x), f = fract(x);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
                   mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
      }
      void main() {
        vec3 d = normalize(vTo - vEye);
        float b = dot(vEye, d), c = dot(vEye, vEye) - uShell.z * uShell.z;
        float q = b * b - c;
        if (q <= 0.0) discard;
        q = sqrt(q);
        float near = max(0.0, -b - q), far = -b + q;
        const int N = 22;
        float h = (far - near) / float(N);
        // Losowe przesunięcie startu zamienia widoczne warstwy w drobne ziarno.
        float t = near + h * fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
        vec3 sum = vec3(0.0);
        for (int i = 0; i < N; i++) {
          vec3 p = vEye + d * t;
          float r = length(p);
          float a = (r - uShell.x) / 0.085, e = (r - uShell.y) / 0.13;
          float k = exp(-a * a) * 0.95, l = exp(-e * e) * 0.62;
          float n = noise(p * 4.2 + vec3(uTime * 0.16, -uTime * 0.11, uTime * 0.13));
          float w = 0.25 + 1.5 * n * n;
          sum += (k * vec3(0.42, 0.74, 1.0) + l * vec3(0.22, 0.42, 1.0)) * w * h;
          t += h;
        }
        gl_FragColor = vec4(sum * 0.5 * uFade, 1.0);
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(size, 40, 28), m);
  // Mgły nie da się złapać: chwytamy za sfery i jądro.
  mesh.userData.untouchable = true;
  return mesh;
}

export function carbon(): Body {
  const root = new THREE.Group();

  // --- powłoki i elektrony ---
  const shells = fading(new THREE.Group(), between(0, 1));
  const K = 0.46, L = 0.98;
  const mist = haze(K, L);
  shells.add(mist, bubble(K, '#7fc4ff', 0.34, 64), bubble(L, '#5f9dff', 0.26, 80));
  const orbits = [
    { r: K, tilt: [0.5, 0, 0.35], phase: 0, speed: 2.2 }, { r: K, tilt: [-0.9, 0.4, -0.3], phase: 2.4, speed: 2.2 },
    { r: L, tilt: [1.25, 0, 0.2], phase: 0.4, speed: 1 }, { r: L, tilt: [0.35, 0, 1.05], phase: 2.1, speed: 1 },
    { r: L, tilt: [-0.45, 0.5, -0.95], phase: 3.9, speed: 1 }, { r: L, tilt: [-1.2, 0.3, 0.55], phase: 5.3, speed: 1 },
  ];
  const ball = new THREE.SphereGeometry(0.032, 20, 14);
  /**
   * Elektron nie jedzie po orbicie jak po szynie: przeskakuje w pobliżu swojej trajektorii,
   * a po poprzednich miejscach zostają gasnące ślady.
   */
  const GHOSTS = 6;
  const electrons = orbits.map((o) => {
    const plane = new THREE.Group();
    plane.rotation.set(o.tilt[0], o.tilt[1], o.tilt[2]);
    const circle = Array.from({ length: 120 }, (_, i) => [i, i + 1]).flat().map((i) => V(Math.cos((i / 120) * Math.PI * 2) * o.r, 0, Math.sin((i / 120) * Math.PI * 2) * o.r));
    const dot = new THREE.Mesh(ball, new THREE.MeshBasicMaterial({ color: '#e6f7ff' }));
    const ghosts = Array.from({ length: GHOSTS }, () => {
      const g = glow(0.055, '#8fd2ff');
      g.userData.untouchable = true;
      return g;
    });
    plane.add(lines(circle, ICE, 0.12), dot, ...ghosts);
    shells.add(plane);
    // `off` to odchylenie od trajektorii: wzdłuż niej, od środka i ponad płaszczyznę orbity.
    return { ...o, dot, ghosts, off: V(0, 0, 0), goal: V(0, 0, 0), until: 0, last: 0, born: Array(GHOSTS).fill(-9) as number[] };
  });
  /** Losowo wokół zera, najczęściej blisko niego. */
  const near = () => Math.random() + Math.random() + Math.random() - 1.5;
  const hop = (e: (typeof electrons)[number], t: number, dt: number) => {
    if (t > e.until || e.until - t > 1) {
      // W miejscu, z którego elektron znika, zostaje ślad.
      const g = e.ghosts[e.last];
      g.position.copy(e.dot.position);
      e.born[e.last] = t;
      e.last = (e.last + 1) % GHOSTS;
      const wide = e.r === K ? 0.6 : 0.42;
      e.goal.set(near() * wide, near() * 0.11, near() * 0.15);
      e.until = t + 0.16 + Math.random() * 0.34;
    }
    e.off.lerp(e.goal, 1 - Math.exp(-dt * 26));
    const a = e.phase + t * e.speed * 0.7 + e.off.x, d = e.r + e.off.y;
    e.dot.position.set(Math.cos(a) * d, e.off.z, Math.sin(a) * d);
    e.ghosts.forEach((g, i) => {
      const age = (t - e.born[i]) / 0.9;
      g.material.uniforms.uStrength.value = age < 1 ? 0.6 * (1 - age) ** 2 : 0;
      g.scale.setScalar(1 + Math.max(0, Math.min(1, age)) * 1.2);
    });
  };
  root.add(shells);

  // --- jądro: 12 nukleonów w wierzchołkach dwudziestościanu, stykających się ze sobą ---
  const nucleus = new THREE.Group();
  root.add(nucleus);
  const spots = [...new Map(Array.from({ length: 60 }, (_, i) => {
    const p = new THREE.Vector3().fromBufferAttribute(new THREE.IcosahedronGeometry(1).getAttribute('position'), i);
    return [p.toArray().map((n) => n.toFixed(2)).join(), p] as const;
  })).values()];
  const body = new THREE.SphereGeometry(NUCLEON, 32, 22);
  const bead = new THREE.SphereGeometry(0.0145, 18, 12);
  const quarkPaint = COLORS.map((c) => new THREE.MeshBasicMaterial({ color: c.clone() }));
  const small = springs(1, 34, 5, 0.007);
  const springPaint = new THREE.LineBasicMaterial({ color: PAPER, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending });
  springPaint.userData.opacity = 0.75;
  const smallQuarks: THREE.Object3D[][] = [];
  const nucleons = spots.map((spot, i) => {
    const proton = [0, 3, 4, 7, 9, 10].includes(i);
    const g = new THREE.Group();
    g.position.copy(spot).multiplyScalar(NUCLEON * 1.9);
    g.rotation.set(i * 1.7, i * 0.9, i * 2.3);
    const skin = fading(new THREE.Mesh(body, new THREE.MeshStandardMaterial({
      color: proton ? '#ff5a2a' : '#8397ad', roughness: 0.42, emissive: proton ? '#6a1a00' : '#121a24',
    })), between(0, 1));
    const glass = fading(bubble(NUCLEON, proton ? '#ff7a45' : '#9fc0e6', 1.15), between(1.9, 3, 0));
    const inside = fading(new THREE.Group(), between(1.8, 2.1));
    const quarks = quarkPaint.map((m) => new THREE.Mesh(bead, m));
    inside.add(...quarks, new THREE.LineSegments(small.g, springPaint));
    smallQuarks.push(quarks);
    g.add(skin, glass, inside);
    nucleus.add(g);
    return { g, proton, glass };
  });
  let chosen = nucleons[0];
  for (const n of nucleons) {
    // Na trzecim poziomie zostaje tylko nukleon, do którego wchodzimy.
    n.g.userData.fade = (level: number) => (n === chosen ? 1 : between(0, 2.1)(level));
  }

  // --- wnętrze nukleonu ---
  const core = fading(new THREE.Group(), between(2.9, 3));
  const S = NUCLEON;
  const bigBead = new THREE.SphereGeometry(S * 0.115, 32, 22);
  const paint = COLORS.map((c) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.75, roughness: 0.3 }));
  const halos = COLORS.map((c) => bubble(S * 0.2, `#${c.getHexString()}`, 0.9, 32));
  const big = paint.map((m, i) => {
    const o = new THREE.Group();
    o.add(new THREE.Mesh(bigBead, m), halos[i]);
    core.add(o);
    return o;
  });
  const large = springs(3, 90, 8, S * 0.075);
  const thick = new THREE.LineBasicMaterial({ color: '#ffe2a8', transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending });
  thick.userData.opacity = 0.85;
  core.add(new THREE.LineSegments(large.g, thick));
  core.add(cloud(2600, (_i, r, p, c) => {
    around(r, V(0, 0, 0), S * 0.95, p);
    c.copy(EMBER).lerp(PAPER, r()).multiplyScalar(0.28);
  }, 31));
  const PAIRS = 26;
  const speck = new THREE.InstancedMesh(new THREE.SphereGeometry(S * 0.034, 14, 10), new THREE.MeshBasicMaterial({ color: '#ffffff' }), PAIRS * 2);
  speck.frustumCulled = false;
  const bonds = new THREE.BufferGeometry();
  const bondData = new Float32Array(PAIRS * 6);
  bonds.setAttribute('position', new THREE.BufferAttribute(bondData, 3));
  const link = new THREE.LineBasicMaterial({ color: PAPER, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending });
  link.userData.opacity = 0.5;
  const linkLines = new THREE.LineSegments(bonds, link);
  linkLines.frustumCulled = false;
  core.add(speck, linkLines);
  const sea = Array.from({ length: PAIRS }, (_, i) => ({ born: -i * 0.09, life: 1, at: V(0, 0, 0), dir: V(1, 0, 0) }));
  nucleons[0].g.add(core);
  const seaMark = mark(core, V(-S * 0.55, -S * 0.5, S * 0.2));
  const glueMark = mark(core, V(0, 0, 0));

  const q = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0)];
  /** Trzy kwarki krążą wokół środka, zbliżają się i oddalają; nigdy nie stoją w jednej płaszczyźnie. */
  const place = (t: number, size: number) => q.forEach((v, i) => {
    const a = t * 0.9 + (i / 3) * Math.PI * 2;
    const d = size * (0.52 + 0.1 * Math.sin(t * 1.7 + i * 2.1));
    v.set(Math.cos(a) * d, Math.sin(t * 1.1 + i * 2.4) * size * 0.28, Math.sin(a) * d);
  });
  const color = new THREE.Color();
  const m4 = new THREE.Matrix4(), scale = new THREE.Vector3(), still = new THREE.Quaternion(), spot = new THREE.Vector3();
  let clock = 0;
  root.userData.tick = (t: number, level: number, dt: number) => {
    // Im głębiej wchodzimy, tym spokojniejsze jądro: nie może uciekać spod palców.
    clock += dt * Math.max(0, 1 - (level - 1) * 1.1);
    nucleus.rotation.set(clock * 0.25, clock * 0.4, 0);
    if (level < 1.9) {
      for (const e of electrons) hop(e, t, dt);
      mist.material.uniforms.uTime.value = t;
    }
    if (level < 1.3) return;
    // Wymiana gluonu: co chwilę dwa kwarki zamieniają się ładunkiem kolorowym.
    const beat = t / 1.3, step = Math.floor(beat), mix = Math.min(1, (beat - step) * 4);
    const order = (n: number, i: number) => { const p = [[0, 1, 2], [1, 0, 2], [1, 2, 0], [2, 1, 0], [2, 0, 1], [0, 2, 1]][((n % 6) + 6) % 6]; return p[i]; };
    for (let i = 0; i < 3; i++) {
      color.copy(COLORS[order(step - 1, i)]).lerp(COLORS[order(step, i)], mix);
      quarkPaint[i].color.copy(color);
      paint[i].color.copy(color);
      paint[i].emissive.copy(color);
      ((halos[i].material as THREE.ShaderMaterial).uniforms.uColor.value as THREE.Color).copy(color);
    }
    place(t, NUCLEON);
    small.update(q, t);
    for (const set of smallQuarks) set.forEach((o, i) => o.position.copy(q[i]));
    if (level < 2.3) return;
    big.forEach((o, i) => o.position.copy(q[i]));
    large.update(q, t);
    glueMark.position.copy(q[1]).multiplyScalar(0.5);
    sea.forEach((s, i) => {
      let age = (t - s.born) / s.life;
      if (age > 1 || age < 0) {
        s.born = t + (age > 1 ? 0 : -Math.random());
        s.life = 0.5 + Math.random() * 0.9;
        s.at.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize().multiplyScalar(S * 0.85 * Math.cbrt(Math.random()));
        s.dir.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize();
        speck.setColorAt(i * 2, COLORS[i % 3]);
        speck.setColorAt(i * 2 + 1, ANTI[i % 3]);
        if (speck.instanceColor) speck.instanceColor.needsUpdate = true;
        age = Math.max(0, (t - s.born) / s.life);
      }
      const open = Math.sin(Math.PI * age);
      for (const k of [0, 1]) {
        spot.copy(s.at).addScaledVector(s.dir, (k ? -1 : 1) * open * S * 0.12);
        spot.toArray(bondData, i * 6 + k * 3);
        speck.setMatrixAt(i * 2 + k, m4.compose(spot, still, scale.setScalar(open)));
      }
    });
    speck.instanceMatrix.needsUpdate = true;
    bonds.attributes.position.needsUpdate = true;
  };
  root.userData.tick(0, 1, 0);

  const shellMark = mark(shells, V(-K * 0.75, K * 0.62, 0.1)), outerMark = mark(shells, V(L * 0.72, L * 0.62, 0.1));
  const firstProton = nucleons.find((n) => n.proton)!, firstNeutron = nucleons.find((n) => !n.proton)!;
  const inner = { name: 'WNĘTRZE PROTONU', note: '' };
  const quarkLabels = big.map((at) => ({ text: '', at: at as THREE.Object3D }));
  const third = {
    ...inner, anchor: core as THREE.Object3D, radius: S * 1.05,
    labels: [...quarkLabels, { text: 'gluony: wiążą kwarki', at: glueMark }, { text: 'pary kwark–antykwark', at: seaMark }],
    enter: (camera: THREE.Vector3) => {
      const p = new THREE.Vector3();
      chosen = [...nucleons].sort((a, b) => a.g.getWorldPosition(p).distanceTo(camera) - b.g.getWorldPosition(p).distanceTo(camera))[0];
      chosen.g.add(core);
      third.name = chosen.proton ? 'WNĘTRZE PROTONU' : 'WNĘTRZE NEUTRONU';
      third.note = `${chosen.proton ? 'dwa kwarki u i jeden d' : 'jeden kwark u i dwa d'} · średnica ok. 1,7 femtometra · głębszego poziomu fizyka nie zna`;
      const up = chosen.proton ? 2 : 1;
      quarkLabels.forEach((l, i) => { l.text = i < up ? 'kwark u, ładunek +2/3' : 'kwark d, ładunek −1/3'; });
    },
  };
  return {
    root,
    levels: [
      {
        name: 'CAŁY ATOM', note: 'jądro i dwie powłoki elektronów · średnica ok. 0,15 nanometra', anchor: root, radius: 1.06,
        labels: [
          { text: 'jądro', at: nucleus }, { text: 'powłoka K: 2 elektrony', at: shellMark }, { text: 'powłoka L: 4 elektrony', at: outerMark },
          { text: 'chmura: tu może być elektron', at: mark(shells, V(L * 0.5, -L * 0.82, 0.2)) },
        ],
      },
      {
        name: 'JĄDRO', note: '6 protonów i 6 neutronów, w każdym trzy kwarki · średnica ok. 5 femtometrów', anchor: nucleus, radius: 0.255,
        labels: [{ text: 'proton: kwarki u, u, d', at: firstProton.g }, { text: 'neutron: kwarki u, d, d', at: firstNeutron.g }],
      },
      third,
    ],
  };
}
