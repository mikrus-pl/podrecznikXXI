/**
 * Hybrydyzacja, VSEPR, wiązania σ i π oraz polarność cząsteczek – scena 3D (przestrzeń jest tu treścią:
 * kąty między wiązaniami, wolne pary, ułożenie orbitali). Chemia LO, zakres rozszerzony (zespół: C1a).
 * Lekcje: `hybrydyzacja-vsepr-i-wiazania-sigma-pi`, `liczby-kwantowe-orbitale-i-konfiguracje` (kształty orbitali).
 *
 * Dwa tryby (`tryb`):
 * 1. "czasteczka" (domyślny) – model kulkowo-pręcikowy wybranej cząsteczki (`czasteczka`): BeCl₂, CO₂, BF₃, SO₂, CH₄,
 *    NH₃, H₂O, C₂H₄, C₂H₂. Geometria z prawdziwych długości wiązań (Å) i kątów (CH₄ 109,5°, NH₃ 107°, H₂O 104,5°,
 *    SO₂ 119°, BF₃ 120°, CO₂ i BeCl₂ 180°; w C₂H₄ kąty zaokrąglone do 120°). Na atomie centralnym wolne pary
 *    elektronowe (niebieskie płaty z dwiema kropkami), łuk z kątem liczonym z modelu, w ramce u góry: LP = σ + wolne
 *    pary → hybrydyzacja i kształt. Przełącznik `dipole`: przesunięcia gęstości elektronowej w wiązaniach (żółte strzałki
 *    od δ⁺ do δ⁻, długość ∝ ΔE w skali Paulinga, jak w scenie `wiazanie-kowalencyjne-i-dipol`) i ich suma (limonkowa
 *    strzałka albo „suma = 0”). Przełącznik `pi`: wiązanie σ jako jeden pręcik na osi, każde wiązanie π jako para
 *    fioletowych płatów nad i pod osią (z niezhybrydyzowanych orbitali p) – w CO₂ i C₂H₂ dwa wiązania π leżą
 *    w prostopadłych płaszczyznach. SO₂ jest narysowane jak wzór Lewisa w modelu oktetowym (O=S→O); w rzeczywistości
 *    oba wiązania S–O są jednakowe.
 * 2. "orbitale" – orbitale atomu w układzie osi x, y, z (`orbital`): "s" (kula; `n` 1–4 zmienia rozmiar),
 *    "p" (trzy dwupłatowe orbitale wzdłuż osi, `os` wyróżnia jeden, `wezel` pokazuje płaszczyznę węzłową),
 *    "sp3", "sp2", "sp" (hybrydy: duży płat i mały płat z tyłu, kąty 109,5° / 120° / 180°, oraz pozostałe
 *    niezhybrydyzowane orbitale p – fioletowe). Rozmiary są umowne.
 *
 * Elementy (`parts`):
 *   czasteczka: "atom-centralny", "atomy" (pozostałe atomy), "wiazania", "wolne-pary", "kat", "dipole" (strzałki wiązań),
 *               "wypadkowa", "pi" (płaty π), "sigma" (pręciki σ w widoku σ/π)
 *   orbitale:   "jadro", "orbital-s", "orbital-p", "hybrydy", "niezhybrydyzowane-p", "wezel", "osie"
 * Klucze stanu (`controls` / `state` / `params`):
 *   tryb ("czasteczka"), czasteczka ("h2o"; także "becl2", "co2", "bf3", "so2", "ch4", "nh3", "c2h4", "c2h2"),
 *   wolnePary (true), katy (true), dipole (false), pi (false),
 *   orbital ("p"), n (2), os ("" | "x" | "y" | "z"), wezel (false).
 */
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { Html, Line } from "@react-three/drei";
import { LatheGeometry, Vector2, Vector3, type BufferGeometry, type Group } from "three";
import { Arrow, Part, PartMaterial, SceneCanvas, alignY, useScene, useSceneValue } from "../kit";
import { kolorPierwiastka } from "./svg-wspolne";

type V3 = [number, number, number];

const KOL = {
  para: "#7fdcff", // wolna para elektronowa (jaśniejsza od niebieskiego azotu)
  pi: "#a08bff", // orbitale p i wiązania π
  hybryda: "#6fcde6", // orbitale zhybrydyzowane
  s: "#6fcde6",
  dipol: "#f2c14e", // przesunięcie gęstości w wiązaniu
  akcent: "#c6ff3d", // suma wektorów, wyróżnienie
  luk: "#e8e6f5",
  wiazanie: "#d8d6e6",
};

