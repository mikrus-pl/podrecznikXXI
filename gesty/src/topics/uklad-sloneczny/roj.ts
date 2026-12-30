import * as THREE from 'three';
import { mark, rng, V } from '../../playground/objects/shapes';
import { boulder, type Ice, icy, lump } from './bryla';

/**
 * Wnętrze pierścienia A, w metrach: X od Saturna, Y nad płaszczyznę pierścienia, Z przeciwnie do ruchu po orbicie.
 * Środek układu krąży razem z dużą bryłą, więc bryły bliżej Saturna wyprzedzają ją, a dalsze zostają w tyle.
 */
/** Ścinanie: 1,5 Ω. Naprawdę 0,0002 na sekundę (okres 13 h), tu 200 razy szybciej. */
const SHEAR = 0.04;
/** Odstęp skupisk wzdłuż orbity; po pochyleniu o ok. 22° daje ok. 60 m w poprzek, jak wynika z obserwacji sondy Cassini. */
const STEP = 160, LIFE = 90, YOUNG = 0.7;

/**
 * Skupiska rosną i rozpadają się: fala zagęszczeń pochyla się razem z przepływem, wzmacnia, a potem rozciąga i zanika.
 * To kinematyczny opis samograwitacyjnych „wakes”; ten sam wzór liczą shader i procesor.
 */
export const FLOW = /* glsl */ `
  /** Gęstość skupisk w danym miejscu: 1 to średnia. */
  float crest(vec2 at, float t) {
    float sum = 1.0;
    for (int j = 0; j < 2; j++) {
      float c = t / ${LIFE.toFixed(1)} + float(j) * 0.5, n = floor(c), k = c - n;
      float strain = ${YOUNG.toFixed(2)} + ${(SHEAR * LIFE).toFixed(3)} * k, env = sin(3.14159265 * k), b = ${((Math.PI * 2) / STEP).toFixed(8)} * (at.y - at.x * strain);
      float phase = b + 0.8 * sin(2.0 * b + 0.031 * at.x + n) + 0.7 * sin(b - 0.043 * at.x + 2.0 + 2.0 * n) + 2.4 * n + 1.7 * float(j);
      float peak = 0.5 + 0.5 * cos(phase);
      sum *= mix(1.0, 0.12 + 3.0 * peak * peak * peak * peak, env * env);
    }
    return sum;
  }
  vec2 gather(vec2 at, float t) {
    vec2 sum = vec2(0.0);
    for (int j = 0; j < 2; j++) {
      float c = t / ${LIFE.toFixed(1)} + float(j) * 0.5, n = floor(c), k = c - n;
      float strain = ${YOUNG.toFixed(2)} + ${(SHEAR * LIFE).toFixed(3)} * k, env = sin(3.14159265 * k);
      float kz = ${((Math.PI * 2) / STEP).toFixed(8)}, b = kz * (at.y - at.x * strain);
      float phase = b + 0.8 * sin(2.0 * b + 0.031 * at.x + n) + 0.7 * sin(b - 0.043 * at.x + 2.0 + 2.0 * n) + 2.4 * n + 1.7 * float(j);
      sum -= 1.12 * env * env * sin(phase) * vec2(-strain, 1.0) / (kz * (strain * strain + 1.0));
    }
    return sum;
  }`;
/** Jedna z dwóch fal zagęszczeń: faza, siła 0–1 i pochylenie w danym miejscu. */
function wave(j: number, x: number, z: number, t: number, out: { phase: number; env: number; strain: number }) {
  const c = t / LIFE + j * 0.5, n = Math.floor(c), k = c - n;
  out.strain = YOUNG + SHEAR * LIFE * k;
  out.env = Math.sin(Math.PI * k) ** 2;
  const b = ((Math.PI * 2) / STEP) * (z - x * out.strain);
  out.phase = b + 0.8 * Math.sin(2 * b + 0.031 * x + n) + 0.7 * Math.sin(b - 0.043 * x + 2 + 2 * n) + 2.4 * n + 1.7 * j;
}
const W = { phase: 0, env: 0, strain: 0 };
function gather(x: number, z: number, t: number, out: THREE.Vector2) {
  out.set(0, 0);
  for (let j = 0; j < 2; j++) {
    wave(j, x, z, t, W);
    const a = (-1.12 * W.env * Math.sin(W.phase)) / (((Math.PI * 2) / STEP) * (W.strain * W.strain + 1));
    out.x -= a * W.strain;
    out.y += a;
  }
}
function crest(x: number, z: number, t: number): number {
  let sum = 1;
  for (let j = 0; j < 2; j++) { wave(j, x, z, t, W); sum *= 1 + (0.12 + 3 * (0.5 + 0.5 * Math.cos(W.phase)) ** 4 - 1) * W.env; }
  return sum;
}

