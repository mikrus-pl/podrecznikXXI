/**
 * Pomocnik scen równowag w roztworach i w fazie gazowej (zespół C2a) – BEZ three.js (plik pomocniczy, nie scena).
 * Używają go: `chemia/rownowaga-le-chatelier`, `chemia/kinetyka-profil-energetyczny`, `chemia/ostwald-rozcienczanie`,
 * `chemia/ph-mieszanie-kwasu-z-zasada`, `chemia/iloczyn-rozpuszczalnosci-ks`, `chemia/bronsted-hydroliza-soli`.
 *
 * - `sci(v, cyfry)` – liczba w zapisie wykładniczym po polsku do `Wzor` („4,6·10^-3” → 4,6·10⁻³),
 * - `dziesietnie(v, cyfry)` – liczba z przecinkiem i stałą liczbą cyfr znaczących („0,034”),
 * - `StrzalkaRownowagi` – dwie półstrzałki ⇌ (znak ⇌ nie ma go w kroju portalu),
 * - `Strzalka` – zwykła strzałka reakcji →,
 * - `S` – stałe rozmiary pisma: na płótnie 540 jednostek szerokości pismo 24 daje ok. 13 px na telefonie.
 */
import { C, FONT } from "./svg-wspolne";

export const S = { big: 27, txt: 24, small: 23 } as const;

/** Cyfry znaczące → zapis z przecinkiem, bez wykładnika (do wartości od ok. 0,001 do 1000). */
export function dziesietnie(v: number, cyfry = 2): string {
  if (!Number.isFinite(v)) return "—";
  if (v === 0) return "0";
  v = Number(v.toPrecision(10)); // 0,00999999… → 0,01
  const rzad = Math.floor(Math.log10(Math.abs(v)));
  const miejsca = Math.max(0, cyfry - 1 - rzad);
  return v.toFixed(miejsca).replace("-", "−").replace(".", ",");
}

/** Zapis wykładniczy do `Wzor`: 0,0046 → „4,6·10^-3”. Dla wykładnika 0 – sama liczba. */
export function sci(v: number, cyfry = 2): string {
  if (!Number.isFinite(v) || v <= 0) return "0";
  let e = Math.floor(Math.log10(v));
  let m = v / 10 ** e;
  if (Number(m.toFixed(cyfry - 1)) >= 10) {
    m /= 10;
    e += 1;
  }
  const mt = m.toFixed(cyfry - 1).replace(".", ",");
  if (e === 0) return mt;
  return `${mt}·10^${e < 0 ? "-" : ""}${Math.abs(e)}`;
}

/** Strzałka równowagi ⇌: górna półstrzałka w prawo, dolna w lewo. `w` – długość. */
export function StrzalkaRownowagi({ x, y, w = 40, color = C.text }: { x: number; y: number; w?: number; color?: string }) {
  const g = 4;
  return (
    <g stroke={color} strokeWidth={2.2} strokeLinecap="round" fill="none">
      <path d={`M${x},${y - g} L${x + w},${y - g} l-9,-7`} />
      <path d={`M${x + w},${y + g} L${x},${y + g} l9,7`} />
    </g>
  );
}

/** Strzałka reakcji →. */
export function Strzalka({ x, y, w = 40, color = C.text }: { x: number; y: number; w?: number; color?: string }) {
  return (
    <g stroke={color} strokeWidth={2.2} strokeLinecap="round" fill="none">
      <path d={`M${x},${y} L${x + w},${y} M${x + w - 9},${y - 7} L${x + w},${y} L${x + w - 9},${y + 7}`} />
    </g>
  );
}

/** Napis w kroju portalu (bez wzorów). */
export function Napis({
  x,
  y,
  children,
  size = S.txt,
  color = C.text,
  anchor = "start",
  weight = 500,
}: {
  x: number;
  y: number;
  children: string;
  size?: number;
  color?: string;
  anchor?: "start" | "middle" | "end";
  weight?: number;
}) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontFamily={FONT} textAnchor={anchor} fontWeight={weight}>
      {children}
    </text>
  );
}

/**
 * Napis z indeksami: kawałki `[tekst, "n" | "d" | "g"]` – zwykły, dolny, górny. Np. Kₐ = 1,8·10⁻⁵:
 * `[["K","n"],["a","d"],[" = 1,8·10","n"],["−5","g"]]`. Przesunięcia liczone od rozmiaru pisma (jak w `Wzor`).
 */
export function Tekst({
  x,
  y,
  czesci,
  size = S.txt,
  color = C.text,
  anchor = "start",
  weight = 500,
}: {
  x: number;
  y: number;
  czesci: [string, "n" | "d" | "g"][];
  size?: number;
  color?: string;
  anchor?: "start" | "middle" | "end";
  weight?: number;
}) {
  let shift = 0;
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontFamily={FONT} textAnchor={anchor} fontWeight={weight}>
      {czesci.map(([t, poz], k) => {
        const target = (poz === "d" ? 0.32 : poz === "g" ? -0.45 : 0) * size;
        const dy = target - shift;
        shift = target;
        return (
          <tspan key={k} dy={dy ? dy : undefined} fontSize={poz === "n" ? size : size * 0.68}>
            {t}
          </tspan>
        );
      })}
    </text>
  );
}

/** Kawałki zapisu wykładniczego do `Tekst`: 0,0013 → [["1,3·10","n"],["−3","g"]]. */
export function sciCzesci(v: number, cyfry = 2): [string, "n" | "d" | "g"][] {
  const s = sci(v, cyfry);
  const [m, e] = s.split("^");
  return e ? [[m!, "n"], [e.replace("-", "−"), "g"]] : [[m!, "n"]];
}
