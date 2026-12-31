import * as THREE from 'three';
import { between, type Body, fading, type Level, type Look, mark, rng, V } from '../../playground/objects/shapes';
import { veil } from '../matter';
import { everywhere, sheet } from './arkusz';
import { grains, hunt, stadium } from './dodatki';
import { core, NUCLEON } from './jadro';
import { type Act, facing, type Film, lesson, type Part, PARTS, type Scene, SCENES } from './pokaz';

/**
 * Atom węgla-12 w prawdziwej skali: 1 jednostka = 150 pikometrów. Jądro jest ok. 30 tysięcy razy mniejsze od atomu,
 * więc na poziomie 1 naprawdę go nie widać, a droga do niego prowadzi przez pustkę.
 *   1. chmura sześciu elektronów z orbitali atomowych (wykładniki Clementiego i Raimondiego),
 *   2. jądro: 6 protonów i 6 neutronów, które cały czas się poruszają,
 *   3. wnętrze protonu: trzy kwarki w polu gluonów i rodzące się na chwilę pary kwark–antykwark.
 */
const PM = 1 / 150, FM = PM * 1e-3, BOHR = 52.918 * PM;
const Z1 = 5.6727 / BOHR, Z2 = 1.6083 / BOHR, ZP = 1.5679 / BOHR;
const TAU = Math.PI * 2, smooth = THREE.MathUtils.smoothstep;

/** Gęstość elektronów powłoki razy r²: jak często elektron bywa w tej odległości od jądra. */
const radial = (z: number, n: number) => (r: number) => r ** (2 * n) * Math.exp(-2 * z * r);

/** Losowe miejsca z danego rozkładu odległości. */
function sampler(f: (r: number) => number, reach: number) {
  const N = 900, sum = new Float64Array(N + 1);
  for (let i = 1; i <= N; i++) sum[i] = sum[i - 1] + f(((i - 0.5) / N) * reach);
  return (u: number) => {
    const goal = u * sum[N];
    let a = 0, b = N;
    while (b - a > 1) { const m = (a + b) >> 1; if (sum[m] < goal) a = m; else b = m; }
    return ((a + (goal - sum[a]) / Math.max(1e-300, sum[b] - sum[a])) / N) * reach;
  };
}

/** Kropki: każda to jedno z możliwych miejsc elektronu. Po chwili gaśnie i zapala się w innym. */
function cloudOfPlaces(count: number) {
  const r = rng(6), inner = sampler(radial(Z1, 1), 0.6), s = sampler(radial(Z2, 2), 3), pz = sampler(radial(ZP, 2), 3);
  const place = (shell: number) => {
    if (shell === 0) { const u = r() * 2 - 1, a = r() * TAU, d = inner(r()), q = Math.sqrt(1 - u * u); return [d * q * Math.cos(a), d * u, d * q * Math.sin(a)]; }
    if (shell === 1) { const u = r() * 2 - 1, a = r() * TAU, d = s(r()), q = Math.sqrt(1 - u * u); return [d * q * Math.cos(a), d * u, d * q * Math.sin(a)]; }
    // Dwa elektrony 2p w dwóch orbitalach: razem dają gęstość proporcjonalną do sin² kąta od osi, czyli gruby pierścień.
    let u = 0;
    do u = r() * 2 - 1; while (r() > 1 - u * u);
    const a = r() * TAU, d = pz(r()), q = Math.sqrt(1 - u * u);
    return [d * q * Math.cos(a), d * u, d * q * Math.sin(a)];
  };
  const sets = [0, 1, 2].map(() => new Float32Array(count * 3)), kind = new Float32Array(count), seed = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const shell = i % 3;
    kind[i] = shell;
    seed[i] = r();
    for (const set of sets) set.set(place(shell), i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(sets[0], 3));
  g.setAttribute('second', new THREE.BufferAttribute(sets[1], 3));
  g.setAttribute('third', new THREE.BufferAttribute(sets[2], 3));
  g.setAttribute('kind', new THREE.BufferAttribute(kind, 1));
  g.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uFade: { value: 1 }, uSize: { value: 1 }, uFew: { value: 0 } },
    vertexShader: /* glsl */ `
      attribute vec3 second, third;
      attribute float kind, seed;
      uniform float uTime, uSize, uFew;
      varying vec3 vTint;
      varying float vLight;
      void main() {
        float beat = uTime * (0.16 + 0.1 * seed) + seed * 3.0, k = fract(beat), n = uFew > 0.5 ? 0.0 : mod(floor(beat), 3.0);
        vec3 p = n < 0.5 ? position : n < 1.5 ? second : third;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float flash = exp(-k * 9.0);
        // Pierwsze kropki pokazu są duże i nie gasną, żeby dało się je zobaczyć pojedynczo.
        gl_PointSize = clamp(uSize * mix(0.0085 + 0.012 * flash, 0.036, uFew) / max(1e-6, -mv.z), 1.0, 40.0);
        vTint = kind < 0.5 ? vec3(1.0, 0.72, 0.38) : kind < 1.5 ? vec3(0.42, 0.7, 1.0) : vec3(0.3, 0.92, 0.9);
        vTint = mix(vTint, vec3(1.0), flash * 0.45);
        vLight = smoothstep(0.0, 0.015, k) * (0.13 * smoothstep(1.0, 0.55, k) + 0.75 * flash) * (kind < 0.5 ? 0.3 : 1.0);
        vLight = mix(vLight, 0.95, uFew);
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vTint; varying float vLight; uniform float uFade;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        gl_FragColor = vec4(vTint, max(0.0, 1.0 - d) * vLight * uFade);
      }`,
  });
  const points = new THREE.Points(g, m);
  points.frustumCulled = false;
  points.userData.untouchable = true;
  return points;
}

