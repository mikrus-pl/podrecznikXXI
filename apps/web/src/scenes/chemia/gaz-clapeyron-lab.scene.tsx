/**
 * Gaz w cylindrze z tłokiem: równanie Clapeyrona pV = nRT i prawo Avogadra (2D, SVG, bez three.js).
 * Zespół: C1b (chemia LO kl. I, zakres rozszerzony) – lekcja `gazy-w-stechiometrii-i-rownanie-clapeyrona`.
 *
 * Dwa widoki (`widok`):
 *
 * 1. "cylinder" – cylinder z ruchomym tłokiem obciążonym odważnikami (ciśnienie gazu równoważy nacisk tłoka),
 *    termometr i manometr. Uczeń ustawia liczbę moli `n`, temperaturę `T` (K) i ciśnienie `p` (hPa); objętość
 *    V = nRT/p (R = 83,1 hPa·dm³/(mol·K)) wyznacza położenie tłoka (podziałka 0–100 dm³, przy suwakach z lekcji
 *    V nie przekracza 100 dm³). Wybrany gaz zmienia masę m = nM i gęstość ρ = pM/(RT), ale nie objętość.
 *    Cząsteczki: liczba ∝ n (umownie 15 na 1 mol), położenia z ciągu Haltona (równomiernie, powtarzalnie);
 *    strzałki ∝ średniej prędkości √(3RT/M) – lekkie cząsteczki szybsze, ciężkie wolniejsze (ta sama średnia
 *    energia w tej samej temperaturze). Odczyty: n, T (K i °C), p, V, m, ρ, Vₘ = V/n; na dole V = nRT/p
 *    z liczbami. Przycisk „warunki normalne” ustawia T = 273 K i p = 1013 hPa (`setValue` – klucze w `controls`).
 *    Odważników na tłoku: p/250 (umownie). Zmiana suwaka – krótkie przejście tłoka, potem scena stoi.
 * 2. "reakcja" – prawo Avogadra w reakcji 2H₂(g) + O₂(g) → 2H₂O(g) w tych samych p i T (para wodna powyżej
 *    100 °C): trzy naczynia z tłokami – wodór, tlen i mieszanina po reakcji. W każdym dm³ tyle samo cząsteczek
 *    (umownie 2), więc współczynniki równania = stosunek objętości. Suwaki `vH2`, `vO2` (dm³) – test niedomiaru
 *    na objętościach; po reakcji para wodna i ewentualny nadmiar (wodoru albo tlenu). Bilans objętości, cząsteczek
 *    i atomów liczony z modelu.
 *
 * Elementy (id → YAML `parts`):
 *   cylinder: "cylinder", "tlok", "czasteczki", "termometr", "manometr", "odczyty", "rownanie"
 *   reakcja:  "wodor", "tlen", "produkty", "bilans"
 * Stan (`controls` / `state` / `params`):
 *   widok     ("cylinder") – "cylinder" | "reakcja",
 *   gaz       ("H2")       – "H2" | "O2" | "Cl2" | "CO2" | "C4H10",
 *   n         (1)          – mol, 0,05–1,
 *   T         (273)        – K, 200–600,
 *   p         (1013)       – hPa, 500–2000,
 *   strzalki  (true)       – strzałki prędkości cząsteczek,
 *   etap      (0)          – [reakcja] 0 przed reakcją, 1 po reakcji,
 *   vH2       (2)          – [reakcja] objętość wodoru w dm³, 1–6,
 *   vO2       (1)          – [reakcja] objętość tlenu w dm³, 1–4.
 */
import { useId, type ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, Wzor, clamp, fmt, mieszajKolor, kolorPierwiastka } from "./svg-wspolne";
import { Rownanie } from "./stracanie-osadow-wspolne";
import { Napis, halton } from "./roztwor-i-rozpuszczalnosc-wspolne";

const VB = "0 0 600 600";
/** stała gazowa w jednostkach lekcji (CKE) */
const R = 83.1;

