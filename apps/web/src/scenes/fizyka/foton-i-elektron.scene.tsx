/**
 * Co potrafi jeden foton – światło wybija elektrony z metalu (zjawisko fotoelektryczne).
 * Elementy (id → YAML `parts`): lampa, foton, metal, elektrony, zbieracz, energia, prog.
 * Wartości z `controls`/`state`:
 *   barwa   – podczerwien | czerwone | zielone | niebieskie | nadfiolet
 *   jasnosc – 0–100: ile fotonów na sekundę (skala logarytmiczna: ok. 0,5 … 60 na sekundę)
 *   ksiegowosc – rozpisanie energii jednego fotonu: opłata za wyjście + energia ruchu (albo ciepło); domyślnie false
 *
 * Model: każdy foton trafia w JEDEN elektron i oddaje mu całą energię E = h·c/λ. Żeby elektron opuścił metal,
 * potrzebuje co najmniej W (praca wyjścia; tu W = 2,1 eV, jak dla cezu – próg wypada w świetle żółtym, ok. 590 nm).
 *   E < W  → elektron tylko podskakuje i wraca (energia zamienia się w ciepło), niezależnie od jasności,
 *   E ≥ W  → elektron wylatuje, a nadwyżka E − W to jego energia ruchu: prędkość ∝ √(E − W).
 * Jasność zmienia liczbę fotonów, więc i liczbę wybitych elektronów – nie ich prędkość.
 * Energie na wskaźniku podane względem fotonu czerwonego (650 nm = 1).
 */
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { Matrix4, type Group, type InstancedMesh } from "three";
import { Part, PartMaterial, SceneCanvas, damp, seeded, useSceneClock, useSceneValue, type Vec3 } from "../kit";
import { EM, E_RED_EV, LIGHTS, packetLambda, photonEnergyEV, useFatSegments, writeWavePacket } from "./em";
import { GlowFloor, LiveReadout, Readout, Settled, bool, fmt, num } from "./lab";

const W_EV = 2.1; // praca wyjścia [eV]
const W_REL = W_EV / E_RED_EV;

const LAMP: Vec3 = [-3.3, 2.05, 0];
const TOP = -0.95; // górna powierzchnia metalu
const COLLECT = 2.0; // wysokość zbieracza
const COLS = 9;
const ROWS = 3;
const N = COLS * ROWS;
const SPEED = 3.3;
const POOL = 256;
const DRAWN = 40;
const SEG = 30;
const GAUGE_H = 2.0; // wysokość rurki wskaźnika
const GAUGE_MAX = 2.4; // energia (wzgl. czerwonego) odpowiadająca pełnej rurce

const homeX = (i: number) => ((i % COLS) - (COLS - 1) / 2) * 0.52;
const homeZ = (i: number) => (Math.floor(i / COLS) - (ROWS - 1) / 2) * 0.62;

/** tryb elektronu: 0 siedzi, 1 podskakuje, 2 leci, 3 nie ma go (czeka na następny) */
function makeElectrons() {
  return {
    mode: new Uint8Array(N),
    t: new Float32Array(N),
    amp: new Float32Array(N),
    x: new Float32Array(N),
    y: new Float32Array(N),
    z: new Float32Array(N),
    vx: new Float32Array(N),
    vy: new Float32Array(N),
    vz: new Float32Array(N),
  };
}

