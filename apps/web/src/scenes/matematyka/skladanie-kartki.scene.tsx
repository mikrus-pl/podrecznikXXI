/**
 * Oś symetrii jako zgięcie kartki (3D).
 *
 * Papierowa figura leży na stole. Wybierasz prostą (środkową albo przekątną) i suwakiem zginasz kartkę wzdłuż niej:
 * jedna połowa obraca się o pół obrotu i kładzie na drugiej. Jeśli połówki pokrywają się dokładnie – prosta jest osią
 * symetrii. Jeśli nie – wystające rogi i odsłonięte kawałki zaznaczają się na różowo (np. prostokąt albo równoległobok
 * zgięty wzdłuż PRZEKĄTNEJ: przekątna dzieli figurę na dwie identyczne części, ale nie jest osią symetrii).
 * Scena liczy sprawdzone proste i znalezione osie symetrii każdej figury.
 *
 * Elementy (id → YAML `parts`): kartka, polowa, zgiecie, wystaje.
 * Stan (`controls`/`state`/`params`):
 *   figura  – prostokat | kwadrat | romb | rownoleglobok | trojkat-rownoramienny | trojkat-rownoboczny | trapez-rownoramienny
 *   linia   – numer prostej zgięcia (1–4). Czworokąty: 1 i 2 – przez środki przeciwległych boków, 3 i 4 – przekątne;
 *             trójkąty: 1–3 – przez wierzchołek i środek przeciwległego boku; trapez: 1 – przez środki podstaw,
 *             2 – przez środki ramion, 3 i 4 – przekątne
 *   zgiecie – 0–100: postęp zginania (100 = połówka leży na drugiej)
 *
 * Geometria: figury wypukłe; połówki z przycięcia wielokąta prostą, po złożeniu porównujemy odbicie ruchomej połowy
 * z nieruchomą (pole części wspólnej = pole każdej z nich ⇔ oś symetrii).
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { BackSide, BufferGeometry, Float32BufferAttribute, FrontSide, type Group, type Material } from "three";
import { Part, PartMaterial, SceneCanvas, damp, useFitScale, useScene, useSceneValue, type Vec3 } from "../kit";
import { Label } from "./wspolne";

type V = [number, number];

const PAPER = "#e9e5f4";
const PAPER_BACK = "#9a94c9";
const ACCENT = "#c8f257";
const WARN = "#ec7aa2";
const MUTED = "#aeacc4";

const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1]];
const cross2 = (a: V, b: V) => a[0] * b[1] - a[1] * b[0];
const mid = (a: V, b: V): V => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const unit = (a: V): V => {
  const l = Math.hypot(a[0], a[1]) || 1;
  return [a[0] / l, a[1] / l];
};

interface Prosta {
  p: V;
  d: V;
  opis: string;
}
interface Figura {
  nazwa: string;
  pts: V[];
  proste: Prosta[];
}

const through = (a: V, b: V, opis: string): Prosta => ({ p: a, d: unit(sub(b, a)), opis });
/** Czworokąt ABCD (przeciwnie do ruchu wskazówek zegara, AB na dole). */
function czworokat(nazwa: string, pts: V[], trapez = false): Figura {
  const [A, B, C, D] = pts as [V, V, V, V];
  return {
    nazwa,
    pts,
    proste: [
      through(mid(A, B), mid(C, D), trapez ? "przez środki podstaw" : "przez środki boków"),
      through(mid(D, A), mid(B, C), trapez ? "przez środki ramion" : "przez środki boków"),
      through(A, C, "przekątna"),
      through(D, B, "przekątna"),
    ],
  };
}
function trojkat(nazwa: string, pts: V[]): Figura {
  const [A, B, C] = pts as [V, V, V];
  return {
    nazwa,
    pts,
    proste: [through(mid(A, B), C, "przez wierzchołek i środek boku"), through(mid(B, C), A, "przez wierzchołek i środek boku"), through(mid(C, A), B, "przez wierzchołek i środek boku")],
  };
}

/** Równoległobok o bokach a (poziomy) i b oraz kącie ostrym `kat` (stopnie), wyśrodkowany. */
function pochylony(a: number, b: number, kat: number): V[] {
  const ox = b * Math.cos((kat * Math.PI) / 180);
  const oy = b * Math.sin((kat * Math.PI) / 180);
  const x0 = -(a + ox) / 2;
  const y0 = -oy / 2;
  return [[x0, y0], [x0 + a, y0], [x0 + a + ox, y0 + oy], [x0 + ox, y0 + oy]];
}