type GazId = "H2" | "O2" | "Cl2" | "CO2" | "C4H10";
const GAZY: Record<GazId, { M: number }> = {
  H2: { M: 2 },
  O2: { M: 32 },
  Cl2: { M: 71 },
  CO2: { M: 44 },
  C4H10: { M: 58 },
};
const gazId = (v: unknown): GazId => (v === "O2" || v === "Cl2" || v === "CO2" || v === "C4H10" ? v : "H2");

/** liczba z przecinkiem: `cyfry` miejsc po przecinku */
const f = (v: number, cyfry: number) => fmt(v, cyfry);
/** objętość jak w lekcji: 4,49 – 24,9 */
const fV = (v: number) => (v < 10 ? f(v, 2) : f(v, 1));
/** gęstość: trzy cyfry znaczące */
const fRho = (v: number) => (v < 1 ? f(v, 3) : v < 10 ? f(v, 2) : f(v, 1));
const fM = (v: number) => (v < 10 ? f(v, 2) : v < 100 ? f(v, 1) : f(v, 0));

/** Polska odmiana: 1 cząsteczka, 2–4 cząsteczki, 5 cząsteczek. */
function odm(n: number, formy: [string, string, string]): string {
  if (n === 1) return formy[0];
  const d = n % 10;
  const s = n % 100;
  return d >= 2 && d <= 4 && (s < 12 || s > 14) ? formy[1] : formy[2];
}

/** Jedna cząsteczka gazu (umowny model kulkowy), obrócona o kąt `a` (radiany). */
function Czasteczka({ gaz, x, y, a = 0, opacity = 1 }: { gaz: GazId | "H2O"; x: number; y: number; a?: number; opacity?: number }) {
  const ux = Math.cos(a);
  const uy = Math.sin(a);
  const at = (dx: number, dy: number): [number, number] => [x + dx * ux - dy * uy, y + dx * uy + dy * ux];
  const kulki: [string, number, number, number][] = [];
  if (gaz === "H2") kulki.push(["H", -5, 0, 5.5], ["H", 5, 0, 5.5]);
  else if (gaz === "O2") kulki.push(["O", -6.5, 0, 7], ["O", 6.5, 0, 7]);
  else if (gaz === "Cl2") kulki.push(["Cl", -7.5, 0, 8.5], ["Cl", 7.5, 0, 8.5]);
  else if (gaz === "CO2") kulki.push(["O", -12, 0, 6.5], ["O", 12, 0, 6.5], ["C", 0, 0, 6.5]);
  else if (gaz === "C4H10") kulki.push(["C", -15, -3, 5.5], ["C", -5, 3, 5.5], ["C", 5, -3, 5.5], ["C", 15, 3, 5.5]);
  else kulki.push(["H", -9, 7, 6], ["H", 9, 7, 6], ["O", 0, 0, 9]);
  return (
    <g opacity={opacity}>
      {kulki.map(([el, dx, dy, r], i) => {
        const [cx, cy] = at(dx, dy);
        return <circle key={i} cx={cx} cy={cy} r={r} fill={kolorPierwiastka(el)} stroke="rgba(255,255,255,0.45)" strokeWidth={1} />;
      })}
    </g>
  );
}

export default function GazClapeyronLab() {
  const widok = String(useSceneValue("widok", "cylinder"));
  return widok === "reakcja" ? <Reakcja /> : <Cylinder />;
}

/* ═══════════════════════════ widok 1: cylinder z tłokiem ═══════════════════════════ */

// cylinder (wnętrze)
const CX0 = 96;
const CX1 = 246;
const CXS = (CX0 + CX1) / 2;
const DNO = 496;
/** jednostki rysunku na 1 dm³ (100 dm³ = 370 j.) */
const SK = 3.7;
const VMAX = 100;
// prawa kolumna odczytów
const PX = 352;
// manometr
const MX = 298;
const MY = 452;
const MR = 38;

const N_MAX = 15;
const POZ = Array.from({ length: N_MAX }, (_, i) => [halton(i + 1, 2), halton(i + 1, 3), halton(i + 7, 5) * Math.PI * 2] as const);

