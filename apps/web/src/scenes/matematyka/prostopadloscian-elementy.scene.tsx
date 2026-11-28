/**
 * Prostopadłościan: ściany, krawędzie, wierzchołki (6 – 12 – 8) i łączna długość krawędzi.
 *
 * Pudełko a × b × c z suwakami wymiarów. Wybór „pokaż” wyróżnia jedną rodzinę elementów i pokazuje, jak ją policzyć:
 * ściany parami (2 + 2 + 2), krawędzie warstwami (4 na dole, 4 na górze, 4 pionowe) albo kierunkami
 * (4 długości, 4 szerokości, 4 wysokości), wierzchołki (4 + 4). Suwak „rozwiń” zdejmuje 12 krawędzi i układa je
 * w cztery rzędy po trzy: czytane kolumnami dają 4·a + 4·b + 4·c, czytane rzędami 4·(a + b + c).
 * Pudełko można postawić na innej ścianie – wtedy inne dwie ściany są podstawami.
 *
 * Elementy (id → YAML `parts`): podstawy, sciany-boczne, krawedzie, wierzcholki, tasiemka.
 * Wartości z `controls` / `state` / `params`:
 *   a, b, c – długość, szerokość, wysokość w cm (domyślnie 8, 5, 3)
 *   pokaz   – "bryla" | "sciany" | "krawedzie" | "wierzcholki" (domyślnie bryla)
 *   grupy   – jak kolorować krawędzie: "kierunki" | "warstwy" (domyślnie kierunki)
 *   podstawy – true: zamiast trzech par ścian wyróżnij 2 podstawy i 4 ściany boczne
 *   stoi    – "plasko" | "na-boku" | "na-czole": na której ścianie stoi pudełko
 *   rozwin  – 0–100: krawędzie odlatują i układają się w tasiemkę (4 rzędy po 3)
 *   czytaj  – "kolumny" (4·a + 4·b + 4·c) | "rzedy" (4·(a + b + c))
 *   wymiary – czy podpisywać trzy krawędzie długościami (domyślnie true)
 */
import { useMemo, useRef, useState, type CSSProperties } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { Quaternion, Vector3, type Group } from "three";
import { Part, PartMaterial, SceneCanvas, damp, useScene, useSceneValue } from "../kit";
import { KOLOR, Label, noRaycast, smoothstep } from "./wspolne";

const NEUTRAL = "#e6e8ff";
const DIR_COLORS = [KOLOR.cyan, KOLOR.sun, KOLOR.pink]; // długość (x), wysokość (y), szerokość (z)
const PAIR_COLORS = [KOLOR.cyan, "#b48cff", KOLOR.sun]; // podstawy (dół–góra), lewa–prawa, przód–tył
const LAYER_COLORS = [KOLOR.cyan, "#b48cff", KOLOR.sun]; // dolne, górne, pionowe

const PILL: CSSProperties = {
  pointerEvents: "none",
  userSelect: "none",
  whiteSpace: "nowrap",
  font: `600 12.5px "Inter", system-ui, sans-serif`,
  color: KOLOR.text,
  background: "rgba(9, 8, 26, 0.74)",
  border: "1px solid rgba(255,255,255,0.18)",
  borderRadius: 999,
  padding: "3px 11px",
};

const num = (v: unknown, d: number) => {
  const n = typeof v === "number" ? v : Number(v);
  return Number.isFinite(n) ? n : d;
};
const bool = (v: unknown) => v === true || v === "true" || v === 1;
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

interface EdgeDef {
  /** oś, wzdłuż której biegnie krawędź: 0 = x (długość), 1 = y (wysokość), 2 = z (szerokość) */
  axis: 0 | 1 | 2;
  /** znaki położenia na dwóch pozostałych osiach (w kolejności rosnących numerów osi) */
  s: [number, number];
}

const EDGES: EdgeDef[] = (() => {
  const out: EdgeDef[] = [];
  for (const axis of [0, 1, 2] as const) for (const s1 of [-1, 1]) for (const s2 of [-1, 1]) out.push({ axis, s: [s1, s2] });
  return out;
})();

const AXES = [new Vector3(1, 0, 0), new Vector3(0, 1, 0), new Vector3(0, 0, 1)];
const X = new Vector3(1, 0, 0);
const Y = new Vector3(0, 1, 0);

