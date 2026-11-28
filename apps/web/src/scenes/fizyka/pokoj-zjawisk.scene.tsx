/**
 * Pokój pełen zjawisk – scena otwierająca podręcznik („Fizyka wokół nas: patrzę i pytam”).
 * Zwykły pokój, w którym dzieje się mnóstwo fizyki: piłka odbija się coraz niżej, wahadło zegara kołysze się
 * w stałym rytmie, herbata paruje, struna gitary drga, lampa świeci i rzuca cień, lustro odbija światło,
 * magnes trzyma spinacze, prąd płynie z gniazdka, za oknem świeci Księżyc.
 * Elementy (id → YAML `parts`): pilka, zegar, kubek, gitara, lampa, lustro, magnes, gniazdko, okno.
 * Wartości z `controls`/`state`:
 *   swiatlo – lampa włączona (domyślnie true)
 *
 * Uproszczenia: drgania struny pokazujemy w zwolnionym tempie (prawdziwa struna drga setki razy na sekundę);
 * piłka traci przy każdym odbiciu tę samą część wysokości (współczynnik odbicia 0,75).
 */
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { AdditiveBlending, BufferAttribute, BufferGeometry, CatmullRomCurve3, DoubleSide, Line, LineBasicMaterial, LineSegments, Shape, Vector3, type Group, type Mesh, type PointLight } from "three";
import { Part, PartMaterial, SceneCanvas, damp, seeded, useSceneClock, useSceneValue } from "../kit";
import { C, G, Steam, bool, noRaycast, useCanvasTexture, Settled } from "./lab";

const W = 4.4; // szerokość pokoju (x)
const D = 3.6; // głębokość (z)
const H = 2.5; // wysokość ścian
const BACK = -D / 2;
const LEFT = -W / 2;

/* ───────────────────────── pokój ───────────────────────── */

