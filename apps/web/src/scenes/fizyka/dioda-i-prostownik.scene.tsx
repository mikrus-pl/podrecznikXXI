/**
 * Dioda półprzewodnikowa: przewodzi w jedną stronę, prostuje prąd przemienny, świeci (SVG, bez three.js). zespół: flo1
 * Lekcja fizyki LO kl. I: funkcja diody jako elementu przewodzącego w jednym kierunku i jako źródła światła; pokaz
 * prostownika i diody świecącej.
 *
 * Tryb "kierunek" (domyślny): bateria płaska 4,5 V (biegun „+” u góry), dioda LED, opornik ochronny 220 Ω, amperomierz.
 *   Model diody: w kierunku przewodzenia stałe napięcie U_LED (czerwona 2,0 V, niebieska 3,0 V), więc
 *   I = (4,5 V − U_LED) : 220 Ω = 11,4 mA (czerwona) albo 6,8 mA (niebieska); w kierunku zaporowym prąd 0
 *   (prąd wsteczny rzędu nanoamperów pomijamy), a całe napięcie baterii, 4,5 V, jest na diodzie. LED narysowana
 *   jak prawdziwa: dłuższa nóżka = anoda (A), spłaszczony brzeg kołnierza od strony katody (K); obok jej symbol.
 *   Dioda świeci spokojnym wypełnieniem soczewki (jasność ∝ prąd). Kliknięcie diody albo przycisk ją odwraca.
 *   Okienko „złącze p–n w powiększeniu” (umowne): z lewej obszar p z dziurami (różowe kółka „+”), z prawej obszar n
 *   z elektronami (niebieskie kropki). Przewodzenie: dziury i elektrony płyną ku granicy, spotykają się parami
 *   i znikają (rekombinacja); w diodzie świecącej przy każdym spotkaniu mały błysk w jej barwie; z obwodu dopływają
 *   nowe nośniki. Zaporowo: nośniki odsuwają się od granicy, przy niej zostaje szeroki pas bez swobodnych nośników –
 *   warstwa zaporowa – i prąd nie płynie. Elektrony w przewodach i w okienku ruszają na ok. 10 s po każdej zmianie.
 *
 * Tryb "prostownik": źródło napięcia przemiennego „6 V ~” (amplituda 8,5 V), odbiornik 100 Ω. Układy (`uklad`):
 *   "bez-diody"   – na odbiorniku pełna sinusoida, prąd zmienia kierunek co pół okresu,
 *   "jedna-dioda" – zostają tylko dodatnie połówki, każda niższa o 0,7 V (spadek na diodzie krzemowej),
 *   "mostek"      – mostek Graetza (4 diody, rysunek „drabinki”): obie połówki skierowane w górę, niższe o 2 · 0,7 V;
 *                   w dodatniej połówce przewodzą D1 i D4, w ujemnej D2 i D3,
 *   "dwie-led"    – dwie diody LED (czerwona i zielona, ok. 2 V) połączone przeciwnie równolegle z opornikiem 330 Ω,
 *                   wolny prąd przemienny 1 Hz (prawdziwy czas): świecą na zmianę, każda w swojej połówce okresu.
 *   `kondensator` (jedna-dioda i mostek): kondensator 1000 µF równolegle do odbiornika; RC = 100 Ω · 1000 µF = 0,1 s
 *   = 5 okresów sieci. Model: kondensator ładuje się do szczytu, gdy wyprostowane napięcie go przewyższa (diody
 *   przewodzą krótko), a potem rozładowuje się wykładniczo przez odbiornik – zostają małe tętnienia.
 *   Wykres pod schematem: 3 okresy; cienko (żółto) napięcie źródła, grubo (akcent) napięcie na odbiorniku, rysowane
 *   za kursorem czasu. Przycisk „uruchom”: kursor przebiega 3 okresy przebiegu zwolnionego (1 okres = 3 s; w sieci
 *   50 okresów na sekundę – napis), w schemacie elektrony płyną w każdym przewodzie w tempie proporcjonalnym do prądu
 *   w nim (od „−” do „+”, przeciwnie do prądu umownego), przewodzące diody są wyróżnione; pauza / dalej / od nowa.
 *   W „dwie-led” czas nie jest zwolniony (1 okres = 1 s).
 *
 * Elementy (id → YAML `parts`):
 *   kierunek:   "bateria", "dioda", "opornik", "amperomierz", "zlacze", "obszar-p", "obszar-n", "warstwa-zaporowa"
 *               (trzy ostatnie i "zlacze" – gdy `zlacze`)
 *   prostownik: "zrodlo", "opornik" (odbiornik 100 Ω; w „dwie-led” opornik 330 Ω), "dioda" (jedna-dioda, dwie-led),
 *               "mostek" (cztery diody mostka), "kondensator" (gdy włączony), "wykres", "wejscie" (krzywa źródła),
 *               "wyjscie" (krzywa na odbiorniku; w „dwie-led” – odcinki, w których świeci czerwona / zielona)
 *
 * Stan (`params` / `controls` / `state`):
 *   tryb        "kierunek" | "prostownik"                                        ("kierunek")
 *   kierunek    "przewodzenie" | "zaporowo"                                      ("przewodzenie")
 *   led         "czerwona" | "niebieska"                                         ("czerwona")
 *   zlacze      okienko złącza p–n                                               (true)
 *   uklad       "bez-diody" | "jedna-dioda" | "mostek" | "dwie-led"              ("jedna-dioda")
 *   kondensator kondensator wygładzający (tylko jedna-dioda i mostek)             (false)
 */
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, fmt, lerp, liczba, useElementSize, viewWidth } from "./svg-wspolne";
import { useCzas, useOzywienie } from "./rozpad-jadra-wspolne";
import { Btn, runLabel, useRun } from "./dzialo-newtona-wspolne";
import { KOL, Przycisk, STYL_PRZYCISKOW, Tabliczka, useWidoczny } from "./laboratorium-obwodow-wspolne";
import { useTween } from "../matematyka/wspolne-2d";

const H = 470;

type Pt = [number, number];

const bool = (v: unknown) => v === true || v === "true" || v === 1;
const sciezka = (pts: Pt[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

function lamana(pts: Pt[]) {
  const dl: number[] = [];
  let len = 0;
  for (let i = 1; i < pts.length; i++) {
    const d = Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]);
    dl.push(d);
    len += d;
  }
  const at = (s: number): Pt => {
    let r = clamp(s, 0, len);
    for (let i = 0; i < dl.length; i++) {
      const d = dl[i]!;
      if (r <= d || i === dl.length - 1) {
        const a = pts[i]!;
        const b = pts[i + 1]!;
        const f = d > 0 ? clamp(r / d, 0, 1) : 0;
        return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
      }
      r -= d;
    }
    return pts[pts.length - 1]!;
  };
  return { len, at };
}

