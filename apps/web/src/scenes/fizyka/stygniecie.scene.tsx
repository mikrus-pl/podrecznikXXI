/**
 * Stygnięcie herbaty w dwóch kubkach – scena do lekcji o notatce z doświadczenia (i dalej: tabela, wykres, tempo zmiany).
 * Kubek A jest wzorcem (250 ml, bez pokrywki). W kubku B uczeń zmienia jedną rzecz: pokrywkę albo ilość herbaty.
 * Za kubkami tablica rysuje wykres temperatury od czasu, z punktami pomiarów co 2 minuty.
 * Elementy (id → YAML `parts`): kubek-a, kubek-b, termometr, pokrywka, para, wykres.
 * Wartości z `controls`/`state`:
 *   pokrywka – kubek B przykryty (domyślnie false)
 *   objetosc – ilość herbaty w kubku B w ml (domyślnie 250)
 *   pokoj    – temperatura w pokoju w °C (domyślnie 20)
 *   tempo    – ile minut doświadczenia trwa 1 s animacji (domyślnie 1)
 *
 * Model (prawo stygnięcia Newtona): tempo spadku temperatury jest proporcjonalne do różnicy temperatur herbaty
 * i pokoju: T(t) = Tp + (T0 − Tp)·e^(−k·t). Dla 250 ml bez pokrywki k = 0,03 1/min (z 90 °C do ok. 60 °C w 20 minut).
 * Pokrywka ogranicza parowanie (k × 0,55), większa ilość herbaty stygnie wolniej (k ∝ V^(−1/3)). Liczby są
 * realistyczne co do rzędu wielkości, ale zależą od kubka – to model, nie pomiar.
 */
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { CanvasTexture, LatheGeometry, SRGBColorSpace, Vector2, type Group } from "three";
import { Part, PartMaterial, SceneCanvas, damp, useSceneClock, useSceneValue } from "../kit";
import { C, FONT, LabBench, LiveReadout, GlowFloor, Steam, bool, fmt, noRaycast, num, Settled } from "./lab";

const T0 = 90;
const K_REF = 0.03;
const DURATION = 30; // min
const HOLD = 4; // s po zakończeniu, zanim zaczniemy od nowa
const MUG_R = 0.3;
const MUG_H = 0.72;
const MUG_ML = 400; // pełny kubek

const coolRate = (ml: number, lid: boolean) => K_REF * Math.cbrt(250 / ml) * (lid ? 0.55 : 1);
const tempAt = (t: number, k: number, room: number) => room + (T0 - room) * Math.exp(-k * t);

/* ───────────────────────── kubek ───────────────────────── */

function useMugGeometry() {
  return useMemo(() => {
    // profil ścianki kubka (zewnątrz → góra → wewnątrz), obracany wokół osi
    const pts = [
      new Vector2(0, 0),
      new Vector2(MUG_R - 0.03, 0),
      new Vector2(MUG_R, 0.03),
      new Vector2(MUG_R + 0.01, MUG_H),
      new Vector2(MUG_R - 0.025, MUG_H + 0.012),
      new Vector2(MUG_R - 0.035, MUG_H - 0.02),
      new Vector2(MUG_R - 0.045, 0.06),
      new Vector2(0, 0.06),
    ];
    return new LatheGeometry(pts, 64);
  }, []);
}

function Mug({ color, ml, mugGeo }: { color: string; ml: number; mugGeo: LatheGeometry }) {
  const level = 0.06 + (ml / MUG_ML) * (MUG_H - 0.1);
  return (
    <group>
      <mesh geometry={mugGeo}>
        <PartMaterial color={color} roughness={0.3} baseGlow={0.06} />
      </mesh>
      {/* herbata */}
      <mesh position={[0, level, 0]} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[MUG_R - 0.046, 48]} />
        <PartMaterial color="#9a4b1c" roughness={0.15} baseGlow={0.12} />
      </mesh>
      {/* ucho */}
      <mesh position={[MUG_R + 0.06, MUG_H * 0.52, 0]}>
        <torusGeometry args={[0.15, 0.035, 16, 40, Math.PI * 1.25]} />
        <PartMaterial color={color} roughness={0.3} />
      </mesh>
    </group>
  );
}

/** Sonda termometru elektronicznego zanurzona w herbacie. */
function Probe({ ml }: { ml: number }) {
  const level = 0.06 + (ml / MUG_ML) * (MUG_H - 0.1);
  return (
    <group position={[-0.12, 0, 0.06]} rotation-z={0.18}>
      <mesh position={[0, (level + MUG_H + 0.35) / 2 - 0.02, 0]}>
        <cylinderGeometry args={[0.012, 0.012, MUG_H + 0.35 - level + 0.1, 12]} />
        <PartMaterial color="#d8dcff" metalness={0.9} roughness={0.2} />
      </mesh>
      <RoundedBox args={[0.1, 0.16, 0.05]} radius={0.015} position={[0, MUG_H + 0.4, 0]}>
        <PartMaterial color="#2a2f55" roughness={0.4} />
      </RoundedBox>
    </group>
  );
}

