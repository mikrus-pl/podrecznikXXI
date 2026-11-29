/**
 * Budżet i waluty – pieniądze na co dzień (SVG, kl. VI).
 * Lekcje: „Budżet, oszczędzanie, wymiana walut i paragony”, „Rabaty, ceny jednostkowe i pułapki promocji”,
 * „Projekt: symulacja kosztów wycieczki”, „Powtórka: procenty i finanse”.
 *
 * Wszystkie kwoty są w jednej skali złotych (dłuższy słupek = więcej złotych). Kolory: to, na czym się skupiamy
 * (odłożone pieniądze, wynik) – akcent; obca waluta i opakowania – niebieski (P.x); złote i koszty stałe – fiolet (P.y).
 *
 * Tryb "cel" – oszczędzanie na cel. Po lewej jeden miesiąc: słupek przychodów podzielony na wydatki (na górze)
 *   i odłożone pieniądze (na dole). Po prawej słoik-skarbonka do kreski celu: na dnie to, co już jest, a nad tym
 *   po jednym klocku odłożonej kwoty na każdy miesiąc. Pusta część słoika to brakująca kwota.
 *   Stan: cel, start, przychod, wydatki (zł), miesiac (0–12: ile miesięcy już minęło).
 *   Elementy: "przychod", "wydatki", "odlozone", "skarbonka", "brakuje", "cel", "rachunek".
 * Tryb "kantor" – tablica kursów (kupno / sprzedaż z punktu widzenia kantoru), strzałki „Ty ⇄ kantor”
 *   i podwójna oś: na górze waluta, na dole złote. Porcja (np. 10 EUR ↔ 43 zł) powtarza się aż do całej kwoty:
 *   znana waluta → mnożymy przez kurs, znane złote → dzielimy przez kurs. Tryb „spread”: ta sama kwota waluty
 *   kupiona (kurs sprzedaży) i od razu sprzedana (kurs kupna) – różnica zostaje w kantorze.
 *   Stan: waluta ("EUR" | "USD" | "CZK"), kierunek ("wyjazd" – kantor sprzedaje | "powrot" – kantor kupuje |
 *   "spread"), znam ("waluta" | "zlote"), ilosc (ile znanej wielkości), ukryj (bool – wynik zakryty „?”),
 *   kursy (np. "EUR 4.20 4.30; USD 3.90 4.00; CZK 0.16 0.18" – kupno, sprzedaż).
 *   Elementy: "tablica", "kupno", "sprzedaz", "kierunek", "os-waluty", "os-zlotych", "porcja", "rachunek", "spread".
 * Tryb "jednostkowa" – cena jednostkowa: każda oferta w osobnym rzędzie na wspólnej osi masy (objętości,
 *   sztuk). Ramka to 1 kg (1 l, 1 sztuka). „Przelicz” wypełnia ramkę kawałkami paczek: paczkę tniemy na równe
 *   kawałki (np. 750 g na 3 · 250 g), cena kawałka = cena paczki : liczba kawałków, a cena ramki = suma kawałków.
 *   Stan: oferty ("250|6.5|małe; 500|12|duże" – ilość w g / ml / szt., cena, nazwa), jedn ("kg" | "l" | "szt"),
 *   przelicz (bool), ukryj (bool).
 *   Elementy: "opakowanie", "miara", "kawalek", "cena-jednostkowa", "werdykt".
 * Tryb "wycieczka" – koszt na jednego ucznia w dwóch wariantach wycieczki klasy VIa (liczby z lekcji):
 *   A – autokar 1440 zł (koszt stały) + park linowy 45 zł + obiad 30 zł + NNW 5 zł,
 *   B – pociąg 35 zł + centrum nauki 30 zł + warsztaty 240 zł (koszt stały) + obiad 30 zł + NNW 5 zł;
 *   do każdego wariantu rezerwa 10%. Koszty stałe (kreskowane) dzielimy przez liczbę uczniów – przy mniejszej
 *   liczbie uczniów rosną. Kreska limitu 130 zł na osobę.
 *   Stan: uczniowie (liczba), wariant ("A" | "B" – rozliczenie pod słupkami), limit (zł).
 *   Elementy: "transport", "bilety", "obiad", "nnw", "rezerwa", "limit", "koszt-staly", "rozliczenie".
 */
import { useId, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 440;
const DARK = "#0b0a17";

/* ───────────────────────── drobiazgi ───────────────────────── */

const num = (v: unknown, d: number) => {
  const n = typeof v === "string" ? Number(v.replace(",", ".")) : Number(v);
  return Number.isFinite(n) ? n : d;
};
const fit = (s: string, maxW: number, fs: number, min = 13) => Math.max(min, Math.min(fs, maxW / Math.max(1, s.length * 0.56)));
/** Kwota po polsku: „26 zł”, „6,50 zł”; „≈” gdy wynik nie wychodzi w pełnych groszach. */
export function zl(v: number): string {
  if (!Number.isFinite(v)) return "—";
  const r = Math.round(v * 100) / 100;
  const exact = Math.abs(v * 100 - Math.round(v * 100)) < 1e-6;
  const s = Number.isInteger(r) ? liczba(r, 0) : r.toFixed(2).replace(".", ",");
  return `${exact ? "" : "≈ "}${s} zł`;
}
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));
/** Liczba z dwoma miejscami; „≈”, gdy dzielenie nie wychodzi dokładnie. */
const przybl = (v: number) => `${Math.abs(v * 100 - Math.round(v * 100)) < 1e-6 ? "" : "≈ "}${liczba(v, 2)}`;

function T({
  x,
  y,
  fs = 16,
  c = P.text,
  w = 500,
  a = "start",
  children,
}: {
  x: number;
  y: number;
  fs?: number;
  c?: string;
  w?: number;
  a?: "start" | "middle" | "end";
  children: ReactNode;
}) {
  return (
    <text x={x} y={y} fontSize={fs} fill={c} fontWeight={w} textAnchor={a} fontFamily={FONT}>
      {children}
    </text>
  );
}

type Kaw = { s: string; c?: string };
/** Jedna linia z kolorowych kawałków, dopasowana do szerokości. */
function Linia({ parts, x, y, fs, maxW, a = "start", w = 600 }: { parts: Kaw[]; x: number; y: number; fs: number; maxW: number; a?: "start" | "middle" | "end"; w?: number }) {
  const len = parts.reduce((s, p) => s + p.s.length, 0);
  const f = fit("x".repeat(len), maxW, fs);
  return (
    <text x={x} y={y} fontSize={f} fontWeight={w} textAnchor={a} fontFamily={FONT}>
      {parts.map((p, i) => (
        <tspan key={i} fill={p.c ?? P.text}>
          {p.s}
        </tspan>
      ))}
    </text>
  );
}

function Kreski({ id, color }: { id: string; color: string }) {
  return (
    <pattern id={id} width={8} height={8} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width={8} height={8} fill={color} fillOpacity={0.18} />
      <line x1={0} y1={0} x2={0} y2={8} stroke={color} strokeWidth={3.2} strokeOpacity={0.8} />
    </pattern>
  );
}

/* ───────────────────────── tryb „cel” ───────────────────────── */

