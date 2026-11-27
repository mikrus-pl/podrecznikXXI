/**
 * Stół z przyrządami pomiarowymi — scena do lekcji „Pomiar: liczba, jednostka i przyrząd”.
 * Elementy (id → YAML `parts`): linijka, stoper, termometr, waga, menzurka, silomierz, miernik.
 * Wartości z `controls`/`state`:
 *   etykiety — pokaż nad przyrządami mierzoną wielkość i jednostkę (domyślnie false)
 * Przyrządy żyją: wskazówka stopera biegnie, termometr powoli się nagrzewa w ciepłej wodzie,
 * ciężarek na siłomierzu lekko się kołysze. Rozmiary przyrządów są umowne (nie w jednej skali).
 */
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { CatmullRomCurve3, Vector3, type Group, type Mesh } from "three";
import { Part, PartMaterial, SceneCanvas, damp, useSceneClock, useSceneValue } from "../kit";
import { C, FONT, GlowFloor, LabBench, MONO, Readout, bool, drawScale, noRaycast, useCanvasTexture, Settled } from "./lab";

/** Ekran ciekłokrystaliczny z napisem (tekstura). */
function useLcd(text: string, w = 512, h = 192) {
  return useCanvasTexture(
    w,
    h,
    (ctx) => {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#bfe8c9");
      g.addColorStop(1, "#9fd2ad");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "#14261b";
      ctx.font = `600 ${Math.round(h * 0.62)}px ${MONO}`;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      ctx.fillText(text, w - h * 0.25, h * 0.54);
    },
    [text],
  );
}

/* ───────────────────────── linijka ───────────────────────── */

function Ruler() {
  const tex = useCanvasTexture(3072, 256, drawScale({ min: 0, max: 30, minor: 0.1, mid: 0.5, label: 1, unit: "cm", vertical: false, pad: 0.015, font: 58, color: "#1b1d3a" }), []);
  return (
    <group>
      <RoundedBox args={[1.6, 0.012, 0.19]} radius={0.005} smoothness={2}>
        <PartMaterial color="#ffe27a" roughness={0.5} baseGlow={0.06} />
      </RoundedBox>
      <mesh position={[0, 0.0065, -0.01]} rotation-x={-Math.PI / 2} raycast={noRaycast}>
        <planeGeometry args={[1.6, 0.16]} />
        <meshBasicMaterial map={tex} transparent depthWrite={false} />
      </mesh>
    </group>
  );
}

/* ───────────────────────── stoper ───────────────────────── */

