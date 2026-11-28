/**
 * Bryły obrotowe (3D) – płaska figura na patyczku obraca się wokół osi i zakreśla bryłę.
 *
 *   prostokąt obracany wokół boku            → walec (dwie kołowe podstawy + powierzchnia boczna)
 *   trójkąt prostokątny wokół przyprostokątnej → stożek (jedna podstawa, czubek, powierzchnia boczna)
 *   półkole wokół średnicy                    → kula (sama zakrzywiona powierzchnia)
 *
 * Suwak kąta pokazuje „ślad” figury po części obrotu; przełącznik kręci chorągiewką bez przerwy.
 * Koła podstaw mają kolor podstaw (jak w scenie graniastosłupów), powierzchnia boczna – kolor ścian bocznych.
 *
 * Elementy (id → YAML `parts`): os, figura, powierzchnia-boczna, podstawa.
 * Stan (`controls` / `state`):
 *   figura – "prostokat" | "trojkat" | "polkole"
 *   kat    – kąt obrotu w stopniach, 0–360
 *   krec   – true: figura kręci się bez przerwy (ślad dorasta do pełnej bryły)
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { BufferGeometry, DoubleSide, Float32BufferAttribute, LatheGeometry, Vector2, type Group } from "three";
import { Part, PartMaterial, SceneCanvas, damp, useFitScale, useScene, useSceneValue } from "../kit";
import { Label, noRaycast } from "./wspolne";

const SEG = 72; // co 5°
const RW = 1.25; // promień walca i stożka
const HW = 2.3; // wysokość walca i stożka
const RK = 1.25; // promień kuli
const C_BASE = "#38e8ff";
const G_BASE = "#0a6f88";
const C_SIDE = "#8b6cff";
const G_SIDE = "#4630b4";
const C_FLAG = "#ffcc33";
const BODY = "var(--font-body, 'Inter', system-ui, sans-serif)";

type Figure = "prostokat" | "trojkat" | "polkole";
const NAZWA: Record<Figure, string> = { prostokat: "walec", trojkat: "stożek", polkole: "kula" };

const num = (v: unknown, d: number) => {
  const x = typeof v === "number" ? v : Number(v);
  return Number.isFinite(x) ? x : d;
};
const bool = (v: unknown) => v === true || v === "true" || v === 1;

/** Fragmenty tworzącej: każdy zakreśla osobną powierzchnię (koło podstawy albo powierzchnię boczną). */
function profile(f: Figure): { part: "podstawa" | "powierzchnia-boczna"; pts: Vector2[] }[] {
  if (f === "prostokat")
    return [
      { part: "podstawa", pts: [new Vector2(0, 0), new Vector2(RW, 0)] },
      { part: "powierzchnia-boczna", pts: [new Vector2(RW, 0), new Vector2(RW, HW)] },
      { part: "podstawa", pts: [new Vector2(RW, HW), new Vector2(0, HW)] },
    ];
  if (f === "trojkat")
    return [
      { part: "podstawa", pts: [new Vector2(0, 0), new Vector2(RW, 0)] },
      { part: "powierzchnia-boczna", pts: [new Vector2(RW, 0), new Vector2(0, HW)] },
    ];
  const arc: Vector2[] = [];
  for (let i = 0; i <= 28; i++) {
    const a = -Math.PI / 2 + (Math.PI * i) / 28;
    arc.push(new Vector2(Math.max(0, RK * Math.cos(a)), RK + RK * Math.sin(a)));
  }
  return [{ part: "powierzchnia-boczna", pts: arc }];
}

/** Płaska figura w płaszczyźnie (promień, wysokość) – „chorągiewka”. */
function flagGeometry(f: Figure): BufferGeometry {
  let pts: [number, number][];
  if (f === "prostokat")
    pts = [
      [0, 0],
      [RW, 0],
      [RW, HW],
      [0, HW],
    ];
  else if (f === "trojkat")
    pts = [
      [0, 0],
      [RW, 0],
      [0, HW],
    ];
  else {
    pts = [];
    for (let i = 0; i <= 28; i++) {
      const a = -Math.PI / 2 + (Math.PI * i) / 28;
      pts.push([RK * Math.cos(a), RK + RK * Math.sin(a)]);
    }
  }
  const pos: number[] = [];
  for (let i = 1; i < pts.length - 1; i++) pos.push(pts[0]![0], pts[0]![1], 0, pts[i]![0], pts[i]![1], 0, pts[i + 1]![0], pts[i + 1]![1], 0);
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.computeVertexNormals();
  return g;
}

