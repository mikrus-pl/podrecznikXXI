import * as THREE from 'three';
import { V } from '../../playground/objects/shapes';
import { veil } from '../matter';
import { HEAT } from '../znaki';

/** Rzeczy z Ziemi, które stoją przy modelach dla porównania. Zawsze umowne i podpisane. */

/** Samolot z góry, lecący w stronę +x; długość 1. */
export function plane() {
  const s = new THREE.Shape(), half: [number, number][] = [[0.5, 0], [0.46, 0.035], [0.3, 0.05], [0.12, 0.05], [-0.1, 0.46], [-0.2, 0.46], [-0.08, 0.05], [-0.34, 0.035], [-0.44, 0.17], [-0.5, 0.17], [-0.45, 0]];
  half.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  for (const [x, y] of [...half].reverse()) s.lineTo(x, -y);
  return veil(new THREE.ShapeGeometry(s), { side: THREE.DoubleSide, fragment: 'uniform float uFade; void main() { gl_FragColor = vec4(vec3(0.94, 0.96, 1.0), uFade); }' });
}

/** Lądownik na spadochronie, bardzo powiększony; +y to góra. */
export function lander() {
  const g = new THREE.Group(), paint = (geometry: THREE.BufferGeometry, color: string) => {
    const m = veil(geometry, {
      side: THREE.DoubleSide, uniforms: { uColor: { value: new THREE.Color(color) } },
      fragment: 'varying vec3 vN, vV; uniform vec3 uColor; uniform float uFade; void main() { gl_FragColor = vec4(uColor * (0.35 + 0.65 * abs(dot(normalize(vN), normalize(vV)))), uFade); }',
    });
    m.renderOrder = 8;
    g.add(m);
    return m;
  };
  paint(new THREE.CylinderGeometry(0.2, 0.34, 0.26, 20), '#e8ebf0');
  paint(new THREE.CylinderGeometry(0.34, 0.1, 0.14, 20).translate(0, -0.2, 0), '#8c95a3');
  paint(new THREE.SphereGeometry(0.62, 24, 10, 0, Math.PI * 2, 0, 1.15).translate(0, 0.95, 0), HEAT);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2, from = V(Math.cos(a) * 0.17, 0.13, Math.sin(a) * 0.17), to = V(Math.cos(a) * 0.555, 1.21, Math.sin(a) * 0.555), d = to.clone().sub(from);
    const line = paint(new THREE.CylinderGeometry(0.012, 0.012, d.length(), 5), '#cfd6e2');
    line.position.copy(from).addScaledVector(d, 0.5);
    line.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
  }
  return g;
}

/** Mały autobus jak szkic na szkle: 7 m długości, środek w zerze, bok w stronę +z. */
export function bus(): THREE.Group {
  const side = new THREE.Shape(), box = (s: THREE.Shape | THREE.Path, x: number, y: number, w: number, h: number, r: number) => {
    s.moveTo(x + r, y).lineTo(x + w - r, y).quadraticCurveTo(x + w, y, x + w, y + r).lineTo(x + w, y + h - r).quadraticCurveTo(x + w, y + h, x + w - r, y + h).lineTo(x + r, y + h).quadraticCurveTo(x, y + h, x, y + h - r).lineTo(x, y + r).quadraticCurveTo(x, y, x + r, y);
  };
  box(side, -3.5, -0.95, 7, 2.4, 0.35);
  // Szyba bez okien: w otworach byłoby widać rozmyte tło.
  const pane = new THREE.ShapeGeometry(side, 5).translate(0, 0, 1.1);
  for (let i = 0; i < 5; i++) { const hole = new THREE.Path(); box(hole, -3.1 + i * 1.28, 0.2, 1.06, 0.85, 0.12); side.holes.push(hole); }
  const edges: number[] = [], add = (g: THREE.BufferGeometry, angle: number) => edges.push(...new THREE.EdgesGeometry(g, angle).attributes.position.array);
  add(new THREE.ExtrudeGeometry(side, { depth: 2.2, bevelEnabled: false, curveSegments: 5 }).translate(0, 0, -1.1), 28);
  for (const x of [-2.2, 2.2]) for (const z of [-0.98, 0.98]) add(new THREE.CylinderGeometry(0.48, 0.48, 0.26, 28).rotateX(Math.PI / 2).translate(x, -1, z), 40);
  // Rysuje się na wierzchu i zapisuje własną głębię, inaczej rozmywałby się razem z tłem.
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(edges, 3)), o = { transparent: true, depthFunc: THREE.AlwaysDepth };
  const glass = new THREE.Mesh(pane, new THREE.MeshBasicMaterial({ ...o, color: '#13203a' })), lines = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ ...o, color: '#e3ecfa' }));
  glass.material.userData.opacity = 0.68;
  lines.material.userData.opacity = 0.95;
  glass.renderOrder = 8;
  lines.renderOrder = 9;
  const bus = new THREE.Group();
  for (const part of [glass, lines]) { part.userData.untouchable = true; bus.add(part); }
  return bus;
}