function Cylinder() {
  const scene = useScene();
  const clipId = `gaz-${useId().replace(/:/g, "")}`;
  const gaz = gazId(useSceneValue<string>("gaz", "H2"));
  const nT = clamp(Number(useSceneValue<number>("n", 1)), 0.05, 1);
  const TT = clamp(Math.round(Number(useSceneValue<number>("T", 273))), 200, 600);
  const pT = clamp(Math.round(Number(useSceneValue<number>("p", 1013))), 500, 2000);
  const strzalki = useSceneValue<unknown>("strzalki", true) !== false;
  const M = GAZY[gaz].M;

  // liczby w odczytach – z wartości docelowych; rysunek – z wartości wygładzonych
  const V = (nT * R * TT) / pT;
  const [Vg = V, Tg = TT, pg = pT] = useTween([V, TT, pT], 5, scene.motion > 0);
  const m = nT * M;
  const rho = (pT * M) / (R * TT);
  const Vm = V / nT;
  const wn = TT === 273 && pT === 1013;
  const tC = TT - 273;

  const yP = DNO - clamp(Vg, 0, VMAX) * SK;
  const N = clamp(Math.round(nT * N_MAX), 1, N_MAX);
  // średnia prędkość kwadratowa √(3RT/M) w m/s (R = 8,314 J/(mol·K), M w kg/mol)
  const vSr = Math.sqrt((3 * 8.314 * Tg) / (M / 1000));
  const L = clamp(vSr / 55, 4, 50);
  const ciez = clamp(Math.round(pg / 250), 2, 8);
  const kolT = mieszajKolor(C.cold, C.hot, (Tg - 200) / 400);
  const yT = 470 - ((clamp(Tg, 200, 600) - 200) / 400) * 300;
  const katIgly = ((135 + (270 * clamp(pg, 0, 2000)) / 2000) * Math.PI) / 180;

  const czast: ReactElement[] = [];
  const top = yP + 9;
  const dol = DNO - 9;
  for (let i = 0; i < N; i++) {
    const [u, v, a] = POZ[i]!;
    const x = CX0 + 14 + u * (CX1 - CX0 - 28);
    const y = dol - v * Math.max(0, dol - top);
    czast.push(<Czasteczka key={`c${i}`} gaz={gaz} x={x} y={y} a={a * 0.7} />);
    if (strzalki) {
      const ex = x + Math.cos(a) * (12 + L);
      const ey = y + Math.sin(a) * (12 + L);
      const sx = x + Math.cos(a) * 12;
      const sy = y + Math.sin(a) * 12;
      const hx = Math.cos(a);
      const hy = Math.sin(a);
      czast.push(
        <g key={`s${i}`} stroke="rgba(242,241,248,0.6)" strokeWidth={1.8} strokeLinecap="round" fill="none">
          <line x1={sx} y1={sy} x2={ex} y2={ey} />
          <path d={`M${ex - hx * 6 - hy * 4},${ey - hy * 6 + hx * 4} L${ex},${ey} L${ex - hx * 6 + hy * 4},${ey - hy * 6 - hx * 4}`} />
        </g>,
      );
    }
  }

  const wnKlik = () => {
    scene.setValue("T", 273);
    scene.setValue("p", 1013);
  };

  return (
    <SvgStage
      viewBox={VB}
      role="img"
      aria-label={`Cylinder z tłokiem: ${f(nT, 2)} mol gazu ${gaz}, ${TT} K, ${pT} hPa. Objętość ${fV(V)} dm³, masa ${fM(m)} g, gęstość ${fRho(rho)} g/dm³.`}
    >
      {/* ───── termometr ───── */}
      <SvgPart id="termometr" anchor={[30, 136]}>
        <rect x={22} y={142} width={16} height={334} rx={8} fill="rgba(220,230,255,0.08)" stroke={C.szklo} strokeWidth={1.6} />
        <rect x={26} y={yT} width={8} height={478 - yT} rx={4} fill={kolT} />
        <circle cx={30} cy={490} r={14} fill={kolT} stroke={C.szklo} strokeWidth={1.6} />
      </SvgPart>

      {/* ───── cylinder z podziałką ───── */}
      <SvgPart id="cylinder" anchor={[CX0 - 30, DNO - 30]}>
        <rect x={CX0} y={yP} width={CX1 - CX0} height={DNO - yP} fill="rgba(255,255,255,0.045)" />
        {Array.from({ length: 11 }, (_, k) => {
          const y = DNO - k * 10 * SK;
          return <line key={k} x1={CX0} y1={y} x2={CX0 + (k % 5 === 0 ? 16 : 9)} y2={y} stroke={C.muted} strokeWidth={1.4} opacity={0.75} />;
        })}
        {[25, 50, 75, 100].map((v) => (
          <text key={v} x={CX0 - 10} y={DNO - v * SK + 8} textAnchor="end" fontSize={24} fill={C.muted} fontFamily={FONT}>
            {v}
          </text>
        ))}
        <text x={CX0 - 10} y={DNO + 8} textAnchor="end" fontSize={24} fill={C.muted} fontFamily={FONT}>
          0
        </text>
        <text x={CX0 - 10} y={100} textAnchor="end" fontSize={24} fill={C.muted} fontFamily={FONT}>
          dm³
        </text>
        <path d={`M${CX0 - 4},${112} L${CX0 - 4},${DNO + 4} L${CX1 + 4},${DNO + 4} L${CX1 + 4},${112}`} fill="none" stroke={C.szklo} strokeWidth={3} strokeLinejoin="round" />
      </SvgPart>

      {/* ───── cząsteczki ───── */}
      <SvgPart id="czasteczki" anchor={[CX1 - 18, Math.min(DNO - 40, (yP + DNO) / 2)]}>
        <defs>
          <clipPath id={clipId}>
            <rect x={CX0} y={yP} width={CX1 - CX0} height={Math.max(0, DNO - yP)} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>{czast}</g>
      </SvgPart>

      {/* ───── tłok z odważnikami ───── */}
      <SvgPart id="tlok" anchor={[CX1 - 14, yP - 40]}>
        <rect x={CX0 + 1} y={yP - 16} width={CX1 - CX0 - 2} height={16} rx={3} fill="#5b5e74" stroke="rgba(255,255,255,0.35)" strokeWidth={1.2} />
        <rect x={CXS - 4} y={yP - 44} width={8} height={28} fill="#4a4d5e" />
        <rect x={CXS - 36} y={yP - 50} width={72} height={6} rx={2} fill="#4a4d5e" />
        {Array.from({ length: ciez }, (_, k) => (
          <rect key={k} x={CXS - 30} y={yP - 58 - k * 8} width={60} height={7} rx={2.5} fill="#8c90a8" stroke="rgba(0,0,0,0.35)" strokeWidth={0.8} />
        ))}
      </SvgPart>

      {/* ───── manometr ───── */}
      <SvgPart id="manometr" anchor={[MX + 30, MY - 44]}>
        <path d={`M${CX1 + 4},${486} L${MX},${486} L${MX},${MY + MR}`} fill="none" stroke={C.szklo} strokeWidth={3} />
        <circle cx={MX} cy={MY} r={MR} fill={C.ink} stroke={C.muted} strokeWidth={2} />
        {[0, 500, 1000, 1500, 2000].map((v) => {
          const k = ((135 + (270 * v) / 2000) * Math.PI) / 180;
          return <line key={v} x1={MX + Math.cos(k) * (MR - 4)} y1={MY + Math.sin(k) * (MR - 4)} x2={MX + Math.cos(k) * (MR - 11)} y2={MY + Math.sin(k) * (MR - 11)} stroke={C.muted} strokeWidth={2} />;
        })}
        <line x1={MX} y1={MY} x2={MX + Math.cos(katIgly) * (MR - 8)} y2={MY + Math.sin(katIgly) * (MR - 8)} stroke={C.accent} strokeWidth={3} strokeLinecap="round" />
        <circle cx={MX} cy={MY} r={4} fill={C.accent} />
      </SvgPart>

      {/* ───── odczyty ───── */}
      <SvgPart id="odczyty" anchor={[590, 30]}>
        <Wzor x={PX} y={58} s={gaz} size={36} weight={700} />
        <Napis x={PX} y={94} s={`M = ${M} g/mol`} size={25} color={C.muted} />
        <Napis x={PX} y={140} s={`n = ${f(nT, 2)} mol`} size={26} />
        <Napis x={PX} y={176} s={`T = ${TT} K (${tC < 0 ? `−${-tC}` : tC} °C)`} size={26} color={kolT} />
        <Napis x={PX} y={212} s={`p = ${pT} hPa`} size={26} />
        <Napis x={PX} y={258} s={`V = ${fV(V)} dm³`} size={32} weight={700} color={C.accent} />
        <Napis x={PX} y={302} s={`m = ${fM(m)} g`} size={26} />
        <Napis x={PX} y={338} s={`ρ = ${fRho(rho)} g/dm³`} size={26} />
        <Napis x={PX} y={374} s={`V_m = ${fV(Vm)} dm³/mol`} size={26} />
        <g
          role="button"
          tabIndex={0}
          aria-label="Ustaw warunki normalne: 273 K i 1013 hPa"
          style={{ cursor: "pointer" }}
          onClick={(e) => {
            e.stopPropagation();
            wnKlik();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              wnKlik();
            }
          }}
        >
          <rect x={PX - 4} y={394} width={244} height={54} rx={16} fill={wn ? C.accent : "#ffffff"} fillOpacity={wn ? 0.14 : 0.06} stroke={wn ? C.accent : C.muted} strokeWidth={1.8} />
          <text x={PX + 118} y={429} textAnchor="middle" fontSize={24} fontWeight={700} fill={wn ? C.accent : C.text} fontFamily={FONT} pointerEvents="none">
            warunki normalne
          </text>
        </g>
      </SvgPart>

      {/* ───── równanie z liczbami ───── */}
      <SvgPart id="rownanie" anchor={[28, 520]}>
        <rect x={8} y={510} width={584} height={86} rx={14} fill={C.panel} stroke={C.line} />
        <text x={22} y={563} fontSize={28} fontWeight={700} fill={C.text} fontFamily={FONT}>
          V =
        </text>
        <text x={212} y={545} textAnchor="middle" fontSize={26} fill={C.text} fontFamily={FONT}>
          {`${f(nT, 2)} · 83,1 · ${TT}`}
        </text>
        <line x1={84} y1={556} x2={340} y2={556} stroke={C.text} strokeWidth={2} />
        <text x={212} y={585} textAnchor="middle" fontSize={26} fill={C.text} fontFamily={FONT}>
          {String(pT)}
        </text>
        <text x={354} y={566} fontSize={30} fontWeight={700} fill={C.text} fontFamily={FONT}>
          {`= ${fV(V)} dm³`}
        </text>
      </SvgPart>
    </SvgStage>
  );
}

