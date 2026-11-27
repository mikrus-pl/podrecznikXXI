/**
 * Seria pomiarów okresu wahadła — scena do lekcji o niedokładności pomiarów.
 * Każda kulka to jeden wynik pomiaru stoperem (zaokrąglony do 0,01 s, jak na wyświetlaczu stopera).
 * Kulki spadają na oś czasu i układają się w słupki (histogram).
 * Elementy (id → YAML `parts`): wahadlo, wyniki, os, srednia, wartosc, rozrzut.
 * Wartości z `controls`/`state`:
 *   pomiary  — liczba pomiarów (1–60), domyślnie 10
 *   reakcja  — rozrzut wynikający z refleksu: odchylenie standardowe w s (np. 0.08)
 *   dziesiec — true: mierzymy czas 10 wahnięć i dzielimy przez 10 (rozrzut maleje 10 razy)
 *   srednia  — czy pokazać średnią (domyślnie true)
 *
 * Model: wynik = T + błąd przypadkowy (rozkład normalny, powtarzalne losowanie), T = 2,00 s (wahadło sekundowe,
 * długość ok. 99 cm). Przy pomiarze 10 wahnięć błąd ręki rozkłada się na 10 okresów. Błędów systematycznych model nie ma.
 */
import { useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { Color, Object3D, type Group, type InstancedMesh } from "three";
import { Part, PartMaterial, SceneCanvas, damp, seeded, useSceneClock, useSceneValue } from "../kit";
import { C, GlowFloor, Readout, bool, drawScale, fmt, gaussians, noRaycast, num, useCanvasTexture, Settled } from "./lab";

const T_TRUE = 2.0;
const MAX = 60;
const T_MIN = 1.6;
const T_MAX = 2.4;
const X0 = -1.3; // położenie T_MIN na osi
const WIDTH = 3.6;
const BIN = 0.01; // rozdzielczość stopera [s]
const COLUMN = 0.02; // szerokość słupka histogramu [s] — dwie setne sekundy
const BALL = (WIDTH / ((T_MAX - T_MIN) / COLUMN)) * 0.46;
const LAYERS = 10; // ile kulek w słupku, zanim zaczniemy stawiać następny rząd za nim
const AXIS_Y = 0.05;
const DROP_FROM = 2.2;

const xOf = (t: number) => X0 + ((t - T_MIN) / (T_MAX - T_MIN)) * WIDTH;

const NOISE = gaussians(seeded(2027), MAX);

function results(n: number, sigma: number, ten: boolean) {
  const s = ten ? sigma / 10 : sigma;
  return NOISE.slice(0, n).map((z) => Math.round((T_TRUE + s * z) / BIN) * BIN);
}

/** Wahadło sekundowe (małe wychylenie, ruch harmoniczny). */
function MiniPendulum() {
  const g = useRef<Group>(null);
  const clock = useSceneClock();
  useFrame(() => {
    if (g.current) g.current.rotation.z = 0.2 * Math.cos((2 * Math.PI * clock.current) / T_TRUE);
  });
  const L = 1.05;
  return (
    <group position={[-2.2, 0, -0.2]}>
      <mesh position={[0, 0.85, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 1.7, 16]} />
        <PartMaterial color="#c9d2ff" metalness={0.85} roughness={0.22} />
      </mesh>
      <mesh position={[0.18, 1.62, 0]} rotation-z={Math.PI / 2}>
        <cylinderGeometry args={[0.01, 0.01, 0.38, 12]} />
        <PartMaterial color="#c9d2ff" metalness={0.85} roughness={0.22} />
      </mesh>
      <mesh position={[0, 0.01, 0]}>
        <cylinderGeometry args={[0.16, 0.18, 0.03, 32]} />
        <PartMaterial color="#363c6e" metalness={0.5} roughness={0.35} />
      </mesh>
      <group ref={g} position={[0.35, 1.6, 0]}>
        <mesh position={[0, -L / 2, 0]}>
          <cylinderGeometry args={[0.003, 0.003, L, 6]} />
          <PartMaterial color="#f4f2ff" baseGlow={0.3} />
        </mesh>
        <mesh position={[0, -L, 0]}>
          <sphereGeometry args={[0.055, 32, 24]} />
          <PartMaterial color={C.sun} metalness={0.7} roughness={0.25} baseGlow={0.12} />
        </mesh>
      </group>
    </group>
  );
}

interface Ball {
  x: number;
  y: number;
  z: number;
  vy: number;
  s: number;
  born: number;
}

interface Target {
  x: number;
  y: number;
  z: number;
  dev: number;
}

/** Miejsce każdej kulki: słupek nad jej wynikiem, w kolejności pomiarów. */
function stack(values: number[]): Target[] {
  const height = new Map<number, number>();
  return values.map((v) => {
    const key = Math.round(v / COLUMN);
    const k = height.get(key) ?? 0;
    height.set(key, k + 1);
    const c = Math.min(T_MAX, Math.max(T_MIN, key * COLUMN));
    const row = Math.floor(k / LAYERS);
    return { x: xOf(c), y: AXIS_Y + BALL + (k % LAYERS) * BALL * 2.02, z: -row * BALL * 2.1, dev: Math.abs(v - T_TRUE) };
  });
}

function Histogram({ values, targets }: { values: number[]; targets: Target[] }) {
  const ref = useRef<InstancedMesh>(null);
  const clock = useSceneClock();
  const balls = useRef<Ball[]>(Array.from({ length: MAX }, () => ({ x: 0, y: DROP_FROM, z: 0, vy: 0, s: 0, born: -1 })));
  const prevN = useRef(0);
  const o = useMemo(() => new Object3D(), []);
  const col = useMemo(() => new Color(), []);
  const lime = useMemo(() => new Color(C.lime), []);
  const pink = useMemo(() => new Color(C.pink), []);

  // nowe pomiary pojawiają się po kolei, jak wyniki kolejnych osób
  useLayoutEffect(() => {
    const now = clock.current;
    const n = values.length;
    for (let i = prevN.current; i < n; i++) {
      const b = balls.current[i]!;
      b.born = now + (i - prevN.current) * 0.06;
      b.y = DROP_FROM;
      b.vy = 0;
      b.x = targets[i]!.x;
      b.z = targets[i]!.z;
    }
    prevN.current = n;
  }, [values, targets, clock]);

  useFrame((_, dt) => {
    const mesh = ref.current;
    if (!mesh) return;
    const now = clock.current;
    const step = Math.min(dt, 0.05);
    for (let i = 0; i < MAX; i++) {
      const b = balls.current[i]!;
      const tg = targets[i];
      const alive = tg !== undefined && now >= b.born;
      b.s = damp(b.s, alive ? 1 : 0, step, 10);
      if (tg) {
        b.x = damp(b.x, tg.x, step, 8);
        b.z = damp(b.z, tg.z, step, 8);
        if (b.y > tg.y + 1e-4 || b.vy > 0) {
          if (alive) {
            b.vy -= 7 * step;
            b.y += b.vy * step;
          }
          if (b.y < tg.y) {
            b.y = tg.y;
            b.vy = Math.abs(b.vy) > 0.4 ? -b.vy * 0.25 : 0;
          }
        } else b.y = damp(b.y, tg.y, step, 10);
        col.copy(lime).lerp(pink, Math.min(1, tg.dev / 0.15));
        mesh.setColorAt(i, col);
      }
      o.position.set(b.x, b.y, b.z);
      o.scale.setScalar(b.s < 0.01 ? 0 : b.s);
      o.updateMatrix();
      mesh.setMatrixAt(i, o.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, MAX]} frustumCulled={false}>
      <sphereGeometry args={[BALL, 24, 16]} />
      <PartMaterial color="#ffffff" baseGlow={0.25} roughness={0.3} />
    </instancedMesh>
  );
}

function Model() {
  const n = Math.round(Math.min(MAX, Math.max(1, num(useSceneValue<unknown>("pomiary", 10), 10))));
  const sigma = Math.max(0, num(useSceneValue<unknown>("reakcja", 0.08), 0.08));
  const ten = bool(useSceneValue<unknown>("dziesiec", false));
  const showMean = bool(useSceneValue<unknown>("srednia", true));
  const values = useMemo(() => results(n, sigma, ten), [n, sigma, ten]);
  const targets = useMemo(() => stack(values), [values]);
  const top = Math.max(...targets.map((t) => t.y)) + BALL;

  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const meanX = useRef(xOf(mean));
  const meanGroup = useRef<Group>(null);
  const spanGroup = useRef<Group>(null);
  const span = useRef({ a: xOf(lo), b: xOf(hi), y: 1.2 });
  useFrame((_, dt) => {
    meanX.current = damp(meanX.current, xOf(Math.min(T_MAX, Math.max(T_MIN, mean))), dt, 6);
    if (meanGroup.current) meanGroup.current.position.x = meanX.current;
    span.current.a = damp(span.current.a, xOf(Math.max(T_MIN, lo)), dt, 6);
    span.current.b = damp(span.current.b, xOf(Math.min(T_MAX, hi)), dt, 6);
    const sg = spanGroup.current;
    if (sg) {
      const w = Math.max(0.001, span.current.b - span.current.a);
      span.current.y = damp(span.current.y, Math.max(0.8, top + 0.2), dt, 6);
      sg.position.set((span.current.a + span.current.b) / 2, span.current.y, 0);
      sg.children[0]?.scale.set(w, 1, 1);
      sg.children[1]?.position.set(-w / 2, 0, 0);
      sg.children[2]?.position.set(w / 2, 0, 0);
    }
  });

  const axisTex = useCanvasTexture(
    2048,
    160,
    drawScale({ min: T_MIN, max: T_MAX, minor: 0.01, mid: 0.05, label: 0.1, unit: "s", vertical: false, pad: 0, font: 46 }),
    [],
  );
  const spanY = Math.max(0.8, top + 0.2);

  return (
    <>
      <Part id="wahadlo" anchor={[-1.85, 1.2, 0]}>
        <MiniPendulum />
      </Part>

      <Part id="os" position={[0, AXIS_Y, 0]} anchor={[X0 + WIDTH + 0.1, -0.12, 0.05]}>
        <mesh position={[X0 + WIDTH / 2, -0.012, 0]}>
          <boxGeometry args={[WIDTH + 0.12, 0.024, 0.16]} />
          <PartMaterial color="#2c3163" metalness={0.3} roughness={0.45} />
        </mesh>
        <mesh position={[X0 + WIDTH / 2, -0.11, 0.081]} raycast={noRaycast}>
          <planeGeometry args={[WIDTH, WIDTH * (160 / 2048)]} />
          <meshBasicMaterial map={axisTex} transparent depthWrite={false} />
        </mesh>
      </Part>

      <Part id="wyniki" anchor={[xOf(T_TRUE) + 0.25, 0.25, 0.05]}>
        <Histogram values={values} targets={targets} />
      </Part>

      <Part id="wartosc" anchor={[xOf(T_TRUE), 1.45, 0]}>
        <Line points={[[xOf(T_TRUE), -0.32, -0.05], [xOf(T_TRUE), 1.7, -0.05]]} color={C.cyan} lineWidth={2} dashed dashSize={0.06} gapSize={0.05} />
        <mesh position={[xOf(T_TRUE), 0.9, -0.05]}>
          <boxGeometry args={[0.03, 1.8, 0.03]} />
          <meshBasicMaterial transparent opacity={0} depthWrite={false} />
        </mesh>
      </Part>

      {showMean && (
        <Part id="srednia" anchor={[0, 1.62, 0.05]}>
          <group ref={meanGroup} position={[meanX.current, 0, 0.03]}>
            <mesh position={[0, 0.82, 0]}>
              <boxGeometry args={[0.014, 1.55, 0.014]} />
              <PartMaterial color={C.sun} baseGlow={0.8} />
            </mesh>
            <mesh position={[0, 1.62, 0]}>
              <octahedronGeometry args={[0.05, 0]} />
              <PartMaterial color={C.sun} baseGlow={0.8} />
            </mesh>
            <Readout position={[0, 1.88, 0]} label="średnia" value={`${fmt(mean, 2)} s`} color={C.sun} />
          </group>
        </Part>
      )}

      <Part id="rozrzut" anchor={[xOf((lo + hi) / 2), spanY + 0.12, 0]}>
        <group ref={spanGroup} position={[0, spanY, 0]}>
          <mesh>
            <boxGeometry args={[1, 0.016, 0.016]} />
            <PartMaterial color={C.pink} baseGlow={0.6} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.016, 0.12, 0.016]} />
            <PartMaterial color={C.pink} baseGlow={0.6} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.016, 0.12, 0.016]} />
            <PartMaterial color={C.pink} baseGlow={0.6} />
          </mesh>
        </group>
      </Part>

      <Readout position={[xOf(T_TRUE), -0.48, -0.05]} label="wartość rzeczywista" value={`${fmt(T_TRUE, 2)} s`} color={C.cyan} small />
      <Readout position={[X0 + WIDTH - 0.75, spanY + 0.25, 0]} label="od najkrótszego do najdłuższego" value={`${fmt(lo, 2)} – ${fmt(hi, 2)} s`} color={C.pink} small />
      <Readout position={[-2.0, -0.3, 0.3]} label="liczba pomiarów" value={String(values.length)} color={C.lime} small />
    </>
  );
}

export default function RozrzutScene() {
  return (
    <SceneCanvas camera={[0.15, 1.15, 5.0]} target={[0.1, 0.72, 0]} fov={42} minDistance={1.5} maxDistance={10} autoRotate={0.15} swing={0.25} focusDistance={2.7}>
      <Settled>
        <Model />
      </Settled>
      <GlowFloor radius={3.2} />
    </SceneCanvas>
  );
}
