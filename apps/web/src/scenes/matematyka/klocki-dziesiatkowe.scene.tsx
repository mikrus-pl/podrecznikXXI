/**
 * Klocki dziesiątkowe – system pozycyjny w 3D.
 *
 * Kostka (1), słupek z 10 kostek (10), płytka z 10 słupków (100), sześcian z 10 płytek (1000).
 * Kolumny ułożone jak cyfry w zapisie: tysiące | setki | dziesiątki | jedności.
 * Gdy w kolumnie zbierze się 10 klocków, same łączą się w jeden klocek wyższego rzędu („wymiana”).
 *
 * Elementy (id → YAML `parts`): jednosci, dziesiatki, setki, tysiace.
 * Stan (`params` / `state` / `controls`):
 *   tysiace, setki, dziesiatki, jednosci – liczba klocków w kolumnach (0–9),
 *   licz – co chwilę dokładaj jedną kostkę (widać wymianę 10 → 1); suwaki cyfr podążają za modelem (setValue),
 *   rozklad – pokaż rozkład liczby na sumę (2000 + 300 + 0 + 5).
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { AdditiveBlending, BoxGeometry, type Group, type Mesh, type MeshBasicMaterial } from "three";
import { Part, PartMaterial, SceneCanvas, partLook, useFitScale, useScene, useSceneValue, type Vec3 } from "../kit";
import { KOLOR, Label, RZEDY, backOut, bounceOut, easeInOut, gridTexture, noRaycast, useGridBox } from "./wspolne";

const U = 0.2; // krawędź kostki
const TOP = 10 * U;
type Kind = 0 | 1 | 2 | 3; // 0 = jedności, 1 = dziesiątki, 2 = setki, 3 = tysiące

const DIMS: Record<Kind, Vec3> = { 0: [U, U, U], 1: [U, TOP, U], 2: [U, TOP, TOP], 3: [TOP, TOP, TOP] };
/** środki kolumn (x): J, D, S, T */
const X = [4.25, 2.125, -0.765, -3.915] as const;
const T_PITCH = 2.3;

/** Miejsce i-tego klocka danego rodzaju na macie. Kostki i słupki układają się w „ramkę dziesiątkową” 5 × 2. */
function slot(kind: Kind, i: number): Vec3 {
  const c = i % 5;
  const r = Math.floor(i / 5);
  switch (kind) {
    case 0:
      return [X[0] + (c - 2) * 0.28, U / 2, r === 0 ? -0.15 : 0.15];
    case 1:
      return [X[1] + (c - 2) * 0.32, TOP / 2, r === 0 ? -0.2 : 0.2];
    case 2:
      return [X[2] - 1.35 + i * 0.3, TOP / 2, 0];
    case 3:
      return [X[3], TOP / 2, -i * T_PITCH];
  }
}

/** Dokąd leci k-ty z dziesięciu klocków przy wymianie: razem tworzą klocek wyższego rzędu w miejscu `m`. */
function mergeTarget(kind: Kind, k: number, m: number): Vec3 {
  const [x, y, z] = slot((kind + 1) as Kind, m);
  if (kind === 0) return [x, (k + 0.5) * U, z]; // kostki jedna na drugiej → słupek
  if (kind === 1) return [x, y, z - TOP / 2 + (k + 0.5) * U]; // słupki obok siebie → płytka
  return [x - TOP / 2 + (k + 0.5) * U, y, z]; // płytki jedna za drugą → sześcian
}

const MERGE = 0.9; // czas lotu jednego klocka (s)
const STAGGER = 0.05; // opóźnienie kolejnych klocków
const MERGE_TOTAL = MERGE + 9 * STAGGER + 0.15;
const TICK = 0.75; // co ile sekund dokładamy kostkę

interface Anim {
  /** trwająca wymiana: 10 klocków rodzaju `kind` leci na miejsce `slot` w następnej kolumnie */
  merge: { kind: Kind; start: number; slot: number } | null;
  flash: { kind: Kind; slot: number; start: number } | null;
  /** klocek, który właśnie powstał z wymiany (nie „wyskakuje”, tylko błyska) */
  justMerged: { kind: Kind; index: number } | null;
  lastTick: number;
  time: number;
  fast: boolean;
}

const MERGE_TEXT = ["10 jedności = 1 dziesiątka", "10 dziesiątek = 1 setka", "10 setek = 1 tysiąc"];