/** Deterministyczna liczba 0…1 z liczby całkowitej (do położeń nośników w kolejnych cyklach). */
function hash01(n: number) {
  let x = Math.imul((n | 0) ^ 0x9e3779b9, 0x85ebca6b);
  x ^= x >>> 13;
  x = Math.imul(x, 0xc2b2ae35);
  x ^= x >>> 16;
  return (x >>> 0) / 4294967296;
}

/** Symbol diody: trójkąt w kierunku prądu umownego (kat: 0 – w prawo, 90 – w dół, −90 – w górę) i kreska katody. */
function SymbolDiody({ x, y, kat, on, led, kolor, s = 1 }: { x: number; y: number; kat: number; on: boolean; led?: boolean; kolor?: string; s?: number }) {
  const c = on ? F.accent : F.metal;
  return (
    <g transform={`translate(${x} ${y}) rotate(${kat}) scale(${s})`} pointerEvents="none">
      <path d="M-9,-10 L9,0 L-9,10 Z" fill={on ? "#2a3315" : KOL.tlo} stroke={c} strokeWidth={2} strokeLinejoin="round" />
      <line x1={9.5} y1={-10} x2={9.5} y2={10} stroke={c} strokeWidth={2.8} strokeLinecap="round" />
      {led && (
        <g stroke={kolor ?? c} strokeWidth={1.6} fill="none" strokeLinecap="round">
          <path d="M1,-12 L7,-19 M7,-19 L3,-18.5 M7,-19 L6.5,-15" />
          <path d="M-5,-13 L1,-20 M1,-20 L-3,-19.5 M1,-20 L0.5,-16" />
        </g>
      )}
    </g>
  );
}

function Opornik({ x, y, pion, w = 18, l = 54 }: { x: number; y: number; pion: boolean; w?: number; l?: number }) {
  return pion ? (
    <rect x={x - w / 2} y={y - l / 2} width={w} height={l} rx={3} fill={KOL.tlo} stroke={F.metal} strokeWidth={2} />
  ) : (
    <rect x={x - l / 2} y={y - w / 2} width={l} height={w} rx={3} fill={KOL.tlo} stroke={F.metal} strokeWidth={2} />
  );
}

function Kropki({ pts }: { pts: Pt[] }) {
  return (
    <g pointerEvents="none">
      {pts.map((p, i) => (
        <circle key={i} cx={p[0].toFixed(1)} cy={p[1].toFixed(1)} r={3} fill={KOL.prad} />
      ))}
    </g>
  );
}

export default function DiodaIProstownik() {
  const tryb = String(useSceneValue<unknown>("tryb", "kierunek"));
  return tryb === "prostownik" ? <Prostownik /> : <Kierunek />;
}

/* ═════════════════════════ tryb „kierunek” ═════════════════════════ */

const U_BAT = 4.5;
const R_OCHR = 220;
const N_NOS = 10; // nośników każdego rodzaju w okienku
const KOLOR_LED = { czerwona: "#ff5f57", niebieska: "#5b8dff", zielona: "#3fd67a" } as const;

/** Prawdziwa dioda LED leżąca na przewodzie: soczewka, kołnierz ze spłaszczeniem od strony katody, nóżki. */
function DiodaLed({ x, y, anodaZLewej, kolor, j }: { x: number; y: number; anodaZLewej: boolean; kolor: string; j: number }) {
  const sA = anodaZLewej ? -1 : 1; // strona anody
  const sK = -sA;
  const swieci = j > 0.01;
  return (
    <g pointerEvents="none">
      {/* nóżka katody: krótka, prosto w przewód */}
      <path d={`M${x + sK * 7},${y - 18} L${x + sK * 7},${y} L${x + sK * 22},${y}`} fill="none" stroke={F.metal} strokeWidth={2.4} strokeLinejoin="round" />
      {/* nóżka anody: dłuższa, z kolankiem */}
      <path d={`M${x + sA * 7},${y - 18} L${x + sA * 7},${y + 9} L${x + sA * 14},${y + 2} L${x + sA * 14},${y} L${x + sA * 22},${y}`} fill="none" stroke={F.metal} strokeWidth={2.4} strokeLinejoin="round" />
      {/* kołnierz – spłaszczony od strony katody */}
      <path d={`M${x + sA * 15},${y - 18} L${x + sA * 15},${y - 23} L${x + sK * 12},${y - 23} L${x + sK * 12},${y - 18} Z`} fill={swieci ? kolor : "#262440"} fillOpacity={swieci ? 0.5 + 0.4 * j : 1} stroke={kolor} strokeOpacity={0.7} strokeWidth={1.4} />
      {/* soczewka */}
      <path
        d={`M${x - 12},${y - 23} L${x - 12},${y - 37} A12,12 0 0 1 ${x + 12},${y - 37} L${x + 12},${y - 23} Z`}
        fill={swieci ? kolor : "#1f1d33"}
        fillOpacity={swieci ? 0.35 + 0.6 * j : 1}
        stroke={kolor}
        strokeOpacity={swieci ? 0.95 : 0.55}
        strokeWidth={1.8}
      />
      {swieci && (
        <g stroke={kolor} strokeWidth={2} strokeLinecap="round" opacity={0.4 + 0.6 * j}>
          <line x1={x} y1={y - 54} x2={x} y2={y - 62} />
          <line x1={x - 16} y1={y - 48} x2={x - 22} y2={y - 54} />
          <line x1={x + 16} y1={y - 48} x2={x + 22} y2={y - 54} />
        </g>
      )}
    </g>
  );
}

