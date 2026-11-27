/**
 * Porównywanie liczb — wieże klocków.
 *
 * Dwie liczby (do 999), każda zbudowana z trzech wież: płytek-setek, słupków-dziesiątek i kostek-jedności.
 * Wysokość wieży = cyfra danego rzędu. Porównujemy od najwyższego rzędu: najpierw wieże setek, a gdy są równe —
 * wieże dziesiątek, potem jedności. Między liczbami stoi znak <, > albo =.
 *
 * Elementy (id → YAML `parts`): setki, dziesiatki, jednosci (wieże obu liczb), znak.
 * Stan: a, b (porównywane liczby 0–999), porownaj (animacja „krok po kroku” od setek do jedności).
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { QuadraticBezierLine, RoundedBox } from "@react-three/drei";
import { MathUtils, type Group, type Mesh, type MeshBasicMaterial } from "three";
import { Part, PartMaterial, SceneCanvas, useScene, useSceneValue, type Vec3 } from "../kit";
import { KOLOR, Label, RZEDY, bounceOut, gridTexture, noRaycast, useFitScale, useGridBox } from "./wspolne";

const U = 0.22;
type Place = 0 | 1 | 2; // jedności, dziesiątki, setki
const DIMS: Record<Place, Vec3> = { 0: [U, U, U], 1: [U, U, 10 * U], 2: [10 * U, U, 10 * U] };
/** środek wieży danego rzędu względem środka grupy liczby */
const OFF: Record<Place, number> = { 2: -1.05, 1: 0.55, 0: 1.15 };
const GROUP_X = { a: -2.3, b: 3.2 } as const;
/** id elementów (wieże obu liczb danego rzędu) — zapisane wprost, żeby walidator treści je widział */
const PART_ID: Record<Place, string> = { 0: "jednosci", 1: "dziesiatki", 2: "setki" };
const SIGN_X = (GROUP_X.a + 1.26 + GROUP_X.b - 2.15) / 2;
const PH = 1.25; // czas porównania jednego rzędu (s)

const towerX = (who: "a" | "b", p: Place) => GROUP_X[who] + OFF[p];
const towerTop = (n: number) => Math.max(n, 0) * U;
const digitsOf = (n: number): [number, number, number] => [n % 10, Math.floor(n / 10) % 10, Math.floor(n / 100) % 10];

function Item({ p, k, x }: { p: Place; k: number; x: number }) {
  const ref = useRef<Group>(null);
  const t = useRef(0);
  const scene = useScene();
  const geo = useGridBox(DIMS[p][0], DIMS[p][1], DIMS[p][2], U);
  const tex = useMemo(() => gridTexture(), []);
  useFrame((_, dt) => {
    t.current += dt;
    const g = ref.current;
    if (!g) return;
    const drop = scene.motion ? (1 - bounceOut((t.current - k * 0.04) / 0.6)) * 1.6 : 0;
    g.position.set(x, U / 2 + k * U + drop, 0);
  });
  return (
    <group ref={ref} position={[x, U / 2 + k * U + 1.6, 0]}>
      <mesh geometry={geo}>
        <PartMaterial color={RZEDY[p].kolor} map={tex} baseGlow={0.1} roughness={0.38} />
      </mesh>
    </group>
  );
}

/** Szklana „miarka” wokół wieży — podświetla wieże porównywane w danej chwili. */
function Glass({ x, p, on, win }: { x: number; p: Place; on: boolean; win: boolean }) {
  const mesh = useRef<Mesh>(null);
  const mat = useRef<MeshBasicMaterial>(null);
  const [w, , d] = DIMS[p];
  const H = 9 * U + 0.15;
  useFrame((_, dt) => {
    if (!mat.current || !mesh.current) return;
    const target = on ? (win ? 0.22 : 0.12) : 0;
    mat.current.opacity = MathUtils.damp(mat.current.opacity, target, 8, dt);
    mesh.current.visible = mat.current.opacity > 0.005;
  });
  return (
    <mesh ref={mesh} position={[x, H / 2, 0]} raycast={noRaycast}>
      <boxGeometry args={[w + 0.16, H, d + 0.16]} />
      <meshBasicMaterial ref={mat} color={RZEDY[p].kolor} transparent opacity={0} depthWrite={false} />
    </mesh>
  );
}

type Sign = "<" | ">" | "=" | "?";

