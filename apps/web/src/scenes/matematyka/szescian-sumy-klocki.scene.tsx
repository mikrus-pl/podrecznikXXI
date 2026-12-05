/**
 * Sześcian sumy z ośmiu klocków i różnica sześcianów (3D). Zespół R2a, lekcja LO 2 (rozszerzony)
 * „wzory-skroconego-mnozenia-szesciany”.
 *
 * Tryby (`tryb`):
 * - "suma": sześcian o krawędzi a + b przecięty trzema płaszczyznami wzdłuż ścian kostki a × a × a. Etap 0 – złożony
 *   (na krawędzi odcinki a i b), etap 1 – rozsunięty na 8 prostopadłościanów: a³, trzy płyty a × a × b (a²b),
 *   trzy belki a × b × b (ab²) i b³. Kratka na ścianach = sześciany jednostkowe, więc objętości da się policzyć.
 * - "roznica" (wymaga b < a): kostka a × a × a z narożnikiem b × b × b. Etap 0 – całość, etap 1 – narożnik b³ odlatuje,
 *   zostają trzy bloki: (a − b)·a·a, (a − b)·a·b, (a − b)·b·b; etap 2 – bloki obracają się tak, że wymiar a − b jest
 *   pionowy, i stają obok siebie: płyta grubości a − b o podstawie a² + ab + b², czyli a³ − b³ = (a − b)(a² + ab + b²).
 *
 * Kolory: a³ / blok a² – błękit, płyty a²b / blok ab – limonka, belki ab² / blok b² – piasek, b³ – fiolet.
 *
 * Elementy (id → YAML `parts`):
 *   suma: "szescian-a", "plyty", "belki", "szescian-b";
 *   roznica: "szescian-b", "blok-a2", "blok-ab", "blok-b2".
 * Stan (`params` / `state` / `controls`): tryb ("suma" | "roznica"), a (1–5), b (1–4), etap (0–1 suma, 0–2 różnica).
 */
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Line, RoundedBox } from "@react-three/drei";
import type { Group } from "three";
import { Part, PartMaterial, SceneCanvas, damp, useScene, useSceneValue, type Vec3 } from "../kit";
import { KOLOR, Label, easeInOut, gridBox, gridTexture, noRaycast } from "./wspolne";

const SIZE = 2.0; // krawędź dużego sześcianu w jednostkach sceny
const GAP = 0.42;
const C = {
  a3: "#6fcde6",
  a2b: "#c8f257",
  ab2: "#e9c27a",
  b3: "#9d8cf5",
} as const;

type Box = [number, number, number, number, number, number]; // x0, x1, y0, y1, z0, z1 (w jednostkach)
interface Pose {
  p: Vec3;
  r: Vec3;
  o: number;
}
interface Kawalek {
  key: string;
  part: string;
  dims: [number, number, number];
  color: string;
  poses: Pose[];
}

/** Bryła [x0,x1]×[y0,y1]×[z0,z1] (jednostki) w scenie: środek, przy czym cała kostka o boku n stoi na podłodze, środkiem nad (0, 0). */
const srodek = (b: Box, n: number, U: number): Vec3 => [((b[0] + b[1]) / 2 - n / 2) * U, ((b[2] + b[3]) / 2) * U, ((b[4] + b[5]) / 2 - n / 2) * U];
const wym = (b: Box): [number, number, number] => [b[1] - b[0], b[3] - b[2], b[5] - b[4]];
const add = (p: Vec3, q: Vec3): Vec3 => [p[0] + q[0], p[1] + q[1], p[2] + q[2]];
const R0: Vec3 = [0, 0, 0];

