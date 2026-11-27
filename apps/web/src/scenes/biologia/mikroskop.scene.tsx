/**
 * Mikroskop optyczny (szkolny, z prostym tubusem) z klikalnymi częściami.
 * Elementy (id → YAML `parts`): okular, tubus, rewolwer, obiektywy, stolik, zaciski, przeslona,
 * oswietlacz, sruba-makro, sruba-mikro, ramie, podstawa.
 * Stan (`state` / `controls`):
 *   swiatlo  (false) — oświetlacz świeci, widać drogę światła przez preparat do obiektywu,
 *   obiektyw (4)     — 4 | 10 | 40: rewolwer obraca się i ustawia wybrany obiektyw nad preparatem,
 *   ostrosc  (50)    — 0…100: śruby obracają się, a stolik podnosi się lub opuszcza,
 *   powiekszenie (true) — etykieta z obliczonym powiększeniem przy okularze.
 */
import { useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, RoundedBox } from "@react-three/drei";
import { ExtrudeGeometry, Group, Mesh, MeshBasicMaterial, Path, Shape } from "three";
import { Part, PartMaterial, SceneCanvas, damp, useSceneValue } from "../kit";
import { noRaycast } from "./cell-parts";

/** oś optyczna: x = 0, z = ZA */
const ZA = 0.55;
/** wysokość górnej powierzchni stolika przy ostrości 50 */
const STAGE_Y = 1.6;
/** punkt mocowania aktywnego obiektywu (spód rewolweru) */
const MOUNT_Y = 2.56;
const TILT = 0.32;
const RHO = 0.24;

const WHITE = "#eef2fb";
const DARK = "#2f3448";
const METAL = "#c9d2e6";

const OBJECTIVES = [
  { mag: 4, len: 0.42, ring: "#ff4f5e" },
  { mag: 10, len: 0.55, ring: "#ffcc33" },
  { mag: 40, len: 0.72, ring: "#38e8ff" },
];

function useArmGeometry() {
  return useMemo(() => {
    // profil ramienia w płaszczyźnie (z, y); wytłaczamy wzdłuż osi x
    const s = new Shape();
    s.moveTo(-0.98, 0.28);
    s.lineTo(-1.02, 1.9);
    s.quadraticCurveTo(-1.06, 2.75, -0.62, 3.0);
    s.lineTo(-0.02, 3.12);
    s.lineTo(0.02, 2.78);
    s.lineTo(-0.46, 2.62);
    s.quadraticCurveTo(-0.64, 2.45, -0.62, 1.9);
    s.lineTo(-0.56, 0.28);
    s.closePath();
    const depth = 0.42;
    const g = new ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 4, curveSegments: 24 });
    g.translate(0, 0, -depth / 2);
    g.rotateY(-Math.PI / 2);
    g.computeVertexNormals();
    return g;
  }, []);
}

function useStagePlate() {
  return useMemo(() => {
    // płyta stolika z otworem na drogę światła; w płaszczyźnie (x, -z), wytłaczana w górę
    const s = new Shape();
    const z0 = ZA - 0.78;
    const z1 = ZA + 0.62;
    s.moveTo(-0.78, -z1);
    s.lineTo(0.78, -z1);
    s.lineTo(0.78, -z0);
    s.lineTo(-0.78, -z0);
    s.closePath();
    const hole = new Path();
    hole.absarc(0, -ZA, 0.12, 0, Math.PI * 2, true);
    s.holes.push(hole);
    const g = new ExtrudeGeometry(s, { depth: 0.07, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.03, bevelSegments: 3, curveSegments: 32 });
    g.rotateX(-Math.PI / 2);
    g.translate(0, -0.09, 0);
    return g;
  }, []);
}

/* ───────────────────────── rewolwer z obiektywami ───────────────────────── */

