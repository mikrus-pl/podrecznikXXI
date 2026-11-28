/**
 * Graniastosłup prosty czy ostrosłup? (3D) – bryła o podstawie n-kąta foremnego, z licznikami i rozkładaną siatką.
 *
 * Graniastosłup: dwie jednakowe podstawy (kolor podstaw) i n prostokątnych ścian bocznych.
 * Ostrosłup: jedna podstawa i n trójkątnych ścian bocznych, które spotykają się w czubku.
 * Szkielet (krawędzie i wierzchołki) widać na złożonej bryle – krawędzie podstaw jasne, krawędzie boczne limonkowe,
 * żeby dało się je liczyć kompletami: n + n + n albo n + n.
 * Siatka: graniastosłup rozwija się w pasek prostokątów z podstawami po przeciwnych stronach paska,
 * ostrosłup – w gwiazdę (podstawa w środku, trójkąty przy jej bokach).
 *
 * Elementy (id → YAML `parts`): podstawy, sciany-boczne, krawedzie, wierzcholki.
 * Stan (`controls` / `state` / `params`):
 *   n       – liczba boków podstawy, 3–8 (domyślnie 4)
 *   rodzaj  – "graniastoslup" | "ostroslup"
 *   rozloz  – 0–100: 0 = złożona bryła, 100 = płaska siatka na stole
 *   licz    – "brak" | "sciany" | "krawedzie" | "wierzcholki": który wiersz licznika podświetlić (krok przewodnika)
 *   euler   – true: pod licznikami sprawdzenie W + Ś − K = 2
 *   liczniki – false chowa tabelkę liczników (np. w scenie o samych siatkach)
 */
