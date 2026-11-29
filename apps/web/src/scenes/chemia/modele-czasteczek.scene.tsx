/**
 * Modele cząsteczek (SVG): ta sama cząsteczka w modelu kulkowo-pręcikowym i czaszowym, obok jej wzór sumaryczny,
 * liczba atomów (ze współczynnikiem przed wzorem) i stosunek liczbowy atomów.
 *
 * Geometria jest liczona z modelu: położenia atomów w angstremach (długości wiązań i kąty zbliżone do prawdziwych:
 * H₂O kątowa 104,5°, CO₂ liniowa, NH₃ piramida, CH₄ czworościan – w rzucie), promienie kul proporcjonalne do
 * promieni van der Waalsa. Model kulkowo-pręcikowy rozsuwa atomy (×1,35) i zmniejsza kule, czaszowy pokazuje je
 * w proporcji – przejście między modelami jest płynne.
 *
 * Elementy (`parts`): "model" (atomy), "wiazania" (pręciki – tylko w modelu kulkowo-pręcikowym), "zapis"
 * (wzór ze współczynnikiem), "licznik" (atomy każdego pierwiastka), "stosunek" (stosunek liczbowy atomów).
 *
 * Klucze stanu (`controls` / `state` / `params`):
 *   czasteczka – "h2" | "o2" | "n2" | "cl2" | "hcl" | "h2o" | "h2o2" | "co2" | "so2" | "nh3" | "ch4" | "etanol"
 *   model      – "kulkowy" | "czaszowy"
 *   ile        – współczynnik przed wzorem: 1–4 osobne cząsteczki
 *   zagadka    – true: wzór, liczby atomów i stosunek są zakryte (uczeń odczytuje je z modelu)
 *   kat        – true: łuk z kątem między wiązaniami (tylko H₂O, model kulkowo-pręcikowy)
 */
import { useId, useMemo } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useStageAspect } from "../biologia/svg-wspolne";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, Wzor, ciemnyTekst, clamp, kolorPierwiastka, lerp } from "./svg-wspolne";

type A3 = { el: string; p: [number, number, number] };
type Mol = {
  wzor: string;
  nazwa: string;
  /** kolejność pierwiastków w stosunku liczbowym – jak w lekcji */
  kolejnosc: string[];
  atomy: A3[];
  wiazania: [number, number, 1 | 2 | 3][];
  ksztalt: string;
  /** pochylenie rzutu (stopnie) – tylko dla cząsteczek przestrzennych */
  tilt?: number;
};

/** promienie van der Waalsa (Å) – z nich biorą się proporcje kul */
const VDW: Record<string, number> = { H: 1.2, C: 1.7, N: 1.55, O: 1.52, Cl: 1.75, S: 1.8 };
const KULKI: Record<string, string> = { H: "białe", C: "czarne", N: "niebieskie", O: "czerwone", Cl: "zielone", S: "żółte" };
const NAZWY: Record<string, string> = { H: "wodór", C: "węgiel", N: "azot", O: "tlen", Cl: "chlor", S: "siarka" };

const st = (d: number) => (d * Math.PI) / 180;
/** dwa ramiona długości `l` rozchylone o kąt `kat`, skierowane w dół (y w górę) */
function ramiona(l: number, kat: number): [[number, number, number], [number, number, number]] {
  const h = st(kat / 2);
  return [
    [-l * Math.sin(h), -l * Math.cos(h), 0],
    [l * Math.sin(h), -l * Math.cos(h), 0],
  ];
}
/** n atomów wokół osi pionowej: promień r, wysokość y, azymut początkowy az */
function wokol(n: number, r: number, y: number, az: number): [number, number, number][] {
  return Array.from({ length: n }, (_, i) => {
    const a = st(az + (360 / n) * i);
    return [r * Math.cos(a), y, r * Math.sin(a)] as [number, number, number];
  });
}