function Model() {
  const clock = useSceneClock();
  const barwa = String(useSceneValue<unknown>("barwa", "czerwone"));
  const jasnosc = num(useSceneValue<unknown>("jasnosc", 40), 40);
  const light = LIGHTS[barwa] ?? LIGHTS.czerwone!;
  const energy = photonEnergyEV(light.nm) / E_RED_EV;
  const lambda = packetLambda(light.nm);
  const rate = 0.5 * Math.pow(120, Math.max(0, Math.min(100, jasnosc)) / 100);
  const escapes = energy >= W_REL;
  const books = bool(useSceneValue<unknown>("ksiegowosc", false));

  const rnd = useMemo(() => seeded(1905), []);
  const el = useMemo(makeElectrons, []);
  const pool = useMemo(() => ({ t0: new Float64Array(POOL), who: new Uint8Array(POOL), st: new Uint8Array(POOL), head: 0, tail: 0 }), []);
  const count = useRef(0);
  const nextIn = useRef(0.3);
  const last = useRef(0);
  const packets = useFatSegments(DRAWN * SEG, { color: light.css, width: 2 });
  const balls = useRef<InstancedMesh>(null);
  const fill = useRef<Group>(null);
  const m = useMemo(() => new Matrix4(), []);
  const dir = useMemo<Vec3>(() => [0, -1, 0], []);

  // inne światło → licznik od zera
  useEffect(() => {
    count.current = 0;
  }, [barwa]);

  useFrame(() => {
    const now = clock.current;
    const dt = Math.max(0, Math.min(now - last.current, 0.05));
    last.current = now;

    // ── lampa: fotony wylatują losowo, średnio `rate` na sekundę; każdy celuje w jeden elektron ──
    nextIn.current -= rate * dt;
    while (nextIn.current <= 0) {
      nextIn.current += -Math.log(1 - rnd() * 0.999999);
      const i = pool.head;
      pool.t0[i] = now;
      pool.who[i] = Math.floor(rnd() * N) % N;
      pool.st[i] = 1;
      pool.head = (i + 1) % POOL;
      if (pool.head === pool.tail) pool.tail = (pool.tail + 1) % POOL;
    }

    // ── lot fotonów i trafienia ──
    const arr = packets.array;
    let slot = 0;
    for (let i = pool.tail; i !== pool.head; i = (i + 1) % POOL) {
      if (pool.st[i] === 2) continue;
      const k = pool.who[i]!;
      const tx = homeX(k) - LAMP[0];
      const ty = TOP + 0.08 - LAMP[1];
      const tz = homeZ(k) - LAMP[2];
      const dist = Math.hypot(tx, ty, tz);
      const u = ((now - pool.t0[i]!) * SPEED) / dist;
      if (u >= 1) {
        pool.st[i] = 2;
        if (el.mode[k] === 0) {
          if (escapes) {
            // cała energia fotonu → elektron; nadwyżka ponad próg to energia ruchu
            const v = 2.6 * Math.sqrt(energy - W_REL);
            el.mode[k] = 2;
            el.x[k] = homeX(k);
            el.y[k] = TOP + 0.08;
            el.z[k] = homeZ(k);
            el.vx[k] = (rnd() - 0.5) * 0.25 * v;
            el.vz[k] = (rnd() - 0.5) * 0.25 * v;
            el.vy[k] = v;
          } else {
            el.mode[k] = 1;
            el.t[k] = 0;
            el.amp[k] = 0.34 * (energy / W_REL);
          }
        }
        continue;
      }
      if (slot >= DRAWN) continue;
      dir[0] = tx / dist;
      dir[1] = ty / dist;
      dir[2] = tz / dist;
      writeWavePacket(arr, slot * SEG * 6, LAMP, dir, u * dist, 0.35, dist, lambda, { segments: SEG });
      slot++;
    }
    while (pool.tail !== pool.head && pool.st[pool.tail] === 2) pool.tail = (pool.tail + 1) % POOL;
    for (let o = slot * SEG * 6; o < arr.length; o++) arr[o] = -999;
    packets.commit();

    // ── elektrony ──
    const mesh = balls.current;
    if (mesh) {
      for (let k = 0; k < N; k++) {
        let x = homeX(k);
        let y = TOP + 0.08;
        let z = homeZ(k);
        let s = 1;
        const mode = el.mode[k]!;
        if (mode === 1) {
          // za mało energii: podskok i powrót
          el.t[k] = el.t[k]! + dt;
          const p = el.t[k]! / 0.55;
          if (p >= 1) el.mode[k] = 0;
          else y += el.amp[k]! * Math.sin(Math.PI * p);
        } else if (mode === 2) {
          el.x[k] = el.x[k]! + el.vx[k]! * dt;
          el.y[k] = el.y[k]! + el.vy[k]! * dt;
          el.z[k] = el.z[k]! + el.vz[k]! * dt;
          x = el.x[k]!;
          y = el.y[k]!;
          z = el.z[k]!;
          if (y >= COLLECT - 0.1) {
            count.current++;
            el.mode[k] = 3;
            el.t[k] = 0;
          }
        } else if (mode === 3) {
          // na miejsce wybitego elektronu po chwili dopływa następny (płytka jest połączona przewodem ze zbieraczem)
          el.t[k] = el.t[k]! + dt;
          s = Math.max(0, (el.t[k]! - 0.9) / 0.35);
          if (s >= 1) {
            s = 1;
            el.mode[k] = 0;
          }
        }
        m.makeScale(s, s, s);
        m.setPosition(x, y, z);
        mesh.setMatrixAt(k, m);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }

    if (fill.current) fill.current.scale.y = damp(fill.current.scale.y, Math.max(0.03, Math.min(1, energy / GAUGE_MAX)), Math.max(dt, 1e-4), 6);
  });

  const progY = (W_REL / GAUGE_MAX) * GAUGE_H;
  const fillTop = Math.min(1, energy / GAUGE_MAX) * GAUGE_H;

  return (
    <group position={[0.05, 0, 0]}>
      <Part id="lampa" position={LAMP} anchor={[0, 0.45, 0]}>
        <group rotation-z={-0.72}>
          <mesh rotation-z={Math.PI / 2} position={[-0.35, 0, 0]}>
            <cylinderGeometry args={[0.28, 0.34, 0.85, 40]} />
            <PartMaterial color="#3a3f6b" metalness={0.5} roughness={0.35} />
          </mesh>
          <mesh rotation-z={Math.PI / 2} position={[0.1, 0, 0]}>
            <cylinderGeometry args={[0.22, 0.28, 0.06, 40]} />
            <PartMaterial color={light.css} baseGlow={0.9} roughness={0.2} />
          </mesh>
        </group>
      </Part>

      <Part id="foton" anchor={[-1.9, 0.95, 0]} layer={1}>
        <primitive object={packets.object} />
        {/* niewidoczny walec wzdłuż wiązki – żeby dało się kliknąć „foton” */}
        <mesh position={[-1.65, 0.59, 0]} rotation-z={0.85}>
          <cylinderGeometry args={[0.6, 0.6, 2.4, 10]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </Part>

      <Part id="metal" shell anchor={[2.2, TOP - 0.2, 1.05]}>
        <RoundedBox args={[5.2, 0.5, 2.3]} radius={0.08} smoothness={3} position={[0, TOP - 0.25, 0]}>
          <PartMaterial color="#8d93b8" metalness={0.85} roughness={0.28} baseGlow={0.02} />
        </RoundedBox>
      </Part>

      <Part id="elektrony" anchor={[0, TOP + 0.3, 0.62]}>
        <instancedMesh ref={balls} args={[undefined, undefined, N]} frustumCulled={false}>
          <sphereGeometry args={[0.11, 20, 14]} />
          <meshStandardMaterial color={EM.minus} emissive={EM.minus} emissiveIntensity={0.35} roughness={0.35} />
        </instancedMesh>
      </Part>

      <Part id="zbieracz" anchor={[-2.1, COLLECT + 0.12, 1.0]}>
        <RoundedBox args={[5.2, 0.12, 2.3]} radius={0.05} smoothness={3} position={[0, COLLECT + 0.02, 0]}>
          <PartMaterial color="#cfd3ff" glass opacity={0.28} />
        </RoundedBox>
      </Part>

      {/* wskaźnik energii jednego fotonu z zaznaczonym progiem wyjścia */}
      <group position={[2.9, TOP - 0.5, 0.65]}>
        <Part id="energia" anchor={[0, GAUGE_H + 0.15, 0]}>
          <mesh position={[0, GAUGE_H / 2, 0]}>
            <cylinderGeometry args={[0.14, 0.14, GAUGE_H, 32, 1, true]} />
            <PartMaterial color="#cfd3ff" glass opacity={0.22} />
          </mesh>
          <group ref={fill} scale={[1, 0.4, 1]}>
            <mesh position={[0, GAUGE_H / 2, 0]}>
              <cylinderGeometry args={[0.105, 0.105, GAUGE_H, 24]} />
              <PartMaterial color={EM.energy} baseGlow={0.45} />
            </mesh>
          </group>
          <mesh position={[0, 0.02, 0]}>
            <cylinderGeometry args={[0.21, 0.23, 0.05, 32]} />
            <PartMaterial color="#3a3f6b" metalness={0.5} roughness={0.35} />
          </mesh>
        </Part>
        <Part id="prog" position={[0, progY, 0]} anchor={[0.24, 0, 0]}>
          <mesh rotation-x={Math.PI / 2}>
            <torusGeometry args={[0.175, 0.022, 10, 40]} />
            <PartMaterial color={EM.text} baseGlow={0.5} />
          </mesh>
        </Part>
        {/* księgowość energii jednego fotonu: nic nie ginie – opłata za wyjście + energia ruchu (albo ciepło) */}
        {!books && <Readout position={[-0.64, progY, 0]} label="próg" value={`${fmt(W_REL, 2)} ×`} color={EM.text} small />}
        {books && escapes && (
          <>
            <Readout position={[-0.74, progY * 0.5, 0]} label="na wyjście" value={`${fmt(W_REL, 2)} ×`} color={EM.text} small />
            <Readout position={[-0.74, Math.max(progY + 0.32, (progY + fillTop) / 2), 0]} label="na ruch" value={`${fmt(energy - W_REL, 2)} ×`} color={EM.energy} small />
          </>
        )}
        {books && !escapes && (
          <>
            <Readout position={[-0.64, progY + 0.2, 0]} label="próg" value={`${fmt(W_REL, 2)} ×`} color={EM.text} small />
            <Readout position={[-0.74, Math.max(0.25, fillTop * 0.5), 0]} label="za mało" value="→ ciepło" color={EM.energy} small />
          </>
        )}
        <LiveReadout position={[-0.25, GAUGE_H + 0.44, 0]} label="energia fotonu (czerw. = 1)" get={() => `${fmt(energy, 2)} ×`} color={EM.energy} small />
      </group>

      <LiveReadout position={[0.25, COLLECT + 0.55, 0]} label="wybite elektrony" get={() => String(count.current)} color={EM.minus} />
    </group>
  );
}

export default function FotonIElektronScene() {
  return (
    <SceneCanvas camera={[0.15, 1.9, 12.0]} target={[0.15, 0.45, 0]} fov={40} minDistance={3} maxDistance={20} autoRotate={0.12} swing={0.2} focusDistance={5} maxPolarAngle={Math.PI / 2 + 0.05}>
      <Settled>
        <Model />
      </Settled>
      <GlowFloor radius={6} y={TOP - 0.56} color={EM.dim} grid={false} />
    </SceneCanvas>
  );
}
