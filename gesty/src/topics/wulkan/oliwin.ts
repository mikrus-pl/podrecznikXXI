import * as THREE from 'three';
import { fading, rng, V } from '../../playground/objects/shapes';
import { matter, veil } from '../matter';
import { copies, type Copy } from '../mesh';
import { augiteShape, olivineShape, plagioclaseShape } from './komora';
import { f, forms, HEAT, noiseTexture, OLIVINE, OLIVINE_CELL, Polyhedron, TEXNOISE } from './wspolne';

/**
 * Kryształ oliwinu w stopie. Jednostka = połowa długości kryształu. Bryła to przecięcie półprzestrzeni ze stałych sieciowych;
 * światło załamuje się na wejściu, odbija od ścian od środka i słabnie zależnie od drogi i strefy, przez którą biegnie.
 */
const PLANES = 28, INCLUSIONS = 7, SPINELS = 7;
const GROW = 46;

/** Co pokaz robi z kryształem: jego wielkość (0 = zwykły rytm), czy skała dookoła już ostygła (0–1) i czy widać kroplę, zanim ją zamknie. */
export interface GemShow { size: number; cold: number; drop: boolean }
export interface Olivine { crystal: THREE.Group; show: GemShow; around: THREE.Group; shell: THREE.Mesh<THREE.BufferGeometry, THREE.ShaderMaterial>; tick: (t: number, level: number, camera?: THREE.Camera) => void; marks: Record<'crystal' | 'inclusion' | 'drop' | 'spinel' | 'rim' | 'steps' | 'lath' | 'bubble', THREE.Object3D> }

