/**
 * Wspólne elementy scen o ułamkach dziesiętnych kl. IV (plik pomocniczy – bez `.scene`, więc nie jest sceną):
 * `setka-dziesietna`, `lupa-na-osi`, `szyna-przecinka`, `tablica-jednostek`.
 *
 * - kolory rzędów po przecinku – te same w czterech scenach: całość (jedności) żółta i dziesiątki niebieskie
 *   (jak w klockach dziesiątkowych), części dziesiąte miętowe, części setne fioletowe,
 * - zapis liczb z przecinkiem (z wymuszoną liczbą cyfr po przecinku – „0,30”),
 * - ułamek zwykły rysowany piętrowo w SVG,
 * - odmiana rzeczowników po liczebnikach (1 pasek, 2 paski, 5 pasków).
 */
import { RZEDY } from "./wspolne-2d";
import { FONT, P } from "./plansza";

export const KD = {
  calosc: RZEDY[0].kolor, // jedności / całość – żółte (kod kolorów kl. IV)
  dziesiatki: RZEDY[1].kolor, // dziesiątki – niebieskie
  dziesiate: "#5fd9a8", // części dziesiąte – miętowe
  setne: "#a08cf7", // części setne – fioletowe
} as const;

export const FONT_NUM = "Unbounded, Inter, sans-serif";
export { FONT, P };

/** Odmiana: 1 pasek, 2–4 paski (ale 12–14 pasków), 5+ pasków. */
export function odm(n: number, [jeden, kilka, wiele]: [string, string, string]): string {
  if (n === 1) return jeden;
  const j = n % 10;
  const d = Math.floor(n / 10) % 10;
  return j >= 2 && j <= 4 && d !== 1 ? kilka : wiele;
}

/**
 * Liczba zapisana w setnych (`setne` – liczba całkowita) jako ułamek dziesiętny z przecinkiem.
 * `cyfry`: ile cyfr po przecinku (0, 1, 2); domyślnie najkrótszy zapis.
 */
export function dziesietny(setne: number, cyfry?: number): string {
  const neg = setne < 0;
  const v = Math.abs(Math.round(setne));
  const c = Math.floor(v / 100);
  const r = v % 100;
  const k = cyfry ?? (r === 0 ? 0 : r % 10 === 0 ? 1 : 2);
  const frac = k === 0 ? "" : k === 1 ? `,${Math.floor(r / 10)}` : `,${String(r).padStart(2, "0")}`;
  return (neg ? "−" : "") + String(c) + frac;
}

/** Ułamek zwykły w SVG: licznik nad kreską, mianownik pod nią, środek w (x, y); opcjonalnie całości z lewej. */
export function Frac({
  x,
  y,
  num,
  den,
  whole,
  fs = 26,
  color = P.text,
  anchor = "middle",
}: {
  x: number;
  y: number;
  num: number | string;
  den: number | string;
  whole?: number | string;
  fs?: number;
  color?: string;
  anchor?: "start" | "middle" | "end";
}) {
  const wn = Math.max(String(num).length, String(den).length) * fs * 0.62 + fs * 0.3;
  const ww = whole !== undefined && whole !== "" ? String(whole).length * fs * 0.68 + fs * 0.18 : 0;
  const total = ww + wn;
  const left = anchor === "start" ? x : anchor === "end" ? x - total : x - total / 2;
  const cx = left + ww + wn / 2;
  return (
    <g fontFamily={FONT_NUM} fontWeight={700} fill={color} pointerEvents="none">
      {ww > 0 && (
        <text x={left} y={y + fs * 0.36} fontSize={fs * 1.15}>
          {whole}
        </text>
      )}
      <text x={cx} y={y - fs * 0.22} textAnchor="middle" fontSize={fs}>
        {num}
      </text>
      <line x1={cx - wn / 2 + 2} x2={cx + wn / 2 - 2} y1={y} y2={y} stroke={color} strokeWidth={Math.max(2, fs * 0.09)} strokeLinecap="round" />
      <text x={cx} y={y + fs * 0.92} textAnchor="middle" fontSize={fs}>
        {den}
      </text>
    </g>
  );
}

/** Przybliżona szerokość napisu (do układania obok siebie). */
export const textW = (s: string, fs: number, num = false) => s.length * fs * (num ? 0.74 : 0.54);

/** Szerokość ułamka piętrowego (jak w <Frac>). */
export function fracW(num: number | string, den: number | string, fs: number, whole?: number | string) {
  const wn = Math.max(String(num).length, String(den).length) * fs * 0.62 + fs * 0.3;
  const ww = whole !== undefined && whole !== "" ? String(whole).length * fs * 0.68 + fs * 0.18 : 0;
  return wn + ww;
}