const [wH1, wH2] = ramiona(0.96, 104.5);
const [sO1, sO2] = ramiona(1.43, 119);
// NH3: N–H 1,01 Å, kąt H–N–H 107° → wodory 0,38 Å pod azotem, 0,94 Å od osi
const nh = wokol(3, 0.94, -0.38, 100);
// CH4: C–H 1,09 Å, czworościan foremny: jeden H w górę, trzy pod kątem 109,5°
const ch = wokol(3, 1.09 * 0.943, -1.09 / 3, 75);

const MOL: Record<string, Mol> = {
  h2: { wzor: "H2", nazwa: "wodór", kolejnosc: ["H"], ksztalt: "dwuatomowa, liniowa", atomy: [{ el: "H", p: [-0.37, 0, 0] }, { el: "H", p: [0.37, 0, 0] }], wiazania: [[0, 1, 1]] },
  o2: { wzor: "O2", nazwa: "tlen", kolejnosc: ["O"], ksztalt: "dwuatomowa, liniowa", atomy: [{ el: "O", p: [-0.6, 0, 0] }, { el: "O", p: [0.6, 0, 0] }], wiazania: [[0, 1, 2]] },
  n2: { wzor: "N2", nazwa: "azot", kolejnosc: ["N"], ksztalt: "dwuatomowa, liniowa", atomy: [{ el: "N", p: [-0.55, 0, 0] }, { el: "N", p: [0.55, 0, 0] }], wiazania: [[0, 1, 3]] },
  cl2: { wzor: "Cl2", nazwa: "chlor", kolejnosc: ["Cl"], ksztalt: "dwuatomowa, liniowa", atomy: [{ el: "Cl", p: [-1, 0, 0] }, { el: "Cl", p: [1, 0, 0] }], wiazania: [[0, 1, 1]] },
  hcl: { wzor: "HCl", nazwa: "chlorowodór", kolejnosc: ["H", "Cl"], ksztalt: "dwuatomowa, liniowa", atomy: [{ el: "H", p: [-0.85, 0, 0] }, { el: "Cl", p: [0.42, 0, 0] }], wiazania: [[0, 1, 1]] },
  h2o: { wzor: "H2O", nazwa: "woda", kolejnosc: ["H", "O"], ksztalt: "kątowa (zgięta), ok. 104,5°", atomy: [{ el: "O", p: [0, 0.3, 0] }, { el: "H", p: [wH1[0], wH1[1] + 0.3, 0] }, { el: "H", p: [wH2[0], wH2[1] + 0.3, 0] }], wiazania: [[0, 1, 1], [0, 2, 1]] },
  h2o2: {
    wzor: "H2O2",
    nazwa: "nadtlenek wodoru",
    kolejnosc: ["H", "O"],
    ksztalt: "łańcuch H–O–O–H",
    atomy: [{ el: "O", p: [-0.74, 0, 0] }, { el: "O", p: [0.74, 0, 0] }, { el: "H", p: [-1.0, 0.92, 0.2] }, { el: "H", p: [1.0, -0.92, -0.2] }],
    wiazania: [[0, 1, 1], [0, 2, 1], [1, 3, 1]],
  },
  co2: { wzor: "CO2", nazwa: "tlenek węgla(IV)", kolejnosc: ["C", "O"], ksztalt: "liniowa (180°)", atomy: [{ el: "C", p: [0, 0, 0] }, { el: "O", p: [-1.16, 0, 0] }, { el: "O", p: [1.16, 0, 0] }], wiazania: [[0, 1, 2], [0, 2, 2]] },
  so2: { wzor: "SO2", nazwa: "tlenek siarki(IV)", kolejnosc: ["S", "O"], ksztalt: "kątowa (zgięta)", atomy: [{ el: "S", p: [0, 0.35, 0] }, { el: "O", p: [sO1[0], sO1[1] + 0.35, 0] }, { el: "O", p: [sO2[0], sO2[1] + 0.35, 0] }], wiazania: [[0, 1, 2], [0, 2, 2]] },
  nh3: {
    wzor: "NH3",
    nazwa: "amoniak",
    kolejnosc: ["N", "H"],
    ksztalt: "piramida trójkątna (azot na szczycie)",
    tilt: 22,
    atomy: [{ el: "N", p: [0, 0.2, 0] }, ...nh.map((p) => ({ el: "H", p: [p[0], p[1] + 0.2, p[2]] as [number, number, number] }))],
    wiazania: [[0, 1, 1], [0, 2, 1], [0, 3, 1]],
  },
  ch4: {
    wzor: "CH4",
    nazwa: "metan",
    kolejnosc: ["C", "H"],
    ksztalt: "czworościan (tetraedr)",
    tilt: 16,
    atomy: [{ el: "C", p: [0, 0, 0] }, { el: "H", p: [0, 1.09, 0] }, ...ch.map((p) => ({ el: "H", p }))],
    wiazania: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]],
  },
  etanol: {
    wzor: "C2H5OH",
    nazwa: "etanol",
    kolejnosc: ["C", "H", "O"],
    ksztalt: "krótki łańcuch C–C–O",
    atomy: [
      { el: "C", p: [-1.26, -0.3, 0] },
      { el: "C", p: [0, 0.55, 0] },
      { el: "O", p: [1.2, -0.2, 0] },
      { el: "H", p: [1.95, 0.4, 0] },
      { el: "H", p: [-2.2, 0.25, 0] },
      { el: "H", p: [-1.75, -1.2, 0.5] },
      { el: "H", p: [-0.85, -1.15, -0.6] },
      { el: "H", p: [-0.4, 1.5, 0.5] },
      { el: "H", p: [0.55, 1.45, -0.6] },
    ],
    wiazania: [[0, 1, 1], [1, 2, 1], [2, 3, 1], [0, 4, 1], [0, 5, 1], [0, 6, 1], [1, 7, 1], [1, 8, 1]],
  },
};

