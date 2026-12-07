/**
 * Odmiany alotropowe węgla w 3D: diament, grafit, grafen, fuleren C₆₀ – scena 3D (przestrzeń jest tu treścią:
 * sieć tetraedryczna kontra płaskie warstwy kontra zamknięta klatka). Chemia LO, zakres rozszerzony (zespół: C1a).
 * Lekcja: `oddzialywania-miedzyczasteczkowe-krysztaly-i-alotropia`.
 *
 * Geometria z prawdziwych odległości: diament – sieć regularna, a = 0,357 nm, C–C 0,154 nm, kąty 109,5°
 * (wycinek kulisty wokół jednego atomu); grafit – warstwy sześciokątów, C–C 0,142 nm, odstęp warstw 0,335 nm,
 * ułożenie ABA; grafen – jedna warstwa; fuleren C₆₀ – ścięty dwudziestościan (12 pięciokątów, 20 sześciokątów),
 * współrzędne z permutacji (0, ±1, ±3φ), (±1, ±(2 + φ), ±2φ), (±φ, ±2, ±(2φ + 1)). Atomy są narysowane mniejsze,
 * niż wynikałoby z promieni (model kulkowo-pręcikowy).
 *
 * Elementy (`parts`): "siec" (atomy i wiązania), "tetraedr" (atom diamentu i jego 4 sąsiedzi, kąt 109,5°),
 *   "warstwa" (górna warstwa grafitu), "odstep" (odległość warstw grafitu), "chmura-pi" (zdelokalizowane elektrony π
 *   nad i pod warstwą), "pieciokaty" (pierścienie pięcioczłonowe fulerenu).
 * Klucze stanu (`controls` / `state` / `params`):
 *   odmiana – "diament" | "grafit" | "grafen" | "fuleren" (domyślnie "diament")
 *   pi      – true: chmura elektronów π nad i pod warstwami (grafit, grafen) (domyślnie false)
 *   przesun – 0–100: przesunięcie górnej warstwy grafitu wzdłuż warstwy (słabe oddziaływania między warstwami)
 */
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import { Matrix4, Quaternion, Vector3, type Group, type InstancedMesh } from "three";
import { Part, PartMaterial, SceneCanvas, useScene, useSceneValue } from "../kit";

type V3 = [number, number, number];
/** 1 Å → S jednostek sceny */
const S = 0.5;
const KOL = { wegiel: "#9aa0b8", akcent: "#c6ff3d", pi: "#a08bff", wiazanie: "#d0cee0", piec: "#a08bff" };

/* ───────────────────────── geometria (Å) ───────────────────────── */

function pary(pts: Vector3[], d: number, tol = 0.12): [number, number][] {
  const out: [number, number][] = [];
  for (let i = 0; i < pts.length; i++)
    for (let j = i + 1; j < pts.length; j++) if (Math.abs(pts[i]!.distanceTo(pts[j]!) - d) < tol) out.push([i, j]);
  return out;
}

function diament() {
  const a = 3.567;
  const fcc: V3[] = [[0, 0, 0], [0, 0.5, 0.5], [0.5, 0, 0.5], [0.5, 0.5, 0]];
  const pts: Vector3[] = [];
  const R = 4.6;
  for (let i = -2; i <= 2; i++)
    for (let j = -2; j <= 2; j++)
      for (let k = -2; k <= 2; k++)
        for (const b of fcc)
          for (const s of [0, 0.25]) {
            const p = new Vector3((i + b[0] + s) * a, (j + b[1] + s) * a, (k + b[2] + s) * a);
            if (p.length() < R) pts.push(p);
          }
  // obrót: jedno wiązanie atomu centralnego pionowo w górę
  const q = new Quaternion().setFromUnitVectors(new Vector3(1, 1, 1).normalize(), new Vector3(0, 1, 0));
  pts.forEach((p) => p.applyQuaternion(q));
  const d = (Math.sqrt(3) / 4) * a;
  const wiaz = pary(pts, d);
  const c = pts.findIndex((p) => p.length() < 0.01);
  const sasiedzi = wiaz.filter(([x, y]) => x === c || y === c).map(([x, y]) => (x === c ? y : x));
  return { pts, wiaz, c, sasiedzi };
}

