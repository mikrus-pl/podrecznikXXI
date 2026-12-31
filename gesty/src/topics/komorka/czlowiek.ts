import * as THREE from 'three';
import { fading, mark, rng, V } from '../../playground/objects/shapes';
import { veil } from '../matter';
import { BODY, CALM, ghost, person, ring } from '../znaki';
import { ease, type Film } from './film';

/** Człowiek z drobin obok komórki: na początku pokazu lupa pokazuje, że komórka jest jedną z nich, a na końcu widać, po co jej siła. */
const TALL = 2.1, AT = V(-1.62, -1.02, 0), SHOULDER = 0.803, ARM = 0.388;
/** Miejsce pod lupą: mięsień lewego ramienia, od strony komórki. */
const SPOT = V(0.136, 0.69, 0.012);
const SIZE = new THREE.Vector2();
/** Ramiona obracają się w barkach do przodu i w górę; ten sam ruch mają zarys i drobiny. */
const POSE = /* glsl */ `
  uniform float uLift;
  varying float vArm;
  vec3 pose(vec3 p) {
    vArm = smoothstep(0.1, 0.108, abs(p.x));
    float a = uLift * vArm * smoothstep(0.835, 0.8, p.y), c = cos(a), s = sin(a);
    vec2 q = p.yz - vec2(${SHOULDER}, 0.0);
    return vec3(p.x, ${SHOULDER} + q.x * c + q.y * s, q.y * c - q.x * s);
  }`;