function Kierunek() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const motion = scene.motion > 0;
  const widoczny = useWidoczny(svgRef);

  const przew = String(useSceneValue<unknown>("kierunek", "przewodzenie")) !== "zaporowo";
  const led = String(useSceneValue<unknown>("led", "czerwona")) === "niebieska" ? "niebieska" : "czerwona";
  const zlacze = bool(useSceneValue<unknown>("zlacze", true));

  const U_LED = led === "czerwona" ? 2.0 : 3.0;
  const I = przew ? (U_BAT - U_LED) / R_OCHR : 0;
  const kolor = KOLOR_LED[led];
  const j = clamp(I / ((U_BAT - 2.0) / R_OCHR), 0, 1);

  const zmiana = `${scene.step}|${przew}|${led}`;
  const ozyw = useOzywienie(zmiana, 10, motion);
  const t = useCzas(ozyw && widoczny && przew);
  const rev = useTween([przew ? 0 : 1], 3, motion)[0] ?? (przew ? 0 : 1);

  const odwroc = () => scene.setValue("kierunek", przew ? "zaporowo" : "przewodzenie");

  // ── geometria ──
  const szeroko = W >= 720;
  const xa = szeroko ? 64 : 48;
  const xr = szeroko ? Math.min(W * 0.52, 470) : W - 36;
  const yT = szeroko ? 156 : 106;
  const yB = szeroko ? 296 : 214;
  const yc = (yT + yB) / 2;
  const xm = (xa + xr) / 2;
  const okno = szeroko ? { x0: xr + 56, x1: W - 20, y0: 64, y1: 440 } : { x0: 16, x1: W - 16, y0: 266, y1: H - 8 };

  // elektrony: od „−” baterii (dół) dolnym przewodem, w górę przez opornik, górnym przewodem przez diodę do „+”
  const droga: Pt[] = [
    [xa, yc + 34],
    [xa, yB],
    [xr, yB],
    [xr, yT],
    [xa, yT],
    [xa, yc - 40],
  ];
  const D = lamana(droga);
  const vEl = 3500 * I; // px/s
  const elektrony: Pt[] = [];
  const nEl = Math.round(D.len / 30);
  for (let k = 0; k < nEl; k++) elektrony.push(D.at(((((k + 0.5) / nEl) * D.len + vEl * t) % D.len + D.len) % D.len));

  // ── okienko złącza ──
  const { x0, x1, y0, y1 } = okno;
  const bx = (x0 + x1) / 2;
  const ix0 = x0 + 14;
  const ix1 = x1 - 14;
  const iy0 = y0 + 58;
  const iy1 = y1 - 34;
  const hw = bx - ix0;
  const d = lerp(5, 0.42 * hw, rev); // połowa szerokości warstwy zaporowej
  const rnd = seeded(31);
  const fazy = Array.from({ length: N_NOS }, (_, i) => (0.92 * (i + 0.1 + 0.6 * rnd())) / N_NOS);
  const nosniki = fazy.map((u, i) => {
    const cyk = u + 0.16 * t;
    const k = Math.floor(cyk);
    const f = cyk - k;
    const y = iy0 + 10 + hash01(i * 977 + k * 131 + 7) * (iy1 - iy0 - 20);
    const xPrzep = f * (hw - 8); // odległość od zewnętrznego brzegu przy przepływie
    const xZap = (0.08 + 0.84 * (((u * 7.31 + k * 0.37) % 1 + 1) % 1)) * (hw - d - 12); // ściśnięte przy brzegu
    const off = przew || rev < 0.999 ? lerp(xPrzep, xZap, rev) : xZap;
    const spotkanie = przew && rev < 0.05 && f > 0.93 ? (f - 0.93) / 0.07 : -1;
    return { y, off, spotkanie };
  });

  const status = przew
    ? { t: "Kierunek przewodzenia – dioda świeci", c: F.accent }
    : { t: "Kierunek zaporowy – prąd nie płynie", c: F.muted };
  const opis = `${status.t}. Dioda ${led}, prąd ${fmt(I * 1000, 1)} mA.`;
  const btnW = 156;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      <style>{STYL_PRZYCISKOW}</style>
      <text x={16} y={30} fontSize={W < 420 ? 15 : 17} fontWeight={700} fill={status.c} fontFamily={FONT}>
        {status.t}
      </text>

      {/* ── przewody ── */}
      <path d={sciezka([[xa, yc - 40], [xa, yT], [xr, yT], [xr, yB], [xa, yB], [xa, yc + 34]])} fill="none" stroke={KOL.przewod} strokeWidth={3} strokeLinejoin="round" />
      <Kropki pts={elektrony} />

      {/* ── bateria ── */}
      <SvgPart id="bateria" anchor={[xa + 26, yc - 30]}>
        <rect x={xa - 15} y={yc - 34} width={30} height={68} rx={7} fill="#1d1c36" stroke={F.metal} strokeWidth={2} />
        <rect x={xa - 6} y={yc - 40} width={12} height={7} rx={2} fill={F.metal} />
        <rect x={xa - 15} y={yc - 34} width={30} height={24} rx={7} fill={F.plus} opacity={0.3} />
        <rect x={xa - 15} y={yc + 10} width={30} height={24} rx={7} fill={F.minus} opacity={0.3} />
        <text x={xa} y={yc - 17} dy="0.36em" textAnchor="middle" fontSize={18} fontWeight={800} fill={F.plus} fontFamily={FONT}>
          +
        </text>
        <text x={xa} y={yc + 21} dy="0.36em" textAnchor="middle" fontSize={19} fontWeight={800} fill={F.minus} fontFamily={FONT}>
          −
        </text>
        <text x={xa} y={yT - 14} textAnchor="middle" fontSize={14} fontWeight={700} fill={KOL.napiecie} fontFamily={FONT}>
          4,5 V
        </text>
      </SvgPart>

      {/* ── opornik ochronny ── */}
      <SvgPart id="opornik" anchor={[xr + 22, yc - 34]}>
        <Opornik x={xr} y={yc} pion />
        <text x={xr - 16} y={yc} dy="0.36em" textAnchor="end" fontSize={14} fontWeight={600} fill={F.text} fontFamily={FONT}>
          220 Ω
        </text>
      </SvgPart>

      {/* ── amperomierz ── */}
      <SvgPart id="amperomierz" anchor={[xm + 30, yB - 24]}>
        <circle cx={xm} cy={yB} r={18} fill={KOL.tlo} stroke={KOL.prad} strokeWidth={2.4} />
        <text x={xm} y={yB} dy="0.36em" textAnchor="middle" fontSize={14} fontWeight={800} fill={KOL.prad} fontFamily={FONT}>
          mA
        </text>
        <Tabliczka x={xm} y={yB + 32} szer={128} kolor={KOL.prad} rozmiar={15}>
          {`I = ${fmt(I * 1000, 1)} mA`}
        </Tabliczka>
      </SvgPart>

      {/* ── dioda LED ── */}
      <SvgPart id="dioda" anchor={[xm - 34, yT - 46]}>
        <rect x={xm - 21} y={yT - 3} width={42} height={6} fill={KOL.tlo} />
        <g
          role="button"
          tabIndex={0}
          aria-label="Dioda – kliknij, aby ją odwrócić"
          style={{ cursor: "pointer", outline: "none" }}
          onClick={(e) => {
            e.stopPropagation();
            odwroc();
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              e.stopPropagation();
              odwroc();
            }
          }}
        >
          <rect x={xm - 26} y={yT - 64} width={52} height={78} fill="transparent" />
          <DiodaLed x={xm} y={yT} anodaZLewej={przew} kolor={kolor} j={j} />
        </g>
        <text x={xm + (przew ? -14 : 14)} y={yT + 26} textAnchor="middle" fontSize={13} fontWeight={700} fill={F.muted} fontFamily={FONT}>
          A
        </text>
        <text x={xm + (przew ? 12 : -12)} y={yT + 26} textAnchor="middle" fontSize={13} fontWeight={700} fill={F.muted} fontFamily={FONT}>
          K
        </text>
        <text x={xm - 30} y={yT - 24} textAnchor="end" fontSize={13} fontWeight={600} fill={KOL.napiecie} fontFamily={FONT}>
          {`U = ${liczba(przew ? U_LED : U_BAT, 1)} V`}
        </text>
        {/* symbol diody świecącej w ramce */}
        <rect x={xm + 30} y={yT - 56} width={62} height={36} rx={8} fill={KOL.tlo} stroke={F.line} />
        <line x1={xm + 36} y1={yT - 34} x2={xm + 86} y2={yT - 34} stroke={KOL.przewod} strokeWidth={2} />
        <SymbolDiody x={xm + 61} y={yT - 34} kat={przew ? 0 : 180} on={przew} led kolor={kolor} s={0.8} />
      </SvgPart>

      <Przycisk x={xm - btnW / 2} y={yc - 20} w={btnW} label="odwróć diodę" aria="Odwróć diodę" onClick={odwroc} />

      {/* ── złącze p–n w powiększeniu ── */}
      {zlacze && (
        <g>
          <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={12} fill="none" stroke={F.line} strokeWidth={1.4} />
          <text x={x0 + 12} y={y0 + 20} fontSize={13} fill={F.muted} fontFamily={FONT}>
            złącze p–n w powiększeniu (umowne)
          </text>
          <SvgPart id="obszar-p" anchor={[x0 + 26, iy0 + 22]}>
            <rect x={x0 + 1} y={y0 + 28} width={bx - x0 - 1} height={y1 - y0 - 29} fill={F.plus} opacity={0.06} />
            <text x={x0 + 12} y={y0 + 44} fontSize={14} fontWeight={700} fill={F.plus} fontFamily={FONT}>
              obszar p
            </text>
            {nosniki.map((n, i) =>
              n.spotkanie >= 0 ? null : (
                <g key={i}>
                  <circle cx={ix0 + n.off} cy={n.y} r={8.5} fill={KOL.tlo} stroke={F.plus} strokeWidth={1.8} />
                  <text x={ix0 + n.off} y={n.y} dy="0.36em" textAnchor="middle" fontSize={13} fontWeight={800} fill={F.plus} fontFamily={FONT}>
                    +
                  </text>
                </g>
              ),
            )}
            <text x={x0 + 12} y={y1 - 12} fontSize={13} fill={F.muted} fontFamily={FONT}>
              {przew ? "← do „+” baterii" : "← do „−” baterii"}
            </text>
          </SvgPart>
          <SvgPart id="obszar-n" anchor={[x1 - 26, iy0 + 22]}>
            <rect x={bx} y={y0 + 28} width={x1 - bx - 1} height={y1 - y0 - 29} fill={F.minus} opacity={0.06} />
            <text x={x1 - 12} y={y0 + 44} textAnchor="end" fontSize={14} fontWeight={700} fill={F.minus} fontFamily={FONT}>
              obszar n
            </text>
            {nosniki.map((n, i) => (n.spotkanie >= 0 ? null : <circle key={i} cx={ix1 - n.off} cy={n.y} r={5.5} fill={F.minus} />))}
            <text x={x1 - 12} y={y1 - 12} textAnchor="end" fontSize={13} fill={F.muted} fontFamily={FONT}>
              {przew ? "do „−” baterii →" : "do „+” baterii →"}
            </text>
          </SvgPart>
          <SvgPart id="warstwa-zaporowa" anchor={[bx + d + 18, iy1 - 10]}>
            <rect x={bx - d} y={iy0 - 4} width={2 * d} height={iy1 - iy0 + 8} fill={F.text} opacity={0.05 + 0.04 * rev} />
            <rect x={bx - d} y={iy0 - 4} width={2 * d} height={iy1 - iy0 + 8} fill="none" stroke={F.muted} strokeOpacity={0.25 + 0.4 * rev} strokeDasharray="4 4" />
            {rev > 0.5 && (
              <text x={bx} y={(iy0 + iy1) / 2} dy="0.36em" textAnchor="middle" fontSize={13} fontWeight={700} fill={F.text} fontFamily={FONT} opacity={(rev - 0.5) * 2}>
                <tspan x={bx} dy="-0.6em">
                  warstwa
                </tspan>
                <tspan x={bx} dy="1.25em">
                  zaporowa
                </tspan>
              </text>
            )}
          </SvgPart>
          <SvgPart id="zlacze" anchor={[bx, y0 + 40]}>
            <line x1={bx} y1={iy0 - 4} x2={bx} y2={iy1 + 4} stroke={F.text} strokeOpacity={0.35} strokeWidth={1.4} />
            <rect x={bx - 6} y={iy0 - 4} width={12} height={iy1 - iy0 + 8} fill="transparent" />
            <text x={bx} y={y0 + 44} textAnchor="middle" fontSize={13} fill={F.muted} fontFamily={FONT}>
              {rev > 0.5 ? "" : "złącze"}
            </text>
          </SvgPart>
          {/* rekombinacja: dziura i elektron spotykają się na złączu */}
          {nosniki.map((n, i) =>
            n.spotkanie >= 0 ? <circle key={i} cx={bx} cy={n.y} r={4 + 9 * n.spotkanie} fill={kolor} opacity={0.85 * (1 - n.spotkanie)} pointerEvents="none" /> : null,
          )}
        </g>
      )}
    </SvgStage>
  );
}