function Room() {
  const floorTex = useCanvasTexture(
    1024,
    1024,
    (ctx, w, h) => {
      ctx.fillStyle = "#2a2147";
      ctx.fillRect(0, 0, w, h);
      // deski podłogi
      const rnd = seeded(4);
      for (let i = 0; i < 12; i++) {
        const y = (i / 12) * h;
        ctx.fillStyle = `rgba(${120 + rnd() * 40}, ${90 + rnd() * 30}, ${170 + rnd() * 40}, 0.12)`;
        ctx.fillRect(0, y + 2, w, h / 12 - 4);
        ctx.fillStyle = "rgba(0,0,0,0.35)";
        ctx.fillRect(0, y, w, 3);
        const off = rnd() * w;
        ctx.fillRect(off, y, 3, h / 12);
      }
    },
    [],
  );
  const wallTex = useCanvasTexture(
    512,
    512,
    (ctx, w, h) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#2b2a5c");
      g.addColorStop(1, "#1d1b3d");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(139, 108, 255, 0.07)";
      for (let x = 0; x < w; x += 32) ctx.fillRect(x, 0, 14, h);
    },
    [],
  );
  return (
    <group>
      <RoundedBox args={[W, 0.12, D]} radius={0.04} smoothness={3} position={[0, -0.06, 0]} raycast={noRaycast}>
        <meshStandardMaterial color="#ffffff" map={floorTex} roughness={0.7} />
      </RoundedBox>
      <RoundedBox args={[W, H, 0.1]} radius={0.03} smoothness={3} position={[0, H / 2, BACK - 0.05]} raycast={noRaycast}>
        <meshStandardMaterial color="#ffffff" map={wallTex} roughness={0.9} />
      </RoundedBox>
      <RoundedBox args={[0.1, H, D]} radius={0.03} smoothness={3} position={[LEFT - 0.05, H / 2, 0]} raycast={noRaycast}>
        <meshStandardMaterial color="#ffffff" map={wallTex} roughness={0.9} />
      </RoundedBox>
      {/* listwy przypodłogowe */}
      <mesh position={[0, 0.04, BACK + 0.01]} raycast={noRaycast}>
        <boxGeometry args={[W, 0.08, 0.02]} />
        <meshStandardMaterial color="#8b6cff" emissive="#8b6cff" emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[LEFT + 0.01, 0.04, 0]} raycast={noRaycast}>
        <boxGeometry args={[0.02, 0.08, D]} />
        <meshStandardMaterial color="#8b6cff" emissive="#8b6cff" emissiveIntensity={0.25} />
      </mesh>
      {/* biurko */}
      <group position={[0.8, 0, BACK + 0.45]}>
        <RoundedBox args={[1.7, 0.06, 0.8]} radius={0.02} position={[0, 0.78, 0]} raycast={noRaycast}>
          <meshStandardMaterial color="#5a4a8a" roughness={0.6} />
        </RoundedBox>
        {[
          [-0.78, -0.34],
          [0.78, -0.34],
          [-0.78, 0.34],
          [0.78, 0.34],
        ].map(([x, z]) => (
          <mesh key={`${x}${z}`} position={[x!, 0.38, z!]} raycast={noRaycast}>
            <boxGeometry args={[0.05, 0.76, 0.05]} />
            <meshStandardMaterial color="#3d3266" />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ───────────────────────── piłka ───────────────────────── */

const E = 0.75; // współczynnik odbicia (stosunek prędkości po i przed odbiciem)

function Ball() {
  const g = useRef<Group>(null);
  const squash = useRef<Mesh>(null);
  const clock = useSceneClock();
  const R = 0.14;
  const H0 = 1.3;
  // czasy kolejnych lotów: spadek z H0, potem odbicia o prędkościach v·E^n
  const plan = useMemo(() => {
    const v0 = Math.sqrt(2 * G * H0);
    const segs: { t0: number; v: number; first: boolean }[] = [{ t0: 0, v: v0, first: true }];
    let t = v0 / G;
    let v = v0 * E;
    while (v > 0.4) {
      segs.push({ t0: t, v, first: false });
      t += (2 * v) / G;
      v *= E;
    }
    return { segs, end: t + 0.8 };
  }, []);
  useFrame(() => {
    const t = clock.current % plan.end;
    let y = 0;
    let s: (typeof plan.segs)[number] | undefined;
    for (const seg of plan.segs) if (t >= seg.t0) s = seg;
    if (s) {
      const u = t - s.t0;
      if (s.first) y = Math.max(0, H0 - (G * u * u) / 2);
      else y = Math.max(0, s.v * u - (G * u * u) / 2);
    }
    if (g.current) g.current.position.y = R + y;
    // lekkie spłaszczenie przy uderzeniu o podłogę
    const k = y < 0.03 ? 1 - (0.03 - y) * 3 : 1;
    squash.current?.scale.set(2 - k, k, 2 - k);
  });
  return (
    <group ref={g}>
      <mesh ref={squash}>
        <sphereGeometry args={[R, 48, 32]} />
        <PartMaterial color={C.orange} roughness={0.45} baseGlow={0.1} />
      </mesh>
    </group>
  );
}

/* ───────────────────────── zegar z wahadłem ───────────────────────── */

function PendulumClock() {
  const pend = useRef<Group>(null);
  const second = useRef<Group>(null);
  const clock = useSceneClock();
  const L = 0.25; // długość wahadła [m] → okres ok. 1 s
  const T = 2 * Math.PI * Math.sqrt(L / G);
  const face = useCanvasTexture(
    256,
    256,
    (ctx, w) => {
      const c = w / 2;
      ctx.fillStyle = "#f4f2ff";
      ctx.beginPath();
      ctx.arc(c, c, c, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#1b1d3a";
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(c + Math.sin(a) * c * 0.8, c - Math.cos(a) * c * 0.8, i % 3 === 0 ? 10 : 5, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    [],
  );
  useFrame(() => {
    if (pend.current) pend.current.rotation.z = 0.16 * Math.cos((2 * Math.PI * clock.current) / T);
    if (second.current) second.current.rotation.z = -Math.floor(clock.current) * ((2 * Math.PI) / 60);
  });
  return (
    <group rotation-y={Math.PI / 2}>
      <RoundedBox args={[0.42, 1.05, 0.12]} radius={0.04} smoothness={3}>
        <PartMaterial color="#6b4ab0" roughness={0.5} />
      </RoundedBox>
      <mesh position={[0, 0.3, 0.062]}>
        <circleGeometry args={[0.17, 48]} />
        <PartMaterial color="#ffffff" map={face} baseGlow={0.1} />
      </mesh>
      <group ref={second} position={[0, 0.3, 0.068]}>
        <mesh position={[0, 0.06, 0]}>
          <boxGeometry args={[0.008, 0.13, 0.004]} />
          <meshStandardMaterial color={C.pink} emissive={C.pink} emissiveIntensity={0.4} />
        </mesh>
      </group>
      {/* okienko z wahadłem */}
      <mesh position={[0, -0.22, 0.062]}>
        <planeGeometry args={[0.3, 0.52]} />
        <PartMaterial color="#1a1638" />
      </mesh>
      <group ref={pend} position={[0, 0.06, 0.07]}>
        <mesh position={[0, -0.18, 0]}>
          <boxGeometry args={[0.012, 0.36, 0.006]} />
          <PartMaterial color={C.sun} metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.38, 0]} rotation-x={Math.PI / 2}>
          <cylinderGeometry args={[0.06, 0.06, 0.012, 32]} />
          <PartMaterial color={C.sun} metalness={0.8} roughness={0.25} baseGlow={0.2} />
        </mesh>
      </group>
    </group>
  );
}

/* ───────────────────────── gitara ───────────────────────── */

const SZ = 0.135; // struny tuż nad płytą gitary

function Guitar() {
  const clock = useSceneClock();
  const N = 60;
  const LEN = 1.45;
  const geo = useMemo(() => {
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(new Float32Array(N * 3), 3));
    return g;
  }, []);
  const string = useMemo(() => {
    const l = new Line(geo, new LineBasicMaterial({ color: "#fff6c8" }));
    l.raycast = () => {};
    l.frustumCulled = false;
    return l;
  }, [geo]);
  // pozostałe struny – nieruchome
  const others = useMemo(() => {
    const pts: number[] = [];
    for (const dx of [-0.025, -0.015, -0.005, 0.015, 0.025]) pts.push(dx, -0.36, SZ, dx * 0.75, -0.36 + LEN, SZ);
    const g = new BufferGeometry();
    g.setAttribute("position", new BufferAttribute(new Float32Array(pts), 3));
    const l = new LineSegments(g, new LineBasicMaterial({ color: "#c9b98a", transparent: true, opacity: 0.6 }));
    l.raycast = () => {};
    return l;
  }, []);
  const body = useMemo(() => {
    const s = new Shape();
    // zarys pudła: dwa „brzuszki” i talia
    s.moveTo(0, -0.42);
    s.bezierCurveTo(0.34, -0.42, 0.36, -0.12, 0.22, -0.02);
    s.bezierCurveTo(0.14, 0.04, 0.28, 0.2, 0.2, 0.32);
    s.bezierCurveTo(0.12, 0.42, -0.12, 0.42, -0.2, 0.32);
    s.bezierCurveTo(-0.28, 0.2, -0.14, 0.04, -0.22, -0.02);
    s.bezierCurveTo(-0.36, -0.12, -0.34, -0.42, 0, -0.42);
    return s;
  }, []);
  useFrame(() => {
    // szarpnięta struna: fala stojąca, drgania zanikają; co 4 s ktoś znów szarpie (zwolnione tempo)
    const t = clock.current % 4;
    const amp = 0.035 * Math.exp(-t * 0.9);
    const attr = geo.getAttribute("position") as BufferAttribute;
    for (let i = 0; i < N; i++) {
      const x = i / (N - 1);
      attr.setXYZ(i, 0.005 + amp * Math.sin(Math.PI * x) * Math.cos(2 * Math.PI * 3 * t), -0.36 + x * LEN, SZ);
    }
    attr.needsUpdate = true;
  });
  return (
    <group>
      <mesh>
        <extrudeGeometry args={[body, { depth: 0.1, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3, curveSegments: 32 }]} />
        <PartMaterial color="#e39b4a" roughness={0.35} baseGlow={0.06} />
      </mesh>
      <mesh position={[0, 0.02, 0.122]}>
        <circleGeometry args={[0.075, 32]} />
        <meshStandardMaterial color="#2a1a10" />
      </mesh>
      <mesh position={[0, 0.72, 0.06]}>
        <boxGeometry args={[0.07, 0.8, 0.04]} />
        <PartMaterial color="#6b4a2b" roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.16, 0.06]}>
        <boxGeometry args={[0.11, 0.16, 0.04]} />
        <PartMaterial color="#3d2a18" roughness={0.5} />
      </mesh>
      {/* mostek i siodełko – tu struna jest zamocowana i nie drga */}
      <mesh position={[0, -0.36, 0.125]}>
        <boxGeometry args={[0.1, 0.02, 0.012]} />
        <PartMaterial color="#2a1a10" />
      </mesh>
      <mesh position={[0, 1.09, 0.105]}>
        <boxGeometry args={[0.075, 0.014, 0.05]} />
        <PartMaterial color="#f4f2ff" />
      </mesh>
      <primitive object={string} />
      <primitive object={others} />
    </group>
  );
}

/* ───────────────────────── lampa, kubek, magnes, gniazdko, lustro, okno ───────────────────────── */

function DeskLamp({ on }: { on: boolean }) {
  const light = useRef<PointLight>(null);
  const bulb = useRef<Mesh>(null);
  const cone = useRef<Mesh>(null);
  const level = useRef(on ? 1 : 0);
  useFrame((_, dt) => {
    level.current = damp(level.current, on ? 1 : 0, dt, 8);
    if (light.current) light.current.intensity = 6 * level.current;
    if (bulb.current) (bulb.current.material as unknown as { emissiveIntensity: number }).emissiveIntensity = 0.2 + 2.2 * level.current;
    if (cone.current) (cone.current.material as unknown as { opacity: number }).opacity = 0.16 * level.current;
  });
  return (
    <group>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.13, 0.15, 0.04, 32]} />
        <PartMaterial color="#3a3f78" metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[0.06, 0.26, 0]} rotation-z={-0.35}>
        <cylinderGeometry args={[0.015, 0.015, 0.5, 12]} />
        <PartMaterial color="#c9d2ff" metalness={0.8} roughness={0.25} />
      </mesh>
      <mesh position={[0.24, 0.5, 0]} rotation-z={1.05}>
        <cylinderGeometry args={[0.015, 0.015, 0.42, 12]} />
        <PartMaterial color="#c9d2ff" metalness={0.8} roughness={0.25} />
      </mesh>
      <group position={[0.42, 0.42, 0]} rotation-z={0.35}>
        <mesh>
          <coneGeometry args={[0.14, 0.18, 32, 1, true]} />
          <PartMaterial color={C.lime} side={DoubleSide} baseGlow={0.2} />
        </mesh>
        <mesh ref={bulb} position={[0, -0.06, 0]}>
          <sphereGeometry args={[0.045, 20, 14]} />
          <meshStandardMaterial color="#fff6d8" emissive="#ffd98a" emissiveIntensity={2} />
        </mesh>
        <pointLight ref={light} position={[0, -0.1, 0]} color="#ffd98a" intensity={6} distance={3} decay={1.6} />
        {/* stożek światła (umowny, widać go jak w zakurzonym powietrzu) */}
        <mesh ref={cone} position={[0, -0.42, 0]} raycast={noRaycast}>
          <coneGeometry args={[0.42, 0.7, 40, 1, true]} />
          <meshBasicMaterial color="#ffe6a3" transparent opacity={0.16} blending={AdditiveBlending} depthWrite={false} side={DoubleSide} />
        </mesh>
      </group>
    </group>
  );
}

