/**
 * Kwadrat i sześcian liczby z kostek (3D).
 *
 * Najpierw rząd n kostek. Potem n takich rzędów obok siebie – powstaje kwadrat n × n, czyli n · n = n² kostek
 * („n do kwadratu”, bo to kwadrat). Potem n takich kwadratowych warstw jedna na drugiej – sześcian n × n × n,
 * czyli n · n · n = n³ kostek („n do sześcianu”). Kostki dochodzą po kolei (rząd po rzędzie, warstwa po warstwie);
 * suwak n = 1…5 zmienia bok. Wszystkie kostki to jedności (żółte, jak w klockach dziesiątkowych).
 *
 * Elementy (id → YAML `parts`): rzad, kwadrat, szescian.
 * Stan (`params` / `state` / `controls`):
 *   n – bok (1–5), etap – "rzad" | "kwadrat" | "szescian".
 */
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import { BoxGeometry, Object3D, type InstancedMesh } from "three";
import { Part, PartMaterial, SceneCanvas, useScene, useSceneValue, type Vec3 } from "../kit";
import { KOLOR, Label, RZEDY, backOut, clamp01, easeInOut, noRaycast } from "./wspolne";

const U = 0.44; // krawędź kostki (z odstępem)
const C = U * 0.9; // widoczna krawędź kostki
const MAXN = 5;
const ETAPY: Record<string, number> = { rzad: 1, kwadrat: 2, szescian: 3 };
const KOLOR_KOSTKI = RZEDY[0].kolor;

const px = (i: number, n: number) => (i - (n - 1) / 2) * U;
const pz = (j: number, n: number) => ((n - 1) / 2 - j) * U;
const py = (k: number) => U / 2 + k * U;

type Grupa = "rzad" | "kwadrat" | "szescian";

/** Kostki jednej grupy (rząd / pozostałe rzędy kwadratu / wyższe warstwy) jako jeden instancedMesh. */
function Kostki({ grupa, n, build }: { grupa: Grupa; n: number; build: { current: number } }) {
  const ref = useRef<InstancedMesh>(null);
  const geo = useMemo(() => new BoxGeometry(C, C, C), []);
  const dummy = useMemo(() => new Object3D(), []);
  const max = grupa === "rzad" ? MAXN : grupa === "kwadrat" ? MAXN * (MAXN - 1) : MAXN * MAXN * (MAXN - 1);
  const last = useRef({ b: -1, n: -1 });

  useEffect(() => () => geo.dispose(), [geo]);
  useLayoutEffect(() => {
    if (ref.current) ref.current.count = 0; // zanim policzymy położenia – nic nie rysujemy
  }, []);

  useFrame(() => {
    const m = ref.current;
    if (!m) return;
    const b = build.current;
    if (Math.abs(last.current.b - b) < 1e-5 && last.current.n === n) return; // bez zmian – nic nie liczymy
    last.current = { b, n };
    let c = 0;
    const put = (x: number, y: number, z: number, s: number) => {
      dummy.position.set(x, y, z);
      dummy.scale.setScalar(Math.max(1e-4, s));
      dummy.updateMatrix();
      m.setMatrixAt(c++, dummy.matrix);
    };
    if (grupa === "rzad") {
      for (let i = 0; i < n; i++) {
        const q = clamp01((b - i / n) * n);
        put(px(i, n), py(0) + (1 - easeInOut(q)) * 0.5, pz(0, n), backOut(q));
      }
    } else if (grupa === "kwadrat") {
      for (let j = 1; j < n; j++) {
        const q = clamp01((b - 1 - (j - 1) / (n - 1)) * (n - 1));
        const e = easeInOut(q);
        for (let i = 0; i < n; i++) put(px(i, n), py(0), pz(j, n) + (1 - e) * U * 1.6, q > 0 ? Math.min(1, q * 3) : 0);
      }
    } else {
      for (let k = 1; k < n; k++) {
        const q = clamp01((b - 2 - (k - 1) / (n - 1)) * (n - 1));
        const e = easeInOut(q);
        for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) put(px(i, n), py(k) + (1 - e) * 1.3, pz(j, n), q > 0 ? Math.min(1, q * 3) : 0);
      }
    }
    m.count = c;
    m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
  });

  return (
    <instancedMesh ref={ref} args={[geo, undefined, max]} frustumCulled={false}>
      <PartMaterial color={KOLOR_KOSTKI} baseGlow={0.08} roughness={0.4} clearcoat={0.5} />
    </instancedMesh>
  );
}

const sup = (v: string) => <sup style={{ fontSize: "0.6em", marginLeft: 1 }}>{v}</sup>;

