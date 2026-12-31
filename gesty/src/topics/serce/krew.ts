import * as THREE from 'three';
import { rng, V } from '../../playground/objects/shapes';
import { matter } from '../matter';
import { AORTA, beat, CAVA, CAVA_LOW, LUNG, LUNG_L, LUNG_R, PLACE, pools, VEINS, type Vec } from './ksztalt';

/**
 * Krew jako krople. Każda przechodzi pięć etapów, po jednym na uderzenie serca: żyła, wejście do przedsionka, przez drzwi do komory,
 * wyrzut do tętnicy i dalej w drogę. Wszystkie ruszają się tylko wtedy, gdy naprawdę coś je pcha.
 */
const PER = 84, STAGES = 5, SIDES = 2, COUNT = PER * STAGES * SIDES, SIZE = 0.0155;
const { min, max } = Math;
const ease = (x: number) => { const t = min(1, max(0, x)); return t * t * (3 - 2 * t); };

interface Drop {
  ways: THREE.CatmullRomCurve3[]; late: number; first: number; size: number;
  /** Miejsce w tłoku pod zamkniętymi drzwiczkami; ma je co druga kropla. */
  crowd?: Vec;
}

export function blood() {
  const spots = pools(PER * STAGES), r = rng(5), drops: Drop[] = [];
  const near = (p: Vec, by: number) => p.clone().add(V((r() * 2 - 1) * by, (r() * 2 - 1) * by, (r() * 2 - 1) * by));
  /** Miejsce w otworze zastawki: za cięciem i nie przy samym brzegu. */
  const door = (c: Vec, wide: number) => c.clone().add(V((r() * 2 - 1) * wide, 0, -0.015 - r() * wide * 0.8));
  for (let side = 0; side < SIDES; side++) for (let i = 0; i < PER * STAGES; i++) {
    const right = side === 0, hall = (right ? spots.ra : spots.la)[i % (right ? spots.ra : spots.la).length], room = (right ? spots.rv : spots.lv)[i % (right ? spots.rv : spots.lv).length];
    const from = right ? (i % 5 < 2 ? CAVA_LOW : CAVA) : VEINS[i % 10 < 4 ? 0 : i % 10 < 8 ? 1 : i % 10 === 8 ? 2 : 3];
    const into = from.map((p) => near(p, right ? 0.045 : 0.026)), last = into.length - 1;
    const half = into[last - 1].clone().lerp(into[last], 0.55);
    const c = right ? PLACE.tricuspid : PLACE.mitral, gate = door(c, 0.075);
    const lead = right ? [V(-0.07, -0.02, 0.06), V(-0.03, 0.18, 0.13)] : [V(0.235, -0.04, -0.04), V(0.19, 0.06, -0.035)];
    const exit = door(right ? PLACE.pulmonary : PLACE.aortic, 0.045), tube = (right ? LUNG : AORTA).slice(right ? 2 : 2, right ? 5 : 5).map((p) => near(p, 0.05));
    const on = (right ? (i % 2 ? LUNG_L : LUNG_R) : AORTA.slice(5)).slice(right ? 1 : 0).map((p) => near(p, right ? 0.035 : 0.05));
    const curve = (...p: Vec[]) => new THREE.CatmullRomCurve3(p, false, 'centripetal');
    drops.push({
      ways: [
        curve(into[0], ...into.slice(1, last), half),
        curve(half, into[last], hall),
        curve(hall, gate.clone().lerp(hall, 0.35).setZ(min(-0.02, hall.z)), gate, gate.clone().add(V(right ? 0.035 : 0.012, -0.13, 0)), room),
        curve(room, near(lead[0], 0.035), near(lead[1], 0.028), exit, tube[0], tube[1]),
        curve(tube[1], tube[2], ...on),
      ],
      late: r(), first: i % STAGES, size: SIZE * (0.8 + r() * 0.4),
    });
  }
  // Osobny los, żeby reszta kropli została na swoich miejscach.
  const q0 = rng(31);
  drops.forEach((d, i) => { if (i % 2) d.crowd = (i < COUNT / 2 ? PLACE.tricuspid : PLACE.mitral).clone().add(V((i < COUNT / 2 ? 0.03 : 0.015) + (q0() * 2 - 1) * 0.1, -0.055 - q0() * 0.1, -0.02 - q0() * 0.05)); });
  const mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 18, 12), matter({ roughness: 0.28, wet: 0.7, rim: '#40100c' }), COUNT);
  // Bez cieni na ścianach: wyglądały jak dziury.
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  mesh.userData.untouchable = true;
  const red = new THREE.Color('#e8392c'), blue = new THREE.Color('#4668d8'), c = new THREE.Color();
  drops.forEach((_, i) => mesh.setColorAt(i, c.copy(i < COUNT / 2 ? blue : red).offsetHSL(0, 0, (r() - 0.5) * 0.08)));
  const m = new THREE.Matrix4(), p = V(0, 0, 0), q = V(0, 0, 0), w = V(0, 0, 0), none = new THREE.Quaternion(), size = V(1, 1, 1);
  return {
    mesh,
    /** `cycle`: liczba uderzeń od początku; część ułamkowa to chwila w uderzeniu (0 = komory zaczynają się ściskać). */
    /** `stream`: gdy pokaz zatrzymuje serce w jednej chwili, krople tego etapu płyną dalej w kółko (`on` 0–1, `t` własny zegar). */
    tick(cycle: number, v: number, a: number, stream: { stage: number; on: number; t: number }) {
      const n = Math.floor(cycle), f = cycle - n;
      for (let i = 0; i < COUNT; i++) {
        const d = drops[i], stage = (((n + d.first) % STAGES) + STAGES) % STAGES, l = d.late;
        let k = 0, s = 1;
        if (stage === 0) { k = 0.5 * f + 0.5 * ease((f - l * 0.4) / 0.6); s = ease(f * 4 - l); }
        else if (stage === 1) k = ease((f - 0.02 - l * 0.28) / 0.4);
        else if (stage === 2) k = ease((f - 0.42 - l * 0.32) / 0.24);
        else if (stage === 3) k = ease((f - 0.07 - l * 0.16) / 0.24);
        else { k = 0.75 * ease((f - 0.03 - l * 0.12) / 0.34) + 0.25 * f; s = 1 - ease((k - 0.86) / 0.14); }
        d.ways[stage].getPoint(k, p);
        if (stream.on > 0 && stage === 3 && stream.stage === 3 && d.crowd) {
          // Napierają na zamknięte drzwiczki i odbijają się od nich.
          w.copy(d.crowd).y += 0.03 * max(0, Math.sin(stream.t * 9 + i * 1.7));
          p.lerp(w, stream.on);
        } else if (stream.on > 0 && stage === stream.stage) {
          const u = (((stream.t * 0.34 + l + i * 0.618) % 1) + 1) % 1;
          p.lerp(d.ways[stage].getPoint(u, w), stream.on);
          s *= 1 - stream.on * (1 - ease(u / 0.12) * ease((1 - u) / 0.12));
        }
        beat(p, v, a, q);
        mesh.setMatrixAt(i, m.compose(q, none, size.setScalar(max(0.0001, d.size * s))));
      }
      mesh.instanceMatrix.needsUpdate = true;
    },
  };
}