/* ═══════════════════════════ widok 2: objętości w reakcji ═══════════════════════════ */

const D2 = 440; // dno naczyń
const S2 = 40; // jednostki na 1 dm³
const NA_DM3 = 2; // cząsteczek w 1 dm³ (umownie)

interface Naczynie {
  x: number;
  w: number;
}
const N_H2: Naczynie = { x: 34, w: 130 };
const N_O2: Naczynie = { x: 196, w: 130 };
const N_PO: Naczynie = { x: 410, w: 150 };

/** Naczynie z tłokiem i podziałką co 1 dm³; `v` – objętość gazu (wygładzona). */
function Strzykawka({ n, v, children }: { n: Naczynie; v: number; children?: ReactElement[] }) {
  const yP = D2 - Math.max(0, v) * S2;
  const x1 = n.x + n.w;
  return (
    <g>
      <rect x={n.x} y={yP} width={n.w} height={D2 - yP} fill="rgba(255,255,255,0.045)" />
      {Array.from({ length: 8 }, (_, k) => (
        <line key={k} x1={x1 - (k % 2 === 0 ? 14 : 8)} y1={D2 - k * S2} x2={x1} y2={D2 - k * S2} stroke={C.muted} strokeWidth={1.3} opacity={0.7} />
      ))}
      {children}
      <rect x={n.x + 1} y={yP - 12} width={n.w - 2} height={12} rx={3} fill="#5b5e74" stroke="rgba(255,255,255,0.35)" strokeWidth={1} />
      <rect x={n.x + n.w / 2 - 4} y={yP - 40} width={8} height={28} fill="#4a4d5e" />
      <path d={`M${n.x - 4},${118} L${n.x - 4},${D2 + 4} L${x1 + 4},${D2 + 4} L${x1 + 4},${118}`} fill="none" stroke={C.szklo} strokeWidth={2.6} strokeLinejoin="round" />
    </g>
  );
}

