import * as THREE from 'three';
import { BACKDROP, between, type Body, fading, mark, V } from './shapes';

/**
 * Niewirująca czarna dziura (rozwiązanie Schwarzschilda). Dla każdego piksela śledzimy tor światła
 * wstecz od oka: w promieniach dziury równanie toru to x'' = −3/2 · h² · x / r⁵, gdzie h to moment pędu.
 * Stąd biorą się same: cień, pierścień fotonowy i tył dysku widoczny nad i pod dziurą.
 */
/** Promień horyzontu w jednostkach obiektu. */
const RS = 0.125;
const EDGE = 1.15;
/** W promieniach horyzontu: sfera fotonowa, ostatnia stabilna orbita, brzeg dysku i graniczny parametr zderzenia. */
export const PHOTON = 1.5, ISCO = 3, OUTER = 7.4, CRITICAL = (3 * Math.sqrt(3)) / 2;

function lens() {
  const m = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.BackSide,
    uniforms: {
      uTime: { value: 0 }, uFade: { value: 1 }, uDisk: { value: 1 },
      // Te cztery podmienia scena na własne: dzięki nim zakrzywia się prawdziwy obraz z kamery.
      uMap: { value: null }, uRect: { value: new THREE.Vector4(0, 0, 1, 1) }, uView: { value: new THREE.Vector2(1, 1) }, uOn: { value: 0 },
      uSoft: { value: 0.0001 },
    },
    vertexShader: /* glsl */ `
      varying vec3 vTo, vEye;
      void main() {
        vTo = position;
        vEye = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vTo, vEye;
      uniform float uTime, uFade, uDisk;
      uniform vec2 uView;
      uniform mat4 projectionMatrix, modelViewMatrix;
      ${BACKDROP}
      const float RS = ${RS.toFixed(4)};
      const float EDGE = ${EDGE.toFixed(3)};

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p, float wrap) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float x0 = mod(i.x, wrap), x1 = mod(i.x + 1.0, wrap);
        return mix(mix(hash(vec2(x0, i.y)), hash(vec2(x1, i.y)), f.x), mix(hash(vec2(x0, i.y + 1.0)), hash(vec2(x1, i.y + 1.0)), f.x), f.y);
      }
      /** Barwa ciała rozgrzanego do temperatury t (w tysiącach kelwinów). */
      vec3 heat(float t) {
        vec3 c = vec3(1.0, clamp(0.39 * log(max(t, 0.2) * 10.0) - 0.63, 0.0, 1.0), t < 2.0 ? 0.0 : clamp(0.54 * log(t * 10.0 - 10.0) - 1.19, 0.0, 1.0));
        if (t > 6.6) c = vec3(1.29 * pow(t * 10.0 - 60.0, -0.133), 1.13 * pow(t * 10.0 - 60.0, -0.0755), 1.0);
        return c * c;
      }
      /** Smugi gazu; każdy pierścień obiega dziurę z własną, keplerowską prędkością. */
      float gas(float r, float a, float spin) {
        // Dwie przesunięte w czasie kopie, żeby smugi nie nawinęły się w nieskończoność.
        float sum = 0.0;
        for (int k = 0; k < 2; k++) {
          float phase = fract(uTime / 9.0 + float(k) * 0.5);
          float turned = (a - spin * phase * 9.0) / 6.2831853;
          float n = noise(vec2(turned * 14.0, r * 5.5 + float(k) * 17.0), 14.0) * 0.6 + noise(vec2(turned * 40.0, r * 15.0), 40.0) * 0.4;
          sum += n * (1.0 - abs(phase * 2.0 - 1.0));
        }
        return sum;
      }

      void main() {
        vec3 dir = normalize(vTo - vEye);
        float b = dot(vEye, dir), c = dot(vEye, vEye) - EDGE * EDGE;
        float q = b * b - c;
        if (q <= 0.0) discard;
        float start = max(0.0, -b - sqrt(q));
        // Od tego miejsca liczymy w promieniach horyzontu.
        vec3 x = (vEye + dir * start) / RS, v = dir;
        float limit = EDGE / RS;
        vec3 moment = cross(x, v);
        float h2 = dot(moment, moment);
        float spin = moment.y;
        vec3 light = vec3(0.0);
        float through = 1.0;
        bool fallen = false;
        for (int i = 0; i < 150; i++) {
          float r = length(x);
          if (r < 1.0) { fallen = true; break; }
          if (r > limit * 1.001 && dot(x, v) > 0.0) break;
          float step = clamp((r - 0.9) * 0.16, 0.02, 0.45);
          // Krok metodą „żabiego skoku”: stabilny blisko sfery fotonowej.
          vec3 half_v = v - 0.75 * step * h2 * x / pow(r, 5.0);
          vec3 next = x + half_v * step;
          float r2 = length(next);
          v = half_v - 0.75 * step * h2 * next / pow(r2, 5.0);
          if (x.y * next.y < 0.0 && uDisk > 0.01) {
            vec3 hit = mix(x, next, x.y / (x.y - next.y));
            float d = length(hit.xz);
            if (d > ${ISCO.toFixed(1)} && d < ${OUTER.toFixed(1)}) {
              float omega = sqrt(0.5 / (d * d * d));
              // Przesunięcie dopplerowskie i grawitacyjne: strona lecąca ku nam jest jaśniejsza i gorętsza.
              float g = sqrt(1.0 - 1.5 / d) / (1.0 + omega * spin);
              float profile = pow(${ISCO.toFixed(1)} / d, 0.75) * pow(1.0 - sqrt(${ISCO.toFixed(1)} / d) * 0.985, 0.25);
              float n = gas(d, atan(hit.z, hit.x), -omega * 2.2);
              float edge = smoothstep(${ISCO.toFixed(1)}, ${(ISCO + 0.25).toFixed(2)}, d) * smoothstep(${OUTER.toFixed(1)}, ${(OUTER - 2.6).toFixed(1)}, d);
              float dense = edge * (0.3 + 1.15 * n) * uDisk;
              light += through * heat(11.5 * profile * g) * pow(g, 4.0) * pow(profile, 2.0) * dense * 5.2;
              through *= 1.0 - clamp(dense * 0.85, 0.0, 0.92);
            }
          }
          x = next;
        }
        // Jasna strona dysku ma świecić, ale nie zlewać się w białą plamę.
        light = 1.35 * (1.0 - exp(-light * 0.62));
        // Za brzegiem kuli przestrzeń rysuje już zwykła scena, więc ugięcie musi tam łagodnie zaniknąć.
        float miss = length(cross(vEye, dir)) / EDGE;
        float inside = 1.0 - smoothstep(0.62, 1.0, miss);
        vec3 sky = vec3(0.0);
        if (!fallen) {
          vec3 out_dir = normalize(mix(dir, normalize(v), inside));
          vec3 from = (modelViewMatrix * vec4(mix(vEye + dir * start, x * RS, inside), 1.0)).xyz;
          vec3 ray = mat3(modelViewMatrix) * out_dir;
          // Tło z kamery umieszczamy na płaszczyźnie za dziurą i sprawdzamy, w który jego punkt trafia światło.
          float scale = length(modelViewMatrix[0].xyz);
          float depth = (modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0)).z - 3.2 * scale;
          if (ray.z < -0.02) {
            vec4 clip = projectionMatrix * vec4(from + ray * (depth - from.z) / ray.z, 1.0);
            vec2 ndc = clip.xy / clip.w;
            sky = backdrop(vec2(ndc.x * 0.5 + 0.5, 0.5 - ndc.y * 0.5) * uView) * (0.35 + 0.65 * uDisk);
          }
        }
        float cover = fallen ? 1.0 : max(inside, 1.0 - through);
        gl_FragColor = vec4(light + sky * through, cover * uFade);
        // Światło dysku dodajemy w całości, także tam, gdzie tło jest prawie przezroczyste.
        gl_FragColor.rgb = cover > 0.001 ? (light + sky * through * inside) / max(cover, 0.001) * (fallen ? cover : 1.0) : light;
      }`,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(EDGE, 48, 32), m);
  mesh.userData.untouchable = true;
  mesh.userData.backdrop = true;
  return mesh;
}

