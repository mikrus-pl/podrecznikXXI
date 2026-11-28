/**
 * Jak pusta przestrzeń może mieć jakąś właściwość? Porównanie z temperaturą w pokoju – i miejsce, w którym się kończy.
 *   Pokój: kaloryfer i zimne okno. W każdym punkcie pokoju jest jakaś temperatura (kolor podłogi), także tam,
 *          gdzie nie ma termometru. Termometr jej nie tworzy – tylko ją odczytuje.
 *   Pole:  w miejscu kaloryfera ładunek. W każdym punkcie czeka gotowe pchnięcie (żółte strzałki). Ładunek próbny
 *          (ten sam przesuwany próbnik) pola nie tworzy – tylko je odczytuje.
 *   Bez powietrza: temperatura POWIETRZA znika razem z powietrzem (to ruch jego cząsteczek), a pole zostaje bez zmian.
 * Elementy (id → YAML `parts`): kaloryfer, okno, temperatura, powietrze, termometr, ladunek, pole, probnik.
 * Wartości z `controls`/`state`:
 *   widok     – "pokoj" | "pole" (domyślnie pokoj)
 *   powietrze – czy w pokoju jest powietrze (domyślnie true)
 *
 * Model temperatury (umowny, do porównania): T = 19 + 9·e^(−d_k/1,3) − 4·e^(−d_o/1,0) [°C], d_k i d_o – odległość
 * od kaloryfera i od okna. Pole: ładunek punktowy, siła 1 w odległości 1 kratki (jak w scenie pole-ladunku).
 * Uproszczenie: w próżni kaloryfer nadal grzałby termometr promieniowaniem podczerwonym – pokazujemy tylko temperaturę powietrza.
 */
import { useEffect, useMemo, useRef, type Ref } from "react";
import { RoundedBox } from "@react-three/drei";
import { Object3D, Vector3, type Group, type InstancedMesh, type MeshBasicMaterial } from "three";
import { Part, PartIdContext, PartMaterial, SceneCanvas, damp, partLook, seeded, smooth, useScene, useSceneValue } from "../kit";
import { ArrowField, ChargeBall, EM, useDrag, type ArrowWriter } from "./em";
import { Driver, Tag } from "./em-statyczne";
import { Settled, bool, fmt, noRaycast, useCanvasTexture } from "./lab";

const HX = 3.3; // pół szerokości pokoju (x)
const HZ = 2.3; // pół głębokości pokoju (z)
const FLOOR_Y = -0.02;
const RAD_X = -HX + 0.12; // kaloryfer przy lewej ścianie
const RAD_HZ = 1.1;
const WIN_X = HX - 0.04; // okno w prawej ścianie
const WIN_HZ = 1.35;
const CHARGE: [number, number] = [-1.5, 0]; // ładunek stoi bliżej lewej ściany, tam gdzie było ciepło
const CHARGE_R = 0.32;
const PROBE_Y = 0.16;
const N_AIR = 130;

const TEMP_COLD = [93, 127, 184];
const TEMP_MID = [58, 58, 88];
const TEMP_WARM = [217, 120, 74];
const MERCURY = "#d9533f";

/** Temperatura powietrza w punkcie podłogi (°C). */
function tempAt(x: number, z: number) {
  const dzk = Math.max(0, Math.abs(z) - RAD_HZ);
  const dk = Math.hypot(x - RAD_X, dzk);
  const dzo = Math.max(0, Math.abs(z) - WIN_HZ);
  const dOk = Math.hypot(WIN_X - x, dzo);
  return 19 + 9 * Math.exp(-dk / 1.3) - 4 * Math.exp(-dOk / 1.0);
}

function tempColor(t: number): [number, number, number] {
  // 15 °C – chłodny niebieski, 20 °C – ciemny neutralny, 28 °C – ciepły pomarańcz
  const lerp = (a: number[], b: number[], k: number) => [0, 1, 2].map((i) => a[i]! + (b[i]! - a[i]!) * k) as [number, number, number];
  if (t < 20) return lerp(TEMP_COLD, TEMP_MID, Math.min(1, Math.max(0, (t - 15) / 5)));
  return lerp(TEMP_MID, TEMP_WARM, Math.min(1, Math.max(0, (t - 20) / 8)));
}

/** Kratka strzałek pola na podłodze pokoju. */
const CELL = 0.62;
const GRID = (() => {
  const pts: number[] = [];
  for (let x = -HX + CELL * 0.6; x < HX - 0.2; x += CELL)
    for (let z = -HZ + CELL * 0.55; z < HZ - 0.2; z += CELL) {
      if (Math.hypot(x - CHARGE[0], z - CHARGE[1]) < 0.62) continue;
      pts.push(x, z);
    }
  return new Float32Array(pts);
})();
const N_GRID = GRID.length / 2;

