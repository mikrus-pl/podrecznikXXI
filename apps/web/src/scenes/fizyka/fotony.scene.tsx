/**
 * Światło w porcjach – lampa, lecące fotony i ekran z czujnikami.
 * Elementy (id → YAML `parts`): lampa, foton, ekran, energia.
 * Wartości z `controls`/`state`:
 *   jasnosc – 0–100: ile fotonów na sekundę wysyła lampa (skala logarytmiczna: ok. 0,6 … 420 na sekundę)
 *   barwa   – podczerwien | czerwone | zielone | niebieskie | nadfiolet
 *   sumuj   – ekran sumuje trafienia (jak długie naświetlanie zdjęcia) zamiast gasnąć po rozbłysku
 *
 * Model: lampa wysyła fotony losowo w czasie (proces Poissona) – jasność zmienia TYLKO ich liczbę na sekundę.
 * Każdy foton leci z tą samą prędkością do wylosowanego czujnika ekranu i oddaje mu całą swoją energię naraz.
 * Prawdopodobieństwo trafienia w dany czujnik wyznacza obrazek (uśmiechnięta buźka): przy dużej liczbie fotonów
 * widać gładki obraz, przy małej – pojedyncze rozbłyski, z których obraz dopiero się składa.
 * Energia jednego fotonu zależy tylko od barwy: E = h·c/λ (wskaźnik pokazuje ją względem fotonu czerwonego).
 * Długości fali „pakiecików” w scenie są proporcjonalne do prawdziwych.
 */
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { AdditiveBlending, Color, Matrix4, type Group, type InstancedMesh, type MeshBasicMaterial } from "three";
import { Part, PartMaterial, SceneCanvas, damp, seeded, useSceneClock, useSceneValue, type Vec3 } from "../kit";
import { EM, E_RED_EV, LIGHTS, packetLambda, photonEnergyEV, useFatSegments, wavelengthToRgb, writeWavePacket } from "./em";
import { GlowFloor, LiveReadout, Settled, bool, fmt, noRaycast, num } from "./lab";

const LAMP: Vec3 = [-3.5, 0.25, 0];
const SCREEN_X = 3.0;
const NX = 20;
const NY = 14;
const PIX = 0.185;
const SCREEN_Y = 0.25;
const SPEED = 3.3; // prędkość fotonów w scenie [jedn./s] – taka sama dla każdej barwy
const POOL = 1024; // fotony w locie (bufor kołowy)
const DRAWN = 64; // tyle pakiecików rysujemy naraz
const SEG = 30; // odcinków na pakiecik

/** Obrazek, który „wyświetla” lampa: prawdopodobieństwo trafienia w każdy czujnik. */
function buildImage() {
  const p = new Float32Array(NX * NY);
  const cx = (NX - 1) / 2;
  const cy = (NY - 1) / 2;
  for (let j = 0; j < NY; j++) {
    for (let i = 0; i < NX; i++) {
      const x = i - cx;
      const y = j - cy;
      const d = Math.hypot(x, y);
      let v = 0.03;
      if (d < 6.2) {
        v = 1;
        // oczy
        if (Math.hypot(x + 2.3, y - 1.8) < 1.05 || Math.hypot(x - 2.3, y - 1.8) < 1.05) v = 0.05;
        // uśmiech: łuk w dolnej połowie
        const m = Math.hypot(x, y + 0.2);
        if (y < -1.1 && m > 3.3 && m < 4.5) v = 0.05;
      }
      p[j * NX + i] = v;
    }
  }
  const cum = new Float32Array(NX * NY);
  let sum = 0;
  for (let k = 0; k < p.length; k++) {
    sum += p[k]!;
    cum[k] = sum;
  }
  return { cum, sum };
}

