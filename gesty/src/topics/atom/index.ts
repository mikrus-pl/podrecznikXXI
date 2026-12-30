import * as THREE from 'three';
import { between, type Body, fading, type Level, type Look, mark, rng, V } from '../../playground/objects/shapes';
import { veil } from '../matter';
import { lesson } from './pokaz';

/**
 * Atom węgla-12 w prawdziwej skali: 1 jednostka = 150 pikometrów. Jądro jest ok. 30 tysięcy razy mniejsze od atomu,
 * więc na poziomie 1 naprawdę go nie widać, a droga do niego prowadzi przez pustkę.
 *   1. chmura sześciu elektronów z orbitali atomowych (wykładniki Clementiego i Raimondiego),
 *   2. jądro: 6 protonów i 6 neutronów, które cały czas się poruszają,
 *   3. wnętrze protonu: trzy kwarki w polu gluonów i rodzące się na chwilę pary kwark–antykwark.
 */
const PM = 1 / 150, FM = PM * 1e-3, BOHR = 52.918 * PM;
const Z1 = 5.6727 / BOHR, Z2 = 1.6083 / BOHR, ZP = 1.5679 / BOHR;
const TAU = Math.PI * 2;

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
const NUCLEON = 0.84;
/** Okolica pary kwark–antykwark, która ma podpis. */
const SPOT = V(-0.42, -0.5, 0.42);

/** Promień patrzenia w układzie obiektu, liczony w procesorze: w shaderze zabrakłoby dokładności przy tak małej skali. */
const RAY = 'varying vec3 vAt; void main() { vAt = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';

/** Jądro: 12 nukleonów jako jedna, płynnie zlewająca się powierzchnia, liczona promieniami. */
function nucleusSkin(centers: THREE.Vector4[]) {
  return veil(new THREE.SphereGeometry(4.6, 32, 20), {
    side: THREE.BackSide, uniforms: { uEye: { value: new THREE.Vector3() }, uN: { value: centers }, uChosen: { value: 0 }, uOpen: { value: 0 }, uLight: { value: new THREE.Vector3(0, 1, 0) } },
    vertex: RAY,
    fragment: /* glsl */ `
      varying vec3 vAt;
      uniform vec3 uEye, uLight;
      uniform vec4 uN[12];
      uniform float uFade, uTime, uOpen, uChosen;
      vec2 field(vec3 p) {
        // x: odległość do powierzchni, y: udział protonów.
        float sum = 0.0, plus = 0.0;
        for (int i = 0; i < 12; i++) {
          vec3 q = p - uN[i].xyz;
          float e = exp(-4.2 * (length(q) - ${NUCLEON}));
          sum += e; plus += e * uN[i].w;
        }
        return vec2(-log(max(sum, 1e-30)) / 4.2, plus / max(sum, 1e-30));
      }
      void main() {
        vec3 d = normalize(vAt - uEye);
        float b = dot(uEye, d), c = dot(uEye, uEye) - 4.6 * 4.6, q = b * b - c;
        if (q <= 0.0) discard;
        float t = max(0.0, -b - sqrt(q)), end = -b + sqrt(q);
        vec2 f = vec2(1.0, 0.0);
        bool hit = false;
        float close = 1e3, best = 0.0;
        for (int i = 0; i < 60; i++) {
          f = field(uEye + d * t);
          if (f.x < 0.004) { hit = true; break; }
          if (f.x / max(t, 1e-3) < close) { close = f.x / max(t, 1e-3); best = t; }
          t += max(0.012, f.x);
          if (t > end) break;
        }
        // Promień, który minął powierzchnię o mniej niż piksel, daje wygładzony brzeg.
        float cover = hit ? 1.0 : clamp(1.0 - close / 0.0011, 0.0, 1.0);
        if (cover <= 0.0) discard;
        if (!hit) f = field(uEye + d * best);
        vec3 p = uEye + d * (hit ? t : best);
        const vec2 e = vec2(0.012, 0.0);
        vec3 n = normalize(vec3(field(p + e.xyy).x, field(p + e.yxy).x, field(p + e.yyx).x) - f.x);
        // Wzór płynie razem ze swoim nukleonem: to pole, a nie twarda skórka.
        float w = noise3(p * 2.6 + vec3(0.0, uTime * 0.5, 0.0)), v = noise3(p * 6.5 + w * 1.4 - vec3(uTime * 0.7, 0.0, 0.0));
        n = normalize(n + 0.16 * vec3(v, w, -v));
        float kind = smoothstep(0.35, 0.65, f.y);
        vec3 base = mix(vec3(0.2, 0.32, 0.5), vec3(0.95, 0.22, 0.08), kind);
        vec3 deep = mix(vec3(0.1, 0.5, 1.0), vec3(1.0, 0.62, 0.12), kind);
        float light = max(0.0, dot(n, uLight)), back = max(0.0, dot(n, -uLight)), face = max(0.0, dot(n, -d));
        float inner = smoothstep(-0.2, 0.9, w * 0.6 + v * 0.55);
        vec3 col = base * (0.16 + 1.15 * light + 0.12 * back) + deep * (0.1 + 0.75 * inner) * pow(face, 1.5) * 0.7 + deep * pow(max(0.0, 1.0 - face), 3.0) * 0.6;
        col += vec3(1.0) * pow(max(0.0, dot(reflect(d, n), uLight)), 36.0) * 0.4;
        // Styki nukleonów są ciemniejsze.
        float near = 1.0;
        for (int i = 1; i <= 3; i++) near = min(near, 0.35 + field(p + n * 0.13 * float(i)).x / (0.13 * float(i)) * 0.75);
        gl_FragColor = vec4(col * clamp(near, 0.2, 1.0), uFade * cover);
      }`,
  });
}