const nwd = (a: number, b: number): number => (b ? nwd(b, a % b) : a);
function atomow(n: number) {
  const d = n % 10;
  const s = n % 100;
  if (n === 1) return "atom";
  return d >= 2 && d <= 4 && !(s >= 12 && s <= 14) ? "atomy" : "atomów";
}
function czasteczek(n: number) {
  return n === 1 ? "cząsteczka" : "osobne cząsteczki";
}

/** Rzut atomów na płaszczyznę rysunku (x w prawo, y w dół, z = głębia; większe z = bliżej widza). */
function rzut(m: Mol) {
  const t = st(m.tilt ?? 0);
  return m.atomy.map((a) => {
    const [X, Y, Z] = a.p;
    return { el: a.el, x: X, y: -(Y * Math.cos(t) - Z * Math.sin(t)), z: Y * Math.sin(t) + Z * Math.cos(t) };
  });
}

const ROZSUW = 1.35; // model kulkowo-pręcikowy rozsuwa atomy
const R_KULKA = 0.27; // ułamek promienia van der Waalsa w modelu kulkowo-pręcikowym
const R_CZASZA = 0.8; // …i w czaszowym

function kwadrat(x: number, y: number, r: number): [number, number][] {
  return [
    [x - r, y - r],
    [x + r, y - r],
    [x + r, y + r],
    [x - r, y + r],
  ];
}
/** Obcina wielokąt półpłaszczyzną (p − c)·n ≤ t (algorytm Sutherlanda–Hodgmana). */
function utnij(w: [number, number][], cx: number, cy: number, nx: number, ny: number, t: number): [number, number][] {
  const out: [number, number][] = [];
  const f = (q: [number, number]) => (q[0] - cx) * nx + (q[1] - cy) * ny - t;
  for (let i = 0; i < w.length; i++) {
    const a = w[i]!;
    const b = w[(i + 1) % w.length]!;
    const fa = f(a);
    const fb = f(b);
    if (fa <= 0) out.push(a);
    if (fa <= 0 !== fb <= 0) {
      const k = fa / (fa - fb);
      out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
    }
  }
  return out;
}

