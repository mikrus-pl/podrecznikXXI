/**
 * Spadanie ciał w powietrzu i w próżni — scena do lekcji o hipotezie („czy cięższe spada szybciej?”).
 * Dwie szklane rury, w każdej zaczep (elektromagnes) puszcza ciało w tej samej chwili. Pompa może wypompować powietrze.
 * Elementy (id → YAML `parts`): cialo-lewe, cialo-prawe, rury, powietrze, pompa, miarka, zaczep.
 * Wartości z `controls`/`state`:
 *   lewe, prawe — rodzaj ciała: stal | jablko | pingpong | papier | kartka | piorko
 *   powietrze   — true: rury pełne powietrza, false: próżnia (domyślnie true)
 *   wysokosc    — wysokość spadania w m (domyślnie 2)
 *   tempo       — 1 = czas rzeczywisty, 0.25 = zwolnione 4× (domyślnie 0.25)
 *   slady       — „zdjęcie stroboskopowe”: położenie ciała co 0,1 s (domyślnie false)
 *
 * Fizyka: m·a = m·g − k·v², gdzie k = ½·ρ·C·S (opór powietrza rośnie z kwadratem prędkości).
 * Masy i rozmiary są realistyczne (np. kartka A4 5 g, stalowa kulka Ø 2 cm 33 g). Ruch liczymy numerycznie,
 * więc czasy spadania na odczytach wynikają z modelu, a nie są wpisane na sztywno. W próżni k = 0.
 * Uproszczenia: kartka i piórko w powietrzu kołyszą się tylko dla ozdoby (ruch boczny nie wpływa na czas).
 */
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { DoubleSide, Object3D, Vector3, type BufferGeometry, type Group, type InstancedMesh, type Mesh } from "three";
import { Part, PartMaterial, SceneCanvas, alignY, blobGeometry, damp, seeded, useSceneClock, useSceneValue } from "../kit";
import { C, G, GlowFloor, LiveReadout, Readout, bool, drawScale, fmt, noRaycast, num, useCanvasTexture, Settled } from "./lab";

type Kind = "stal" | "jablko" | "pingpong" | "papier" | "kartka" | "piorko";

interface Body {
  name: string;
  /** masa [kg] */
  m: number;
  /** k = ½·ρ·C·S [kg/m] — współczynnik oporu powietrza */
  k: number;
  /** promień rysunku [m] (do ustawienia na dnie rury) */
  r: number;
}

const RHO = 1.2; // gęstość powietrza [kg/m³]
const drag = (c: number, area: number) => 0.5 * RHO * c * area;
const disc = (r: number) => Math.PI * r * r;

const BODIES: Record<Kind, Body> = {
  stal: { name: "stalowa kulka", m: 0.033, k: drag(0.47, disc(0.01)), r: 0.03 },
  jablko: { name: "jabłko", m: 0.15, k: drag(0.5, disc(0.04)), r: 0.05 },
  pingpong: { name: "piłeczka pingpongowa", m: 0.0027, k: drag(0.47, disc(0.02)), r: 0.04 },
  papier: { name: "zgnieciona kartka", m: 0.005, k: drag(0.6, disc(0.03)), r: 0.045 },
  kartka: { name: "płaska kartka", m: 0.005, k: drag(0.75, 0.21 * 0.297), r: 0.01 },
  piorko: { name: "piórko", m: 0.0002, k: (0.0002 * G) / (0.5 * 0.5), r: 0.02 },
};

const KINDS = Object.keys(BODIES) as Kind[];
const asKind = (v: unknown, d: Kind): Kind => (KINDS.includes(v as Kind) ? (v as Kind) : d);

const TUBE_R = 0.24;
const TUBE_X = 0.48;
const FLOOR = 0.12; // dno rury (wierzch podstawki)
const TOP = 2.4;
const DT = 1 / 1000;
const STROBE = 0.1; // [s]
const HOLD = 1.3; // ile sekund (rzeczywistych) ciała wiszą przed puszczeniem
const REST = 1.8; // ile sekund leżą na dnie po upadku