/** Znak porównania z dwóch zaokrąglonych belek — płynnie zmienia się między <, > i =. */
function SignModel({ sign }: { sign: Sign }) {
  const b1 = useRef<Mesh>(null);
  const b2 = useRef<Mesh>(null);
  const L = 1.0;
  const th = 0.5;
  const poses = useMemo(() => {
    const cy = (L / 2) * Math.sin(th);
    const lt: [number, number, number][] = [
      [0, cy, th],
      [0, -cy, -th],
    ];
    const gt: [number, number, number][] = [
      [0, cy, -th],
      [0, -cy, th],
    ];
    const eq: [number, number, number][] = [
      [0, 0.2, 0],
      [0, -0.2, 0],
    ];
    return { "<": lt, ">": gt, "=": eq, "?": eq };
  }, []);
  useFrame((_, dt) => {
    [b1, b2].forEach((r, i) => {
      const m = r.current;
      if (!m) return;
      const [x, y, a] = poses[sign][i]!;
      m.position.x = MathUtils.damp(m.position.x, x, 7, dt);
      m.position.y = MathUtils.damp(m.position.y, y, 7, dt);
      m.rotation.z = MathUtils.damp(m.rotation.z, a - Math.PI / 2, 7, dt);
      const s = MathUtils.damp(m.scale.x, sign === "?" ? 0.55 : 1, 7, dt);
      m.scale.set(s, s, s);
    });
  });
  const color = sign === "=" ? KOLOR.mint : sign === "?" ? "#6a6496" : KOLOR.lime;
  return (
    <group>
      {[b1, b2].map((r, i) => (
        <mesh key={i} ref={r} rotation={[0, 0, -Math.PI / 2]}>
          <capsuleGeometry args={[0.09, L, 8, 20]} />
          <PartMaterial color={color} baseGlow={0.45} roughness={0.2} clearcoat={1} />
        </mesh>
      ))}
    </group>
  );
}

function NumberTag({ who, n, hi }: { who: "a" | "b"; n: number; hi: Place | null }) {
  const scene = useScene();
  const sel = RZEDY.findIndex((r) => r.id === (scene.active ?? scene.focus));
  const d = digitsOf(n);
  const lead = n >= 100 ? -1 : n >= 10 ? 2 : 1; // pierwsza „zerowa” pozycja z przodu
  return (
    <Label position={[GROUP_X[who] - 0.45, 2.75, 0]}>
      <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: 2 }}>
        {([2, 1, 0] as Place[]).map((p) => {
          const ghost = p >= lead && lead >= 0 && !(p === 0);
          const focus = hi === p || sel === p;
          const dim = (hi !== null && hi !== p) || (sel >= 0 && sel !== p);
          return (
            <span
              key={p}
              style={{
                color: RZEDY[p].kolor,
                opacity: ghost ? 0.22 : dim ? 0.35 : 1,
                display: "inline-block",
                transform: focus ? "translateY(-6px) scale(1.2)" : undefined,
                transition: "opacity .3s, transform .3s",
              }}
            >
              {d[p]}
            </span>
          );
        })}
      </div>
    </Label>
  );
}

const SLOWA: Record<Exclude<Sign, "?">, string> = { "<": "jest mniejsza od", ">": "jest większa od", "=": "jest równa" };

