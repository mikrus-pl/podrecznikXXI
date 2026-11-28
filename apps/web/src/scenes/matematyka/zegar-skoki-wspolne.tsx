/**
 * Wspólne narzędzia scen zespołu O9 (plik pomocniczy – bez `.scene`, więc nie jest sceną):
 * zegar-skoki, kolo-tygodnia, kalendarz-piesci, skala-planu, uczciwa-os.
 *
 * - przeciąganie elementów SVG (wskaźnik → współrzędne viewBox),
 * - stan lokalny zerowany przy zmianie kroku przewodnika (przeciągnięcie nie „zapisuje się” w stanie widżetu),
 * - zapis czasu po polsku (14:05, 1 h 35 min), nazwy dni tygodnia i miesięcy,
 * - podpis w zaokrąglonej ramce.
 *
 * Kolory (te same we wszystkich scenach zespołu):
 *   P.accent – to, na co teraz patrzymy (wynik, reszta, wybrany słupek),
 *   P.x      – minuty / dni / pierwsza seria danych,
 *   P.y      – pełne godziny / pełne tygodnie / druga seria danych,
 *   P.warn   – pułapka (luty, ucięta oś).
 */
import { useEffect, useRef, useState, type PointerEvent, type RefObject } from "react";
import { useScene } from "../kit";
import { FONT, P, svgPoint } from "./plansza";

export const DNI = ["poniedziałek", "wtorek", "środa", "czwartek", "piątek", "sobota", "niedziela"];
export const DNI_KROTKO = ["pn", "wt", "śr", "czw", "pt", "sob", "nd"];
export const MIESIACE = ["styczeń", "luty", "marzec", "kwiecień", "maj", "czerwiec", "lipiec", "sierpień", "wrzesień", "październik", "listopad", "grudzień"];
/** dopełniacz: „25 kwietnia” */
export const MIESIACA = ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"];
export const MIES_KROTKO = ["sty", "lut", "mar", "kwi", "maj", "cze", "lip", "sie", "wrz", "paź", "lis", "gru"];
export const RZYM = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

/** Liczba dni w miesiącu (1–12). */
export const dniMiesiaca = (m: number, przestepny = false) => (m === 2 ? (przestepny ? 29 : 28) : [4, 6, 9, 11].includes(m) ? 30 : 31);

/** „14:40” / „2:15” → minuty od północy. Liczba – bez zmian. */
export function minuty(v: unknown, fallback = 0): number {
  if (typeof v === "number" && Number.isFinite(v)) return v;
  const m = /^(\d{1,2})[:.](\d{2})$/.exec(String(v ?? "").trim());
  return m ? Number(m[1]) * 60 + Number(m[2]) : fallback;
}

/** Minuty od północy → „14:05” (po północy liczymy od nowa: 26:15 → 2:15). */
export function godzina(min: number, zero = false): string {
  const t = ((Math.round(min) % 1440) + 1440) % 1440;
  const h = Math.floor(t / 60);
  const m = t % 60;
  return `${zero && h < 10 ? "0" : ""}${h}:${String(m).padStart(2, "0")}`;
}

/** Czas trwania: 95 → „1 h 35 min”, 60 → „1 h”, 20 → „20 min”. */
export function trwanie(min: number): string {
  const t = Math.round(Math.abs(min));
  const h = Math.floor(t / 60);
  const m = t % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h} h` : `${h} h ${m} min`;
}

/** Odmiana: 1 dzień, 2 dni; 1 tydzień, 2–4 tygodnie, 5+ tygodni itp. */
export function odmiana(n: number, [jeden, kilka, wiele]: [string, string, string]): string {
  if (n === 1) return jeden;
  const j = n % 10;
  const d = Math.floor(n / 10) % 10;
  return j >= 2 && j <= 4 && d !== 1 ? kilka : wiele;
}

/** Przeciąganie elementu SVG: `onMove` dostaje punkt w układzie viewBox. */
export function useDrag(
  svg: RefObject<SVGSVGElement | null>,
  onMove: (p: { x: number; y: number }) => void,
  onEnd?: () => void,
): { handlers: Record<string, unknown>; dragging: boolean } {
  const [dragging, setDragging] = useState(false);
  const cb = useRef(onMove);
  cb.current = onMove;
  const end = useRef(onEnd);
  end.current = onEnd;
  const move = (e: PointerEvent<SVGElement>) => {
    const p = svgPoint(svg.current, e.clientX, e.clientY);
    if (p) cb.current(p);
  };
  const stop = () => {
    setDragging(false);
    end.current?.();
  };
  return {
    dragging,
    handlers: {
      onPointerDown: (e: PointerEvent<SVGElement>) => {
        e.stopPropagation();
        setDragging(true);
        (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
        move(e);
      },
      onPointerMove: (e: PointerEvent<SVGElement>) => {
        if ((e.currentTarget as Element).hasPointerCapture?.(e.pointerId)) move(e);
      },
      onPointerUp: (e: PointerEvent<SVGElement>) => {
        (e.currentTarget as Element).releasePointerCapture?.(e.pointerId);
        stop();
      },
      onPointerCancel: stop,
      onClick: (e: { stopPropagation: () => void }) => e.stopPropagation(),
      style: { cursor: dragging ? "grabbing" : "grab", touchAction: "none" as const },
    },
  };
}

/** Stan lokalny, który wraca do `initial`, gdy zmienia się krok przewodnika albo `key` (np. inny przykład). */
export function useStepLocal<T>(initial: T, key: string): [T, (v: T) => void] {
  const scene = useScene();
  const [v, setV] = useState(initial);
  const sig = `${scene.step}|${key}`;
  const last = useRef(sig);
  useEffect(() => {
    if (last.current !== sig) {
      last.current = sig;
      setV(initial);
    }
  }, [sig]); // eslint-disable-line react-hooks/exhaustive-deps
  return [v, setV];
}

/** Podpis w zaokrąglonej ramce (czytelny na każdym tle). */
export function Pill({
  x,
  y,
  text,
  color = P.text,
  size = 15,
  anchor = "middle",
  bold = true,
}: {
  x: number;
  y: number;
  text: string;
  color?: string;
  size?: number;
  anchor?: "start" | "middle" | "end";
  bold?: boolean;
}) {
  const w = text.length * size * 0.56 + size * 0.9;
  const h = size * 1.55;
  const x0 = anchor === "middle" ? x - w / 2 : anchor === "end" ? x - w : x;
  return (
    <g pointerEvents="none">
      <rect x={x0} y={y - h / 2} width={w} height={h} rx={h / 2} fill={P.panel} stroke={color} strokeOpacity={0.55} strokeWidth={1.2} />
      <text x={x0 + w / 2} y={y} dy="0.36em" textAnchor="middle" fontSize={size} fontWeight={bold ? 700 : 500} fill={color} fontFamily={FONT}>
        {text}
      </text>
    </g>
  );
}