/** Zakres, w którym bryły liczy procesor ze zderzeniami. */
const NEAR = { x: 62, z: STEP / 2 };

/** Bryły i ziarna poza zasięgiem zderzeń: ruch liczy karta graficzna. */
function crowd(o: { count: number; box: number; wide: number; least: number; most: number; high: number; detail: number; hole?: [number, number]; seed: number; relief?: boolean }, ice: Ice, time: { value: number }, eye: { value: THREE.Vector4 }): THREE.Mesh {
  const r = rng(o.seed), base = new THREE.IcosahedronGeometry(1, o.detail);
  const idx = new Map<string, number[]>(), src = base.attributes.position as THREE.BufferAttribute;
  // Nieregularny kształt ze wspólnym przesunięciem dla wierzchołków w tym samym miejscu, inaczej bryłka by pękła.
  for (let i = 0; i < src.count; i++) { const k = [src.getX(i), src.getY(i), src.getZ(i)].map((v) => v.toFixed(3)).join(); idx.set(k, [...(idx.get(k) ?? []), i]); }
  const normal = new Float32Array(src.count * 3);
  for (const list of idx.values()) {
    const s = 0.74 + 0.5 * r(), p = V(src.getX(list[0]), src.getY(list[0]), src.getZ(list[0]));
    for (const i of list) { p.toArray(normal, i * 3); src.setXYZ(i, p.x * s * 1.12, p.y * s * 0.85, p.z * s); }
  }
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', src);
  g.setAttribute('normal', new THREE.BufferAttribute(normal, 3));
  g.instanceCount = o.count;
  const at = new Float32Array(o.count * 4), way = new Float32Array(o.count * 4);
  for (let i = 0; i < o.count; i++) {
    // Liczba brył rośnie jak odwrotność sześcianu rozmiaru: drobnych jest ogromnie dużo, wielkich bardzo mało.
    const a = 1 / o.least ** 2, b = 1 / o.most ** 2, size = 1 / Math.sqrt(a + (b - a) * r());
    const gauss = (r() + r() + r() + r() - 2) * 0.87;
    at.set([(r() - 0.5) * 2 * o.wide, gauss * o.high, (r() - 0.5) * o.box, size], i * 4);
    way.set([r(), r(), r(), r()], i * 4);
  }
  g.setAttribute('aAt', new THREE.InstancedBufferAttribute(at, 4));
  g.setAttribute('aWay', new THREE.InstancedBufferAttribute(way, 4));
  const m = icy({
    own: true, color: '#ffffff', roughness: 0.9, head: 'varying vec3 vTone;',
    relief: o.relief ? 'float relief(vec3 p, float px) { return 0.16 * fbm(p * 2.6 + vTone * 9.0, 4, px * 2.6); }' : undefined,
    tint: 'vec3 tint(vec3 p, vec3 c, float px) { return vTone * (0.86 + 0.3 * noise3(p * 3.1)); }',
  }, ice);
  const before = m.onBeforeCompile, key = m.customProgramCacheKey();
  m.onBeforeCompile = (s, renderer) => {
    before.call(m, s, renderer);
    s.uniforms.uT = time;
    s.uniforms.uEyeAt = eye;
    s.vertexShader = s.vertexShader
      .replace('void main() {', /* glsl */ `
        attribute vec4 aAt, aWay;
        uniform float uT;
        uniform vec4 uEyeAt;
        varying vec3 vTone;
        ${FLOW}
        mat3 spinOf(vec4 w, float t) {
          float a = w.x * 6.2831853 + t * (0.02 + 0.16 * w.y) * (w.z > 0.5 ? 1.0 : -1.0), c = cos(a), s = sin(a), b = w.w * 6.2831853;
          mat3 q = mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c);
          return mat3(cos(b), sin(b), 0.0, -sin(b), cos(b), 0.0, 0.0, 0.0, 1.0) * q;
        }
        void main() {
          mat3 spin = spinOf(aWay, uT);
          vec2 rest = vec2(aAt.x, aAt.z + ${SHEAR.toFixed(3)} * aAt.x * uT);
          rest.y -= ${o.box.toFixed(1)} * floor(rest.y / ${o.box.toFixed(1)} + 0.5);
          vec2 way = rest + gather(rest, uT);
          vec3 where = vec3(way.x, aAt.y * cos(uT * ${(SHEAR / 1.5).toFixed(4)} + aWay.z * 6.28), way.y);
          // Na brzegach obszaru bryły maleją do zera, więc nic nie wyskakuje.
          float size = aAt.w * smoothstep(${(o.box / 2).toFixed(1)}, ${(o.box * 0.42).toFixed(1)}, abs(rest.y)) * smoothstep(${o.wide.toFixed(1)}, ${(o.wide * 0.84).toFixed(1)}, abs(aAt.x)) * step(length(rest) / ${o.wide.toFixed(1)}, 0.55 + 0.75 * aWay.y);
          ${o.hole ? `size *= max(smoothstep(${o.hole[0] - 14}.0, ${o.hole[0]}.0, abs(aAt.x)), smoothstep(${o.hole[1] - 14}.0, ${o.hole[1]}.0, abs(rest.y)));` : ''}
          // Duża bryła w środku zmiata to, co wchodzi jej w drogę.
          float d = length(where);
          where *= max(1.0, 3.5 / max(d, 0.01));
          // Przed okiem zostają tylko drobiny: uEyeAt.w to szerokość wolnego przejścia od oka do dużej bryły.
          float s = clamp(dot(where, uEyeAt.xyz) / max(1.0, dot(uEyeAt.xyz, uEyeAt.xyz)), 0.0, 1.3);
          if (s > 0.02) size *= smoothstep(uEyeAt.w * 0.55, uEyeAt.w, length(where - uEyeAt.xyz * s));
          vTone = mix(vec3(0.88, 0.89, 0.9), vec3(0.66, 0.57, 0.47), aWay.w * aWay.w * 0.7) * (0.8 + 0.35 * aWay.y);`)
      .replace('vec3 objectNormal = vec3( normal );', 'vec3 objectNormal = spin * normal;')
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = spin * normal;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n transformed = spin * position * size + where;');
  };
  m.customProgramCacheKey = () => `${key}|roj|${o.box}|${o.wide}|${o.hole}`;
  const mesh = new THREE.Mesh(g, m);
  // Przy niskiej jakości rysuje się co druga bryła roju.
  mesh.userData.sparse = true;
  mesh.frustumCulled = false;
  mesh.receiveShadow = true;
  mesh.name = `rój ${o.box}`;
  return mesh;
}