function fieldAt(x: number, z: number, out: Vector3) {
  const dx = x - CHARGE[0];
  const dz = z - CHARGE[1];
  const r2 = dx * dx + dz * dz + 1e-6;
  const k = 1 / (r2 * Math.sqrt(r2));
  return out.set(dx * k, 0, dz * k);
}
function mapLength(e: number) {
  return Math.min(0.5, Math.max(0.14, 0.5 * Math.pow(e, 0.4)));
}
function forceLength(m: number) {
  return Math.min(1.4, 0.14 + 0.5 * Math.sqrt(m));
}

/** Podłoga: mapa temperatury (kolor) – rysowana raz. */
function HeatFloor({ matRef }: { matRef: Ref<MeshBasicMaterial> }) {
  const tex = useCanvasTexture(
    330,
    230,
    (ctx, w, h) => {
      const img = ctx.createImageData(w, h);
      for (let j = 0; j < h; j++)
        for (let i = 0; i < w; i++) {
          const x = -HX + ((i + 0.5) / w) * 2 * HX;
          const z = -HZ + ((j + 0.5) / h) * 2 * HZ;
          const [r, g, b] = tempColor(tempAt(x, z));
          const o = (j * w + i) * 4;
          img.data[o] = r;
          img.data[o + 1] = g;
          img.data[o + 2] = b;
          img.data[o + 3] = 255;
        }
      ctx.putImageData(img, 0, 0);
    },
    [],
  );
  return (
    <Part id="temperatura" anchor={[0.6, 0.05, -1.5]}>
      <mesh rotation-x={-Math.PI / 2} position={[0, FLOOR_Y, 0]} raycast={noRaycast}>
        <planeGeometry args={[2 * HX, 2 * HZ]} />
        <meshBasicMaterial ref={matRef} map={tex} transparent opacity={0.85} depthWrite={false} toneMapped={false} />
      </mesh>
    </Part>
  );
}

/** Podłoga pod spodem: delikatna kratka i obrys pokoju (widoczne w obu widokach). */
function GridFloor() {
  const tex = useCanvasTexture(
    660,
    460,
    (ctx, w, h) => {
      ctx.fillStyle = "rgba(91,140,255,0.08)";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(255,255,255,0.14)";
      ctx.lineWidth = 1.5;
      const px = w / (2 * HX);
      for (let x = 0; x <= w; x += px) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = h / 2 - Math.floor(h / 2 / px) * px; y <= h; y += px) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(255,255,255,0.32)";
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, w - 4, h - 4);
    },
    [],
  );
  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, FLOOR_Y - 0.01, 0]} raycast={noRaycast}>
      <planeGeometry args={[2 * HX, 2 * HZ]} />
      <meshBasicMaterial map={tex} transparent depthWrite={false} toneMapped={false} />
    </mesh>
  );
}

function Radiator() {
  const fins = 9;
  return (
    <Part id="kaloryfer" anchor={[0, 1.05, 0]}>
      {Array.from({ length: fins }, (_, i) => (
        <RoundedBox key={i} args={[0.16, 0.86, 0.2]} radius={0.05} position={[0, 0.47, -RAD_HZ + (i * 2 * RAD_HZ) / (fins - 1)]}>
          <PartMaterial color="#e6e2ee" roughness={0.45} />
        </RoundedBox>
      ))}
      <mesh position={[0, 0.82, 0]} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.035, 0.035, 2 * RAD_HZ + 0.2, 10]} />
        <PartMaterial color="#cfcbe0" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.12, 0]} rotation-x={Math.PI / 2}>
        <cylinderGeometry args={[0.035, 0.035, 2 * RAD_HZ + 0.2, 10]} />
        <PartMaterial color="#cfcbe0" roughness={0.4} />
      </mesh>
    </Part>
  );
}