function kawalkiSumy(a: number, b: number, U: number): Kawalek[] {
  const n = a + b;
  const lo = (i: number) => (i ? a : 0);
  const hi = (i: number) => (i ? n : a);
  const out: Kawalek[] = [];
  for (let ix = 0; ix < 2; ix++)
    for (let iy = 0; iy < 2; iy++)
      for (let iz = 0; iz < 2; iz++) {
        const box: Box = [lo(ix), hi(ix), lo(iy), hi(iy), lo(iz), hi(iz)];
        const ile = ix + iy + iz; // ile wymiarów równych b
        const part = ile === 0 ? "szescian-a" : ile === 1 ? "plyty" : ile === 2 ? "belki" : "szescian-b";
        const color = ile === 0 ? C.a3 : ile === 1 ? C.a2b : ile === 2 ? C.ab2 : C.b3;
        const p = srodek(box, n, U);
        out.push({
          key: `${ix}${iy}${iz}`,
          part,
          dims: wym(box),
          color,
          poses: [
            { p, r: R0, o: 1 },
            { p: add(p, [ix * GAP, iy * GAP, iz * GAP]), r: R0, o: 1 },
          ],
        });
      }
  return out;
}

function kawalkiRoznicy(a: number, b: number, U: number): Kawalek[] {
  const c = a - b;
  const bA2: Box = [0, c, 0, a, 0, a];
  const bAB: Box = [c, a, 0, c, 0, a];
  const bB2: Box = [c, a, c, a, 0, c];
  const bB3: Box = [c, a, c, a, c, a];
  const mid: Vec3 = [0, (a / 2) * U, 0];
  const odsun = (p: Vec3, k: number): Vec3 => {
    const v: Vec3 = [p[0] - mid[0], p[1] - mid[1], p[2] - mid[2]];
    const l = Math.hypot(v[0], v[1], v[2]) || 1;
    return [p[0] + (v[0] / l) * k, p[1] + (v[1] / l) * k * 0.4, p[2] + (v[2] / l) * k];
  };
  // płyta grubości c: bloki obrócone (wymiar c pionowo), obok siebie wzdłuż osi x
  const szer = a + 2 * b;
  const x0 = (-szer / 2) * U;
  const z0 = (-a / 2) * U;
  const pA2 = srodek(bA2, a, U);
  const pAB = srodek(bAB, a, U);
  const pB2 = srodek(bB2, a, U);
  const pB3 = srodek(bB3, a, U);
  const g = GAP * 0.35;
  return [
    {
      key: "a2",
      part: "blok-a2",
      dims: wym(bA2),
      color: C.a3,
      poses: [
        { p: pA2, r: R0, o: 1 },
        { p: odsun(pA2, GAP), r: R0, o: 1 },
        { p: [x0 + (a / 2) * U - g, (c / 2) * U, z0 + (a / 2) * U], r: [0, 0, Math.PI / 2], o: 1 },
      ],
    },
    {
      key: "ab",
      part: "blok-ab",
      dims: wym(bAB),
      color: C.a2b,
      poses: [
        { p: pAB, r: R0, o: 1 },
        { p: odsun(pAB, GAP), r: R0, o: 1 },
        { p: [x0 + (a + b / 2) * U, (c / 2) * U, z0 + (a / 2) * U], r: R0, o: 1 },
      ],
    },
    {
      key: "b2",
      part: "blok-b2",
      dims: wym(bB2),
      color: C.ab2,
      poses: [
        { p: pB2, r: R0, o: 1 },
        { p: odsun(pB2, GAP), r: R0, o: 1 },
        { p: [x0 + (a + 1.5 * b) * U + g, (c / 2) * U, z0 + (b / 2) * U], r: [Math.PI / 2, 0, 0], o: 1 },
      ],
    },
    {
      key: "b3",
      part: "szescian-b",
      dims: wym(bB3),
      color: C.b3,
      poses: [
        { p: pB3, r: R0, o: 1 },
        { p: add(pB3, [GAP * 1.6, GAP * 2.2, GAP * 1.2]), r: R0, o: 0.22 },
        { p: add(pB3, [GAP * 1.6, GAP * 2.6, GAP * 1.2]), r: R0, o: 0 },
      ],
    },
  ];
}

const lerp = (p: number, q: number, t: number) => p + (q - p) * t;