function Stopwatch() {
  const hand = useRef<Group>(null);
  const clock = useSceneClock();
  const dial = useCanvasTexture(
    512,
    512,
    (ctx, w) => {
      const c = w / 2;
      ctx.fillStyle = "#f2f3ff";
      ctx.beginPath();
      ctx.arc(c, c, c, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#1b1d3a";
      ctx.fillStyle = "#1b1d3a";
      ctx.font = `700 46px ${FONT}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (let i = 0; i < 60; i++) {
        const a = (i / 60) * Math.PI * 2;
        const big = i % 5 === 0;
        ctx.lineWidth = big ? 6 : 3;
        const r0 = c * (big ? 0.8 : 0.87);
        ctx.beginPath();
        ctx.moveTo(c + Math.sin(a) * r0, c - Math.cos(a) * r0);
        ctx.lineTo(c + Math.sin(a) * c * 0.95, c - Math.cos(a) * c * 0.95);
        ctx.stroke();
        if (big) ctx.fillText(String(i === 0 ? 60 : i), c + Math.sin(a) * c * 0.64, c - Math.cos(a) * c * 0.64);
      }
    },
    [],
  );
  useFrame(() => {
    // wskazówka sekundnika: pełny obrót w 60 s
    if (hand.current) hand.current.rotation.z = -((clock.current % 60) / 60) * Math.PI * 2;
  });
  return (
    <group rotation={[-0.55, -0.35, 0]}>
      <mesh rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.2, 0.2, 0.06, 64]} />
        <PartMaterial color="#c9d2ff" metalness={0.85} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0, 0.031]}>
        <circleGeometry args={[0.175, 64]} />
        <PartMaterial color="#ffffff" map={dial} baseGlow={0.1} />
      </mesh>
      <group ref={hand} position={[0, 0, 0.036]}>
        <mesh position={[0, 0.06, 0]}>
          <boxGeometry args={[0.008, 0.16, 0.004]} />
          <meshStandardMaterial color={C.pink} emissive={C.pink} emissiveIntensity={0.5} />
        </mesh>
      </group>
      <mesh position={[0, 0.24, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.05, 20]} />
        <PartMaterial color={C.lime} baseGlow={0.3} />
      </mesh>
      <mesh position={[0, 0.215, 0]} rotation-x={Math.PI / 2}>
        <torusGeometry args={[0.035, 0.009, 10, 28]} />
        <PartMaterial color="#c9d2ff" metalness={0.8} roughness={0.25} />
      </mesh>
    </group>
  );
}

/* ───────────────────────── termometr w zlewce ───────────────────────── */

function Thermometer() {
  const column = useRef<Mesh>(null);
  const temp = useRef(20);
  const scale = useCanvasTexture(256, 2048, drawScale({ min: -10, max: 50, minor: 1, mid: 5, label: 10, unit: "°C", pad: 0, font: 64, color: "#1b1d3a" }), []);
  const BOTTOM = 0.12; // −10 °C
  const SPAN = 0.95; // od −10 do 50 °C
  useFrame((_, dt) => {
    // termometr dochodzi do temperatury wody (38 °C) — wolno, jak prawdziwy
    temp.current = damp(temp.current, 38, dt, 0.25);
    const h = ((temp.current + 10) / 60) * SPAN + BOTTOM - 0.02;
    if (column.current) {
      column.current.scale.y = h;
      column.current.position.y = 0.02 + h / 2;
    }
  });
  return (
    <group>
      {/* zlewka z ciepłą wodą */}
      <mesh position={[0, 0.24, 0]}>
        <cylinderGeometry args={[0.24, 0.22, 0.48, 48, 1, true]} />
        <PartMaterial color="#cfe9ff" glass opacity={0.2} />
      </mesh>
      <mesh position={[0, 0.17, 0]}>
        <cylinderGeometry args={[0.225, 0.215, 0.32, 48]} />
        <PartMaterial color="#ff9a5a" opacity={0.35} baseGlow={0.15} />
      </mesh>
      {/* termometr */}
      <group position={[0.04, 0.06, 0.02]} rotation-z={-0.12}>
        <mesh position={[0, 0.6, 0]}>
          <cylinderGeometry args={[0.032, 0.032, 1.15, 24]} />
          <PartMaterial color="#e6f4ff" glass opacity={0.3} />
        </mesh>
        <mesh position={[0, 0.03, 0]}>
          <sphereGeometry args={[0.04, 24, 16]} />
          <PartMaterial color="#ff3d5a" baseGlow={0.35} />
        </mesh>
        <mesh ref={column}>
          <cylinderGeometry args={[0.009, 0.009, 1, 10]} />
          <PartMaterial color="#ff3d5a" baseGlow={0.35} />
        </mesh>
        <mesh position={[0.02, BOTTOM + SPAN / 2, 0.031]} raycast={noRaycast}>
          <planeGeometry args={[0.06, SPAN * (2048 / 2048) * 1.0]} />
          <meshBasicMaterial map={scale} transparent depthWrite={false} />
        </mesh>
      </group>
    </group>
  );
}

/* ───────────────────────── waga ───────────────────────── */

function Scale() {
  const lcd = useLcd("152 g");
  return (
    <group>
      <RoundedBox args={[0.62, 0.09, 0.56]} radius={0.03} smoothness={4} position={[0, 0.045, 0]}>
        <PartMaterial color="#e9ecff" roughness={0.35} />
      </RoundedBox>
      <mesh position={[0, 0.1, -0.03]}>
        <cylinderGeometry args={[0.24, 0.24, 0.018, 64]} />
        <PartMaterial color="#c9d2ff" metalness={0.9} roughness={0.18} />
      </mesh>
      <mesh position={[0, 0.06, 0.281]}>
        <planeGeometry args={[0.3, 0.06]} />
        <meshBasicMaterial map={lcd} />
      </mesh>
      {/* jabłko na wadze */}
      <group position={[0, 0.19, -0.03]}>
        <mesh scale={[1, 0.9, 1]}>
          <sphereGeometry args={[0.09, 40, 28]} />
          <PartMaterial color="#ff3d5a" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.09, 0]} rotation-z={0.3}>
          <cylinderGeometry args={[0.005, 0.007, 0.04, 8]} />
          <PartMaterial color="#6b4a2b" />
        </mesh>
      </group>
    </group>
  );
}

/* ───────────────────────── menzurka ───────────────────────── */

function Cylinder() {
  const tex = useCanvasTexture(256, 2048, drawScale({ min: 0, max: 100, minor: 2, mid: 0, label: 10, unit: "ml", pad: 0, font: 60, labelSide: "end" }), []);
  return (
    <group>
      <mesh position={[0, 0.02, 0]}>
        <cylinderGeometry args={[0.2, 0.22, 0.04, 6]} />
        <PartMaterial color={C.blue} glass opacity={0.45} />
      </mesh>
      <mesh position={[0, 0.52, 0]}>
        <cylinderGeometry args={[0.11, 0.11, 0.96, 40, 1, true]} />
        <PartMaterial color="#cfe9ff" glass opacity={0.2} />
      </mesh>
      <mesh position={[0, 0.1 + 0.27, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.54, 40]} />
        <PartMaterial color="#38c8ff" opacity={0.45} baseGlow={0.15} />
      </mesh>
      <mesh position={[0.02, 0.1 + 0.45, 0.112]} raycast={noRaycast}>
        <planeGeometry args={[0.1, 0.9]} />
        <meshBasicMaterial map={tex} transparent depthWrite={false} />
      </mesh>
    </group>
  );
}

/* ───────────────────────── siłomierz ───────────────────────── */

function SpringScale() {
  const clock = useSceneClock();
  const spring = useRef<Group>(null);
  const weight = useRef<Group>(null);
  const tex = useCanvasTexture(256, 1536, drawScale({ min: 0, max: 5, minor: 0.1, mid: 0.5, label: 1, unit: "N", pad: 0, font: 64, color: "#1b1d3a" }), []);
  // sprężyna jako spirala (rurka wzdłuż krzywej)
  const helix = useMemo(() => {
    const pts: Vector3[] = [];
    const turns = 12;
    for (let i = 0; i <= turns * 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      pts.push(new Vector3(0.028 * Math.cos(a), -i / (turns * 16), 0.028 * Math.sin(a)));
    }
    return new CatmullRomCurve3(pts);
  }, []);
  const TOP = 1.25;
  const REST = 0.22; // długość sprężyny bez obciążenia
  const LOAD = 0.2; // wydłużenie od ciężarka 2 N (0,1 j. sceny na 1 N)
  useFrame(() => {
    // gasnące kołysanie wokół położenia równowagi (powtarzane co kilka sekund)
    const t = clock.current % 7;
    const len = REST + LOAD + 0.035 * Math.exp(-t * 0.8) * Math.cos(t * 7);
    if (spring.current) spring.current.scale.y = len;
    if (weight.current) weight.current.position.y = TOP - 0.06 - len;
  });
  return (
    <group>
      {/* statyw */}
      <mesh position={[-0.28, 0.02, 0]}>
        <boxGeometry args={[0.36, 0.04, 0.3]} />
        <PartMaterial color="#363c6e" metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[-0.38, 0.7, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 1.4, 16]} />
        <PartMaterial color="#c9d2ff" metalness={0.85} roughness={0.22} />
      </mesh>
      <mesh position={[-0.19, TOP + 0.08, 0]} rotation-z={Math.PI / 2}>
        <cylinderGeometry args={[0.01, 0.01, 0.4, 12]} />
        <PartMaterial color="#c9d2ff" metalness={0.85} roughness={0.22} />
      </mesh>
      {/* obudowa siłomierza z podziałką */}
      <mesh position={[0, TOP - 0.3, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.66, 32, 1, true]} />
        <PartMaterial color="#e6f4ff" glass opacity={0.25} />
      </mesh>
      <mesh position={[0.012, TOP - 0.06 - REST - 0.25, 0.051]} raycast={noRaycast}>
        <planeGeometry args={[0.05, 0.5]} />
        <meshBasicMaterial map={tex} transparent depthWrite={false} />
      </mesh>
      <mesh position={[0, TOP + 0.04, 0]}>
        <torusGeometry args={[0.03, 0.007, 8, 20]} />
        <PartMaterial color="#c9d2ff" metalness={0.8} roughness={0.25} />
      </mesh>
      <group ref={spring} position={[0, TOP - 0.06, 0]}>
        <mesh>
          <tubeGeometry args={[helix, 240, 0.004, 6, false]} />
          <PartMaterial color="#d8dcff" metalness={0.8} roughness={0.25} />
        </mesh>
      </group>
      <group ref={weight}>
        {/* wskaźnik na końcu sprężyny */}
        <mesh>
          <boxGeometry args={[0.09, 0.008, 0.02]} />
          <PartMaterial color={C.pink} baseGlow={0.6} />
        </mesh>
        <mesh position={[0, -0.25, 0]}>
          <cylinderGeometry args={[0.004, 0.004, 0.5, 6]} />
          <PartMaterial color="#c9d2ff" metalness={0.8} />
        </mesh>
        <mesh position={[0, -0.56, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.14, 32]} />
          <PartMaterial color="#9aa3d8" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>
    </group>
  );
}

/* ───────────────────────── miernik uniwersalny ───────────────────────── */

function Multimeter() {
  const lcd = useLcd("1.50 V");
  const lead = (from: Vector3, to: Vector3) => {
    const mid = from.clone().lerp(to, 0.5).add(new Vector3(0, -0.02, 0.18));
    return new CatmullRomCurve3([from, mid, to]);
  };
  const red = useMemo(() => lead(new Vector3(0.07, 0.06, 0.2), new Vector3(0.55, 0.12, 0.1)), []);
  const black = useMemo(() => lead(new Vector3(-0.07, 0.06, 0.2), new Vector3(0.55, 0.12, -0.13)), []);
  return (
    <group>
      <group rotation-x={-0.25}>
        <RoundedBox args={[0.46, 0.09, 0.66]} radius={0.04} smoothness={4} position={[0, 0.06, 0]}>
          <PartMaterial color="#ffcc33" roughness={0.45} />
        </RoundedBox>
        <RoundedBox args={[0.38, 0.03, 0.58]} radius={0.02} smoothness={3} position={[0, 0.1, 0]}>
          <PartMaterial color="#2a2f55" roughness={0.5} />
        </RoundedBox>
        <mesh position={[0, 0.117, -0.16]} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[0.3, 0.12]} />
          <meshBasicMaterial map={lcd} />
        </mesh>
        <mesh position={[0, 0.125, 0.06]}>
          <cylinderGeometry args={[0.08, 0.08, 0.03, 32]} />
          <PartMaterial color="#9aa3d8" metalness={0.5} roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.142, 0.02]}>
          <boxGeometry args={[0.02, 0.01, 0.07]} />
          <PartMaterial color={C.pink} baseGlow={0.4} />
        </mesh>
      </group>
      <mesh raycast={noRaycast}>
        <tubeGeometry args={[red, 32, 0.008, 8, false]} />
        <meshStandardMaterial color={C.pink} />
      </mesh>
      <mesh raycast={noRaycast}>
        <tubeGeometry args={[black, 32, 0.008, 8, false]} />
        <meshStandardMaterial color="#26263a" />
      </mesh>
      {/* bateria 1,5 V */}
      <group position={[0.55, 0.12, 0]} rotation-x={Math.PI / 2}>
        <mesh>
          <cylinderGeometry args={[0.07, 0.07, 0.25, 32]} />
          <PartMaterial color={C.mint} metalness={0.3} roughness={0.35} />
        </mesh>
        <mesh position={[0, -0.135, 0]}>
          <cylinderGeometry args={[0.025, 0.025, 0.02, 16]} />
          <PartMaterial color="#c9d2ff" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

const LABELS: Record<string, [string, string, [number, number, number]]> = {
  linijka: ["długość", "cm, mm, m", [-0.75, 0.35, 0.65]],
  stoper: ["czas", "s, min, h", [1.55, 0.85, 0.45]],
  termometr: ["temperatura", "°C", [-1.55, 1.45, -0.35]],
  waga: ["masa", "g, kg", [-0.45, 0.62, -0.35]],
  menzurka: ["objętość", "ml (cm³), l", [0.35, 1.3, -0.55]],
  silomierz: ["siła", "N (niuton)", [1.3, 1.62, -0.5]],
  miernik: ["napięcie", "V (wolt)", [0.55, 0.55, 0.45]],
};

function Instruments() {
  const labels = bool(useSceneValue<unknown>("etykiety", false));
  return (
    <>
      <LabBench size={[4.4, 0.12, 2.1]} position={[0, -0.06, 0]} />

      <Part id="linijka" position={[-0.75, 0.007, 0.62]} rotation-y={0.04} anchor={[-0.55, 0.06, 0]}>
        <Ruler />
      </Part>
      <Part id="stoper" position={[1.55, 0.28, 0.5]} anchor={[0.05, 0.15, 0.1]}>
        <Stopwatch />
      </Part>
      <Part id="termometr" position={[-1.55, 0, -0.35]} anchor={[0.05, 1.0, 0.05]}>
        <Thermometer />
      </Part>
      <Part id="waga" position={[-0.45, 0, -0.32]} anchor={[0.2, 0.35, 0.1]}>
        <Scale />
      </Part>
      <Part id="menzurka" position={[0.35, 0, -0.55]} anchor={[0, 0.9, 0.12]}>
        <Cylinder />
      </Part>
      <Part id="silomierz" position={[1.3, 0, -0.5]} anchor={[0.08, 0.95, 0.05]}>
        <SpringScale />
      </Part>
      <Part id="miernik" position={[0.45, 0, 0.42]} anchor={[0, 0.25, -0.1]}>
        <Multimeter />
      </Part>

      {labels &&
        Object.entries(LABELS).map(([id, [q, u, p]]) => <Readout key={id} position={p} label={q} value={u} color={C.lime} small />)}
    </>
  );
}

export default function PrzyrzadyScene() {
  return (
    <SceneCanvas camera={[0.1, 2.45, 4.5]} target={[0.05, 0.5, -0.05]} fov={42} minDistance={1.2} maxDistance={9} autoRotate={0.2} swing={0.35} focusDistance={1.9} maxPolarAngle={Math.PI / 2.05}>
      <Settled>
        <Instruments />
      </Settled>
      <GlowFloor radius={3.6} y={-0.13} grid={false} />
    </SceneCanvas>
  );
}
