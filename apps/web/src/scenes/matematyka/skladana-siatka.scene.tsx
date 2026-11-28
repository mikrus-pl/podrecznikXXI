/**
 * Składana siatka – sześcian (11 siatek i 3 pułapki) oraz prostopadłościan a × b × c.
 *
 * Siatka leży na stole. Suwak „złóż” podnosi ściany na zawiasach: najpierw sąsiadów dna, potem kolejne ściany
 * (tak jak w metodzie „dna i ścianek”). Kliknięcie kwadratu robi z niego nowe dno. W pułapkach dwie ściany lądują
 * w tym samym miejscu (różowa nakładka), a tam, gdzie ściany zabrakło, zostaje różowa ramka – dziura.
 *
 * Elementy (id → YAML `parts`): dno, sciany, zgiecia, sklejenie, kolizja.
 * Wartości z `controls` / `state` / `params`:
 *   bryla   – "szescian" | "prostopadloscian" (domyślnie szescian)
 *   numer   – numer siatki sześcianu 1–11 (1 = krzyż; 1–6 typ 1–4–1, 7–9 typ 1–3–2, 10 schodki 2–2–2, 11 układ 3–3)
 *   pulapka – "brak" | "pasek" (1×6) | "blok" (2×3) | "wieczka" (oba po jednej stronie paska); nadpisuje `numer`
 *   a, b, c – wymiary prostopadłościanu w cm (domyślnie 6, 4, 2); blad – pomyłka Igora (ściany boczne obrócone)
 *   zloz    – 0–100 (% złożenia)
 *   kolory  – "jeden" | "pary" (pary ścian przeciwległych w tym samym kolorze)
 *   napisy  – "brak" | "litery" (A–F) | "liczby" (1–6) | "oczka" (kostka do gry) | "nazwy" (DÓŁ, TYŁ… z wymiarami)
 *   oczka   – napis "2,3,1,4,6,5": liczby/oczka na kolejnych polach (domyślnie: pary dają sumę 7)
 *   dno     – numer pola (od 0), które jest dnem; bez niego scena wybiera najwygodniejsze
 *   para    – 0–7: która para krawędzi do sklejenia jest podświetlona (0 = żadna)
 *   zgiecia – czy rysować linie zgięć (domyślnie true)
 *   podpis  – czy pokazywać podpis z typem siatki / wymiarami (domyślnie true)
 */
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { CanvasTexture, Quaternion, SRGBColorSpace, Vector3, type Group, type MeshBasicMaterial } from "three";
import { Part, PartMaterial, SceneCanvas, damp, useScene, useSceneValue } from "../kit";
import { CUBE_NETS, TRAPS, cuboidNet, fold, hingeAxis, type Edge, type Rect } from "./skladana-siatka-wspolne";
import { KOLOR, Label, noRaycast, smoothstep } from "./wspolne";

const PAPER = "#dfe2fb";
const PAIR_COLORS = [KOLOR.cyan, "#b48cff", KOLOR.sun];
const CLASH = KOLOR.pink;
const INK = "rgba(24, 22, 52, 0.9)";
const FONT = `"Unbounded", "Inter", system-ui, sans-serif`;

const PILL: CSSProperties = {
  pointerEvents: "none",
  userSelect: "none",
  whiteSpace: "nowrap",
  font: `600 12px "Inter", system-ui, sans-serif`,
  color: KOLOR.text,
  background: "rgba(9, 8, 26, 0.72)",
  border: "1px solid rgba(255,255,255,0.18)",
  borderRadius: 999,
  padding: "3px 10px",
};

const num = (v: unknown, d: number) => {
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? n : d;
};
const bool = (v: unknown) => v === true || v === "true" || v === 1;
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/* ───────────────────────── napisy na ścianach (tekstury) ───────────────────────── */

const PIPS: Record<number, [number, number][]> = {
  1: [[0, 0]],
  2: [[-1, -1], [1, 1]],
  3: [[-1, -1], [0, 0], [1, 1]],
  4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
  6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
};

const texCache = new Map<string, CanvasTexture>();