/* ═════════════════════════ tryb „prostownik” ═════════════════════════ */

type Uklad = "bez-diody" | "jedna-dioda" | "mostek" | "dwie-led";
const AMP = 8.5; // amplituda napięcia źródła 6 V ~ [V]
const R_ODB = 100; // odbiornik [Ω]
const U_D = 0.7; // spadek na diodzie krzemowej [V]
const R_LED = 330; // opornik przy diodach LED [Ω]
const U_LED2 = 2.0; // diody LED w trybie „dwie-led”
const RC_OKRESY = 5; // RC = 0,1 s = 5 okresów sieci 50 Hz
const OKRESY = 3;
const NSP = 240; // próbek na okres
const NS = OKRESY * NSP;

interface Krawedz {
  pts: Pt[];
  /** prąd umowny wzdłuż `pts` w każdej próbce [A] */
  i: Float32Array;
}

interface Przebieg {
  u: Float32Array; // napięcie źródła
  uo: Float32Array; // napięcie na odbiorniku (dwie-led: napięcie na oporniku 330 Ω)
  is: Float32Array; // prąd płynący przez diody / źródło (≥ 0), dwie-led: czerwona
  ig: Float32Array; // dwie-led: zielona
  iL: Float32Array; // prąd odbiornika
  iC: Float32Array; // prąd kondensatora (+ ładowanie)
}

