/**
 * Doświadczenie: czy drożdże potrzebują cukru? Dwie kolby w kąpieli wodnej z balonikami na szyjkach.
 * Kolba A (próba badawcza): drożdże + woda + cukier. Kolba B (próba kontrolna): drożdże + woda.
 * Drożdże rozkładają cukier (fermentacja) i wydzielają dwutlenek węgla – gaz nadmuchuje balonik.
 * Elementy (id → YAML `parts`): proba-badawcza, proba-kontrolna, balony, pecherzyki, termometr, kapiel-wodna.
 * Stan (`state` / `controls`):
 *   czas        (0)  – minuty od początku doświadczenia (0…30),
 *   temperatura (30) – °C wody w kąpieli; najszybciej ok. 30–40 °C, powyżej ok. 55 °C drożdże giną,
 *   cukierB  (false) – gdyby dosypać cukru także do kolby B (wtedy próba przestaje być kontrolna),
 *   etykiety  (true) – podpisy kolb.
 * Tempo jest umowne (kształt zależności – zgodny z biologią drożdży, liczby – przybliżone).
 */
import { useMemo, useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import { Group, InstancedMesh, LatheGeometry, Mesh, Object3D, Vector2 } from "three";
import { Part, PartMaterial, SceneCanvas, damp, seeded, smooth, useSceneClock, useSceneValue } from "../kit";
import { noRaycast } from "./cell-parts";

type V3 = [number, number, number];

const FLASK_A: V3 = [-1.05, -1.5, 0];
const FLASK_B: V3 = [1.05, -1.5, 0];
const NECK_Y = 1.58;
const LIQUID_Y = 0.55;

/** Względne tempo fermentacji w zależności od temperatury (0…1). */
function yeastRate(t: number) {
  if (t >= 55) return 0;
  if (t > 40) return 1 - smooth((t - 40) / 15);
  if (t >= 35) return 1;
  if (t <= 5) return 0.03;
  return 0.03 + 0.97 * smooth((t - 5) / 30);
}

/** Promień kolby stożkowej na wysokości y. */
function flaskRadius(y: number) {
  if (y < 0.1) return 0.64;
  if (y < 1.15) return 0.64 + (0.17 - 0.64) * ((y - 0.1) / 1.05);
  return 0.17;
}

function useFlaskGeometry() {
  return useMemo(() => {
    const pts = [
      new Vector2(0.0, 0),
      new Vector2(0.6, 0),
      new Vector2(0.66, 0.04),
      new Vector2(0.67, 0.1),
      new Vector2(0.18, 1.12),
      new Vector2(0.17, 1.2),
      new Vector2(0.17, 1.5),
      new Vector2(0.21, 1.53),
      new Vector2(0.21, NECK_Y),
      new Vector2(0.15, NECK_Y),
    ];
    return new LatheGeometry(pts, 64);
  }, []);
}

function useLiquidGeometry() {
  return useMemo(() => {
    const pts = [new Vector2(0, 0.03)];
    for (let i = 0; i <= 8; i++) {
      const y = 0.03 + (LIQUID_Y - 0.03) * (i / 8);
      pts.push(new Vector2(flaskRadius(y) - 0.04, y));
    }
    pts.push(new Vector2(0, LIQUID_Y));
    return new LatheGeometry(pts, 56);
  }, []);
}

/** Balonik: profil obrotowy – ustnik na szyjce i kulista bańka nad nim. */
function useBalloonGeometry() {
  return useMemo(() => {
    const pts: Vector2[] = [new Vector2(0.2, 0), new Vector2(0.21, 0.12), new Vector2(0.12, 0.22)];
    for (let i = 0; i <= 24; i++) {
      const a = -Math.PI / 2 + (i / 24) * Math.PI;
      pts.push(new Vector2(Math.max(0.001, 0.62 * Math.cos(a) * (1 - 0.12 * Math.sin(a))), 0.78 + 0.62 * Math.sin(a) * 1.08));
    }
    return new LatheGeometry(pts, 48);
  }, []);
}

function Balloon({ position, volume, color }: { position: V3; volume: number; color: string }) {
  const ref = useRef<Group>(null);
  const v = useRef(volume);
  const clock = useSceneClock();
  const geo = useBalloonGeometry();
  useFrame((_, dt) => {
    v.current = damp(v.current, volume, dt, 1.4);
    const g = ref.current;
    if (!g) return;
    // pusty balonik jest wiotki i lekko przechylony; napełniony – okrągły i sprężysty
    // guma stawia opór: odrobina gazu tylko wypełnia wiotki balonik, dopiero więcej gazu go nadmuchuje
    const k = Math.pow(Math.max(0, v.current), 0.75);
    const r = 0.28 + 0.75 * k;
    g.scale.set(r, 0.3 + 0.78 * k, r);
    g.rotation.z = (1 - k) * 0.5 + 0.03 * Math.sin(clock.current * 1.3 + position[0]);
  });
  return (
    <group position={[position[0], position[1] + NECK_Y - 0.12, position[2]]}>
      <group ref={ref}>
        <mesh geometry={geo}>
          <PartMaterial color={color} opacity={0.88} baseGlow={0.12} roughness={0.3} clearcoat={1} />
        </mesh>
      </group>
    </group>
  );
}

const BUBBLES = 46;

function Bubbles({ position, rate, sparse }: { position: V3; rate: number; sparse?: boolean }) {
  const ref = useRef<InstancedMesh>(null);
  const clock = useSceneClock();
  const level = useRef(rate);
  const o = useMemo(() => new Object3D(), []);
  const items = useMemo(() => {
    const rnd = seeded(sparse ? 21 : 22);
    return Array.from({ length: BUBBLES }, () => ({ a: rnd() * Math.PI * 2, r: rnd(), phase: rnd(), speed: 0.35 + rnd() * 0.3, size: 0.5 + rnd() * 0.8 }));
  }, [sparse]);
  useFrame((_, dt) => {
    level.current = damp(level.current, rate, dt, 2);
    const mesh = ref.current;
    if (!mesh) return;
    const shown = Math.round(BUBBLES * Math.min(1, level.current));
    items.forEach((it, i) => {
      const u = (clock.current * it.speed * (0.4 + level.current) + it.phase) % 1;
      const y = 0.06 + u * (LIQUID_Y - 0.08);
      const rr = (flaskRadius(y) - 0.12) * Math.sqrt(it.r);
      o.position.set(position[0] + Math.cos(it.a + u * 2) * rr, position[1] + y, position[2] + Math.sin(it.a + u * 2) * rr);
      o.scale.setScalar(i < shown ? it.size * (0.6 + u * 0.6) : 0);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[undefined, undefined, BUBBLES]} frustumCulled={false}>
      <sphereGeometry args={[0.03, 10, 8]} />
      <PartMaterial color="#ffffff" opacity={0.85} baseGlow={0.3} roughness={0.1} />
    </instancedMesh>
  );
}

function Flask({ position, sugar, children }: { position: V3; sugar: boolean; children?: ReactNode }) {
  const glass = useFlaskGeometry();
  const liquid = useLiquidGeometry();
  return (
    <group>
      <mesh geometry={glass} position={position}>
        <PartMaterial color="#d8f6ff" glass opacity={0.22} baseGlow={0.04} />
      </mesh>
      <mesh geometry={liquid} position={position}>
        <PartMaterial color={sugar ? "#f2cf7a" : "#e6c98f"} opacity={0.72} baseGlow={0.1} roughness={0.6} />
      </mesh>
      {/* osad drożdży na dnie */}
      <mesh position={[position[0], position[1] + 0.05, position[2]]} scale={[0.5, 0.05, 0.5]}>
        <sphereGeometry args={[1, 32, 12]} />
        <PartMaterial color="#c49a52" baseGlow={0.05} roughness={0.8} />
      </mesh>
      {children}
    </group>
  );
}

function Thermometer({ temperature }: { temperature: number }) {
  const column = useRef<Mesh>(null);
  const h = useRef(temperature);
  useFrame((_, dt) => {
    h.current = damp(h.current, temperature, dt, 3);
    const len = 0.1 + (Math.max(0, Math.min(70, h.current)) / 70) * 1.6;
    if (column.current) {
      column.current.scale.y = len;
      column.current.position.y = -1.42 + len / 2;
    }
  });
  return (
    <group position={[0, 0, -0.55]}>
      <mesh position={[0, -0.55, 0]}>
        <cylinderGeometry args={[0.06, 0.06, 1.9, 24]} />
        <PartMaterial color="#e8f7ff" glass opacity={0.3} />
      </mesh>
      <mesh position={[0, -1.5, 0]}>
        <sphereGeometry args={[0.1, 24, 16]} />
        <PartMaterial color="#ff3b5c" baseGlow={0.35} />
      </mesh>
      <mesh ref={column} position={[0, -1, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 1, 12]} />
        <PartMaterial color="#ff3b5c" baseGlow={0.35} />
      </mesh>
      {/* podziałka co 10 °C */}
      {Array.from({ length: 8 }, (_, i) => (
        <mesh key={i} position={[0.07, -1.42 + 0.1 + (i * 10 * 1.6) / 70, 0]} raycast={noRaycast}>
          <boxGeometry args={[0.05, 0.008, 0.008]} />
          <meshBasicMaterial color="#cfe9ff" />
        </mesh>
      ))}
    </group>
  );
}

function Label({ position, children }: { position: V3; children: ReactNode }) {
  return (
    <Html position={position} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
      <div
        style={{
          whiteSpace: "nowrap",
          font: "600 12px/1.25 var(--font-body, sans-serif)",
          color: "#eafff6",
          background: "rgba(8, 10, 28, 0.75)",
          border: "1px solid rgba(46, 229, 157, 0.4)",
          borderRadius: 10,
          padding: "4px 9px",
          textAlign: "center",
        }}
      >
        {children}
      </div>
    </Html>
  );
}

function Experiment() {
  const minutes = Number(useSceneValue<number>("czas", 0));
  const temperature = Number(useSceneValue<number>("temperatura", 30));
  const sugarB = useSceneValue("cukierB", false);
  const labels = useSceneValue("etykiety", true);
  const rate = yeastRate(temperature);
  // bez cukru drożdże prawie nie mają czego rozkładać – powstaje tylko odrobina gazu
  const volA = Math.min(1, (rate * minutes) / 20);
  const volB = Math.min(1, ((sugarB ? 1 : 0.04) * rate * minutes) / 20);
  const running = minutes > 0 ? 1 : 0;

  return (
    <group>
      <Part id="kapiel-wodna" shell anchor={[1.95, -0.75, 0.82]}>
        <RoundedBox args={[4.5, 1.1, 1.9]} radius={0.08} smoothness={4} position={[0, -1.08, 0]}>
          <PartMaterial color="#bfefff" glass opacity={0.18} baseGlow={0.04} />
        </RoundedBox>
        <mesh position={[0, -1.12, 0]}>
          <boxGeometry args={[4.36, 0.9, 1.78]} />
          <PartMaterial color="#38e8ff" opacity={0.12} baseGlow={0.08} depthWrite={false} />
        </mesh>
      </Part>

      <Part id="proba-badawcza" anchor={[FLASK_A[0] - 0.42, FLASK_A[1] + 0.35, 0.45]}>
        <Flask position={FLASK_A} sugar />
      </Part>
      <Part id="proba-kontrolna" anchor={[FLASK_B[0] + 0.42, FLASK_B[1] + 0.35, 0.45]}>
        <Flask position={FLASK_B} sugar={!!sugarB} />
      </Part>

      <Part id="pecherzyki" anchor={[FLASK_A[0] + 0.12, FLASK_A[1] + 0.3, 0.3]}>
        <Bubbles position={FLASK_A} rate={running * rate} />
        <Bubbles position={FLASK_B} rate={running * rate * (sugarB ? 1 : 0.06)} sparse />
      </Part>

      <Part id="balony" anchor={[FLASK_A[0] + 0.3, FLASK_A[1] + NECK_Y + 0.6, 0.3]}>
        <Balloon position={FLASK_A} volume={volA} color="#ff4f8b" />
        <Balloon position={FLASK_B} volume={volB} color="#b48cff" />
      </Part>

      <Part id="termometr" anchor={[0.12, -0.3, -0.45]}>
        <Thermometer temperature={temperature} />
      </Part>

      {labels && (
        <>
          <Label position={[FLASK_A[0], -1.85, 0.4]}>
            <b>A</b> · drożdże + woda + <b style={{ color: "#ffcc33" }}>cukier</b>
          </Label>
          <Label position={[FLASK_B[0], -1.85, 0.4]}>
            <b>B</b> · drożdże + woda{sugarB ? " + cukier" : ""}
          </Label>
          <Label position={[0, 0.62, -0.55]}>
            {Math.round(temperature)} °C · {Math.round(minutes)} min
          </Label>
        </>
      )}
    </group>
  );
}

export default function EksperymentDrozdzeScene() {
  return (
    <SceneCanvas camera={[0.6, 1.2, 7.4]} target={[0, -0.35, 0]} fov={38} minDistance={2.5} maxDistance={13} autoRotate={0.18} swing={0.4} focusDistance={3.6} maxPolarAngle={1.75}>
      <Experiment />
    </SceneCanvas>
  );
}