/** elektroujemność Paulinga (jak w lekcji i scenie `wiazanie-kowalencyjne-i-dipol`; Be 1,6, B 2,0) */
const EN: Record<string, number> = { H: 2.2, Be: 1.6, B: 2.0, C: 2.5, S: 2.6, N: 3.0, Cl: 3.2, O: 3.4, F: 4.0 };
/** promień kulki w modelu (Å, umowny – mniej więcej 0,3 promienia van der Waalsa) */
const R_AT: Record<string, number> = { H: 0.24, Be: 0.32, B: 0.33, C: 0.35, N: 0.34, O: 0.33, F: 0.31, S: 0.42, Cl: 0.42 };
const KOLOR_AT: Record<string, string> = { Be: "#c9d8a6", B: "#ffb38a" };
const kolorAt = (el: string) => KOLOR_AT[el] ?? kolorPierwiastka(el);

/* ───────────────────────── geometria cząsteczek (Å) ───────────────────────── */

interface Mol {
  wzor: string;
  nazwa: string;
  atomy: { el: string; p: V3 }[];
  /** [a, b, krotność] */
  wiazania: [number, number, 1 | 2 | 3][];
  /** atomy centralne (opis LP i hybrydyzacji) */
  centra: number[];
  /** wolne pary: [atom, kierunek] */
  wolne: [number, V3][];
  /** wiązania π: [a, b, kierunek płatów] */
  pi: [number, number, V3][];
  /** kąt do pokazania: [i, środek, j] */
  kat: [number, number, number];
  ksztalt: string;
  /** obrót całej cząsteczki (rad) – żeby płaskie cząsteczki nie stały do kamery krawędzią */
  obrot?: V3;
}

const rad = (d: number) => (d * Math.PI) / 180;
const pol = (r: number, katDeg: number, y = 0): V3 => [r * Math.cos(rad(katDeg)), y, r * Math.sin(rad(katDeg))];
/** trzy wiązania piramidy (oś y): kąt β od osi −y, azymuty 30°, 150°, 270° (dwa z przodu, jedno z tyłu) */
function piramida(l: number, beta: number, y0: number): V3[] {
  return [30, 150, 270].map((az) => {
    const s = Math.sin(rad(beta));
    return [l * s * Math.cos(rad(az)), y0 - l * Math.cos(rad(beta)), l * s * Math.sin(rad(az))] as V3;
  });
}
/** kąt β (od osi −y) dający kąt X–A–X równy `kat` przy trzech wiązaniach co 120° */
function betaDla(kat: number): number {
  const c2 = (Math.cos(rad(kat)) + 0.5) / 1.5;
  return (Math.acos(Math.sqrt(c2)) * 180) / Math.PI;
}