function Czasteczka({ m, cx, cy, s, k, kat, fsKat }: { m: Mol; cx: number; cy: number; s: number; k: number; kat: boolean; fsKat: number }) {
  const pts = useMemo(() => rzut(m), [m]);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const pos = lerp(ROZSUW, 1, k);
  const rf = lerp(R_KULKA, R_CZASZA, k);
  const P = pts.map((a) => ({ ...a, sx: cx + a.x * pos * s, sy: cy + a.y * pos * s, r: (VDW[a.el] ?? 1.5) * rf * s * (1 + 0.05 * a.z) }));
  const kolej = P.map((_, i) => i).sort((a, b) => P[a]!.z - P[b]!.z);
  const prety = 1 - clamp(k * 1.6, 0, 1);
  const w = clamp(s * 0.075, 2.5, 6);
  return (
    <g>
      {prety > 0.02 && (
        <SvgPart id="wiazania">
          <g opacity={prety}>
            {m.wiazania.map(([a, b, n], i) => {
              const A = P[a]!;
              const B = P[b]!;
              const dx = B.sx - A.sx;
              const dy = B.sy - A.sy;
              const len = Math.hypot(dx, dy) || 1;
              const nx = -dy / len;
              const ny = dx / len;
              const gap = w * 2;
              const offs = n === 1 ? [0] : n === 2 ? [-gap / 2, gap / 2] : [-gap, 0, gap];
              return offs.map((o, j) => (
                <line key={`${i}-${j}`} x1={A.sx + nx * o} y1={A.sy + ny * o} x2={B.sx + nx * o} y2={B.sy + ny * o} stroke="rgba(235,238,255,0.72)" strokeWidth={w} strokeLinecap="round" />
              ));
            })}
          </g>
        </SvgPart>
      )}
      <SvgPart id="model">
        {kolej.map((i) => {
          const a = P[i]!;
          const fill = kolorPierwiastka(a.el);
          const obrys = a.el === "C" ? "rgba(255,255,255,0.6)" : "rgba(13,12,24,0.55)";
          // kule, które na siebie zachodzą, ścinamy wzdłuż wspólnej cięciwy – tak wyglądają czasze w modelu czaszowym
          let wielokat: [number, number][] | null = null;
          const ciecia: [number, number, number][] = [];
          P.forEach((b, j) => {
            if (j === i) return;
            const dx = b.sx - a.sx;
            const dy = b.sy - a.sy;
            const d = Math.hypot(dx, dy);
            if (d < 1e-6 || d >= a.r + b.r) return;
            const t = (d * d + a.r * a.r - b.r * b.r) / (2 * d);
            ciecia.push([dx / d, dy / d, t]);
            wielokat = utnij(wielokat ?? kwadrat(a.sx, a.sy, a.r + 3), a.sx, a.sy, dx / d, dy / d, t);
          });
          const kolo = <circle cx={a.sx} cy={a.sy} r={a.r} fill={fill} stroke={obrys} strokeWidth={1.4} />;
          const w = wielokat as [number, number][] | null;
          // etykieta: odsuwamy ją od płaszczyzn cięcia i zmniejszamy, gdy widocznej czaszy zostało mało
          let lx = 0;
          let ly = 0;
          const mrg = a.r * 0.5;
          ciecia.forEach(([nx, ny, t]) => {
            if (t < mrg) {
              lx -= nx * (mrg - t);
              ly -= ny * (mrg - t);
            }
          });
          const ll = Math.hypot(lx, ly);
          if (ll > a.r * 0.6) {
            lx *= (a.r * 0.6) / ll;
            ly *= (a.r * 0.6) / ll;
          }
          const luz = Math.min(a.r, a.r - Math.hypot(lx, ly) + a.r * 0.35, ...ciecia.map(([nx, ny, t]) => t - lx * nx - ly * ny));
          const fsA = clamp(Math.min(a.r * 0.95, luz * 1.5), 10, 26);
          return (
            <g key={i}>
              {w ? (
                <>
                  <clipPath id={`${uid}-w${i}`}>
                    <polygon points={w.map((q) => q.join(",")).join(" ")} />
                  </clipPath>
                  <clipPath id={`${uid}-k${i}`}>
                    <circle cx={a.sx} cy={a.sy} r={a.r} />
                  </clipPath>
                  <g clipPath={`url(#${uid}-w${i})`}>{kolo}</g>
                  <polygon points={w.map((q) => q.join(",")).join(" ")} fill="none" stroke={obrys} strokeWidth={1.6} clipPath={`url(#${uid}-k${i})`} />
                </>
              ) : (
                kolo
              )}
              {a.r >= 9 && luz >= 6 && (
                <text x={a.sx + lx} y={a.sy + ly} dy="0.35em" textAnchor="middle" fontSize={fsA} fontWeight={700} fill={ciemnyTekst(fill) ? C.ink : C.text} fontFamily={FONT}>
                  {a.el}
                </text>
              )}
            </g>
          );
        })}
      </SvgPart>
      {kat && m === MOL.h2o && prety > 0.5 && (
        <g opacity={prety}>
          {(() => {
            const O = P[0]!;
            const rr = 0.42 * s * pos;
            const h = st(104.5 / 2);
            const x1 = O.sx - rr * Math.sin(h);
            const x2 = O.sx + rr * Math.sin(h);
            const y = O.sy + rr * Math.cos(h);
            return (
              <>
                <path d={`M${x1},${y} A${rr},${rr} 0 0 0 ${x2},${y}`} fill="none" stroke={C.accent} strokeWidth={2.2} />
                <text x={O.sx} y={O.sy + rr + fsKat * 1.05} textAnchor="middle" fontSize={fsKat} fontWeight={700} fill={C.accent} fontFamily={FONT}>
                  104,5°
                </text>
              </>
            );
          })()}
        </g>
      )}
    </g>
  );
}