/** plaster sześciokątów (C–C 1,42 Å) w płaszczyźnie xz na wysokości y, przesunięty o (dx, dz) */
function warstwa(R: number, y: number, dx = 0, dz = 0): Vector3[] {
  const d = 1.42;
  const out: Vector3[] = [];
  for (let i = -8; i <= 8; i++)
    for (let j = -8; j <= 8; j++)
      for (const bz of [0, d]) {
        const x = i * Math.sqrt(3) * d + j * (Math.sqrt(3) / 2) * d + dx;
        const z = j * 1.5 * d + bz + dz;
        if (Math.hypot(x, z - d / 2) < R) out.push(new Vector3(x, y, z));
      }
  return out;
}

function fuleren() {
  const f = (1 + Math.sqrt(5)) / 2;
  const baza: V3[] = [];
  const znaki = (v: V3) => {
    const out: V3[] = [];
    for (const sx of [1, -1]) for (const sy of [1, -1]) for (const sz of [1, -1]) out.push([v[0] * sx, v[1] * sy, v[2] * sz]);
    return out;
  };
  for (const v of [[0, 1, 3 * f], [1, 2 + f, 2 * f], [f, 2, 2 * f + 1]] as V3[])
    for (const s of znaki(v)) for (const p of [[s[0], s[1], s[2]], [s[1], s[2], s[0]], [s[2], s[0], s[1]]] as V3[]) if (!baza.some((b) => b[0] === p[0] && b[1] === p[1] && b[2] === p[2])) baza.push(p);
  const k = 1.42 / 2; // krawędź 2 → 1,42 Å
  const pts = baza.map((p) => new Vector3(p[0] * k, p[1] * k, p[2] * k));
  const wiaz = pary(pts, 1.42, 0.05);
  // pięciokąty: atomy najbliżej tego samego wierzchołka dwudziestościanu
  const ikos: Vector3[] = [];
  for (const s of znaki([0, 1, f])) for (const p of [[s[0], s[1], s[2]], [s[1], s[2], s[0]], [s[2], s[0], s[1]]] as V3[]) {
    const v = new Vector3(...p).normalize();
    if (!ikos.some((w) => w.distanceTo(v) < 1e-6)) ikos.push(v);
  }
  const grupa = pts.map((p) => {
    const n = p.clone().normalize();
    let best = 0;
    ikos.forEach((v, i) => {
      if (v.dot(n) > ikos[best]!.dot(n)) best = i;
    });
    return best;
  });
  const piec = wiaz.filter(([a, b]) => grupa[a] === grupa[b]);
  const reszta = wiaz.filter(([a, b]) => grupa[a] !== grupa[b]);
  return { pts, piec, reszta };
}

/* ───────────────────────── rysowanie wielu kulek i pręcików ───────────────────────── */

const tmpM = new Matrix4();
const tmpQ = new Quaternion();
const tmpV = new Vector3();
const UP = new Vector3(0, 1, 0);

function Kulki({ pts, r, kolor, glow = 0.06 }: { pts: Vector3[]; r: number; kolor: string; glow?: number }) {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    pts.forEach((p, i) => {
      tmpM.compose(tmpV.copy(p).multiplyScalar(S), tmpQ.identity(), new Vector3(r, r, r));
      m.setMatrixAt(i, tmpM);
    });
    m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
  }, [pts, r]);
  return (
    <instancedMesh key={pts.length} ref={ref} args={[undefined, undefined, pts.length]}>
      <sphereGeometry args={[1, 24, 16]} />
      <PartMaterial color={kolor} baseGlow={glow} />
    </instancedMesh>
  );
}