function Cel({ W }: { W: number }) {
  const scene = useScene();
  const cel = Math.max(1, num(useSceneValue("cel", 320), 320));
  const start = Math.max(0, num(useSceneValue("start", 80), 80));
  const przychod = Math.max(0, num(useSceneValue("przychod", 160), 160));
  const wydatki = Math.max(0, num(useSceneValue("wydatki", 100), 100));
  const miesiac = Math.max(0, Math.min(24, Math.round(num(useSceneValue("miesiac", 0), 0))));
  const sel = scene.active ?? scene.focus;
  const narrow = W < 640;

  const odk = Math.max(0, przychod - wydatki);
  const brak = Math.max(0, cel - start);
  const potrzeba = odk > 0 ? Math.ceil(brak / odk - 1e-9) : Infinity;
  const zebrane = start + miesiac * odk;

  const yB = 300;
  const yT = 52;
  const topVal = Math.max(cel * 1.14, zebrane + 8, przychod * 1.05, 1);
  const [top] = useTween([topVal], 5, scene.motion > 0);
  const k = (yB - yT) / (top ?? topVal);
  const Y = (v: number) => yB - v * k;

  /* kolumny */
  const bx = narrow ? 22 : 40;
  const bw = narrow ? 58 : 84;
  const lx = bx + bw + 10;
  const sw = narrow ? 76 : 104;
  const sx = narrow ? W - sw - 118 : Math.max(lx + 230, W * 0.55);
  const rx = sx + sw + 12;
  const fsL = narrow ? 16 : 17;

  const yPrzych = Y(przychod);
  const yOdk = Y(odk);
  const yCel = Y(cel);
  const ostatni = miesiac > 0 && odk > 0 ? Y(start + (miesiac - 0.5) * odk) : Y(start / 2);

  /* rachunek */
  const lin1: Kaw[] = [
    { s: "odkładasz co miesiąc: ", c: P.muted },
    { s: `${liczba(przychod)} − ${liczba(wydatki)} = ` },
    { s: zl(przychod - wydatki), c: odk > 0 ? P.accent : P.warn },
  ];
  const lin2: Kaw[] = [{ s: "brakuje: ", c: P.muted }, { s: `${liczba(cel)} − ${liczba(start)} = ` }, { s: zl(brak), c: P.text }];
  let lin3: Kaw[];
  if (odk <= 0) lin3 = [{ s: "Wydatki zjadają cały przychód – nic nie zostaje na cel.", c: P.warn }];
  else if (zebrane < cel)
    lin3 = [
      { s: `po ${miesiac} mies.: `, c: P.muted },
      { s: `${liczba(start)} + ${miesiac} · ${liczba(odk)} = ${zl(zebrane)}` },
      { s: `  (brakuje ${zl(cel - zebrane)})`, c: P.muted },
    ];
  else {
    const q = brak / odk;
    lin3 = [
      { s: `${liczba(brak)} : ${liczba(odk)} = ${liczba(q)}`, c: P.text },
      ...(Number.isInteger(Math.round(q * 1e6) / 1e6) ? [] : [{ s: " → w górę", c: P.muted }]),
      { s: ` → cel po ${potrzeba} mies.`, c: P.accent },
      ...(zebrane > cel ? [{ s: `  (zostaje ${zl(zebrane - cel)})`, c: P.muted }] : []),
    ];
  }

  const ring = (id: string, x: number, y: number, w: number, h: number) =>
    sel === id ? <rect x={x - 4} y={y - 4} width={w + 8} height={h + 8} rx={8} fill="none" stroke={P.text} strokeWidth={2.4} pointerEvents="none" /> : null;

  const bloki = Array.from({ length: odk > 0 ? miesiac : 0 }, (_, i) => i);

  return (
    <g>
      <T x={bx} y={30} fs={fsL} c={P.muted} w={600}>
        jeden miesiąc
      </T>
      <T x={sx + sw / 2} y={30} fs={fsL} c={P.muted} w={600} a="middle">
        skarbonka
      </T>

      {/* przychody: cały słupek */}
      <SvgPart id="przychod" anchor={[bx + bw / 2, yPrzych - 16]}>
        <rect x={bx} y={yPrzych} width={bw} height={yB - yPrzych} rx={6} fill="none" stroke={P.line} strokeWidth={2} />
        <T x={lx} y={yPrzych + 6} fs={fsL} w={700}>
          przychody {zl(przychod)}
        </T>
        {ring("przychod", bx, yPrzych, bw, yB - yPrzych)}
      </SvgPart>
      {/* wydatki – górna część słupka */}
      <SvgPart id="wydatki" anchor={[bx + bw + 4, (yPrzych + yOdk) / 2]}>
        {przychod > 0 && (
          <rect x={bx + 2} y={yPrzych + 2} width={bw - 4} height={Math.max(0, Math.min(yB, yOdk) - yPrzych - 3)} rx={4} fill={P.y} fillOpacity={0.45} />
        )}
        <T x={lx} y={Math.min(yOdk - 10, (yPrzych + yOdk) / 2 + 20)} fs={fsL - 1} c={P.y} w={600}>
          wydatki {zl(Math.min(wydatki, przychod))}
        </T>
        {wydatki > przychod && (
          <T x={lx} y={Math.min(yOdk - 10, (yPrzych + yOdk) / 2 + 40)} fs={14} c={P.warn}>
            (chcesz wydać {zl(wydatki)})
          </T>
        )}
        {ring("wydatki", bx, yPrzych, bw, Math.max(0, yOdk - yPrzych))}
      </SvgPart>
      {/* odłożone – dolna część słupka */}
      <SvgPart id="odlozone" anchor={[bx - 2, (yOdk + yB) / 2]}>
        {odk > 0 && <rect x={bx + 2} y={yOdk} width={bw - 4} height={Math.max(0, yB - yOdk - 2)} rx={4} fill={P.accent} fillOpacity={0.85} />}
        {odk > 0 && yB - yOdk >= 22 && (
          <T x={bx + bw / 2} y={(yOdk + yB) / 2 + 6} fs={15} c={DARK} w={700} a="middle">
            {liczba(odk)} zł
          </T>
        )}
        <T x={lx} y={Math.max(yOdk + 18, (yOdk + yB) / 2 + 6)} fs={fsL - 1} c={P.accent} w={700}>
          odkładasz {zl(odk)}
        </T>
        {ring("odlozone", bx, yOdk, bw, yB - yOdk)}
      </SvgPart>

      {/* strzałka „co miesiąc do skarbonki” */}
      {odk > 0 && miesiac > 0 && (
        <g pointerEvents="none">
          <path
            d={`M${bx + bw / 2},${yB + 6} C${bx + bw / 2},${yB + 34} ${sx - 40},${yB + 34} ${sx - 8},${ostatni}`}
            fill="none"
            stroke={P.accent}
            strokeOpacity={0.55}
            strokeWidth={2}
            strokeDasharray="5 5"
          />
          <path d={`M${sx - 8},${ostatni} l-9,-4 l2,9 z`} fill={P.accent} fillOpacity={0.7} />
        </g>
      )}

      {/* słoik do kreski celu */}
      <SvgPart id="skarbonka" anchor={[sx + sw / 2, yB + 18]}>
        <rect x={sx} y={Math.min(yCel, Y(zebrane))} width={sw} height={yB - Math.min(yCel, Y(zebrane))} rx={8} fill="rgba(242,241,248,0.03)" stroke={P.faint} strokeWidth={2} />
        {/* to, co już było */}
        {start > 0 && (
          <g>
            <rect x={sx + 3} y={Y(start)} width={sw - 6} height={Math.max(0, yB - Y(start) - 3)} rx={5} fill={P.x} fillOpacity={0.5} />
            {yB - Y(start) >= 22 && (
              <T x={sx + sw / 2} y={(Y(start) + yB) / 2 + 6} fs={15} w={700} a="middle">
                {liczba(start)} zł
              </T>
            )}
            <T x={rx} y={(Y(start) + yB) / 2 + 6} fs={15} c={P.x}>
              na start
            </T>
          </g>
        )}
        {/* klocki z kolejnych miesięcy */}
        {bloki.map((i) => {
          const y0 = Y(start + (i + 1) * odk);
          const h = Y(start + i * odk) - y0;
          return (
            <g key={i}>
              <rect x={sx + 3} y={y0 + 1} width={sw - 6} height={Math.max(0.8, h - 2)} rx={4} fill={P.accent} fillOpacity={i % 2 ? 0.62 : 0.85} />
              {h >= 20 && (
                <T x={sx + sw / 2} y={y0 + h / 2 + 5} fs={14} c={DARK} w={700} a="middle">
                  {liczba(odk)} zł
                </T>
              )}
              {(h >= 17 || i === miesiac - 1) && (
                <T x={rx} y={y0 + h / 2 + 5} fs={15} c={P.muted}>
                  {i + 1}. mies.
                </T>
              )}
            </g>
          );
        })}
        {ring("skarbonka", sx, Math.min(yCel, Y(zebrane)), sw, yB - Math.min(yCel, Y(zebrane)))}
      </SvgPart>

      {/* brakująca część słoika */}
      <SvgPart id="brakuje" anchor={[sx - 4, (yCel + Y(Math.min(zebrane, cel))) / 2]}>
        {zebrane < cel && (
          <g>
            <rect x={sx + 3} y={yCel + 2} width={sw - 6} height={Math.max(0, Y(zebrane) - yCel - 4)} rx={4} fill="none" stroke={P.muted} strokeWidth={1.5} strokeDasharray="5 4" />
            {Y(zebrane) - yCel >= 46 && (
              <g>
                <T x={sx + sw / 2} y={(yCel + Y(zebrane)) / 2 - 3} fs={14} c={P.muted} a="middle">
                  brakuje
                </T>
                <T x={sx + sw / 2} y={(yCel + Y(zebrane)) / 2 + 16} fs={15} w={700} a="middle">
                  {liczba(cel - zebrane)} zł
                </T>
              </g>
            )}
          </g>
        )}
        {ring("brakuje", sx, yCel, sw, Math.max(0, Y(Math.min(zebrane, cel)) - yCel))}
      </SvgPart>

      {/* kreska celu */}
      <SvgPart id="cel" anchor={[sx + sw + 8, yCel - 16]}>
        <line x1={sx - 14} x2={sx + sw + 8} y1={yCel} y2={yCel} stroke={P.text} strokeWidth={2.5} strokeDasharray="7 5" />
        <T x={rx} y={yCel + 6} fs={fsL} w={700}>
          cel {zl(cel)}
        </T>
        {zebrane >= cel && odk > 0 && (
          <T x={sx + sw / 2} y={Math.min(yCel, Y(zebrane)) - 10} fs={15} c={P.accent} w={700} a="middle">
            cel osiągnięty
          </T>
        )}
      </SvgPart>

      <line x1={12} x2={W - 12} y1={yB + 1} y2={yB + 1} stroke={P.faint} strokeWidth={1.5} />

      <SvgPart id="rachunek" anchor={[W - 30, 352]}>
        <Linia parts={lin1} x={22} y={360} fs={18} maxW={W - 44} />
        <Linia parts={lin2} x={22} y={390} fs={18} maxW={W - 44} />
        <Linia parts={lin3} x={22} y={422} fs={18} maxW={W - 44} />
      </SvgPart>
    </g>
  );
}