export interface Path { points: number[]; caught: boolean; bend: number }

/** Tor światła w płaszczyźnie; `b` to odległość, w jakiej minęłoby dziurę, gdyby leciało prosto. Wszystko w promieniach horyzontu. */
export function trace(b: number, from = 9, step = 0.02): Path {
  let x = -from, y = b, vx = 1, vy = 0;
  const h2 = (x * vy - y * vx) ** 2;
  const points = [x, y];
  let turned = 0;
  for (let i = 0; i < 6000; i++) {
    const r = Math.hypot(x, y);
    if (r < 1) return { points, caught: true, bend: turned };
    if (r > Math.max(from, Math.abs(b)) * 1.02 && x * vx + y * vy > 0) break;
    // Daleko od dziury tor jest prawie prosty, więc wystarczą długie kroki.
    const s = Math.min(0.25 + Math.max(0, r - 12) * 0.03, Math.max(0.004, (r - 0.95) * step * 2));
    const k = (0.75 * s * h2) / r ** 5;
    const hx = vx - k * x, hy = vy - k * y;
    const nx = x + hx * s, ny = y + hy * s;
    const k2 = (0.75 * s * h2) / Math.hypot(nx, ny) ** 5;
    const wx = hx - k2 * nx, wy = hy - k2 * ny;
    turned += Math.atan2(vx * wy - vy * wx, vx * wx + vy * wy);
    x = nx; y = ny; vx = wx; vy = wy;
    points.push(x, y);
  }
  return { points, caught: false, bend: turned };
}