function przebieg(uklad: Uklad, kond: boolean): Przebieg {
  const u = new Float32Array(NS + 1);
  const uo = new Float32Array(NS + 1);
  const is = new Float32Array(NS + 1);
  const ig = new Float32Array(NS + 1);
  const iL = new Float32Array(NS + 1);
  const iC = new Float32Array(NS + 1);
  const dtOkr = 1 / NSP; // krok w okresach
  // kondensator naładowany już wcześniej: dwa okresy rozbiegu (bez rysowania), żeby od początku widać było stan ustalony
  let vC = 0;
  if (kond)
    for (let k = -2 * NSP; k < 0; k++) {
      const uu = AMP * Math.sin(2 * Math.PI * k * dtOkr);
      const ur = uklad === "jedna-dioda" ? uu - U_D : Math.abs(uu) - 2 * U_D;
      vC = ur > vC ? ur : vC * Math.exp(-dtOkr / RC_OKRESY);
    }
  for (let k = 0; k <= NS; k++) {
    const uu = AMP * Math.sin(2 * Math.PI * k * dtOkr);
    u[k] = uu;
    if (uklad === "bez-diody") {
      uo[k] = uu;
      iL[k] = uu / R_ODB;
      is[k] = uu / R_ODB;
    } else if (uklad === "dwie-led") {
      const ir = uu > U_LED2 ? (uu - U_LED2) / R_LED : 0;
      const igr = uu < -U_LED2 ? (-uu - U_LED2) / R_LED : 0;
      is[k] = ir;
      ig[k] = igr;
      uo[k] = (ir - igr) * R_LED;
    } else {
      const ur = uklad === "jedna-dioda" ? uu - U_D : Math.abs(uu) - 2 * U_D;
      if (!kond) {
        const v = Math.max(0, ur);
        uo[k] = v;
        iL[k] = v / R_ODB;
        is[k] = v / R_ODB;
      } else {
        const przed = vC;
        if (ur > vC) vC = ur;
        else vC *= Math.exp(-dtOkr / RC_OKRESY);
        uo[k] = vC;
        iL[k] = vC / R_ODB;
        // prąd kondensatora: C·dv/dt; w jednostkach „okresu”: C = RC / R, więc i = (RC_OKRESY / R)·Δv/Δt
        const ic = k === 0 ? 0 : ((RC_OKRESY / R_ODB) * (vC - przed)) / dtOkr;
        iC[k] = ic;
        is[k] = ur >= vC - 1e-9 && vC > przed - 1e-9 && k > 0 ? Math.max(0, iL[k]! + ic) : 0;
      }
    }
  }
  return { u, uo, is, ig, iL, iC };
}