const CZ: Record<string, Mol> = {
  becl2: {
    wzor: "BeCl₂", nazwa: "chlorek berylu (gaz)",
    atomy: [{ el: "Be", p: [0, 0, 0] }, { el: "Cl", p: [-1.8, 0, 0] }, { el: "Cl", p: [1.8, 0, 0] }],
    wiazania: [[0, 1, 1], [0, 2, 1]], centra: [0], wolne: [], pi: [], kat: [1, 0, 2], ksztalt: "liniowa",
  },
  co2: {
    wzor: "CO₂", nazwa: "tlenek węgla(IV)",
    atomy: [{ el: "C", p: [0, 0, 0] }, { el: "O", p: [-1.16, 0, 0] }, { el: "O", p: [1.16, 0, 0] }],
    wiazania: [[0, 1, 2], [0, 2, 2]], centra: [0], wolne: [], pi: [[0, 1, [0, 1, 0]], [0, 2, [0, 0, 1]]], kat: [1, 0, 2], ksztalt: "liniowa",
  },
  bf3: {
    wzor: "BF₃", nazwa: "fluorek boru",
    atomy: [{ el: "B", p: [0, -0.1, 0] }, { el: "F", p: [0, 1.21, 0] }, { el: "F", p: [-1.134, -0.755, 0] }, { el: "F", p: [1.134, -0.755, 0] }],
    wiazania: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], centra: [0], wolne: [], pi: [], kat: [2, 0, 3], ksztalt: "trójkątna płaska",
  },
  so2: {
    wzor: "SO₂", nazwa: "tlenek siarki(IV)",
    atomy: [
      { el: "S", p: [0, 0.25, 0] },
      { el: "O", p: [-1.43 * Math.sin(rad(59.5)), 0.25 - 1.43 * Math.cos(rad(59.5)), 0] },
      { el: "O", p: [1.43 * Math.sin(rad(59.5)), 0.25 - 1.43 * Math.cos(rad(59.5)), 0] },
    ],
    wiazania: [[0, 1, 2], [0, 2, 1]], centra: [0], wolne: [[0, [0, 1, 0]]], pi: [[0, 1, [0, 0, 1]]], kat: [1, 0, 2], ksztalt: "kątowa (V)",
  },
  ch4: {
    wzor: "CH₄", nazwa: "metan",
    atomy: [{ el: "C", p: [0, 0, 0] }, { el: "H", p: [0, 1.09, 0] }, ...piramida(1.09, 180 - 109.47, 0).map((p) => ({ el: "H", p }))],
    wiazania: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]], centra: [0], wolne: [], pi: [], kat: [2, 0, 3], ksztalt: "tetraedryczna",
  },
  nh3: {
    wzor: "NH₃", nazwa: "amoniak",
    atomy: [{ el: "N", p: [0, 0.12, 0] }, ...piramida(1.01, betaDla(107), 0.12).map((p) => ({ el: "H", p }))],
    wiazania: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], centra: [0], wolne: [[0, [0, 1, 0]]], pi: [], kat: [1, 0, 2], ksztalt: "piramida trygonalna",
  },
  h2o: {
    wzor: "H₂O", nazwa: "woda",
    atomy: [
      { el: "O", p: [0, 0.15, 0] },
      { el: "H", p: [-0.96 * Math.sin(rad(52.25)), 0.15 - 0.96 * Math.cos(rad(52.25)), 0] },
      { el: "H", p: [0.96 * Math.sin(rad(52.25)), 0.15 - 0.96 * Math.cos(rad(52.25)), 0] },
    ],
    wiazania: [[0, 1, 1], [0, 2, 1]], centra: [0],
    wolne: [[0, [0, Math.cos(rad(57)), Math.sin(rad(57))]], [0, [0, Math.cos(rad(57)), -Math.sin(rad(57))]]],
    pi: [], kat: [1, 0, 2], ksztalt: "kątowa (V)",
  },
  c2h4: {
    wzor: "C₂H₄", nazwa: "eten",
    atomy: [
      { el: "C", p: [-0.665, 0, 0] }, { el: "C", p: [0.665, 0, 0] },
      { el: "H", p: [-1.21, 0, 0.944] }, { el: "H", p: [-1.21, 0, -0.944] },
      { el: "H", p: [1.21, 0, 0.944] }, { el: "H", p: [1.21, 0, -0.944] },
    ],
    wiazania: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]], centra: [0, 1], wolne: [], pi: [[0, 1, [0, 1, 0]]],
    kat: [4, 1, 5], ksztalt: "płaska",
  },
  c2h2: {
    wzor: "C₂H₂", nazwa: "etyn",
    atomy: [{ el: "C", p: [-0.6, 0, 0] }, { el: "C", p: [0.6, 0, 0] }, { el: "H", p: [-1.66, 0, 0] }, { el: "H", p: [1.66, 0, 0] }],
    wiazania: [[0, 1, 3], [0, 2, 1], [1, 3, 1]], centra: [0, 1], wolne: [], pi: [[0, 1, [0, 1, 0]], [0, 1, [0, 0, 1]]], kat: [2, 0, 1], ksztalt: "liniowa",
  },
};

/** skala rysunku: 1 Å → S jednostek sceny */
const S = 1.3;

const v = (a: V3) => new Vector3(a[0], a[1], a[2]);
const sup = (n: number) => ["", "", "²", "³"][n] ?? String(n);
const hyb = (lp: number) => (lp === 2 ? "sp" : `sp${sup(lp - 1)}`);
const katTekst = (deg: number) => {
  const r = Math.round(deg * 10) / 10;
  return `${Number.isInteger(r) ? r : r.toLocaleString("pl-PL", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}°`;
};

/* ───────────────────────── geometrie wspólne ───────────────────────── */

/** płat orbitalu: bryła obrotowa wzdłuż +Y od 0 do 1, szpiczasta przy jądrze, zaokrąglona na końcu */
function platGeometria(): BufferGeometry {
  const pts: Vector2[] = [];
  const N = 40;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const r = Math.pow(Math.sin(Math.PI * Math.pow(t, 0.72)), 0.62);
    pts.push(new Vector2(Math.max(0.0001, r * 0.5), t));
  }
  return new LatheGeometry(pts, 40);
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

/** mały podpis HTML przy punkcie sceny */
function Podpis({ p, children, kolor = KOL.luk }: { p: V3; children: ReactNode; kolor?: string }) {
  const ok = useUstalone();
  if (!ok) return null;
  return (
    <Html position={p} center zIndexRange={[20, 0]} style={{ pointerEvents: "none" }}>
      <div
        style={{
          whiteSpace: "nowrap",
          font: "650 14px/1.2 var(--font-body, Inter, sans-serif)",
          color: kolor,
          background: "rgba(8, 8, 26, 0.78)",
          border: `1px solid ${kolor}55`,
          borderRadius: 999,
          padding: "2px 9px 3px",
        }}
      >
        {children}
      </div>
    </Html>
  );
}