export function swarm(time: { value: number }) {
  const group = new THREE.Group();
  const ice: Ice = { sun: { value: V(0, 1, 0) }, planet: { value: V(0, 0, 1) } };
  const view = { value: new THREE.Vector4(0, 0, 0, 1) };
  group.add(
    crowd({ count: 27000, box: STEP, wide: 88, least: 0.11, most: 0.26, high: 4, detail: 0, seed: 1 }, ice, time, view),
    crowd({ count: 5200, box: STEP, wide: 88, least: 0.26, most: 0.8, high: 4, detail: 1, seed: 6, relief: true }, ice, time, view),
    crowd({ count: 9000, box: STEP * 4, wide: 330, least: 0.6, most: 1.3, high: 4.6, detail: 0, hole: [NEAR.x, NEAR.z], seed: 2, relief: true }, ice, time, view),
    crowd({ count: 3600, box: STEP * 4, wide: 330, least: 1.3, most: 4.2, high: 4.2, detail: 1, hole: [NEAR.x, NEAR.z], seed: 3, relief: true }, ice, time, view),
    crowd({ count: 7000, box: STEP * 12, wide: 720, least: 2.1, most: 6.5, high: 4.2, detail: 0, hole: [320, 310], seed: 4 }, ice, time, view),
  );
  const hero = boulder(ice);
  group.add(hero.group);

  // --- bryły ze zderzeniami ---
  const N = 560, r = rng(314);
  const X = new Float32Array(N), Z = new Float32Array(N), Y = new Float32Array(N), R = new Float32Array(N), P = new Float32Array(N * 3), G = new Float32Array(N * 3), S = new Float32Array(N);
  const spin = Array.from({ length: N }, () => ({ axis: V(r() - 0.5, r() - 0.5, r() - 0.5).normalize(), phase: r() * 6.28, rate: (0.02 + 0.09 * r()) * (r() < 0.5 ? 1 : -1) }));
  for (let i = 0; i < N; i++) {
    const a = 1 / 0.75 ** 2, b = 1 / 4.4 ** 2;
    X[i] = (r() - 0.5) * 2 * NEAR.x; Z[i] = (r() - 0.5) * STEP;
    R[i] = i < 4 ? 3.2 + i * 0.35 : 1 / Math.sqrt(a + (b - a) * r());
    Y[i] = (r() + r() + r() - 1.5) * 1.5 * (4.6 - R[i] * 0.55);
  }
  // Kilka dużych brył blisko środka kadru, żeby od razu było widać różnicę rozmiarów.
  [[-15, -9], [-7, 22], [17, 18], [-26, 9]].forEach(([x, z], i) => { X[i] = x; Z[i] = z; Y[i] = [-1.5, 1.2, -2, 0.5][i]; });
  const paint = icy({
    own: true, color: '#ffffff', roughness: 0.86,
    relief: 'float relief(vec3 p, float px) { return 0.05 * fbm(p * 6.0, 4, px * 6.0); }',
    tint: `vec3 tint(vec3 p, vec3 c, float px) {
      float f = fbm(p * 4.0, 3, px * 4.0);
      return mix(c * (0.95 + 0.35 * f), vec3(0.5, 0.37, 0.27), 0.42 * smoothstep(0.05, 0.5, noise3(p * 1.9 + 3.0) + 0.5 * f));
    }`,
  }, ice);
  const fine = [31, 32, 33].map((s) => lump(s, 34)), rough = [41, 42, 43].map((s) => lump(s, 15));
  const kinds: { mesh: THREE.InstancedMesh; of: number[] }[] = [...fine, ...rough].map((g) => ({ mesh: new THREE.InstancedMesh(g, paint, N), of: [] }));
  for (let i = 0; i < N; i++) kinds[R[i] > 1.75 ? i % 3 : 3 + (i % 3)].of.push(i);
  const c = new THREE.Color();
  for (const k of kinds) {
    k.mesh.count = k.of.length;
    k.of.forEach((i, n) => k.mesh.setColorAt(n, c.set('#e6e6e4').lerp(new THREE.Color('#b3a08c'), 0.7 * chance(i) ** 2).multiplyScalar(0.82 + 0.28 * chance(i + 900))));
    k.mesh.frustumCulled = false;
    k.mesh.castShadow = k.mesh.receiveShadow = true;
    k.mesh.name = 'bryły';
    group.add(k.mesh);
  }

  const pull = new THREE.Vector2(), eye = V(0, 0, 0), back = new THREE.Matrix4(), m4 = new THREE.Matrix4(), p = V(0, 0, 0), q = new THREE.Quaternion(), size = V(1, 1, 1);
  const step = THREE.MathUtils.smoothstep;
  let fresh = true, last = 0;
  const move = (t: number, dt: number, level: number, watched: boolean) => {
    const jump = fresh || t - last > 0.6 || t < last;
    last = t;
    const ease = jump ? 1 : 1 - Math.exp(-dt * 0.9);
    for (let i = 0; i < N; i++) {
      let z = Z[i] + SHEAR * X[i] * t;
      z -= STEP * Math.floor(z / STEP + 0.5);
      gather(X[i], z, t, pull);
      const j = i * 3, x = X[i] + pull.x, y = Y[i] * Math.cos((t * SHEAR) / 1.5 + i * 2.4), w = z + pull.y;
      S[i] = R[i] * step(NEAR.z - Math.abs(z), 0, 13) * step(NEAR.x - Math.abs(X[i]), 0, 13);
      const wrapped = Math.abs(w - G[j + 2]) > 40;
      if (jump || wrapped) { P[j] = x; P[j + 1] = y; P[j + 2] = w; } else {
        P[j] += x - G[j]; P[j + 1] += y - G[j + 1]; P[j + 2] += w - G[j + 2];
        P[j] += (x - P[j]) * ease; P[j + 1] += (y - P[j + 1]) * ease; P[j + 2] += (w - P[j + 2]) * ease;
      }
      G[j] = x; G[j + 1] = y; G[j + 2] = w;
    }
    const reach = eye.length() || 1, open = watched ? 1 : 0, wide = 2.8 + 2.6 * step(level, 3.2, 3.8);
    for (let turn = 0; turn < (jump ? 14 : 3); turn++) for (let i = 0; i < N; i++) {
      const a = i * 3, ra = S[i];
      if (ra < 0.05) continue;
      for (let k = i + 1; k < N; k++) {
        const b = k * 3, sum = (ra + S[k]) * 0.94, dx = P[b] - P[a];
        if (dx > sum || dx < -sum) continue;
        const dz = P[b + 2] - P[a + 2];
        if (dz > sum || dz < -sum) continue;
        const dy = P[b + 1] - P[a + 1], d2 = dx * dx + dy * dy + dz * dz;
        if (d2 >= sum * sum || d2 < 1e-6) continue;
        // Lżejsza ustępuje cięższej.
        const d = Math.sqrt(d2), push = ((sum - d) / d) * 0.6, ma = ra ** 3, mb = S[k] ** 3, wa = mb / (ma + mb), wb = 1 - wa;
        P[a] -= dx * push * wa; P[a + 1] -= dy * push * wa; P[a + 2] -= dz * push * wa;
        P[b] += dx * push * wb; P[b + 1] += dy * push * wb; P[b + 2] += dz * push * wb;
      }
      // Duża bryła stoi w środku układu.
      const h = Math.hypot(P[a], P[a + 1], P[a + 2]) || 1, least = hero.radius * 1.12 + ra;
      if (h < least) { const f = least / h; P[a] *= f; P[a + 1] *= f; P[a + 2] *= f; }
      // Nic nie staje między okiem a oglądaną bryłą ani tuż przed okiem.
      if (open) {
        const s = Math.max(0, Math.min(1.1, (P[a] * eye.x + P[a + 1] * eye.y + P[a + 2] * eye.z) / (reach * reach)));
        const from = 0.1;
        if (s > from) {
          const ox = P[a] - eye.x * s, oy = P[a + 1] - eye.y * s, oz = P[a + 2] - eye.z * s, o = Math.hypot(ox, oy, oz) || 1, need = wide + ra + 6 * step(level, 3.6, 3) * s;
          if (o < need) { const f = (need / o - 1) * 0.5; P[a] += ox * f; P[a + 1] += oy * f; P[a + 2] += oz * f; }
        }
      }
    }
    fresh = false;
    for (const k of kinds) {
      k.of.forEach((i, n) => {
        const s = spin[i];
        k.mesh.setMatrixAt(n, m4.compose(p.set(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]), q.setFromAxisAngle(s.axis, s.phase + s.rate * t), size.setScalar(Math.max(1e-4, S[i]))));
      });
      k.mesh.instanceMatrix.needsUpdate = true;
    }
  };
  move(0, 0, 3, false);

  // Podpis „skupisko brył” trzyma się najgęstszego miejsca w pobliżu i powoli za nim idzie.
  const clump = mark(group, V(-14, 0, 12));
  const seek = (t: number, dt: number) => {
    let best = -1, at = 0;
    for (let z = -26; z <= 44; z += 2) { const v = crest(-14, z, t) * Math.exp(-Math.abs(z - clump.position.z) / 30); if (v > best) { best = v; at = z; } }
    clump.position.z += (at - clump.position.z) * (dt > 0 ? 1 - Math.exp(-dt * 1.5) : 1);
  };
  return {
    group, hero, marks: { center: mark(group, V(0, 0, 0)), clump, inner: mark(group, V(-46, 0, 14)), outer: mark(group, V(30, 0, 34)) },
    /** `sun` i `planet`: kierunki w przestrzeni sceny. */
    tick(t: number, level: number, dt: number, sun: THREE.Vector3, planet: THREE.Vector3, camera?: THREE.Camera) {
      if (level < 2.3) { fresh = true; return; }
      if (camera) {
        ice.sun.value.copy(sun).transformDirection(camera.matrixWorldInverse);
        ice.planet.value.copy(planet).transformDirection(camera.matrixWorldInverse);
        back.copy(group.matrixWorld).invert();
        eye.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(back);
      }
      view.value.set(eye.x, eye.y, eye.z, 3.4 + 2.6 * THREE.MathUtils.smoothstep(level, 3.1, 3.7));
      move(t, dt, level, !!camera && level > 2.9);
      seek(t, fresh ? 0 : dt);
      hero.tick(t, level, sun, camera);
      if (level > 3) hero.point(level > 3.9 ? camera : undefined, level > 3.9 ? dt : 0);
    },
  };
}

/** Stała liczba 0–1 przypisana do numeru bryły. */
function chance(i: number): number { const s = Math.imul(i + 11, 374761393); return ((s ^ (s >>> 13)) >>> 0) % 1000 / 1000; }
