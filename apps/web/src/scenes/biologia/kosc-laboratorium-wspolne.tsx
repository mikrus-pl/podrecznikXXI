/**
 * Wspólne rzeczy scen zespołu K8 (SVG, bez three.js – plik pomocniczy, nie scena):
 * `biologia/kosc-laboratorium`, `biologia/ramie-miesnie`, `biologia/tetno-po-wysilku`.
 *
 * - `K` – kolory tkanek (te same we wszystkich trzech scenach: kość, chrząstka, szpik, mięsień, ścięgno),
 * - `usePlay` – jednorazowa animacja uruchamiana przyciskiem: start → pauza → dalej → od nowa; po końcu stoi,
 *   przy ograniczeniu ruchu od razu stan końcowy,
 * - `Guzik` – przycisk w scenie (`<g role="button" aria-label=…>`), wysokość ok. 40 px na telefonie,
 * - `Napis` – tekst SVG w kroju portalu (bez przechwytywania kliknięć),
 * - `VB_W`, `VB_H`, `FS` – wspólna plansza 600 × 600 i wielkości napisów (na telefonie ≥ ok. 13 px).
 */
import { useEffect, useState, type ReactNode } from "react";
import { B, FONT } from "./svg-wspolne";

/** Plansza: prawie kwadratowa – tak wygląda płótno sceny i na telefonie, i obok panelu kroków. */
export const VB_W = 600;
export const VB_H = 600;
/** Napisy: główne, zwykłe, drobne (w jednostkach viewBox; 600 j. ≈ 340 px na telefonie). */
export const FS = { big: 26, txt: 23, small: 21 } as const;

/** Kolory tkanek – jedno znaczenie = jeden kolor we wszystkich scenach zespołu. */
export const K = {
  kosc: "#e3d8bf", // istota kostna
  koscCien: "#a99c7e",
  koscCiemna: "#6f6650",
  chrzastka: "#a8c6e6", // chrząstka stawowa, nasadowa, krążki międzykręgowe
  szpikCz: "#b24b5e", // czerwony szpik kostny
  szpikZo: "#d8b25a", // żółty szpik kostny
  okostna: "#e08c9c",
  miesien: "#c9858f", // mięsień szkieletowy
  miesienCiemny: "#8e5560",
  sciegno: "#ece6d6", // ścięgno
  wiezadlo: "#d9cfae", // więzadło
  maz: "#5fd3a3", // maź stawowa
  torebka: B.violet, // torebka stawowa
  skora: "rgba(255,255,255,0.05)",
  skoraBrzeg: "rgba(255,255,255,0.16)",
  sole: B.sun, // składniki mineralne (sole wapnia i fosforu)
  kolagen: B.pink, // składniki organiczne (kolagen)
  cieplo: "#ee9a78", // ciepło (wytwarzane przez pracujące mięśnie)
  serce: B.pink, // tętno
  oddech: B.cyan, // oddechy
  tlen: "#e8707a", // krew z tlenem – jak w `transport-we-krwi`
  bezTlenu: "#7d93e0",
} as const;

export type Faza = "idle" | "run" | "pause" | "done";

export interface Play {
  /** czas animacji w sekundach (0 … seconds) */
  t: number;
  faza: Faza;
  /** przycisk: start / pauza / dalej / od nowa */
  toggle: () => void;
  /** powrót do początku bez animacji */
  reset: () => void;
}

/**
 * Jednorazowa animacja uruchamiana przyciskiem. Zmiana `key` (np. krok przewodnika, inna próba) – powrót do
 * stanu „idle” (t = 0). Po dojściu do końca animacja staje („done”). `enabled = false` (ograniczenie ruchu):
 * przycisk od razu przenosi do stanu końcowego.
 */
export function usePlay(key: string, seconds: number, enabled: boolean): Play {
  const [st, setSt] = useState<{ key: string; t: number; faza: Faza; id: number }>({ key, t: 0, faza: "idle", id: 0 });
  // nowy klucz – nowy przebieg (stan liczony w trakcie renderu, bez klatki ze starym czasem)
  if (st.key !== key) setSt({ key, t: 0, faza: "idle", id: st.id + 1 });
  useEffect(() => {
    if (st.faza !== "run") return;
    if (!enabled) {
      setSt((s) => ({ ...s, t: seconds, faza: "done" }));
      return;
    }
    const from = st.t;
    const k = st.key;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const e = from + Math.max(0, now - t0) / 1000;
      if (e >= seconds) {
        setSt((s) => (s.key === k ? { ...s, t: seconds, faza: "done" } : s));
        return;
      }
      setSt((s) => (s.key === k ? { ...s, t: e } : s));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // `st.t` czytamy tylko przy starcie albo wznowieniu (zmiana id / fazy)
  }, [st.id, st.faza, enabled, seconds]); // eslint-disable-line react-hooks/exhaustive-deps
  const toggle = () =>
    setSt((s) =>
      s.faza === "run" ? { ...s, faza: "pause" } : s.faza === "pause" ? { ...s, faza: "run", id: s.id + 1 } : { ...s, t: 0, faza: "run", id: s.id + 1 },
    );
  const reset = () => setSt((s) => ({ ...s, t: 0, faza: "idle", id: s.id + 1 }));
  const mine = st.key === key;
  return { t: mine ? Math.min(Math.max(0, st.t), seconds) : 0, faza: mine ? st.faza : "idle", toggle, reset };
}

/** Napis przycisku odtwarzania: w trakcie „Pauza”, zatrzymany w połowie „Dalej”, na końcu – `again`. */
export function napisGuzika(faza: Faza, start: string, again = start): string {
  if (faza === "run") return "Pauza";
  if (faza === "pause") return "Dalej";
  if (faza === "done") return again;
  return start;
}

/** Przycisk w scenie. */
export function Guzik({
  x,
  y,
  w,
  h = 62,
  label,
  onClick,
  fs = FS.txt,
  subtle = false,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  label: string;
  onClick: () => void;
  fs?: number;
  subtle?: boolean;
}) {
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={label}
      style={{ cursor: "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={B.accent} fillOpacity={subtle ? 0.06 : 0.14} stroke={B.accent} strokeWidth={2} />
      <text x={x + w / 2} y={y + h / 2 + fs * 0.36} textAnchor="middle" fontSize={fs} fontWeight={700} fill={B.accent} fontFamily={FONT} pointerEvents="none">
        {label}
      </text>
    </g>
  );
}

/** Tekst SVG w kroju portalu. */
export function Napis({
  x,
  y,
  children,
  anchor = "start",
  color = B.muted,
  size = FS.txt,
  weight = 400,
  opacity,
}: {
  x: number;
  y: number;
  children: ReactNode;
  anchor?: "start" | "middle" | "end";
  color?: string;
  size?: number;
  weight?: number;
  opacity?: number;
}) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily={FONT} opacity={opacity} pointerEvents="none">
      {children}
    </text>
  );
}

/** Liczba po polsku (przecinek dziesiętny). */
export const pl = (v: number, digits = 0) => v.toFixed(digits).replace(".", ",");