function Model() {
  const scene = useScene();
  const raw = String(useSceneValue<unknown>("figura", "prostokat"));
  const figura: Figure = raw === "trojkat" || raw === "polkole" ? raw : "prostokat";
  const kat = Math.min(360, Math.max(0, num(useSceneValue<unknown>("kat", 0), 0)));
  const spin = bool(useSceneValue<unknown>("krec", false));
  const fit = useFitScale(4.6, 8.6, { height: 4.4 });

  const pieces = useMemo(() => profile(figura).map((p) => ({ ...p, geo: new LatheGeometry(p.pts, SEG, Math.PI / 2, Math.PI * 2) })), [figura]);
  const flag = useMemo(() => flagGeometry(figura), [figura]);
  useEffect(
    () => () => {
      for (const p of pieces) p.geo.dispose();
      flag.dispose();
    },
    [pieces, flag],
  );
  const flagGroup = useRef<Group>(null);
  const st = useRef({ angle: kat, sweep: kat, segs: -1, fig: "" });
  const [full, setFull] = useState(kat >= 359.5);
  const tag = useRef<HTMLSpanElement>(null);

  useFrame((_, dt) => {
    const s = st.current;
    const d = Math.min(dt, 0.05);
    if (spin && scene.motion) {
      s.angle += 200 * d;
      s.sweep = Math.min(360, Math.max(s.sweep, s.angle));
    } else if (spin) {
      s.angle = 360;
      s.sweep = 360;
    } else {
      if (s.angle > 360) s.angle = s.angle % 360;
      s.angle = scene.motion === 0 || Math.abs(s.angle - kat) < 0.05 ? kat : damp(s.angle, kat, dt, 6);
      s.sweep = s.angle;
    }
    if (flagGroup.current) flagGroup.current.rotation.y = (s.angle * Math.PI) / 180;
    const segs = Math.min(SEG, Math.round((s.sweep / 360) * SEG));
    if (segs !== s.segs || s.fig !== figura) {
      s.segs = segs;
      s.fig = figura;
      for (const p of pieces) p.geo.setDrawRange(0, segs * (p.pts.length - 1) * 6);
    }
    const isFull = s.sweep >= 359.5;
    if (isFull !== full) setFull(isFull);
    const txt = `${Math.round(s.sweep)}°`;
    if (tag.current && tag.current.textContent !== txt) tag.current.textContent = txt;
  });

  const top = figura === "polkole" ? 2 * RK : HW;
  return (
    <group scale={fit}>
      {/* ślad figury: powierzchnie zakreślone przez jej boki */}
      {pieces.map((p, i) => (
        <Part key={`${figura}${i}`} id={p.part} shell anchor={p.part === "podstawa" ? [0.5, i === 0 ? 0 : HW, 0.6] : [0, top * 0.5, figura === "polkole" ? RK : RW * (figura === "trojkat" ? 0.55 : 1)]}>
          <mesh geometry={p.geo}>
            <PartMaterial
              color={p.part === "podstawa" ? C_BASE : C_SIDE}
              glow={p.part === "podstawa" ? G_BASE : G_SIDE}
              opacity={0.46}
              baseGlow={0.14}
              roughness={0.35}
              side={DoubleSide}
              depthWrite={false}
            />
          </mesh>
        </Part>
      ))}

      {/* patyczek = oś obrotu */}
      <Part id="os" anchor={[0, top + 0.55, 0]}>
        <mesh position={[0, top / 2 + 0.1, 0]}>
          <cylinderGeometry args={[0.035, 0.035, top + 1.1, 12]} />
          <PartMaterial color="#f4f2ff" baseGlow={0.3} roughness={0.4} />
        </mesh>
      </Part>

      {/* chorągiewka: w miejscu startu blady zarys, a bieżące położenie – pełny kolor */}
      <mesh geometry={flag} raycast={noRaycast}>
        <meshBasicMaterial color={C_FLAG} transparent opacity={0.13} side={DoubleSide} depthWrite={false} />
      </mesh>
      <group ref={flagGroup}>
        <Part id="figura" anchor={[figura === "polkole" ? RK * 0.6 : RW * 0.5, top * 0.5, 0.02]}>
          <mesh geometry={flag}>
            <PartMaterial color={C_FLAG} glow="#8a6500" baseGlow={0.2} roughness={0.5} side={DoubleSide} />
          </mesh>
        </Part>
      </group>

      <Label position={[0, -0.45, 1.9]} size={14}>
        <span
          style={{
            fontFamily: BODY,
            fontWeight: 700,
            padding: "5px 12px",
            borderRadius: 999,
            background: "rgba(10,8,30,0.82)",
            border: "1px solid rgba(255,255,255,0.16)",
            textShadow: "none",
          }}
        >
          {full ? (
            <span style={{ color: "#c6ff3d" }}>pełny obrót: {NAZWA[figura]}</span>
          ) : (
            <>
              obrót o <span ref={tag}>{Math.round(kat)}°</span>
            </>
          )}
        </span>
      </Label>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.04, 0]} raycast={noRaycast}>
        <circleGeometry args={[3.6, 64]} />
        <meshBasicMaterial color="#1b1646" transparent opacity={0.55} depthWrite={false} />
      </mesh>
    </group>
  );
}

export default function BrylyObrotowe() {
  return (
    <SceneCanvas camera={[2.9, 3.1, 6.3]} target={[0, 1.05, 0]} fov={40} minDistance={3} maxDistance={18} autoRotate={0.12} swing={0.22} focusDistance={6.5} maxPolarAngle={1.5}>
      <Model />
    </SceneCanvas>
  );
}