export function olivine(): Olivine {
  const group = new THREE.Group(), gem = new THREE.Group(), r = rng(58);
  const planes = forms(OLIVINE_CELL, OLIVINE, 0.07, 6), full = planes.map((p) => p.d);
  if (planes.length !== PLANES) throw new Error(`Oczekiwano ${PLANES} ścian, jest ${planes.length}`);
  const body = new Polyhedron(planes, 14);
  const uP = { value: planes.map((p) => new THREE.Vector4(p.n.x, p.n.y, p.n.z, p.d)) };
  const inside = (k: number) => {
    const p = V(0, 0, 0);
    for (let i = 0; i < 400; i++) { p.set(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1); if (planes.every((q) => q.n.dot(p) < q.d * k)) return p; }
    return p;
  };
  // Wrostki siedzą w tym, co urosło najwcześniej: kryształ zamknął je w sobie.
  const melts = Array.from({ length: INCLUSIONS }, (_, i) => { const p = i === 0 ? V(-0.14, 0.2, 0.2) : inside(0.62); return new THREE.Vector4(p.x, p.y, p.z, i === 0 ? 0.105 : 0.035 + 0.045 * r()); });
  const spinels = Array.from({ length: SPINELS }, (_, i) => { const p = i === 0 ? V(0.13, -0.3, 0.2) : inside(0.7); return new THREE.Vector4(p.x, p.y, p.z, i === 0 ? 0.082 : 0.022 + 0.035 * r()); });
  const uEye = { value: V(0, 0, 5) }, uT = { value: 0 }, uTurn = { value: new THREE.Matrix3() }, uHot = { value: 0 }, uGain = { value: 1 }, uCold = { value: 0 }, uN = { value: noiseTexture() };

  const crystal = new THREE.Mesh(body.geometry, new THREE.ShaderMaterial({
    transparent: true, depthWrite: true,
    uniforms: { uFade: { value: 1 }, uT, uEye, uTurn, uHot, uGain, uCold, uN, uP, uM: { value: melts }, uS: { value: spinels } },
    vertexShader: /* glsl */ `
      varying vec3 vAt, vN;
      void main() { vAt = position; vN = normal; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      varying vec3 vAt, vN;
      uniform float uFade, uT, uHot, uGain, uCold;
      uniform vec3 uEye;
      uniform mat3 uTurn;
      uniform mediump sampler3D uN;
      uniform vec4 uP[${PLANES}], uM[${INCLUSIONS}], uS[${SPINELS}];
      ${TEXNOISE}${HEAT}
      const float IOR = 1.67;
      /** Otoczenie: żarzący się stop, jaśniejszy od dołu, i dwa miękkie białe światła, w których widać barwę kryształu. */
      vec3 around(vec3 d, float white) {
        d = uTurn * d;
        float n = tfbm(d * 2.3 + vec3(0.0, -uT * 0.05, 0.0), 3);
        float g = smoothstep(-0.55, 0.75, n * 1.3 - d.y * 0.35);
        vec3 c = mix(vec3(0.075, 0.022, 0.012), heat(1010.0 + 60.0 * uHot) * 0.85, g);
        // W zastygłej skale nic się już nie żarzy: zostaje światło dnia.
        c = mix(c, mix(vec3(0.045, 0.042, 0.04), vec3(0.42, 0.45, 0.48), smoothstep(-0.2, 0.9, d.y + 0.5 * n)), uCold);
        vec3 key = normalize(vec3(-0.55, 0.72, 0.42)), back = normalize(vec3(0.72, 0.30, -0.62)), low = normalize(vec3(-0.3, -0.5, -0.8));
        float a = smoothstep(0.80, 0.90, dot(d, key)), b = smoothstep(0.86, 0.95, dot(d, back)), e = smoothstep(0.78, 0.96, dot(d, low));
        vec3 lamp = vec3(4.4, 4.3, 4.0) * a + vec3(3.4, 3.5, 3.6) * b + vec3(1.5, 1.35, 1.0) * e;
        // To, co przeszło przez kryształ, pokazujemy w świetle bliższym białemu.
        c = mix(c, vec3(dot(c, vec3(0.45, 0.45, 0.10))) * vec3(1.12, 1.05, 0.86) + 0.035, white);
        return c + lamp * (1.0 - 0.62 * white);
      }
      /** Która część kryształu: 0 w środku, 1 na ścianie; kontury to dawne położenia ścian. */
      float shell(vec3 p) { float m = 0.0; for (int i = 0; i < ${PLANES}; i++) m = max(m, dot(uP[i].xyz, p) / uP[i].w); return m; }
      vec3 swallow(float m) {
        // Środek bogatszy w magnez jest jaśniejszy, brzeg z większą ilością żelaza ciemniejszy i bardziej oliwkowy.
        float zone = smoothstep(0.50, 0.99, m) + 0.13 * sin(m * 62.0) * smoothstep(0.42, 0.7, m);
        return mix(vec3(0.60, 0.16, 1.75), vec3(1.30, 0.74, 3.10), clamp(zone, 0.0, 1.15));
      }
      float ball(vec3 o, vec3 d, vec4 s) {
        vec3 q = o - s.xyz; float b = dot(q, d), c = dot(q, q) - s.w * s.w, h = b * b - c;
        if (h <= 0.0) return 1e3;
        float t = -b - sqrt(h);
        return t > 1e-4 ? t : 1e3;
      }
      /** Ośmiościan spinelu. */
      float octa(vec3 o, vec3 d, vec4 s, out vec3 n) {
        vec3 q = o - s.xyz;
        float a = -1e3, b = 1e3;
        for (int i = 0; i < 4; i++) {
          vec3 m = vec3(i == 1 ? -1.0 : 1.0, i == 2 ? -1.0 : 1.0, i == 3 ? -1.0 : 1.0) * 0.57735;
          float u = dot(q, m), v = dot(d, m); v = abs(v) < 1e-5 ? 1e-5 : v;
          float t1 = (-s.w * 0.7 - u) / v, t2 = (s.w * 0.7 - u) / v, lo = min(t1, t2);
          if (lo > a) { a = lo; n = m * (t1 < t2 ? -1.0 : 1.0); }
          b = min(b, max(t1, t2));
        }
        return a < b && a > 1e-4 ? a : 1e3;
      }
      float fresnel(float c) { float x = 1.0 - clamp(c, 0.0, 1.0); return 0.063 + 0.937 * x * x * x * x * x; }
      /** Stopnie wzrostu na ścianie: tarasy równoległe do krawędzi, przesuwające się od środka ku brzegom. */
      vec3 steps(vec3 p, vec3 n, out float line) {
        float second = 0.0; vec3 to = vec3(0.0);
        for (int i = 0; i < ${PLANES}; i++) {
          if (dot(uP[i].xyz, n) > 0.999) continue;
          float m = dot(uP[i].xyz, p) / uP[i].w;
          if (m > second) { second = m; to = uP[i].xyz; }
        }
        float w = second * 15.0 + 0.42 * tn(p * 2.3 + n * 5.0) + 0.10 * tn(p * 9.0) - uT * 0.32;
        float px = max(fwidth(w), 1e-4), k = fract(w);
        line = smoothstep(0.13 + px, 0.03, k) * smoothstep(0.0, px, k) * smoothstep(0.7, 0.25, px);
        vec3 side = to - n * dot(to, n);
        return n + side * line * 0.20 + 0.010 * vec3(tn(p * 23.0), tn(p * 23.0 + 9.0), tn(p * 23.0 + 19.0));
      }
      void main() {
        vec3 n0 = normalize(vN), d = normalize(vAt - uEye);
        float line;
        vec3 n = normalize(steps(vAt, n0, line));
        if (dot(n, d) > -0.02) n = n0;
        float F = fresnel(-dot(n, d));
        vec3 sum = F * around(reflect(d, n), 0.0), trans = vec3(1.0 - F);
        vec3 o = vAt - n0 * 1e-3, dir = refract(d, n, 1.0 / IOR);
        for (int bounce = 0; bounce < 5; bounce++) {
          float t = 1e3; vec3 m = n0;
          for (int i = 0; i < ${PLANES}; i++) {
            float v = dot(uP[i].xyz, dir);
            if (v > 1e-5) { float s = (uP[i].w - dot(uP[i].xyz, o)) / v; if (s < t) { t = s; m = uP[i].xyz; } }
          }
          t = max(t, 0.0);
          // Wrostki na drodze promienia.
          float hit = 1e3; int kind = 0; vec3 hn = vec3(0.0); vec4 who = vec4(0.0);
          for (int i = 0; i < ${INCLUSIONS}; i++) { float s = ball(o, dir, uM[i]); if (s < hit) { hit = s; kind = 1; who = uM[i]; } }
          for (int i = 0; i < ${SPINELS}; i++) { vec3 q; float s = octa(o, dir, uS[i], q); if (s < hit) { hit = s; kind = 2; hn = q; who = uS[i]; } }
          bool stop = hit < t;
          float len = min(hit, t);
          vec3 eaten = (swallow(shell(o + dir * len * 0.2)) + swallow(shell(o + dir * len * 0.5)) + swallow(shell(o + dir * len * 0.8))) / 3.0;
          // Spękania: krzywe powierzchnie w środku, widać je po odblasku.
          for (int i = 0; i < 3; i++) {
            vec3 cn = i == 0 ? vec3(0.12, 0.96, 0.26) : i == 1 ? vec3(0.30, -0.80, 0.52) : vec3(0.93, 0.25, -0.27);
            float cd = i == 0 ? -0.43 : i == 1 ? -0.46 : 0.31;
            float v = dot(cn, dir), s = (cd - dot(cn, o)) / (abs(v) < 1e-4 ? 1e-4 : v);
            if (s > 0.01 && s < len) {
              vec3 q = o + dir * s;
              s += 0.045 * tn(q * 2.6 + float(i) * 9.0) / max(abs(v), 0.25); q = o + dir * s;
              float size = length(q - cn * cd - (i == 0 ? vec3(0.35, 0.0, 0.1) : i == 1 ? vec3(-0.3, 0.0, 0.0) : vec3(0.0, 0.35, 0.2)));
              float mask = smoothstep(0.40, 0.30, size + 0.12 * tn(q * 7.0));
              float rib = 0.5 + 0.5 * sin(size * 95.0 + 5.0 * tn(q * 3.0));
              sum += trans * exp(-eaten * s) * mask * (0.05 + 0.11 * rib) * vec3(0.95, 1.0, 0.72);
              trans *= 1.0 - 0.22 * mask;
            }
          }
          trans *= exp(-eaten * len);
          vec3 at = o + dir * len;
          if (stop) {
            if (kind == 1) {
              // Zamknięta kropla stopu: brunatne szkło z pęcherzykiem gazu.
              hn = normalize(at - who.xyz);
              vec3 in_ = dir;
              float thick = -2.0 * dot(hn, dir) * who.w, edge = 1.0 + dot(hn, dir);
              vec4 gas = vec4(who.xyz + vec3(0.25, 0.38, 0.2) * who.w, who.w * 0.40);
              float g = ball(at, dir, gas);
              vec3 glass = exp(-vec3(3.2, 7.2, 14.0) * thick * 1.6);
              if (g < 1e2) { vec3 gn = normalize(at + dir * g - gas.xyz); float ge = 1.0 + dot(gn, dir); sum += trans * (0.03 + 0.5 * pow(max(0.0, ge), 3.0) + 1.3 * smoothstep(0.93, 0.99, dot(gn, normalize(vec3(-0.4, 0.7, 0.5))))); trans *= 0.22; }
              trans *= glass * (1.0 - 0.85 * smoothstep(0.55, 1.0, edge));
              sum += trans * 0.05;
              o = at + in_ * (thick + 2e-3);
              continue;
            }
            // Spinel chromowy: prawie czarny, z metalicznym połyskiem.
            float lit = max(0.0, dot(hn, normalize(vec3(-0.4, 0.7, 0.5))));
            sum += trans * (vec3(0.020, 0.014, 0.012) + 0.05 * around(reflect(dir, hn), 0.6) + 0.05 * lit);
            trans = vec3(0.0);
            break;
          }
          float c = dot(m, dir);
          vec3 out_ = refract(dir, -m, IOR);
          if (dot(out_, out_) > 0.0) {
            float R = fresnel(dot(out_, m));
            sum += trans * (1.0 - R) * around(out_, 0.72);
            trans *= R;
          }
          if (max(trans.r, trans.g) < 0.02) { trans = vec3(0.0); break; }
          dir = dir - 2.0 * c * m;
          o = at - m * 1e-3;
        }
        sum += trans * vec3(0.09, 0.10, 0.045);
        // Przybywająca warstwa: jej czoło łapie światło.
        sum += line * vec3(0.30, 0.32, 0.17) * (0.4 + 0.6 * max(0.0, dot(uTurn * n, normalize(vec3(-0.55, 0.72, 0.42)))));
        gl_FragColor = vec4(min(sum * uGain, vec3(12.0)), uFade);
      }`,
  }));
  crystal.name = 'oliwin';
  crystal.userData.untouchable = true;
  crystal.frustumCulled = false;
  const turning = new THREE.Group();
  turning.add(crystal);
  gem.add(turning);

  // --- stop dookoła: listewki plagioklazu, drobne oliwiny i augity, spinel, pęcherzyki ---
  // Opływają kryształ, bo opada wolniej lub szybciej niż one; daleko przed nim nic nie zasłania widoku.
  const glowing = (color: string, rough: number, power: number, extra = {}) => {
    const m = matter({
      color, roughness: rough, env: 0.75, uniforms: { uHot, uCold }, own: true, ...extra,
      shine: `vec3 shine(vec3 p, vec3 c) { return c * vec3(1.0, 0.36, 0.11) * ${f(power)} * (1.0 + 0.4 * uHot) * (1.0 - uCold); }`,
    }), before = m.onBeforeCompile, key = m.customProgramCacheKey();
    // W zastygłej skale także mgła głębi jest szara, a nie żarząca się.
    m.onBeforeCompile = (s, renderer) => { before(s, renderer); s.fragmentShader = s.fragmentShader.replace('#include <fog_fragment>', THREE.ShaderChunk.fog_fragment.replace('fogColor', 'mix(fogColor, vec3(0.035), uCold)')); };
    m.customProgramCacheKey = () => `${key}|szara mgła`;
    return m;
  };
  interface Drift { x: number; y: number; z: number; s: THREE.Vector3; axis: THREE.Vector3; off: number; turn: number; v: number }
  const BOX = V(6.6, 4.6, 5.4);
  const swarm = (g: THREE.BufferGeometry, m: THREE.Material, n: number, size: () => THREE.Vector3, v: number) => {
    const list: Drift[] = [];
    for (let i = 0; i < n; i++) list.push({ x: (r() * 2 - 1) * BOX.x, y: r(), z: -BOX.z + r() * (BOX.z + 1.9), s: size(), axis: V(r() - 0.5, r() - 0.5, r() - 0.5).normalize(), off: r() * 6.28, turn: (r() - 0.5) * 0.24, v: v * (0.7 + 0.6 * r()) });
    const mesh = new THREE.InstancedMesh(g, m, n);
    mesh.frustumCulled = false;
    mesh.userData.untouchable = true;
    group.add(mesh);
    return { mesh, list };
  };
  const s3 = (a: number, x = 1, y = 1, z = 1) => V(a * x, a * y, a * z);
  const laths = swarm(plagioclaseShape(), glowing('#94826f', 0.24, 1.15, { wet: 0.35 }), 420, () => s3(0.028 + 0.15 * r() ** 3.2, 0.8, 1.3, 0.8), 0.045);
  const specks = swarm(olivineShape(0.1, 8), glowing('#5d6a22', 0.16, 0.5, { wet: 0.9, rim: '#4a4a10' }), 90, () => s3(0.02 + 0.075 * r() ** 3), -0.03);
  const prisms = swarm(augiteShape(), glowing('#3b3a28', 0.25, 0.8, { wet: 0.6 }), 110, () => s3(0.022 + 0.08 * r() ** 2.5), -0.02);
  const dots = swarm(new THREE.OctahedronGeometry(1), glowing('#17120f', 0.22, 0.6, { metalness: 0.5 }), 130, () => s3(0.012 + 0.02 * r()), -0.02);
  // Pęcherzyk w stopie: pusty w środku, z ciemnym brzegiem, na którym światło w całości się odbija.
  const film = veil(new THREE.SphereGeometry(1, 40, 28), {
    uniforms: { uCold },
    fragment: /* glsl */ `
      varying vec3 vAt, vN, vV;
      uniform float uFade, uCold;
      void main() {
        vec3 n = normalize(vN), v = normalize(vV);
        float e = 1.0 - abs(dot(n, v));
        float dark = smoothstep(0.45, 0.72, e) * smoothstep(1.0, 0.86, e), ring = smoothstep(0.84, 0.95, e);
        float dot1 = smoothstep(0.955, 0.985, dot(n, normalize(vec3(-0.45, 0.62, 0.64)))), low = smoothstep(0.55, 1.0, dot(n, normalize(vec3(0.35, -0.75, 0.45)))) * (1.0 - dark);
        vec3 c = mix(vec3(1.0, 0.42, 0.11), vec3(0.10, 0.018, 0.006), dark) + ring * vec3(1.0, 0.55, 0.22) + dot1 * vec3(2.4, 2.3, 2.1) + low * vec3(0.8, 0.36, 0.10);
        c = mix(c, vec3(dot(c, vec3(0.2, 0.25, 0.1))), uCold);
        gl_FragColor = vec4(c, clamp(0.10 + 0.5 * dark + 0.75 * ring + dot1 + 0.35 * low, 0.0, 1.0) * smoothstep(1.0, 0.94, e) * uFade);
      }`,
  });
  const gas = swarm(film.geometry, film.material, 90, () => s3(0.018 + 0.11 * r() ** 3), 0.17);
  const swarms = [laths, specks, prisms, dots, gas];
  // Podpisany pęcherzyk i listewka stoją w dobrze widocznych miejscach.
  Object.assign(gas.list[0], { x: 1.75, y: 0.4, z: 0.35, v: 0.0 }); gas.list[0].s.setScalar(0.115);
  Object.assign(laths.list[0], { x: -1.6, y: 0.615, z: 0.45, v: 0.0, turn: 0.03 }); laths.list[0].s.set(0.17, 0.27, 0.17); laths.list[0].axis.set(0.3, 0.4, 0.85).normalize(); laths.list[0].off = 0.9;

  // --- tło: żarzący się stop w smugach, zawsze za kryształem ---
  const shell = veil(new THREE.SphereGeometry(1, 40, 24), {
    side: THREE.BackSide, uniforms: { uN, uT, uHot, uCold, uZoom: { value: 0 } },
    fragment: /* glsl */ `
      varying vec3 vAt;
      uniform float uT, uFade, uHot, uCold, uZoom;
      uniform mediump sampler3D uN;
      ${TEXNOISE}${HEAT}
      void main() {
        vec3 d = normalize(vAt);
        float n = 0.0;
        // Smugi rosną przy przybliżaniu: trzy warstwy przechodzą jedna w drugą, więc zbliżanie nie ma końca.
        for (int i = 0; i < 3; i++) {
          float ph = fract(uZoom + float(i) / 3.0), k = 1.0 - abs(ph * 2.0 - 1.0);
          vec3 q = d * (4.6 * exp2(-ph * 2.2)) + float(i) * 13.0 + vec3(0.0, -uT * 0.018, 0.0);
          q += 0.55 * vec3(tn(q * 0.8 + 3.0), tn(q * 0.8 + 8.0), tn(q * 0.8 + 17.0));
          n += k * (0.62 * tn(q * vec3(1.0, 1.9, 1.0)) + 0.26 * tn(q * vec3(2.3, 5.1, 2.3)) + 0.12 * tn(q * 9.0));
        }
        float t = 935.0 + 92.0 * n - 85.0 * d.y + 45.0 * uHot;
        vec3 rock = vec3(0.040, 0.037, 0.036) * (1.0 + 0.8 * n + 1.1 * rough(d * 21.0, 5)) * (1.0 + 0.5 * d.y);
        gl_FragColor = vec4(mix(heat(t - 330.0 * uCold) * 0.92 + vec3(0.012, 0.004, 0.004), rock, uCold * uCold), uFade);
      }`,
  });
  shell.renderOrder = -5;
  shell.name = 'tło stopu';

  const m4 = new THREE.Matrix4(), q4 = new THREE.Quaternion(), at = V(0, 0, 0);
  const mark = (p: THREE.Vector3, parent: THREE.Object3D) => { const o = new THREE.Object3D(); o.position.copy(p); parent.add(o); return o; };
  const marks = {
    crystal: mark(V(0, 0, 0), turning), // Przesunięte tam, gdzie wrostki widać po załamaniu światła.
    inclusion: mark(V(melts[0].x + 0.1, melts[0].y, melts[0].z), turning), drop: mark(V(melts[0].x + 0.04, melts[0].y - 0.06, melts[0].z), turning), spinel: mark(V(spinels[0].x + 0.07, spinels[0].y - 0.05, spinels[0].z), turning),
    rim: mark(V(0, 0, 0), turning), steps: mark(V(0, 0, 0), turning), lath: mark(V(0, 0, 0), group), bubble: mark(V(0, 0, 0), group),
  };

  const show: GemShow = { size: 0, cold: 0, drop: false };
  let before = 0, late = 0;
  // Kropla, zanim zamknie ją kryształ. Gdy ją obrośnie, zasłania ją ściana i widać już tylko tę liczoną w jego wnętrzu.
  const drop = new THREE.Mesh(new THREE.SphereGeometry(melts[0].w, 40, 28), matter({ color: '#c8701e', roughness: 0.12, wet: 1, env: 0.8, rim: '#ffb257', rimPower: 2.4, shine: 'vec3 shine(vec3 p, vec3 c) { return c * 0.55; }' }));
  drop.position.set(melts[0].x, melts[0].y, melts[0].z);
  turning.add(fading(drop, () => (show.drop ? 1 : 0)));
  const tick = (now: number, level: number, camera?: THREE.Camera) => {
    // W zastygłej skale czas stoi: nic już w niej nie płynie.
    late += Math.max(0, now - before) * show.cold;
    before = now;
    const t = now - late;
    uCold.value = show.cold;
    uT.value = t;
    // Z daleka, w pełnym blasku stopu, drobny kryształ byłby prawie czarny.
    uGain.value = 1 + 1.2 * Math.max(0, Math.min(1, 3 - level));
    // Rośnie, a gdy dopłynie gorętsza magma, na chwilę lekko się rozpuszcza. Tempo umowne.
    const k = (t / GROW) % 1, up = Math.min(1, k / 0.8), down = Math.max(0, (k - 0.86) / 0.14);
    const size = show.size || (down > 0 ? 1 - 0.13 * down * down * (3 - 2 * down) : 0.87 + 0.13 * (1 - (1 - up) ** 2));
    uHot.value = show.size ? 0 : Math.sin(Math.PI * Math.min(1, Math.max(0, (k - 0.78) / 0.22)));
    planes.forEach((p, i) => { p.d = full[i] * size; uP.value[i].w = p.d; });
    body.update();
    turning.rotation.set(0.12 + 0.05 * Math.sin(t * 0.11), 0.42 + 0.16 * Math.sin(t * 0.07), 0.2 + 0.04 * Math.sin(t * 0.09));
    turning.updateMatrixWorld(true);
    uTurn.value.setFromMatrix4(m4.makeRotationFromQuaternion(turning.quaternion));
    if (camera) crystal.worldToLocal(uEye.value.setFromMatrixPosition(camera.matrixWorld));
    marks.rim.position.set(0, size * 0.90, 0);
    marks.steps.position.copy(planes[0].n).multiplyScalar(planes[0].d).add(at.set(0.1, -0.02, 0));
    if (level < 2.6) return;
    for (const { mesh, list } of swarms) {
      for (let i = 0; i < list.length; i++) {
        const c = list[i];
        const y = ((c.y + (t * c.v) / (2 * BOX.y)) % 1 + 1) % 1;
        at.set(c.x + 0.12 * Math.sin(t * 0.1 + c.off), (y * 2 - 1) * BOX.y, c.z + 0.1 * Math.cos(t * 0.12 + c.off));
        // Stop opływa kryształ, więc to, co w nim płynie, też.
        const l = at.length(), least = 1.22;
        if (l < 2.6) at.multiplyScalar(((l ** 3 + least ** 3) ** (1 / 3)) / Math.max(l, 1e-3));
        // Między okiem a kryształem zostaje wolne miejsce.
        const near = Math.min(1, Math.min(y, 1 - y) * 12) * (at.z > 0.4 && Math.hypot(at.x, at.y) < 1.25 ? 0 : 1);
        q4.setFromAxisAngle(c.axis, c.off + c.turn * t);
        m4.compose(at, q4, SIZE.copy(c.s).multiplyScalar(Math.max(near, 1e-4)));
        mesh.setMatrixAt(i, m4);
        if (i === 0 && mesh === laths.mesh) marks.lath.position.copy(at);
        if (i === 0 && mesh === gas.mesh) marks.bubble.position.copy(at);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
  };
  tick(0, 3);
  return { crystal: gem, show, around: group, shell, tick, marks };
}
const SIZE = V(1, 1, 1);

/**
 * Droga między poziomami: od komory (setki metrów) do kryształu (milimetry) jest pięć rzędów wielkości.
 * Na każdym z nich czeka zawiesina kryształków, przez którą się przelatuje. Rozmiar jest umowny.
 */
export function passage(at: THREE.Vector3, distance: (level: number) => number): THREE.Group {
  const out = new THREE.Group(), r = rng(12);
  const shapes = [olivineShape(0.1, 3), plagioclaseShape(), augiteShape()], colors = ['#5d6a22', '#94826f', '#35332a'];
  const list: Copy[][] = [[], [], []];
  for (let i = 0; i < 210; i++) {
    const d = V(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1).normalize(), l = 0.34 + 1.1 * Math.cbrt(r());
    list[i % 3].push({ at: d.multiplyScalar(l), size: 0.012 + 0.03 * r() ** 2, turn: new THREE.Quaternion(r() - 0.5, r() - 0.5, r() - 0.5, r() - 0.5).normalize() });
  }
  for (const part of [2.3, 2.44, 2.58, 2.72, 2.86]) {
    const g = fading(new THREE.Group(), (l) => Math.max(0, 1 - Math.abs(l - part + 0.02) / 0.13));
    g.position.copy(at);
    g.scale.setScalar(distance(part) * 0.9);
    g.rotation.set(part * 7, part * 13, 0);
    list.forEach((l, i) => {
      const m = copies(shapes[i], matter({ color: colors[i], roughness: 0.25, env: 0.7, own: true, shine: 'vec3 shine(vec3 p, vec3 c) { return c * vec3(1.0, 0.36, 0.11) * 0.8; }' }), l);
      m.frustumCulled = false;
      g.add(m);
    });
    out.add(g);
  }
  return out;
}