const FIGURY: Record<string, Figura> = {
  prostokat: czworokat("prostokąt", [[-3, -2], [3, -2], [3, 2], [-3, 2]]),
  kwadrat: czworokat("kwadrat", [[-2.3, -2.3], [2.3, -2.3], [2.3, 2.3], [-2.3, 2.3]]),
  romb: czworokat("romb", pochylony(4.6, 4.6, 60)),
  rownoleglobok: czworokat("równoległobok", pochylony(6, 4, 60)),
  "trojkat-rownoramienny": trojkat("trójkąt równoramienny", [[-2.1, -2.1], [2.1, -2.1], [0, 2.9]]),
  "trojkat-rownoboczny": trojkat("trójkąt równoboczny", [[-2.6, -1.6], [2.6, -1.6], [0, 2.903]]),
  "trapez-rownoramienny": czworokat("trapez równoramienny", [[-3.3, -1.7], [3.3, -1.7], [1.7, 1.7], [-1.7, 1.7]], true),
};

/** Przycięcie wielokąta wypukłego półpłaszczyzną po lewej stronie prostej (p, d). */
function clipHalf(poly: V[], p: V, d: V): V[] {
  const out: V[] = [];
  const side = (v: V) => cross2(d, sub(v, p));
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i]!;
    const b = poly[(i + 1) % poly.length]!;
    const sa = side(a);
    const sb = side(b);
    if (sa >= -1e-9) out.push(a);
    if ((sa > 1e-9 && sb < -1e-9) || (sa < -1e-9 && sb > 1e-9)) {
      const t = sa / (sa - sb);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return out;
}
/** Część wspólna dwóch wielokątów wypukłych (oba przeciwnie do ruchu wskazówek zegara). */
function clipConvex(subject: V[], clip: V[]): V[] {
  let out = subject;
  for (let i = 0; i < clip.length && out.length; i++) {
    const a = clip[i]!;
    const b = clip[(i + 1) % clip.length]!;
    out = clipHalf(out, a, unit(sub(b, a)));
  }
  return out;
}
function area(poly: V[]) {
  let s = 0;
  for (let i = 0; i < poly.length; i++) s += cross2(poly[i]!, poly[(i + 1) % poly.length]!);
  return s / 2;
}
function reflect(v: V, p: V, d: V): V {
  const r = sub(v, p);
  const along = r[0] * d[0] + r[1] * d[1];
  const perp = cross2(d, r);
  // punkt = p + along·d + perp·n, n = (−d.y, d.x); odbicie zmienia znak perp
  return [p[0] + along * d[0] + perp * d[1], p[1] + along * d[1] - perp * d[0]];
}
const centroid = (poly: V[]): V => [poly.reduce((s, v) => s + v[0], 0) / poly.length, poly.reduce((s, v) => s + v[1], 0) / poly.length];

/** Płaska siatka (wachlarz trójkątów) z punktów 2D: (x, y) → (x, 0, −y), licem do góry. */
function flat(poly: V[]): BufferGeometry {
  const g = new BufferGeometry();
  const pos: number[] = [];
  const nor: number[] = [];
  for (let i = 1; i < poly.length - 1; i++) {
    for (const v of [poly[0]!, poly[i]!, poly[i + 1]!]) {
      pos.push(v[0], 0, -v[1]);
      nor.push(0, 1, 0);
    }
  }
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new Float32BufferAttribute(nor, 3));
  return g;
}
const ring = (poly: V[], y: number): Vec3[] => [...poly, poly[0]!].map((v) => [v[0], y, -v[1]] as Vec3);

function useGeo(make: () => BufferGeometry, deps: unknown[]) {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const g = useMemo(make, deps);
  useEffect(() => () => g.dispose(), [g]);
  return g;
}