/* ───────────────────────── tryb „kantor” ───────────────────────── */

type Kurs = { kod: string; nazwa: string; kupno: number; sprzedaz: number };
const NAZWY: Record<string, string> = { EUR: "1 euro", USD: "1 dolar", CZK: "1 korona" };

function parseKursy(s: string): Kurs[] {
  const out: Kurs[] = [];
  for (const kawalek of s.split(";")) {
    const [kod, a, b] = kawalek.trim().split(/\s+/);
    if (!kod) continue;
    const kupno = num(a, NaN);
    const sprzedaz = num(b, NaN);
    if (!Number.isFinite(kupno) || !Number.isFinite(sprzedaz)) continue;
    out.push({ kod, nazwa: NAZWY[kod] ?? `1 ${kod}`, kupno, sprzedaz });
  }
  return out;
}

/** Wygodna porcja waluty do powtarzania: 10 EUR, 100 CZK… (2–10 porcji w całej kwocie). */
function porcja(A: number): number {
  if (A <= 0) return 1;
  const calk = (c: number) => Math.abs(A / c - Math.round(A / c)) < 1e-9;
  for (const c of [1000, 100, 10, 1]) if (calk(c) && A / c >= 2 && A / c <= 10) return c;
  for (const c of [5000, 2500, 2000, 500, 250, 200, 50, 25, 20, 5, 2]) if (calk(c) && A / c >= 2 && A / c <= 10) return c;
  return 10 ** Math.max(0, Math.floor(Math.log10(A)));
}

/** Kurs z dwoma miejscami po przecinku („4,30 zł”, „0,18 zł”). */
const kurs2 = (v: number) => `${v.toFixed(2).replace(".", ",")} zł`;