/** Cząsteczki ułożone warstwami: w każdym dm³ dwie (lewa, prawa); pojedyncza w warstwie – na środku. */
function warstwy(n: Naczynie, lista: ("H2" | "O2" | "H2O")[], opacity: number, klucz: string): ReactElement[] {
  return lista.map((g, i) => {
    const k = Math.floor(i / NA_DM3);
    const sam = i % 2 === 0 && i === lista.length - 1;
    const x = sam ? n.x + n.w / 2 : n.x + n.w * (i % 2 === 0 ? 0.3 : 0.7);
    const y = D2 - (k + (sam ? 0.25 : 0.5)) * S2;
    return <Czasteczka key={`${klucz}${i}`} gaz={g} x={x} y={y} a={g === "H2O" ? 0 : 0.35} opacity={opacity} />;
  });
}

function Reakcja() {
  const scene = useScene();
  const etap = Number(useSceneValue<number>("etap", 0)) >= 1 ? 1 : 0;
  const vH2 = clamp(Math.round(Number(useSceneValue<number>("vH2", 2))), 1, 6);
  const vO2 = clamp(Math.round(Number(useSceneValue<number>("vO2", 1))), 1, 4);
  const [t = etap] = useTween([etap], 3.2, scene.motion > 0);

  // 2H₂ + O₂ → 2H₂O w tych samych p i T: objętości jak współczynniki
  const vH2O = Math.min(vH2, 2 * vO2);
  const zH2 = vH2 - vH2O;
  const zO2 = vO2 - vH2O / 2;
  const vPo = vH2O + zH2 + zO2;
  const nPrzed = (vH2 + vO2) * NA_DM3;
  const nPo = vPo * NA_DM3;
  const nadmiar: "H2" | "O2" | null = zH2 > 0 ? "H2" : zO2 > 0 ? "O2" : null;
  const vNadm = zH2 > 0 ? zH2 : zO2;

  const przed = 1 - t;
  const lH2 = Array.from({ length: vH2 * NA_DM3 }, () => "H2" as const);
  const lO2 = Array.from({ length: vO2 * NA_DM3 }, () => "O2" as const);
  const lPo: ("H2" | "O2" | "H2O")[] = [...Array.from({ length: vH2O * NA_DM3 }, () => "H2O" as const), ...Array.from({ length: Math.round(vNadm * NA_DM3) }, () => nadmiar ?? "O2")];

  const v = (x: number) => (Number.isInteger(x) ? String(x) : f(x, 1));
  const czH = vH2 * NA_DM3 * 2;
  const czO = vO2 * NA_DM3 * 2;

  return (
    <SvgStage
      viewBox={VB}
      role="img"
      aria-label={`Reakcja 2H₂ + O₂ → 2H₂O w tych samych p i T: ${vH2} dm³ wodoru i ${vO2} dm³ tlenu, po reakcji ${v(vH2O)} dm³ pary wodnej${nadmiar ? ` i ${v(vNadm)} dm³ nadmiaru` : ""}.`}
    >
      <Rownanie x={300} y={46} t={["2H2(g)", "+", "O2(g)", "→", "2H2O(g)"]} anchor="middle" size={32} weight={700} />
      <text x={300} y={84} textAnchor="middle" fontSize={23} fill={C.muted} fontFamily={FONT}>
        te same p i T (para wodna – powyżej 100 °C)
      </text>

      <SvgPart id="wodor" anchor={[N_H2.x + 18, 132]}>
        <Strzykawka n={N_H2} v={vH2 * przed}>
          {warstwy(N_H2, lH2, przed, "h")}
        </Strzykawka>
        <Wzor x={N_H2.x + N_H2.w / 2} y={480} s="H2" size={28} anchor="middle" weight={700} />
        <text x={N_H2.x + N_H2.w / 2} y={512} textAnchor="middle" fontSize={24} fill={C.muted} fontFamily={FONT}>
          {`${vH2} dm³`}
        </text>
      </SvgPart>
      <text x={180} y={300} textAnchor="middle" fontSize={34} fill={C.muted} fontFamily={FONT}>
        +
      </text>
      <SvgPart id="tlen" anchor={[N_O2.x + 18, 132]}>
        <Strzykawka n={N_O2} v={vO2 * przed}>
          {warstwy(N_O2, lO2, przed, "o")}
        </Strzykawka>
        <Wzor x={N_O2.x + N_O2.w / 2} y={480} s="O2" size={28} anchor="middle" weight={700} />
        <text x={N_O2.x + N_O2.w / 2} y={512} textAnchor="middle" fontSize={24} fill={C.muted} fontFamily={FONT}>
          {`${vO2} dm³`}
        </text>
      </SvgPart>
      <text x={368} y={300} textAnchor="middle" fontSize={34} fill={C.muted} fontFamily={FONT}>
        →
      </text>
      <SvgPart id="produkty" anchor={[N_PO.x + 18, 132]}>
        <Strzykawka n={N_PO} v={vPo * t}>
          {warstwy(N_PO, lPo, t, "p")}
        </Strzykawka>
        <text x={N_PO.x + N_PO.w / 2} y={480} textAnchor="middle" fontSize={26} fontWeight={700} fill={C.text} fontFamily={FONT}>
          po reakcji
        </text>
        <text x={N_PO.x + N_PO.w / 2} y={512} textAnchor="middle" fontSize={24} fill={etap ? C.accent : C.muted} fontFamily={FONT}>
          {etap ? `${v(vPo)} dm³` : "?"}
        </text>
      </SvgPart>

      <SvgPart id="bilans" anchor={[580, 530]}>
        <rect x={8} y={526} width={584} height={70} rx={14} fill={C.panel} stroke={C.line} />
        {etap === 0 ? (
          <>
            <Rownanie x={22} y={556} t={["przed:", `${vH2}`, "dm³", "H2", "+", `${vO2}`, "dm³", "O2", "=", `${vH2 + vO2}`, "dm³"]} size={25} weight={600} />
            <Rownanie x={22} y={586} t={["cząsteczek:", `${vH2 * NA_DM3}`, "+", `${vO2 * NA_DM3}`, "=", `${nPrzed};`, "atomów", "H:", `${czH},`, "O:", `${czO}`]} size={23} weight={500} color={C.muted} />
          </>
        ) : (
          <>
            <Rownanie
              x={22}
              y={556}
              t={["po:", `${v(vH2O)}`, "dm³", "H2O", ...(nadmiar ? ["+", v(vNadm), "dm³", nadmiar] : []), "=", `${v(vPo)}`, "dm³"]}
              size={25}
              weight={700}
              color={C.accent}
            />
            <Rownanie x={22} y={586} t={["cząsteczek:", `${nPo};`, "atomów", "H:", `${czH},`, "O:", `${czO}`, "–", "bez", "zmian"]} size={23} weight={500} color={C.muted} />
          </>
        )}
      </SvgPart>
      <desc>{`cząsteczek przed: ${nPrzed} ${odm(nPrzed, ["cząsteczka", "cząsteczki", "cząsteczek"])}, po: ${nPo}`}</desc>
    </SvgStage>
  );
}