/** Ta sama gęstość jako ciągła mgła: całka wzdłuż promienia patrzenia, zagęszczona przy jądrze. */
function density() {
  const f = (n: number) => n.toFixed(5);
  // Szczyty rozkładów służą do ustalenia jasności obu powłok.
  const top1 = (1 / Z1) ** 2 * Math.exp(-2), top2 = (2 / Z2) ** 4 * Math.exp(-4), topP = (2 / ZP) ** 4 * Math.exp(-4);
  const mesh = veil(new THREE.SphereGeometry(2.1, 48, 32), {
    add: true, side: THREE.BackSide, uniforms: { uEye: { value: new THREE.Vector3() } },
    vertex: 'varying vec3 vAt; void main() { vAt = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragment: /* glsl */ `
      varying vec3 vAt;
      uniform vec3 uEye;
      uniform float uFade;
      void main() {
        vec3 d = normalize(vAt - uEye);
        float mid = -dot(uEye, d), miss = length(uEye + d * mid);
        const int N = 34;
        float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
        vec3 sum = vec3(0.0);
        float scale = 0.035 + miss * 0.35, wide = asinh(2.1 / scale);
        for (int i = 0; i < N; i++) {
          float u = ((float(i) + grain) / float(N) * 2.0 - 1.0) * wide, t = mid + sinh(u) * scale, h = cosh(u) * scale * 2.0 * wide / float(N);
          if (t < 0.0) continue;
          vec3 p = uEye + d * t;
          float r = length(p), up = p.y / max(r, 1e-6);
          float k = r * r * exp(-${f(2 * Z1)} * r) / ${top1.toExponential(5)};
          float s = r * r * r * r * exp(-${f(2 * Z2)} * r) / ${top2.toExponential(5)};
          float q = r * r * r * r * exp(-${f(2 * ZP)} * r) / ${topP.toExponential(5)} * (1.0 - up * up) * 1.5;
          sum += h * (k * vec3(1.0, 0.5, 0.16) * 1.1 + s * vec3(0.1, 0.24, 0.62) * 0.55 + q * vec3(0.06, 0.42, 0.5) * 0.6);
        }
        gl_FragColor = vec4(sum * 0.4, uFade);
      }`,
  });
  return mesh;
}

const COLOR = [[1, 0.2, 0.16], [0.25, 0.95, 0.35], [0.25, 0.45, 1]];
const ORDERS = [[0, 1, 2], [1, 0, 2], [1, 2, 0], [2, 1, 0], [2, 0, 1], [0, 2, 1]];
/** Okolica pary kwark–antykwark, która ma podpis. */
const SPOT = V(-0.42, -0.5, 0.42);

/** Promień patrzenia w układzie obiektu, liczony w procesorze: w shaderze zabrakłoby dokładności przy tak małej skali. */
const RAY = 'varying vec3 vAt; void main() { vAt = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';

/** Wnętrze protonu: energia pola gluonów, gęstsza na „rurach” między kwarkami. */
function protonField(quarks: THREE.Vector3[], colors: THREE.Color[]) {
  return veil(new THREE.SphereGeometry(1.02, 48, 32), {
    side: THREE.BackSide, uniforms: { uEye: { value: new THREE.Vector3() }, uQ: { value: quarks }, uC: { value: colors }, uWeb: { value: 1 }, uBare: { value: 0 } },
    vertex: RAY,
    fragment: /* glsl */ `
      varying vec3 vAt;
      uniform vec3 uEye, uQ[3], uC[3];
      uniform float uFade, uTime, uWeb, uBare;
      float rod(vec3 p, vec3 b) { float h = clamp(dot(p, b) / max(dot(b, b), 1e-6), 0.0, 1.0); return length(p - b * h); }
      void main() {
        vec3 d = normalize(vAt - uEye);
        float b = dot(uEye, d), c = dot(uEye, uEye) - 1.0, q = b * b - c;
        if (q <= 0.0) discard;
        q = sqrt(q);
        float t = max(0.0, -b - q), end = -b + q;
        const int N = 44;
        float h = (end - t) / float(N);
        t += h * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
        vec3 hub = (uQ[0] + uQ[1] + uQ[2]) / 3.0, sum = vec3(0.0);
        float clear = 1.0;
        for (int i = 0; i < N; i++) {
          vec3 p = uEye + d * t;
          float r = length(p), edge = smoothstep(1.0, 0.6, r);
          // Energia pola układa się w kłębiące się włókna, które rodzą się i znikają.
          float w = noise3(p * 2.7 + vec3(uTime * 0.23, -uTime * 0.17, uTime * 0.2));
          float a1 = 1.0 - abs(noise3(p * 4.6 + w * 0.9 + vec3(-uTime * 0.31, uTime * 0.26, 0.0)));
          float a2 = 1.0 - abs(noise3(p * 9.5 + w * 1.6 + vec3(0.0, -uTime * 0.45, uTime * 0.38)));
          float web = a1 * a1 * a1 * a1 * (0.35 + 0.65 * a2 * a2) * smoothstep(-0.55, 0.5, w) * uWeb;
          vec3 z = p - hub;
          float tube = min(rod(z, uQ[0] - hub), min(rod(z, uQ[1] - hub), rod(z, uQ[2] - hub)));
          float flux = exp(-tube * tube * 130.0) * (0.35 + 1.1 * a2 * a2 * a2) * (1.0 - uBare);
          float dense = (web * 1.9 + flux * 3.2) * edge;
          vec3 hot = mix(vec3(0.42, 0.1, 0.75), vec3(1.0, 0.26, 0.06), smoothstep(-0.35, 0.35, w));
          vec3 glow = mix(hot, vec3(1.0, 0.7, 0.32), smoothstep(0.45, 0.95, web)) * web * 3.6 + vec3(1.0, 0.8, 0.46) * flux * 6.0;
          if (uBare < 1.0) for (int k = 0; k < 3; k++) { float a = length(p - uQ[k]) + uBare; glow += uC[k] * (exp(-a * a * 60.0) * 2.2 + smoothstep(0.085, 0.045, a) * 26.0); dense += smoothstep(0.085, 0.045, a) * 24.0; }
          sum += clear * glow * edge * h;
          clear *= exp(-dense * h * 1.9);
          t += h;
        }
        // Proton nie ma twardej skórki: tylko słaby brzeg, żeby było widać, gdzie się kończy.
        float rim = pow(max(0.0, 1.0 - q), 2.0) * smoothstep(0.0, 0.32, q);
        sum += vec3(0.9, 0.34, 0.3) * rim * 0.3;
        gl_FragColor = vec4(sum, uFade * clamp(1.0 - clear + rim * 0.2 + dot(sum, vec3(0.4)), 0.0, 1.0));
        gl_FragColor.rgb /= max(gl_FragColor.a / max(uFade, 1e-3), 0.08);
      }`,
  });
}

/** Tempo poziomów. Zegar pokazu liczy prawdziwe sekundy, więc musi je znać. */
const PACE = [1, 0.4, 0.22];
const LOOK: Look = { top: '#101a2c', bottom: '#04060b', glow: 0.5, blur: 0, hollow: 0, shadow: 0, exposure: 1 };

export function atom(): Body {
  const root = new THREE.Group();

  // --- poziom 1 ---
  const mist = fading(density(), between(0, 1.3));
  const places = fading(cloudOfPlaces(21000), between(0, 1.3));
  root.add(mist, places);
  // Pokaz zaczyna od kilku kropek i dokłada następne, aż zrobi się z nich chmura. Liczba rośnie wykładniczo, więc liczymy jej logarytm.
  const ALL = Math.log(21000), cast = { now: ALL, rate: 0 }, few = () => 1 - smooth(cast.now, Math.log(60), Math.log(6000));

  const NAMES = Object.keys(PARTS) as Part[], on = Object.fromEntries(NAMES.map((k) => [k, k === 'cloud' ? 1 : 0])) as Film['on'], film: Film = { act: null, sec: 0, dt: 0, on };
  const play = (act: Act | null) => {
    Object.assign(film, { act, sec: 0 });
    if (act === 'chmura') Object.assign(cast, { now: Math.log(9), rate: 1.05 });
    else cast.rate = 5;
  };
  // Z głębi do ostatniego kroku wylatujemy przez własną chmurę atomu, a dopiero z daleka widać go obok innych.
  const outer = between(0, 1.3), away = (level: number) => 1 - smooth(level, 1.02, 1.16), cloud = (level: number) => Math.max(on.cloud, 0.6 * on.world * (1 - away(level)));
  // Z bliska środek chmury zlewa się w białą plamę, więc świeci słabiej: przelot nie kończy się błyskiem.
  const near = (level: number) => 1 - 0.75 * smooth(level, 1.03, 1.22);
  mist.userData.fade = (level: number) => outer(level) * near(level) * Math.max(on.haze, cloud(level) * (1 - few()));
  places.userData.fade = (level: number) => outer(level) * near(level) * cloud(level);
  const spots = places.geometry.attributes.position as THREE.BufferAttribute, pick = (...list: number[]) => list.map((i) => V(0, 0, 0).fromBufferAttribute(spots, i));
  const dust = { places: spots.array as Float32Array, size: places.material.uniforms.uSize };
  // Zgadywanka: numery kropek, które się zapalą, i tych, w których ktoś ich szuka; każde trafienie jest daleko od zgadnięcia.
  const paper = sheet(dust, film), chase = hunt(pick(16, 35, 4, 28, 13, 64, 23, 55, 7), pick(8, 25, 58, 31, 61, 62, 50, 65, 53), film), bowl = stadium(), world = everywhere(dust);
  for (const [g, k] of [[paper.group, 'paper'], [chase.group, 'hunt'], [bowl.group, 'stadium']] as const) root.add(fading(g, (level) => outer(level) * on[k]));
  root.add(fading(world.group, (level) => away(level) * on.world));
  // Niewidzialny uchwyt, żeby chmurę dało się złapać palcami.
  const handle = new THREE.Mesh(new THREE.SphereGeometry(0.62, 24, 16), new THREE.MeshBasicMaterial({ visible: false }));
  root.add(handle);

  // --- poziom 2: nukleony w femtometrach ---
  const nucleus = core(film), { balls, skin } = nucleus;
  nucleus.group.scale.setScalar(FM);
  root.add(nucleus.group);

  // --- poziom 3 ---
  const inside = new THREE.Group();
  inside.scale.setScalar(NUCLEON);
  nucleus.group.add(inside);
  const quarks = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0)], tints = COLOR.map((c) => new THREE.Color().setRGB(c[0], c[1], c[2]));
  const field = fading(protonField(quarks, tints), between(2.55, 3));
  inside.add(field);
  // Pary kwark–antykwark: rodzą się z energii pola, rozchodzą na chwilę i znikają.
  const PAIRS = 16;
  const pairs = fading(veil(new THREE.SphereGeometry(1, 16, 12), {
    fragment: `varying vec3 vN, vV; uniform float uFade; varying vec3 vTone;
      void main() { float f = abs(dot(normalize(vN), normalize(vV))); gl_FragColor = vec4(vTone * (0.35 + 1.5 * f * f), uFade * smoothstep(0.0, 0.5, f)); }`,
    vertex: `varying vec3 vN, vV, vTone; attribute vec3 tone;
      void main() { vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vN = normalMatrix * mat3(instanceMatrix) * normal; vV = -mv.xyz; vTone = tone; gl_Position = projectionMatrix * mv; }`,
  }), between(2.7, 3));
  const dots = new THREE.InstancedMesh(pairs.geometry, pairs.material, PAIRS * 2);
  dots.userData = pairs.userData;
  const tone = new Float32Array(PAIRS * 6);
  for (let i = 0; i < PAIRS; i++) {
    const c = COLOR[i % 3];
    // Antykwark ma barwę dopełniającą.
    tone.set(c, i * 6);
    tone.set(c.map((x) => 1.05 - x), i * 6 + 3);
  }
  dots.geometry.setAttribute('tone', new THREE.InstancedBufferAttribute(tone, 3));
  dots.frustumCulled = false;
  dots.renderOrder = 2;
  inside.add(dots);

  const pearls = grains(film), bare = () => Math.min(1, on.plain + on.gauge);
  inside.add(fading(pearls.group, between(2.9, 3)));
  dots.userData.fade = (level: number) => between(2.7, 3)(level) * (1 - bare());

  const cloudMark = (x: number, y: number, z: number) => mark(root, V(x, y, z));
  const kMark = cloudMark(0.06, 0.045, 0.03), pMark = cloudMark(0.72, -0.05, 0.3), dotMark = cloudMark(-0.75, -0.25, 0.25);
  const quarkMarks = quarks.map(() => mark(inside, V(0, 0, 0))), glueMark = mark(inside, V(0, 0, 0)), pairMark = mark(inside, V(0, 0, 0));

  const inverse = new THREE.Matrix4(), eye = V(0, 0, 0), m4 = new THREE.Matrix4(), p = V(0, 0, 0), size = V(1, 1, 1), none = new THREE.Quaternion(), hub = V(0, 0, 0), lamp = V(0, 0, 0), way = V(0, 0, 0), from = V(0, 0, 0);
  const look = (o: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>, camera: THREE.Camera) => {
    (o.material.uniforms.uEye.value as THREE.Vector3).copy(eye.setFromMatrixPosition(camera.matrixWorld)).applyMatrix4(inverse.copy(o.matrixWorld).invert());
  };
  const hash = (n: number) => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
  root.userData.tick = (t: number, level: number, dt: number, l?: { camera: THREE.PerspectiveCamera }) => {
    if (l?.camera) {
      root.updateWorldMatrix(true, true);
      for (const o of [mist, skin, field]) if (o.visible) look(o, l.camera);
      const h = l.camera.isPerspectiveCamera ? 1 / Math.tan(THREE.MathUtils.degToRad(l.camera.fov / 2)) : 2.6;
      // Wielkość kropki rośnie z wysokością okna.
      places.material.uniforms.uSize.value = h * 620;
      lamp.set(-0.5, 0.75, 0.6).normalize().applyQuaternion(l.camera.quaternion).transformDirection(inverse.copy(nucleus.group.matrixWorld).invert());
      (skin.material.uniforms.uLight.value as THREE.Vector3).copy(lamp);
    }
    const scene: Scene | null = film.act && SCENES[film.act];
    film.dt = dt / PACE[(scene ? scene.level : Math.max(1, Math.min(3, Math.round(level)))) - 1];
    if (scene && Math.abs(level - scene.level) < 0.03) film.sec += film.dt;
    // Dodatki poziomu, z którego właśnie wychodzimy, zostają na nim i znikają razem z nim.
    for (const k of NAMES) if (!scene || PARTS[k] === scene.level) {
      const to = scene ? scene[k] ?? 0 : k === 'cloud' ? 1 : 0;
      if (on[k] !== to) on[k] = Math.abs(to - on[k]) < 0.005 ? to : on[k] + (to - on[k]) * (1 - Math.exp(-film.dt * 5));
    }
    paper.tick();
    chase.tick();
    places.material.uniforms.uTime.value = t;
    if (cast.now !== ALL) {
      cast.now = Math.min(ALL, cast.now + dt * cast.rate);
      places.geometry.setDrawRange(0, Math.round(Math.exp(cast.now)));
    }
    places.material.uniforms.uFew.value = few();
    if (level < 1.2) return;
    nucleus.tick(t, level);
    inside.position.copy(balls[0].position);
    if (level < 2.3) return;
    field.material.uniforms.uTime.value = t;
    hub.set(0, 0, 0);
    quarks.forEach((q, i) => {
      const a = t * 0.55 + (i / 3) * TAU, d = 0.46 + 0.12 * Math.sin(t * 0.9 + i * 2.1);
      q.set(Math.cos(a) * d, Math.sin(t * 0.67 + i * 2.4) * 0.34, Math.sin(a) * d * 0.85);
      hub.addScaledVector(q, 1 / 3);
      quarkMarks[i].position.copy(q);
    });
    if (bare() > 0) pearls.tick();
    field.material.uniforms.uBare.value = bare();
    field.material.uniforms.uWeb.value = 1 - 0.78 * on.plain + 0.3 * on.gauge;
    // Oddziaływanie przez gluony: co chwilę dwa kwarki wymieniają się ładunkiem kolorowym; razem zawsze są trzy różne.
    const beat = t / 1.7, n = Math.floor(beat), k = Math.min(1, (beat - n) * 5);
    const was = ORDERS[((n - 1) % 6 + 6) % 6], now = ORDERS[(n % 6 + 6) % 6];
    tints.forEach((c, i) => { const x = COLOR[was[i]], y = COLOR[now[i]]; c.setRGB(x[0] + (y[0] - x[0]) * k, x[1] + (y[1] - x[1]) * k, x[2] + (y[2] - x[2]) * k); });
    glueMark.position.copy(hub).lerp(quarks[1], 0.45);
    for (let i = 0; i < PAIRS; i++) {
      const life = 1.1 + hash(i) * 1.2, a = t / life + hash(i + 40), c = Math.floor(a), f = a - c, s = i * 13 + c * 7;
      const u = hash(s) * 2 - 1, v = hash(s + 1) * TAU, q = Math.sqrt(1 - u * u), rad = 0.82 * Math.cbrt(0.12 + 0.88 * hash(s + 2));
      from.set(q * Math.cos(v) * rad, u * rad, q * Math.sin(v) * rad);
      // Para z podpisem rodzi się zawsze w tej samej okolicy: inaczej podpis skakałby po całym protonie.
      if (i === 2) from.multiplyScalar(0.12).add(SPOT);
      way.set(hash(s + 3) - 0.5, hash(s + 4) - 0.5, hash(s + 5) - 0.5).normalize();
      const open = Math.max(0, Math.sin(Math.PI * Math.min(1, f * (i === 2 ? 1 : 1.5))));
      for (const side of [0, 1]) dots.setMatrixAt(i * 2 + side, m4.compose(p.copy(from).addScaledVector(way, (side ? -1 : 1) * open * 0.1), none, size.setScalar(Math.max(1e-4, 0.032 * open))));
      if (i === 2) pairMark.position.copy(from);
    }
    dots.instanceMatrix.needsUpdate = true;
  };
  root.userData.tick(0, 3, 0);

  const levels: Level[] = [
      {
        show: 'Z czego jest zrobiony świat?',
        name: 'Atom węgla', note: 'Atomy to maleńkie okruszki, z których zrobione jest wszystko: stół, powietrze i Ty. To atom węgla, a z węgla jest rysik ołówka. Kropki pokazują, gdzie bywają elektrony, czyli drobiny wokół środka.',
        model: 'Proporcje są prawdziwe: środek atomu jest tak mały, że go nie widać. Kolory wybraliśmy sami.',
        anchor: root, radius: 0.92, view: V(0.25, 0.42, 1), look: LOOK,
        labels: [
          { text: 'środek atomu: 30 tysięcy razy mniejszy', at: nucleus.group, enter: true }, { text: 'dwa elektrony najbliżej środka atomu', more: 'Wszystko składa się z maleńkich okruszków, atomów. Wokół środka atomu są drobiny, elektrony. Te dwa są najbliżej, więc środek trzyma je najmocniej i trudno je oderwać.', at: kMark }, { text: 'cztery zewnętrzne elektrony atomu węgla', more: 'Elektrony to drobiny wokół środka atomu. Te cztery są najdalej i trzymają się najsłabiej, więc to one łączą węgiel z innymi atomami. Tak powstaje np. cukier.', at: pMark },
          { text: 'kropka: tu bywa elektron', more: 'Wszystko składa się z atomów, a w atomach są maleńkie drobiny, elektrony. Nie widać, gdzie elektron jest teraz. Gdzie kropek jest więcej, tam bywa częściej.', at: dotMark },
        ],
      },
      {
        pace: PACE[1], show: 'Co trzyma środek atomu w całości?',
        name: 'Środek atomu, czyli jądro', note: 'Wszystko składa się z atomów. W środku każdego jest garść sklejonych kulek: protonów i neutronów. Waży prawie tyle co cały atom, choć jest 30 tysięcy razy mniejsza.',
        model: 'Kolory wybraliśmy sami, a ruch bardzo zwolniliśmy. Prawdziwy środek atomu nie ma wyraźnego brzegu.',
        anchor: mark(nucleus.group, V(0, 0, 0)), radius: 3.1 * FM, look: { ...LOOK, top: '#1c1626', bottom: '#060409', glow: 0.3 },
        labels: [{ text: 'kulka ze środka atomu (proton)', at: balls[0], enter: true }, { text: 'niebieska kulka ze środka atomu (neutron)', more: 'W środku atomu są dwa rodzaje kulek. Pomarańczowe odpychają się od siebie, a niebieskie działają jak klej, który trzyma je razem.', at: nucleus.neutron }],
      },
      {
        pace: PACE[2], show: 'Co jest w środku protonu?',
        name: 'Proton, czyli kulka ze środka atomu', note: 'Wszystko jest z atomów, a w środku każdego atomu są takie kulki, protony. Każdą tworzą trzy ziarenka. Gdy któreś się oddala, potężna siła ściąga je z powrotem jak gumka.',
        model: 'Tak to sobie wyobrażamy: ziarenka (kwarki) nie mają koloru ani znanego rozmiaru. Ruch bardzo zwolniliśmy.',
        anchor: inside, radius: 1.02 * NUCLEON * FM, look: { ...LOOK, top: '#24130e', bottom: '#070303', glow: 0.35 },
        labels: [
          { text: 'ziarenko w środku protonu (kwark)', more: 'Proton to maleńka kulka ze środka atomu. Siedzą w niej trzy takie ziarenka. Mniejszych części nikt dotąd nie znalazł.', at: quarkMarks[0] }, { text: 'ziarenko, którego nie da się wyjąć (kwark)', more: 'Proton to kulka ze środka atomu, a w niej są trzy ziarenka. Nikomu nie udało się wyjąć ani jednego: gdy ktoś próbuje, od razu powstają nowe i żadne nie zostaje samo.', at: quarkMarks[1] }, { text: 'inne ziarenko w protonie (kwark)', more: 'Proton, kulka ze środka atomu, ma trzy ziarenka: dwa takie same i to jedno trochę inne. Naukowcy nazwali je kwarkami.', at: quarkMarks[2] },
          { text: 'klej między ziarenkami protonu (gluony)', more: 'Proton to kulka ze środka atomu, a w niej trzy ziarenka. Ten klej trzyma je razem jak guma: gdy się oddalają, wcale nie puszcza.', at: glueMark }, { text: 'drobiny, które pojawiają się i znikają', more: 'Dzieje się to w protonie, maleńkiej kulce ze środka atomu. Co chwilę z samej energii powstają tam dwie drobiny i zaraz znikają.', at: pairMark },
        ],
      },
    ];
  const spot = (parent: THREE.Object3D, x: number, y: number) => mark(parent, facing(x, y));
  return {
    root, levels,
    show: lesson({
      play, film, times: paper.times, dots: () => Math.max(1, Math.round(Math.exp(cast.now))), torn: pearls.torn, core: levels[1].radius, ball: levels[2].radius,
      at: {
        center: root, desk: mark(root, V(0.75, 0, -0.45)), left: paper.left, right: paper.right, edge: spot(root, 0.62, 0.3), often: spot(root, -0.13, 0.05), seldom: spot(root, -0.86, -0.42), rim: bowl.rim,
        world: world.center, pencil: world.pencil, air: world.air, water: world.water, gold: world.gold,
        core: levels[1].anchor, second: nucleus.second, sixth: nucleus.sixth, push: nucleus.push, seam: nucleus.seam,
        ball: inside, band: pearls.band, fresh: pearls.fresh, aside: spot(inside, 0.34, -0.06), tick: spot(inside, 0.04, 1.33), arc: spot(inside, 1.18, 0.35),
      },
    }),
  };
}