function Model() {
  const scene = useScene();
  const n = Math.max(1, Math.min(MAXN, Math.round(Number(useSceneValue("n", 3)) || 3)));
  const etapKey = String(useSceneValue("etap", "szescian"));
  const T = ETAPY[etapKey] ?? 3;
  const fast = scene.motion === 0;
  const build = useRef(fast ? T : 0);

  useFrame((_, dt) => {
    const d = T - build.current;
    if (fast) build.current = T;
    else if (Math.abs(d) > 1e-4) build.current += Math.sign(d) * Math.min(Math.abs(d), (d > 0 ? 0.62 : 2.4) * Math.min(dt, 0.05));
    else build.current = T;
  });

  const kw = n * n;
  const sz = n * n * n;
  const top = T === 3 ? n * U : U;
  const half = (n * U) / 2;
  const front = pz(0, n) + U / 2;
  const right = px(n - 1, n) + U / 2;
  const footprint: Vec3[] = [
    [-half, 0.012, -half],
    [half, 0.012, -half],
    [half, 0.012, half],
    [-half, 0.012, half],
    [-half, 0.012, -half],
  ];

  return (
    <group>
      <RoundedBox args={[3.4, 0.12, 3.4]} radius={0.05} smoothness={4} position={[0, -0.06, 0]} raycast={noRaycast}>
        <meshPhysicalMaterial color="#17123a" roughness={0.4} metalness={0.1} clearcoat={0.5} />
      </RoundedBox>
      {T >= 2 && <Line points={footprint} color={KOLOR.lime} lineWidth={2} transparent opacity={0.7} raycast={noRaycast} />}

      <Part id="rzad" anchor={[px(n - 1, n) + U * 0.2, U + 0.25, pz(0, n) + 0.2]}>
        <Kostki grupa="rzad" n={n} build={build} />
      </Part>
      <Part id="kwadrat" anchor={[px(n - 1, n) + 0.1, U + 0.25, pz(n - 1, n)]}>
        <Kostki grupa="kwadrat" n={n} build={build} />
      </Part>
      <Part id="szescian" anchor={[px(n - 1, n) + 0.1, n * U + 0.25, 0]}>
        <Kostki grupa="szescian" n={n} build={build} />
      </Part>

      {/* liczby przy krawędziach */}
      <Label position={[0, 0.02, front + 0.32]} size={20} color={KOLOR.sun}>
        {n}
      </Label>
      {T === 1 &&
        Array.from({ length: n }, (_, i) => (
          <Label key={i} position={[px(i, n), U + 0.22, pz(0, n)]} size={13} color={KOLOR.muted}>
            {i + 1}
          </Label>
        ))}
      {T >= 2 && (
        <Label position={[right + 0.3, 0.02, 0]} size={20} color={KOLOR.sun}>
          {n}
        </Label>
      )}
      {T === 3 && (
        <Label position={[right + 0.32, (n * U) / 2, front + 0.32]} size={20} color={KOLOR.sun}>
          {n}
        </Label>
      )}

      {/* licznik */}
      <Label position={[0, top + 0.6, 0]} size={28}>
        {T === 1 ? (
          <>
            <div>{n}</div>
            <div style={{ fontSize: 13, color: KOLOR.muted, marginTop: 4, fontFamily: "var(--font-body)" }}>{n === 1 ? "kostka" : n < 5 ? "kostki" : "kostek"} w rzędzie</div>
          </>
        ) : T === 2 ? (
          <>
            <div>
              {n} · {n} = {kw} = {n}
              {sup("2")}
            </div>
            <div style={{ fontSize: 13, color: KOLOR.muted, marginTop: 4, fontFamily: "var(--font-body)" }}>
              {n} {n === 1 ? "rząd" : n < 5 ? "rzędy" : "rzędów"} po {n} – „{n} do kwadratu”
            </div>
          </>
        ) : (
          <>
            <div>
              {n} · {n} · {n} = {sz} = {n}
              {sup("3")}
            </div>
            <div style={{ fontSize: 13, color: KOLOR.muted, marginTop: 4, fontFamily: "var(--font-body)" }}>
              {n} {n === 1 ? "warstwa" : n < 5 ? "warstwy" : "warstw"} po {kw} – „{n} do sześcianu”
            </div>
          </>
        )}
      </Label>
    </group>
  );
}

export default function KwadratISzescian() {
  return (
    <SceneCanvas camera={[3.3, 3.5, 5.3]} target={[0, 0.95, 0]} fov={40} minDistance={2} maxDistance={14} autoRotate={0.15} swing={0.2} focusDistance={3.2} maxPolarAngle={1.45}>
      <Model />
    </SceneCanvas>
  );
}
