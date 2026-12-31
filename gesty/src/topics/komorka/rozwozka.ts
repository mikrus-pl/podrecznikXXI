import * as THREE from 'three';
import { between, fading, mark, rng, V } from '../../playground/objects/shapes';
import { matter } from '../matter';
import { copies, weld } from '../mesh';
import { COLD, ring, stream, WARM } from '../znaki';
import { batteries, HIDDEN } from './bateryjki';
import { ease, type Film, mod } from './film';

/** Co wpada do elektrowni i dokąd lecą bateryjki; tylko w pokazie. */
const UP = V(0, 1, 0), m4 = new THREE.Matrix4(), p = V(0, 0, 0), q = V(0, 0, 0), size = V(1, 1, 1), turn = new THREE.Quaternion(), e = new THREE.Euler(), tint = new THREE.Color();

/**
 * Cała komórka: pełne bateryjki rozchodzą się od elektrowni, oddają siłę i ciemne wracają. `free` mówi, czy bateryjka zmieści się w danym miejscu,
 * a `out` to kierunek od przekroju ku widzowi: lecą tuż nad nim, żeby było je widać.
 */
export function traffic(film: Film, plants: THREE.Vector3[], free: (p: THREE.Vector3) => boolean, out: THREE.Vector3, tour: THREE.Vector3[]) {
  const COUNT = 170, r = rng(90), group = new THREE.Group(), mesh = batteries(COUNT), SECONDS = 8;
  const trips = Array.from({ length: COUNT }, (_, i) => {
    const from = plants[i % plants.length], to = V(0, 0, 0);
    let n = 0;
    do to.copy(from).add(V(r() - 0.5, r() - 0.5, r() - 0.5).multiplyScalar(1.5)); while (n++ < 400 && (!free(to) || to.distanceTo(from) < 0.2));
    const way = () => new THREE.CatmullRomCurve3([from.clone(), from.clone().lerp(to, 0.35).add(V(r() - 0.5, r() - 0.5, 0).multiplyScalar(0.12)).addScaledVector(out, 0.1), from.clone().lerp(to, 0.75).addScaledVector(out, 0.08), to]);
    return { go: way(), back: way(), late: r(), size: 0.019 + r() * 0.005 };
  });
  // Jedna większa, której drogę da się prześledzić: tam i z powrotem, z dopiskiem.
  const long = new THREE.CatmullRomCurve3(tour), courier = mark(group, tour[0]), clock = { value: 0 }, spark = ring(0.12, WARM, clock, { pulse: 1, over: true });
  let full = true;
  trips[0] = { go: long, back: long, late: 0, size: 0.044 };
  spark.position.copy(tour[tour.length - 1]);
  group.add(mesh, fading(spark, () => (clock.value > 0 && clock.value < 0.99 ? 1 : 0)));
  const seen = film.only('roznosza', 'sila');
  // Z bliska byłyby ogromne: pojawiają się dopiero, gdy kamera wychodzi na całą komórkę.
  fading(group, (level) => seen() * between(0, 1.35)(level));
  return {
    group, courier,
    get full() { return full; },
    tick(t: number) {
      if (!film.is('roznosza', 'sila')) return;
      trips.forEach((w, i) => {
        const u = mod((i ? t : film.t) / SECONDS + w.late, 1), there = u < 0.5, k = there ? ease(u / 0.44) : 1 - ease((u - 0.54) / 0.4);
        const road = there ? w.go : w.back, ahead = there ? 0.02 : -0.02;
        road.getPoint(k, p);
        road.getPoint(Math.max(0, Math.min(1, k + ahead)), q).sub(p);
        if (q.lengthSq() < 1e-12) q.set(0, ahead, 0);
        const seen = Math.min(1, k / 0.12);
        mesh.setMatrixAt(i, seen > 0.02 ? m4.compose(p, turn.setFromUnitVectors(UP, q.normalize()), size.setScalar(w.size * seen)) : HIDDEN);
        // Na miejscu bateryjka oddaje, co ma, i gaśnie.
        mesh.setColorAt(i, tint.setRGB(1 - ease((u - 0.43) / 0.09), 0, 0));
        if (i) return;
        full = u < 0.47;
        clock.value = (u - 0.43) / 0.1;
        courier.position.copy(p);
      });
      mesh.instanceMatrix.needsUpdate = mesh.instanceColor!.needsUpdate = true;
    },
  };
}

