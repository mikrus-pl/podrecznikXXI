import * as THREE from 'three';
import { fading, rng, V } from '../../playground/objects/shapes';
import { matter } from '../matter';
import { bend, noise } from '../mesh';
import { HEAT, noiseTexture, PIPE, pipe, profile, TEXNOISE } from './wspolne';

const LOW = 0.325, FALL = 0.16;

/** Korek z zastygłej skały, który zatyka komin, i jego odłamki po wybuchu. Tylko w pokazie, gdy magma jest gęsta. */
export function plug() {
  const group = new THREE.Group(), uGlow = { value: 0 }, r = rng(77);
  const rock = (own: boolean) => matter({
    color: '#4a403c', roughness: 0.9, env: 0.35, own, uniforms: { uGlow, uN: { value: noiseTexture() } }, head: `${TEXNOISE}${HEAT}`,
    tint: `vec3 tint(vec3 p, vec3 c, float px) { return c * (0.75 + 0.9 * rough(p * ${own ? '2.0' : '60.0'}, 3)); }`,
    relief: `float relief(vec3 p, float px) { return ${own ? '0.10 * rough(p * 1.7, 4)' : '0.006 * rough(p * 42.0, 5)'}; }`,
    // Im mocniej bąble naciskają od dołu, tym jaśniej świecą pęknięcia.
    shine: `vec3 shine(vec3 p, vec3 c) { vec3 k = cells(p * ${own ? '1.5' : '34.0'}); return heat(820.0 + 330.0 * uGlow) * smoothstep(0.09, 0.02, k.y - k.x) * uGlow; }`,
  });
  const line = [new THREE.Vector2(0.0001, LOW)];
  for (let i = 0; i <= 14; i++) { const y = LOW + (PIPE.top + 0.012 - LOW) * (i / 14); line.push(new THREE.Vector2(pipe(y) * (i === 14 ? 0.9 : 0.99), y)); }
  line.push(new THREE.Vector2(0.0001, PIPE.top + 0.02));
  const lid = new THREE.Mesh(bend(new THREE.LatheGeometry(line, 72), (p) => { if (p.y > 0.42 || p.y < 0.33) p.y += 0.012 * noise(p.x * 45, 3, p.z * 45); }), rock(false));
  lid.name = 'korek';
  // Odłamki korka: kanciaste, lecą łukiem i spadają.
  const bits = Array.from({ length: 26 }, () => { const a = r() * Math.PI * 2, out = 0.03 + 0.17 * r(); return { v: V(Math.sin(a) * out, 0.3 + 0.24 * r(), Math.cos(a) * out), axis: V(r() - 0.5, r() - 0.5, r() - 0.5).normalize(), spin: 2 + 5 * r(), size: 0.006 + 0.013 * r() ** 2 }; });
  const shards = new THREE.InstancedMesh(bend(new THREE.IcosahedronGeometry(1, 1), (p) => p.multiplyScalar(0.8 + 0.35 * noise(p.x * 1.6 + 7, p.y * 1.6, p.z * 1.6))), rock(true), bits.length);
  shards.name = 'odłamki korka';
  shards.frustumCulled = false;
  let shut = 0, thrown = -1;
  group.add(fading(lid, () => shut), fading(shards, () => (thrown > 0 ? 1 : 0)));
  const at = V(0, 0, 0), turn = new THREE.Quaternion(), size = V(1, 1, 1), m = new THREE.Matrix4();
  return {
    group,
    /** `on`: czy komin jest zatkany; `push`: jak mocno bąble naciskają, 0–1; `since`: ile sekund temu korek wyleciał. */
    tick(t: number, on: number, push: number, since: number) {
      shut = on; thrown = since; uGlow.value = since > 0 ? Math.exp(-since * 0.7) : push;
      lid.position.y = 0.012 * push + 0.0012 * push * Math.sin(t * 46);
      if (since <= 0) return;
      bits.forEach((b, i) => {
        at.copy(b.v).multiplyScalar(since); at.y += PIPE.top - 0.5 * FALL * since * since;
        // Znika, gdy spadnie na zbocze.
        const fallen = at.y < profile(Math.hypot(at.x, at.z));
        shards.setMatrixAt(i, m.compose(at, turn.setFromAxisAngle(b.axis, b.spin * since), size.setScalar(fallen ? 1e-5 : b.size)));
      });
      shards.instanceMatrix.needsUpdate = true;
    },
  };
}