function Precki({ pts, wiaz, r, kolor, glow = 0.05 }: { pts: Vector3[]; wiaz: [number, number][]; r: number; kolor: string; glow?: number }) {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const m = ref.current;
    if (!m) return;
    wiaz.forEach(([a, b], i) => {
      const A = pts[a]!.clone().multiplyScalar(S);
      const B = pts[b]!.clone().multiplyScalar(S);
      const d = B.clone().sub(A);
      tmpQ.setFromUnitVectors(UP, d.clone().normalize());
      tmpM.compose(A.add(B).multiplyScalar(0.5), tmpQ, new Vector3(r, d.length(), r));
      m.setMatrixAt(i, tmpM);
    });
    m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
  }, [pts, wiaz, r]);
  if (!wiaz.length) return null;
  return (
    <instancedMesh key={wiaz.length} ref={ref} args={[undefined, undefined, wiaz.length]}>
      <cylinderGeometry args={[1, 1, 1, 12]} />
      <PartMaterial color={kolor} baseGlow={glow} />
    </instancedMesh>
  );
}

function useUstalone() {
  const [ok, setOk] = useState(false);
  useEffect(() => {
    let id = requestAnimationFrame(() => {
      id = requestAnimationFrame(() => setOk(true));
    });
    return () => cancelAnimationFrame(id);
  }, []);
  return ok;
}
function Podpis({ p, children, kolor = "#e8e6f5" }: { p: V3; children: ReactNode; kolor?: string }) {
  const ok = useUstalone();
  if (!ok) return null;
  return (
    <Html position={p} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
      <div style={{ whiteSpace: "nowrap", font: "650 14px/1.2 var(--font-body, Inter, sans-serif)", color: kolor, background: "rgba(8, 8, 26, 0.78)", border: `1px solid ${kolor}55`, borderRadius: 999, padding: "2px 9px 3px" }}>
        {children}
      </div>
    </Html>
  );
}

/* ───────────────────────── odmiany ───────────────────────── */

function Diament() {
  const g = useMemo(diament, []);
  const reszta = useMemo(() => g.wiaz.filter(([a, b]) => a !== g.c && b !== g.c), [g]);
  const tetra = useMemo(() => g.wiaz.filter(([a, b]) => a === g.c || b === g.c), [g]);
  const zwykle = useMemo(() => g.pts.filter((_, i) => i !== g.c && !g.sasiedzi.includes(i)), [g]);
  const wyr = useMemo(() => [g.pts[g.c]!, ...g.sasiedzi.map((i) => g.pts[i]!)], [g]);
  const a = g.pts[g.sasiedzi[0]!]!;
  const b = g.pts[g.sasiedzi[1]!]!;
  const luk = useMemo(() => {
    const u = a.clone().normalize();
    const w = b.clone().normalize().sub(u.clone().multiplyScalar(u.dot(b.clone().normalize()))).normalize();
    const kat = a.angleTo(b);
    const out: V3[] = [];
    for (let i = 0; i <= 30; i++) {
      const t = (kat * i) / 30;
      const p = u.clone().multiplyScalar(Math.cos(t)).add(w.clone().multiplyScalar(Math.sin(t))).multiplyScalar(0.55);
      out.push([p.x, p.y, p.z]);
    }
    const mid = u.clone().add(b.clone().normalize()).normalize().multiplyScalar(0.95);
    return { out, mid: [mid.x, mid.y, mid.z] as V3 };
  }, [a, b]);
  return (
    <>
      <Part id="siec">
        <Kulki pts={zwykle} r={0.17} kolor={KOL.wegiel} />
        <Precki pts={g.pts} wiaz={reszta} r={0.045} kolor={KOL.wiazanie} />
      </Part>
      <Part id="tetraedr" anchor={[0, 1.0, 0]}>
        <Kulki pts={wyr} r={0.2} kolor={KOL.akcent} glow={0.25} />
        <Precki pts={g.pts} wiaz={tetra} r={0.06} kolor={KOL.akcent} glow={0.25} />
        <Line points={luk.out} color="#e8e6f5" lineWidth={2} />
        <Podpis p={luk.mid}>109,5°</Podpis>
      </Part>
    </>
  );
}