function Window() {
  return (
    <Part id="okno" anchor={[0, 1.75, 0]}>
      <mesh position={[0, 0.95, 0]}>
        <boxGeometry args={[0.05, 1.3, 2 * WIN_HZ]} />
        <PartMaterial color="#9fc3ff" opacity={0.22} roughness={0.1} depthWrite={false} />
      </mesh>
      {/* rama */}
      {[
        [0, 0.3, 0, 0.09, 0.07, 2 * WIN_HZ + 0.1],
        [0, 1.6, 0, 0.09, 0.07, 2 * WIN_HZ + 0.1],
        [0, 0.95, -WIN_HZ, 0.09, 1.37, 0.07],
        [0, 0.95, WIN_HZ, 0.09, 1.37, 0.07],
        [0, 0.95, 0, 0.09, 1.3, 0.05],
      ].map(([x, y, z, sx, sy, sz], i) => (
        <mesh key={i} position={[x!, y!, z!]}>
          <boxGeometry args={[sx!, sy!, sz!]} />
          <PartMaterial color="#d9dcef" roughness={0.5} />
        </mesh>
      ))}
    </Part>
  );
}

/** Termometr: szklana rurka z bańką; czerwony słupek zależy od odczytu. */
function Thermometer({ column }: { column: Ref<Group> }) {
  return (
    <group>
      <mesh position={[0, 0.5, 0]}>
        <cylinderGeometry args={[0.055, 0.055, 0.86, 18]} />
        <PartMaterial color="#e9eefc" opacity={0.42} roughness={0.08} depthWrite={false} />
      </mesh>
      <mesh position={[0, 0.07, 0]}>
        <sphereGeometry args={[0.095, 20, 14]} />
        <PartMaterial color={MERCURY} baseGlow={0.25} roughness={0.35} />
      </mesh>
      <group ref={column} position={[0, 0.1, 0]}>
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.026, 0.026, 1, 10]} />
          <PartMaterial color={MERCURY} baseGlow={0.25} roughness={0.35} />
        </mesh>
      </group>
    </group>
  );
}