/** Jedna elektrownia z bliska: okruchy i tlen wpadają, a bateryjki wylatują. Osie to prawo, góra i kierunek ku widzowi na ekranie, w mikrometrach. */
export function delivery(film: Film, time: { value: number }, right: THREE.Vector3, up: THREE.Vector3, near: THREE.Vector3) {
  const group = fading(new THREE.Group(), film.only('dostawa')), r = rng(12);
  const at = (x: number, y: number, z: number) => right.clone().multiplyScalar(x).addScaledVector(up, y).addScaledVector(near, z);
  /** Bateryjka stoi na ekranie pionowo. */
  const stand = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, up, near));
  const oxygen = weld([-0.032, 0.032].map((x) => new THREE.SphereGeometry(0.042, 16, 12).translate(x, 0, 0)));
  const flows = [
    { mesh: copies(new THREE.DodecahedronGeometry(0.058, 0), matter({ color: '#d9a35a', roughness: 0.8, flat: true, rim: '#5a3a14' }), Array.from({ length: 16 }, () => ({ at: V(0, 0, 0) }))), color: '#e2b272', road: [at(-1.75, 1.55, 0.5), at(-1.3, 1.05, 0.5), at(-0.85, 0.45, 0.4), at(-0.55, -0.05, 0.12)] },
    { mesh: copies(oxygen, matter({ color: '#8cc4ff', roughness: 0.3, wet: 0.5, rim: '#1d4a80' }), Array.from({ length: 16 }, () => ({ at: V(0, 0, 0) }))), color: COLD, road: [at(-1.45, -1.5, 0.5), at(-1.05, -1.15, 0.5), at(-0.45, -0.7, 0.4), at(-0.1, -0.1, 0.12)] },
    { mesh: batteries(12), color: WARM, road: [at(0.35, 0.1, 0.12), at(0.8, 0.6, 0.45), at(1.25, 1, 0.5), at(1.75, 1.5, 0.5)] },
  ].map(({ mesh, color, road }, i) => {
    const curve = new THREE.CatmullRomCurve3(road), way = stream(road, { color, width: 0.075, time, gap: 0.36, speed: 0.8 });
    mesh.frustumCulled = false;
    group.add(mesh, way);
    return { mesh, curve, off: Array.from({ length: mesh.count }, () => at((r() - 0.5) * 0.22, (r() - 0.5) * 0.22, 0.06 + r() * 0.1)), battery: i === 2 };
  });
  group.userData.untouchable = true;
  return {
    group, marks: { food: mark(group, flows[0].curve.getPoint(0.3)), air: mark(group, flows[1].curve.getPoint(0.3)), power: mark(group, flows[2].curve.getPoint(0.72)) },
    tick(t: number) {
      if (film.act !== 'dostawa') return;
      for (const { mesh, curve, off, battery } of flows) {
        off.forEach((o, i) => {
          const u = mod(t * 0.11 + i / off.length, 1), s = Math.min(1, u / 0.12, (1 - u) / 0.12);
          curve.getPoint(u, p).add(o);
          turn.setFromEuler(battery ? e.set(0, 0, 0.35 * Math.sin(t + i * 2)) : e.set(t * 0.7 + i, t * 0.5 + i * 2, i));
          mesh.setMatrixAt(i, m4.compose(p, battery ? turn.premultiply(stand) : turn, size.setScalar(Math.max(0.001, s) * (battery ? 0.085 : 1))));
          if (battery) mesh.setColorAt(i, tint.setRGB(1, 0, 0));
        });
        mesh.instanceMatrix.needsUpdate = true;
        if (battery) mesh.instanceColor!.needsUpdate = true;
      }
    },
  };
}