/* ───────────────────────── wykres na tablicy ───────────────────────── */

const GW = 1024;
const GH = 560;
const PAD = { l: 96, r: 30, t: 40, b: 80 };
const gx = (t: number) => PAD.l + (t / DURATION) * (GW - PAD.l - PAD.r);
const gy = (T: number) => GH - PAD.b - (T / 100) * (GH - PAD.t - PAD.b);

function drawGraph(ctx: CanvasRenderingContext2D, now: number, kA: number, kB: number, room: number) {
  ctx.clearRect(0, 0, GW, GH);
  ctx.fillStyle = "rgba(14, 13, 38, 0.92)";
  ctx.fillRect(0, 0, GW, GH);
  // siatka
  ctx.strokeStyle = "rgba(160, 180, 255, 0.14)";
  ctx.lineWidth = 2;
  ctx.font = `600 26px ${FONT}`;
  ctx.fillStyle = "rgba(230, 236, 255, 0.85)";
  ctx.textAlign = "right";
  ctx.textBaseline = "middle";
  for (let T = 0; T <= 100; T += 10) {
    ctx.beginPath();
    ctx.moveTo(gx(0), gy(T));
    ctx.lineTo(gx(DURATION), gy(T));
    ctx.stroke();
    if (T % 20 === 0) ctx.fillText(String(T), gx(0) - 12, gy(T));
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  for (let t = 0; t <= DURATION; t += 2) {
    ctx.beginPath();
    ctx.moveTo(gx(t), gy(0));
    ctx.lineTo(gx(t), gy(100));
    ctx.stroke();
    if (t % 5 === 0) ctx.fillText(String(t), gx(t), gy(0) + 10);
  }
  // osie
  ctx.strokeStyle = "rgba(240, 244, 255, 0.9)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(gx(0), gy(100) - 10);
  ctx.lineTo(gx(0), gy(0));
  ctx.lineTo(gx(DURATION) + 10, gy(0));
  ctx.stroke();
  ctx.fillStyle = "#c6ff3d";
  ctx.font = `700 26px ${FONT}`;
  ctx.textAlign = "left";
  ctx.fillText("temperatura [°C]", gx(0) + 12, 6);
  ctx.textAlign = "right";
  ctx.fillText("czas [min]", gx(DURATION), gy(0) + 42);
  // temperatura pokoju
  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = "rgba(255, 204, 51, 0.7)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(gx(0), gy(room));
  ctx.lineTo(gx(DURATION), gy(room));
  ctx.stroke();
  ctx.setLineDash([]);
  // krzywe
  const curve = (k: number, color: string) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 6;
    ctx.lineJoin = "round";
    ctx.beginPath();
    for (let t = 0; t <= now + 1e-6; t += 0.25) {
      const p = [gx(t), gy(tempAt(t, k, room))] as const;
      if (t === 0) ctx.moveTo(...p);
      else ctx.lineTo(...p);
    }
    ctx.stroke();
    ctx.fillStyle = color;
    for (let t = 0; t <= now + 1e-6; t += 2) {
      ctx.beginPath();
      ctx.arc(gx(t), gy(tempAt(t, k, room)), 8, 0, Math.PI * 2);
      ctx.fill();
    }
  };
  curve(kB, "#ff4f8b");
  curve(kA, "#38e8ff");
}

function Graph({ time, kA, kB, room }: { time: () => number; kA: number; kB: number; room: number }) {
  const { canvas, tex } = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = GW;
    c.height = GH;
    const t = new CanvasTexture(c);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    return { canvas: c, tex: t };
  }, []);
  useEffect(() => () => tex.dispose(), [tex]);
  const drawn = useRef(-1);
  useEffect(() => {
    drawn.current = -1; // nowe warunki → przerysuj
  }, [kA, kB, room]);
  useFrame(() => {
    const now = Math.min(DURATION, Math.floor(time() * 4) / 4);
    if (now === drawn.current) return;
    drawn.current = now;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    drawGraph(ctx, now, kA, kB, room);
    tex.needsUpdate = true;
  });
  const w = 3.2;
  return (
    <group>
      <RoundedBox args={[w + 0.12, (w * GH) / GW + 0.12, 0.05]} radius={0.03} position={[0, 0, -0.03]}>
        <PartMaterial color="#20244a" roughness={0.5} />
      </RoundedBox>
      <mesh raycast={noRaycast}>
        <planeGeometry args={[w, (w * GH) / GW]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  );
}

/* ───────────────────────── całość ───────────────────────── */