function Model() {
  const scene = useScene();
  const pole = useSceneValue<unknown>("widok", "pokoj") === "pole";
  const airOn = bool(useSceneValue<unknown>("powietrze", true));

  // kliknięcie elementu na liście „Odkrywaj” przełącza na widok, w którym go widać
  const { active, setValue } = scene;
  useEffect(() => {
    if ((active === "ladunek" || active === "pole" || active === "probnik") && !pole) setValue("widok", "pole");
    if ((active === "kaloryfer" || active === "okno" || active === "temperatura" || active === "termometr") && pole) setValue("widok", "pokoj");
    if ((active === "powietrze" || active === "temperatura") && !airOn) setValue("powietrze", true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const sim = useRef({ m: pole ? 1 : 0, air: airOn ? 1 : 0 });
  const probe = useRef(new Vector3(0.7, 0, 0.9));
  const heatMat = useRef<MeshBasicMaterial>(null);
  const roomG = useRef<Group>(null);
  const chargeG = useRef<Group>(null);
  const thermoG = useRef<Group>(null);
  const testG = useRef<Group>(null);
  const probeG = useRef<Group>(null);
  const column = useRef<Group>(null);
  const air = useRef<InstancedMesh>(null);
  const tagBox = useRef<HTMLDivElement>(null);
  const tagName = useRef<HTMLDivElement>(null);
  const tagValue = useRef<HTMLDivElement>(null);
  const shownT = useRef(tempAt(0.7, 0.9));

  const tools = useMemo(() => ({ o: new Object3D(), f: new Vector3() }), []);
  // cząsteczki powietrza: położenia i prędkości
  const particles = useMemo(() => {
    const rnd = seeded(23);
    const p = new Float32Array(N_AIR * 3);
    const v = new Float32Array(N_AIR * 3);
    for (let i = 0; i < N_AIR; i++) {
      p[i * 3] = (rnd() * 2 - 1) * (HX - 0.2);
      p[i * 3 + 1] = 0.08 + rnd() * 1.0;
      p[i * 3 + 2] = (rnd() * 2 - 1) * (HZ - 0.2);
      v[i * 3] = rnd() - 0.5;
      v[i * 3 + 1] = rnd() - 0.5;
      v[i * 3 + 2] = rnd() - 0.5;
    }
    return { p, v, rnd: seeded(77) };
  }, []);

  const constrain = (p: Vector3, m: number) => {
    p.y = 0;
    p.x = Math.min(HX - 0.3, Math.max(-HX + 0.55, p.x));
    p.z = Math.min(HZ - 0.3, Math.max(-HZ + 0.3, p.z));
    if (m > 0.5) {
      const dx = p.x - CHARGE[0];
      const dz = p.z - CHARGE[1];
      const d = Math.hypot(dx, dz);
      if (d < 0.9) {
        if (d < 1e-4) p.set(CHARGE[0], 0, CHARGE[1] + 0.9);
        else p.set(CHARGE[0] + (dx / d) * 0.9, 0, CHARGE[1] + (dz / d) * 0.9);
      }
    }
  };

  const drag = useDrag({ normal: [0, 1, 0], onDrag: (p) => probe.current.copy(p) });

  const step = (dt: number) => {
    const s = sim.current;
    const instant = scene.motion === 0;
    const go = (cur: number, target: number, lambda = 5) => (instant || Math.abs(cur - target) < 1e-4 ? target : damp(cur, target, dt, lambda));
    s.m = go(s.m, pole ? 1 : 0, 3.5);
    s.air = go(s.air, airOn ? 1 : 0, 1.6);
    const m = smooth(s.m);
    const room = 1 - m;

    const p = probe.current;
    constrain(p, s.m);
    if (probeG.current) probeG.current.position.copy(p);
    if (roomG.current) {
      roomG.current.visible = room > 0.01;
      roomG.current.scale.setScalar(Math.max(0.001, room));
    }
    if (chargeG.current) {
      chargeG.current.visible = m > 0.01;
      chargeG.current.scale.setScalar(Math.max(0.001, m));
    }
    if (thermoG.current) {
      thermoG.current.visible = room > 0.01;
      thermoG.current.scale.setScalar(Math.max(0.001, room));
    }
    if (testG.current) {
      testG.current.visible = m > 0.01;
      testG.current.scale.setScalar(Math.max(0.001, m));
    }
    // mapa temperatury: znika w widoku pola i bez powietrza
    if (heatMat.current) heatMat.current.opacity = 0.85 * room * s.air;

    // odczyt termometru: łagodnie dochodzi do temperatury w nowym miejscu (jak prawdziwy termometr)
    const T = tempAt(p.x, p.z);
    shownT.current = instant ? T : damp(shownT.current, T, dt, 2.2);
    if (column.current) column.current.scale.y = Math.max(0.04, Math.min(0.78, 0.06 + ((shownT.current - 12) / 20) * 0.7));

    // cząsteczki powietrza: tym szybsze, im cieplej w ich miejscu; bez powietrza – znikają po kolei
    const A = air.current;
    if (A) {
      const { o } = tools;
      const { p: P, v: V, rnd } = particles;
      const k = Math.min(dt, 0.05) * scene.motion;
      for (let i = 0; i < N_AIR; i++) {
        const o3 = i * 3;
        const sp = 0.25 + 0.075 * (tempAt(P[o3]!, P[o3 + 2]!) - 14);
        for (let c = 0; c < 3; c++) V[o3 + c] = V[o3 + c]! + (rnd() - 0.5) * 1.6 * k;
        const vl = Math.hypot(V[o3]!, V[o3 + 1]!, V[o3 + 2]!) || 1;
        for (let c = 0; c < 3; c++) V[o3 + c] = (V[o3 + c]! / vl) * sp;
        P[o3] = P[o3]! + V[o3]! * k;
        P[o3 + 1] = P[o3 + 1]! + V[o3 + 1]! * k;
        P[o3 + 2] = P[o3 + 2]! + V[o3 + 2]! * k;
        if (Math.abs(P[o3]!) > HX - 0.12) V[o3] = -Math.sign(P[o3]!) * Math.abs(V[o3]!);
        if (P[o3 + 1]! < 0.06 || P[o3 + 1]! > 1.15) V[o3 + 1] = P[o3 + 1]! < 0.06 ? Math.abs(V[o3 + 1]!) : -Math.abs(V[o3 + 1]!);
        if (Math.abs(P[o3 + 2]!) > HZ - 0.12) V[o3 + 2] = -Math.sign(P[o3 + 2]!) * Math.abs(V[o3 + 2]!);
        // wypompowywanie: cząsteczka znika, gdy „poziom powietrza” spadnie poniżej jej numeru
        const vis = Math.min(1, Math.max(0, (s.air - i / N_AIR) * 6));
        o.position.set(P[o3]!, P[o3 + 1]!, P[o3 + 2]!);
        o.scale.setScalar(vis);
        o.updateMatrix();
        A.setMatrixAt(i, o.matrix);
      }
      A.instanceMatrix.needsUpdate = true;
      A.visible = s.air > 0.01;
    }

    // etykieta przy próbniku
    const name = tagName.current;
    const value = tagValue.current;
    if (name && value) {
      let n: string;
      let val: string;
      if (m < 0.5) {
        n = "termometr";
        val = s.air > 0.5 ? `${fmt(shownT.current, 1)} °C` : "brak powietrza";
      } else {
        fieldAt(p.x, p.z, tools.f);
        n = "ładunek próbny";
        val = `siła ${fmt(tools.f.length(), 2)}`;
      }
      if (name.textContent !== n) name.textContent = n;
      if (value.textContent !== val) value.textContent = val;
    }
  };

  const dimPole = partLook(scene, "pole").dimmed ? 0.45 : 1;

  const updateMap = (w: ArrowWriter) => {
    const m = smooth(sim.current.m);
    const { f } = tools;
    for (let i = 0; i < N_GRID; i++) {
      if (m < 0.01) {
        w.hide(i);
        continue;
      }
      const x = GRID[i * 2]!;
      const z = GRID[i * 2 + 1]!;
      fieldAt(x, z, f);
      const e = f.length();
      w.set(i, x, 0.02, z, f.x, 0, f.z, mapLength(e) * (0.4 + 0.6 * m), Math.min(1, Math.max(0.5, 1.05 * Math.pow(e, 0.4))) * m * dimPole);
    }
  };

  const updateForce = (w: ArrowWriter) => {
    const m = smooth(sim.current.m);
    const p = probe.current;
    const { f } = tools;
    fieldAt(p.x, p.z, f);
    const e = f.length();
    if (m < 0.5 || e < 1e-6) {
      w.hide(0);
      return;
    }
    const k = 0.13 / e;
    w.set(0, p.x + f.x * k, PROBE_Y, p.z + f.z * k, f.x, 0, f.z, forceLength(e), 1);
  };

  return (
    <>
      <Driver step={step} />
      <GridFloor />

      <group ref={roomG}>
        <group position={[RAD_X, 0, 0]}>
          <Radiator />
        </group>
        <group position={[WIN_X, 0, 0]}>
          <Window />
        </group>
      </group>
      <HeatFloor matRef={heatMat} />

      <Part id="powietrze" anchor={[1.6, 1.75, -1.2]}>
        <instancedMesh ref={air} args={[undefined, undefined, N_AIR]} frustumCulled={false} raycast={noRaycast}>
          <sphereGeometry args={[0.035, 10, 8]} />
          <meshStandardMaterial color="#d6daf5" roughness={0.6} transparent opacity={0.75} />
        </instancedMesh>
      </Part>

      <group ref={chargeG} position={[CHARGE[0], PROBE_Y + 0.12, CHARGE[1]]}>
        <ChargeLit />
      </group>
      <Part id="pole" anchor={[1.9, 0.12, 1.6]} />
      <ArrowField count={N_GRID} color={EM.E} width={0.022} head={0.15} anchor="center" update={updateMap} />
      <ArrowField count={1} color={EM.E} width={0.045} head={0.24} update={updateForce} />

      {/* próbnik: w pokoju termometr, w polu ładunek próbny – to samo miejsce, ta sama rola */}
      <group ref={probeG}>
        <group ref={thermoG}>
          <Part id="termometr" anchor={[0, 1.55, 0]} scale={1.45}>
            <Thermometer column={column} />
          </Part>
        </group>
        <group ref={testG} position={[0, PROBE_Y, 0]}>
          <Part id="probnik" anchor={[0, 0.3, 0]}>
            <ChargeBall sign={1} radius={0.13} glow={0.45} />
          </Part>
        </group>
        <mesh {...drag} position={[0, 0.6, 0]}>
          <cylinderGeometry args={[0.36, 0.36, 1.4, 16]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
        <Tag ref={tagBox} color={EM.text}>
          <div ref={tagName} style={{ opacity: 0.75 }} />
          <div ref={tagValue} style={{ fontWeight: 700, fontSize: 12.5 }} />
        </Tag>
      </group>
    </>
  );
}

/** Ładunek, który nie przygasa, gdy wybrano coś innego – pole bez ładunku nic nie znaczy. */
function ChargeLit() {
  const scene = useScene();
  const dimmed = partLook(scene, "ladunek").dimmed;
  return (
    <Part id="ladunek" anchor={[0, CHARGE_R + 0.12, 0]}>
      <PartIdContext.Provider value={dimmed ? null : "ladunek"}>
        <ChargeBall sign={1} radius={CHARGE_R} />
      </PartIdContext.Provider>
    </Part>
  );
}

export default function TemperaturaAPoleScene() {
  return (
    <SceneCanvas camera={[0.3, 6.0, 7.3]} target={[0, 0.25, 0.25]} fov={40} minDistance={3} maxDistance={15} autoRotate={0.08} swing={0.22} focusDistance={5.2} maxPolarAngle={1.25}>
      <Settled>
        <Model />
      </Settled>
    </SceneCanvas>
  );
}