/** płat (orbital p, wolna para, hybryda) od punktu `od` w kierunku `dir` */
function Plat({ geo, od, dir, dl, szer, kolor, opacity = 0.45 }: { geo: BufferGeometry; od: V3; dir: V3; dl: number; szer: number; kolor: string; opacity?: number }) {
  const q = useMemo(() => alignY(v(dir)), [dir]);
  return (
    <mesh geometry={geo} position={od} quaternion={q} scale={[szer, dl, szer]}>
      <PartMaterial color={kolor} opacity={opacity} baseGlow={0.18} />
    </mesh>
  );
}

function Pret({ a, b, r, kolor, opacity = 1 }: { a: Vector3; b: Vector3; r: number; kolor: string; opacity?: number }) {
  const { mid, len, q } = useMemo(() => {
    const d = b.clone().sub(a);
    return { mid: a.clone().add(b).multiplyScalar(0.5), len: d.length(), q: alignY(d) };
  }, [a, b]);
  return (
    <mesh position={mid} quaternion={q}>
      <cylinderGeometry args={[r, r, len, 20]} />
      <PartMaterial color={kolor} opacity={opacity} />
    </mesh>
  );
}

/** łuk kąta między wektorami a i b (od środka c), z podpisem */
function Luk({ c, a, b, r, podpis }: { c: Vector3; a: Vector3; b: Vector3; r: number; podpis: string }) {
  const { pts, lab } = useMemo(() => {
    const u = a.clone().normalize();
    const bb = b.clone().normalize();
    const kat = u.angleTo(bb);
    let w = bb.clone().sub(u.clone().multiplyScalar(u.dot(bb)));
    if (w.lengthSq() < 1e-6) w = new Vector3(0, 1, 0).sub(u.clone().multiplyScalar(u.y)); // kąt 180°: łuk w górę
    w.normalize();
    const out: V3[] = [];
    const N = 40;
    for (let i = 0; i <= N; i++) {
      const t = (kat * i) / N;
      const p = c.clone().add(u.clone().multiplyScalar(Math.cos(t) * r)).add(w.clone().multiplyScalar(Math.sin(t) * r));
      out.push([p.x, p.y, p.z]);
    }
    const mid = c.clone().add(u.clone().multiplyScalar(Math.cos(kat / 2)).add(w.clone().multiplyScalar(Math.sin(kat / 2))).normalize().multiplyScalar(r + 0.42));
    return { pts: out, lab: [mid.x, mid.y, mid.z] as V3 };
  }, [c, a, b, r]);
  return (
    <group>
      <Line points={pts} color={KOL.luk} lineWidth={2.2} transparent opacity={0.9} />
      <Podpis p={lab}>{podpis}</Podpis>
    </group>
  );
}

/* ───────────────────────── tryb: cząsteczka ───────────────────────── */