export default function ModeleCzasteczek() {
  const scene = useScene();
  const id = String(useSceneValue<string>("czasteczka", "h2o"));
  const m = MOL[id] ?? MOL.h2o!;
  const czasz = String(useSceneValue<string>("model", "kulkowy")) === "czaszowy";
  const ile = clamp(Math.round(Number(useSceneValue<number>("ile", 1)) || 1), 1, 4);
  const zagadka = !!useSceneValue("zagadka", false);
  const kat = !!useSceneValue("kat", false);
  const { ref, aspect } = useStageAspect<SVGSVGElement>();
  const wide = aspect >= 1.25;
  const [k] = useTween([czasz ? 1 : 0], 7, scene.motion > 0);

  // ── układ ──
  const W = wide ? 940 : 560;
  const H = wide ? 500 : 590;
  const fs = wide ? 18 : 22; // najmniejszy napis
  const pole = wide ? { x: 16, y: 56, w: 540, h: 384 } : { x: 14, y: 52, w: 532, h: 228 };
  const panel = wide ? { x: 580, y: 16, w: 344, h: 468 } : { x: 14, y: 340, w: 532, h: 242 };

  // ── rozmiar cząsteczki: jedna skala dla obu modeli, żeby przełączenie nie zmieniało kadru ──
  const pts = useMemo(() => rzut(m), [m]);
  const hx = Math.max(...pts.map((a) => Math.abs(a.x) * ROZSUW + (VDW[a.el] ?? 1.5) * R_CZASZA * 0.75));
  const hy = Math.max(...pts.map((a) => Math.abs(a.y) * ROZSUW + (VDW[a.el] ?? 1.5) * R_CZASZA * 0.75));
  const kol = ile === 1 ? 1 : ile === 2 ? 2 : wide ? (ile === 3 ? 3 : 2) : 2;
  const wier = Math.ceil(ile / kol);
  const cw = pole.w / kol;
  const chh = pole.h / wier;
  const s = Math.min((cw - 14) / (2 * hx), (chh - 14) / (2 * hy), wide ? 84 : 78);

  // ── liczby ──
  const wJednej = m.kolejnosc.map((el) => m.atomy.filter((a) => a.el === el).length);
  const dz = wJednej.reduce((a, b) => nwd(a, b));
  const jedenPierw = m.kolejnosc.length === 1;
  const stosunek = wJednej.join(" : ");
  const skrocony = wJednej.map((n) => n / dz).join(" : ");
  const razemAtomow = wJednej.reduce((a, b) => a + b, 0) * ile;

  const px = panel.x + 18;
  const big = wide ? 50 : 44;
  const yWzor = panel.y + big + (wide ? 6 : 2);
  const wsp = ile > 1 ? `${ile}` : "";
  const xWzor = px + (wsp ? big * 0.72 : 0);
  const yOpis = yWzor + fs * (wide ? 1.5 : 1.3);
  const yLicz = yOpis + fs * (wide ? 2.9 : 1.9);
  const dyL = fs * 1.55;
  const yStos = wide ? yLicz + dyL * m.kolejnosc.length + fs * 0.9 : yLicz;
  const xStos = wide ? px : panel.x + 292; // na wąskim ekranie stosunek stoi obok licznika

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Model ${czasz ? "czaszowy" : "kulkowo-pręcikowy"}: ${ile > 1 ? `${ile} cząsteczki` : "cząsteczka"}${zagadka ? "" : ` – ${m.nazwa}`}.`}>
      {/* nagłówek pola modelu */}
      <text x={pole.x + 4} y={pole.y - 24} fontSize={fs} fontWeight={700} fill={C.text} fontFamily={FONT}>
        {czasz ? "Model czaszowy" : "Model kulkowo-pręcikowy"}
      </text>
      <rect x={pole.x} y={pole.y - 8} width={pole.w} height={pole.h + 16} rx={16} fill={C.panel} stroke={C.line} />

      {Array.from({ length: ile }, (_, i) => {
        const c = i % kol;
        const r = Math.floor(i / kol);
        const wRzedzie = r === wier - 1 ? ile - kol * (wier - 1) : kol;
        const x0 = pole.x + (pole.w - wRzedzie * cw) / 2;
        return <Czasteczka key={i} m={m} cx={x0 + cw * (c + 0.5)} cy={pole.y + chh * (r + 0.5)} s={s} k={k ?? 0} kat={kat && ile === 1} fsKat={fs} />;
      })}

      <text x={pole.x + 4} y={pole.y + pole.h + 8 + fs * 1.45} fontSize={fs} fill={C.muted} fontFamily={FONT}>
        {zagadka ? "Kształt i kolory kulek zdradzają, co to za cząsteczka." : `Kształt: ${m.ksztalt}`}
      </text>

      {/* ── panel: zapis, licznik, stosunek ── */}
      <rect x={panel.x} y={panel.y} width={panel.w} height={panel.h} rx={16} fill={C.panel} stroke={C.line} />
      <SvgPart id="zapis" anchor={[panel.x + panel.w - 30, panel.y + 30]}>
        <rect x={panel.x} y={panel.y} width={panel.w} height={yOpis - panel.y + fs * (wide ? 1.9 : 0.6)} fill="transparent" />
        {zagadka ? (
          <text x={px} y={yWzor} fontSize={big} fontWeight={700} fill={C.accent} fontFamily={FONT}>
            {wsp ? `${wsp} ` : ""}?
          </text>
        ) : (
          <>
            {wsp && (
              <text x={px} y={yWzor} fontSize={big} fontWeight={700} fill={C.accent} fontFamily={FONT}>
                {wsp}
              </text>
            )}
            <Wzor x={xWzor} y={yWzor} s={m.wzor} size={big} weight={700} />
          </>
        )}
        {!zagadka && (
          <text x={px} y={yOpis} fontSize={fs} fill={C.muted} fontFamily={FONT}>
            {m.nazwa}
          </text>
        )}
        {wide ? (
          <text x={px} y={yOpis + fs * 1.4} fontSize={fs} fill={wsp ? C.accent : C.dim} fontFamily={FONT}>
            {wsp ? `${ile} z przodu: ${ile} ${czasteczek(ile)}` : "bez liczby z przodu: 1 cząsteczka"}
          </text>
        ) : (
          <text x={panel.x + panel.w - 18} y={yOpis} textAnchor="end" fontSize={fs} fill={wsp ? C.accent : C.dim} fontFamily={FONT}>
            {wsp ? `${ile} z przodu = ${ile} cząsteczki` : "brak liczby = 1 cząsteczka"}
          </text>
        )}
      </SvgPart>

      <SvgPart id="licznik" anchor={[wide ? panel.x + panel.w - 30 : xStos - 34, yLicz - 6]}>
        <rect x={panel.x} y={yLicz - fs * 1.2} width={wide ? panel.w : xStos - 8 - panel.x} height={dyL * m.kolejnosc.length + fs * 0.5} fill="transparent" />
        {m.kolejnosc.map((el, i) => {
          const n = wJednej[i]!;
          const y = yLicz + i * dyL;
          const fill = kolorPierwiastka(el);
          return (
            <g key={el}>
              <circle cx={px + fs * 0.5} cy={y - fs * 0.33} r={fs * 0.5} fill={fill} stroke={el === "C" ? "rgba(255,255,255,0.6)" : "none"} strokeWidth={1.2} />
              <text x={px + fs * 1.4} y={y} fontSize={fs} fill={C.text} fontFamily={FONT}>
                {zagadka ? (
                  <tspan fill={C.muted}>kulki {KULKI[el] ?? ""}: ?</tspan>
                ) : (
                  <>
                    <tspan fontWeight={700}>{el}</tspan>
                    <tspan fill={C.muted}> {NAZWY[el] ?? ""}</tspan>
                  </>
                )}
                {!zagadka && (
                  <tspan fontWeight={700} fill={C.text}>
                    {ile > 1 ? `:  ${ile} · ${n} = ${ile * n}` : `:  ${n} ${atomow(n)}`}
                  </tspan>
                )}
              </text>
            </g>
          );
        })}
      </SvgPart>

      <SvgPart id="stosunek" anchor={[panel.x + panel.w - 30, wide ? yStos - 6 : yStos + fs * 2.6]}>
        <rect x={xStos - 8} y={yStos - fs * 1.2} width={panel.x + panel.w - xStos + 8} height={fs * 4.2} fill="transparent" />
        {zagadka ? (
          <text x={xStos} y={yStos} fontSize={fs} fill={C.dim} fontFamily={FONT}>
            <tspan x={xStos}>Policz kulki</tspan>
            <tspan x={xStos} dy={fs * 1.35}>
              każdego koloru.
            </tspan>
          </text>
        ) : jedenPierw ? (
          <text x={xStos} y={yStos} fontSize={fs} fill={C.text} fontFamily={FONT}>
            <tspan x={xStos}>jeden pierwiastek:</tspan>
            <tspan x={xStos} dy={fs * 1.35} fontWeight={700} fill={C.accent}>
              {wJednej[0]} {atomow(wJednej[0]!)} w cząsteczce
            </tspan>
          </text>
        ) : (
          <text x={xStos} y={yStos} fontSize={fs} fill={C.text} fontFamily={FONT}>
            <tspan x={xStos} fill={C.muted}>
              {wide ? "stosunek liczbowy atomów" : "stosunek atomów"}
            </tspan>
            <tspan x={xStos} dy={fs * 1.45} fontSize={wide ? fs * 1.2 : fs} fontWeight={700} fill={C.accent}>
              {m.kolejnosc.join(" : ")} = {stosunek}
              {dz > 1 && wide ? ` = ${skrocony}` : ""}
            </tspan>
            {dz > 1 && !wide && (
              <tspan x={xStos} dy={fs * 1.35} fontWeight={700} fill={C.accent}>
                = {skrocony}
              </tspan>
            )}
          </text>
        )}
        {!zagadka && wide && (
          <text x={px} y={panel.y + panel.h - 18} fontSize={fs - 2} fill={C.dim} fontFamily={FONT}>
            razem na rysunku: {razemAtomow} {atomow(razemAtomow)}
          </text>
        )}
      </SvgPart>
    </SvgStage>
  );
}