function Klocek({ k, U, stage, target }: { k: Kawalek; U: number; stage: MutableRefObject<number>; target: number }) {
  const ref = useRef<Group>(null);
  const geo = useMemo(() => gridBox(k.dims[0] * U, k.dims[1] * U, k.dims[2] * U, U), [k.dims, U]);
  const tex = useMemo(() => gridTexture(), []);
  useEffect(() => () => geo.dispose(), [geo]);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const s = Math.max(0, Math.min(k.poses.length - 1, stage.current));
    const i0 = Math.min(k.poses.length - 2, Math.floor(s));
    const t = easeInOut(s - Math.max(0, i0));
    const A = k.poses[Math.max(0, i0)]!;
    const B = k.poses[Math.min(k.poses.length - 1, Math.max(0, i0) + 1)]!;
    g.position.set(lerp(A.p[0], B.p[0], t), lerp(A.p[1], B.p[1], t), lerp(A.p[2], B.p[2], t));
    g.rotation.set(lerp(A.r[0], B.r[0], t), lerp(A.r[1], B.r[1], t), lerp(A.r[2], B.r[2], t));
  });
  const o = k.poses[Math.min(k.poses.length - 1, target)]!.o;
  const P0 = k.poses[0]!;
  return (
    <group ref={ref} position={P0.p} visible={o > 0.01}>
      <mesh geometry={geo}>
        {/* klucz: przy zmianie przezroczystości nowy materiał – sama zmiana `transparent` nie przebudowuje shadera */}
        <PartMaterial key={o < 1 ? "przezroczysty" : "pelny"} color={k.color} map={tex} baseGlow={0.06} opacity={Math.max(0.04, o)} roughness={0.45} />
      </mesh>
    </group>
  );
}

const sup = (v: string) => <sup style={{ fontSize: "0.62em", marginLeft: 1 }}>{v}</sup>;
const maly = { fontSize: 13, color: KOLOR.muted, marginTop: 4, fontFamily: "var(--font-body)" } as const;