function Block({ kind, index, anim }: { kind: Kind; index: number; anim: { current: Anim } }) {
  const ref = useRef<Group>(null);
  const born = useRef<number | null>(null);
  const fromMerge = useRef(false);
  const geo = useGridBox(DIMS[kind][0], DIMS[kind][1], DIMS[kind][2], U);
  const tex = useMemo(() => gridTexture(), []);
  const color = RZEDY[kind].kolor;

  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const a = anim.current;
    const t = a.time;
    if (born.current === null) {
      born.current = t;
      const jm = a.justMerged;
      if (jm && jm.kind === kind && jm.index === index) {
        fromMerge.current = true;
        a.justMerged = null;
      }
    }
    const age = a.fast || fromMerge.current ? 10 : t - born.current;
    let [x, y, z] = slot(kind, index);
    const m = a.merge;
    if (m && m.kind === kind && index < 10 && !a.fast) {
      const p = easeInOut((t - m.start - index * STAGGER) / MERGE);
      const [tx, ty, tz] = mergeTarget(kind, index, m.slot);
      x += (tx - x) * p;
      y += (ty - y) * p + Math.sin(Math.PI * p) * (kind === 0 ? 0.7 : 0.45);
      z += (tz - z) * p;
    }
    if (kind === 0) {
      // kostka spada na matę i lekko się odbija
      y += (1 - bounceOut(age / 0.65)) * 1.4;
      g.scale.setScalar(1);
    } else g.scale.setScalar(Math.max(0.001, backOut(age / 0.4)));
    g.position.set(x, y, z);
  });

  return (
    <group ref={ref}>
      <mesh geometry={geo}>
        <PartMaterial color={color} map={tex} baseGlow={0.1} roughness={0.38} />
      </mesh>
    </group>
  );
}

/** Błysk w miejscu, w którym 10 klocków stało się jednym. */
function Flash({ anim }: { anim: { current: Anim } }) {
  const mesh = useRef<Mesh>(null);
  const mat = useRef<MeshBasicMaterial>(null);
  const box = useMemo(() => new BoxGeometry(1, 1, 1), []);
  useFrame(() => {
    const f = anim.current.flash;
    const m = mesh.current;
    if (!m || !mat.current) return;
    const age = f ? anim.current.time - f.start : 99;
    m.visible = !!f && age < 0.8;
    if (!f || !m.visible) return;
    const [w, h, d] = DIMS[f.kind];
    const s = 1.04 + 0.18 * age;
    m.scale.set(w * s, h * s, d * s);
    m.position.set(...slot(f.kind, f.slot));
    mat.current.opacity = 0.85 * (1 - age / 0.8);
  });
  return (
    <mesh ref={mesh} geometry={box} raycast={noRaycast} visible={false}>
      <meshBasicMaterial ref={mat} color="#ffffff" transparent depthWrite={false} blending={AdditiveBlending} />
    </mesh>
  );
}

/** Pole kolumny na macie (klikalne także wtedy, gdy kolumna jest pusta). */
function Zone({ kind, count }: { kind: Kind; count: number }) {
  const ref = useRef<Mesh>(null);
  const width = kind === 0 ? 1.7 : kind === 1 ? 1.85 : kind === 2 ? 3.3 : 2.5;
  const depth = 2.5 + (kind === 3 ? Math.max(0, count - 1) * T_PITCH : 0);
  const target = useRef(depth);
  target.current = depth;
  useFrame((_, dt) => {
    const m = ref.current;
    if (!m) return;
    const d = m.scale.z + (target.current - m.scale.z) * Math.min(1, dt * 6);
    m.scale.z = d;
    m.position.z = kind === 3 ? 1.25 - d / 2 : 0;
  });
  return (
    <mesh ref={ref} position={[X[kind], 0.012, 0]} scale={[width, 1, 2.5]}>
      <boxGeometry args={[1, 0.02, 1]} />
      <PartMaterial color={RZEDY[kind].kolor} opacity={0.22} baseGlow={0.25} roughness={0.6} />
    </mesh>
  );
}

