/**
 * Wspólne narzędzia scen o prądzie w domu i w pracowni (plik pomocniczy – bez `.scene`, więc nie jest sceną):
 * laboratorium-obwodow, rozdzielnica-domowa, rachunek-za-prad. BEZ three.js (sceny SVG).
 *
 * Kod kolorów (ten sam w trzech scenach, zgodny z `F` / `EM` fizyki):
 *   KOL.prad     – elektrony, natężenie I, amperomierz (niebieski: ładunek ujemny),
 *   KOL.napiecie – napięcie U, woltomierz (żółty: pole elektryczne),
 *   KOL.energia  – moc, energia, wynik, zaznaczenie (akcent portalu),
 *   KOL.awaria   – zwarcie, przeciążenie, przebicie (różowy: ostrzeżenie),
 *   KOL.swiatlo  – światło żarówki.
 *
 * - `usePetla`      – pętla requestAnimationFrame działająca tylko wtedy, gdy trzeba (scena w spoczynku nic nie liczy),
 * - `useWidoczny`   – czy scena jest na ekranie (poza ekranem animacja stoi),
 * - `useKrokLokalny`– stan lokalny, który wraca do wartości z kroku przewodnika przy zmianie kroku,
 * - `Przycisk`      – przycisk w scenie (`<g role="button" aria-label=…>`, min. 44 jednostki wysokości),
 * - `Ind`           – symbol z indeksem dolnym wewnątrz `<text>` (I z indeksem L, R z indeksem z),
 * - `amper`, `wolt` – odczyty mierników po polsku.
 */
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode, type RefObject } from "react";
import { useScene } from "../kit";
import { F, FONT, fmt } from "./svg-wspolne";

export const KOL = {
  prad: F.minus,
  napiecie: F.light,
  energia: F.accent,
  awaria: F.plus,
  swiatlo: "#ffe2a6",
  przewod: "#8e93b8",
  tlo: "#0d0c18",
  szklo: "#16152b",
} as const;

/** Czy element jest (prawie) na ekranie – poza ekranem animacje stoją. */
export function useWidoczny(ref: RefObject<Element | null>): boolean {
  const [widoczny, setWidoczny] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setWidoczny(e?.isIntersecting ?? false), { rootMargin: "80px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
  return widoczny;
}

/** Pętla animacji: woła `tick(dt)` co klatkę, dopóki `on` jest prawdą. `dt` w sekundach (najwyżej 0,05). */
export function usePetla(on: boolean, tick: (dt: number) => void) {
  const cb = useRef(tick);
  cb.current = tick;
  useEffect(() => {
    if (!on) return;
    let raf = 0;
    let last = performance.now();
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      cb.current(dt);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [on]);
}

/** Stan lokalny, który wraca do `initial`, gdy zmienia się krok przewodnika albo `key` (np. inny układ). */
export function useKrokLokalny<T>(initial: T, key: string): [T, (v: T) => void] {
  const scene = useScene();
  const [v, setV] = useState(initial);
  const sig = `${scene.step}|${key}`;
  const last = useRef(sig);
  const init = useRef(initial);
  init.current = initial;
  useEffect(() => {
    if (last.current !== sig) {
      last.current = sig;
      setV(init.current);
    }
  }, [sig]);
  return [v, setV];
}

/** Symbol z indeksem dolnym wewnątrz `<text>`; `fs` – rozmiar pisma tekstu (do przesunięcia linii bazowej). */
export function Ind({ s, i, fs }: { s: string; i: string; fs: number }) {
  return (
    <>
      {s}
      <tspan dy={fs * 0.22} fontSize={fs * 0.72}>
        {i}
      </tspan>
      <tspan dy={-fs * 0.22} fontSize={fs}>
        {" "}
      </tspan>
    </>
  );
}

/** Odczyt amperomierza: ampery z dwoma miejscami po przecinku, małe prądy w mA albo µA. */
export function amper(i: number): string {
  const a = Math.abs(i);
  if (a >= 0.0995) return `${fmt(a, 2)} A`;
  if (a >= 0.0005) return `${fmt(a * 1e3, 1)} mA`;
  if (a >= 5e-9) return `${fmt(a * 1e6, 2)} µA`;
  return `${fmt(0, 2)} A`;
}

/** Odczyt woltomierza: wolty z dwoma miejscami po przecinku. */
export function wolt(u: number): string {
  return `${fmt(Math.abs(u) < 0.005 ? 0 : Math.abs(u), 2)} V`;
}

/** Przycisk w scenie SVG. Klik nie „przecieka” do elementu sceny pod spodem. */
export function Przycisk({
  x,
  y,
  w,
  h = 44,
  label,
  aria,
  onClick,
  kolor = F.accent,
  wypelnienie = 0.14,
  rozmiar = 16,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  label?: string;
  aria: string;
  onClick: () => void;
  kolor?: string;
  wypelnienie?: number;
  rozmiar?: number;
  children?: ReactNode;
}) {
  return (
    <g
      className="g1-btn"
      role="button"
      tabIndex={0}
      aria-label={aria}
      style={{ cursor: "pointer", outline: "none" }}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onKeyDown={(e: KeyboardEvent<SVGGElement>) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          onClick();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={h} rx={Math.min(14, h / 2)} fill={kolor} fillOpacity={wypelnienie} stroke={kolor} strokeWidth={1.6} />
      {label !== undefined && (
        <text x={x + w / 2} y={y + h / 2} dy="0.36em" textAnchor="middle" fontSize={rozmiar} fontWeight={650} fill={kolor} fontFamily={FONT} pointerEvents="none">
          {label}
        </text>
      )}
      {children}
    </g>
  );
}

/** Style wspólne przycisków scen (wstaw raz w `<SvgStage>`). */
export const STYL_PRZYCISKOW = `
  .g1-btn:hover > rect:first-of-type { fill-opacity: .26; }
  .g1-btn:focus-visible > rect:first-of-type { stroke-width: 3; }
`;

/** Podpis w zaokrąglonej ramce z nieprzezroczystym tłem (czytelny także na przewodzie). */
export function Tabliczka({
  x,
  y,
  children,
  szer,
  kolor = F.text,
  rozmiar = 15.5,
  kotwica = "middle",
}: {
  x: number;
  y: number;
  children: ReactNode;
  szer: number;
  kolor?: string;
  rozmiar?: number;
  kotwica?: "start" | "middle" | "end";
}) {
  const h = rozmiar * 1.5;
  const x0 = kotwica === "middle" ? x - szer / 2 : kotwica === "end" ? x - szer : x;
  return (
    <g pointerEvents="none">
      <rect x={x0} y={y - h / 2} width={szer} height={h} rx={h / 2} fill={KOL.tlo} fillOpacity={0.94} stroke={kolor} strokeOpacity={0.4} strokeWidth={1.1} />
      <text x={x0 + szer / 2} y={y} dy="0.36em" textAnchor="middle" fontSize={rozmiar} fontWeight={600} fill={kolor} fontFamily={FONT}>
        {children}
      </text>
    </g>
  );
}