function Model() {
  const clock = useSceneClock();
  const lid = bool(useSceneValue<unknown>("pokrywka", false));
  const mlB = Math.min(MUG_ML, Math.max(80, num(useSceneValue<unknown>("objetosc", 250), 250)));
  const room = num(useSceneValue<unknown>("pokoj", 20), 20);
  const tempo = Math.max(0.1, num(useSceneValue<unknown>("tempo", 1), 1));
  const kA = coolRate(250, false);
  const kB = coolRate(mlB, lid);
  const mugGeo = useMugGeometry();

  const start = useRef(0);
  const minutes = useRef(0);
  const lidPos = useRef(lid ? 1 : 0);
  const lidRef = useRef<Group>(null);
  useEffect(() => {
    start.current = clock.current;
    minutes.current = 0;
  }, [lid, mlB, room, tempo, clock]);

  useFrame((_, dt) => {
    const real = clock.current - start.current;
    if (real * tempo > DURATION + HOLD * tempo) start.current = clock.current;
    minutes.current = Math.min(DURATION, Math.max(0, (clock.current - start.current) * tempo));
    lidPos.current = damp(lidPos.current, lid ? 1 : 0, dt, 5);
    const g = lidRef.current;
    if (g) {
      // pokrywka: leży obok kubka albo przykrywa kubek B
      const u = lidPos.current;
      g.position.set(1.0 + 0.62 * (1 - u), u * (MUG_H + 0.005) + Math.sin(u * Math.PI) * 0.35, 0.35 + 0.25 * (1 - u));
    }
  });

  const tA = () => tempAt(minutes.current, kA, room);
  const tB = () => tempAt(minutes.current, kB, room);
  const levelA = 0.06 + (250 / MUG_ML) * (MUG_H - 0.1);
  const levelB = 0.06 + (mlB / MUG_ML) * (MUG_H - 0.1);
  const lidAmount = () => lidPos.current;

  return (
    <>
      <LabBench size={[4.2, 0.12, 2]} position={[0, -0.06, 0.1]} />

      <Part id="kubek-a" position={[-1.0, 0, 0.35]} anchor={[0, MUG_H * 0.5, MUG_R + 0.02]}>
        <Mug color={C.cyan} ml={250} mugGeo={mugGeo} />
      </Part>
      <Part id="kubek-b" position={[1.0, 0, 0.35]} anchor={[0, MUG_H * 0.5, MUG_R + 0.02]}>
        <Mug color={C.pink} ml={mlB} mugGeo={mugGeo} />
      </Part>

      <Part id="termometr" anchor={[-1.12, MUG_H + 0.55, 0.42]}>
        <group position={[-1.0, 0, 0.35]}>
          <Probe ml={250} />
        </group>
        <group position={[1.0, 0, 0.35]}>
          <Probe ml={mlB} />
        </group>
      </Part>

      <Part id="para" layer={2} anchor={[-1.0, MUG_H + 0.75, 0.35]}>
        {[-1.0, 1.0].map((x) => (
          <mesh key={x} position={[x, MUG_H + 0.5, 0.35]}>
            <cylinderGeometry args={[0.22, 0.22, 0.7, 12]} />
            <meshBasicMaterial transparent opacity={0} depthWrite={false} />
          </mesh>
        ))}
        <group position={[-1.0, 0, 0.35]}>
          <Steam rate={() => (tA() - 35) / 50} level={levelA} />
        </group>
        <group position={[1.0, 0, 0.35]}>
          <Steam rate={() => ((tB() - 35) / 50) * (1 - 0.92 * lidAmount())} level={levelB} seed={47} />
        </group>
      </Part>

      <Part id="pokrywka" ref={lidRef} anchor={[0, 0.14, 0]}>
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[MUG_R + 0.03, MUG_R + 0.03, 0.035, 48]} />
          <PartMaterial color="#e9ecff" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.06, 0]}>
          <sphereGeometry args={[0.045, 20, 14]} />
          <PartMaterial color={C.pink} roughness={0.35} />
        </mesh>
      </Part>

      <Part id="wykres" position={[0, 1.45, -0.55]} anchor={[1.45, 0.75, 0.05]}>
        <Graph time={() => minutes.current} kA={kA} kB={kB} room={room} />
      </Part>

      <LiveReadout position={[-1.75, MUG_H + 0.2, 0.35]} label="kubek A" get={() => `${fmt(tA(), 1)} °C`} color={C.cyan} />
      <LiveReadout position={[1.75, MUG_H + 0.45, 0.35]} label="kubek B" get={() => `${fmt(tB(), 1)} °C`} color={C.pink} />
      <LiveReadout position={[0, 0.25, 0.85]} label="czas doświadczenia" get={() => `${fmt(Math.floor(minutes.current), 0)} min`} color={C.lime} />
    </>
  );
}

export default function StygniecieScene() {
  return (
    <SceneCanvas camera={[0, 2.15, 5.5]} target={[0, 1.0, 0]} fov={42} minDistance={1.5} maxDistance={9} autoRotate={0.15} swing={0.25} focusDistance={2.5} maxPolarAngle={Math.PI / 2.05}>
      <Settled>
        <Model />
      </Settled>
      <GlowFloor radius={3.4} y={-0.13} grid={false} />
    </SceneCanvas>
  );
}