function Revolver() {
  const spin = useRef<Group>(null);
  const mag = useSceneValue<number>("obiektyw", 4);
  const target = Math.max(0, OBJECTIVES.findIndex((o) => o.mag === Number(mag)));
  const angle = useRef(target * ((Math.PI * 2) / 3));
  useFrame((_, dt) => {
    angle.current = damp(angle.current, target * ((Math.PI * 2) / 3), dt, 3.2);
    if (spin.current) spin.current.rotation.y = -angle.current;
  });
  return (
    <group position={[0, MOUNT_Y, ZA]} rotation={[-TILT, 0, 0]}>
      <group position={[0, 0, RHO]}>
        <Part id="rewolwer" anchor={[0.38, 0.08, 0.1]}>
          <mesh position={[0, 0.08, 0]}>
            <cylinderGeometry args={[0.3, 0.38, 0.16, 48]} />
            <PartMaterial color={METAL} metalness={0.55} roughness={0.28} />
          </mesh>
          <mesh position={[0, 0.17, 0]}>
            <cylinderGeometry args={[0.16, 0.26, 0.08, 40]} />
            <PartMaterial color={METAL} metalness={0.55} roughness={0.28} />
          </mesh>
        </Part>
        <Part id="obiektywy" anchor={[0, -0.45, -0.5]}>
          <group ref={spin}>
            {OBJECTIVES.map((o, k) => (
              <group key={o.mag} rotation={[0, Math.PI + (k * Math.PI * 2) / 3, 0]}>
                <group position={[0, 0, RHO]} rotation={[-TILT, 0, 0]}>
                  <mesh position={[0, -o.len * 0.42, 0]}>
                    <cylinderGeometry args={[0.09, 0.085, o.len * 0.84, 32]} />
                    <PartMaterial color={METAL} metalness={0.6} roughness={0.25} />
                  </mesh>
                  <mesh position={[0, -o.len * 0.3, 0]}>
                    <cylinderGeometry args={[0.093, 0.093, 0.045, 32]} />
                    <PartMaterial color={o.ring} baseGlow={0.35} />
                  </mesh>
                  <mesh position={[0, -o.len * 0.92, 0]}>
                    <cylinderGeometry args={[0.07, 0.05, o.len * 0.16, 28]} />
                    <PartMaterial color={METAL} metalness={0.6} roughness={0.25} />
                  </mesh>
                  <mesh position={[0, -o.len - 0.002, 0]} rotation={[Math.PI / 2, 0, 0]}>
                    <circleGeometry args={[0.035, 24]} />
                    <meshPhysicalMaterial color="#9fe8ff" roughness={0.05} metalness={0.2} clearcoat={1} />
                  </mesh>
                </group>
              </group>
            ))}
          </group>
        </Part>
      </group>
    </group>
  );
}

/* ───────────────────────── światło ───────────────────────── */

function LightPath({ stage }: { stage: RefObject<Group | null> }) {
  const on = useSceneValue("swiatlo", false);
  const mag = useSceneValue<number>("obiektyw", 4);
  const lower = useRef<Mesh>(null);
  const upper = useRef<Mesh>(null);
  const lens = useRef<MeshBasicMaterial>(null);
  const level = useRef(0);
  const tip = useRef(MOUNT_Y - 0.42);
  useFrame((_, dt) => {
    level.current = damp(level.current, on ? 1 : 0, dt, 4);
    const len = OBJECTIVES.find((o) => o.mag === Number(mag))?.len ?? 0.42;
    tip.current = damp(tip.current, MOUNT_Y - len, dt, 3);
    const ys = stage.current?.position.y ?? 0;
    const top = STAGE_Y + ys;
    const l = level.current;
    if (lower.current) {
      const y0 = 0.36;
      const y1 = top - 0.36;
      lower.current.position.y = (y0 + y1) / 2;
      lower.current.scale.set(1, y1 - y0, 1);
      (lower.current.material as MeshBasicMaterial).opacity = 0.34 * l;
      lower.current.visible = l > 0.01;
    }
    if (upper.current) {
      const y0 = top - 0.06;
      const y1 = tip.current;
      upper.current.position.y = (y0 + y1) / 2;
      upper.current.scale.set(1, Math.max(0.01, y1 - y0), 1);
      (upper.current.material as MeshBasicMaterial).opacity = 0.45 * l;
      upper.current.visible = l > 0.01;
    }
    if (lens.current) lens.current.opacity = 0.15 + 0.85 * l;
  });
  return (
    <group>
      <mesh ref={lower} position={[0, 1, ZA]} raycast={noRaycast}>
        <cylinderGeometry args={[0.07, 0.13, 1, 32, 1, true]} />
        <meshBasicMaterial color="#fff1b0" transparent opacity={0} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh ref={upper} position={[0, 2, ZA]} raycast={noRaycast}>
        <cylinderGeometry args={[0.035, 0.06, 1, 32, 1, true]} />
        <meshBasicMaterial color="#fff6cf" transparent opacity={0} depthWrite={false} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.345, ZA]} rotation={[-Math.PI / 2, 0, 0]} raycast={noRaycast}>
        <circleGeometry args={[0.13, 32]} />
        <meshBasicMaterial ref={lens} color="#fff3c4" transparent opacity={0.15} toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ───────────────────────── całość ───────────────────────── */