/** Ruch ciała: tablica wysokości co DT aż do upadku i czas spadania. */
function simulate(b: Body, h: number, air: boolean) {
  const k = air ? b.k : 0;
  const ys: number[] = [h];
  let y = h;
  let v = 0;
  let t = 0;
  while (y > 0 && t < 30) {
    // półjawna metoda Eulera z małym krokiem — wystarczająco dokładna (błąd < 1 ms)
    const a = G - (k / b.m) * v * v;
    v += a * DT;
    y -= v * DT;
    t += DT;
    ys.push(Math.max(0, y));
  }
  // dokładniejszy czas upadku: interpolacja w ostatnim kroku
  const prev = ys[ys.length - 2] ?? h;
  const last = y;
  const frac = prev - last > 0 ? prev / (prev - last) : 1;
  const time = t - DT + DT * Math.min(1, Math.max(0, frac));
  return { ys, time };
}

function heightAt(ys: number[], t: number) {
  const i = t / DT;
  const i0 = Math.floor(i);
  if (i0 >= ys.length - 1) return 0;
  const a = ys[i0]!;
  const b = ys[i0 + 1]!;
  return a + (b - a) * (i - i0);
}

/* ───────────────────────── wygląd ciał ───────────────────────── */

function useFeatherTexture() {
  return useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 512;
    const ctx = canvas.getContext("2d")!;
    ctx.translate(64, 0);
    for (let y = 40; y < 500; y += 5) {
      const t = (y - 40) / 460;
      const w = 52 * Math.sin(Math.PI * Math.min(1, t * 1.15)) * (1 - 0.25 * t);
      ctx.strokeStyle = `rgba(240, 236, 255, ${0.55 + 0.4 * Math.sin(t * 9) ** 2})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.quadraticCurveTo(-w * 0.5, y - 10, -w, y - 26);
      ctx.moveTo(0, y);
      ctx.quadraticCurveTo(w * 0.5, y - 10, w, y - 26);
      ctx.stroke();
    }
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, 20);
    ctx.lineTo(0, 510);
    ctx.stroke();
    return canvas;
  }, []);
}

function crumple(p: Vector3) {
  const n =
    0.16 * Math.sin(p.x * 7.1 + p.y * 3.3) * Math.sin(p.z * 6.3 + 1.2) +
    0.1 * Math.sin(p.y * 11.7 + p.z * 4.1) +
    0.07 * Math.sin(p.x * 17.3 - p.z * 13.1);
  p.multiplyScalar(1 + n);
}

function BodyMesh({ kind }: { kind: Kind }) {
  const feather = useFeatherTexture();
  const paper = useMemo<BufferGeometry | null>(() => (kind === "papier" ? blobGeometry(crumple, 48, 32) : null), [kind]);
  switch (kind) {
    case "stal":
      return (
        <mesh>
          <sphereGeometry args={[0.03, 48, 32]} />
          <PartMaterial color="#dfe6ff" metalness={0.95} roughness={0.12} baseGlow={0.05} />
        </mesh>
      );
    case "jablko":
      return (
        <group>
          <mesh scale={[1, 0.92, 1]}>
            <sphereGeometry args={[0.05, 48, 32]} />
            <PartMaterial color="#ff3d5a" roughness={0.35} baseGlow={0.08} />
          </mesh>
          <mesh position={[0, 0.055, 0]} rotation-z={0.25}>
            <cylinderGeometry args={[0.003, 0.004, 0.025, 8]} />
            <PartMaterial color="#6b4a2b" />
          </mesh>
          <mesh position={[0.014, 0.06, 0]} rotation={[0.3, 0, -0.9]} scale={[1, 0.45, 0.15]}>
            <sphereGeometry args={[0.016, 16, 12]} />
            <PartMaterial color={C.mint} />
          </mesh>
        </group>
      );
    case "pingpong":
      return (
        <mesh>
          <sphereGeometry args={[0.04, 40, 28]} />
          <PartMaterial color="#fff4e6" roughness={0.6} baseGlow={0.12} />
        </mesh>
      );
    case "papier":
      return paper ? (
        <mesh geometry={paper} scale={0.042}>
          <PartMaterial color="#eef0ff" roughness={0.9} flatShading baseGlow={0.1} />
        </mesh>
      ) : null;
    case "kartka":
      return (
        <mesh rotation-x={-Math.PI / 2}>
          <planeGeometry args={[0.21, 0.297, 4, 4]} />
          <PartMaterial color="#f4f2ff" roughness={0.85} side={DoubleSide} baseGlow={0.12} />
        </mesh>
      );
    case "piorko":
      return (
        <mesh rotation={[-Math.PI / 2 + 0.25, 0, 0.6]}>
          <planeGeometry args={[0.05, 0.2]} />
          <PartMaterial color="#ffffff" alphaTest={0.05} side={DoubleSide} baseGlow={0.25} transparent>
            <canvasTexture attach="map" args={[feather]} />
          </PartMaterial>
        </mesh>
      );
  }
}

/* ───────────────────────── rury, powietrze, pompa ───────────────────────── */

function Tube({ x }: { x: number }) {
  const h = TOP - FLOOR + 0.12;
  return (
    <group position={[x, FLOOR + h / 2 - 0.06, 0]}>
      <mesh>
        <cylinderGeometry args={[TUBE_R, TUBE_R, h, 64, 1, true]} />
        <PartMaterial color="#9fdcff" glass opacity={0.16} baseGlow={0.04} />
      </mesh>
      {[-h / 2, h / 2].map((y) => (
        <mesh key={y} position={[0, y, 0]} rotation-x={Math.PI / 2}>
          <torusGeometry args={[TUBE_R + 0.004, 0.022, 16, 64]} />
          <PartMaterial color="#aab4e8" metalness={0.8} roughness={0.25} />
        </mesh>
      ))}
    </group>
  );
}

const AIR = 220;

/** Drobiny powietrza w rurach (rysunek umowny). Znikają, gdy pompa wypompuje powietrze. */
function AirParticles({ air }: { air: boolean }) {
  const ref = useRef<InstancedMesh>(null);
  const clock = useSceneClock();
  const amount = useRef(air ? 1 : 0);
  const seeds = useMemo(() => {
    const rnd = seeded(13);
    return Array.from({ length: AIR }, (_, i) => ({
      x: (i % 2 ? TUBE_X : -TUBE_X) + (rnd() - 0.5) * TUBE_R * 1.5,
      y: FLOOR + 0.05 + rnd() * (TOP - FLOOR - 0.1),
      z: (rnd() - 0.5) * TUBE_R * 1.5,
      p: rnd() * 100,
      out: rnd(),
    }));
  }, []);
  const o = useMemo(() => new Object3D(), []);
  useFrame((_, dt) => {
    amount.current = damp(amount.current, air ? 1 : 0, dt, 1.6);
    const mesh = ref.current;
    if (!mesh) return;
    const t = clock.current;
    seeds.forEach((s, i) => {
      // drobina znika, gdy jej „numer” przekroczy ilość powietrza — powietrza ubywa stopniowo
      const on = s.out < amount.current ? 1 : 0;
      o.position.set(s.x + 0.04 * Math.sin(t * 1.3 + s.p), s.y + 0.05 * Math.sin(t * 0.9 + s.p * 2), s.z + 0.04 * Math.cos(t * 1.1 + s.p));
      o.scale.setScalar(on);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, AIR]} frustumCulled={false}>
      <sphereGeometry args={[0.009, 8, 6]} />
      <PartMaterial color={C.cyan} baseGlow={0.6} opacity={0.75} />
    </instancedMesh>
  );
}

function Pump({ air }: { air: boolean }) {
  const lamp = useRef<Mesh>(null);
  const fan = useRef<Group>(null);
  const clock = useSceneClock();
  const spin = useRef(0);
  const runFor = useRef(0);
  useEffect(() => {
    runFor.current = 2.2; // po przełączeniu pompa chwilę pracuje
  }, [air]);
  useFrame((_, dt) => {
    runFor.current = Math.max(0, runFor.current - dt);
    const running = !air && runFor.current > 0;
    spin.current = damp(spin.current, running ? 14 : 0, dt, 3);
    if (fan.current) fan.current.rotation.z += spin.current * dt;
    if (lamp.current) {
      const m = lamp.current.material as unknown as { emissiveIntensity: number };
      m.emissiveIntensity = air ? 0.15 : 0.6 + 0.4 * Math.sin(clock.current * 6);
    }
  });
  return (
    <group position={[1.25, 0.2, -0.15]}>
      <RoundedBox args={[0.42, 0.3, 0.32]} radius={0.04} smoothness={4}>
        <PartMaterial color="#3a3f78" metalness={0.35} roughness={0.4} />
      </RoundedBox>
      <group ref={fan} position={[0, 0.01, 0.162]}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} rotation-z={(i * Math.PI) / 2} position={[0, 0, 0]}>
            <boxGeometry args={[0.2, 0.035, 0.008]} />
            <PartMaterial color="#9aa3d8" metalness={0.6} roughness={0.3} />
          </mesh>
        ))}
      </group>
      <mesh position={[0, 0.01, 0.158]}>
        <ringGeometry args={[0.105, 0.12, 40]} />
        <PartMaterial color="#9aa3d8" metalness={0.6} roughness={0.3} side={DoubleSide} />
      </mesh>
      <mesh ref={lamp} position={[0.15, 0.11, 0.162]}>
        <sphereGeometry args={[0.018, 16, 12]} />
        <meshStandardMaterial color={C.pink} emissive={C.pink} emissiveIntensity={0.15} />
      </mesh>
    </group>
  );
}

/** Wąż od pompy do obu rur (dekoracja). */
function Hose() {
  const pts = useMemo(
    () => [new Vector3(1.04, 0.16, -0.15), new Vector3(0.85, 0.04, -0.2), new Vector3(TUBE_X, 0.05, -0.22), new Vector3(-TUBE_X, 0.05, -0.22)],
    [],
  );
  return (
    <group>
      {pts.slice(0, -1).map((a, i) => {
        const b = pts[i + 1]!;
        const mid = a.clone().add(b).multiplyScalar(0.5);
        const len = a.distanceTo(b);
        const dir = b.clone().sub(a).normalize();
        return (
          <mesh key={i} position={mid} quaternion={alignY(dir)}>
            <cylinderGeometry args={[0.022, 0.022, len, 12]} />
            <PartMaterial color="#5b6ad8" roughness={0.5} />
          </mesh>
        );
      })}
    </group>
  );
}

/* ───────────────────────── całość ───────────────────────── */

function Model() {
  const clock = useSceneClock();
  const left = asKind(useSceneValue<unknown>("lewe", "stal"), "stal");
  const right = asKind(useSceneValue<unknown>("prawe", "kartka"), "kartka");
  const air = bool(useSceneValue<unknown>("powietrze", true));
  const h = Math.min(2.2, Math.max(0.2, num(useSceneValue<unknown>("wysokosc", 2), 2)));
  const tempo = Math.max(0.05, num(useSceneValue<unknown>("tempo", 0.25), 0.25));
  const strobe = bool(useSceneValue<unknown>("slady", false));

  const simL = useMemo(() => simulate(BODIES[left], h, air), [left, h, air]);
  const simR = useMemo(() => simulate(BODIES[right], h, air), [right, h, air]);

  const groupL = useRef<Group>(null);
  const groupR = useRef<Group>(null);
  const ghostsL = useRef<InstancedMesh>(null);
  const ghostsR = useRef<InstancedMesh>(null);
  const cycle = useRef({ start: 0, simT: 0 });
  const o = useMemo(() => new Object3D(), []);

  // nowe warunki → zaczynamy od początku (ciała wracają na zaczepy)
  useEffect(() => {
    cycle.current = { start: clock.current, simT: 0 };
  }, [left, right, air, h, tempo, clock]);

  const yTop = FLOOR + h;
  const place = (g: Group | null, kind: Kind, sim: { ys: number[]; time: number }, t: number, side: number, now: number) => {
    if (!g) return;
    const b = BODIES[kind];
    const y = heightAt(sim.ys, Math.min(t, sim.time));
    g.position.y = FLOOR + y + b.r;
    const falling = t > 0 && t < sim.time;
    const flutter = air && (kind === "kartka" || kind === "piorko") && falling ? 1 : 0;
    g.position.x = side * TUBE_X + flutter * 0.06 * Math.sin(now * 2.2 + side);
    g.rotation.z = flutter * 0.35 * Math.sin(now * 2.2 + side + 0.6);
    g.rotation.x = flutter * 0.25 * Math.sin(now * 1.7 + side);
  };
  const ghosts = (mesh: InstancedMesh | null, sim: { ys: number[]; time: number }, t: number, side: number) => {
    if (!mesh) return;
    let n = 0;
    if (strobe) {
      for (let s = 0; s <= Math.min(t, sim.time) + 1e-6 && n < 80; s += STROBE) {
        o.position.set(side * TUBE_X, FLOOR + heightAt(sim.ys, s), TUBE_R * 0.98);
        o.scale.setScalar(1);
        o.updateMatrix();
        mesh.setMatrixAt(n++, o.matrix);
      }
    }
    mesh.count = n;
    mesh.instanceMatrix.needsUpdate = true;
  };

  useFrame(() => {
    const now = clock.current;
    const real = now - cycle.current.start;
    const fallReal = Math.max(simL.time, simR.time) / tempo;
    let t = 0;
    if (real > HOLD) t = (real - HOLD) * tempo;
    if (real > HOLD + fallReal + REST) {
      cycle.current = { start: now, simT: 0 };
      t = 0;
    }
    cycle.current.simT = t;
    place(groupL.current, left, simL, t, -1, now);
    place(groupR.current, right, simR, t, 1, now);
    ghosts(ghostsL.current, simL, t, -1);
    ghosts(ghostsR.current, simR, t, 1);
  });

  const scaleTex = useCanvasTexture(160, 1600, drawScale({ min: 0, max: 2.2, minor: 0.05, mid: 0.1, label: 0.5, unit: "m", pad: 0, font: 44 }), []);
  const timeOf = (sim: { time: number }) => () => {
    const t = cycle.current.simT;
    return t >= sim.time ? `${fmt(sim.time, 2)} s` : `${fmt(t, 2)} s`;
  };

  return (
    <>
      <Part id="rury" shell anchor={[-TUBE_X - TUBE_R, 1.55, 0]}>
        <Tube x={-TUBE_X} />
        <Tube x={TUBE_X} />
        {/* podstawka */}
        <RoundedBox args={[1.6, 0.12, 0.7]} radius={0.04} smoothness={4} position={[0, 0.06, 0]}>
          <PartMaterial color="#2c3163" metalness={0.4} roughness={0.4} />
        </RoundedBox>
      </Part>

      <Part id="miarka" position={[0, FLOOR, 0]} anchor={[0, 1.85, 0.05]}>
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[0.05, 2.2, 0.02]} />
          <PartMaterial color="#20244a" roughness={0.6} />
        </mesh>
        <mesh position={[0.07, 1.1, 0.012]} raycast={noRaycast}>
          <planeGeometry args={[0.22, 2.2]} />
          <meshBasicMaterial map={scaleTex} transparent depthWrite={false} />
        </mesh>
        {/* wysokość puszczenia */}
        <mesh position={[0, h, 0.015]}>
          <boxGeometry args={[0.9 + TUBE_R * 2, 0.006, 0.006]} />
          <PartMaterial color={C.sun} baseGlow={0.6} transparent opacity={0.7} />
        </mesh>
      </Part>

      <Part id="zaczep" anchor={[0, yTop + 0.12, 0.1]}>
        {[-1, 1].map((side) => (
          <group key={side} position={[side * TUBE_X, yTop + 0.1, 0]}>
            <mesh>
              <cylinderGeometry args={[0.045, 0.045, 0.07, 32]} />
              <PartMaterial color="#454b86" metalness={0.6} roughness={0.3} />
            </mesh>
            <mesh position={[0, -0.036, 0]} rotation-x={Math.PI / 2}>
              <torusGeometry args={[0.04, 0.008, 10, 32]} />
              <PartMaterial color={C.lime} baseGlow={0.7} />
            </mesh>
            {/* pręt zaczepu do górnej krawędzi rury */}
            <mesh position={[0, (TOP + 0.06 - (yTop + 0.1)) / 2 + 0.035, 0]}>
              <cylinderGeometry args={[0.007, 0.007, Math.max(0.01, TOP + 0.06 - (yTop + 0.1)), 8]} />
              <PartMaterial color="#aab4e8" metalness={0.8} roughness={0.3} />
            </mesh>
          </group>
        ))}
      </Part>

      <Part id="cialo-lewe" anchor={[-TUBE_X, 1.25, TUBE_R]}>
        <group ref={groupL}>
          <BodyMesh kind={left} />
        </group>
      </Part>
      <Part id="cialo-prawe" anchor={[TUBE_X, 1.25, TUBE_R]}>
        <group ref={groupR}>
          <BodyMesh kind={right} />
        </group>
      </Part>

      <Part id="powietrze" anchor={[-TUBE_X, 0.85, TUBE_R * 0.6]}>
        <AirParticles air={air} />
      </Part>

      <Part id="pompa" anchor={[1.25, 0.45, 0]}>
        <Pump air={air} />
        <Hose />
      </Part>

      {/* „zdjęcie stroboskopowe”: położenie co 0,1 s */}
      <instancedMesh ref={ghostsL} args={[undefined, undefined, 80]} frustumCulled={false} raycast={noRaycast}>
        <sphereGeometry args={[0.014, 12, 8]} />
        <meshBasicMaterial color={C.sun} transparent opacity={0.85} />
      </instancedMesh>
      <instancedMesh ref={ghostsR} args={[undefined, undefined, 80]} frustumCulled={false} raycast={noRaycast}>
        <sphereGeometry args={[0.014, 12, 8]} />
        <meshBasicMaterial color={C.sun} transparent opacity={0.85} />
      </instancedMesh>

      <Readout position={[-TUBE_X, TOP + 0.3, 0]} label={BODIES[left].name} value={massText(BODIES[left].m)} color={C.cyan} small />
      <Readout position={[TUBE_X, TOP + 0.3, 0]} label={BODIES[right].name} value={massText(BODIES[right].m)} color={C.pink} small />
      <LiveReadout position={[-TUBE_X - 0.5, 0.55, 0]} label="czas spadania" get={timeOf(simL)} color={C.cyan} />
      <LiveReadout position={[TUBE_X + 0.55, 0.75, 0]} label="czas spadania" get={timeOf(simR)} color={C.pink} />
      <Readout position={[0, -0.12, 0.4]} value={air ? "w rurach jest powietrze" : "próżnia — brak powietrza"} color={air ? C.cyan : C.sun} small />
    </>
  );
}

function massText(m: number) {
  const g = m * 1000;
  return `${fmt(g, g < 1 ? 1 : 0)} g`;
}

export default function SpadanieScene() {
  return (
    <SceneCanvas camera={[0.4, 1.5, 4.6]} target={[0.1, 1.15, 0]} fov={42} minDistance={1.2} maxDistance={9} autoRotate={0.2} swing={0.3} focusDistance={3.4}>
      <Settled>
        <Model />
      </Settled>
      <GlowFloor radius={2.6} />
    </SceneCanvas>
  );
}