function Model() {
  const scene = useScene();
  const roznica = String(useSceneValue("tryb", "suma")) === "roznica";
  const aIn = Math.max(1, Math.min(5, Math.round(Number(useSceneValue("a", 3)) || 3)));
  const bIn = Math.max(1, Math.min(4, Math.round(Number(useSceneValue("b", 2)) || 2)));
  const a = roznica ? Math.max(2, aIn) : aIn;
  const b = roznica ? Math.min(bIn, a - 1) : bIn;
  const maxEtap = roznica ? 2 : 1;
  const etap = Math.max(0, Math.min(maxEtap, Math.round(Number(useSceneValue("etap", 0)) || 0)));
  const n = roznica ? a : a + b;
  const U = SIZE / n;
  const kawalki = useMemo(() => (roznica ? kawalkiRoznicy(a, b, U) : kawalkiSumy(a, b, U)), [roznica, a, b, U]);
  const stage = useRef(etap);
  const klucz = `${roznica}|${a}|${b}`;
  const ostatni = useRef(klucz);
  if (ostatni.current !== klucz) {
    // inny model – bez animacji od poprzedniego stanu
    ostatni.current = klucz;
    stage.current = etap;
  }
  useFrame((_, dt) => {
    const cel = etap;
    if (!scene.motion || Math.abs(stage.current - cel) < 1e-3) stage.current = cel;
    else stage.current = damp(stage.current, cel, Math.min(dt, 0.05), 3.2);
  });

  const S = n * U;
  const front = S / 2;
  const grupy = roznica ? ["szescian-b", "blok-a2", "blok-ab", "blok-b2"] : ["szescian-a", "plyty", "belki", "szescian-b"];
  const anchors: Record<string, Vec3> = roznica
    ? {
        "szescian-b": etap >= 1 ? [S / 2 - (b * U) / 2 + GAP * 1.6, S - (b * U) / 2 + GAP * 2.4, S / 2 - (b * U) / 2 + GAP * 1.2] : [S / 2 - (b * U) / 2, S - (b * U) / 2 + 0.25, S / 2 - (b * U) / 2],
        "blok-a2": etap === 2 ? [(-(a + 2 * b) / 2 + a / 2) * U, (a - b) * U + 0.3, 0] : [-S / 2 - 0.1, S * 0.6, 0],
        "blok-ab": etap === 2 ? [(-(a + 2 * b) / 2 + a + b / 2) * U, (a - b) * U + 0.3, 0] : [S / 2 + 0.2, ((a - b) / 2) * U, S / 2],
        "blok-b2": etap === 2 ? [(-(a + 2 * b) / 2 + a + 1.5 * b) * U + 0.1, (a - b) * U + 0.3, (-a / 2 + b / 2) * U] : [S / 2 + 0.2, S - (b * U) / 2, -S / 4],
      }
    : {
        "szescian-a": [-S / 2 + (a * U) / 2 - 0.05, (a * U) / 2, -S / 2 + (a * U) / 2],
        // płyta przednia (z = a … a + b) – lewy dół kadru
        plyty: [-S / 2 + (a * U) / 2, (a * U) / 2, S / 2 - (b * U) / 2 + etap * GAP],
        // belka pionowa z przodu po prawej – prawy dół kadru
        belki: [S / 2 - (b * U) / 2 + etap * GAP, (a * U) / 2, S / 2 - (b * U) / 2 + etap * GAP],
        "szescian-b": [S / 2 - (b * U) / 2 + etap * GAP, S - (b * U) / 2 + etap * GAP + 0.15, S / 2 - (b * U) / 2 + etap * GAP],
      };

  // odcinki a i b na przedniej dolnej krawędzi (gdy kostka jest złożona)
  const ya = 0.012;
  const zf = front + 0.08;
  const xa0 = -S / 2;
  const xa1 = -S / 2 + (roznica ? a - b : a) * U;
  const xb1 = S / 2;
  // podpis nad modelem: nad najwyższym klockiem (w różnicy na etapie 1 nad odlatującym narożnikiem b³)
  // nad płaską płytą (różnica, etap 2) wynik stoi wyżej – inaczej nachodzi na podpisy klocków (a², ab, b²)
  const top = (roznica ? (etap === 2 ? (a - b) * U : etap === 1 ? S + GAP * 2.2 : S) : S + (etap >= 1 ? GAP : 0)) + (roznica && etap === 2 ? 1.45 : 0.75);

  const V = { a3: a ** 3, a2b: a * a * b, ab2: a * b * b, b3: b ** 3 };

  return (
    <group>
      <RoundedBox args={[roznica ? Math.max(3.8, (a + 2 * b) * U + 0.8) : 3.4, 0.1, 3.4]} radius={0.05} smoothness={4} position={[0, -0.05, 0]} raycast={noRaycast}>
        <meshPhysicalMaterial color="#17123a" roughness={0.4} metalness={0.1} clearcoat={0.5} />
      </RoundedBox>

      {grupy.map((g) => (
        <Part key={g} id={g} anchor={anchors[g]}>
          {kawalki
            .filter((k) => k.part === g)
            .map((k) => (
              <Klocek key={`${klucz}|${k.key}`} k={k} U={U} stage={stage} target={etap} />
            ))}
        </Part>
      ))}

      {/* krawędź: a i b (albo a − b i b) */}
      {etap === 0 && (
        <>
          <Line points={[[xa0, ya, zf], [xa1, ya, zf]]} color={C.a3} lineWidth={4} raycast={noRaycast} />
          <Line points={[[xa1, ya, zf], [xb1, ya, zf]]} color={C.b3} lineWidth={4} raycast={noRaycast} />
          <Label position={[(xa0 + xa1) / 2, 0.02, zf + 0.3]} size={18} color={C.a3}>
            {roznica ? `a − b = ${a - b}` : `a = ${a}`}
          </Label>
          <Label position={[(xa1 + xb1) / 2, 0.02, zf + 0.3]} size={18} color={C.b3}>
            b = {b}
          </Label>
        </>
      )}

      {/* podpisy objętości */}
      {!roznica && etap === 1 && (
        <>
          <Label position={anchors["szescian-a"]!} size={15} color={C.a3}>
            a{sup("3")} = {V.a3}
          </Label>
          <Label position={add(anchors.plyty!, [0, -0.15, 0.3])} size={15} color={C.a2b}>
            3 × a{sup("2")}b = 3 · {V.a2b}
          </Label>
          <Label position={add(anchors.belki!, [0.1, -0.45, 0.3])} size={15} color={C.ab2}>
            3 × ab{sup("2")} = 3 · {V.ab2}
          </Label>
          <Label position={add(anchors["szescian-b"]!, [0, 0.32, 0])} size={15} color={C.b3}>
            b{sup("3")} = {V.b3}
          </Label>
        </>
      )}
      {roznica && etap >= 1 && (
        <>
          <Label position={add(anchors["blok-a2"]!, [0, etap === 2 ? 0 : 0.1, 0])} size={14} color={C.a3}>
            {etap === 2 ? <>a{sup("2")}</> : <>(a − b)·a{sup("2")} = {(a - b) * a * a}</>}
          </Label>
          <Label position={anchors["blok-ab"]!} size={14} color={C.a2b}>
            {etap === 2 ? "ab" : <>(a − b)·ab = {(a - b) * a * b}</>}
          </Label>
          <Label position={anchors["blok-b2"]!} size={14} color={C.ab2}>
            {etap === 2 ? <>b{sup("2")}</> : <>(a − b)·b{sup("2")} = {(a - b) * b * b}</>}
          </Label>
        </>
      )}

      {/* wynik nad modelem */}
      <Label position={[0, top, 0]} size={19}>
        {!roznica && etap === 0 && (
          <>
            <div>
              (a + b){sup("3")} = {a + b}
              {sup("3")} = {(a + b) ** 3}
            </div>
            <div style={maly}>
              osobne sześciany: a{sup("3")} + b{sup("3")} = {V.a3 + V.b3} – brakuje {(a + b) ** 3 - V.a3 - V.b3}
            </div>
          </>
        )}
        {!roznica && etap === 1 && (
          <>
            <div>
              {V.a3} + 3 · {V.a2b} + 3 · {V.ab2} + {V.b3} = {(a + b) ** 3}
            </div>
            <div style={maly}>
              a{sup("3")} + 3a{sup("2")}b + 3ab{sup("2")} + b{sup("3")} – osiem klocków
            </div>
          </>
        )}
        {roznica && etap === 0 && (
          <>
            <div>
              a{sup("3")} = {V.a3}
            </div>
            <div style={maly}>
              w narożniku kostka b{sup("3")} = {V.b3}
            </div>
          </>
        )}
        {roznica && etap === 1 && (
          <>
            <div>
              a{sup("3")} − b{sup("3")} = {V.a3} − {V.b3} = {V.a3 - V.b3}
            </div>
            <div style={maly}>trzy bloki – każdy ma jeden wymiar a − b = {a - b}</div>
          </>
        )}
        {roznica && etap === 2 && (
          <>
            <div>
              (a − b)(a{sup("2")} + ab + b{sup("2")}) = {a - b} · {a * a + a * b + b * b} = {V.a3 - V.b3}
            </div>
            <div style={maly}>
              płyta grubości a − b, podstawa a{sup("2")} + ab + b{sup("2")} = {a * a} + {a * b} + {b * b}
            </div>
          </>
        )}
      </Label>
    </group>
  );
}

export default function SzescianSumyKlocki() {
  return (
    <SceneCanvas camera={[3.7, 3.6, 5.6]} target={[0, 1.0, 0]} fov={40} minDistance={2.5} maxDistance={16} autoRotate={0.1} swing={0.2} focusDistance={4.2} maxPolarAngle={1.45}>
      <Model />
    </SceneCanvas>
  );
}