export function human(film: Film, time: { value: number }) {
  const group = fading(new THREE.Group(), film.only('czlowiek', 'sila'));
  group.position.copy(AT);
  group.scale.setScalar(TALL);
  const shape = person(), lift = { value: 0 }, warm = { value: 0 }, r = rng(8);

  const shell = ghost(shape, '#8f7fd8', 0.75);
  shell.material.uniforms.uLift = lift;
  // Między tułowiem a podniesionym ramieniem siatka by się naciągnęła, więc tego miejsca nie rysujemy.
  shell.material.fragmentShader = shell.material.fragmentShader.replace('void main() {', 'varying float vArm; uniform float uLift; void main() { if (uLift > 0.2 && vArm > 0.02 && vArm < 0.98) discard;');
  shell.material.vertexShader = `varying vec3 vN, vV;\n${POSE}\nvoid main() { vec4 mv = modelViewMatrix * vec4(pose(position), 1.0); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }`;

  // Drobiny: punkty tuż pod powierzchnią i głębiej, mniej więcej przy co trzecim węźle siatki.
  const from = shape.attributes.position, normal = shape.attributes.normal, at: number[] = [], seed: number[] = [], p = V(0, 0, 0), q = V(0, 0, 0);
  for (let i = 0; i < from.count; i++) {
    if (r() > 0.36) continue;
    p.fromBufferAttribute(from, i).addScaledVector(q.fromBufferAttribute(normal, i), -0.002 - r() * r() * 0.03);
    at.push(p.x, p.y, p.z);
    seed.push(r());
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setAttribute('seed', new THREE.Float32BufferAttribute(seed, 1));
  const size = { value: 1 };
  const dots = new THREE.Points(g, veil(g, {
    uniforms: { uTime: time, uLift: lift, uWarm: warm, uSize: size, uFrom: { value: SPOT } },
    vertex: /* glsl */ `
      attribute float seed; uniform float uTime, uWarm, uSize; uniform vec3 uFrom; varying vec3 vC;
      ${POSE}
      void main() {
        vec4 mv = modelViewMatrix * vec4(pose(position), 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = max(1.6, uSize * (0.75 + 0.5 * seed) * length(modelMatrix[0].xyz) * projectionMatrix[1][1] / -mv.z);
        float lit = smoothstep(0.0, 0.18, uWarm * 1.25 - distance(position, uFrom)), beat = 0.75 + 0.25 * sin(uTime * 2.4 + seed * 60.0);
        vC = mix(vec3(0.56, 0.42, 0.95), vec3(1.0, 0.62, 0.16), lit) * beat;
      }`,
    fragment: 'varying vec3 vC; uniform float uFade; void main() { float d = length(gl_PointCoord - 0.5); if (d > 0.5) discard; gl_FragColor = vec4(vC * (1.15 - d), uFade * smoothstep(0.5, 0.36, d)); }',
  }).material);
  dots.renderOrder = 6;
  dots.frustumCulled = false;
  dots.onBeforeRender = (renderer) => { size.value = 0.0028 * renderer.getDrawingBufferSize(SIZE).y; };

  // --- lupa: kółko na ramieniu i dwie kreski do komórki ---
  const lens = fading(new THREE.Group(), film.only('czlowiek')), eye = SPOT.clone().multiplyScalar(TALL).add(AT), CELL = 0.93, HOLE = 0.085;
  const d = Math.hypot(eye.x, eye.y), dir = Math.atan2(-eye.y, -eye.x), side = Math.acos((HOLE - CELL) / d);
  const rim = [1, -1].flatMap((k) => [[eye.x, eye.y, HOLE], [0, 0, CELL]].map(([x, y, rad]) => [x + Math.cos(dir + k * side) * rad, y + Math.sin(dir + k * side) * rad * (rad === CELL ? 0.92 : 1), -0.12]));
  const fan = new THREE.BufferGeometry();
  fan.setAttribute('position', new THREE.Float32BufferAttribute(rim.flat(), 3));
  fan.setAttribute('uv', new THREE.Float32BufferAttribute([0, 1, 1, 1, 0, 0, 1, 0], 2));
  fan.setIndex([0, 1, 2, 2, 1, 3]);
  const beam = veil(fan, {
    side: THREE.DoubleSide, vertex: 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragment: 'varying vec2 vU; uniform float uFade; void main() { float e = min(vU.y, 1.0 - vU.y), line = smoothstep(2.2, 0.8, e / max(1e-5, fwidth(vU.y))); gl_FragColor = vec4(vec3(0.91, 0.92, 0.95), max(line * 0.85, 0.13 * (1.0 - vU.x * 0.7)) * uFade); }',
  });
  beam.renderOrder = 4;
  const loop = ring(HOLE / 0.94, CALM, time, { over: true });
  loop.position.copy(eye).setZ(0.12);
  lens.add(beam, loop);

  // --- sztanga: na końcu człowiek ma siłę ją podnieść ---
  const strong = film.only('sila'), bar = fading(new THREE.Group(), strong), steel = (o: THREE.BufferGeometry) => ghost(o.rotateZ(Math.PI / 2), '#cfd6e4', 1.5);
  bar.add(steel(new THREE.CylinderGeometry(0.007, 0.007, 0.62, 12)));
  for (const x of [-0.28, -0.25, 0.25, 0.28]) { const w = steel(new THREE.CylinderGeometry(Math.abs(x) > 0.26 ? 0.055 : 0.078, Math.abs(x) > 0.26 ? 0.055 : 0.078, 0.022, 40)); w.position.x = x; bar.add(w); }
  const pulse = ring(0.075, '#ff7a5c', time, { pulse: 1.1, over: true });
  pulse.position.copy(BODY.heart);
  group.add(shell, dots, bar, fading(pulse, strong));

  const inside = (v: THREE.Vector3) => mark(group, v.clone());
  const root = new THREE.Group();
  root.add(group, lens);
  root.traverse((o) => { o.userData.untouchable = true; });
  return {
    group: root,
    marks: { heart: inside(BODY.heart), brain: inside(BODY.brain), scene: mark(root, V(-0.5, 0, 0)), finale: mark(root, V(-0.6, 0.58, 0)), cell: mark(root, V(0.55, -0.62, 0.1)) },
    tick() {
      if (film.act === 'sila') {
        const up = ease((film.t - 1.6) / 1.7);
        lift.value = up * (3.06 + 0.03 * Math.sin(film.t * 1.7));
        warm.value = Math.max(0, Math.min(1, (film.t - 0.3) / 3.2));
      } else if (film.act !== 'zwykle') lift.value = warm.value = 0;
      const c = Math.cos(lift.value), s = Math.sin(lift.value);
      bar.position.set(0, SHOULDER - ARM * c + 0.03 * s, 0.03 * c + ARM * s);
    },
  };
}