function pick(cum: Float32Array, sum: number, r: number): number {
  const x = r * sum;
  let lo = 0;
  let hi = cum.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (cum[mid]! < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

const pixY = (k: number) => SCREEN_Y + (Math.floor(k / NX) - (NY - 1) / 2) * PIX;
const pixZ = (k: number) => ((k % NX) - (NX - 1) / 2) * PIX;

function Model() {
  const clock = useSceneClock();
  const jasnosc = num(useSceneValue<unknown>("jasnosc", 100), 100);
  const barwa = String(useSceneValue<unknown>("barwa", "zielone"));
  const sumuj = bool(useSceneValue<unknown>("sumuj", false));
  const light = LIGHTS[barwa] ?? LIGHTS.zielone!;
  const rate = 0.6 * Math.pow(700, Math.max(0, Math.min(100, jasnosc)) / 100);
  const energy = photonEnergyEV(light.nm) / E_RED_EV;
  const lambda = packetLambda(light.nm);

  const image = useMemo(buildImage, []);
  const rnd = useMemo(() => seeded(20261127), []);
  // st: 0 = leci (nierysowany), 1 = leci (rysowany), 2 = dotarł
  const pool = useMemo(() => ({ t0: new Float64Array(POOL), pix: new Uint16Array(POOL), st: new Uint8Array(POOL), head: 0, tail: 0 }), []);
  const bright = useMemo(() => new Float32Array(NX * NY), []);
  const hits = useRef(0);
  const nextIn = useRef(0.2);
  const last = useRef(0);

  const packets = useFatSegments(DRAWN * SEG, { color: light.css, width: 2 });
  const pixels = useRef<InstancedMesh>(null);
  const beam = useRef<MeshBasicMaterial>(null);
  const fill = useRef<Group>(null);
  const beamOpacity = useRef(0);
  const tools = useMemo(() => ({ m: new Matrix4(), c: new Color(), base: new Color() }), []);
  const dir = useMemo<Vec3>(() => [1, 0, 0], []);

  // nowa barwa albo tryb ekranu → czysty ekran i licznik od zera
  useEffect(() => {
    bright.fill(0);
    hits.current = 0;
  }, [barwa, sumuj, bright]);

  useEffect(() => {
    const mesh = pixels.current;
    if (!mesh) return;
    for (let k = 0; k < NX * NY; k++) {
      tools.m.makeTranslation(pixZ(k), pixY(k), 0); // siatka jest obrócona: lokalne x = „z” ekranu
      mesh.setMatrixAt(k, tools.m);
      mesh.setColorAt(k, tools.c.set("#15142a"));
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [tools]);

  useFrame(() => {
    const now = clock.current;
    const dt = Math.max(0, Math.min(now - last.current, 0.05));
    last.current = now;

    // ── lampa: fotony wylatują losowo, średnio `rate` na sekundę ──
    const inFlight = rate * ((SCREEN_X - LAMP[0]) / SPEED);
    const drawChance = Math.min(1, (DRAWN * 0.8) / Math.max(1, inFlight));
    nextIn.current -= rate * dt;
    while (nextIn.current <= 0) {
      nextIn.current += -Math.log(1 - rnd() * 0.999999);
      const i = pool.head;
      pool.t0[i] = now + nextIn.current / Math.max(rate, 1e-6); // drobne przesunięcie w obrębie klatki
      pool.pix[i] = pick(image.cum, image.sum, rnd());
      pool.st[i] = rnd() < drawChance ? 1 : 0;
      pool.head = (i + 1) % POOL;
      if (pool.head === pool.tail) pool.tail = (pool.tail + 1) % POOL;
    }

    // ── lot i trafienia ──
    const arr = packets.array;
    let slot = 0;
    for (let i = pool.tail; i !== pool.head; i = (i + 1) % POOL) {
      const k = pool.pix[i]!;
      const tx = SCREEN_X - LAMP[0];
      const ty = pixY(k) - LAMP[1];
      const tz = pixZ(k) - LAMP[2];
      const dist = Math.hypot(tx, ty, tz);
      const u = ((now - pool.t0[i]!) * SPEED) / dist;
      if (pool.st[i] === 2) continue;
      if (u >= 1) {
        // foton dotarł: cała jego energia trafia do JEDNEGO czujnika
        bright[k] = bright[k]! + 1;
        hits.current++;
        pool.st[i] = 2;
        continue;
      }
      if (pool.st[i] !== 1 || slot >= DRAWN || u < 0) continue;
      dir[0] = tx / dist;
      dir[1] = ty / dist;
      dir[2] = tz / dist;
      // nie rysuj przed lampą ani za ekranem
      writeWavePacket(arr, slot * SEG * 6, LAMP, dir, u * dist, 0.25, dist, lambda, { segments: SEG });
      slot++;
    }
    while (pool.tail !== pool.head && pool.st[pool.tail] === 2) pool.tail = (pool.tail + 1) % POOL;
    // niewykorzystane miejsca chowamy daleko poza kadrem
    for (let o = slot * SEG * 6; o < arr.length; o++) arr[o] = -999;
    packets.commit();

    // ── ekran: rozbłysk gaśnie (albo trafienia się sumują) ──
    const mesh = pixels.current;
    if (mesh) {
      const keep = sumuj ? 1 : Math.exp(-dt / 1.1);
      const gain = sumuj ? 0.2 : 0.55;
      const [r, g, b] = light.visible ? wavelengthToRgb(light.nm) : [0.85, 0.83, 0.95];
      for (let k = 0; k < NX * NY; k++) {
        const v0 = bright[k]! * keep;
        bright[k] = v0;
        const v = 1 - Math.exp(-v0 * gain);
        tools.c.setRGB(0.07 + 0.93 * r * v, 0.07 + 0.93 * g * v, 0.13 + 0.87 * b * v);
        mesh.setColorAt(k, tools.c);
      }
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }

    // przy dużej jasności widać też „ciągły” snop światła
    beamOpacity.current = damp(beamOpacity.current, Math.min(0.2, rate / 1400), Math.max(dt, 1e-4), 5);
    if (beam.current) beam.current.opacity = beamOpacity.current;
    if (fill.current) fill.current.scale.y = damp(fill.current.scale.y, Math.max(0.05, energy / 2.4), Math.max(dt, 1e-4), 6);
  });

  const W = NX * PIX;
  const H = NY * PIX;
  const beamLen = SCREEN_X - LAMP[0] - 0.3;

  return (
    <group rotation-y={0.42} position={[0.75, 0, 0]}>
      <Part id="lampa" position={LAMP} anchor={[-0.1, 0.5, 0]}>
        <mesh rotation-z={Math.PI / 2} position={[-0.35, 0, 0]}>
          <cylinderGeometry args={[0.3, 0.36, 0.9, 40]} />
          <PartMaterial color="#3a3f6b" metalness={0.5} roughness={0.35} />
        </mesh>
        <mesh rotation-z={Math.PI / 2} position={[0.12, 0, 0]}>
          <cylinderGeometry args={[0.24, 0.3, 0.06, 40]} />
          <PartMaterial color={light.css} baseGlow={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[-0.35, -0.9, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 1.16, 16]} />
          <PartMaterial color={EM.metal} metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[-0.35, -1.49, 0]}>
          <cylinderGeometry args={[0.36, 0.4, 0.06, 32]} />
          <PartMaterial color="#3a3f6b" metalness={0.5} roughness={0.35} />
        </mesh>
      </Part>

      {/* snop światła – widoczny dopiero przy wielu fotonach na sekundę */}
      <group position={[LAMP[0] + 0.3 + beamLen / 2, LAMP[1], 0]} scale={[1, H / W, 1]}>
        <mesh rotation={[Math.PI / 4, 0, Math.PI / 2]} raycast={noRaycast}>
          <coneGeometry args={[(W / 2) * Math.SQRT2, beamLen, 4, 1, true]} />
          <meshBasicMaterial ref={beam} color={light.css} transparent opacity={0} depthWrite={false} blending={AdditiveBlending} toneMapped={false} side={2} />
        </mesh>
      </group>

      <Part id="foton" anchor={[-0.4, 0.75, 0]} layer={1}>
        <primitive object={packets.object} />
        {/* niewidoczny walec wzdłuż wiązki – żeby dało się kliknąć „foton” */}
        <mesh position={[(LAMP[0] + SCREEN_X) / 2, LAMP[1], 0]} rotation-z={Math.PI / 2}>
          <cylinderGeometry args={[0.7, 0.7, SCREEN_X - LAMP[0] - 1.4, 12]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </Part>

      <Part id="ekran" position={[SCREEN_X, 0, 0]} anchor={[-0.05, SCREEN_Y + H / 2 + 0.2, 0]}>
        <RoundedBox args={[0.14, H + 0.3, W + 0.3]} radius={0.05} smoothness={3} position={[0.09, SCREEN_Y, 0]}>
          <PartMaterial color="#23223f" roughness={0.6} />
        </RoundedBox>
        <instancedMesh ref={pixels} args={[undefined, undefined, NX * NY]} rotation-y={-Math.PI / 2} frustumCulled={false} raycast={noRaycast}>
          <planeGeometry args={[PIX * 0.86, PIX * 0.86]} />
          <meshBasicMaterial color="#ffffff" toneMapped={false} />
        </instancedMesh>
        <mesh position={[0.09, -0.75, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 1.0, 16]} />
          <PartMaterial color={EM.metal} metalness={0.7} roughness={0.3} />
        </mesh>
      </Part>

      {/* wskaźnik energii jednego fotonu – rurka wypełniona tym wyżej, im większa porcja */}
      <Part id="energia" position={[LAMP[0] + 0.1, -1.26, 1.25]} anchor={[0, 1.75, 0]}>
        <mesh position={[0, 0.8, 0]}>
          <cylinderGeometry args={[0.13, 0.13, 1.6, 32, 1, true]} />
          <PartMaterial color="#cfd3ff" glass opacity={0.22} />
        </mesh>
        <group ref={fill} scale={[1, 0.4, 1]}>
          <mesh position={[0, 0.8, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 1.6, 24]} />
            <PartMaterial color={EM.energy} baseGlow={0.45} />
          </mesh>
        </group>
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.2, 0.22, 0.05, 32]} />
          <PartMaterial color="#3a3f6b" metalness={0.5} roughness={0.35} />
        </mesh>
      </Part>

      <LiveReadout position={[LAMP[0] + 0.55, LAMP[1] + 1.0, 0]} label="fotonów na sekundę" get={() => `ok. ${rate < 10 ? fmt(rate, 1) : fmt(rate < 100 ? Math.round(rate) : Math.round(rate / 10) * 10, 0)}`} color={EM.metal} small />
      <LiveReadout position={[LAMP[0] + 0.1, 0.72, 1.25]} label="energia fotonu (czerw. = 1)" get={() => `${fmt(energy, 2)} ×`} color={EM.energy} small />
      <LiveReadout position={[SCREEN_X, SCREEN_Y - H / 2 - 0.45, 0]} label="trafienia" get={() => String(hits.current)} color={EM.metal} small />
    </group>
  );
}

export default function FotonyScene() {
  return (
    <SceneCanvas camera={[0.5, 2.5, 11.6]} target={[0.3, 0, 0]} fov={40} minDistance={3} maxDistance={20} autoRotate={0.12} swing={0.22} focusDistance={5} maxPolarAngle={Math.PI / 2 - 0.02}>
      <Settled>
        <Model />
      </Settled>
      <GlowFloor radius={6} y={-1.28} color={EM.dim} grid={false} />
    </SceneCanvas>
  );
}