function Microscope() {
  const arm = useArmGeometry();
  const plate = useStagePlate();
  const stage = useRef<Group>(null);
  const coarse = useRef<Group>(null);
  const fine = useRef<Group>(null);
  const focus = useSceneValue<number>("ostrosc", 50);
  const mag = useSceneValue<number>("obiektyw", 4);
  const showMag = useSceneValue("powiekszenie", true);
  const offset = useRef((focus - 50) / 100 * 0.34);

  useFrame((_, dt) => {
    const target = ((Number(focus) - 50) / 100) * 0.34;
    offset.current = damp(offset.current, target, dt, 4);
    if (stage.current) stage.current.position.y = offset.current;
    if (coarse.current) coarse.current.rotation.x = offset.current * 9;
    if (fine.current) fine.current.rotation.x = offset.current * 30;
  });

  return (
    <group position={[0, -2.05, 0]}>
      <Part id="podstawa" anchor={[0.75, 0.32, 0.9]}>
        <RoundedBox args={[2.1, 0.3, 2.75]} radius={0.12} smoothness={5} position={[0, 0.15, 0.02]}>
          <PartMaterial color={WHITE} roughness={0.35} />
        </RoundedBox>
        <mesh position={[0, 0.012, 0.02]}>
          <boxGeometry args={[1.9, 0.03, 2.5]} />
          <PartMaterial color={DARK} />
        </mesh>
      </Part>

      <Part id="oswietlacz" anchor={[0.24, 0.42, ZA + 0.16]}>
        <mesh position={[0, 0.32, ZA]}>
          <cylinderGeometry args={[0.2, 0.22, 0.06, 40]} />
          <PartMaterial color={DARK} metalness={0.4} />
        </mesh>
        {/* pokrętło regulacji jasności z boku podstawy */}
        <mesh position={[1.06, 0.15, 0.75]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.1, 0.1, 0.07, 28]} />
          <PartMaterial color={DARK} />
        </mesh>
      </Part>

      <Part id="ramie" anchor={[0.26, 2.2, -0.82]}>
        <mesh geometry={arm}>
          <PartMaterial color={WHITE} roughness={0.35} />
        </mesh>
        <RoundedBox args={[0.5, 0.34, 0.8]} radius={0.08} smoothness={4} position={[0, 2.95, 0.22]}>
          <PartMaterial color={WHITE} roughness={0.35} />
        </RoundedBox>
      </Part>

      <Part id="tubus" anchor={[0.2, 3.35, ZA + 0.1]}>
        <mesh position={[0, 3.3, ZA]}>
          <cylinderGeometry args={[0.17, 0.19, 1.3, 40]} />
          <PartMaterial color={WHITE} roughness={0.3} />
        </mesh>
        <mesh position={[0, 2.66, ZA]}>
          <cylinderGeometry args={[0.2, 0.2, 0.08, 40]} />
          <PartMaterial color={METAL} metalness={0.5} roughness={0.3} />
        </mesh>
      </Part>

      <Part id="okular" anchor={[0.18, 4.25, ZA + 0.08]}>
        <mesh position={[0, 4.1, ZA]}>
          <cylinderGeometry args={[0.14, 0.15, 0.42, 36]} />
          <PartMaterial color={DARK} roughness={0.5} />
        </mesh>
        <mesh position={[0, 4.32, ZA]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.13, 0.035, 14, 40]} />
          <PartMaterial color="#1d2133" roughness={0.7} />
        </mesh>
        <mesh position={[0, 4.31, ZA]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.1, 32]} />
          <meshPhysicalMaterial color="#7fd8ff" roughness={0.05} clearcoat={1} metalness={0.3} />
        </mesh>
      </Part>

      <Revolver />

      {/* stolik, zaciski, kondensor z przesłoną — przesuwają się razem przy ustawianiu ostrości */}
      <group ref={stage}>
        <Part id="stolik" anchor={[-0.55, STAGE_Y + 0.02, ZA + 0.45]}>
          <mesh geometry={plate} position={[0, STAGE_Y, 0]}>
            <PartMaterial color={DARK} roughness={0.45} />
          </mesh>
          <mesh position={[0, STAGE_Y - 0.2, -0.38]}>
            <boxGeometry args={[0.4, 0.3, 0.5]} />
            <PartMaterial color={WHITE} roughness={0.35} />
          </mesh>
        </Part>

        <Part id="zaciski" anchor={[0.36, STAGE_Y + 0.06, ZA + 0.32]}>
          {[-0.36, 0.36].map((x) => (
            <group key={x}>
              <mesh position={[x, STAGE_Y + 0.035, ZA + 0.02]} rotation={[0.05, 0, 0]}>
                <boxGeometry args={[0.06, 0.018, 0.62]} />
                <PartMaterial color={METAL} metalness={0.7} roughness={0.2} />
              </mesh>
              <mesh position={[x, STAGE_Y + 0.04, ZA - 0.3]}>
                <cylinderGeometry args={[0.05, 0.05, 0.06, 20]} />
                <PartMaterial color={METAL} metalness={0.7} roughness={0.2} />
              </mesh>
            </group>
          ))}
        </Part>

        {/* preparat: szkiełko podstawowe z nakrywkowym i wybarwionym materiałem */}
        <group position={[0, STAGE_Y + 0.016, ZA]}>
          <mesh>
            <boxGeometry args={[1.0, 0.022, 0.34]} />
            <meshPhysicalMaterial color="#d8f6ff" transparent opacity={0.35} roughness={0.05} clearcoat={1} depthWrite={false} />
          </mesh>
          <mesh position={[0, 0.014, 0]}>
            <boxGeometry args={[0.3, 0.006, 0.3]} />
            <meshPhysicalMaterial color="#e8fbff" transparent opacity={0.4} roughness={0.05} depthWrite={false} />
          </mesh>
          <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <circleGeometry args={[0.1, 24]} />
            <meshStandardMaterial color="#4f7bff" transparent opacity={0.7} emissive="#3355ff" emissiveIntensity={0.3} />
          </mesh>
        </group>

        <Part id="przeslona" anchor={[0.34, STAGE_Y - 0.28, ZA + 0.12]}>
          <mesh position={[0, STAGE_Y - 0.27, ZA]}>
            <cylinderGeometry args={[0.2, 0.17, 0.2, 36]} />
            <PartMaterial color={DARK} metalness={0.3} />
          </mesh>
          <mesh position={[0, STAGE_Y - 0.165, ZA]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.05, 0.19, 32]} />
            <PartMaterial color="#5b6180" />
          </mesh>
          {/* dźwignia przesłony */}
          <mesh position={[0.27, STAGE_Y - 0.27, ZA + 0.06]} rotation={[0, -0.4, Math.PI / 2]}>
            <cylinderGeometry args={[0.018, 0.018, 0.22, 10]} />
            <PartMaterial color={METAL} metalness={0.7} />
          </mesh>
          <mesh position={[0.37, STAGE_Y - 0.27, ZA + 0.1]}>
            <sphereGeometry args={[0.035, 16, 12]} />
            <PartMaterial color={DARK} />
          </mesh>
        </Part>
      </group>

      <Part id="sruba-makro" anchor={[0.46, 1.25 + 0.3, -0.8]}>
        <group ref={coarse} position={[0, 1.25, -0.8]}>
          {[-1, 1].map((s) => (
            <group key={s} position={[s * 0.37, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <mesh>
                <cylinderGeometry args={[0.3, 0.3, 0.12, 48]} />
                <PartMaterial color={DARK} roughness={0.55} />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.3, 0.035, 10, 48]} />
                <PartMaterial color="#454b66" roughness={0.6} />
              </mesh>
              {/* znaczek pokazujący obrót śruby */}
              <mesh position={[0.2, s * 0.065, 0]}>
                <boxGeometry args={[0.12, 0.01, 0.03]} />
                <PartMaterial color="#c6ff3d" baseGlow={0.5} />
              </mesh>
            </group>
          ))}
        </group>
      </Part>

      <Part id="sruba-mikro" anchor={[0.6, 1.25 + 0.18, -0.8]}>
        <group ref={fine} position={[0, 1.25, -0.8]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.05, 0.05, 1.12, 16]} />
            <PartMaterial color={METAL} metalness={0.6} />
          </mesh>
          {[-1, 1].map((s) => (
            <group key={s} position={[s * 0.5, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <mesh>
                <cylinderGeometry args={[0.16, 0.16, 0.1, 40]} />
                <PartMaterial color="#3b4260" roughness={0.5} />
              </mesh>
              <mesh position={[0.1, s * 0.055, 0]}>
                <boxGeometry args={[0.07, 0.01, 0.025]} />
                <PartMaterial color="#38e8ff" baseGlow={0.5} />
              </mesh>
            </group>
          ))}
        </group>
      </Part>

      <LightPath stage={stage} />

      {showMag && (
        <Html position={[0.62, 4.25, ZA]} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
          <div
            style={{
              whiteSpace: "nowrap",
              font: "600 12px/1.3 var(--font-body, sans-serif)",
              color: "#eafff6",
              background: "rgba(8, 10, 28, 0.78)",
              border: "1px solid rgba(46, 229, 157, 0.45)",
              borderRadius: 999,
              padding: "4px 10px",
              transform: "translateX(60%)",
            }}
          >
            10× · {Number(mag)}× = <b style={{ color: "#c6ff3d" }}>{10 * Number(mag)}×</b>
          </div>
        </Html>
      )}
    </group>
  );
}

export default function MikroskopScene() {
  return (
    <SceneCanvas
      camera={[4.2, 1.4, 6.8]}
      target={[0, 0.05, 0.1]}
      fov={36}
      minDistance={2}
      maxDistance={14}
      autoRotate={0.2}
      swing={0.6}
      focusDistance={3.4}
      maxPolarAngle={1.85}
    >
      <Microscope />
    </SceneCanvas>
  );
}