function Warstwy({ ile, pi, przesun }: { ile: number; pi: boolean; przesun: number }) {
  const R = ile === 1 ? 6.2 : 5.2;
  const dy = 3.35;
  const y0 = -((ile - 1) * dy) / 2;
  const dolne = useMemo(() => Array.from({ length: Math.max(0, ile - 1) }, (_, k) => warstwa(R, y0 + k * dy, 0, k % 2 ? 1.42 : 0)), [ile, R, y0]);
  const gorna = useMemo(() => warstwa(R, y0 + (ile - 1) * dy, 0, (ile - 1) % 2 ? 1.42 : 0), [ile, R, y0]);
  const wDolne = useMemo(() => dolne.map((w) => pary(w, 1.42)), [dolne]);
  const wGorna = useMemo(() => pary(gorna, 1.42), [gorna]);
  const gora = useRef<Group>(null);
  const scene = useScene();
  const cel = (przesun / 100) * 2.46 * 1.5 * S; // do półtora okresu sieci (0,37 nm)
  useFrame((_, dt) => {
    const g = gora.current;
    if (!g) return;
    g.position.x = scene.motion ? g.position.x + (cel - g.position.x) * (1 - Math.exp(-6 * dt)) : cel;
  });
  const chmura = (y: number, key: string) =>
    [0.75, -0.75].map((o) => (
      <mesh key={`${key}${o}`} position={[0, (y + o) * S, 0.71 * S]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[(R + 0.2) * S, 48]} />
        <PartMaterial color={KOL.pi} opacity={0.2} side={2} baseGlow={0.25} />
      </mesh>
    ));
  return (
    <>
      <Part id="siec">
        {dolne.map((w, k) => (
          <group key={k}>
            <Kulki pts={w} r={0.16} kolor={KOL.wegiel} />
            <Precki pts={w} wiaz={wDolne[k]!} r={0.045} kolor={KOL.wiazanie} />
          </group>
        ))}
      </Part>
      <group ref={gora}>
        <Part id="warstwa" anchor={[R * S * 0.7, (y0 + (ile - 1) * dy) * S + 0.35, 0]}>
          <Kulki pts={gorna} r={0.16} kolor={ile > 1 ? "#b9c8e8" : KOL.wegiel} />
          <Precki pts={gorna} wiaz={wGorna} r={0.045} kolor={KOL.wiazanie} />
        </Part>
        {pi && <Part id="chmura-pi">{chmura(y0 + (ile - 1) * dy, "g")}</Part>}
      </group>
      {pi && ile > 1 && <Part id="chmura-pi">{dolne.map((_, k) => chmura(y0 + k * dy, `d${k}`))}</Part>}
      {ile > 1 && (
        <Part id="odstep" anchor={[-(R + 0.6) * S, y0 * S + (dy * S) / 2, 0]}>
          <Line points={[[-(R + 0.6) * S, (y0 + dy) * S, 0], [-(R + 0.6) * S, y0 * S, 0]]} color="#e8e6f5" lineWidth={2} dashed dashSize={0.08} gapSize={0.06} />
          <Podpis p={[-(R + 0.6) * S - 0.05, (y0 + dy / 2) * S, 0]}>0,335 nm</Podpis>
        </Part>
      )}
    </>
  );
}

function Fuleren() {
  const g = useMemo(fuleren, []);
  return (
    <>
      <Part id="siec">
        <Kulki pts={g.pts} r={0.16} kolor={KOL.wegiel} />
        <Precki pts={g.pts} wiaz={g.reszta} r={0.05} kolor={KOL.wiazanie} />
      </Part>
      <Part id="pieciokaty" anchor={[0, 2.0, 0]}>
        <Precki pts={g.pts} wiaz={g.piec} r={0.055} kolor={KOL.piec} glow={0.3} />
      </Part>
    </>
  );
}