function Kantor({ W }: { W: number }) {
  const scene = useScene();
  const kursy = parseKursy(String(useSceneValue("kursy", "EUR 4.20 4.30; USD 3.90 4.00; CZK 0.16 0.18")));
  const kod = String(useSceneValue("waluta", "EUR"));
  const kierunek = String(useSceneValue("kierunek", "wyjazd"));
  const znam = String(useSceneValue("znam", "waluta"));
  const ilosc = Math.max(0, num(useSceneValue("ilosc", 50), 50));
  const ukryj = !!useSceneValue("ukryj", false);
  const sel = scene.active ?? scene.focus;
  const narrow = W < 640;

  const kw = kursy.find((k) => k.kod === kod) ?? kursy[0] ?? { kod: "EUR", nazwa: "1 euro", kupno: 4.2, sprzedaz: 4.3 };
  const spread = kierunek === "spread";
  const kurs = kierunek === "powrot" ? kw.kupno : kw.sprzedaz;
  const zWaluty = spread || znam !== "zlote";
  const A = zWaluty ? ilosc : kurs > 0 ? ilosc / kurs : 0; // ile waluty
  const Z = A * kurs; // ile złotych
  const c = porcja(A);
  const pelne = Math.floor(A / c + 1e-9);

  /* ── tablica kursów ── */
  const tx0 = 16;
  const tx1 = W - 16;
  const c1 = narrow ? 132 : 200;
  const cw = (tx1 - tx0 - c1) / 2;
  const ty = 12;
  const hh = 46;
  const rh = 31;
  const colX = (i: 0 | 1) => tx0 + c1 + i * cw;
  // w pytaniu („ukryj”) nie podpowiadamy kolumny
  const kolKupno = !ukryj && (kierunek === "powrot" || spread);
  const kolSprz = !ukryj && (kierunek === "wyjazd" || spread);
  const rowY = (i: number) => ty + hh + i * rh;
  const ri = Math.max(0, kursy.findIndex((k) => k.kod === kw.kod));
  const tableB = rowY(kursy.length);

  /* ── Ty ⇄ kantor ── */
  const fy = tableB + 34;
  const opis = ukryj
    ? kierunek === "powrot"
      ? `oddajesz ${kw.kod} po powrocie – który kurs?`
      : spread
        ? `kupujesz i od razu oddajesz ${kw.kod}`
        : `kupujesz ${kw.kod} przed wyjazdem – który kurs?`
    : spread
    ? `kupujesz po ${kurs2(kw.sprzedaz)}, oddajesz po ${kurs2(kw.kupno)}`
    : kierunek === "powrot"
      ? `kantor KUPUJE od Ciebie ${kw.kod} → kurs kupna ${kurs2(kurs)}`
      : `kantor SPRZEDAJE Ci ${kw.kod} → kurs sprzedaży ${kurs2(kurs)}`;

  /* ── podwójna oś ── */
  const ax0 = spread ? (narrow ? 100 : 108) : narrow ? 64 : 84;
  const ax1 = W - 26;
  const L = ax1 - ax0;
  const yW = spread ? 232 : 270; // oś waluty
  const yZ = spread ? 292 : 334; // oś złotych (sprzedaż)
  const yZ2 = 348; // druga oś złotych (kupno) w trybie spread
  const X = (a: number) => ax0 + (A > 0 ? (a / A) * L : 0);
  const step = L / Math.max(1, A / c);
  const co = step >= (narrow ? 58 : 50) ? 1 : step >= 30 ? 2 : Math.ceil(64 / Math.max(1, step));
  // w pytaniu bez porcji – liczba porcji zdradzałaby wynik
  const ticks = Array.from({ length: pelne + 1 }, (_, i) => i).filter((i) => !ukryj || i === 0 || Math.abs(i * c - A) < 1e-9);
  const nieznana = zWaluty ? "zlote" : "waluta";
  const q = (s: string, ktora: "waluta" | "zlote") => (ukryj && ktora === nieznana ? "?" : s);

  const wynikZ = zl(Z);
  const wynikA = `${liczba(A, 2)} ${kw.kod}`;
  const rach: Kaw[] = ukryj && !spread
    ? [{ s: zWaluty ? `${liczba(A, 2)} ${kw.kod} → ? zł` : `${zl(Z)} → ? ${kw.kod}`, c: P.text }]
    : spread
    ? [
        { s: `${liczba(A)} · ${kurs2(kw.sprzedaz)} = ` },
        { s: q(zl(A * kw.sprzedaz), "zlote"), c: P.y },
        { s: "  ·  ", c: P.dim },
        { s: `${liczba(A)} · ${kurs2(kw.kupno)} = ` },
        { s: q(zl(A * kw.kupno), "zlote"), c: P.y },
      ]
    : zWaluty
      ? [{ s: `${liczba(A, 2)} ${kw.kod} · ${kurs2(kurs)} = ` }, { s: q(wynikZ, "zlote"), c: P.accent }]
      : [{ s: `${zl(Z)} : ${kurs2(kurs)} = ` }, { s: q(wynikA, "waluta"), c: P.accent }];
  const rach2 = ukryj && !spread
    ? "mnożysz czy dzielisz – i przez który kurs?"
    : spread
    ? ukryj
      ? "Ile złotych zostaje w kantorze?"
      : `różnica ${zl(A * (kw.sprzedaz - kw.kupno))} zostaje w kantorze`
    : zWaluty
      ? "znasz walutę, szukasz złotych → mnożysz przez kurs"
      : "znasz złote, szukasz waluty → dzielisz przez kurs";

  const ring = (id: string, x: number, y: number, w: number, h: number) =>
    sel === id ? <rect x={x - 3} y={y - 3} width={w + 6} height={h + 6} rx={8} fill="none" stroke={P.text} strokeWidth={2.4} pointerEvents="none" /> : null;

  const zlLine = (y: number, kursL: number, kolor: string, podpis: string, idx: number) => {
    const zMax = A * kursL;
    const x2 = spread ? ax0 + (L * kursL) / kw.sprzedaz : ax1;
    return (
      <g key={idx}>
        <T x={ax0 - 10} y={y + 6} fs={16} c={kolor} w={700} a="end">
          {podpis}
        </T>
        <line x1={ax0} x2={x2} y1={y} y2={y} stroke={kolor} strokeWidth={3} strokeLinecap="round" />
        {ticks.map((i) => {
          const xx = ax0 + ((x2 - ax0) * Math.min(i * c, A)) / Math.max(A, 1e-9);
          const last = i * c >= A - 1e-9;
          const show = i === 0 || last || (i % co === 0 && x2 - xx > 72);
          return (
            <g key={i}>
              <line x1={xx} x2={xx} y1={y - 6} y2={y + 6} stroke={kolor} strokeWidth={last ? 3 : 1.6} />
              {show && (
                <T x={xx} y={y + 25} fs={last ? 16 : 14} c={last ? P.text : P.muted} w={last ? 700 : 500} a={last && !spread ? "end" : "middle"}>
                  {last ? q(zl(zMax), "zlote") : ukryj && nieznana === "zlote" && i > 0 ? "" : liczba(i * c * kursL, 2)}
                </T>
              )}
            </g>
          );
        })}
        {A - pelne * c > 1e-9 && (
          <g>
            <line x1={x2} x2={x2} y1={y - 6} y2={y + 6} stroke={kolor} strokeWidth={3} />
            <T x={x2} y={y + 25} fs={16} w={700} a={spread ? "middle" : "end"}>
              {q(zl(zMax), "zlote")}
            </T>
          </g>
        )}
      </g>
    );
  };

  return (
    <g>
      {/* tablica kursów */}
      <SvgPart id="tablica" anchor={[tx0 + 12, ty + 12]}>
        <rect x={tx0} y={ty} width={tx1 - tx0} height={tableB - ty + 4} rx={10} fill="rgba(242,241,248,0.04)" stroke={P.faint} />
        <T x={tx0 + 14} y={ty + 28} fs={16} c={P.muted} w={600}>
          waluta
        </T>
        {kursy.map((k, i) => (
          <g key={k.kod}>
            {i === ri && <rect x={tx0 + 3} y={rowY(i) + 2} width={tx1 - tx0 - 6} height={rh - 4} rx={6} fill={P.x} fillOpacity={0.12} />}
            <line x1={tx0 + 8} x2={tx1 - 8} y1={rowY(i)} y2={rowY(i)} stroke={P.faint} />
            <T x={tx0 + 14} y={rowY(i) + 21} fs={17} c={i === ri ? P.x : P.text} w={i === ri ? 700 : 500}>
              {narrow ? k.kod : `${k.nazwa} (${k.kod})`}
            </T>
            <T x={colX(0) + cw / 2} y={rowY(i) + 21} fs={17} c={i === ri && kolKupno ? P.text : P.muted} w={i === ri && kolKupno ? 700 : 500} a="middle">
              {kurs2(k.kupno)}
            </T>
            <T x={colX(1) + cw / 2} y={rowY(i) + 21} fs={17} c={i === ri && kolSprz ? P.text : P.muted} w={i === ri && kolSprz ? 700 : 500} a="middle">
              {kurs2(k.sprzedaz)}
            </T>
          </g>
        ))}
      </SvgPart>
      <SvgPart id="kupno" anchor={[colX(0) + cw - 10, ty + 10]}>
        <T x={colX(0) + cw / 2} y={ty + 22} fs={16} c={kolKupno ? P.accent : P.text} w={700} a="middle">
          KUPNO
        </T>
        <T x={colX(0) + cw / 2} y={ty + 40} fs={14} c={P.muted} a="middle">
          kantor kupuje
        </T>
        {kolKupno && <rect x={colX(0) + 6} y={rowY(ri) + 1} width={cw - 12} height={rh - 2} rx={6} fill="none" stroke={P.accent} strokeWidth={2.4} />}
        {ring("kupno", colX(0) + 2, ty + 2, cw - 4, tableB - ty)}
      </SvgPart>
      <SvgPart id="sprzedaz" anchor={[colX(1) + cw - 10, ty + 10]}>
        <T x={colX(1) + cw / 2} y={ty + 22} fs={16} c={kolSprz ? P.accent : P.text} w={700} a="middle">
          SPRZEDAŻ
        </T>
        <T x={colX(1) + cw / 2} y={ty + 40} fs={14} c={P.muted} a="middle">
          kantor sprzedaje
        </T>
        {kolSprz && <rect x={colX(1) + 6} y={rowY(ri) + 1} width={cw - 12} height={rh - 2} rx={6} fill="none" stroke={P.accent} strokeWidth={2.4} />}
        {ring("sprzedaz", colX(1) + 2, ty + 2, cw - 4, tableB - ty)}
      </SvgPart>

      {/* kto komu sprzedaje */}
      <SvgPart id="kierunek" anchor={[W - 28, fy - 14]}>
        <T x={W / 2} y={fy} fs={fit(opis, W - 40, 17)} c={P.text} w={600} a="middle">
          {opis}
        </T>
        {!spread && (
          <g>
            <T x={ax0 - 30} y={fy + 38} fs={15} c={P.muted} a="middle">
              Ty
            </T>
            <T x={ax1 - 6} y={fy + 38} fs={15} c={P.muted} a="end">
              kantor
            </T>
            {/* złote płyną od Ciebie przy zakupie waluty, do Ciebie – przy sprzedaży */}
            {(() => {
              const xa = ax0 - 6;
              const xb = ax1 - 66;
              const doKantoru = kierunek !== "powrot";
              const y1 = fy + 26;
              const y2 = fy + 46;
              const strz = (y: number, wPrawo: boolean, kolor: string, napis: string) => (
                <g>
                  <line x1={xa} x2={xb} y1={y} y2={y} stroke={kolor} strokeWidth={2.2} />
                  <path d={wPrawo ? `M${xb + 8},${y} l-11,-5 v10 z` : `M${xa - 8},${y} l11,-5 v10 z`} fill={kolor} />
                  <T x={(xa + xb) / 2} y={y - 5} fs={14} c={kolor} w={600} a="middle">
                    {napis}
                  </T>
                </g>
              );
              return (
                <g>
                  {strz(y1, doKantoru, P.y, "złote")}
                  {strz(y2 + 6, !doKantoru, P.x, kw.kod)}
                </g>
              );
            })()}
          </g>
        )}
      </SvgPart>

      {/* oś waluty */}
      <SvgPart id="os-waluty" anchor={[ax0 - 30, yW - 18]}>
        <T x={ax0 - 10} y={yW + 6} fs={16} c={P.x} w={700} a="end">
          {kw.kod}
        </T>
        <line x1={ax0} x2={ax1} y1={yW} y2={yW} stroke={P.x} strokeWidth={3} strokeLinecap="round" />
        {ticks.map((i) => {
          const xx = X(Math.min(i * c, A));
          const last = i * c >= A - 1e-9;
          const show = i === 0 || last || (i % co === 0 && ax1 - xx > 80);
          return (
            <g key={i}>
              <line x1={xx} x2={xx} y1={yW - 6} y2={yW + 6} stroke={P.x} strokeWidth={last ? 3 : 1.6} />
              {show && (
                <T x={xx} y={yW - 12} fs={last ? 16 : 14} c={last ? P.text : P.muted} w={last ? 700 : 500} a={last ? "end" : "middle"}>
                  {last ? q(wynikA, "waluta") : ukryj && nieznana === "waluta" && i > 0 ? "" : liczba(i * c, 2)}
                </T>
              )}
            </g>
          );
        })}
        {A - pelne * c > 1e-9 && (
          <g>
            <line x1={ax1} x2={ax1} y1={yW - 6} y2={yW + 6} stroke={P.x} strokeWidth={3} />
            <T x={ax1} y={yW - 12} fs={16} w={700} a="end">
              {q(wynikA, "waluta")}
            </T>
          </g>
        )}
      </SvgPart>

      {/* oś złotych (dwie w trybie spread) */}
      <SvgPart id="os-zlotych" anchor={[ax0 - 30, yZ + 22]}>
        {zlLine(yZ, spread ? kw.sprzedaz : kurs, P.y, spread ? "płacisz" : "zł", 0)}
        {spread && zlLine(yZ2, kw.kupno, P.y, "dostajesz", 1)}
      </SvgPart>

      {/* pierwsza porcja: c waluty ↔ c · kurs złotych */}
      <SvgPart id="porcja" anchor={[X(Math.min(c, A)) + 14, (yW + yZ) / 2]}>
        {A > 0 && !ukryj && (
          <g>
            <path
              d={`M${ax0},${yW + 4} L${X(Math.min(c, A))},${yW + 4} L${spread ? ax0 + (L * Math.min(c, A)) / A : X(Math.min(c, A))},${yZ - 4} L${ax0},${yZ - 4} Z`}
              fill={P.accent}
              fillOpacity={0.22}
              stroke={P.accent}
              strokeWidth={1.5}
            />
            {(() => {
              const napis = `${liczba(Math.min(c, A), 2)} ${kw.kod} ↔ ${zl(Math.min(c, A) * (spread ? kw.sprzedaz : kurs))}`;
              const xl = X(Math.min(c, A)) + 10;
              const prawo = W - 20 - xl > napis.length * 8;
              return (
                <T x={prawo ? xl : ax0 + 6} y={(yW + yZ) / 2 + 6} fs={15} c={P.accent} w={700} a="start">
                  {napis}
                </T>
              );
            })()}
          </g>
        )}
      </SvgPart>

      {/* różnica kupna i sprzedaży */}
      <SvgPart id="spread" anchor={[ax0 + (L * kw.kupno) / kw.sprzedaz + 10, yZ2 - 22]}>
        {spread && A > 0 && (
          <g>
            <rect x={ax0 + (L * kw.kupno) / kw.sprzedaz} y={yZ2 - 8} width={L - (L * kw.kupno) / kw.sprzedaz} height={16} rx={4} fill={P.warn} fillOpacity={0.35} stroke={P.warn} strokeWidth={1.5} />
            <line x1={ax1} x2={ax1} y1={yZ + 6} y2={yZ2 - 8} stroke={P.warn} strokeDasharray="3 4" />
          </g>
        )}
      </SvgPart>

      <SvgPart id="rachunek" anchor={[W - 30, 392]}>
        <Linia parts={rach} x={W / 2} y={spread ? 402 : 398} fs={19} maxW={W - 36} a="middle" />
        <T x={W / 2} y={spread ? 428 : 426} fs={fit(rach2, W - 36, 16)} c={P.muted} a="middle">
          {rach2}
        </T>
      </SvgPart>
    </g>
  );
}