/** Wnętrze protonu: energia pola gluonów, gęstsza na „rurach” między kwarkami. */
function protonField(quarks: THREE.Vector3[], colors: THREE.Color[]) {
  return veil(new THREE.SphereGeometry(1.02, 48, 32), {
    side: THREE.BackSide, uniforms: { uEye: { value: new THREE.Vector3() }, uQ: { value: quarks }, uC: { value: colors } },
    vertex: RAY,
    fragment: /* glsl */ `
      varying vec3 vAt;
      uniform vec3 uEye, uQ[3], uC[3];
      uniform float uFade, uTime;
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
          float web = a1 * a1 * a1 * a1 * (0.35 + 0.65 * a2 * a2) * smoothstep(-0.55, 0.5, w);
          vec3 z = p - hub;
          float tube = min(rod(z, uQ[0] - hub), min(rod(z, uQ[1] - hub), rod(z, uQ[2] - hub)));
          float flux = exp(-tube * tube * 130.0) * (0.35 + 1.1 * a2 * a2 * a2);
          float dense = (web * 1.9 + flux * 3.2) * edge;
          vec3 hot = mix(vec3(0.42, 0.1, 0.75), vec3(1.0, 0.26, 0.06), smoothstep(-0.35, 0.35, w));
          vec3 glow = mix(hot, vec3(1.0, 0.7, 0.32), smoothstep(0.45, 0.95, web)) * web * 3.6 + vec3(1.0, 0.8, 0.46) * flux * 6.0;
          for (int k = 0; k < 3; k++) { float a = length(p - uQ[k]); glow += uC[k] * (exp(-a * a * 60.0) * 2.2 + smoothstep(0.085, 0.045, a) * 26.0); dense += smoothstep(0.085, 0.045, a) * 24.0; }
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

const LOOK: Look = { top: '#101a2c', bottom: '#04060b', glow: 0.5, blur: 0, hollow: 0, shadow: 0, exposure: 1 };

export function atom(): Body {
  const root = new THREE.Group();

  // --- poziom 1 ---
  const mist = fading(density(), between(0, 1.3));
  const places = fading(cloudOfPlaces(21000), between(0, 1.3));
  root.add(mist, places);
  // Pokaz zaczyna od jednej kropki i dokłada następne, aż zrobi się z nich chmura. Liczba rośnie wykładniczo, więc liczymy jej logarytm.
  const ALL = Math.log(21000), cast = { now: ALL, goal: ALL, rate: 4 };
  const few = () => 1 - THREE.MathUtils.smoothstep(cast.now, Math.log(60), Math.log(6000));
  const misty = between(0, 1.3);
  mist.userData.fade = (level: number) => misty(level) * (1 - few());
  const crowd = (part: number | null) => {
    if (part === 0) Object.assign(cast, { now: 0, goal: Math.log(16), rate: 0.3 });
    else Object.assign(cast, { goal: ALL, rate: part === null ? 5 : 1.15 });
  };
  let pull = 0, pulled = false;
  // Niewidzialny uchwyt, żeby chmurę dało się złapać palcami.
  const handle = new THREE.Mesh(new THREE.SphereGeometry(0.62, 24, 16), new THREE.MeshBasicMaterial({ visible: false }));
  root.add(handle);

  // --- poziom 2: nukleony w femtometrach ---
  const nucleus = new THREE.Group();
  nucleus.scale.setScalar(FM);
  root.add(nucleus);
  const r = rng(12);
  const icosa: THREE.Vector3[] = [];
  const g = (1 + Math.sqrt(5)) / 2;
  for (const a of [-1, 1]) for (const b of [-g, g]) icosa.push(V(0, a, b), V(a, b, 0), V(b, 0, a));
  // Promień rozkładu nukleonów w węglu-12 to ok. 2,3 fm; trochę nieregularnie, jak w kropli.
  const homes = icosa.map((p) => p.normalize().multiplyScalar(1.62 + r() * 0.42));
  homes.sort((a, b) => b.z - a.z);
  // Najbliżej widza leży proton: w niego wejdziemy.
  const plus = [1, 0, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0];
  const wander = homes.map(() => ({ a: r() * TAU, b: r() * TAU, c: r() * TAU, s: 1.3 + r() * 1.1 }));
  const centers = homes.map((p, i) => new THREE.Vector4(p.x, p.y, p.z, plus[i]));
  const skin = fading(nucleusSkin(centers), between(0.4, 2.35));
  nucleus.add(skin);

  // --- poziom 3 ---
  const inside = new THREE.Group();
  inside.scale.setScalar(NUCLEON);
  nucleus.add(inside);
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

  const cloudMark = (x: number, y: number, z: number) => mark(root, V(x, y, z));
  const kMark = cloudMark(0.06, 0.045, 0.03), pMark = cloudMark(0.72, -0.05, 0.3), dotMark = cloudMark(-0.75, -0.25, 0.25);
  const nuclei = homes.map(() => mark(nucleus, V(0, 0, 0)));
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
      lamp.set(-0.5, 0.75, 0.6).normalize().applyQuaternion(l.camera.quaternion).transformDirection(inverse.copy(nucleus.matrixWorld).invert());
      (skin.material.uniforms.uLight.value as THREE.Vector3).copy(lamp);
    }
    places.material.uniforms.uTime.value = t;
    if (cast.now !== cast.goal) {
      cast.now = Math.min(cast.goal, cast.now + dt * cast.rate);
      places.geometry.setDrawRange(0, Math.round(Math.exp(cast.now)));
    }
    places.material.uniforms.uFew.value = few();
    if (level < 1.2) return;
    skin.material.uniforms.uTime.value = t;
    // Im bliżej jednego protonu, tym spokojniej: ten na środku kadru nie może uciekać.
    const still = Math.max(0, Math.min(1, level - 2));
    homes.forEach((c, i) => {
      const w = wander[i], k = i === 0 ? 0.3 * (1 - still) : 0.3;
      centers[i].set(c.x + k * Math.sin(t * w.s + w.a), c.y + k * Math.sin(t * w.s * 1.13 + w.b), c.z + k * Math.sin(t * w.s * 0.91 + w.c), plus[i]);
      nuclei[i].position.set(centers[i].x, centers[i].y, centers[i].z);
    });
    inside.position.copy(nuclei[0].position);
    if (level < 2.3) return;
    field.material.uniforms.uTime.value = t;
    hub.set(0, 0, 0);
    // Pokaz: kwarki oddalają się od siebie i zawsze wracają.
    pull += ((pulled ? 1 : 0) - pull) * Math.min(1, dt * 6);
    const apart = 1 + pull * 0.5 * Math.sin(t * 5);
    quarks.forEach((q, i) => {
      const a = t * 0.55 + (i / 3) * TAU, d = (0.46 + 0.12 * Math.sin(t * 0.9 + i * 2.1)) * apart;
      q.set(Math.cos(a) * d, Math.sin(t * 0.67 + i * 2.4) * 0.34, Math.sin(a) * d * 0.85);
      hub.addScaledVector(q, 1 / 3);
      quarkMarks[i].position.copy(q);
    });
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
  const firstNeutron = homes.findIndex((h, i) => !plus[i] && h.x > 0.3);

  const levels: Level[] = [
      {
        show: 'Z czego jest zrobiony świat?',
        name: 'Atom węgla', note: 'Okruszek, z którego zrobiony jest ołówek. Każda kropka to miejsce, w którym można zastać jeden z sześciu elektronów.',
        model: 'Skala jest prawdziwa, dlatego jądra nie widać. Barwy są umowne.',
        anchor: root, radius: 0.92, view: V(0.25, 0.42, 1), look: LOOK,
        labels: [
          { text: 'środek: 30 tysięcy razy mniejszy', at: nucleus, enter: true }, { text: 'bliżej jądra: 2 elektrony', more: 'Jądro przyciąga te dwa elektrony najmocniej, więc trzymają się blisko. Bardzo trudno je oderwać.', at: kMark }, { text: 'dalej: 4 elektrony', more: 'Są najsłabiej związane z jądrem. To dzięki nim węgiel łączy się z innymi atomami, np. w cukrze i w naszym ciele.', at: pMark },
          { text: 'kropka: możliwe miejsce elektronu', more: 'Nie da się śledzić drogi elektronu. Da się policzyć, gdzie bywa najczęściej: tam kropek jest więcej.', at: dotMark },
        ],
      },
      {
        pace: 0.4, show: 'Co tu się dzieje?',
        name: 'Środek atomu, czyli jądro', note: 'Garść sklejonych kulek, które ciągle się ruszają. Prawie cały ciężar atomu jest właśnie tutaj.',
        model: 'Barwy są umowne, a ruch bardzo zwolniony. Prawdziwe jądro nie ma ostrej powierzchni.',
        anchor: mark(nucleus, V(0, 0, 0)), radius: 3.1 * FM, look: { ...LOOK, top: '#1c1626', bottom: '#060409', glow: 0.3 },
        labels: [{ text: 'proton', at: nuclei[0], enter: true }, { text: 'neutron', more: 'Niebieskie kulki są jak dodatkowy klej. Bez nich pomarańczowe rozepchnęłyby się na boki.', at: nuclei[firstNeutron] }],
      },
      {
        pace: 0.22, show: 'Co tu się dzieje?',
        name: 'Wnętrze jednej kulki', note: 'Trzy ziarenka i coś, co trzyma je razem jak na gumkach. Prawie cały ciężar to energia tych „gumek”.',
        model: 'Obraz umowny: kwarki nie mają znanego rozmiaru ani zwykłych barw. Ruch jest bardzo zwolniony.',
        anchor: inside, radius: 1.02 * NUCLEON * FM, look: { ...LOOK, top: '#24130e', bottom: '#070303', glow: 0.35 },
        labels: [
          { text: 'pierwsze ziarenko (kwark u)', more: 'Dwa takie ziarenka i jedno innego rodzaju tworzą całą kulkę. Mniejszych części nikt dotąd nie znalazł.', at: quarkMarks[0] }, { text: 'drugie ziarenko (kwark u)', more: 'Nikt nigdy nie wyjął stąd pojedynczego ziarenka. Przy takiej próbie z energii od razu powstają nowe.', at: quarkMarks[1] }, { text: 'trzecie ziarenko (kwark d)', more: 'Jest innego rodzaju niż dwa pozostałe. W niebieskich kulkach, neutronach, takie ziarenka są dwa, a tamto jedno.', at: quarkMarks[2] },
          { text: 'to, co trzyma je razem', more: 'Nazwa ze szkoły: gluony. Działa jak guma: gdy ziarenka się oddalają, wcale nie puszcza.', at: glueMark }, { text: 'drobiny, które zaraz znikną', more: 'Z energii co chwilę powstają dwie bliźniacze drobiny. Zaraz potem obie znikają i oddają energię z powrotem.', at: pairMark },
        ],
      },
    ];
  return { root, levels, show: lesson({ crowd, stretch: (on) => { pulled = on; }, at: { center: nucleus, proton: nuclei[0], neutron: nuclei[firstNeutron], quark: quarkMarks[0] } }) };
}