function Counter({ kind, count, merging }: { kind: Kind; count: number; merging: boolean }) {
  const scene = useScene();
  const look = partLook(scene, RZEDY[kind].id);
  const r = RZEDY[kind];
  return (
    <Label position={[X[kind], 0.05, 1.75]} opacity={look.dimmed ? 0.3 : 1}>
      <div
        style={{
          fontSize: 34,
          fontWeight: 700,
          color: merging || count > 9 ? "#ffffff" : r.kolor,
          textShadow: merging ? `0 0 18px ${r.kolor}, 0 0 4px #fff` : undefined,
          transform: look.active ? "scale(1.25)" : undefined,
          transition: "transform 0.3s, color 0.3s",
        }}
      >
        {count}
      </div>
      <div style={{ fontSize: 12, fontFamily: "var(--font-body)", fontWeight: 600, color: r.kolor, marginTop: 4, letterSpacing: 0.5 }}>{r.nazwa}</div>
    </Label>
  );
}

function NumberLabel({ counts, rozklad }: { counts: number[]; rozklad: boolean }) {
  const scene = useScene();
  const selected = scene.active ?? scene.focus;
  const value = counts[0]! + 10 * counts[1]! + 100 * counts[2]! + 1000 * counts[3]!;
  const overflow = counts.some((c) => c > 9);
  const top = counts[3] ? 3 : counts[2] ? 2 : counts[1] ? 1 : 0;
  const places = Array.from({ length: top + 1 }, (_, i) => top - i);
  const idx = RZEDY.findIndex((r) => r.id === selected);
  return (
    <Label position={[0.15, 3.35, -0.6]}>
      <div style={{ fontSize: 50, fontWeight: 700, letterSpacing: 2 }}>
        {overflow ? (
          <span style={{ color: KOLOR.text }}>{value}</span>
        ) : (
          places.map((p) => (
            <span
              key={p}
              style={{
                color: RZEDY[p]!.kolor,
                opacity: idx >= 0 && idx !== p ? 0.3 : 1,
                display: "inline-block",
                transform: idx === p ? "translateY(-6px) scale(1.15)" : undefined,
                transition: "opacity 0.3s, transform 0.3s",
              }}
            >
              {counts[p]}
            </span>
          ))
        )}
      </div>
      {rozklad && !overflow && (
        <div style={{ fontSize: 19, marginTop: 8, fontWeight: 600 }}>
          {places.map((p, i) => (
            <span key={p} style={{ opacity: idx >= 0 && idx !== p ? 0.3 : 1 }}>
              {i > 0 && <span style={{ color: KOLOR.muted }}> + </span>}
              <span style={{ color: RZEDY[p]!.kolor, opacity: counts[p] ? 1 : 0.45 }}>{counts[p]! * 10 ** p}</span>
            </span>
          ))}
        </div>
      )}
    </Label>
  );
}