/* ───────────────────────── tryb „jednostkowa” ───────────────────────── */

type Oferta = { il: number; cena: number; nazwa: string };

function parseOferty(s: string): Oferta[] {
  return s
    .split(";")
    .map((k) => k.split("|").map((x) => x.trim()))
    .filter((f) => f.length >= 2)
    .map(([a, b, n]) => ({ il: num(a, 0), cena: num(b, 0), nazwa: n ?? "" }))
    .filter((o) => o.il > 0 && o.cena > 0)
    .slice(0, 4);
}

function Jednostkowa({ W }: { W: number }) {
  const scene = useScene();
  const oferty = parseOferty(String(useSceneValue("oferty", "250|6.5|małe; 500|12|duże; 750|18.75|XXL")));
  const jedn = String(useSceneValue("jedn", "kg"));
  const przelicz = !!useSceneValue("przelicz", false);
  const ukryj = !!useSceneValue("ukryj", false);
  const sel = scene.active ?? scene.focus;
  const narrow = W < 640;

  const szt = jedn === "szt";
  const base = szt ? 1 : 1000;
  const miaraTxt = szt ? "1 szt." : jedn === "l" ? "1 l" : "1 kg";
  const ilTxt = (v: number) => (szt ? `${liczba(v)} szt.` : jedn === "l" ? `${liczba(v / 1000, 3)} l` : v >= 1000 ? `${liczba(v / 1000, 3)} kg` : `${liczba(v)} g`);
  const naJedn = jedn === "l" ? "zł/l" : szt ? "zł/szt." : "zł/kg";

  const n = Math.max(1, oferty.length);
  const amax = Math.max(base, ...oferty.map((o) => o.il));
  const resW = narrow ? 112 : 160;
  const x0 = 20;
  const x1 = W - resW - 18;
  const X = (v: number) => x0 + ((x1 - x0) * v) / amax;
  const top = 10;
  const rowH = (H - 52 - top) / n;
  const barH = Math.min(40, rowH * 0.34);

  const ceny = oferty.map((o) => (o.cena * base) / o.il);
  const minC = Math.min(...ceny);
  const pokaz = przelicz && !ukryj;
  // ramka sięga końca paska (kg, l bez większych paczek) – rachunek pod paskiem z lewej; inaczej obok ramki albo niżej
  const ramkaDoKonca = X(base) > x1 - 30;
  const r2Prawo = !ramkaDoKonca && x1 - X(base) - 34 >= 150;
  const r2Pos = ramkaDoKonca
    ? { x: x0, dy: 20, w: X(base) - x0 - 46 }
    : r2Prawo
      ? { x: X(base) + 34, dy: 20, w: x1 - X(base) - 34 + resW - 60 }
      : { x: x0, dy: 40, w: x1 - x0 + resW - 20 };
  const r1Widac = rowH >= (r2Pos.dy > 20 ? 140 : 112);

  const rows = oferty.map((o, idx) => {
    const y = top + idx * rowH;
    const yBar = y + 30;
    const piece = szt ? 1 : gcd(Math.round(o.il), base) || base;
    const nPack = Math.round(o.il / piece); // kawałków w paczce
    const nBase = Math.round(base / piece); // kawałków w 1 kg
    const pc = o.cena / nPack; // cena kawałka
    const pw = X(piece) - x0;
    const packs = Math.ceil(nBase / nPack);
    const total = Math.min(packs * nPack, Math.ceil((amax + 1e-9) / piece));
    const najt = Math.abs(ceny[idx]! - minC) < 1e-9;
    const kawTxt = szt ? "1 szt." : ilTxt(piece);
    const opak = nBase === 1 ? "opakowanie" : nBase >= 2 && nBase <= 4 ? "opakowania" : "opakowań";
    let r1: string;
    let r2: string;
    if (szt) {
      r2 = o.il === 1 ? "cena jednej sztuki" : `${zl(o.cena)} : ${nPack} = ${zl(pc)} za 1 szt.`;
      r1 = "";
    } else if (piece === o.il) {
      r2 = `${miaraTxt} to ${nBase} ${opak}`;
      r1 = `${nBase} · ${zl(o.cena)} = ${zl(ceny[idx]!)}`;
    } else {
      r2 = `${zl(o.cena)} : ${nPack} = ${zl(pc)} za ${kawTxt}`;
      r1 = `${nBase} · ${zl(pc)} = ${zl(ceny[idx]!)} za ${miaraTxt}`;
    }
    return { o, idx, y, yBar, piece, nPack, nBase, pc, pw, total, najt, r1, r2 };
  });

  const best = rows.filter((r) => r.najt).map((r) => r.o.nazwa || ilTxt(r.o.il));
  const werdykt = pokaz ? `najtaniej: ${best.join(" i ")} – ${zl(minC)} za ${miaraTxt}` : przelicz ? `Ile kosztuje ${miaraTxt} w każdej ofercie?` : `Same ceny paczek nic nie mówią – przelicz na ${miaraTxt}`;
  const first = rows[0];
  const ciety = rows.find((r) => r.piece < r.o.il) ?? first;

  return (
    <g>
      {rows.map((r) => (
        <g key={r.idx}>
          <T x={x0} y={r.y + 20} fs={fit(`${r.o.nazwa} · ${ilTxt(r.o.il)} za ${zl(r.o.cena)}`, x1 - x0 + resW - 10, 17)} w={600}>
            {r.o.nazwa ? `${r.o.nazwa} · ` : ""}
            <tspan fill={P.x}>{ilTxt(r.o.il)}</tspan> za {zl(r.o.cena)}
          </T>
          <rect x={x0} y={r.yBar} width={x1 - x0} height={barH} rx={6} fill="rgba(242,241,248,0.04)" stroke={P.faint} />
          {/* paczka albo kawałki paczek */}
          {!przelicz ? (
            <rect x={x0 + 1} y={r.yBar + 1} width={Math.max(2, X(r.o.il) - x0 - 2)} height={barH - 2} rx={5} fill={P.x} fillOpacity={0.45} stroke={P.x} strokeWidth={1.5} />
          ) : (
            Array.from({ length: r.total }, (_, i) => {
              const inside = i < r.nBase;
              const xx = x0 + i * r.pw;
              const w = Math.min(r.pw, x1 - xx);
              if (w <= 0) return null;
              const granica = i % r.nPack === 0 && i > 0;
              return (
                <g key={i}>
                  <rect x={xx + 1} y={r.yBar + 1} width={Math.max(0.8, w - (r.pw > 6 ? 2 : 0.5))} height={barH - 2} rx={r.pw > 12 ? 4 : 1} fill={inside ? P.accent : P.x} fillOpacity={inside ? (i % 2 ? 0.55 : 0.8) : 0.22} />
                  {granica && <line x1={xx} x2={xx} y1={r.yBar - 5} y2={r.yBar + barH + 5} stroke={P.x} strokeWidth={2.5} />}
                  {w >= 52 && !ukryj && (
                    <T x={xx + w / 2} y={r.yBar + barH / 2 + 5} fs={14} c={inside ? DARK : P.muted} w={700} a="middle">
                      {zl(r.pc).replace(" zł", "")}
                    </T>
                  )}
                </g>
              );
            })
          )}
          {!przelicz && X(r.o.il) - x0 >= 70 && (
            <T x={(x0 + X(r.o.il)) / 2} y={r.yBar + barH / 2 + 6} fs={15} w={700} a="middle">
              {zl(r.o.cena)}
            </T>
          )}
          {/* ramka 1 kg */}
          <rect x={x0 - 1} y={r.yBar - 3} width={X(base) - x0 + 2} height={barH + 6} rx={7} fill="none" stroke={P.text} strokeWidth={2.2} />
          <T x={X(base) - 4} y={r.yBar + barH + 20} fs={14} c={P.text} w={700} a={ramkaDoKonca ? "end" : "middle"}>
            {miaraTxt}
          </T>
          {przelicz && !ukryj && (
            <g>
              <T x={r2Pos.x} y={r.yBar + barH + r2Pos.dy} fs={fit(r.r2, r2Pos.w, 16, 14)} c={P.muted}>
                {r.r2}
              </T>
              {r1Widac && r.r1 && (
                <T x={x0} y={r.yBar + barH + r2Pos.dy + 20} fs={fit(r.r1, x1 - x0 + resW - 20, 16, 14)} c={P.text} w={600}>
                  {r.r1}
                </T>
              )}
            </g>
          )}
          {/* wynik w prawej kolumnie */}
          <T x={W - 16} y={r.yBar + barH / 2 + 7} fs={narrow ? 18 : 20} c={pokaz ? (r.najt ? P.accent : P.text) : P.dim} w={700} a="end">
            {pokaz ? zl(ceny[r.idx]!).replace(" zł", "") : "?"}
          </T>
          <T x={W - 16} y={r.yBar + barH / 2 + 26} fs={14} c={P.muted} a="end">
            {naJedn}
          </T>
        </g>
      ))}

      {first && (
        <>
          <SvgPart id="opakowanie" anchor={[Math.min(X(first.o.il), x1) - 10, first.yBar - 8]}>
            <rect x={x0} y={first.yBar} width={Math.max(4, X(first.o.il) - x0)} height={barH} fill="transparent" />
            {sel === "opakowanie" && <rect x={x0 - 4} y={first.yBar - 4} width={X(first.o.il) - x0 + 8} height={barH + 8} rx={8} fill="none" stroke={P.text} strokeWidth={2.4} />}
          </SvgPart>
          <SvgPart id="miara" anchor={[X(base) + 6, first.yBar + barH + 14]}>
            <rect x={X(base) - 18} y={first.yBar + barH + 4} width={36} height={22} fill="transparent" />
          </SvgPart>
          {ciety && (
            <SvgPart id="kawalek" anchor={[x0 + ciety.pw / 2, ciety.yBar + barH + 8]}>
              {przelicz && <rect x={x0} y={ciety.yBar} width={Math.max(4, ciety.pw)} height={barH} fill="transparent" />}
              {sel === "kawalek" && przelicz && <rect x={x0 - 3} y={ciety.yBar - 3} width={ciety.pw + 6} height={barH + 6} rx={6} fill="none" stroke={P.text} strokeWidth={2.4} />}
            </SvgPart>
          )}
          <SvgPart id="cena-jednostkowa" anchor={[W - resW + 6, first.yBar - 6]}>
            <rect x={W - resW} y={first.yBar - 6} width={resW - 10} height={barH + 36} fill="transparent" />
            {sel === "cena-jednostkowa" &&
              rows.map((r) => <rect key={r.idx} x={W - resW + 4} y={r.yBar - 4} width={resW - 16} height={barH + 34} rx={8} fill="none" stroke={P.text} strokeWidth={2} />)}
          </SvgPart>
        </>
      )}

      <SvgPart id="werdykt" anchor={[W - 24, H - 30]}>
        <T x={W / 2} y={H - 16} fs={fit(werdykt, W - 30, 18)} c={pokaz ? P.accent : P.muted} w={700} a="middle">
          {werdykt}
        </T>
      </SvgPart>
    </g>
  );
}