function Model() {
  const scene = useScene();
  const a = num(useSceneValue<unknown>("a", 8), 8);
  const b = num(useSceneValue<unknown>("b", 5), 5);
  const c = num(useSceneValue<unknown>("c", 3), 3);
  const pokaz = String(useSceneValue<unknown>("pokaz", "bryla"));
  const grupy = String(useSceneValue<unknown>("grupy", "kierunki"));
  const podstawy = bool(useSceneValue<unknown>("podstawy", false));
  const stoi = String(useSceneValue<unknown>("stoi", "plasko"));
  const rozwin = num(useSceneValue<unknown>("rozwin", 0), 0);
  const czytaj = String(useSceneValue<unknown>("czytaj", "kolumny"));
  const wymiary = bool(useSceneValue<unknown>("wymiary", true));

  const S = Math.min(0.25, 4.0 / (a + b + c)); // jednostek sceny na centymetr
  /** wymiary w układzie pudełka: x = długość, y = wysokość, z = szerokość */
  const dim = useMemo<[number, number, number]>(() => [a * S, c * S, b * S], [a, b, c, S]);
  const cm = [a, c, b];
  const cube = a === b && b === c;

  // na której ścianie stoi: która oś pudełka jest pionowa
  const vert = stoi === "na-boku" ? 2 : stoi === "na-czole" ? 0 : 1;
  const rotTarget = useMemo(() => (stoi === "na-boku" ? [Math.PI / 2, 0] : stoi === "na-czole" ? [0, Math.PI / 2] : [0, 0]) as [number, number], [stoi]);

  const box = useRef<Group>(null);
  const edgeRefs = useRef<(Group | null)[]>([]);
  const rot = useRef<[number, number]>([rotTarget[0], rotTarget[1]]);
  const U = useRef(clamp01(rozwin / 100));
  const [flat, setFlat] = useState(U.current > 0.93);
  const tools = useMemo(() => ({ q0: new Quaternion(), q1: new Quaternion(), home: new Vector3(), tgt: new Vector3(), e: new Vector3() }), []);

  // miejsca w tasiemce: kolumny = długość, szerokość, wysokość (w kolejności wymiarów pudełka: a, b, c), 4 rzędy
  const colOf = (axis: number) => (axis === 0 ? 0 : axis === 2 ? 1 : 2);
  const colLen = [a * S, b * S, c * S];
  const total = colLen[0]! + colLen[1]! + colLen[2]!;
  const rowZ = (r: number) => Math.max(dim[0], dim[1], dim[2]) / 2 + 0.75 + r * 0.26;
  const colX = (col: number) => -total / 2 + (col > 0 ? colLen[0]! : 0) + (col > 1 ? colLen[1]! : 0) + colLen[col]! / 2;
  const slots = useMemo(() => {
    const count = [0, 0, 0];
    return EDGES.map((e) => {
      const col = colOf(e.axis);
      return { col, row: count[col]!++ };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05);
    const instant = !scene.motion;
    // obrót pudełka (stawianie na innej ścianie) i podparcie na stole
    for (let k = 0; k < 2; k++) rot.current[k] = instant || Math.abs(rot.current[k]! - rotTarget[k]!) < 1e-4 ? rotTarget[k]! : damp(rot.current[k]!, rotTarget[k]!, dt, 5);
    const [rx, rz] = rot.current;
    const g = box.current;
    if (g) {
      g.rotation.set(rx, 0, rz);
      // połowa wysokości obróconego pudełka
      const hx = Math.abs(Math.cos(rx)) * dim[1] + Math.abs(Math.sin(rx)) * dim[2];
      const half = (Math.abs(Math.cos(rz)) * hx + Math.abs(Math.sin(rz)) * dim[0]) / 2;
      g.position.set(0, half, 0);
      g.updateMatrixWorld();
    }
    // tasiemka
    const target = clamp01(rozwin / 100);
    U.current = instant || Math.abs(U.current - target) < 5e-4 ? target : damp(U.current, target, dt, 4);
    const u = U.current;
    const { home, tgt, q0, q1, e } = tools;
    for (let i = 0; i < EDGES.length; i++) {
      const ed = EDGES[i]!;
      const ref = edgeRefs.current[i];
      if (!ref || !g) continue;
      const o = [0, 1, 2].filter((k) => k !== ed.axis) as [number, number];
      // dom: środek krawędzi w układzie pudełka → świat
      home.set(0, 0, 0);
      home.setComponent(o[0], (ed.s[0] * dim[o[0]]!) / 2);
      home.setComponent(o[1], (ed.s[1] * dim[o[1]]!) / 2);
      home.applyMatrix4(g.matrixWorld);
      e.copy(AXES[ed.axis]!).applyQuaternion(g.quaternion);
      q0.setFromUnitVectors(Y, e);
      const slot = slots[i]!;
      tgt.set(colX(slot.col), 0.06, rowZ(slot.row));
      q1.setFromUnitVectors(Y, X);
      // krawędzie odlatują po kolei
      const local = smoothstep(clamp01(u * 1.7 - (i / EDGES.length) * 0.7));
      ref.position.lerpVectors(home, tgt, local);
      ref.position.y += Math.sin(Math.PI * local) * 0.7;
      ref.quaternion.slerpQuaternions(q0, q1, local);
    }
    const f = u > 0.93;
    if (f !== flat) setFlat(f);
  });

  const emph = (what: string) => pokaz === "bryla" || pokaz === what;

  const edgeColor = (ed: EdgeDef): string => {
    if (pokaz !== "krawedzie" && rozwin < 1) return NEUTRAL;
    if (grupy === "warstwy" && rozwin < 1) {
      if (ed.axis === vert) return LAYER_COLORS[2]!;
      // krawędź pozioma: na dole czy na górze? – znak położenia na osi pionowej
      const o = [0, 1, 2].filter((k) => k !== ed.axis);
      const sv = ed.s[o.indexOf(vert)]!;
      // przy obrocie o +90° wokół x oś z pudełka patrzy w dół; wokół z – oś x patrzy w górę
      const up = vert === 2 ? -sv : sv;
      return up < 0 ? LAYER_COLORS[0]! : LAYER_COLORS[1]!;
    }
    return DIR_COLORS[ed.axis]!;
  };

  const faces = useMemo(() => {
    const out: { axis: 0 | 1 | 2; sign: number }[] = [];
    for (const axis of [1, 2, 0] as const) for (const sign of [-1, 1]) out.push({ axis, sign });
    return out;
  }, []);

  const sum = 4 * (a + b + c);
  const count = (() => {
    if (pokaz === "sciany") return podstawy ? "6 ścian = 2 podstawy + 4 ściany boczne" : "6 ścian = 2 + 2 + 2";
    if (pokaz === "krawedzie") return grupy === "warstwy" ? "12 krawędzi = 4 na dole + 4 na górze + 4 pionowe" : "12 krawędzi = 4 + 4 + 4";
    if (pokaz === "wierzcholki") return "8 wierzchołków = 4 na dole + 4 na górze";
    return cube ? `sześcian ${a} cm × ${a} cm × ${a} cm` : `${a} cm × ${b} cm × ${c} cm`;
  })();
  // wzór w dwóch wierszach – na telefonie jeden długi wiersz nie mieści się w kadrze
  const formula: [string, string] = cube
    ? [`12 · ${a}`, `= ${sum} cm`]
    : czytaj === "rzedy"
      ? [`4 · (${a} + ${b} + ${c})`, `= 4 · ${a + b + c} = ${sum} cm`]
      : [`4 · ${a} + 4 · ${b} + 4 · ${c}`, `= ${4 * a} + ${4 * b} + ${4 * c} = ${sum} cm`];

  const firstBase = faces.findIndex((f) => f.axis === vert);
  const firstSide = faces.findIndex((f) => f.axis !== vert);

  return (
    <>
      <group ref={box}>
        {faces.map((f, i) => {
          const isBase = f.axis === vert;
          const pairIdx = isBase ? 0 : 1 + [0, 1, 2].filter((k) => k !== vert).indexOf(f.axis);
          const on = pokaz === "sciany";
          const color = on ? (podstawy ? (isBase ? KOLOR.lime : NEUTRAL) : PAIR_COLORS[pairIdx]!) : NEUTRAL;
          const size: [number, number, number] = [dim[0], dim[1], dim[2]];
          size[f.axis] = 0.012;
          const pos: [number, number, number] = [0, 0, 0];
          pos[f.axis] = (f.sign * dim[f.axis]) / 2;
          const anchor: [number, number, number] = [0, 0, 0];
          anchor[f.axis] = f.sign * 0.02;
          return (
            <Part key={i} id={isBase ? "podstawy" : "sciany-boczne"} shell position={pos} anchor={i === firstBase || i === firstSide ? anchor : undefined}>
              <mesh scale={0.985}>
                <boxGeometry args={size} />
                <PartMaterial
                  color={color}
                  opacity={on ? (podstawy && !isBase ? 0.2 : 0.82) : emph("sciany") ? 0.22 : 0.08}
                  roughness={0.5}
                  baseGlow={on ? 0.16 : 0.04}
                  depthWrite={false}
                />
              </mesh>
            </Part>
          );
        })}
        {/* wierzchołki */}
        <Part id="wierzcholki" anchor={[dim[0] / 2, dim[1] / 2, dim[2] / 2]}>
          {[-1, 1].flatMap((sx) =>
            [-1, 1].flatMap((sy) =>
              [-1, 1].map((sz) => (
                <mesh key={`${sx}${sy}${sz}`} position={[(sx * dim[0]) / 2, (sy * dim[1]) / 2, (sz * dim[2]) / 2]} scale={pokaz === "wierzcholki" ? 1.5 : emph("wierzcholki") ? 1 : 0.6}>
                  <sphereGeometry args={[0.062, 20, 14]} />
                  <PartMaterial color={pokaz === "wierzcholki" ? KOLOR.lime : NEUTRAL} baseGlow={pokaz === "wierzcholki" ? 0.5 : 0.1} roughness={0.35} />
                </mesh>
              )),
            ),
          )}
        </Part>
        {/* długości trzech krawędzi wychodzących z jednego wierzchołka */}
        {wymiary &&
          rozwin < 1 &&
          [0, 1, 2].map((k) => {
            // długość: środek dolnej przedniej krawędzi; wysokość: lewa przednia krawędź; szerokość: prawa dolna krawędź
            const p: [number, number, number] =
              k === 0 ? [0, -dim[1] / 2 - 0.17, dim[2] / 2 + 0.16] : k === 1 ? [-dim[0] / 2 - 0.34, 0, dim[2] / 2 + 0.04] : [dim[0] / 2 + 0.36, -dim[1] / 2 - 0.04, 0];
            return (
              <Label key={k} position={p} size={13} color={pokaz === "krawedzie" && grupy !== "warstwy" ? DIR_COLORS[k] : KOLOR.text}>
                {cm[k]} cm
              </Label>
            );
          })}
      </group>

      {/* 12 krawędzi – poza grupą pudełka, bo potrafią odlecieć i ułożyć się w tasiemkę */}
      <Part id="krawedzie" anchor={[dim[0] / 2, dim[1] + 0.1, 0]}>
        {EDGES.map((ed, i) => (
          <group
            key={i}
            ref={(g) => {
              edgeRefs.current[i] = g;
            }}
          >
            <mesh scale={[1, dim[ed.axis] - 0.02, 1]}>
              <cylinderGeometry args={[pokaz === "krawedzie" || rozwin >= 1 ? 0.042 : 0.026, pokaz === "krawedzie" || rozwin >= 1 ? 0.042 : 0.026, 1, 12]} />
              <PartMaterial color={edgeColor(ed)} baseGlow={pokaz === "krawedzie" || rozwin >= 1 ? 0.35 : 0.1} roughness={0.4} opacity={emph("krawedzie") || rozwin >= 1 ? 1 : 0.45} />
            </mesh>
          </group>
        ))}
      </Part>

      {/* tasiemka: podpisy kolumn albo rzędów i wzór */}
      <Part id="tasiemka" anchor={[0, 0.2, rowZ(1.5)]} />
      {flat && (
        <>
          {cube ? null : czytaj === "rzedy" ? (
            <Label position={[0, 0.06, rowZ(-1.1)]} size={12}>
              w każdym rzędzie {a} + {b} + {c} = {a + b + c}
            </Label>
          ) : (
            [0, 1, 2].map((col) => (
              <Label key={col} position={[colX(col), 0.06, rowZ(-1.1)]} size={12} color={DIR_COLORS[col === 0 ? 0 : col === 1 ? 2 : 1]}>
                4 · {[a, b, c][col]}
              </Label>
            ))
          )}
          <Html position={[0, 0.06, rowZ(5.2)]} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
            <div style={{ ...PILL, borderColor: KOLOR.lime, borderRadius: 12, textAlign: "center", lineHeight: 1.4 }}>
              <div>{formula[0]}</div>
              <div style={{ color: KOLOR.lime }}>{formula[1]}</div>
            </div>
          </Html>
        </>
      )}

      <Html position={[0, Math.max(dim[0], dim[1], dim[2]) + 0.75, 0]} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
        <div style={PILL}>{count}</div>
      </Html>

      <mesh rotation-x={-Math.PI / 2} position={[0, -0.012, 0.6]} raycast={noRaycast}>
        <circleGeometry args={[4.8, 64]} />
        <meshBasicMaterial color="#5b8cff" transparent opacity={0.07} depthWrite={false} toneMapped={false} />
      </mesh>
    </>
  );
}

export default function ProstopadloscianElementyScene() {
  return (
    <SceneCanvas camera={[2.0, 4.4, 7.8]} target={[0, 0.45, 0.8]} fov={40} minDistance={3} maxDistance={18} autoRotate={0.1} swing={0.3} focusDistance={5.5} maxPolarAngle={1.5}>
      <Model />
    </SceneCanvas>
  );
}