function Model() {
  const scene = useScene();
  const figKey = String(useSceneValue("figura", "prostokat"));
  const fig = FIGURY[figKey] ?? FIGURY.prostokat!;
  const key = FIGURY[figKey] ? figKey : "prostokat";
  const nLines = fig.proste.length;
  const linia = Math.min(nLines, Math.max(1, Math.round(Number(useSceneValue("linia", 1)) || 1)));
  const zg = Math.min(100, Math.max(0, Number(useSceneValue("zgiecie", 0)) || 0));
  const fit = useFitScale(9.8, 10);

  // podział figury wybraną prostą; ruchoma jest połowa „z prawej / z przodu”
  const cut = useMemo(() => {
    const pr = fig.proste[linia - 1]!;
    let d = pr.d;
    let plus = clipHalf(fig.pts, pr.p, d);
    let minus = clipHalf(fig.pts, pr.p, [-d[0], -d[1]]);
    const score = (poly: V[]) => {
      const c = centroid(poly);
      return c[0] - c[1];
    };
    if (score(minus) > score(plus)) {
      d = [-d[0], -d[1]];
      [plus, minus] = [minus, plus];
    }
    const mirrored = plus.map((v) => reflect(v, pr.p, d)).reverse(); // odbicie odwraca obieg – przywracamy
    const common = clipConvex(mirrored, minus);
    const aFixed = area(minus);
    const aMoving = area(plus);
    const aCommon = common.length >= 3 ? area(common) : 0;
    const tol = 2e-3 * Math.max(aFixed, aMoving);
    const match = Math.abs(aFixed - aCommon) < tol && Math.abs(aMoving - aCommon) < tol;
    // połowa ruchoma we współrzędnych zgięcia: x wzdłuż prostej, y = odległość od prostej
    const local = plus.map((v): V => {
      const r = sub(v, pr.p);
      return [r[0] * d[0] + r[1] * d[1], cross2(d, r)];
    });
    const alongs = fig.pts.map((v) => {
      const r = sub(v, pr.p);
      return r[0] * d[0] + r[1] * d[1];
    });
    return { p: pr.p, d, fixed: minus, moving: plus, local, mirrored, common, match, a0: Math.min(...alongs) - 0.32, a1: Math.max(...alongs) + 0.32 };
  }, [fig, linia]);

  const gFixed = useGeo(() => flat(cut.fixed), [cut]);
  const gMoving = useGeo(() => flat(cut.local), [cut]);
  const gMirror = useGeo(() => flat(cut.mirrored), [cut]);
  const gCommon = useGeo(() => flat(cut.common.length >= 3 ? cut.common : [[0, 0], [0, 0], [0, 0]]), [cut]);

  // co już sprawdzono dla każdej figury: numery prostych i wynik
  const [tested, setTested] = useState<Record<string, Record<number, boolean>>>({});
  const folded = zg >= 99;
  useEffect(() => {
    if (!folded) return;
    setTested((t) => (t[key]?.[linia] === cut.match ? t : { ...t, [key]: { ...t[key], [linia]: cut.match } }));
  }, [folded, key, linia, cut.match]);
  // „wynik zgięcia” widać dopiero po złożeniu – kliknięcie go na liście dogina kartkę
  const { active, setValue } = scene;
  useEffect(() => {
    if (active === "wystaje" && zg < 99) setValue("zgiecie", 100);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);
  const mine = tested[key] ?? {};
  const nTested = Object.keys(mine).length;
  const nFound = Object.values(mine).filter(Boolean).length;

  const fold = useRef<Group>(null);
  const phi = useRef((zg / 100) * Math.PI);
  const mats = useRef<(Material | null)[]>([]);
  const movingMats = useRef<(Material | null)[]>([]);
  useFrame((_, dt) => {
    const target = (zg / 100) * Math.PI;
    phi.current = scene.motion === 0 || Math.abs(phi.current - target) < 1e-4 ? target : damp(phi.current, target, Math.min(dt, 0.05), 7);
    const g = fold.current;
    if (g) {
      g.rotation.x = phi.current;
      g.position.y = 0.012 * (phi.current / Math.PI);
    }
    // po złożeniu: nakładka pokazuje część wspólną i to, co wystaje
    const k = Math.min(1, Math.max(0, (phi.current / Math.PI - 0.94) / 0.06));
    for (const m of mats.current) if (m) m.opacity = k;
    for (const m of movingMats.current) if (m) m.opacity = 1 - k;
  });

  const P0: Vec3 = [cut.p[0], 0, -cut.p[1]];
  const theta = Math.atan2(cut.d[1], cut.d[0]);
  const end = (a: number): Vec3 => [cut.p[0] + cut.d[0] * a, 0.03, -(cut.p[1] + cut.d[1] * a)];
  const cFixed = centroid(cut.fixed);
  const cLocal = centroid(cut.local);
  const allTested = nTested >= nLines;

  return (
    <group scale={fit}>
      {/* stół */}
      <mesh rotation-x={-Math.PI / 2} position-y={-0.04} raycast={() => null}>
        <circleGeometry args={[6.4, 72]} />
        <meshStandardMaterial color="#17152e" roughness={1} />
      </mesh>

      {/* nieruchoma połowa */}
      <Part id="kartka" anchor={[cFixed[0], 0.1, -cFixed[1]]}>
        <mesh geometry={gFixed}>
          <PartMaterial color={PAPER} roughness={0.85} side={FrontSide} baseGlow={0.02} />
        </mesh>
      </Part>
      <Line points={ring(cut.fixed, 0.006)} color="#6f6a94" lineWidth={1.5} />

      {/* ruchoma połowa – obraca się wokół prostej zgięcia */}
      <group position={P0} rotation-y={theta}>
        <group ref={fold}>
          <Part id="polowa" anchor={[cLocal[0], 0.1, -cLocal[1]]}>
            <mesh geometry={gMoving}>
              <PartMaterial ref={(m: Material | null) => void (movingMats.current[0] = m)} color={PAPER} roughness={0.85} side={FrontSide} baseGlow={0.02} transparent />
            </mesh>
            <mesh geometry={gMoving}>
              <PartMaterial ref={(m: Material | null) => void (movingMats.current[1] = m)} color={PAPER_BACK} roughness={0.9} side={BackSide} baseGlow={0.02} transparent />
            </mesh>
          </Part>
          <Line points={ring(cut.local, 0.004)} color="#6f6a94" lineWidth={1.5} />
        </group>
      </group>

      {/* po złożeniu: różowe = wystaje albo zostało odsłonięte, szarofioletowe = połówki się pokrywają */}
      <Part id="wystaje" anchor={[cFixed[0], 0.16, -cFixed[1] + 0.2]}>
        <mesh geometry={gFixed} position-y={0.014} raycast={() => null}>
          <meshBasicMaterial ref={(m) => void (mats.current[0] = m)} color={cut.match ? PAPER_BACK : WARN} transparent opacity={0} depthWrite={false} toneMapped={false} />
        </mesh>
        <mesh geometry={gMirror} position-y={0.018} raycast={() => null}>
          <meshBasicMaterial ref={(m) => void (mats.current[1] = m)} color={cut.match ? PAPER_BACK : WARN} transparent opacity={0} depthWrite={false} toneMapped={false} />
        </mesh>
        <mesh geometry={gCommon} position-y={0.022} raycast={() => null}>
          <meshBasicMaterial ref={(m) => void (mats.current[2] = m)} color={PAPER_BACK} transparent opacity={0} depthWrite={false} toneMapped={false} />
        </mesh>
      </Part>
      {folded && <Line points={ring(cut.mirrored, 0.03)} color={cut.match ? ACCENT : WARN} lineWidth={2.5} />}
      {folded && !cut.match && <Line points={ring(cut.fixed, 0.03)} color={WARN} lineWidth={2} />}

      {/* proste do wyboru (cienkie) i wybrana prosta zgięcia */}
      {fig.proste.map((pr, i) => {
        if (i === linia - 1) return null;
        const al = fig.pts.map((v) => {
          const r = sub(v, pr.p);
          return r[0] * pr.d[0] + r[1] * pr.d[1];
        });
        const a0 = Math.min(...al) - 0.2;
        const a1 = Math.max(...al) + 0.2;
        const res = mine[i + 1];
        return (
          <group key={i}>
            <Line
              points={[
                [pr.p[0] + pr.d[0] * a0, 0.024, -(pr.p[1] + pr.d[1] * a0)],
                [pr.p[0] + pr.d[0] * a1, 0.024, -(pr.p[1] + pr.d[1] * a1)],
              ]}
              color={res === true ? ACCENT : res === false ? WARN : MUTED}
              lineWidth={1.2}
              dashed
              dashSize={0.16}
              gapSize={0.14}
              transparent
              opacity={folded ? 0.25 : 0.7}
            />
          </group>
        );
      })}
      <Part id="zgiecie" anchor={end(cut.a1 - 0.2)}>
        <Line points={[end(cut.a0), end(cut.a1)]} color={ACCENT} lineWidth={3} dashed dashSize={0.22} gapSize={0.12} />
      </Part>

      <Label position={[0, 0.3, 3.45]} size={14} color={folded ? (cut.match ? ACCENT : WARN) : MUTED} style={{ fontFamily: "Inter, system-ui, sans-serif", fontWeight: 600, whiteSpace: "normal", width: "max-content", maxWidth: 300 }}>
        {folded ? (cut.match ? "połówki pokrywają się – to oś symetrii" : "rogi wystają – to nie jest oś symetrii") : `prosta zgięcia: ${fig.proste[linia - 1]!.opis}`}
      </Label>
      <Label position={[0, 0.3, 4.15]} size={12.5} color={MUTED} style={{ fontFamily: "Inter, system-ui, sans-serif", fontWeight: 500, whiteSpace: "normal", width: "max-content", maxWidth: 300 }}>
        {allTested ? `${fig.nazwa} ma ${nFound === 0 ? "0 osi" : nFound === 1 ? "1 oś" : `${nFound} osie`} symetrii` : `sprawdzone proste: ${nTested} z ${nLines} · osie symetrii: ${nFound}`}
      </Label>
    </group>
  );
}

export default function SkladanieKartkiScene() {
  return (
    <SceneCanvas camera={[0, 9.4, 4.3]} target={[0, 0, 0.75]} fov={36} minDistance={3} maxDistance={20} autoRotate={0.1} swing={0.2} focusDistance={8} maxPolarAngle={1.35}>
      <Model />
    </SceneCanvas>
  );
}