function Towers() {
  const scene = useScene();
  const a = Math.min(999, Math.max(0, Math.round(Number(useSceneValue("a", 347)) || 0)));
  const b = Math.min(999, Math.max(0, Math.round(Number(useSceneValue("b", 352)) || 0)));
  const porownaj = !!useSceneValue("porownaj", false);
  const da = digitsOf(a);
  const db = digitsOf(b);
  // pierwszy rząd od lewej (setki → jedności), w którym cyfry się różnią
  const decide: Place | null = ([2, 1, 0] as Place[]).find((p) => da[p] !== db[p]) ?? null;
  const result: Exclude<Sign, "?"> = a < b ? "<" : a > b ? ">" : "=";
  const stopIdx = decide === null ? 2 : 2 - decide;

  const time = useRef(0);
  const scan = useRef<number | null>(null);
  const [phase, setPhase] = useState(3);
  const phaseRef = useRef(3);
  useEffect(() => {
    if (porownaj && scene.motion) {
      scan.current = time.current + 0.5;
      phaseRef.current = -1;
      setPhase(-1);
    } else {
      scan.current = null;
      phaseRef.current = 3;
      setPhase(3);
    }
  }, [porownaj, a, b, scene.motion]);

  useFrame((_, dt) => {
    time.current += Math.min(dt, 0.05);
    if (scan.current === null) return;
    const i = Math.floor((time.current - scan.current) / PH);
    const ph = i < 0 ? -1 : i > stopIdx ? 3 : i;
    if (ph !== phaseRef.current) {
      phaseRef.current = ph;
      setPhase(ph);
    }
    if (ph === 3) scan.current = null;
  });

  const current: Place | null = phase >= 0 && phase <= 2 ? ((2 - phase) as Place) : null;
  const sign: Sign = phase === 3 ? result : "?";
  const fit = useFitScale(10, 8.6);
  const arcColor = current !== null ? RZEDY[current].kolor : "#fff";

  return (
    <group scale={fit}>
      <RoundedBox args={[10.2, 0.14, 3.0]} radius={0.06} smoothness={4} position={[(GROUP_X.a + GROUP_X.b) / 2 - 0.45, -0.07, 0]} raycast={noRaycast}>
        <meshPhysicalMaterial color="#17123a" roughness={0.35} metalness={0.15} clearcoat={0.6} />
      </RoundedBox>
      {([2, 1, 0] as Place[]).map((p) => (
        <Part key={p} id={PART_ID[p]} anchor={[(towerX("a", p) + towerX("b", p)) / 2, 2.3, 0.6]}>
          {(["a", "b"] as const).map((who) => {
            const n = (who === "a" ? da : db)[p];
            const x = towerX(who, p);
            const other = (who === "a" ? db : da)[p];
            return (
              <group key={who}>
                {/* podstawka wieży — klikalna także wtedy, gdy wieża jest pusta */}
                <mesh position={[x, 0.01, 0]}>
                  <boxGeometry args={[DIMS[p][0] + 0.2, 0.02, DIMS[p][2] + 0.2]} />
                  <PartMaterial color={RZEDY[p].kolor} opacity={0.25} baseGlow={0.2} />
                </mesh>
                {Array.from({ length: n }, (_, k) => (
                  <Item key={k} p={p} k={k} x={x} />
                ))}
                <Glass x={x} p={p} on={current === p || (phase === 3 && decide === p)} win={n > other} />
              </group>
            );
          })}
        </Part>
      ))}
      {current !== null && (
        <>
          <QuadraticBezierLine
            start={[towerX("a", current), towerTop(da[current]) + 0.12, 0]}
            end={[towerX("b", current), towerTop(db[current]) + 0.12, 0]}
            mid={[SIGN_X, Math.max(towerTop(da[current]), towerTop(db[current])) + 1.0, 0]}
            color={arcColor}
            lineWidth={3}
            dashed
            dashScale={8}
            raycast={noRaycast}
          />
          <Label position={[SIGN_X, Math.max(towerTop(da[current]), towerTop(db[current])) + 0.75, 0]} size={17}>
            <span style={{ padding: "4px 11px", borderRadius: 999, background: "rgba(10,8,30,0.75)", border: `1px solid ${arcColor}` }}>
              {RZEDY[current].nazwa}: {da[current]} {da[current] === db[current] ? "=" : da[current] < db[current] ? "<" : ">"} {db[current]}
              {da[current] === db[current] && current > 0 ? " → dalej" : ""}
            </span>
          </Label>
        </>
      )}
      <Part id="znak" anchor={[SIGN_X, 1.75, 0.3]} position={[SIGN_X, 1.05, 0.4]}>
        <SignModel sign={sign} />
      </Part>
      <NumberTag who="a" n={a} hi={current} />
      <NumberTag who="b" n={b} hi={current} />
      <Label position={[SIGN_X, -0.55, 1.6]} size={15} opacity={phase === 3 ? 1 : 0}>
        <span style={{ fontFamily: "var(--font-body)", fontWeight: 600 }}>
          <b style={{ color: KOLOR.lime }}>
            {a} {result} {b}
          </b>
          <span style={{ color: KOLOR.muted }}>
            {" "}
            — {a} {SLOWA[result]} {b}
          </span>
        </span>
      </Label>
    </group>
  );
}

export default function WiezeKlockow() {
  return (
    <SceneCanvas camera={[0.6, 4.4, 8.0]} target={[0.3, 0.9, 0]} fov={40} minDistance={2.5} maxDistance={18} autoRotate={0.18} swing={0.28} focusDistance={4.2} maxPolarAngle={1.45}>
      <Towers />
    </SceneCanvas>
  );
}