/* ───────────────────────── tryb „wycieczka” ───────────────────────── */

type Poz = { id: string; nazwa: string; staly: boolean; kw: number };
const WARIANTY: Record<"A" | "B", { tytul: string; poz: Poz[] }> = {
  A: {
    tytul: "A: autokar + park linowy",
    poz: [
      { id: "transport", nazwa: "autokar", staly: true, kw: 1440 },
      { id: "bilety", nazwa: "park linowy", staly: false, kw: 45 },
      { id: "obiad", nazwa: "obiad", staly: false, kw: 30 },
      { id: "nnw", nazwa: "NNW", staly: false, kw: 5 },
    ],
  },
  B: {
    tytul: "B: pociąg + centrum nauki",
    poz: [
      { id: "transport", nazwa: "pociąg", staly: false, kw: 35 },
      { id: "bilety", nazwa: "bilety", staly: false, kw: 30 },
      { id: "bilety", nazwa: "warsztaty", staly: true, kw: 240 },
      { id: "obiad", nazwa: "obiad", staly: false, kw: 30 },
      { id: "nnw", nazwa: "NNW", staly: false, kw: 5 },
    ],
  },
};

function Wycieczka({ W }: { W: number }) {
  const scene = useScene();
  const n = Math.max(1, Math.round(num(useSceneValue("uczniowie", 24), 24)));
  const wariant = String(useSceneValue("wariant", "A")) === "B" ? "B" : "A";
  const limit = num(useSceneValue("limit", 130), 130);
  const sel = scene.active ?? scene.focus;
  const narrow = W < 640;
  const kres = `kr-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  const naOsobe = (p: Poz) => (p.staly ? p.kw / n : p.kw);
  const licz = (k: "A" | "B") => {
    const baza = WARIANTY[k].poz.reduce((s, p) => s + naOsobe(p), 0);
    return { baza, rez: baza * 0.1, razem: baza * 1.1 };
  };
  const sumy = { A: licz("A"), B: licz("B") };

  const x0 = 20;
  const x1 = W - (narrow ? 76 : 96);
  const maxV = Math.max(230, sumy.A.razem * 1.04, sumy.B.razem * 1.04, limit * 1.1);
  const X = (v: number) => x0 + ((x1 - x0) * v) / maxV;
  const bh = 42;
  const ys = { A: 62, B: 150 } as const;

  const bar = (k: "A" | "B") => {
    const y = ys[k];
    let acc = 0;
    const segs = WARIANTY[k].poz.map((p, i) => {
      const v = naOsobe(p);
      const a = acc;
      acc += v;
      return { ...p, v, a, i };
    });
    const rez = { a: acc, v: sumy[k].rez };
    const s = sumy[k];
    const over = s.razem > limit + 1e-9;
    return { k, y, segs, rez, s, over };
  };
  const bars = [bar("A"), bar("B")];

  const ring = (x: number, y: number, w: number, h: number) => <rect x={x - 3} y={y - 3} width={w + 6} height={h + 6} rx={6} fill="none" stroke={P.text} strokeWidth={2.4} pointerEvents="none" />;

  const czesc = (id: string) =>
    bars.flatMap((b) =>
      b.segs
        .filter((sg) => sg.id === id)
        .map((sg) => {
          const xa = X(sg.a);
          const w = X(sg.a + sg.v) - xa;
          return (
            <g key={`${b.k}${sg.i}`}>
              <rect x={xa + 0.5} y={b.y} width={Math.max(0.8, w - 1.5)} height={bh} rx={3} fill={sg.staly ? `url(#${kres})` : P.x} fillOpacity={sg.staly ? 1 : sg.i % 2 ? 0.45 : 0.7} />
              {w >= 40 && (
                <T x={xa + w / 2} y={b.y + bh / 2 + 6} fs={15} c={sg.staly ? P.text : DARK} w={700} a="middle">
                  {liczba(sg.v, 1)}
                </T>
              )}
              {sel === id && ring(xa, b.y, w, bh)}
            </g>
          );
        }),
    );

  /* rozliczenie wybranego wariantu */
  const wb = bars.find((b) => b.k === wariant)!;
  const pozycje: Kaw[] = wb.segs.map((sg) =>
    sg.staly ? { s: `${sg.nazwa} ${liczba(sg.kw)} : ${n} = ${przybl(sg.v)}`, c: P.y } : { s: `${sg.nazwa} ${liczba(sg.v)}`, c: P.x },
  );
  const zlacz = (arr: Kaw[], pierwszy: boolean): Kaw[] => arr.flatMap((p, i) => (i || !pierwszy ? [{ s: " + ", c: P.dim }, p] : [p]));
  const dl = pozycje.reduce((s, p) => s + p.s.length + 3, 0);
  const dlugie = dl * 0.56 * 17 > W - 48;
  const pol = Math.ceil(pozycje.length / 2);
  const liniePoz = dlugie ? [zlacz(pozycje.slice(0, pol), true), zlacz(pozycje.slice(pol), false)] : [zlacz(pozycje, true)];
  const linieOut: Kaw[][] = [
    [{ s: narrow ? `Wariant ${wariant} – ${n} uczniów` : `Wariant ${WARIANTY[wariant].tytul} – ${n} uczniów`, c: P.text }],
    ...liniePoz,
    [
      { s: "razem ", c: P.muted },
      { s: zl(wb.s.baza) },
      { s: narrow ? " + rezerwa " : " + rezerwa 10% ", c: P.muted },
      { s: zl(wb.s.rez) },
      { s: " = ", c: P.muted },
      { s: zl(wb.s.razem), c: wb.over ? P.warn : P.accent },
      ...(narrow ? [] : [{ s: " na ucznia", c: P.muted }]),
    ],
    [
      { s: "cała klasa: ", c: P.muted },
      { s: `${n} · ${zl(wb.s.razem)} = ` },
      { s: zl(wb.s.razem * n), c: P.text },
    ],
    [{ s: wb.over ? `ponad limit o ${zl(wb.s.razem - limit)} na ucznia` : `w limicie ${zl(limit)} na ucznia`, c: wb.over ? P.warn : P.accent }],
  ];

  return (
    <g>
      <defs>
        <Kreski id={kres} color={P.y} />
      </defs>
      <T x={x0} y={28} fs={17} c={P.muted} w={600}>
        koszt na 1 ucznia ({n} uczniów)
      </T>

      {bars.map((b) => (
        <g key={b.k}>
          <T x={x0} y={b.y - 9} fs={fit(WARIANTY[b.k].tytul, x1 - x0, 16)} c={b.k === wariant ? P.text : P.muted} w={600}>
            {WARIANTY[b.k].tytul}
          </T>
          <rect x={x0} y={b.y} width={x1 - x0} height={bh} rx={6} fill="rgba(242,241,248,0.03)" stroke={P.faint} />
          <T x={X(b.s.razem) + 8 < X(limit) + 6 && X(b.s.razem) + 70 > X(limit) ? X(limit) + 8 : X(b.s.razem) + 8} y={b.y + bh / 2 + 7} fs={18} c={b.over ? P.warn : P.accent} w={700}>
            {zl(b.s.razem)}
          </T>
        </g>
      ))}
      <SvgPart id="transport" anchor={[X(bars[0]!.segs[0]!.v / 2), ys.A + bh + 12]}>
        {czesc("transport")}
      </SvgPart>
      <SvgPart id="bilety" anchor={[X(bars[1]!.segs[1]!.a + bars[1]!.segs[1]!.v / 2), ys.B - 18]}>
        {czesc("bilety")}
      </SvgPart>
      <SvgPart id="obiad" anchor={[X(bars[1]!.segs[3]!.a + 15), ys.B + bh + 12]}>
        {czesc("obiad")}
      </SvgPart>
      <SvgPart id="nnw" anchor={[X(bars[0]!.segs[3]!.a + 2.5), ys.A - 18]}>
        {czesc("nnw")}
      </SvgPart>
      <SvgPart id="rezerwa" anchor={[X(bars[0]!.rez.a + bars[0]!.rez.v / 2), ys.A + bh + 12]}>
        {bars.map((b) => {
          const xa = X(b.rez.a);
          const w = X(b.rez.a + b.rez.v) - xa;
          return (
            <g key={b.k}>
              <rect x={xa + 0.5} y={b.y + 1} width={Math.max(0.8, w - 1.5)} height={bh - 2} rx={3} fill={P.muted} fillOpacity={0.22} stroke={P.muted} strokeDasharray="3 3" />
              {w >= 34 && (
                <T x={xa + w / 2} y={b.y + bh / 2 + 6} fs={14} c={P.text} w={600} a="middle">
                  {liczba(b.rez.v, 1)}
                </T>
              )}
              {sel === "rezerwa" && ring(xa, b.y, w, bh)}
            </g>
          );
        })}
      </SvgPart>

      <SvgPart id="limit" anchor={[X(limit) + 14, 228]}>
        <line x1={X(limit)} x2={X(limit)} y1={40} y2={ys.B + bh + 10} stroke={P.warn} strokeWidth={2.2} strokeDasharray="6 5" />
        <T x={X(limit)} y={ys.B + bh + 30} fs={15} c={P.warn} w={700} a="middle">
          limit {zl(limit)}
        </T>
      </SvgPart>

      <SvgPart id="koszt-staly" anchor={[x0 + 34, 236]}>
        <rect x={x0} y={226} width={30} height={18} rx={3} fill={`url(#${kres})`} />
        <T x={x0 + 40} y={240} fs={narrow ? 15 : 16} c={P.y}>
          {narrow ? "koszt stały : liczba uczniów" : "koszt stały – dzielimy przez liczbę uczniów"}
        </T>
      </SvgPart>

      <SvgPart id="rozliczenie" anchor={[W - 26, 270]}>
        <rect x={12} y={258} width={W - 24} height={H - 266} rx={10} fill="rgba(242,241,248,0.03)" stroke={P.faint} />
        {linieOut.map((l, i) => (
          <Linia key={i} parts={l} x={24} y={284 + i * (linieOut.length > 5 ? 28 : 32)} fs={17} maxW={W - 48} w={i === 0 ? 700 : 600} />
        ))}
      </SvgPart>
    </g>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function BudzetIWaluty() {
  const tryb = String(useSceneValue("tryb", "cel"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 460, 920);
  const opis =
    tryb === "kantor" ? "Kantor: kurs kupna i sprzedaży" : tryb === "jednostkowa" ? "Cena jednostkowa opakowań" : tryb === "wycieczka" ? "Koszt wycieczki na jednego ucznia" : "Oszczędzanie na cel";
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      {tryb === "kantor" ? <Kantor W={W} /> : tryb === "jednostkowa" ? <Jednostkowa W={W} /> : tryb === "wycieczka" ? <Wycieczka W={W} /> : <Cel W={W} />}
    </SvgStage>
  );
}