function Mug() {
  return (
    <group>
      <mesh position={[0, 0.11, 0]}>
        <cylinderGeometry args={[0.08, 0.075, 0.22, 32]} />
        <PartMaterial color={C.cyan} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.2, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.068, 24]} />
        <PartMaterial color="#9a4b1c" roughness={0.15} />
      </mesh>
      <mesh position={[0.09, 0.12, 0]}>
        <torusGeometry args={[0.045, 0.012, 10, 24, Math.PI * 1.3]} />
        <PartMaterial color={C.cyan} roughness={0.3} />
      </mesh>
      <group position={[0, 0, 0]}>
        <Steam rate={() => 0.9} level={0.2} radius={0.05} rise={0.6} count={24} size={0.8} />
      </group>
    </group>
  );
}

function Magnet() {
  const clock = useSceneClock();
  const clips = useRef<Group>(null);
  useFrame(() => {
    if (clips.current) clips.current.rotation.z = 0.08 * Math.sin(clock.current * 1.7);
  });
  return (
    <group>
      {/* podkowa */}
      <mesh rotation-z={Math.PI}>
        <torusGeometry args={[0.09, 0.03, 16, 40, Math.PI]} />
        <PartMaterial color="#ff3d5a" roughness={0.4} />
      </mesh>
      {[-0.09, 0.09].map((x) => (
        <mesh key={x} position={[x, -0.07, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.14, 20]} />
          <PartMaterial color="#ff3d5a" roughness={0.4} />
        </mesh>
      ))}
      {[-0.09, 0.09].map((x) => (
        <mesh key={`t${x}`} position={[x, -0.16, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.04, 20]} />
          <PartMaterial color="#d8dcff" metalness={0.9} roughness={0.2} />
        </mesh>
      ))}
      {/* spinacze przyciągnięte przez biegun */}
      <group ref={clips} position={[0.09, -0.18, 0]}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[0, -0.035 - i * 0.065, 0]} rotation-y={i % 2 ? Math.PI / 2 : 0} scale={[0.6, 1, 1]}>
            <torusGeometry args={[0.03, 0.005, 6, 20]} />
            <PartMaterial color="#d8dcff" metalness={0.9} roughness={0.2} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function Socket() {
  return (
    <group>
      <RoundedBox args={[0.2, 0.2, 0.04]} radius={0.02}>
        <PartMaterial color="#f4f2ff" roughness={0.4} />
      </RoundedBox>
      <mesh position={[0, 0, 0.03]}>
        <cylinderGeometry args={[0.065, 0.065, 0.04, 24]} />
        <PartMaterial color="#26263a" roughness={0.5} />
      </mesh>
    </group>
  );
}

function Mirror() {
  const shape = useMemo(() => {
    const s = new Shape();
    const w = 0.28;
    const h = 0.48;
    s.absellipse(0, 0, w, h, 0, Math.PI * 2, false, 0);
    return s;
  }, []);
  return (
    <group>
      <mesh position={[0, 0, -0.01]}>
        <extrudeGeometry args={[shape, { depth: 0.03, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.02, curveSegments: 48 }]} />
        <PartMaterial color={C.sun} metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.055]} scale={[0.27, 0.465, 1]}>
        <circleGeometry args={[1, 64]} />
        <PartMaterial color="#e8f0ff" metalness={1} roughness={0.04} baseGlow={0.02} />
      </mesh>
    </group>
  );
}