/** Napis albo oczka kostki na przezroczystym tle; `aspect` = szerokość : wysokość ściany. */
function faceTexture(kind: "tekst" | "oczka", value: string, aspect: number, sub = ""): CanvasTexture {
  const k = `${kind}|${value}|${aspect.toFixed(3)}|${sub}`;
  const hit = texCache.get(k);
  if (hit) return hit;
  const W = aspect >= 1 ? 320 : Math.round(320 * aspect);
  const H = aspect >= 1 ? Math.round(320 / aspect) : 320;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, W, H);
  g.fillStyle = INK;
  const m = Math.min(W, H);
  if (kind === "oczka") {
    const r = m * 0.085;
    const d = m * 0.25;
    for (const [px, py] of PIPS[Number(value)] ?? []) {
      g.beginPath();
      g.arc(W / 2 + px * d, H / 2 + py * d, r, 0, Math.PI * 2);
      g.fill();
    }
  } else {
    g.textAlign = "center";
    g.textBaseline = "middle";
    const long = value.length > 1;
    let size = long ? Math.min(H * 0.34, (W * 0.8) / (value.length * 0.72)) : m * 0.5;
    g.font = `700 ${size}px ${FONT}`;
    g.fillText(value, W / 2, sub ? H / 2 - size * 0.42 : H / 2 + size * 0.04);
    if (sub) {
      size = Math.min(size * 0.62, (W * 0.84) / (sub.length * 0.6));
      g.font = `500 ${size}px ${FONT}`;
      g.fillText(sub, W / 2, H / 2 + size * 0.95);
    }
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  texCache.set(k, t);
  return t;
}

/* ───────────────────────── scena ───────────────────────── */

interface NetInfo {
  key: string;
  faces: Rect[];
  root?: number;
  cube: boolean;
  caption: string;
}

function useNet(): NetInfo {
  const bryla = String(useSceneValue<unknown>("bryla", "szescian"));
  const numer = Math.round(num(useSceneValue<unknown>("numer", 1), 1));
  const pulapka = String(useSceneValue<unknown>("pulapka", "brak"));
  const a = num(useSceneValue<unknown>("a", 6), 6);
  const b = num(useSceneValue<unknown>("b", 4), 4);
  const c = num(useSceneValue<unknown>("c", 2), 2);
  const blad = bool(useSceneValue<unknown>("blad", false));
  return useMemo(() => {
    if (bryla === "prostopadloscian") {
      const wym = `${a} cm × ${b} cm × ${c} cm`;
      return { key: `p|${a}|${b}|${c}|${blad}`, faces: cuboidNet(a, b, c, blad), root: 0, cube: false, caption: blad ? `${wym} – ściany boczne nie pasują` : wym };
    }
    const trap = TRAPS[pulapka];
    if (trap) return { key: `t|${pulapka}`, faces: trap.faces, root: trap.root, cube: true, caption: "to nie jest siatka sześcianu" };
    const i = Math.min(CUBE_NETS.length, Math.max(1, numer)) - 1;
    const n = CUBE_NETS[i]!;
    return { key: `s|${i}`, faces: n.faces, root: n.root, cube: true, caption: `siatka ${i + 1} z 11 · typ ${n.typ}` };
  }, [bryla, numer, pulapka, a, b, c, blad]);
}

const EDGE_POS = (r: Rect, e: Edge): { pos: [number, number, number]; len: number; alongX: boolean } => {
  if (e === 0) return { pos: [0, 0, r.h / 2], len: r.w, alongX: true };
  if (e === 1) return { pos: [r.w / 2, 0, 0], len: r.h, alongX: false };
  if (e === 2) return { pos: [0, 0, -r.h / 2], len: r.w, alongX: true };
  return { pos: [-r.w / 2, 0, 0], len: r.h, alongX: false };
};