const OPIS: Record<string, { t: string; linie: string[] }> = {
  diament: { t: "diament · kryształ kowalencyjny", linie: ["każdy atom C (sp³): 4 wiązania σ, kąty 109,5°", "sieć przestrzenna – wszystkie elektrony w wiązaniach σ"] },
  grafit: { t: "grafit · kryształ kowalencyjny warstwowy", linie: ["w warstwie C (sp²): 3 wiązania σ co 120° + elektron π", "między warstwami słabe siły van der Waalsa"] },
  grafen: { t: "grafen · jedna warstwa grafitu", linie: ["C (sp²): sześciokąty o grubości jednego atomu", "elektrony π wspólne dla całej warstwy"] },
  fuleren: { t: "fuleren C₆₀ · kryształ molekularny", linie: ["zamknięta cząsteczka: 12 pięciokątów i 20 sześciokątów", "osobne cząsteczki C₆₀ łączą słabe siły van der Waalsa"] },
};

export default function KrysztalAlotropiaWegla() {
  const odmianaIn = String(useSceneValue("odmiana", "diament"));
  const odmiana = OPIS[odmianaIn] ? odmianaIn : "diament";
  const pi = !!useSceneValue("pi", false);
  const przesun = Math.max(0, Math.min(100, Number(useSceneValue("przesun", 0)) || 0));
  const scene = useScene();
  const grp = useRef<Group>(null);
  const k = useRef(1);
  useEffect(() => {
    k.current = scene.motion ? 0.85 : 1;
  }, [odmiana, scene.motion]);
  const opis = OPIS[odmiana]!;
  return (
    <>
      <SceneCanvas camera={[3.6, 3.2, 9.6]} target={[0, -0.7, 0]} fov={40} minDistance={3} maxDistance={16} focusDistance={6}>
        <Skala grp={grp} k={k} />
        <group ref={grp}>
          {odmiana === "diament" && <Diament />}
          {odmiana === "grafit" && <Warstwy ile={3} pi={pi} przesun={przesun} />}
          {odmiana === "grafen" && <Warstwy ile={1} pi={pi} przesun={0} />}
          {odmiana === "fuleren" && <Fuleren />}
        </group>
      </SceneCanvas>
      <div
        aria-live="polite"
        style={{
          position: "absolute",
          bottom: 10,
          left: 10,
          maxWidth: "min(92%, 440px)",
          zIndex: 3,
          pointerEvents: "none",
          background: "rgba(8, 8, 26, 0.74)",
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: 12,
          padding: "7px 11px 8px",
          font: "500 clamp(13px, 1.7cqi, 15px)/1.35 var(--font-body, Inter, sans-serif)",
          color: "#c9c7dc",
        }}
      >
        <div style={{ color: "#f2f1f8", fontWeight: 700, fontSize: "1.1em" }}>{opis.t}</div>
        {opis.linie.map((l, i) => (
          <div key={i} className="kaw-dalsza">
            {l}
          </div>
        ))}
        {/* na wąskim płótnie (telefon) tylko tytuł – ramka nie zasłania modelu; opis jest w krokach */}
        <style>{`@container (max-width: 520px) { .kaw-dalsza { display: none; } }`}</style>
      </div>
    </>
  );
}

/** łagodne „wejście” modelu po zmianie odmiany (bez setState co klatkę) */
function Skala({ grp, k }: { grp: RefObject<Group | null>; k: RefObject<number> }) {
  useFrame((_, dt) => {
    k.current += (1 - k.current) * (1 - Math.exp(-9 * dt));
    grp.current?.scale.setScalar(k.current);
  });
  return null;
}