function Prostownik() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const motion = scene.motion > 0;

  const ukladIn = String(useSceneValue<unknown>("uklad", "jedna-dioda"));
  const uklad: Uklad = ukladIn === "bez-diody" || ukladIn === "mostek" || ukladIn === "dwie-led" ? ukladIn : "jedna-dioda";
  const kondIn = bool(useSceneValue<unknown>("kondensator", false));
  const kond = kondIn && (uklad === "jedna-dioda" || uklad === "mostek");

  const okres = uklad === "dwie-led" ? 1 : 3; // sekundy sceny na okres
  const dur = OKRESY * okres;
  const run = useRun(`${scene.step}|${uklad}|${kond}`, dur, motion);
  const btn = runLabel(run, dur, "uruchom");
  const k = clamp(Math.round((run.t / dur) * NS), 0, NS);
  const koniec = run.t >= dur - 1e-6;

  const P = przebieg(uklad, kond);
  const waski = W < 520;

  // ── geometria schematu ──
  const yT = 74;
  const yB = 206;
  const yc = (yT + yB) / 2;
  const sx0 = waski ? 48 : Math.max(60, W / 2 - 230);
  const sx1 = waski ? W - 40 : Math.min(W - 60, W / 2 + 230);
  const xr = sx1; // odbiornik
  const zrodloPion = uklad !== "mostek";
  const xs = sx0; // źródło (pionowe)
  const xd = xs + 0.42 * (xr - xs); // dioda pojedyncza / opornik 330 Ω
  // mostek
  const x1 = sx0;
  const x2 = sx0 + 0.56 * (xr - sx0);
  const xmM = (x1 + x2) / 2;
  const xcap = uklad === "mostek" ? x2 + 0.42 * (xr - x2) : xd + 0.45 * (xr - xd);
  // dwie-led
  const xb1 = xr - 36;
  const xb2 = xr;

  const iS = (kk: number) => P.is[kk]!;
  const kr: { e: Krawedz; nazwa: string }[] = [];
  const dodaj = (nazwa: string, pts: Pt[], f: (kk: number) => number) => {
    const i = new Float32Array(NS + 1);
    for (let kk = 0; kk <= NS; kk++) i[kk] = f(kk);
    kr.push({ e: { pts, i }, nazwa });
  };
  const top: Pt = [xs, yc - 22];
  const bot: Pt = [xs, yc + 22];
  const loadT: Pt = [xr, yc - 28];
  const loadB: Pt = [xr, yc + 28];
  if (uklad === "bez-diody") {
    dodaj("a", [top, [xs, yT], [xr, yT], loadT], iS);
    dodaj("odb", [loadT, loadB], iS);
    dodaj("c", [loadB, [xr, yB], [xs, yB], bot], iS);
  } else if (uklad === "jedna-dioda") {
    if (!kond) {
      dodaj("a", [top, [xs, yT], [xr, yT], loadT], iS);
      dodaj("odb", [loadT, loadB], iS);
      dodaj("c", [loadB, [xr, yB], [xs, yB], bot], iS);
    } else {
      dodaj("a", [top, [xs, yT], [xcap, yT]], iS);
      dodaj("kg", [[xcap, yT], [xcap, yc - 6]], (kk) => P.iC[kk]!);
      dodaj("b", [[xcap, yT], [xr, yT], loadT], (kk) => P.iL[kk]!);
      dodaj("odb", [loadT, loadB], (kk) => P.iL[kk]!);
      dodaj("c", [loadB, [xr, yB], [xcap, yB]], (kk) => P.iL[kk]!);
      dodaj("kd", [[xcap, yc + 6], [xcap, yB]], (kk) => P.iC[kk]!);
      dodaj("d", [[xcap, yB], [xs, yB], bot], iS);
    }
  } else if (uklad === "dwie-led") {
    const netto = (kk: number) => P.is[kk]! - P.ig[kk]!;
    dodaj("a", [top, [xs, yT], [xb1, yT]], netto);
    dodaj("czerwona", [[xb1, yT], [xb1, yB]], (kk) => P.is[kk]!);
    dodaj("zielona", [[xb1, yB], [xb2, yB], [xb2, yT], [xb1, yT]], (kk) => P.ig[kk]!);
    dodaj("c", [[xb1, yB], [xs, yB], bot], netto);
  } else {
    const pl = (kk: number) => P.u[kk]! >= 0;
    const sL: Pt = [xmM - 20, yc];
    const sP: Pt = [xmM + 20, yc];
    dodaj("s1", [sL, [x1, yc]], (kk) => (pl(kk) ? iS(kk) : -iS(kk)));
    dodaj("s2", [sP, [x2, yc]], (kk) => (pl(kk) ? -iS(kk) : iS(kk)));
    dodaj("d1", [[x1, yc], [x1, yT]], (kk) => (pl(kk) ? iS(kk) : 0));
    dodaj("d3", [[x1, yB], [x1, yc]], (kk) => (pl(kk) ? 0 : iS(kk)));
    dodaj("d2", [[x2, yc], [x2, yT]], (kk) => (pl(kk) ? 0 : iS(kk)));
    dodaj("d4", [[x2, yB], [x2, yc]], (kk) => (pl(kk) ? iS(kk) : 0));
    dodaj("t12", [[x1, yT], [x2, yT]], (kk) => (pl(kk) ? iS(kk) : 0));
    dodaj("b21", [[x2, yB], [x1, yB]], (kk) => (pl(kk) ? 0 : iS(kk)));
    if (!kond) {
      dodaj("b", [[x2, yT], [xr, yT], loadT], iS);
      dodaj("odb", [loadT, loadB], iS);
      dodaj("c", [loadB, [xr, yB], [x2, yB]], iS);
    } else {
      dodaj("a", [[x2, yT], [xcap, yT]], iS);
      dodaj("kg", [[xcap, yT], [xcap, yc - 6]], (kk) => P.iC[kk]!);
      dodaj("b", [[xcap, yT], [xr, yT], loadT], (kk) => P.iL[kk]!);
      dodaj("odb", [loadT, loadB], (kk) => P.iL[kk]!);
      dodaj("c", [loadB, [xr, yB], [xcap, yB]], (kk) => P.iL[kk]!);
      dodaj("kd", [[xcap, yc + 6], [xcap, yB]], (kk) => P.iC[kk]!);
      dodaj("d", [[xcap, yB], [x2, yB]], iS);
    }
  }

  // ładunek, który przepłynął każdym przewodem (całka prądu po czasie sceny) → przesunięcie elektronów
  const iMax = uklad === "dwie-led" ? (AMP - U_LED2) / R_LED : (AMP - (uklad === "mostek" ? 2 * U_D : uklad === "jedna-dioda" ? U_D : 0)) / R_ODB;
  const c = 55 / (0.318 * iMax * okres); // px na A·s (ok. 55 px na połówkę okresu przy szczycie)
  const dt = okres / NSP;
  const kropki: Pt[] = [];
  for (const { e } of kr) {
    const L = lamana(e.pts);
    let q = 0;
    for (let kk = 1; kk <= k; kk++) q += 0.5 * (e.i[kk]! + e.i[kk - 1]!) * dt;
    const n = Math.max(1, Math.round(L.len / 26));
    for (let jj = 0; jj < n; jj++) {
      const s = ((((jj + 0.5) / n) * L.len - c * q) % L.len + L.len) % L.len; // elektrony – przeciwnie do prądu umownego
      kropki.push(L.at(s));
    }
  }

  // ── stan w chwili kursora ──
  const uT = P.u[k]!;
  const plus = uT >= 0;
  const przewodzi = P.is[k]! > 1e-6;
  const jCz = clamp(P.is[k]! / ((AMP - U_LED2) / R_LED), 0, 1);
  const jZi = clamp(P.ig[k]! / ((AMP - U_LED2) / R_LED), 0, 1);
  let status: [string, string];
  if (koniec) {
    status =
      uklad === "bez-diody"
        ? ["Bez diody", "prąd zmienia kierunek co pół okresu"]
        : uklad === "dwie-led"
          ? ["Diody świecą na zmianę", "każda w swojej połówce okresu"]
          : kond
            ? ["Kondensator wygładza napięcie", "na odbiorniku prawie stałe"]
            : uklad === "mostek"
              ? ["Obie połówki w górę", "prąd przez odbiornik zawsze w tę samą stronę"]
              : ["Zostały tylko dodatnie połówki", "prąd płynie w jedną stronę"];
  } else if (uklad === "bez-diody") {
    status = [plus ? "Dodatnia połówka" : "Ujemna połówka", plus ? "prąd płynie w jedną stronę" : "prąd płynie w drugą stronę"];
  } else if (uklad === "dwie-led") {
    status = jCz > 0 ? ["Dodatnia połówka", "świeci czerwona"] : jZi > 0 ? ["Ujemna połówka", "świeci zielona"] : ["Napięcie za małe", "żadna dioda nie świeci"];
  } else if (kond && !przewodzi) {
    status = ["Diody nie przewodzą", "kondensator zasila odbiornik"];
  } else if (uklad === "mostek") {
    status = przewodzi ? [plus ? "Dodatnia połówka" : "Ujemna połówka", plus ? "przewodzą D1 i D4" : "przewodzą D2 i D3"] : ["Napięcie za małe", "żadna dioda nie przewodzi"];
  } else {
    status = przewodzi ? ["Dodatnia połówka", "dioda przewodzi"] : [plus ? "Napięcie za małe" : "Ujemna połówka", "dioda nie przewodzi – na odbiorniku 0 V"];
  }

  // ── wykres ──
  const gx0 = 58;
  const gx1 = W - 18;
  const gyT = 300;
  const gyB = 418;
  const X = (kk: number) => gx0 + (kk / NS) * (gx1 - gx0);
  const Yv = (v: number) => (gyT + gyB) / 2 - (v / 10) * ((gyB - gyT) / 2);
  let dWe = "";
  for (let kk = 0; kk <= NS; kk += 2) dWe += `${kk ? "L" : "M"}${X(kk).toFixed(1)},${Yv(P.u[kk]!).toFixed(1)} `;
  let dWy = "";
  const odcinkiLed: { d: string; kol: string }[] = [];
  if (uklad === "dwie-led") {
    let cur = "";
    let kol = "";
    for (let kk = 0; kk <= k; kk++) {
      const kk2 = P.is[kk]! > 0 ? KOLOR_LED.czerwona : P.ig[kk]! > 0 ? KOLOR_LED.zielona : "";
      if (kk2 !== kol) {
        if (cur && kol) odcinkiLed.push({ d: cur, kol });
        cur = "";
        kol = kk2;
      }
      if (kol) cur += `${cur ? "L" : "M"}${X(kk).toFixed(1)},${Yv(P.u[kk]!).toFixed(1)} `;
    }
    if (cur && kol) odcinkiLed.push({ d: cur, kol });
  } else {
    for (let kk = 0; kk <= k; kk++) dWy += `${kk ? "L" : "M"}${X(kk).toFixed(1)},${Yv(P.uo[kk]!).toFixed(1)} `;
  }
  const znacznikiCzasu = [1, 2, 3].map((n) => ({ x: X(n * NSP), t: uklad === "dwie-led" ? `${n} s` : `${n * 20} ms` }));

  const opis = `Prostownik: ${uklad}${kond ? " z kondensatorem" : ""}. ${status[0]} – ${status[1]}.`;
  const btnW = 132;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      <style>{STYL_PRZYCISKOW}</style>
      {W < 640 ? (
        <>
          <text x={16} y={24} fontSize={15} fontWeight={700} fill={F.accent} fontFamily={FONT}>
            {status[0]}
          </text>
          <text x={16} y={44} fontSize={13} fontWeight={500} fill={F.text} fontFamily={FONT}>
            {status[1]}
          </text>
        </>
      ) : (
        <text x={16} y={32} fontSize={17} fontWeight={700} fill={F.accent} fontFamily={FONT}>
          {`${status[0]} – `}
          <tspan fontWeight={500} fill={F.text}>
            {status[1]}
          </tspan>
        </text>
      )}

      {/* ── przewody ── */}
      <g pointerEvents="none">
        {kr.map(({ e }, i) => (
          <path key={i} d={sciezka(e.pts)} fill="none" stroke={KOL.przewod} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
        ))}
        {uklad === "mostek" &&
          [
            [x1, yT],
            [x2, yT],
            [x1, yB],
            [x2, yB],
            [x1, yc],
            [x2, yc],
          ].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={4.5} fill={KOL.przewod} />)}
        {kond && (
          <>
            <circle cx={xcap} cy={yT} r={4.5} fill={KOL.przewod} />
            <circle cx={xcap} cy={yB} r={4.5} fill={KOL.przewod} />
          </>
        )}
        {uklad === "dwie-led" && (
          <>
            <circle cx={xb1} cy={yT} r={4.5} fill={KOL.przewod} />
            <circle cx={xb1} cy={yB} r={4.5} fill={KOL.przewod} />
          </>
        )}
      </g>
      <Kropki pts={kropki} />

      {/* ── źródło ── */}
      <SvgPart id="zrodlo" anchor={zrodloPion ? [xs + 30, yc - 30] : [xmM, yc - 34]}>
        <circle cx={zrodloPion ? xs : xmM} cy={yc} r={22} fill={KOL.tlo} stroke={KOL.napiecie} strokeWidth={2.4} />
        <path
          d={(() => {
            const x = zrodloPion ? xs : xmM;
            return `M${x - 12},${yc} C${x - 7},${yc - 11} ${x - 3},${yc - 11} ${x},${yc} S${x + 7},${yc + 11} ${x + 12},${yc}`;
          })()}
          fill="none"
          stroke={KOL.napiecie}
          strokeWidth={2.4}
          strokeLinecap="round"
        />
        {zrodloPion ? (
          <text x={xs + 30} y={yc + 4} dy="0.36em" fontSize={14} fontWeight={700} fill={KOL.napiecie} fontFamily={FONT}>
            {uklad === "dwie-led" ? "1 Hz" : "6 V ~"}
          </text>
        ) : (
          <text x={xmM} y={yc + 40} textAnchor="middle" fontSize={14} fontWeight={700} fill={KOL.napiecie} fontFamily={FONT}>
            6 V ~
          </text>
        )}
      </SvgPart>

      {/* ── odbiornik albo opornik przy diodach LED ── */}
      {uklad === "dwie-led" ? (
        <SvgPart id="opornik" anchor={[xd, yT - 26]}>
          <Opornik x={xd} y={yT} pion={false} />
          <text x={xd} y={yT + 28} textAnchor="middle" fontSize={14} fontWeight={600} fill={F.text} fontFamily={FONT}>
            330 Ω
          </text>
        </SvgPart>
      ) : (
        <SvgPart id="opornik" anchor={[xr + 22, yc - 36]}>
          <Opornik x={xr} y={yc} pion l={56} />
          <text x={xr - 10} y={yc + 46} dy="0.36em" textAnchor="end" fontSize={14} fontWeight={600} fill={F.text} fontFamily={FONT}>
            100 Ω
          </text>
        </SvgPart>
      )}

      {/* ── dioda pojedyncza ── */}
      {uklad === "jedna-dioda" && (
        <SvgPart id="dioda" anchor={[xd, yT - 30]}>
          <rect x={xd - 16} y={yT - 16} width={32} height={32} fill="transparent" />
          <SymbolDiody x={xd} y={yT} kat={0} on={przewodzi} />
        </SvgPart>
      )}

      {/* ── dwie diody LED przeciwnie równolegle ── */}
      {uklad === "dwie-led" && (
        <SvgPart id="dioda" anchor={[xb1 - 34, yc - 30]}>
          <circle cx={xb1} cy={yc} r={16} fill={KOLOR_LED.czerwona} fillOpacity={0.12 + 0.75 * jCz} stroke={KOLOR_LED.czerwona} strokeWidth={1.6} />
          <SymbolDiody x={xb1} y={yc} kat={90} on={jCz > 0} led kolor={KOLOR_LED.czerwona} s={0.85} />
          <circle cx={xb2} cy={yc} r={16} fill={KOLOR_LED.zielona} fillOpacity={0.12 + 0.75 * jZi} stroke={KOLOR_LED.zielona} strokeWidth={1.6} />
          <SymbolDiody x={xb2} y={yc} kat={-90} on={jZi > 0} led kolor={KOLOR_LED.zielona} s={0.85} />
        </SvgPart>
      )}

      {/* ── mostek Graetza ── */}
      {uklad === "mostek" && (
        <SvgPart id="mostek" anchor={[x1 - 24, yT + 14]}>
          <rect x={x1 - 18} y={yT} width={36} height={yB - yT} fill="transparent" />
          <rect x={x2 - 18} y={yT} width={36} height={yB - yT} fill="transparent" />
          {[
            { x: x1, y: (yT + yc) / 2, n: "D1", on: przewodzi && plus, lewo: true },
            { x: x2, y: (yT + yc) / 2, n: "D2", on: przewodzi && !plus, lewo: false },
            { x: x1, y: (yc + yB) / 2, n: "D3", on: przewodzi && !plus, lewo: true },
            { x: x2, y: (yc + yB) / 2, n: "D4", on: przewodzi && plus, lewo: false },
          ].map((dd) => (
            <g key={dd.n}>
              <SymbolDiody x={dd.x} y={dd.y} kat={-90} on={dd.on} />
              <text x={dd.lewo ? dd.x - 16 : dd.x + 16} y={dd.y} dy="0.36em" textAnchor={dd.lewo ? "end" : "start"} fontSize={13} fontWeight={700} fill={dd.on ? F.accent : F.muted} fontFamily={FONT}>
                {dd.n}
              </text>
            </g>
          ))}
        </SvgPart>
      )}

      {/* ── kondensator ── */}
      {kond && (
        <SvgPart id="kondensator" anchor={[xcap + 24, yc - 22]}>
          <rect x={xcap - 16} y={yc - 10} width={32} height={20} fill={KOL.tlo} />
          <line x1={xcap - 15} y1={yc - 6} x2={xcap + 15} y2={yc - 6} stroke={F.metal} strokeWidth={3} />
          <line x1={xcap - 15} y1={yc + 6} x2={xcap + 15} y2={yc + 6} stroke={F.metal} strokeWidth={3} />
          <text x={xcap} y={yB + 22} textAnchor="middle" fontSize={13} fontWeight={600} fill={F.text} fontFamily={FONT}>
            {waski ? "1000 µF" : "C = 1000 µF"}
          </text>
        </SvgPart>
      )}

      {/* ── wykres ── */}
      <SvgPart id="wykres" anchor={[gx0 + 16, gyT - 8]}>
        <rect x={gx0 - 50} y={gyT - 12} width={gx1 - gx0 + 60} height={gyB - gyT + 36} fill="transparent" />
        {[AMP, 0, -AMP].map((v) => (
          <g key={v}>
            <line x1={gx0} y1={Yv(v)} x2={gx1} y2={Yv(v)} stroke={F.line} strokeWidth={v === 0 ? 1.4 : 1} strokeDasharray={v === 0 ? undefined : "3 5"} />
            <text x={gx0 - 7} y={Yv(v)} dy="0.36em" textAnchor="end" fontSize={13} fill={F.muted} fontFamily={FONT}>
              {v === 0 ? "0" : `${liczba(v, 1)} V`}
            </text>
          </g>
        ))}
        <line x1={gx0} y1={gyT - 6} x2={gx0} y2={gyB + 4} stroke={F.dim} strokeWidth={1.4} />
        {znacznikiCzasu.map((z) => (
          <g key={z.t}>
            <line x1={z.x} y1={gyB} x2={z.x} y2={gyB + 5} stroke={F.dim} strokeWidth={1.2} />
            <text x={z.x} y={gyB + 20} textAnchor={z.x > gx1 - 20 ? "end" : "middle"} fontSize={13} fill={F.muted} fontFamily={FONT}>
              {z.t}
            </text>
          </g>
        ))}
        <line x1={X(k)} y1={gyT - 6} x2={X(k)} y2={gyB + 4} stroke={F.text} strokeOpacity={0.35} strokeWidth={1.2} />
      </SvgPart>
      <SvgPart id="wejscie" anchor={[X(NSP * 0.25) + 18, Yv(AMP) - 2]}>
        <path d={dWe} fill="none" stroke={KOL.napiecie} strokeOpacity={0.75} strokeWidth={1.6} strokeLinejoin="round" />
        <path d={dWe} fill="none" stroke="transparent" strokeWidth={12} />
      </SvgPart>
      <SvgPart id="wyjscie" anchor={[X(NSP * 1.25) + 18, Yv(AMP * 0.6)]}>
        {uklad === "dwie-led" ? (
          odcinkiLed.map((o, i) => <path key={i} d={o.d} fill="none" stroke={o.kol} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />)
        ) : (
          <>
            <path d={dWy} fill="none" stroke={F.accent} strokeWidth={3.2} strokeLinejoin="round" strokeLinecap="round" />
            <path d={dWy} fill="none" stroke="transparent" strokeWidth={12} />
          </>
        )}
        {uklad !== "dwie-led" && <circle cx={X(k)} cy={Yv(P.uo[k]!)} r={4.5} fill={F.accent} stroke={F.ink} strokeWidth={1.5} />}
      </SvgPart>

      {/* legenda i przycisk */}
      <g pointerEvents="none">
        <line x1={16} y1={258} x2={40} y2={258} stroke={KOL.napiecie} strokeOpacity={0.75} strokeWidth={1.6} />
        <text x={46} y={258} dy="0.36em" fontSize={13} fill={F.muted} fontFamily={FONT}>
          źródło
        </text>
        {uklad === "dwie-led" ? (
          <>
            <line x1={16} y1={280} x2={40} y2={280} stroke={KOLOR_LED.czerwona} strokeWidth={4} />
            <line x1={46} y1={280} x2={70} y2={280} stroke={KOLOR_LED.zielona} strokeWidth={4} />
            <text x={76} y={280} dy="0.36em" fontSize={13} fill={F.muted} fontFamily={FONT}>
              świeci dioda
            </text>
          </>
        ) : (
          <>
            <line x1={16} y1={280} x2={40} y2={280} stroke={F.accent} strokeWidth={3.2} />
            <text x={46} y={280} dy="0.36em" fontSize={13} fill={F.muted} fontFamily={FONT}>
              odbiornik
            </text>
          </>
        )}
      </g>
      {motion && <Btn x={W - 16 - btnW} y={246} w={btnW} label={btn.label} icon={btn.icon} on={run.toggle} />}
      <text x={W / 2} y={H - 10} textAnchor="middle" fontSize={13} fill={F.dim} fontFamily={FONT}>
        {uklad === "dwie-led" ? "1 okres na sekundę – widać miganie" : "przebieg zwolniony – w sieci 50 okresów na sekundę"}
      </text>
    </SvgStage>
  );
}
