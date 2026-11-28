/**
 * Menzurka (cylinder miarowy) albo kuchenny dzbanek z miarką – scena do lekcji o odczytywaniu przyrządów.
 * Pokazuje zakres, działkę elementarną, menisk, pomiar objętości kamienia (zanurzenie) i błąd paralaksy.
 * Elementy (id → YAML `parts`): skala, zakres, dzialka, menisk, kamien, oko.
 * Wartości z `params`/`controls`/`state`:
 *   naczynie – cylinder (zakres 100 ml, działka 2 ml) | dzbanek (zakres 500 ml, działka 50 ml)
 *   woda     – objętość wody w ml (bez kamienia)
 *   kamien   – true: kamień leży w wodzie (objętość kamienia: 6 ml)
 *   oko      – wysokość oka względem menisku: −1 (niżej) … 0 (na wysokości) … 1 (wyżej)
 *   dzialka  – podświetl jedną działkę elementarną
 *   odczyt   – pokaż odczyt (wyłącz, gdy uczeń ma odczytać sam), domyślnie true
 *
 * Paralaksa: podziałka jest na zewnętrznej ściance, a dno menisku na osi naczynia. Kreska, która „zgadza się”
 * z meniskiem, leży na prostej oko → dno menisku. Model przesadza z odległościami, żeby błąd był dobrze widoczny.
 */
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { DoubleSide, LatheGeometry, Vector2, Vector3, type Group, type Mesh } from "three";
import { Part, PartMaterial, SceneCanvas, blobGeometry, damp, useSceneClock, useSceneValue } from "../kit";
import { C, FONT, GlowFloor, Readout, bool, fmt, noRaycast, num, useCanvasTexture, Settled } from "./lab";

interface Vessel {
  name: string;
  /** zakres [ml] */
  max: number;
  /** działka elementarna [ml] */
  step: number;
  /** co ile liczba [ml] */
  label: number;
  /** promień wewnętrzny [j. sceny] */
  r: number;
  /** wysokość części z podziałką [j. sceny] */
  hs: number;
  /** całkowita wysokość naczynia */
  h: number;
}

const VESSELS: Record<string, Vessel> = {
  cylinder: { name: "cylinder miarowy", max: 100, step: 2, label: 10, r: 0.3, hs: 1.9, h: 2.25 },
  dzbanek: { name: "dzbanek z miarką", max: 500, step: 50, label: 100, r: 0.62, hs: 1.55, h: 1.9 },
};

const Y0 = 0.14; // wewnętrzne dno naczynia
const WALL = 0.03;
const STONE_ML = 6;
const EYE_D = 1.45; // odległość oka od osi naczynia (poziomo)
const EYE_ANGLE = 0.85; // oko patrzy z prawej strony z przodu (rad, wokół osi Y)
const MENISCUS = 0.07;

/** Podziałka na zewnętrznej ściance (fragment walca) – rysunek na płótnie. */
function useScaleTexture(v: Vessel, highlight: number | null) {
  return useCanvasTexture(
    1024,
    2048,
    (ctx, w, h) => {
      ctx.clearRect(0, 0, w, h);
      // płótno obejmuje wysokość v.h (od dna naczynia), podziałka od Y0 do Y0 + hs
      const yOf = (ml: number) => h - ((Y0 + (ml / v.max) * v.hs) / v.h) * h;
      // kreski biegną od x0 w prawo, aż za miejsce, w które patrzy oko; liczby są po lewej
      const x0 = w * 0.3;
      if (highlight !== null) {
        ctx.fillStyle = "rgba(255, 204, 51, 0.6)";
        ctx.fillRect(x0 - 6, yOf(highlight + v.step), w * 0.66, yOf(highlight) - yOf(highlight + v.step));
      }
      ctx.strokeStyle = "#f4f2ff";
      ctx.fillStyle = "#f4f2ff";
      ctx.lineCap = "round";
      ctx.font = `700 58px ${FONT}`;
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      for (let ml = 0; ml <= v.max + 1e-6; ml += v.step) {
        const big = Math.abs(ml / v.label - Math.round(ml / v.label)) < 1e-6;
        const mid = !big && Math.abs(ml / (v.label / 2) - Math.round(ml / (v.label / 2))) < 1e-6;
        const len = big ? w * 0.66 : mid ? w * 0.63 : w * 0.6;
        ctx.lineWidth = big ? 7 : 4;
        const y = yOf(ml);
        ctx.beginPath();
        ctx.moveTo(x0, y);
        ctx.lineTo(x0 + len, y);
        ctx.stroke();
        if (big && ml > 0) ctx.fillText(String(ml), x0 - 22, y);
      }
      ctx.textAlign = "left";
      ctx.font = `700 64px ${FONT}`;
      ctx.textAlign = "right";
      ctx.fillText("ml", x0 - 22, yOf(v.max) - 80);
    },
    [v, highlight],
  );
}