import { useMemo, useRef, useState, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { BufferGeometry, DoubleSide, Float32BufferAttribute, Vector3, type Group } from "three";
import { Part, PartMaterial, SceneCanvas, alignY, damp, smooth, useFitScale, useScene, useSceneValue, type Vec3 } from "../kit";
import { KOLOR, Label, noRaycast } from "./wspolne";

const R = 1.15; // promień okręgu opisanego na podstawie
const H = 1.9; // wysokość graniastosłupa
const HP = 2.3; // wysokość ostrosłupa
const INSET = 0.965; // ściany odrobinę mniejsze – widać linie cięcia siatki
const C_BASE = "#38e8ff";
const G_BASE = "#0a6f88";
const C_SIDE = "#8b6cff";
const G_SIDE = "#4630b4";
const C_EDGE = "#f4f2ff";
const C_VERT = "#ffcc33";
const BODY = "var(--font-body, 'Inter', system-ui, sans-serif)";
const NAZWY: Record<number, string> = { 3: "trójkątny", 4: "czworokątny", 5: "pięciokątny", 6: "sześciokątny", 7: "siedmiokątny", 8: "ośmiokątny" };

const num = (v: unknown, d: number) => {
  const x = typeof v === "number" ? v : Number(v);
  return Number.isFinite(x) ? x : d;
};
const bool = (v: unknown) => v === true || v === "true" || v === 1;

/** Wierzchołek k podstawy (bok 0 leży z przodu, równolegle do osi x). */
function baseVertex(n: number, k: number, y = 0): Vec3 {
  const a = -Math.PI / n + (2 * Math.PI * k) / n;
  return [R * Math.sin(a), y, R * Math.cos(a)];
}

/** Płaski wielokąt z listy wierzchołków (wachlarz trójkątów), zmniejszony względem środka o INSET. */
function polygon(points: Vec3[]): BufferGeometry {
  const c = points.reduce<Vec3>((s, p) => [s[0] + p[0] / points.length, s[1] + p[1] / points.length, s[2] + p[2] / points.length], [0, 0, 0]);
  const q = points.map((p) => [c[0] + (p[0] - c[0]) * INSET, c[1] + (p[1] - c[1]) * INSET, c[2] + (p[2] - c[2]) * INSET] as Vec3);
  const pos: number[] = [];
  for (let i = 1; i < q.length - 1; i++) pos.push(...q[0]!, ...q[i]!, ...q[i + 1]!);
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

function Sheet({ geo, color, glow }: { geo: BufferGeometry; color: string; glow: string }) {
  return (
    <mesh geometry={geo}>
      <PartMaterial color={color} glow={glow} baseGlow={0.12} roughness={0.5} side={DoubleSide} />
    </mesh>
  );
}

type Anim = RefObject<{ t: number }>;

/* ───────────────────────── graniastosłup: pasek prostokątów + dwie podstawy ───────────────────────── */

/** Kolejny prostokąt paska: zawias na pionowej krawędzi poprzedniego; `left` – ile jeszcze prostokątów dalej. */
function StripRect({ n, dir, left, anim, rect }: { n: number; dir: 1 | -1; left: number; anim: Anim; rect: BufferGeometry }) {
  const hinge = useRef<Group>(null);
  const s = 2 * R * Math.sin(Math.PI / n);
  const ext = (2 * Math.PI) / n;
  useFrame(() => {
    if (hinge.current) hinge.current.rotation.y = dir * ext * (1 - smooth(anim.current.t));
  });
  return (
    <group ref={hinge} position={[(dir * s) / 2, 0, 0]}>
      <group position={[(dir * s) / 2, 0, 0]}>
        <Part id="sciany-boczne">
          <Sheet geo={rect} color={C_SIDE} glow={G_SIDE} />
        </Part>
        {left > 0 && <StripRect n={n} dir={dir} left={left - 1} anim={anim} rect={rect} />}
      </group>
    </group>
  );
}

function PrismNet({ n, anim }: { n: number; anim: Anim }) {
  const s = 2 * R * Math.sin(Math.PI / n);
  const ap = R * Math.cos(Math.PI / n);
  const front = useRef<Group>(null);
  const top = useRef<Group>(null);
  const base = useMemo(() => polygon(Array.from({ length: n }, (_, k) => baseVertex(n, k))), [n]);
  const topGeo = useMemo(() => polygon(Array.from({ length: n }, (_, k) => baseVertex(n, k)).map(([x, y, z]) => [x, y, z - ap] as Vec3)), [n, ap]);
  const rect = useMemo(
    () =>
      polygon([
        [-s / 2, 0, 0],
        [s / 2, 0, 0],
        [s / 2, H, 0],
        [-s / 2, H, 0],
      ]),
    [s],
  );
  const right = Math.floor((n - 1) / 2) + ((n - 1) % 2);
  const leftCount = n - 1 - right;
  useFrame(() => {
    const t = smooth(anim.current.t);
    if (front.current) front.current.rotation.x = (t * Math.PI) / 2;
    if (top.current) top.current.rotation.x = (t * Math.PI) / 2;
  });
  return (
    <>
      <Part id="podstawy" anchor={[0, 0.02, 0]}>
        <Sheet geo={base} color={C_BASE} glow={G_BASE} />
      </Part>
      {/* przednia ściana kładzie się do przodu; reszta paska rozwija się w jej płaszczyźnie */}
      <group ref={front} position={[0, 0, ap]}>
        <Part id="sciany-boczne" anchor={[0, H / 2, 0.05]}>
          <Sheet geo={rect} color={C_SIDE} glow={G_SIDE} />
        </Part>
        {right > 0 && <StripRect n={n} dir={1} left={right - 1} anim={anim} rect={rect} />}
        {leftCount > 0 && <StripRect n={n} dir={-1} left={leftCount - 1} anim={anim} rect={rect} />}
        <group ref={top} position={[0, H, 0]}>
          <Part id="podstawy" anchor={[0, 0.05, -ap]}>
            <Sheet geo={topGeo} color={C_BASE} glow={G_BASE} />
          </Part>
        </group>
      </group>
    </>
  );
}

/* ───────────────────────── ostrosłup: gwiazda ───────────────────────── */

function PyramidFace({ n, i, anim, tri }: { n: number; i: number; anim: Anim; tri: BufferGeometry }) {
  const hinge = useRef<Group>(null);
  const ap = R * Math.cos(Math.PI / n);
  const beta = Math.atan2(ap, HP);
  useFrame(() => {
    const t = smooth(anim.current.t);
    if (hinge.current) hinge.current.rotation.x = -beta + (Math.PI / 2 + beta) * t;
  });
  return (
    <group rotation={[0, (2 * Math.PI * i) / n, 0]}>
      <group ref={hinge} position={[0, 0, ap]}>
        <Part id="sciany-boczne" anchor={i === 0 ? [0, 0.9, 0.05] : undefined}>
          <Sheet geo={tri} color={C_SIDE} glow={G_SIDE} />
        </Part>
      </group>
    </group>
  );
}

function PyramidNet({ n, anim }: { n: number; anim: Anim }) {
  const s = 2 * R * Math.sin(Math.PI / n);
  const ap = R * Math.cos(Math.PI / n);
  const L = Math.hypot(HP, ap);
  const base = useMemo(() => polygon(Array.from({ length: n }, (_, k) => baseVertex(n, k))), [n]);
  const tri = useMemo(
    () =>
      polygon([
        [-s / 2, 0, 0],
        [s / 2, 0, 0],
        [0, L, 0],
      ]),
    [s, L],
  );
  return (
    <>
      <Part id="podstawy" anchor={[0, 0.02, ap * 0.5]}>
        <Sheet geo={base} color={C_BASE} glow={G_BASE} />
      </Part>
      {Array.from({ length: n }, (_, i) => (
        <PyramidFace key={i} n={n} i={i} anim={anim} tri={tri} />
      ))}
    </>
  );
}

/* ───────────────────────── szkielet: krawędzie i wierzchołki złożonej bryły ───────────────────────── */

function Bar({ a, b, color, r = 0.032 }: { a: Vec3; b: Vec3; color: string; r?: number }) {
  const { pos, quat, len } = useMemo(() => {
    const va = new Vector3(...a);
    const vb = new Vector3(...b);
    const d = vb.clone().sub(va);
    return { pos: va.clone().add(vb).multiplyScalar(0.5), quat: alignY(d.clone().normalize()), len: d.length() };
  }, [a, b]);
  return (
    <mesh position={pos} quaternion={quat}>
      <cylinderGeometry args={[r, r, len, 10]} />
      <PartMaterial color={color} baseGlow={0.3} roughness={0.35} />
    </mesh>
  );
}

function Skeleton({ n, pyramid }: { n: number; pyramid: boolean }) {
  const bottom = useMemo(() => Array.from({ length: n }, (_, k) => baseVertex(n, k)), [n]);
  const topRing = useMemo(() => Array.from({ length: n }, (_, k) => baseVertex(n, k, H)), [n]);
  const apex: Vec3 = [0, HP, 0];
  const f = bottom[0]!;
  return (
    <>
      <Part id="krawedzie" anchor={pyramid ? [f[0] / 2, HP / 2, f[2] / 2] : [bottom[1]![0], H / 2, bottom[1]![2]]}>
        {bottom.map((p, k) => (
          <Bar key={`b${k}`} a={p} b={bottom[(k + 1) % n]!} color={C_EDGE} />
        ))}
        {!pyramid && topRing.map((p, k) => <Bar key={`t${k}`} a={p} b={topRing[(k + 1) % n]!} color={C_EDGE} />)}
        {bottom.map((p, k) => (
          <Bar key={`s${k}`} a={p} b={pyramid ? apex : topRing[k]!} color={KOLOR.lime} />
        ))}
      </Part>
      <Part id="wierzcholki" anchor={pyramid ? [0, HP + 0.08, 0] : [f[0], H + 0.08, f[2]]}>
        {bottom.map((p, k) => (
          <mesh key={`vb${k}`} position={p}>
            <sphereGeometry args={[0.075, 20, 14]} />
            <PartMaterial color={C_VERT} baseGlow={0.35} />
          </mesh>
        ))}
        {pyramid ? (
          <mesh position={apex}>
            <sphereGeometry args={[0.1, 20, 14]} />
            <PartMaterial color={C_VERT} baseGlow={0.45} />
          </mesh>
        ) : (
          topRing.map((p, k) => (
            <mesh key={`vt${k}`} position={p}>
              <sphereGeometry args={[0.075, 20, 14]} />
              <PartMaterial color={C_VERT} baseGlow={0.35} />
            </mesh>
          ))
        )}
      </Part>
    </>
  );
}

/* ───────────────────────── model ───────────────────────── */

function Model() {
  const scene = useScene();
  const n = Math.min(8, Math.max(3, Math.round(num(useSceneValue<unknown>("n", 4), 4))));
  const pyramid = useSceneValue<unknown>("rodzaj", "graniastoslup") === "ostroslup";
  const open = Math.min(1, Math.max(0, num(useSceneValue<unknown>("rozloz", 0), 0) / 100));
  const licz = String(useSceneValue<unknown>("licz", "brak"));
  const euler = bool(useSceneValue<unknown>("euler", false));
  const counters = useSceneValue<unknown>("liczniki", true) !== false;
  const compact = useThree((st) => st.size.width < 400);
  const fit = useFitScale(6.6, 10.2);

  const anim = useRef({ t: open });
  const root = useRef<Group>(null);
  const tag = useRef<Group>(null);
  const [folded, setFolded] = useState(open < 0.04);

  const s = 2 * R * Math.sin(Math.PI / n);
  const ap = R * Math.cos(Math.PI / n);
  const L = Math.hypot(HP, ap);

  useFrame((_, dt) => {
    const a = anim.current;
    a.t = scene.motion === 0 || Math.abs(a.t - open) < 1e-4 ? open : damp(a.t, open, dt, 4.5);
    const isFolded = a.t < 0.04;
    if (isFolded !== folded) setFolded(isFolded);
    const t = smooth(a.t);
    // rozłożona siatka jest większa niż bryła – zmniejszamy ją i przesuwamy tak, żeby jej środek był w kadrze
    // (bez tabelki liczników jest więcej miejsca – siatka może być większa i stać bliżej środka kadru)
    const room = counters ? 5.3 : 6.3;
    const depth = pyramid ? 2 * (ap + L) : 2 * R + 2 * ap + H;
    const kFlat = room / Math.max(pyramid ? depth : n * s, depth * 0.9);
    const k = 1.22 + (Math.min(1.22, kFlat) - 1.22) * t;
    const shift = counters ? 0 : 0.75;
    const g = root.current;
    if (g) {
      g.scale.setScalar(k);
      g.position.set(0, 0, (pyramid ? 0 : -(ap + H / 2) * t * k) + shift);
    }
    // nazwa bryły: nad złożoną bryłą, a po rozłożeniu – za siatką (nie zasłania jej)
    tag.current?.position.set(0, (pyramid ? HP : H) * 1.22 * (1 - t) + 0.5, shift - t * ((depth / 2) * k + 0.45));
  });

  const sel = scene.active ?? scene.focus;
  const hi = sel === "podstawy" || sel === "sciany-boczne" ? "sciany" : sel === "krawedzie" || sel === "wierzcholki" ? sel : licz;
  const faces = pyramid ? n + 1 : n + 2;
  const edges = pyramid ? 2 * n : 3 * n;
  const verts = pyramid ? n + 1 : 2 * n;
  const rowStyle = (id: string) =>
    ({ opacity: hi !== "brak" && hi !== id ? 0.32 : 1, transition: "opacity 0.3s", display: "flex", gap: 10, justifyContent: "space-between" }) as const;

  return (
    <group scale={fit}>
      <group ref={root}>
        {pyramid ? <PyramidNet key={`o${n}`} n={n} anim={anim} /> : <PrismNet key={`g${n}`} n={n} anim={anim} />}
        {folded && <Skeleton key={`s${n}${pyramid ? "o" : "g"}`} n={n} pyramid={pyramid} />}
      </group>

      <group ref={tag}>
        <Label position={[0, 0, 0]} size={13.5} style={{ fontFamily: BODY, fontWeight: 700 }}>
          {pyramid ? "ostrosłup" : "graniastosłup"} {NAZWY[n]}
        </Label>
      </group>

      {counters && (
        <Label position={[0, -0.1, compact ? 4.1 : 3.6]} size={13}>
          <div
            style={{
              fontFamily: BODY,
              fontWeight: 600,
              fontSize: compact ? 11.5 : 13,
              lineHeight: compact ? 1.3 : 1.4,
              textAlign: "left",
              padding: compact ? "4px 8px 5px" : "6px 11px 7px",
              borderRadius: 11,
              background: "rgba(10,8,30,0.82)",
              border: "1px solid rgba(255,255,255,0.16)",
              textShadow: "none",
              minWidth: compact ? 148 : 168,
            }}
          >
            <div style={rowStyle("sciany")}>
              <span>ściany</span>
              <span>
                <b style={{ color: C_BASE }}>{pyramid ? 1 : 2}</b> + <b style={{ color: "#b3a1ff" }}>{n}</b> = <b>{faces}</b>
              </span>
            </div>
            <div style={rowStyle("krawedzie")}>
              <span>krawędzie</span>
              <span>
                {pyramid ? (
                  <>
                    {n} + <b style={{ color: KOLOR.lime }}>{n}</b>
                  </>
                ) : (
                  <>
                    {n} + {n} + <b style={{ color: KOLOR.lime }}>{n}</b>
                  </>
                )}{" "}
                = <b>{edges}</b>
              </span>
            </div>
            <div style={rowStyle("wierzcholki")}>
              <span>wierzchołki</span>
              <span>
                <b style={{ color: C_VERT }}>
                  {n} + {pyramid ? 1 : n}
                </b>{" "}
                = <b>{verts}</b>
              </span>
            </div>
            {euler && (
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.22)", marginTop: 4, paddingTop: 3, color: KOLOR.lime, fontWeight: 700 }}>
                W + Ś − K = {verts} + {faces} − {edges} = {verts + faces - edges}
              </div>
            )}
          </div>
        </Label>
      )}

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, 0.4]} raycast={noRaycast}>
        <circleGeometry args={[5.2, 64]} />
        <meshBasicMaterial color="#1b1646" transparent opacity={0.55} depthWrite={false} />
      </mesh>
    </group>
  );
}

export default function GraniastoslupCzyOstroslup() {
  return (
    <SceneCanvas camera={[3.4, 5.6, 8.4]} target={[0, 0.9, 0.9]} fov={40} minDistance={3.5} maxDistance={22} autoRotate={0.16} swing={0.3} focusDistance={8.6} maxPolarAngle={1.45}>
      <Model />
    </SceneCanvas>
  );
}