function Czasteczka({ m, wolnePary, katy, dipole, pi }: { m: Mol; wolnePary: boolean; katy: boolean; dipole: boolean; pi: boolean }) {
  const geo = useMemo(platGeometria, []);
  const P = useMemo(() => m.atomy.map((a) => v(a.p).multiplyScalar(S)), [m]);
  const grp = useRef<Group>(null);
  const scene = useScene();
  const k = useRef(1);
  useEffect(() => {
    k.current = scene.motion ? 0.82 : 1;
  }, [m, scene.motion]);
  useFrame((_, dt) => {
    k.current += (1 - k.current) * (1 - Math.exp(-9 * dt));
    grp.current?.scale.setScalar(k.current);
  });

  // przesunięcia gęstości w wiązaniach: od atomu mniej do bardziej elektroujemnego, długość ∝ ΔE
  const wektory = useMemo(() => {
    return m.wiazania
      .map(([a, b]) => {
        const ea = EN[m.atomy[a]!.el] ?? 2.5;
        const eb = EN[m.atomy[b]!.el] ?? 2.5;
        const de = Math.abs(eb - ea);
        if (de < 0.05) return null;
        const [od, doo] = eb > ea ? [a, b] : [b, a];
        const dir = P[doo]!.clone().sub(P[od]!).normalize();
        return { od, doo, dir, de };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);
  }, [m, P]);
  const suma = useMemo(() => wektory.reduce((s, w) => s.add(w.dir.clone().multiplyScalar(w.de)), new Vector3()), [wektory]);
  const polarna = suma.length() > 0.05;
  const srodek = useMemo(() => P.reduce((s, p) => s.add(p), new Vector3()).multiplyScalar(1 / P.length), [P]);
  const c0 = P[m.centra[0]!]!;

  const [ki, kc, kj] = m.kat;
  const katDeg = (P[ki]!.clone().sub(P[kc]!).angleTo(P[kj]!.clone().sub(P[kc]!)) * 180) / Math.PI;

  return (
    <group rotation={m.obrot ?? [0, 0, 0]}>
      <group ref={grp}>
        {/* atomy */}
        {m.atomy.map((a, i) => {
          const centr = m.centra.includes(i);
          return (
            <Part key={i} id={centr ? "atom-centralny" : "atomy"} anchor={centr && i === m.centra[0] ? [P[i]!.x, P[i]!.y, P[i]!.z] : undefined}>
              <mesh position={P[i]!}>
                <sphereGeometry args={[(R_AT[a.el] ?? 0.33) * S, 40, 28]} />
                <PartMaterial color={kolorAt(a.el)} />
              </mesh>
            </Part>
          );
        })}
        {/* wiązania: model kulkowo-pręcikowy albo σ (pręcik) + π (płaty) */}
        {!pi ? (
          <Part id="wiazania">
            {m.wiazania.map(([a, b, kr], i) => {
              const d = P[b]!.clone().sub(P[a]!).normalize();
              const piKier = m.pi.find((x) => (x[0] === a && x[1] === b) || (x[0] === b && x[1] === a))?.[2];
              let n = piKier ? new Vector3().crossVectors(d, v(piKier)).normalize() : new Vector3().crossVectors(d, new Vector3(0, 0, 1));
              if (n.lengthSq() < 1e-6) n = new Vector3().crossVectors(d, new Vector3(0, 1, 0));
              n.normalize();
              const off = kr === 1 ? [0] : kr === 2 ? [-0.1, 0.1] : [-0.15, 0, 0.15];
              return off.map((o, j) => (
                <Pret key={`${i}-${j}`} a={P[a]!.clone().add(n.clone().multiplyScalar(o))} b={P[b]!.clone().add(n.clone().multiplyScalar(o))} r={kr === 1 ? 0.085 : 0.06} kolor={KOL.wiazanie} />
              ));
            })}
          </Part>
        ) : (
          <>
            <Part id="sigma">
              {m.wiazania.map(([a, b], i) => (
                <Pret key={i} a={P[a]!} b={P[b]!} r={0.09} kolor={KOL.wiazanie} />
              ))}
            </Part>
            <Part id="pi" anchor={m.pi.length ? (() => { const x = m.pi[0]!; const mid = P[x[0]]!.clone().add(P[x[1]]!).multiplyScalar(0.5).add(v(x[2]).multiplyScalar(0.75)); return [mid.x, mid.y, mid.z] as V3; })() : undefined}>
              {m.pi.map(([a, b, kier], i) => {
                const mid = P[a]!.clone().add(P[b]!).multiplyScalar(0.5);
                const dl = P[b]!.distanceTo(P[a]!);
                // płat π: wydłużona bryła równoległa do wiązania, nad i pod osią (w kierunku `kier`)
                const os = P[b]!.clone().sub(P[a]!).normalize();
                const q = alignY(os);
                return [1, -1].map((zn) => {
                  const c = mid.clone().add(v(kier).multiplyScalar(zn * 0.5));
                  return (
                    <mesh key={`${i}-${zn}`} position={c} quaternion={q} scale={[0.25, dl * 0.6 + 0.22, 0.25]}>
                      <sphereGeometry args={[1, 36, 24]} />
                      <PartMaterial color={KOL.pi} opacity={0.42} baseGlow={0.2} />
                    </mesh>
                  );
                });
              })}
            </Part>
          </>
        )}
        {/* wolne pary na atomach centralnych */}
        {wolnePary && m.wolne.length > 0 && (
          <Part id="wolne-pary" anchor={(() => { const w = m.wolne[0]!; const p = P[w[0]]!.clone().add(v(w[1]).multiplyScalar(1.15)); return [p.x, p.y, p.z] as V3; })()}>
            {m.wolne.map(([a, kier], i) => {
              const od = P[a]!;
              const d = v(kier).normalize();
              const kropki = [0.13, -0.13].map((o) => {
                const n = new Vector3().crossVectors(d, Math.abs(d.y) > 0.9 ? new Vector3(0, 0, 1) : new Vector3(0, 1, 0)).normalize();
                return od.clone().add(d.clone().multiplyScalar(0.78)).add(n.multiplyScalar(o));
              });
              return (
                <group key={i}>
                  <Plat geo={geo} od={[od.x, od.y, od.z]} dir={[d.x, d.y, d.z]} dl={1.05} szer={0.95} kolor={KOL.para} opacity={0.38} />
                  {kropki.map((p, j) => (
                    <mesh key={j} position={p}>
                      <sphereGeometry args={[0.07, 16, 12]} />
                      <PartMaterial color="#cfe6ff" baseGlow={0.5} />
                    </mesh>
                  ))}
                </group>
              );
            })}
          </Part>
        )}
        {/* kąt między wiązaniami */}
        {katy && (
          <Part id="kat">
            <Luk c={P[kc]!} a={P[ki]!.clone().sub(P[kc]!)} b={P[kj]!.clone().sub(P[kc]!)} r={0.62} podpis={katTekst(katDeg)} />
          </Part>
        )}
        {/* przesunięcia gęstości elektronowej i ich suma */}
        {dipole && (
          <>
            <Part id="dipole">
              {wektory.map((w, i) => {
                const a = P[w.od]!;
                const b = P[w.doo]!;
                const mid = a.clone().add(b).multiplyScalar(0.5);
                let n = new Vector3().crossVectors(w.dir, new Vector3(0, 0, 1));
                if (n.lengthSq() < 1e-6) n = new Vector3(0, 1, 0);
                n.normalize();
                // odsuń strzałkę od pręcika na zewnątrz cząsteczki
                if (n.dot(mid.clone().sub(srodek)) < 0) n.negate();
                const dl = 0.45 + 0.55 * w.de;
                const s0 = mid.clone().add(n.clone().multiplyScalar(0.36)).sub(w.dir.clone().multiplyScalar(dl / 2));
                const s1 = s0.clone().add(w.dir.clone().multiplyScalar(dl));
                return <Arrow key={i} from={[s0.x, s0.y, s0.z]} to={[s1.x, s1.y, s1.z]} color={KOL.dipol} width={0.035} head={0.2} />;
              })}
            </Part>
            <Part id="wypadkowa" anchor={[c0.x, c0.y + 1.2, c0.z]}>
              {polarna ? (
                (() => {
                  const d = suma.clone().normalize();
                  const dl = 0.7 + 0.6 * suma.length();
                  const a = srodek.clone().add(d.clone().multiplyScalar(0.55));
                  const b = a.clone().add(d.clone().multiplyScalar(dl));
                  return <Arrow from={[a.x, a.y, a.z]} to={[b.x, b.y, b.z]} color={KOL.akcent} width={0.06} head={0.32} />;
                })()
              ) : (
                <Podpis p={[srodek.x, srodek.y - 1.25, srodek.z]} kolor={KOL.akcent}>
                  suma = 0
                </Podpis>
              )}
            </Part>
          </>
        )}
      </group>
    </group>
  );
}

/* ───────────────────────── tryb: orbitale ───────────────────────── */

const OSIE: { os: "x" | "y" | "z"; d: V3 }[] = [
  { os: "x", d: [1, 0, 0] },
  { os: "y", d: [0, 1, 0] },
  { os: "z", d: [0, 0, 1] },
];
const TETRA: V3[] = [[0, 1, 0], ...piramida(1, 180 - 109.47, 0)];
const TRYG: V3[] = [[0, 1, 0], [-Math.sin(rad(120)), Math.cos(rad(120)), 0], [Math.sin(rad(120)), Math.cos(rad(120)), 0]];

function Orbitale({ orbital, n, os, wezel }: { orbital: string; n: number; os: string; wezel: boolean }) {
  const geo = useMemo(platGeometria, []);
  const L = 1.25 + 0.35 * (n - 1);
  const osieRys = (
    <Part id="osie">
      {OSIE.map(({ os: o, d }) => (
        <group key={o}>
          <Line points={[[-d[0] * 2.6, -d[1] * 2.6, -d[2] * 2.6], [d[0] * 2.6, d[1] * 2.6, d[2] * 2.6]]} color="#8f8db0" lineWidth={1.2} transparent opacity={0.6} />
          <Podpis p={[d[0] * 2.85, d[1] * 2.85, d[2] * 2.85]}>{o}</Podpis>
        </group>
      ))}
    </Part>
  );
  const jadro = (
    <Part id="jadro">
      <mesh>
        <sphereGeometry args={[0.1, 20, 16]} />
        <PartMaterial color="#f06a8e" baseGlow={0.4} />
      </mesh>
    </Part>
  );
  const pOrb = (d: V3, kolor: string, op: number, dl = L, szer = 1.05) => (
    <group>
      <Plat geo={geo} od={[0, 0, 0]} dir={d} dl={dl} szer={szer} kolor={kolor} opacity={op} />
      <Plat geo={geo} od={[0, 0, 0]} dir={[-d[0], -d[1], -d[2]]} dl={dl} szer={szer} kolor={kolor} opacity={op} />
    </group>
  );
  const hybrydy = (kier: V3[]) => (
    <>
      <Part id="hybrydy" anchor={[kier[0]![0] * 1.9, kier[0]![1] * 1.9 + 0.2, kier[0]![2] * 1.9]}>
        {kier.map((d, i) => (
          <group key={i}>
            <Plat geo={geo} od={[0, 0, 0]} dir={d} dl={1.8} szer={1.25} kolor={KOL.hybryda} opacity={0.5} />
            <Plat geo={geo} od={[0, 0, 0]} dir={[-d[0], -d[1], -d[2]]} dl={0.55} szer={0.5} kolor={KOL.hybryda} opacity={0.5} />
          </group>
        ))}
      </Part>
    </>
  );
  let zawartosc: ReactNode = null;
  if (orbital === "s") {
    zawartosc = (
      <Part id="orbital-s" anchor={[0, 0.45 * n + 0.2, 0]}>
        <mesh>
          <sphereGeometry args={[0.45 * n + 0.1, 48, 32]} />
          <PartMaterial color={KOL.s} opacity={0.42} baseGlow={0.18} />
        </mesh>
      </Part>
    );
  } else if (orbital === "p") {
    zawartosc = (
      <>
        <Part id="orbital-p" anchor={[L * 0.75, 0.35, 0]}>
          {OSIE.map(({ os: o, d }) => (
            <group key={o}>{pOrb(d, os && os !== o ? "#6b5fa8" : os === o ? KOL.akcent : KOL.pi, os && os !== o ? 0.18 : 0.46)}</group>
          ))}
        </Part>
        {wezel && os && (
          <Part id="wezel">
            <mesh rotation={os === "x" ? [0, Math.PI / 2, 0] : os === "y" ? [Math.PI / 2, 0, 0] : [0, 0, 0]}>
              <planeGeometry args={[3.4, 3.4]} />
              <PartMaterial color="#e8e6f5" opacity={0.14} side={2} />
            </mesh>
          </Part>
        )}
      </>
    );
  } else if (orbital === "sp3") {
    zawartosc = hybrydy(TETRA);
  } else if (orbital === "sp2") {
    zawartosc = (
      <>
        {hybrydy(TRYG)}
        <Part id="niezhybrydyzowane-p" anchor={[0, 0.3, 1.5]}>
          {pOrb([0, 0, 1], KOL.pi, 0.55, 1.75, 1.0)}
        </Part>
      </>
    );
  } else if (orbital === "sp") {
    zawartosc = (
      <>
        {hybrydy([[1, 0, 0], [-1, 0, 0]])}
        <Part id="niezhybrydyzowane-p" anchor={[0, 1.5, 0.3]}>
          {pOrb([0, 1, 0], KOL.pi, 0.55, 1.75, 1.0)}
          {pOrb([0, 0, 1], KOL.pi, 0.55, 1.75, 1.0)}
        </Part>
      </>
    );
  }
  return (
    <group>
      {osieRys}
      {jadro}
      {zawartosc}
    </group>
  );
}

/* ───────────────────────── ramka z opisem (HTML nad płótnem, na dole – model zostaje u góry) ───────────────────────── */

type Linia = { t: ReactNode; kolor?: string; gruby?: boolean; /** krótsza wersja na wąskie płótno */ krotko?: string; /** pomiń na wąskim płótnie */ pomin?: boolean };

/** szerokość płótna (rodzica ramki) – na telefonie ramka jest krótsza, żeby nie zasłaniała modelu */
function useWaska(ref: { current: HTMLElement | null }) {
  const [waska, setWaska] = useState(false);
  useEffect(() => {
    const el = ref.current?.parentElement;
    if (!el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => setWaska(el.clientWidth < 440));
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return waska;
}

function Ramka({ linie }: { linie: Linia[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const waska = useWaska(ref);
  return (
    <div
      ref={ref}
      aria-live="polite"
      style={{
        position: "absolute",
        bottom: 10,
        left: 10,
        maxWidth: "min(92%, 430px)",
        zIndex: 3,
        pointerEvents: "none",
        background: "rgba(8, 8, 26, 0.74)",
        border: "1px solid rgba(255,255,255,0.12)",
        borderRadius: 12,
        padding: waska ? "5px 9px 6px" : "7px 11px 8px",
        font: "500 clamp(13px, 1.7cqi, 15px)/1.35 var(--font-body, Inter, sans-serif)",
        color: "#c9c7dc",
      }}
    >
      {linie
        .filter((l) => !(waska && l.pomin))
        .map((l, i) => (
          <div key={i} style={{ color: l.kolor, fontWeight: l.gruby ? 700 : undefined, fontSize: l.gruby ? "1.12em" : undefined }}>
            {waska && l.krotko ? l.krotko : l.t}
          </div>
        ))}
    </div>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function HybrydyzacjaIVsepr3d() {
  const tryb = String(useSceneValue("tryb", "czasteczka"));
  const klucz = String(useSceneValue("czasteczka", "h2o")).toLowerCase();
  const wolnePary = useSceneValue<unknown>("wolnePary", true) !== false;
  const katy = useSceneValue<unknown>("katy", true) !== false;
  const dipole = !!useSceneValue("dipole", false);
  const pi = !!useSceneValue("pi", false);
  const orbital = String(useSceneValue("orbital", "p"));
  const n = Math.max(1, Math.min(4, Math.round(Number(useSceneValue("n", 2)) || 2)));
  const os = String(useSceneValue("os", ""));
  const wezel = !!useSceneValue("wezel", false);

  const m = CZ[klucz] ?? CZ.h2o!;
  const orbitale = tryb === "orbitale";

  /* opis w ramce – liczony z modelu */
  const linie: Linia[] = [];
  if (!orbitale) {
    const c = m.centra[0]!;
    const sig = m.wiazania.filter(([a, b]) => a === c || b === c).length;
    const wp = m.wolne.filter(([a]) => a === c).length;
    const lp = sig + wp;
    const el = m.atomy[c]!.el;
    linie.push({ t: `${m.wzor} · ${m.nazwa}`, kolor: "#f2f1f8", gruby: true });
    linie.push({
      t: `${m.centra.length > 1 ? `każdy atom ${el}` : `atom centralny ${el}`}: ${sig} σ + ${wp} ${wp === 1 ? "wolna para" : wp > 1 && wp < 5 ? "wolne pary" : "wolnych par"} → LP = ${lp} → ${hyb(lp)}`,
      krotko: `${el}: ${sig} σ + ${wp} WP → LP = ${lp} → ${hyb(lp)}`,
    });
    const P = m.atomy.map((a) => v(a.p));
    const [ki, kc, kj] = m.kat;
    const kd = (P[ki]!.clone().sub(P[kc]!).angleTo(P[kj]!.clone().sub(P[kc]!)) * 180) / Math.PI;
    const nazwyKata = `${m.atomy[ki]!.el}–${m.atomy[kc]!.el}–${m.atomy[kj]!.el}`;
    linie.push({ t: `cząsteczka ${m.ksztalt} · kąt ${nazwyKata} = ${katTekst(kd)}`, pomin: true });
    if (pi) {
      const p = m.wiazania.reduce((acc, [, , k]) => acc + k - 1, 0);
      linie.push({ t: p ? "σ – pręcik na osi wiązania, π – płaty nad i pod osią" : "same wiązania pojedyncze (σ), brak wiązań π", krotko: p ? "π – płaty nad i pod osią wiązania" : "brak wiązań π", kolor: "#c3b5ff" });
    }
    if (dipole) {
      const suma = m.wiazania.reduce((s2, [a, b]) => {
        const ea = EN[m.atomy[a]!.el] ?? 2.5;
        const eb = EN[m.atomy[b]!.el] ?? 2.5;
        const d = P[b]!.clone().sub(P[a]!).normalize().multiplyScalar(eb - ea);
        return s2.add(d);
      }, new Vector3());
      const pol = suma.length() > 0.05;
      linie.push({ t: pol ? "suma przesunięć ≠ 0 → cząsteczka polarna" : "przesunięcia znoszą się → cząsteczka niepolarna", krotko: pol ? "suma ≠ 0 → polarna" : "suma = 0 → niepolarna", kolor: "#c6ff3d" });
    }
  } else {
    const opis: Record<string, string[]> = {
      s: [`orbital ${n}s (l = 0)`, "kulisty – w każdej powłoce jeden", n > 1 ? `większe n → większy orbital (${n}s > 1s)` : "najmniejszy: powłoka K"],
      p: ["orbitale p (l = 1): trzy na powłokę", "dwa płaty wzdłuż osi x, y albo z", wezel && os ? "płaszczyzna węzłowa przez jądro: tu elektronu nie ma" : "osie są do siebie prostopadłe (90°)"],
      sp3: ["sp³ = 1 s + 3 p → 4 orbitale zhybrydyzowane", "czworościan, kąty 109,5°", "nie zostaje żaden orbital p"],
      sp2: ["sp² = 1 s + 2 p → 3 orbitale zhybrydyzowane", "trójkąt w jednej płaszczyźnie, 120°", "zostaje 1 orbital p (fioletowy) – na wiązanie π"],
      sp: ["sp = 1 s + 1 p → 2 orbitale zhybrydyzowane", "na jednej prostej, 180°", "zostają 2 orbitale p (fioletowe) – na dwa wiązania π"],
    };
    const o = opis[orbital] ?? opis.p!;
    linie.push({ t: o[0], kolor: "#f2f1f8", gruby: true });
    o.slice(1).forEach((t, i) => linie.push({ t, pomin: i === 0 }));
  }

  return (
    <>
      <SceneCanvas camera={orbitale ? [3.5, 2.3, 8.3] : [1.9, 2.1, 6.5]} target={orbitale ? [0, -0.55, 0] : [0, -0.45, 0]} fov={40} minDistance={3.2} maxDistance={14} focusDistance={4.2}>
        {orbitale ? <Orbitale orbital={orbital} n={orbital === "s" ? n : Math.max(2, n)} os={os} wezel={wezel} /> : <Czasteczka m={m} wolnePary={wolnePary} katy={katy} dipole={dipole} pi={pi} />}
      </SceneCanvas>
      <Ramka linie={linie} />
    </>
  );
}