function Mat() {
  return (
    <group>
      <RoundedBox args={[11.2, 0.16, 3.4]} radius={0.07} smoothness={4} position={[0.1, -0.08, 0]} raycast={noRaycast}>
        <meshPhysicalMaterial color="#17123a" roughness={0.35} metalness={0.15} clearcoat={0.6} clearcoatRoughness={0.3} />
      </RoundedBox>
      {/* listwy oddzielające kolumny */}
      {[(X[0] + X[1]) / 2 - 0.02, (X[1] + X[2]) / 2 + 0.17, (X[2] + X[3]) / 2 - 0.12].map((x) => (
        <mesh key={x} position={[x, 0.03, 0]} raycast={noRaycast}>
          <boxGeometry args={[0.03, 0.03, 3.1]} />
          <meshBasicMaterial color="#6a5fb0" transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  );
}

function clampDigit(v: unknown) {
  const n = Math.round(Number(v) || 0);
  return Math.min(9, Math.max(0, n));
}

function Klocki() {
  const scene = useScene();
  const sJ = clampDigit(useSceneValue("jednosci", 0));
  const sD = clampDigit(useSceneValue("dziesiatki", 0));
  const sS = clampDigit(useSceneValue("setki", 0));
  const sT = clampDigit(useSceneValue("tysiace", 0));
  const licz = !!useSceneValue("licz", false);
  const rozklad = !!useSceneValue("rozklad", false);
  const [counts, setCounts] = useState<number[]>([sJ, sD, sS, sT]);
  const anim = useRef<Anim>({ merge: null, flash: null, justMerged: null, lastTick: 0, time: 0, fast: false });
  anim.current.fast = scene.motion === 0;
  const [merging, setMerging] = useState<Kind | null>(null);
  const countsRef = useRef(counts);
  countsRef.current = counts;

  // suwaki (albo krok przewodnika) ustawiają klocki od nowa – chyba że to tylko echo synchronizacji poniżej
  useEffect(() => {
    const c = countsRef.current;
    if (c[0] === sJ && c[1] === sD && c[2] === sS && c[3] === sT) return;
    anim.current.merge = null;
    setMerging(null);
    setCounts([sJ, sD, sS, sT]);
  }, [sJ, sD, sS, sT]);

  // klocki zmieniły się same (dokładanie kostek, wymiana 10 → 1) → suwaki podążają za modelem.
  // W trakcie wymiany w kolumnie jest chwilowo 10 klocków – wtedy czekamy na koniec animacji.
  useEffect(() => {
    if (counts.some((c) => c > 9) || anim.current.merge) return;
    RZEDY.forEach((r, i) => scene.setValue(r.id, counts[i]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [counts]);

  useEffect(() => {
    anim.current.lastTick = anim.current.time;
  }, [licz]);

  // pełna dziesiątka w kolumnie → zaczynamy wymianę
  useEffect(() => {
    const a = anim.current;
    if (a.merge) return;
    const k = counts.findIndex((n, i) => i < 3 && n >= 10);
    if (k < 0) return;
    a.merge = { kind: k as Kind, start: a.time + (a.fast ? 0 : 0.45), slot: counts[k + 1]! };
    setMerging(k as Kind);
  }, [counts]);

  useFrame((_, dt) => {
    const a = anim.current;
    a.time += Math.min(dt, 0.05);
    const t = a.time;
    if (a.merge) {
      if (a.fast || t - a.merge.start > MERGE_TOTAL) {
        const { kind, slot: s } = a.merge;
        a.merge = null;
        a.justMerged = { kind: (kind + 1) as Kind, index: s };
        a.flash = { kind: (kind + 1) as Kind, slot: s, start: t };
        setMerging(null);
        setCounts((prev) => {
          const n = [...prev];
          n[kind] = n[kind]! - 10;
          n[kind + 1] = n[kind + 1]! + 1;
          return n;
        });
      }
      return;
    }
    if (licz && t - a.lastTick > TICK) {
      a.lastTick = t;
      setCounts((prev) => {
        const v = prev[0]! + 10 * prev[1]! + 100 * prev[2]! + 1000 * prev[3]!;
        return v >= 9999 ? prev : [prev[0]! + 1, prev[1]!, prev[2]!, prev[3]!];
      });
    }
  });

  const m = anim.current.merge;
  const fit = useFitScale(11, 11.7);
  return (
    <group scale={fit}>
      <Mat />
      {([3, 2, 1, 0] as Kind[]).map((kind) => {
        const r = RZEDY[kind];
        const anchor: Vec3 = kind === 0 ? [X[0], 0.55, 0.25] : kind === 3 ? [X[3], TOP + 0.35, 0] : [X[kind], TOP + 0.35, 0];
        return (
          <Part key={r.id} id={r.id} anchor={anchor}>
            <Zone kind={kind} count={counts[kind]!} />
            {Array.from({ length: counts[kind]! }, (_, i) => (
              <Block key={i} kind={kind} index={i} anim={anim} />
            ))}
          </Part>
        );
      })}
      <Flash anim={anim} />
      {([3, 2, 1, 0] as Kind[]).map((kind) => (
        <Counter key={kind} kind={kind} count={counts[kind]!} merging={merging === kind} />
      ))}
      <NumberLabel counts={counts} rozklad={rozklad} />
      {merging !== null && m && (
        <Label position={[slot((merging + 1) as Kind, m.slot)[0], TOP + 0.9, 0.3]} size={15} color="#ffffff">
          <span style={{ padding: "5px 10px", borderRadius: 999, background: "rgba(10,8,30,0.72)", border: `1px solid ${RZEDY[merging + 1]!.kolor}` }}>
            {MERGE_TEXT[merging]}
          </span>
        </Label>
      )}
    </group>
  );
}

export default function KlockiDziesiatkowe() {
  return (
    <SceneCanvas camera={[0.4, 5.4, 9.8]} target={[-0.3, 0.7, -0.9]} fov={40} minDistance={2.2} maxDistance={24} autoRotate={0.18} swing={0.22} focusDistance={3.3} maxPolarAngle={1.45}>
      <Klocki />
    </SceneCanvas>
  );
}