function Window() {
  const stars = useMemo(() => {
    const rnd = seeded(77);
    return Float32Array.from({ length: 80 * 3 }, (_, i) => (i % 3 === 0 ? (rnd() - 0.5) * 0.9 : i % 3 === 1 ? (rnd() - 0.5) * 0.7 : 0));
  }, []);
  return (
    <group>
      <mesh>
        <planeGeometry args={[1.0, 0.8]} />
        <PartMaterial color="#0b1240" baseGlow={0.3} glow="#1b2a80" />
      </mesh>
      <points position={[0, 0, 0.01]} raycast={noRaycast}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[stars, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.012} color="#ffffff" />
      </points>
      <mesh position={[0.28, 0.18, 0.02]}>
        <circleGeometry args={[0.08, 32]} />
        <meshBasicMaterial color="#fff3c4" />
      </mesh>
      <mesh position={[0.25, 0.2, 0.025]}>
        <circleGeometry args={[0.07, 32]} />
        <meshBasicMaterial color="#0b1240" />
      </mesh>
      {/* rama okna */}
      {[
        [0, 0.42, 1.08, 0.05],
        [0, -0.42, 1.08, 0.05],
        [-0.52, 0, 0.05, 0.88],
        [0.52, 0, 0.05, 0.88],
        [0, 0, 0.03, 0.8],
        [0, 0, 1.0, 0.03],
      ].map(([x, y, w, h], i) => (
        <mesh key={i} position={[x!, y!, 0.03]}>
          <boxGeometry args={[w!, h!, 0.05]} />
          <PartMaterial color="#e9ecff" roughness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

/** Kabel od gniazdka do lampy (dekoracja). */
function Cable({ from, to }: { from: Vector3; to: Vector3 }) {
  const pts = useMemo(() => {
    const mid = from.clone().lerp(to, 0.5);
    mid.y = Math.min(from.y, to.y) - 0.35;
    return [from, mid, to];
  }, [from, to]);
  return (
    <mesh raycast={noRaycast}>
      <tubeGeometry args={[new CatmullRomCurve3(pts), 32, 0.012, 8, false]} />
      <meshStandardMaterial color="#26263a" />
    </mesh>
  );
}

/* ───────────────────────── całość ───────────────────────── */

function Model() {
  const on = bool(useSceneValue<unknown>("swiatlo", true));
  const deskTop = 0.81;
  const lampPos = new Vector3(1.1, deskTop, BACK + 0.35);
  return (
    <>
      <Room />

      <Part id="pilka" position={[0.2, 0, 0.6]} anchor={[0, 0.55, 0]}>
        <Ball />
        {/* cień piłki na podłodze */}
        <mesh rotation-x={-Math.PI / 2} position={[0, 0.003, 0]} raycast={noRaycast}>
          <circleGeometry args={[0.13, 32]} />
          <meshBasicMaterial color="#000000" transparent opacity={0.35} depthWrite={false} />
        </mesh>
      </Part>

      <Part id="zegar" position={[LEFT + 0.07, 1.55, -0.45]} anchor={[0.12, 0.35, 0]}>
        <PendulumClock />
      </Part>

      <Part id="gitara" position={[LEFT + 0.32, 0.45, 0.75]} rotation={[0, Math.PI / 2 - 0.25, 0.16]} anchor={[0, 0.2, 0.18]}>
        <Guitar />
      </Part>

      <Part id="lampa" position={lampPos} anchor={[0.45, 0.6, 0]}>
        <DeskLamp on={on} />
      </Part>

      <Part id="kubek" position={[0.3, deskTop, BACK + 0.55]} anchor={[0, 0.3, 0.05]}>
        <Mug />
      </Part>

      <Part id="magnes" position={[0.7, deskTop + 0.24, BACK + 0.6]} anchor={[0, 0.12, 0.05]}>
        <Magnet />
        <mesh position={[0, 0.07, 0]}>
          <boxGeometry args={[0.03, 0.12, 0.03]} />
          <PartMaterial color="#9aa3d8" metalness={0.6} />
        </mesh>
      </Part>

      <Part id="gniazdko" position={[1.75, 0.35, BACK + 0.02]} anchor={[0, 0.15, 0.05]}>
        <Socket />
      </Part>
      <Cable from={new Vector3(1.75, 0.35, BACK + 0.06)} to={new Vector3(1.1, deskTop + 0.02, BACK + 0.3)} />

      <Part id="lustro" position={[-1.25, 1.35, BACK + 0.02]} anchor={[0.2, 0.35, 0.06]}>
        <Mirror />
      </Part>

      <Part id="okno" position={[0.2, 1.65, BACK + 0.01]} anchor={[-0.3, 0.3, 0.05]}>
        <Window />
      </Part>
    </>
  );
}

export default function PokojZjawiskScene() {
  return (
    <SceneCanvas camera={[2.7, 2.75, 5.3]} target={[-0.05, 0.9, -0.35]} fov={40} minDistance={1.2} maxDistance={10} autoRotate={0.2} swing={0.28} focusDistance={2.5} maxPolarAngle={Math.PI / 2.1}>
      <Settled>
        <Model />
      </Settled>
    </SceneCanvas>
  );
}