/** Woda z meniskiem (powierzchnia wklęsła: przy ściance woda „podchodzi” do góry). */
function waterGeometry(r: number, top: number) {
  const pts: Vector2[] = [new Vector2(0, Y0), new Vector2(r, Y0)];
  for (let i = 20; i >= 0; i--) {
    const x = (i / 20) * r;
    pts.push(new Vector2(x, top + MENISCUS * (x / r) ** 4));
  }
  return new LatheGeometry(pts, 64);
}

function Stone({ show, bottom }: { show: boolean; bottom: number }) {
  const g = useRef<Group>(null);
  const y = useRef(show ? bottom : 3);
  const geo = useMemo(
    () =>
      blobGeometry((p: Vector3) => {
        const n = 1 + 0.12 * Math.sin(p.x * 5 + 1) * Math.sin(p.y * 4) + 0.08 * Math.sin(p.z * 7 + p.x * 3);
        p.set(p.x * 1.15 * n, p.y * 0.78 * n, p.z * 0.95 * n);
      }, 48, 32),
    [],
  );
  useFrame((_, dt) => {
    y.current = damp(y.current, show ? bottom : 3.2, dt, show ? 3 : 5);
    if (g.current) {
      g.current.position.y = y.current;
      g.current.visible = y.current < 3.1;
    }
  });
  return (
    <group ref={g}>
      <mesh geometry={geo} scale={0.19} rotation={[0.2, 0.6, 0.1]}>
        <PartMaterial color="#8a8fb0" roughness={0.85} flatShading baseGlow={0.05} />
      </mesh>
    </group>
  );
}

/** Stylizowane oko patrzące na menisk. */
function Eye({ target }: { target: Vector3 }) {
  const g = useRef<Group>(null);
  const clock = useSceneClock();
  const lid = useRef<Mesh>(null);
  useFrame(() => {
    g.current?.lookAt(target);
    // co kilka sekund mrugnięcie
    const t = clock.current % 4.5;
    const blink = t > 4.3 ? 1 - Math.abs(t - 4.4) / 0.1 : 0;
    if (lid.current) {
      lid.current.visible = blink > 0.05;
      lid.current.scale.set(1, Math.max(0.05, blink), 1);
    }
  });
  return (
    <group ref={g}>
      <mesh>
        <sphereGeometry args={[0.075, 32, 24]} />
        <PartMaterial color="#ffffff" roughness={0.2} baseGlow={0.15} />
      </mesh>
      <mesh position={[0, 0, 0.064]}>
        <circleGeometry args={[0.04, 32]} />
        <PartMaterial color={C.cyan} baseGlow={0.4} />
      </mesh>
      <mesh position={[0, 0, 0.066]}>
        <circleGeometry args={[0.018, 24]} />
        <meshBasicMaterial color="#05040f" />
      </mesh>
      <mesh ref={lid} position={[0, 0, 0.02]}>
        <sphereGeometry args={[0.078, 24, 16]} />
        <meshStandardMaterial color="#e9c6b5" />
      </mesh>
    </group>
  );
}