/** Wstęga światła, po której biegną impulsy; `width` w promieniach horyzontu. */
function beam(color: string, strength: number, width: number, size = 700) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(size * 6), 3));
  g.setAttribute('along', new THREE.BufferAttribute(new Float32Array(size * 4), 2));
  g.setIndex(Array.from({ length: size - 1 }, (_, i) => [i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2]).flat());
  const line = new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uFade: { value: 1 }, uColor: { value: new THREE.Color(color) }, uStrength: { value: strength } },
    vertexShader: 'attribute vec2 along; varying vec2 vS; void main() { vS = along; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec2 vS; uniform float uTime, uFade, uStrength; uniform vec3 uColor;
      void main() {
        float p = fract(vS.x * 0.16 - uTime * 0.55);
        gl_FragColor = vec4(uColor, (1.0 - vS.y * vS.y) * (0.45 + 0.55 * pow(p, 6.0)) * uStrength * uFade);
      }`,
  }));
  line.frustumCulled = false;
  line.renderOrder = 5;
  line.userData.untouchable = true;
  const set = (path: Path) => {
    const n = path.points.length / 2, keep = Math.min(size, n);
    const pos = g.attributes.position as THREE.BufferAttribute, along = g.attributes.along as THREE.BufferAttribute;
    const at = (i: number) => Math.round((i / (keep - 1)) * (n - 1)) * 2;
    let s = 0;
    for (let i = 0; i < keep; i++) {
      const k = at(i), a = at(Math.max(0, i - 1)), b = at(Math.min(keep - 1, i + 1));
      const dx = path.points[b] - path.points[a], dy = path.points[b + 1] - path.points[a + 1], l = Math.hypot(dx, dy) || 1;
      if (i) s += Math.hypot(path.points[k] - path.points[a], path.points[k + 1] - path.points[a + 1]);
      for (const e of [0, 1]) {
        const side = e ? -1 : 1;
        pos.setXYZ(i * 2 + e, (path.points[k] - (dy / l) * width * side) * RS, (path.points[k + 1] + (dx / l) * width * side) * RS, 0);
        along.setXY(i * 2 + e, s, side);
      }
    }
    g.setDrawRange(0, (keep - 1) * 6);
    pos.needsUpdate = along.needsUpdate = true;
  };
  return { line, set };
}

function ring(r: number, color: string, opacity: number) {
  const p = Array.from({ length: 161 }, (_, i) => V(Math.cos((i / 160) * Math.PI * 2) * r * RS, Math.sin((i / 160) * Math.PI * 2) * r * RS, 0));
  const m = new THREE.LineBasicMaterial({ color, transparent: true, opacity, depthTest: false, depthWrite: false });
  m.userData.opacity = opacity;
  const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(p), m);
  l.renderOrder = 6;
  return l;
}

const num = (n: number, d: number) => n.toFixed(d).replace('.', ',');

export function blackHole(): Body {
  const root = new THREE.Group();
  const hole = lens();
  root.add(hole);
  // Niewidoczna tarcza i kula: miejsca, za które dziurę można złapać.
  const handle = new THREE.MeshBasicMaterial({ visible: false });
  root.add(new THREE.Mesh(new THREE.RingGeometry(ISCO * RS, OUTER * RS * 0.85, 48).rotateX(-Math.PI / 2), handle), new THREE.Mesh(new THREE.SphereGeometry(CRITICAL * RS, 24, 16), handle));

  // --- poziom 2: tory światła na płaszczyźnie zwróconej do widza ---
  const board = fading(new THREE.Group(), between(1.8, 2));
  board.userData.untouchable = true;
  root.add(board);
  const fan = [-6, -5, -4.2, -3.5, -3, -2.75, -2.2, -1.2, 1.2, 2.2, 2.75, 3, 3.5, 4.2, 5, 6].map((b) => {
    const path = trace(b);
    const l = beam(path.caught ? '#ff7a45' : '#8fd0ff', 0.75, 0.03);
    l.set(path);
    board.add(l.line);
    return l;
  });
  const probe = beam('#fff3d0', 1.6, 0.06, 1600);
  board.add(probe.line, ring(1, '#ffffff', 0.9), ring(PHOTON, '#ffc24d', 0.8), ring(ISCO, '#7fc4ff', 0.45));
  const probeMark = mark(board, V(0, 0, 0));
  const probeLabel = { text: '', at: probeMark as THREE.Object3D };

  const inverse = new THREE.Quaternion(), point = new THREE.Vector3(), plane = new THREE.Plane(), ray = new THREE.Raycaster(), normal = new THREE.Vector3();
  let shown = 3.2, last = NaN;
  root.userData.tick = (t: number, level: number, dt: number, look?: { camera: THREE.Camera; finger: THREE.Vector2 | null }) => {
    const u = hole.material.uniforms;
    u.uTime.value = t;
    u.uDisk.value = Math.max(0, Math.min(1, 2 - level));
    if (level < 1.3 || !look) return;
    for (const f of [...fan, probe]) (f.line.material as THREE.ShaderMaterial).uniforms.uTime.value = t;
    root.getWorldQuaternion(inverse).invert();
    board.quaternion.copy(inverse).multiply(look.camera.quaternion);
    // Wysokość palca na płaszczyźnie rysunku to odległość, w jakiej promień celuje obok dziury.
    let aim = 3.2 + Math.sin(t * 0.35) * 1.6;
    if (look.finger) {
      ray.setFromCamera(look.finger, look.camera);
      root.getWorldPosition(point);
      plane.setFromNormalAndCoplanarPoint(look.camera.getWorldDirection(normal), point);
      if (ray.ray.intersectPlane(plane, point)) aim = THREE.MathUtils.clamp(board.worldToLocal(point).y / RS, -7, 7);
    }
    shown += (aim - shown) * (1 - Math.exp(-dt * 10));
    if (Math.abs(shown - last) < 1e-4) return;
    last = shown;
    const path = trace(shown);
    probe.set(path);
    probeMark.position.set(-5.2 * RS, shown * RS, 0);
    const degrees = Math.abs((path.bend * 180) / Math.PI);
    const laps = Math.floor(degrees / 360);
    probeLabel.text = path.caught ? `mija o ${num(Math.abs(shown), 2)} r: pochłonięty`
      : `mija o ${num(Math.abs(shown), 2)} r: ugięcie ${num(degrees, 0)}°${laps ? ', okrąża dziurę' : ''}`;
  };

  const at = (x: number, y: number, z = 0) => mark(root, V(x * RS, y * RS, z * RS));
  const on = (r: number, a: number) => mark(board, V(Math.cos(a) * r * RS, Math.sin(a) * r * RS, 0));
  return {
    root,
    levels: [
      {
        name: 'CZARNA DZIURA', note: 'obraz policzony z torów światła; zakrzywia też widok z kamery · rozmyty brzeg i kolory są umowne', anchor: root, radius: 1,
        view: V(0.25, 0.17, 1).normalize(),
        labels: [
          { text: 'cień: stąd światło nie wraca', at: at(0, 0) }, { text: 'dysk rozgrzanego gazu', at: at(5.6, 0, 1.5) },
          { text: 'ta strona leci ku nam, więc świeci jaśniej', at: at(-4.4, 0, 1) },
        ],
      },
      {
        name: 'TORY ŚWIATŁA', note: 'wskaż palcem wysokość, a wypuścisz promień · r to promień horyzontu · poniżej 2,6 r światło nie ucieka', anchor: root, radius: 0.8,
        labels: [
          { text: 'horyzont zdarzeń: 1 r', at: on(1, -0.5) }, { text: 'sfera fotonowa: 1,5 r', at: on(PHOTON, 0.55) },
          { text: 'ostatnia stabilna orbita: 3 r', at: on(ISCO, -0.75) }, probeLabel,
        ],
      },
    ],
  };
}