function Model() {
  const scene = useScene();
  const net = useNet();
  const zloz = num(useSceneValue<unknown>("zloz", 0), 0);
  const kolory = String(useSceneValue<unknown>("kolory", "jeden"));
  const napisy = String(useSceneValue<unknown>("napisy", net.cube ? "brak" : "nazwy"));
  const oczkaRaw = String(useSceneValue<unknown>("oczka", ""));
  const dnoParam = Math.round(num(useSceneValue<unknown>("dno", -1), -1));
  const para = Math.round(num(useSceneValue<unknown>("para", 0), 0));
  const showHinges = bool(useSceneValue<unknown>("zgiecia", true));
  const showCaption = bool(useSceneValue<unknown>("podpis", true));

  // dno wybrane kliknięciem – do zmiany siatki albo kroku
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => setPicked(null), [net.key, scene.step, dnoParam]);
  const rootWanted = picked ?? (dnoParam >= 0 ? dnoParam : net.root);

  const F = useMemo(() => fold(net.faces, rootWanted), [net, rootWanted]);
  const { faces } = net;
  const n = faces.length;

  // kadr: siatka na płasko wyśrodkowana, po złożeniu – bryła na środku
  const box = useMemo(() => {
    const x0 = Math.min(...faces.map((f) => f.x));
    const x1 = Math.max(...faces.map((f) => f.x + f.w));
    const y0 = Math.min(...faces.map((f) => f.y));
    const y1 = Math.max(...faces.map((f) => f.y + f.h));
    const W = x1 - x0;
    const H = y1 - y0;
    return { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, K: Math.min(1.1, 4.3 / Math.max(W, H * 1.12)) };
  }, [faces]);
  const K = box.K;
  // złożona bryła jest dużo mniejsza od rozłożonej siatki – przy składaniu powiększamy model, żeby wypełniał kadr
  const grow = useMemo(() => {
    const big = Math.max(...faces.map((f) => Math.max(f.w, f.h)));
    return Math.min(1.7, Math.max(1, 2.5 / (big * box.K)));
  }, [faces, box.K]);
  const TH = 0.045 / K; // grubość kartonu
  const GAP = 0.05 / K; // szczelina między ścianami
  const root = faces[F.root]!;
  const rcx = root.x + root.w / 2;
  const rcy = root.y + root.h / 2;

  // liczby / oczka na polach: domyślnie pary przeciwległe dają 7
  const values = useMemo(() => {
    const given = oczkaRaw
      .split(",")
      .map((s) => Number(s.trim()))
      .filter((v) => v >= 1 && v <= 6);
    if (given.length === n) return given;
    if (!F.ok) return faces.map((_, i) => i + 1);
    const out: number[] = [];
    const first = new Map<number, number>();
    let low = 1;
    for (let i = 0; i < n; i++) {
      const p = F.pair[i]!;
      if (first.has(p)) out[i] = 7 - first.get(p)!;
      else {
        first.set(p, low);
        out[i] = low++;
      }
    }
    return out;
  }, [oczkaRaw, n, F, faces]);

  // które ściany nachodzą na inne (obie z pary)
  const clashing = useMemo(
    () => faces.map((_, i) => faces.some((__, j) => j !== i && F.center[i]!.distanceTo(F.center[j]!) < 1e-3)),
    [faces, F],
  );

  const hingeRefs = useRef<(Group | null)[]>([]);
  const tintRefs = useRef<(MeshBasicMaterial | null)[]>([]);
  const wrapper = useRef<Group>(null);
  const outer = useRef<Group>(null);
  const T = useRef(clamp01(zloz / 100));
  const [closed, setClosed] = useState(T.current > 0.86);
  /** ile poziomów drzewa zawiasów jest już w pełni zgiętych – od tego zależy, które krawędzie już się zetknęły */
  const [stage, setStage] = useState(() => Math.floor(T.current * F.maxDepth + 1e-3));

  useFrame((_, dt) => {
    const target = clamp01(zloz / 100);
    const cur = T.current;
    T.current = !scene.motion || Math.abs(cur - target) < 5e-4 ? target : damp(cur, target, Math.min(dt, 0.05), 5);
    const t = T.current;
    for (let i = 0; i < n; i++) {
      const h = F.hinge[i];
      const g = hingeRefs.current[i];
      if (!h || !g) continue;
      const local = clamp01(t * F.maxDepth - (F.depth[i]! - 1));
      // ściana, która trafiłaby w zajęte miejsce, zatrzymuje się tuż nad nim – widać podwójną warstwę
      const max = Math.PI / 2 - F.clash[i]! * 0.14;
      const ang = max * smoothstep(local);
      const { axis, sign } = hingeAxis(h.side);
      if (axis === "x") g.rotation.set(sign * ang, 0, 0);
      else g.rotation.set(0, 0, sign * ang);
    }
    const s = smoothstep(t);
    // rozłożoną siatkę odsuwamy odrobinę w głąb – w perspektywie bliższy brzeg uciekałby z kadru
    wrapper.current?.position.set(-(box.cx + (rcx - box.cx) * s), TH / 2, box.cy + (rcy - box.cy) * s - (0.35 / K) * (1 - s));
    outer.current?.scale.setScalar(K * (1 + (grow - 1) * s));
    const tint = 0.62 * clamp01((t - 0.5) / 0.4);
    for (let i = 0; i < n; i++) {
      const m = tintRefs.current[i];
      if (m) m.opacity = clashing[i] ? tint : 0;
    }
    const c = t > 0.86;
    if (c !== closed) setClosed(c);
    const st = Math.floor(t * F.maxDepth + 1e-3);
    if (st !== stage) setStage(st);
  });

  const glue = para >= 1 && para <= F.glue.length ? F.glue[para - 1]! : null;
  // gdy obie krawędzie już się zetknęły, wystarczy jeden podpis długości
  const glueJoined = glue ? stage >= Math.max(F.depth[glue.a.face]!, F.depth[glue.b.face]!) : false;
  const firstWall = faces.findIndex((_, i) => i !== F.root);
  const firstHinged = F.hinge.findIndex((h) => h !== null);
  const firstClash = clashing.findIndex(Boolean);

  const faceLabel = (i: number): { kind: "tekst" | "oczka"; value: string; sub?: string } | null => {
    if (napisy === "litery") return { kind: "tekst", value: "ABCDEF"[i] ?? "" };
    if (napisy === "liczby") return { kind: "tekst", value: String(values[i]) };
    if (napisy === "oczka") return { kind: "oczka", value: String(values[i]) };
    if (napisy === "nazwy" && faces[i]!.name) return { kind: "tekst", value: faces[i]!.name!, sub: `${faces[i]!.w} × ${faces[i]!.h}` };
    return null;
  };

  const renderFace = (i: number): ReactNode => {
    const f = faces[i]!;
    const isRoot = i === F.root;
    const color = kolory === "pary" && F.pair[i]! >= 0 ? PAIR_COLORS[F.pair[i]! % 3]! : PAPER;
    const lab = faceLabel(i);
    const turn = F.outerTurn[i]!;
    const odd = turn % 2 === 1;
    const w = f.w - GAP;
    const h = f.h - GAP;
    const glueEdges: Edge[] = [];
    if (glue?.a.face === i) glueEdges.push(glue.a.edge);
    if (glue?.b.face === i) glueEdges.push(glue.b.edge);
    const onClick = (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation(); // wybór dna nie przełącza widżetu w tryb „Odkrywaj”
      if (e.delta > 6 || isRoot) return;
      setPicked(i);
    };
    const body = (
      <>
        <Part id={isRoot ? "dno" : "sciany"} anchor={isRoot || i === firstWall ? [0, TH, 0] : undefined}>
          <mesh onClick={onClick}>
            <boxGeometry args={[w, TH, h]} />
            <PartMaterial color={color} roughness={0.55} baseGlow={kolory === "pary" ? 0.12 : 0.05} />
          </mesh>
        </Part>
        {/* nakładka kolizji – po obu stronach kartonu */}
        {clashing[i] && (
          <Part id="kolizja" anchor={i === firstClash ? [0, TH, 0] : undefined}>
            <mesh raycast={noRaycast}>
              <boxGeometry args={[w + 0.01 / K, TH + 0.012 / K, h + 0.01 / K]} />
              <meshBasicMaterial
                ref={(m) => {
                  tintRefs.current[i] = m;
                }}
                color={CLASH}
                transparent
                opacity={0}
                depthWrite={false}
                toneMapped={false}
              />
            </mesh>
          </Part>
        )}
        {lab && (
          <>
            <mesh position={[0, TH / 2 + 0.004 / K, 0]} rotation-x={-Math.PI / 2} raycast={noRaycast}>
              <planeGeometry args={[w, h]} />
              <meshBasicMaterial map={faceTexture(lab.kind, lab.value, f.w / f.h, lab.sub)} transparent depthWrite={false} toneMapped={false} />
            </mesh>
            <group rotation-y={(turn * Math.PI) / 2}>
              <mesh position={[0, -TH / 2 - 0.004 / K, 0]} rotation-x={Math.PI / 2} raycast={noRaycast}>
                <planeGeometry args={odd ? [h, w] : [w, h]} />
                <meshBasicMaterial
                  map={faceTexture(lab.kind, lab.value, odd ? f.h / f.w : f.w / f.h, lab.sub)}
                  transparent
                  depthWrite={false}
                  toneMapped={false}
                />
              </mesh>
            </group>
          </>
        )}
        {/* ramka dna */}
        {isRoot &&
          ([0, 1, 2, 3] as Edge[]).map((e) => {
            const ep = EDGE_POS(f, e);
            const t = 0.05 / K;
            return (
              <mesh key={e} position={[ep.pos[0] * (1 - t / f.w), TH / 2 + 0.006 / K, ep.pos[2] * (1 - t / f.h)]} raycast={noRaycast}>
                <boxGeometry args={ep.alongX ? [ep.len - GAP, 0.012 / K, t] : [t, 0.012 / K, ep.len - GAP]} />
                <meshBasicMaterial color={KOLOR.lime} toneMapped={false} />
              </mesh>
            );
          })}
        {/* krawędzie do sklejenia */}
        {glueEdges.map((e) => {
          const ep = EDGE_POS(f, e);
          const t = 0.085 / K;
          return (
            <Part key={`g${e}`} id="sklejenie" anchor={glue?.a.face === i ? [ep.pos[0], TH, ep.pos[2]] : undefined} position={ep.pos}>
              <mesh raycast={noRaycast}>
                <boxGeometry args={ep.alongX ? [ep.len, t, t] : [t, t, ep.len]} />
                <meshBasicMaterial color="#ffffff" toneMapped={false} />
              </mesh>
              {!net.cube && !(glueJoined && glue?.b.face === i && glue.b.edge === e) && (
                <Label position={[0, 0.34 / K, 0]} size={13} color="#ffffff">
                  {glue!.len} cm
                </Label>
              )}
            </Part>
          );
        })}
        {F.children[i]!.map(renderFace)}
      </>
    );
    const h0 = F.hinge[i];
    if (!h0) {
      return (
        <group key={i} position={[rcx, 0, -rcy]}>
          {body}
          {/* dziury: miejsca, w których zabrakło ściany */}
          {closed &&
            F.holes.map((hole, k) => (
              <group key={k} position={hole.center} quaternion={new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), hole.normal)}>
                <Part id="kolizja">
                  {[0, 1, 2, 3].map((e) => (
                    <mesh key={e} position={[e === 1 ? 0.44 : e === 3 ? -0.44 : 0, 0, e === 0 ? 0.44 : e === 2 ? -0.44 : 0]} raycast={noRaycast}>
                      <boxGeometry args={e % 2 === 0 ? [0.92, 0.035, 0.035] : [0.035, 0.035, 0.92]} />
                      <meshBasicMaterial color={CLASH} toneMapped={false} />
                    </mesh>
                  ))}
                </Part>
                <Html center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
                  <div style={{ ...PILL, color: "#fff", borderColor: CLASH, background: "rgba(60, 10, 34, 0.82)" }}>dziura</div>
                </Html>
              </group>
            ))}
        </group>
      );
    }
    const alongZ = h0.side < 2;
    return (
      <group
        key={i}
        position={h0.at}
        ref={(g) => {
          hingeRefs.current[i] = g;
        }}
      >
        {showHinges && (
          <Part id="zgiecia" anchor={i === firstHinged ? [0, TH, 0] : undefined}>
            <mesh rotation={alongZ ? [Math.PI / 2, 0, 0] : [0, 0, Math.PI / 2]} raycast={noRaycast}>
              <cylinderGeometry args={[0.024 / K, 0.024 / K, h0.len - GAP * 2, 10]} />
              <meshBasicMaterial color={KOLOR.lime} toneMapped={false} />
            </mesh>
          </Part>
        )}
        <group position={h0.off}>{body}</group>
      </group>
    );
  };

  return (
    <>
      <group ref={outer} scale={K}>
        <group ref={wrapper} key={`${net.key}|${F.root}`}>
          {renderFace(F.root)}
        </group>
      </group>
      {showCaption && (
        <Html position={[0, 2.75, -0.6]} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
          <div style={{ ...PILL, color: F.ok ? KOLOR.text : CLASH, borderColor: F.ok ? "rgba(255,255,255,0.18)" : CLASH }}>{net.caption}</div>
        </Html>
      )}
      <mesh rotation-x={-Math.PI / 2} position={[0, -0.02, 0]} raycast={noRaycast}>
        <circleGeometry args={[4.6, 64]} />
        <meshBasicMaterial color="#5b8cff" transparent opacity={0.07} depthWrite={false} toneMapped={false} />
      </mesh>
    </>
  );
}

export default function SkladanaSiatkaScene() {
  return (
    <SceneCanvas camera={[0.9, 5.6, 5.3]} target={[0, 0.35, 0]} fov={40} minDistance={3} maxDistance={16} autoRotate={0.1} swing={0.3} focusDistance={5} maxPolarAngle={1.5}>
      <Model />
    </SceneCanvas>
  );
}