function Model() {
  const kind = String(useSceneValue<unknown>("naczynie", "cylinder"));
  const v = VESSELS[kind] ?? VESSELS.cylinder!;
  const water = Math.min(v.max, Math.max(0, num(useSceneValue<unknown>("woda", 50), 50)));
  const stone = bool(useSceneValue<unknown>("kamien", false));
  const eye = Math.max(-1, Math.min(1, num(useSceneValue<unknown>("oko", 0), 0)));
  const showStep = bool(useSceneValue<unknown>("dzialka", false));
  const showReading = bool(useSceneValue<unknown>("odczyt", true));

  const volume = Math.min(v.max * 1.08, water + (stone ? STONE_ML : 0));
  const levelOf = (ml: number) => Y0 + (ml / v.max) * v.hs;
  const level = useRef(levelOf(volume));
  const waterMesh = useRef<Mesh>(null);
  const targetLevel = levelOf(volume);

  // poziom wody zmienia się płynnie (kamień wpada, uczeń dolewa wody)
  const geoCache = useRef<{ key: number; geo: LatheGeometry } | null>(null);
  useFrame((_, dt) => {
    level.current = damp(level.current, targetLevel, dt, 4);
    const key = Math.round(level.current * 2000);
    const m = waterMesh.current;
    if (!m) return;
    if (geoCache.current?.key !== key) {
      geoCache.current?.geo.dispose();
      const geo = waterGeometry(v.r - 0.004, level.current);
      geoCache.current = { key, geo };
      m.geometry = geo;
    }
  });
  const initialGeo = useMemo(() => waterGeometry(v.r - 0.004, levelOf(volume)), [v]); // eslint-disable-line react-hooks/exhaustive-deps

  // działka do podświetlenia: ta tuż pod poziomem wody
  const hl = showStep ? Math.max(0, Math.min(v.max - v.step, Math.floor(water / v.step) * v.step - v.step)) : null;
  const scaleTex = useScaleTexture(v, hl);

  // paralaksa: gdzie prosta oko → dno menisku przecina ściankę z podziałką
  const R = v.r + WALL;
  const eyeY = targetLevel + eye * 0.6;
  const yHit = targetLevel + (eyeY - targetLevel) * (R / EYE_D);
  const mlHit = ((yHit - Y0) / v.hs) * v.max;
  const reading = Math.round(mlHit / v.step) * v.step;
  const dir = new Vector3(Math.sin(EYE_ANGLE), 0, Math.cos(EYE_ANGLE));
  const eyePos = dir.clone().multiplyScalar(EYE_D).setY(eyeY);
  const hitPos = dir.clone().multiplyScalar(R + 0.006).setY(yHit);
  const menPos = new Vector3(0, targetLevel, 0);

  return (
    <>
      {/* naczynie: szklana ścianka, dno i stopka */}
      <group>
        <mesh position={[0, v.h / 2 + 0.04, 0]}>
          <cylinderGeometry args={[R, R, v.h - 0.08, 64, 1, true]} />
          <PartMaterial color="#cfe9ff" glass opacity={0.18} baseGlow={0.03} />
        </mesh>
        <mesh position={[0, v.h, 0]} rotation-x={Math.PI / 2}>
          <torusGeometry args={[R - WALL / 2, WALL / 2 + 0.004, 12, 64]} />
          <PartMaterial color="#e6f4ff" glass opacity={0.5} />
        </mesh>
        <mesh position={[0, Y0 / 2 + 0.02, 0]}>
          <cylinderGeometry args={[R, R + 0.02, Y0 - 0.04 + 0.04, 64]} />
          <PartMaterial color="#cfe9ff" glass opacity={0.35} />
        </mesh>
        {kind === "cylinder" ? (
          <mesh position={[0, 0.02, 0]}>
            <cylinderGeometry args={[0.55, 0.6, 0.04, 6]} />
            <PartMaterial color="#5b8cff" glass opacity={0.45} />
          </mesh>
        ) : (
          <mesh position={[R + 0.18, v.h * 0.6, 0]} rotation-z={Math.PI / 2}>
            <torusGeometry args={[0.3, 0.05, 16, 40, Math.PI]} />
            <PartMaterial color="#cfe9ff" glass opacity={0.4} />
          </mesh>
        )}
      </group>

      <Part id="skala" anchor={[Math.sin(-0.25) * (R + 0.05), Y0 + v.hs * 0.82, Math.cos(-0.25) * (R + 0.05)]}>
        <mesh position={[0, v.h / 2, 0]}>
          <cylinderGeometry args={[R + 0.004, R + 0.004, v.h, 64, 1, true, -Math.PI / 3, (2 * Math.PI) / 3]} />
          <meshBasicMaterial map={scaleTex} transparent depthWrite={false} />
        </mesh>
      </Part>

      <Part id="zakres" anchor={[R + 0.12, levelOf(v.max) + 0.05, 0]}>
        <mesh position={[0, levelOf(v.max), 0]} rotation-x={Math.PI / 2}>
          <torusGeometry args={[R + 0.012, 0.01, 8, 64]} />
          <PartMaterial color={C.pink} baseGlow={0.5} />
        </mesh>
      </Part>

      <Part id="dzialka" anchor={[Math.sin(0.35) * (R + 0.08), levelOf(v.max * 0.3), Math.cos(0.35) * (R + 0.08)]}>
        {/* klamra obejmująca jedną działkę (od kreski do kreski) */}
        <group position={[Math.sin(0.25) * (R + 0.03), levelOf(v.max * 0.3), Math.cos(0.25) * (R + 0.03)]} rotation-y={0.25}>
          <mesh position={[0, (levelOf(v.step) - Y0) / 2, 0]}>
            <boxGeometry args={[0.012, levelOf(v.step) - Y0, 0.012]} />
            <PartMaterial color={C.sun} baseGlow={0.7} />
          </mesh>
          {[0, levelOf(v.step) - Y0].map((y) => (
            <mesh key={y} position={[-0.02, y, 0]}>
              <boxGeometry args={[0.05, 0.01, 0.01]} />
              <PartMaterial color={C.sun} baseGlow={0.7} />
            </mesh>
          ))}
        </group>
      </Part>

      <Part id="menisk" layer={5} anchor={[0, targetLevel + 0.08, 0]}>
        <mesh ref={waterMesh} geometry={initialGeo}>
          <PartMaterial color="#38c8ff" opacity={0.5} baseGlow={0.15} roughness={0.1} side={DoubleSide} />
        </mesh>
        {/* dno menisku – tu odczytujemy wynik */}
        <mesh position={[0, targetLevel, 0]} raycast={noRaycast}>
          <sphereGeometry args={[0.018, 16, 12]} />
          <meshBasicMaterial color={C.sun} />
        </mesh>
      </Part>

      <Part id="kamien" anchor={[0.12, Y0 + 0.25, 0.1]}>
        <Stone show={stone} bottom={Y0 + 0.15} />
      </Part>

      <Part id="oko" anchor={[(eyePos.x + hitPos.x) / 2, (eyePos.y + hitPos.y) / 2 + 0.12, (eyePos.z + hitPos.z) / 2]}>
        <group position={eyePos}>
          <Eye target={menPos} />
        </group>
      </Part>

      {/* linia wzroku: oko → kreska podziałki → dno menisku */}
      <Line points={[eyePos, hitPos, menPos]} color={C.sun} lineWidth={1.6} dashed dashSize={0.05} gapSize={0.035} />
      <mesh position={hitPos} raycast={noRaycast}>
        <sphereGeometry args={[0.022, 16, 12]} />
        <meshBasicMaterial color={eye === 0 ? C.lime : C.pink} />
      </mesh>

      {showReading && (
        <Readout
          position={[(eyePos.x + hitPos.x) / 2, Math.min(eyePos.y, hitPos.y) - 0.28, (eyePos.z + hitPos.z) / 2]}
          label={eye === 0 ? "odczyt (oko równo)" : eye > 0 ? "odczyt (oko za wysoko)" : "odczyt (oko za nisko)"}
          value={`${fmt(reading, 0)} ml`}
          color={eye === 0 ? C.lime : C.pink}
        />
      )}
      <Readout position={[0, v.h + 0.24, 0]} label={v.name} value={`zakres ${v.max} ml · działka ${v.step} ml`} color={C.blue} small />
      {stone && showReading && <Readout position={[-(R + 0.55), Y0 + 0.25, 0]} value={`kamień: ${STONE_ML} ml`} color={C.violet} small />}
    </>
  );
}

export default function MenzurkaScene() {
  return (
    <SceneCanvas camera={[-1.55, 1.6, 4.4]} target={[0.2, 1.05, 0]} fov={40} minDistance={1} maxDistance={8} autoRotate={0.15} swing={0.3} focusDistance={2.2}>
      <Settled>
        <Model />
      </Settled>
      <GlowFloor radius={2.2} />
    </SceneCanvas>
  );
}
