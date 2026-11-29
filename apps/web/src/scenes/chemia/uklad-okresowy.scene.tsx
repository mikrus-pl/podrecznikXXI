/**
 * Układ okresowy pierwiastków (SVG) – czysta, klikalna tablica: 18 grup, 7 okresów, lantanowce i aktynowce
 * w osobnych rzędach pod tablicą (należą do okresów 6 i 7).
 *
 * Co pokazuje:
 * - kliknięcie kratki → karta pierwiastka (symbol, polska nazwa, Z, masa atomowa, grupa, okres, elektrony walencyjne
 *   dla grup głównych, charakter, a w trybach trendów – elektroujemność albo promień),
 * - kliknięcie numeru grupy / okresu → podświetlenie kolumny / wiersza (oba naraz = „skrzyżowanie” do zadań „znajdź…”),
 * - tryby (`tryb`): "adres" (grupy i okresy), "charakter" (metale / niemetale / półmetale = metaloidy / gazy szlachetne,
 *   z linią schodkową), "wartosciowosc" (wartościowości z lekcji: gr. 1 → I, 2 → II, 13 → III, 17 → I; O, C, N, P, S),
 *   "elektroujemnosc" (mapa w skali Paulinga) i "promien" (kółka proporcjonalne do promienia atomowego);
 *   w trybach trendów podświetlona grupa albo okres daje słupki wartości (jak tabele w lekcji LO),
 * - ścieżka kolejności Z (`sciezka`) od wodoru do pierwiastka Z, z odtwarzaniem (`graj` przesuwa suwak Z).
 * Na wąskim płótnie (telefon) tablica jest mapką bez napisów (stuknięcie przesuwa „lupę”), pod nią powiększony
 * wycinek 6 kolumn × 2–3 wiersze z czytelnymi kratkami, a na dole karta / słupki / legenda.
 *
 * Elementy (`parts`): "grupy" (numery grup), "okresy" (numery okresów), "wodor", "metale", "niemetale", "polmetale",
 * "gazy-szlachetne", "lantanowce", "aktynowce", "schodki" (linia schodkowa; poza trybami „adres” i „wartościowość”),
 * "legenda", "kratka" (karta pierwiastka), "slupki" (słupki trendu).
 *
 * Stan (`controls` / `state` / `params`):
 * - `z` (0–118; 0 = nic) – wybrany pierwiastek; kliknięcie kratki ustawia `z`, więc **`z` musi być w `controls`**
 *   (suwak „Liczba atomowa Z”), żeby kroki mogły go dalej ustawiać,
 * - `tryb` – jak wyżej (domyślnie "adres"),
 * - `grupa` (0–18), `okres` (0–7) – podświetlenie; klik w numer zmienia je lokalnie (wraca do ustawień kroku przy
 *   zmianie kroku), więc nie muszą być w `controls`,
 * - `sciezka` (bool) – ścieżka Z od 1 do `z`; `graj` (bool, przełącznik w `controls`) – scena sama przesuwa `z` do 118,
 * - `wyroznij` – "metal" | "niemetal" | "polmetal" | "gaz" | "wodor" (reszta przygasa), `rodziny` (bool) – grupy 1, 2, 17, 18,
 * - `strzalki` (bool) – kierunki trendów w legendzie, `metaloidy` (bool, params LO) – nazwa „metaloidy (półmetale)”.
 */
import { useEffect, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useAutoplay } from "../biologia/svg-wspolne";
import { C, FONT, ciemnyTekst, clamp, mieszajKolor, svgPoint, useElementSize, useStanKroku } from "./svg-wspolne";
import {
  EN_MAX,
  EN_MIN,
  KLUCZ_WARTOSCIOWOSCI,
  PIERWIASTKI,
  PO_Z,
  PR_MAX,
  RODZINY_LEKCJI,
  SCHODKI,
  WARTOSCIOWOSC,
  glowna,
  nazwaRodzaju,
  rodzina,
  rodzinaGrupy,
  szer,
  uwaga,
  walencyjne,
  wKratce,
  zawin,
  type Pierwiastek,
  type Rodzaj,
} from "./uklad-okresowy-wspolne";

type Tryb = "adres" | "charakter" | "wartosciowosc" | "elektroujemnosc" | "promien";
const TRYBY: Tryb[] = ["adres", "charakter", "wartosciowosc", "elektroujemnosc", "promien"];

/** Kolory charakteru pierwiastków – te same w kratkach, mapce, legendzie i karcie. */
const KOL: Record<Rodzaj, string> = { metal: "#a7adc2", niemetal: C.mint, polmetal: C.light, gaz: C.violet };
const NEUTRAL = "rgba(255,255,255,0.055)";
const NEUTRAL_BRZEG = "rgba(255,255,255,0.17)";
const PANEL = "rgba(255,255,255,0.035)";

function rgba(hex: string, a: number) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}

const kolorEN = (en: number) => mieszajKolor("#283057", "#a6ecf8", clamp((en - EN_MIN) / (EN_MAX - EN_MIN), 0, 1));

const CZESCI = ["wodor", "metale", "niemetale", "polmetale", "gazy-szlachetne", "lantanowce", "aktynowce"] as const;
type Czesc = (typeof CZESCI)[number];
function czesc(p: Pierwiastek): Czesc {
  if (p.z === 1) return "wodor";
  if (p.f === "La") return "lantanowce";
  if (p.f === "Ac") return "aktynowce";
  if (p.r === "gaz") return "gazy-szlachetne";
  if (p.r === "polmetal") return "polmetale";
  if (p.r === "niemetal") return "niemetale";
  return "metale";
}
/** Pierwiastek, nad którym stoi znacznik elementu w trybie „Odkrywaj”. */
const KOTWICA: Record<Czesc, number> = { wodor: 1, metale: 26, niemetale: 8, polmetale: 14, "gazy-szlachetne": 10, lantanowce: 62, aktynowce: 98 };
const PO_CZESCI = new Map<Czesc, Pierwiastek[]>(CZESCI.map((id) => [id, PIERWIASTKI.filter((p) => czesc(p) === id)]));

/** Skoki ścieżki Z do rzędów lantanowców/aktynowców i z powrotem – rysowane przerywaną linią. */
const SKOKI = new Set([57, 72, 89, 104]);

const liczbaInt = (v: unknown, a: number, b: number) => clamp(Math.round(Number(v) || 0), a, b);

interface Linia {
  t: string;
  kolor?: string;
  bold?: boolean;
  /** kwadracik koloru przed tekstem (legenda; takie wiersze układają się w dwie kolumny) */
  chip?: string;
  /** pasek skali elektroujemności */
  skala?: boolean;
}

export default function UkladOkresowy() {
  const scene = useScene();
  const setValue = scene.setValue;
  const trybIn = String(useSceneValue("tryb", "adres")) as Tryb;
  const tryb: Tryb = TRYBY.includes(trybIn) ? trybIn : "adres";
  const z = liczbaInt(useSceneValue("z", 0), 0, 118);
  const grupaIn = liczbaInt(useSceneValue("grupa", 0), 0, 18);
  const okresIn = liczbaInt(useSceneValue("okres", 0), 0, 7);
  const [grupa, setGrupa] = useStanKroku(`g${scene.step}|${grupaIn}`, () => grupaIn);
  const [okres, setOkres] = useStanKroku(`o${scene.step}|${okresIn}`, () => okresIn);
  const sciezkaIn = !!useSceneValue("sciezka", false);
  const wyroznij = String(useSceneValue("wyroznij", ""));
  const rodziny = !!useSceneValue("rodziny", false);
  const strzalki = !!useSceneValue("strzalki", false);
  const metaloidy = !!useSceneValue("metaloidy", false);
  const graj = useAutoplay("graj", "z", z, { min: 1, max: 118, inc: 1, ms: 85 });
  const sciezka = sciezkaIn || graj;

  // ograniczenie ruchu: od razu stan końcowy
  useEffect(() => {
    if (graj && scene.motion === 0) {
      setValue("z", 118);
      setValue("graj", false);
    }
  }, [graj, scene.motion, setValue]);

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = Math.round(size.w || 760);
  const H = Math.round(size.h || 440);
  const waski = (W - 34) / 18 < 22;

  // ── geometria telefonu (liczona zawsze – potrzebna do lupy) ──
  const padP = 6;
  const cwM = (W - 2 * padP) / 18;
  const chM = clamp(cwM * 0.56, 7, 11);
  const chMf = chM * 0.8;
  const mx0 = padP;
  const my0 = padP;
  const myF = my0 + 7 * chM + 3;
  const miniH = 7 * chM + 3 + 2 * chMf;
  const labWW = 24;
  const headHW = 18;
  const cwW = (W - 2 * padP - labWW) / 6;
  const avail = H - padP - miniH - 6 - headHW - 6 - 94 - padP;
  const R = avail >= 3 * 36 ? 3 : 2;
  const chW = clamp(Math.min(avail / R, cwW * 0.95), 30, 58);

  // lupa: kolumna startowa c0, wiersz startowy r0, f = rzędy lantanowców i aktynowców
  const [okno, setOkno] = useState({ c0: 1, r0: 1, f: false });
  const clampC = (c: number, f: boolean) => clamp(c, f ? 3 : 1, f ? 12 : 13);
  const clampR = (r: number) => clamp(r, 1, 8 - R);
  useEffect(() => {
    if (!waski) return;
    setOkno((o) => {
      let { c0, r0, f } = o;
      const el = z ? PO_Z(z) : undefined;
      if (el) {
        f = !!el.f;
        c0 = clampC(el.kol - 2, f);
        if (!f) r0 = clampR(el.wiersz - Math.floor(R / 2));
      } else {
        if (grupa) {
          f = false;
          c0 = clampC(grupa - 2, false);
        }
        if (okres) {
          f = false;
          r0 = clampR(okres - Math.floor(R / 2));
        }
      }
      r0 = clampR(r0);
      return o.c0 === c0 && o.r0 === r0 && o.f === f ? o : { c0, r0, f };
    });
  }, [z, grupa, okres, R, waski]); // eslint-disable-line react-hooks/exhaustive-deps

  const wybrany = z ? PO_Z(z) : undefined;
  const wybierz = (p: Pierwiastek) => setValue("z", z === p.z ? 0 : p.z);
  const klikGrupa = (g: number) => setGrupa(grupa === g ? 0 : g);
  const klikOkres = (o: number) => setOkres(okres === o ? 0 : o);
  const pokazSchodki = tryb !== "adres" && tryb !== "wartosciowosc";

  // ───── wygląd kratki ─────
  const podswietlona = (p: Pierwiastek) => (grupa > 0 && p.g === grupa) || (okres > 0 && p.o === okres);
  function wWyroznieniu(p: Pierwiastek) {
    if ((grupa || okres) && !podswietlona(p)) return false;
    if (rodziny && !([1, 2, 17, 18].includes(p.g ?? 0) && p.z !== 1)) return false;
    if (wyroznij === "wodor" && p.z !== 1) return false;
    if (["metal", "niemetal", "polmetal", "gaz"].includes(wyroznij) && p.r !== wyroznij) return false;
    if (sciezka && z > 0 && p.z > z) return false;
    return true;
  }

  function wyglad(p: Pierwiastek) {
    let fill = NEUTRAL;
    let stroke = NEUTRAL_BRZEG;
    let tekst: string = C.text;
    let gora: { t: string; kolor: string } | null = null;
    let kolko = 0;
    let mini = "rgba(255,255,255,0.13)";
    if (tryb === "charakter") {
      fill = rgba(KOL[p.r], 0.24);
      stroke = rgba(KOL[p.r], 0.62);
      mini = rgba(KOL[p.r], 0.6);
    } else if (tryb === "wartosciowosc") {
      const w = WARTOSCIOWOSC[p.s];
      if (w) {
        fill = rgba(C.accent, 0.13);
        stroke = rgba(C.accent, 0.5);
        gora = { t: w.w.replace(/, /g, ","), kolor: C.accent };
        mini = rgba(C.accent, 0.55);
      } else {
        fill = "rgba(255,255,255,0.025)";
        tekst = C.dim;
        mini = "rgba(255,255,255,0.06)";
      }
    } else if (tryb === "elektroujemnosc") {
      if (p.en !== undefined) {
        fill = kolorEN(p.en);
        stroke = "rgba(255,255,255,0.2)";
        tekst = ciemnyTekst(fill) ? C.ink : C.text;
        gora = { t: p.enT!, kolor: tekst };
        mini = fill;
      } else {
        fill = "rgba(255,255,255,0.025)";
        tekst = C.dim;
        mini = "rgba(255,255,255,0.05)";
      }
    } else if (tryb === "promien") {
      if (p.pr !== undefined) {
        kolko = p.pr / PR_MAX;
        mini = rgba(C.cold, 0.15 + 0.7 * kolko);
      } else {
        fill = "rgba(255,255,255,0.025)";
        tekst = C.dim;
        mini = "rgba(255,255,255,0.05)";
      }
    }
    if (tryb === "adres" && podswietlona(p)) {
      fill = rgba(C.accent, 0.16);
      stroke = rgba(C.accent, 0.7);
      mini = rgba(C.accent, 0.55);
    }
    if (tryb === "adres" && sciezka && z > 0 && p.z <= z) {
      fill = rgba(C.accent, p.z === z ? 0.3 : 0.12);
      stroke = rgba(C.accent, 0.55);
      mini = rgba(C.accent, 0.5);
    }
    return { fill, stroke, tekst, gora, kolko, mini, opacity: wWyroznieniu(p) ? 1 : 0.28 };
  }

  /** Jedna kratka tablicy albo lupy. `duza` – kratka lupy na telefonie (napisy min. 12–13 px). */
  function kratka(p: Pierwiastek, x: number, y: number, w: number, h: number, o: { duza?: boolean; obrys?: string } = {}) {
    const s = wyglad(p);
    const fsSym = o.duza ? clamp(h * 0.42, 15, 22) : clamp(Math.min(w * 0.5, h * 0.42), 11, 26);
    const pokazGore = h >= 30;
    const fsGora0 = o.duza ? clamp(h * 0.3, 12, 14) : clamp(Math.min(h * 0.27, w * 0.32), 8, 13);
    const goraT = s.gora ? s.gora.t : String(p.z);
    let fsGora = Math.min(fsGora0, (w - 4) / (goraT.length * 0.56));
    let goraTekst = goraT;
    if (s.gora && tryb === "wartosciowosc" && fsGora < 8) {
      goraTekst = "zm.";
      fsGora = Math.min(fsGora0, (w - 4) / (3 * 0.56));
    }
    const pokazNazwe = !o.duza && w >= 56 && h >= 50;
    const ySym = pokazGore ? y + h * (pokazNazwe ? 0.64 : 0.8) : y + h / 2 + fsSym * 0.36;
    return (
      <g
        key={p.z}
        opacity={s.opacity}
        style={{ cursor: "pointer" }}
        onClick={(e) => {
          e.stopPropagation();
          wybierz(p);
        }}
      >
        <rect x={x + 1} y={y + 1} width={w - 2} height={h - 2} rx={Math.min(5, w * 0.14)} fill={s.fill} stroke={o.obrys ?? s.stroke} strokeWidth={o.obrys ? 1.8 : 1} strokeDasharray={p.przew ? "3 2" : undefined} />
        {s.kolko > 0 && (
          <circle cx={x + w / 2} cy={y + h * 0.56} r={Math.max(1.5, s.kolko * 0.44 * Math.min(w, h))} fill={rgba(C.cold, 0.28)} stroke={rgba(C.cold, 0.85)} strokeWidth={1} />
        )}
        {pokazGore && (
          <text x={x + w / 2} y={y + h * 0.32} textAnchor="middle" fontSize={fsGora} fontWeight={s.gora ? 700 : 500} fill={s.gora ? s.gora.kolor : s.tekst} fillOpacity={s.gora ? 1 : 0.8} fontFamily={FONT}>
            {s.gora ? goraTekst : p.z}
          </text>
        )}
        <text x={x + w / 2} y={ySym} textAnchor="middle" fontSize={fsSym} fontWeight={700} fill={s.tekst} fontFamily={FONT}>
          {p.s}
        </text>
        {pokazNazwe && (
          <text x={x + w / 2} y={y + h * 0.9} textAnchor="middle" fontSize={clamp(w * 0.17, 9, 12)} fill={s.tekst} fillOpacity={0.75} fontFamily={FONT}>
            {p.n}
          </text>
        )}
      </g>
    );
  }

  // ───── teksty legendy, karty i słupków ─────
  function liniaLegendy(): Linia[] {
    const L: Linia[] = [];
    if (tryb === "charakter") {
      (["metal", "polmetal", "niemetal", "gaz"] as Rodzaj[]).forEach((r) =>
        L.push({ t: r === "polmetal" ? (metaloidy ? "metaloidy" : "półmetale") : nazwaRodzaju(r, metaloidy, true), chip: KOL[r] }),
      );
      if (strzalki) {
        L.push({ t: "metaliczność rośnie: ← w okresie, ↓ w grupie", kolor: C.accent });
      }
      L.push({ t: "gruba linia – granica schodkowa", kolor: C.muted });
      return L;
    }
    if (tryb === "wartosciowosc") {
      L.push({ t: KLUCZ_WARTOSCIOWOSCI.map((k) => k.jak).join(" · "), kolor: C.accent });
      L.push({ t: "O – II · C – II, IV · N – III, V · P – V · S – II, IV, VI", kolor: C.text });
      L.push({ t: "„zm.” – wartościowość zmienna", kolor: C.dim });
      return L;
    }
    if (tryb === "elektroujemnosc") {
      L.push({ t: "Elektroujemność (skala Paulinga)", bold: true });
      L.push({ t: "", skala: true });
      if (strzalki) {
        L.push({ t: "rośnie: → w okresie, ↑ w grupie", kolor: C.accent });
      }
      L.push({ t: "ciemne kratki bez liczby – brak wartości", kolor: C.dim });
      return L;
    }
    if (tryb === "promien") {
      L.push({ t: "Promień atomowy – kółka w skali", bold: true });
      if (strzalki) {
        L.push({ t: "rośnie: ← w okresie, ↓ w grupie", kolor: C.accent });
      }
      L.push({ t: "grupy główne, jak w tabelach lekcji", kolor: C.muted });
      return L;
    }
    // adres
    if (rodziny) {
      RODZINY_LEKCJI.forEach((r) => L.push({ t: `${r.g} – ${r.nazwa}: ${r.opis}`, kolor: C.text }));
      return L;
    }
    if (grupa && okres) {
      L.push({ t: `Okres ${okres} i grupa ${grupa}`, bold: true, kolor: C.accent });
      L.push({ t: "Szukana kratka leży na skrzyżowaniu wiersza i kolumny.", kolor: C.text });
      L.push({ t: "Kliknij ją – zobaczysz kartę.", kolor: C.muted });
      return L;
    }
    if (okres) {
      const w = PIERWIASTKI.filter((p) => p.o === okres);
      L.push({ t: `Okres ${okres} – poziomy wiersz`, bold: true, kolor: C.accent });
      L.push({ t: `od Z = ${w[0]!.z} do Z = ${w[w.length - 1]!.z}: ${w.length} pierwiastków`, kolor: C.text });
      L.push({ t: okres >= 6 ? `${okres === 6 ? "lantanowce" : "aktynowce"} też należą do tego okresu` : "w prawo Z rośnie o 1", kolor: C.muted });
      return L;
    }
    if (grupa) {
      const w = PIERWIASTKI.filter((p) => p.g === grupa);
      const rodz = rodzinaGrupy(grupa);
      L.push({ t: `Grupa ${grupa}${rodz ? ` – ${rodz}` : ""}`, bold: true, kolor: C.accent });
      L.push({ t: `pionowa kolumna: ${w.length} pierwiastków`, kolor: C.text });
      L.push({ t: grupa >= 3 && grupa <= 12 ? "metale przejściowe" : "jedna rodzina – podobne właściwości", kolor: C.muted });
      return L;
    }
    if (sciezka && z > 0) {
      L.push({ t: "Kolejność: rosnąca liczba atomowa Z", bold: true });
      L.push({ t: `Z = 1, 2, 3 … ${z}`, kolor: C.accent });
      L.push({ t: "koniec wiersza → nowy okres", kolor: C.muted });
      return L;
    }
    L.push({ t: "7 okresów – poziome wiersze", kolor: C.text });
    L.push({ t: "18 grup – pionowe kolumny", kolor: C.text });
    if (waski) L.push({ t: "Stuknij mapkę – lupa pokaże ten fragment.", kolor: C.muted });
    L.push({ t: "Kliknij numer grupy albo okresu.", kolor: C.muted });
    L.push({ t: "Kliknij kratkę – zobaczysz kartę.", kolor: C.muted });
    return L;
  }

  function liniaKarty(p: Pierwiastek, szeroka: boolean): { imie: string; tag: Linia; reszta: Linia[] } {
    const rodz = rodzina(p);
    const d = p.g !== null && p.g >= 3 && p.g <= 12;
    const tag = { t: d ? "metal przejściowy" : `${nazwaRodzaju(p.r, metaloidy)}${rodz ? ` · ${rodz}` : ""}`, kolor: KOL[p.r] };
    const L: Linia[] = [];
    L.push({ t: p.f ? `${p.f === "La" ? "lantanowiec" : "aktynowiec"} · okres ${p.o}` : `grupa ${p.g} · okres ${p.o}` });
    L.push({ t: szeroka ? `Z = ${p.z} · masa atomowa ${p.m} u` : `masa atomowa: ${p.m} u` });
    if (tryb === "wartosciowosc") {
      const w = WARTOSCIOWOSC[p.s];
      L.push({ t: w ? `wartościowość: ${w.w} (${w.uwaga})` : "wartościowość: poza tabelą lekcji", kolor: w ? C.accent : C.dim });
    } else if (tryb === "elektroujemnosc") L.push({ t: p.en !== undefined ? `elektroujemność: ${p.enT}` : "elektroujemność: brak wartości", kolor: C.cold });
    else if (tryb === "promien") L.push({ t: p.pr !== undefined ? `promień atomowy: ${p.pr} pm` : "promień: brak w tabeli lekcji", kolor: C.cold });
    const wal = walencyjne(p);
    if (wal !== null) L.push({ t: `elektrony walencyjne: ${wal}` });
    const uw = uwaga(p);
    if (uw) L.push({ t: uw, kolor: C.muted });
    L.push({ t: `obojętny atom: ${p.z} p⁺, ${p.z} e⁻`, kolor: C.muted });
    return { imie: p.n, tag, reszta: L };
  }

  function slupkiDane(): { tytul: string; items: Pierwiastek[] } | null {
    if (tryb !== "elektroujemnosc" && tryb !== "promien") return null;
    let items: Pierwiastek[];
    let kto: string;
    if (grupa) {
      items = PIERWIASTKI.filter((p) => p.g === grupa && !(grupa === 1 && p.z === 1) && !p.przew).sort((a, b) => a.o - b.o);
      kto = `Grupa ${grupa}${grupa === 1 ? " (bez wodoru)" : ""}`;
    } else if (okres) {
      items = PIERWIASTKI.filter((p) => p.o === okres && glowna(p.g) && !p.przew);
      kto = `Okres ${okres}`;
    } else return null;
    if (!items.length) return null;
    return { tytul: `${kto} – ${tryb === "promien" ? "promień atomowy (pm)" : "elektroujemność"}`, items };
  }

  // ───── bloki: tekst, karta, słupki ─────
  function blokTekstu(x: number, y: number, w: number, h: number, linie: Linia[], fs: number) {
    const lh = fs * 1.38;
    const out: ReactNode[] = [];
    let yy = y + fs;
    const chipy = linie.filter((l) => l.chip);
    if (chipy.length) {
      const kol = w >= 230 ? 2 : 1;
      const cwid = w / kol;
      const chip = fs * 0.9;
      chipy.forEach((l, i) => {
        const cx = x + (i % kol) * cwid;
        const cy = yy + Math.floor(i / kol) * lh;
        out.push(
          <g key={`c${i}`}>
            <rect x={cx} y={cy - chip * 0.92} width={chip} height={chip} rx={2} fill={rgba(l.chip!, 0.35)} stroke={l.chip} strokeWidth={1.2} />
            <text x={cx + chip + 6} y={cy} fontSize={fs} fontWeight={600} fill={C.text} fontFamily={FONT}>
              {l.t}
            </text>
          </g>,
        );
      });
      yy += Math.ceil(chipy.length / kol) * lh;
    }
    let k = 0;
    for (const l of linie) {
      if (l.chip) continue;
      if (l.skala) {
        if (yy > y + h) break;
        const bw = Math.min(w - 64, 220);
        const n = 14;
        for (let i = 0; i < n; i++)
          out.push(<rect key={`sk${i}`} x={x + 28 + (bw / n) * i} y={yy - fs * 0.85} width={bw / n + 0.5} height={fs * 0.85} fill={kolorEN(EN_MIN + ((EN_MAX - EN_MIN) * (i + 0.5)) / n)} />);
        out.push(
          <text key="sk-a" x={x + 24} y={yy} textAnchor="end" fontSize={fs * 0.92} fill={C.muted} fontFamily={FONT}>
            0,7
          </text>,
          <text key="sk-b" x={x + 32 + bw} y={yy} fontSize={fs * 0.92} fill={C.muted} fontFamily={FONT}>
            4,0
          </text>,
        );
        yy += lh;
        continue;
      }
      const max = Math.max(8, Math.floor(w / (fs * (l.bold ? 0.57 : 0.53))));
      for (const t of zawin(l.t, max)) {
        if (yy > y + h + 1) break;
        out.push(
          <text key={k++} x={x} y={yy} fontSize={fs} fontWeight={l.bold ? 700 : 500} fill={l.kolor ?? C.text} fontFamily={FONT}>
            {t}
          </text>,
        );
        yy += lh;
      }
    }
    return <g pointerEvents="none">{out}</g>;
  }

  function karta(p: Pierwiastek, x: number, y: number, w: number, h: number) {
    const s = wyglad(p);
    const T = clamp(Math.min(h - 12, w * 0.24), 52, 84);
    const tx = x + 6;
    const ty = y + (h - T) / 2;
    const fs = h >= 112 ? 14 : 13;
    const bx = tx + T + 12;
    const bw = x + w - bx - 6;
    const { imie, tag, reszta } = liniaKarty(p, bw >= 230);
    const lh = fs * 1.36;
    let yy = y + 8 + 16;
    const out: ReactNode[] = [];
    out.push(
      <text key="n" x={bx} y={yy} fontSize={17} fontWeight={700} fill={C.text} fontFamily={FONT}>
        {imie}
      </text>,
    );
    const tagX = bx + szer(imie, 17, true) + 10;
    if (tagX + szer(tag.t, fs) <= x + w - 6)
      out.push(
        <text key="t" x={tagX} y={yy} fontSize={fs} fontWeight={600} fill={tag.kolor} fontFamily={FONT}>
          {tag.t}
        </text>,
      );
    else reszta.unshift(tag);
    yy += lh + 3;
    const max = Math.max(10, Math.floor(bw / (fs * 0.53)));
    let k = 0;
    for (const l of reszta) {
      const wiersze = zawin(l.t, max);
      if (yy + (wiersze.length - 1) * lh > y + h - 5) break;
      for (const t of wiersze) {
        out.push(
          <text key={`l${k++}`} x={bx} y={yy} fontSize={fs} fontWeight={l.kolor === tag.kolor ? 600 : 500} fill={l.kolor ?? C.text} fontFamily={FONT}>
            {t}
          </text>,
        );
        yy += lh;
      }
    }
    const naKolorze = tryb === "elektroujemnosc" || tryb === "charakter";
    const tTekst = tryb === "elektroujemnosc" ? s.tekst : C.text;
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} rx={12} fill={PANEL} stroke={C.line} />
        <rect x={tx} y={ty} width={T} height={T} rx={8} fill={naKolorze ? s.fill : rgba(C.accent, 0.12)} stroke={C.accent} strokeWidth={2} />
        <text x={tx + 7} y={ty + T * 0.24} fontSize={clamp(T * 0.18, 12, 15)} fontWeight={600} fill={tTekst} fontFamily={FONT}>
          {p.z}
        </text>
        <text x={tx + T / 2} y={ty + T * 0.66} textAnchor="middle" fontSize={T * 0.4} fontWeight={700} fill={tTekst} fontFamily={FONT}>
          {p.s}
        </text>
        <text x={tx + T / 2} y={ty + T * 0.9} textAnchor="middle" fontSize={clamp(T * 0.16, 11, 13)} fill={tTekst} fillOpacity={0.85} fontFamily={FONT}>
          {p.m}
        </text>
        <g pointerEvents="none">{out}</g>
      </g>
    );
  }

  function slupki(dane: { tytul: string; items: Pierwiastek[] }, x: number, y: number, w: number, h: number) {
    const en = tryb === "elektroujemnosc";
    const n = dane.items.length;
    const fs = 13;
    const top = y + fs + 12;
    const base = y + h - fs - 9;
    const hmax = Math.max(10, base - top - fs - 2);
    const slot = Math.min(52, (w - 12) / n);
    const bw = Math.min(30, slot * 0.62);
    const sx = x + (w - slot * n) / 2;
    // skala od zera do największej wartości w zestawie – słupki zachowują proporcje, a różnice są widoczne
    const wart = dane.items.map((p) => (en ? p.en : p.pr)).filter((v): v is number => v !== undefined);
    const vmax = (wart.length ? Math.max(...wart) : en ? EN_MAX : PR_MAX) / 0.95;
    const fsW = clamp(slot / (4 * 0.58), 9, 13);
    return (
      <g>
        <rect x={x} y={y} width={w} height={h} rx={12} fill={PANEL} stroke={C.line} />
        <text x={x + 10} y={y + fs + 5} fontSize={fs} fontWeight={700} fill={C.text} fontFamily={FONT} pointerEvents="none">
          {zawin(dane.tytul, Math.floor((w - 20) / (fs * 0.6)))[0]}
        </text>
        <line x1={sx} y1={base} x2={sx + slot * n} y2={base} stroke={C.line} />
        {dane.items.map((p, i) => {
          const v = en ? p.en : p.pr;
          const cx = sx + slot * (i + 0.5);
          const bh = v !== undefined ? (v / vmax) * hmax : 0;
          const sel = p.z === z;
          return (
            <g
              key={p.z}
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                wybierz(p);
              }}
            >
              <rect x={cx - slot / 2} y={top} width={slot} height={base - top + fs + 8} fill="transparent" />
              {v !== undefined && (
                <rect x={cx - bw / 2} y={base - bh} width={bw} height={bh} rx={3} fill={en ? kolorEN(v) : rgba(C.cold, 0.45)} stroke={sel ? C.accent : rgba(C.cold, 0.8)} strokeWidth={sel ? 2 : 1} />
              )}
              <text x={cx} y={(v !== undefined ? base - bh : base) - 4} textAnchor="middle" fontSize={fsW} fontWeight={600} fill={v !== undefined ? C.text : C.dim} fontFamily={FONT}>
                {v !== undefined ? (en ? p.enT : String(v)) : "–"}
              </text>
              <text x={cx} y={base + fs + 4} textAnchor="middle" fontSize={fs} fontWeight={700} fill={sel ? C.accent : C.text} fontFamily={FONT}>
                {p.s}
              </text>
            </g>
          );
        })}
      </g>
    );
  }

  /** Dolny pas / slot: karta, słupki albo (na telefonie) legenda. */
  function pas(x: number, y: number, w: number, h: number, legendaGdyPusto: boolean) {
    const sl = slupkiDane();
    const kA: [number, number] = [x + 18, y + 14];
    if (wybrany && sl && w >= 460) {
      const kw = Math.min(320, w * 0.5);
      return (
        <g>
          <SvgPart id="kratka" anchor={kA}>
            {karta(wybrany, x, y, kw - 6, h)}
          </SvgPart>
          <SvgPart id="slupki" anchor={[x + kw + 18, y + 14]}>
            {slupki(sl, x + kw, y, w - kw, h)}
          </SvgPart>
        </g>
      );
    }
    if (wybrany)
      return (
        <SvgPart id="kratka" anchor={kA}>
          {karta(wybrany, x, y, Math.min(w, 540), h)}
        </SvgPart>
      );
    if (sl)
      return (
        <SvgPart id="slupki" anchor={kA}>
          {slupki(sl, x, y, Math.min(w, 560), h)}
        </SvgPart>
      );
    if (legendaGdyPusto)
      return (
        <SvgPart id="legenda" anchor={kA}>
          <rect x={x} y={y} width={w} height={h} rx={12} fill={PANEL} stroke={C.line} />
          {blokTekstu(x + 12, y + 8, w - 24, h - 14, liniaLegendy(), 13)}
        </SvgPart>
      );
    return (
      <SvgPart id="kratka" anchor={kA}>
        <rect x={x} y={y} width={Math.min(w, 540)} height={h} rx={12} fill="rgba(255,255,255,0.02)" stroke={C.line} strokeDasharray="4 4" />
        <text x={x + 16} y={y + h / 2 + 5} fontSize={14} fill={C.muted} fontFamily={FONT}>
          Kliknij kratkę pierwiastka – tu pojawi się jego karta.
        </text>
      </SvgPart>
    );
  }

  const tlo = <rect x={0} y={0} width={W} height={H} fill="transparent" onClick={() => scene.setActive(null)} />;

  // ═════════════ szeroka tablica ═════════════
  if (!waski) {
    const pad = 8;
    const labW = 18;
    const headH = 18;
    const SH = clamp(H * 0.22, 92, 124);
    let cw = Math.min((W - 2 * pad - labW) / 18, 64);
    let ch = Math.min((H - 2 * pad - headH - SH - 8) / 9.3, cw * 1.35, 60);
    ch = Math.max(ch, 18);
    cw = Math.min(cw, ch * 1.6);
    const tw = labW + 18 * cw;
    const th = headH + 9.3 * ch;
    const lx = (W - tw) / 2;
    const x0 = lx + labW;
    const yTop = Math.max(pad, (H - (th + 8 + SH)) / 2);
    const y0 = yTop + headH;
    const yF = y0 + 7.3 * ch;
    const cx = (kol: number) => x0 + (kol - 1) * cw;
    const cy = (wr: number) => (wr <= 7 ? y0 + (wr - 1) * ch : yF + (wr - 8) * ch);
    const stripY = yF + 2 * ch + 8;
    const stripH = Math.max(SH, H - pad - stripY);
    const fsLab = clamp(cw * 0.44, 11, 14);
    const pierwszyWiersz = (g: number) => (g === 1 || g === 18 ? 1 : g === 2 || g >= 13 ? 2 : 4);
    const sciezkaPunkty = sciezka && z > 1 ? PIERWIASTKI.slice(0, z) : [];
    const ramkaGrupy = (g: number, odWiersza: number, key: string) => (
      <rect key={key} x={cx(g) - 1.5} y={cy(odWiersza) - 1.5} width={cw + 3} height={(8 - odWiersza) * ch + 3} rx={6} fill="none" stroke={C.accent} strokeWidth={2} pointerEvents="none" />
    );

    return (
      <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Układ okresowy pierwiastków chemicznych">
        {tlo}
        {/* numery grup */}
        <SvgPart id="grupy" anchor={[cx(10) + cw / 2, y0 - headH / 2 - 2]}>
          {Array.from({ length: 18 }, (_, i) => i + 1).map((g) => {
            const klucz = tryb === "wartosciowosc" ? KLUCZ_WARTOSCIOWOSCI.find((k) => k.g === g) : undefined;
            const on = grupa === g || !!klucz;
            return (
              <g
                key={g}
                role="button"
                aria-label={`Grupa ${g}`}
                style={{ cursor: "pointer" }}
                onClick={(e) => {
                  e.stopPropagation();
                  klikGrupa(g);
                }}
              >
                <rect x={cx(g)} y={y0 - headH} width={cw} height={headH} fill="transparent" />
                <text x={cx(g) + cw / 2} y={y0 - 5} textAnchor="middle" fontSize={klucz ? Math.min(fsLab, (cw - 2) / (4 * 0.56)) : fsLab} fontWeight={on ? 800 : 600} fill={on ? C.accent : C.muted} fontFamily={FONT}>
                  {klucz ? `${g}→${klucz.w}` : g}
                </text>
              </g>
            );
          })}
        </SvgPart>
        {/* numery okresów */}
        <SvgPart id="okresy" anchor={[lx + labW / 2 - 2, cy(4) + ch / 2]}>
          {Array.from({ length: 7 }, (_, i) => i + 1).map((o) => (
            <g
              key={o}
              role="button"
              aria-label={`Okres ${o}`}
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                klikOkres(o);
              }}
            >
              <rect x={lx - 4} y={cy(o)} width={labW + 4} height={ch} fill="transparent" />
              <text x={x0 - 5} y={cy(o) + ch / 2 + fsLab * 0.36} textAnchor="end" fontSize={fsLab} fontWeight={okres === o ? 800 : 600} fill={okres === o ? C.accent : C.muted} fontFamily={FONT}>
                {o}
              </text>
            </g>
          ))}
        </SvgPart>

        {/* podpisy rzędów f i odsyłacze w grupie 3 */}
        {(["La", "Ac"] as const).map((f, i) => {
          const fsF = clamp((2 * cw + labW - 8) / (12 * 0.56), 9, 13);
          const on = okres === 6 + i;
          return (
            <text key={f} x={cx(3) - 6} y={yF + i * ch + ch / 2 + fsF * 0.36} textAnchor="end" fontSize={fsF} fontWeight={600} fill={on ? C.accent : C.muted} fontFamily={FONT}>
              {cw < 34 ? (i ? "** " : "* ") : ""}
              {f === "La" ? "lantanowce" : "aktynowce"}
            </text>
          );
        })}
        {[6, 7].map((o) => (
          <g key={o} opacity={(grupa && grupa !== 3) || (okres && okres !== o) || wyroznij || rodziny ? 0.35 : 1}>
            <rect x={cx(3) + 1} y={cy(o) + 1} width={cw - 2} height={ch - 2} rx={4} fill="rgba(255,255,255,0.02)" stroke={NEUTRAL_BRZEG} strokeDasharray="3 3" />
            <text x={cx(3) + cw / 2} y={cy(o) + ch / 2 + 4} textAnchor="middle" fontSize={cw < 34 ? 13 : clamp(cw * 0.26, 9, 12)} fill={C.muted} fontFamily={FONT}>
              {cw < 34 ? (o === 6 ? "*" : "**") : o === 6 ? "57–71" : "89–103"}
            </text>
          </g>
        ))}

        {/* kratki pogrupowane w elementy sceny */}
        {CZESCI.map((id) => {
          const a = PO_Z(KOTWICA[id])!;
          return (
            <SvgPart key={id} id={id} anchor={[cx(a.kol) + cw / 2, cy(a.wiersz) + ch / 2]}>
              {PO_CZESCI.get(id)!.map((p) => kratka(p, cx(p.kol), cy(p.wiersz), cw, ch))}
            </SvgPart>
          );
        })}

        {/* linia schodkowa */}
        {pokazSchodki && (
          <SvgPart id="schodki" anchor={[cx(14) + cw * 0.1, cy(5) + ch * 0.1]}>
            <polyline points={SCHODKI.map(([c, r]) => `${x0 + c * cw},${y0 + r * ch}`).join(" ")} fill="none" stroke="rgba(0,0,0,0.001)" strokeWidth={10} />
            <polyline points={SCHODKI.map(([c, r]) => `${x0 + c * cw},${y0 + r * ch}`).join(" ")} fill="none" stroke={C.text} strokeOpacity={0.85} strokeWidth={3} strokeLinejoin="round" pointerEvents="none" />
          </SvgPart>
        )}

        {/* podświetlenia: grupa, okres, rodziny */}
        {grupa > 0 && ramkaGrupy(grupa, pierwszyWiersz(grupa), "rg")}
        {rodziny && [ramkaGrupy(1, 2, "r1"), ramkaGrupy(2, 2, "r2"), ramkaGrupy(17, 2, "r17"), ramkaGrupy(18, 1, "r18")]}
        {okres > 0 && (
          <g pointerEvents="none">
            <rect x={x0 - 1.5} y={cy(okres) - 1.5} width={18 * cw + 3} height={ch + 3} rx={6} fill="none" stroke={C.accent} strokeWidth={2} />
            {okres >= 6 && (
              <>
                <rect x={cx(3) - 1.5} y={cy(okres + 2) - 1.5} width={15 * cw + 3} height={ch + 3} rx={6} fill="none" stroke={C.accent} strokeWidth={2} strokeDasharray="6 4" />
                <line x1={cx(3) + cw / 2} y1={cy(okres) + ch + 1.5} x2={cx(3) + cw / 2} y2={cy(okres + 2) - 1.5} stroke={C.accent} strokeWidth={1.5} strokeDasharray="3 3" />
              </>
            )}
          </g>
        )}

        {/* ścieżka Z */}
        {sciezkaPunkty.length > 1 && (
          <g pointerEvents="none">
            {sciezkaPunkty.slice(1).map((p, i) => {
              const q = sciezkaPunkty[i]!;
              // nowy okres: cienki, przerywany „powrót karetki”; skok do paska f i z powrotem – przerywany
              const nowyWiersz = q.wiersz !== p.wiersz && !SKOKI.has(p.z);
              return (
                <line
                  key={p.z}
                  x1={cx(q.kol) + cw / 2}
                  y1={cy(q.wiersz) + ch / 2}
                  x2={cx(p.kol) + cw / 2}
                  y2={cy(p.wiersz) + ch / 2}
                  stroke={C.accent}
                  strokeOpacity={nowyWiersz ? 0.3 : SKOKI.has(p.z) ? 0.6 : 0.85}
                  strokeWidth={nowyWiersz ? 1 : 1.8}
                  strokeDasharray={nowyWiersz ? "2 5" : SKOKI.has(p.z) ? "4 4" : undefined}
                  strokeLinecap="round"
                />
              );
            })}
          </g>
        )}

        {/* wybrana kratka */}
        {wybrany && (
          <rect x={cx(wybrany.kol) - 1} y={cy(wybrany.wiersz) - 1} width={cw + 2} height={ch + 2} rx={6} fill="none" stroke={C.accent} strokeWidth={2.6} pointerEvents="none" />
        )}

        {/* legenda w pustym polu nad metalami przejściowymi */}
        <SvgPart id="legenda" anchor={[cx(3) + 12, cy(1) + 12]}>
          <rect x={cx(3) + 2} y={cy(1) + 2} width={10 * cw - 4} height={3 * ch - 4} rx={10} fill="rgba(8,8,26,0.82)" />
          {blokTekstu(cx(3) + 8, cy(1) + 3, 10 * cw - 16, 3 * ch - 8, liniaLegendy(), clamp(cw * 0.45, 12.5, 15))}
        </SvgPart>

        {pas(lx, stripY, tw, stripH, false)}
      </SvgStage>
    );
  }

  // ═════════════ telefon: mapka + lupa + karta ═════════════
  const mxc = (kol: number) => mx0 + (kol - 1) * cwM;
  const myc = (wr: number) => (wr <= 7 ? my0 + (wr - 1) * chM : myF + (wr - 8) * chMf);
  const mh = (wr: number) => (wr <= 7 ? chM : chMf);
  const wx0 = padP + labWW;
  const wy0 = padP + miniH + 6 + headHW;
  const slotY = wy0 + R * chW + 6;
  const slotH = Math.max(60, H - padP - slotY);
  const wiersze = okno.f ? [8, 9] : Array.from({ length: R }, (_, i) => okno.r0 + i);
  const kolumny = Array.from({ length: 6 }, (_, i) => okno.c0 + i);
  const lupaY = okno.f ? myF : myc(okno.r0);
  const lupaH = okno.f ? 2 * chMf : R * chM;

  const klikMapka = (e: { clientX: number; clientY: number; stopPropagation(): void }) => {
    e.stopPropagation();
    const pt = svgPoint(svgRef.current, e.clientX, e.clientY);
    if (!pt) return;
    const kol = clamp(Math.floor((pt.x - mx0) / cwM) + 1, 1, 18);
    if (pt.y < myF - 1.5) {
      const wr = clamp(Math.floor((pt.y - my0) / chM) + 1, 1, 7);
      setOkno({ c0: clampC(kol - 2, false), r0: clampR(wr - Math.floor(R / 2)), f: false });
    } else setOkno((o) => ({ c0: clampC(kol - 2, true), r0: o.r0, f: true }));
  };

  // kratki lupy pogrupowane w elementy sceny
  const wLupie = new Map<Czesc, ReactNode[]>();
  const odsylacze: ReactNode[] = [];
  wiersze.forEach((wr, j) =>
    kolumny.forEach((kol, i) => {
      const x = wx0 + i * cwW;
      const y = wy0 + j * chW;
      const p = wKratce(kol, wr);
      if (p) {
        const c = czesc(p);
        if (!wLupie.has(c)) wLupie.set(c, []);
        wLupie.get(c)!.push(kratka(p, x, y, cwW, chW, { duza: true, obrys: podswietlona(p) ? C.accent : undefined }));
      } else if (kol === 3 && (wr === 6 || wr === 7)) {
        odsylacze.push(
          <g
            key={`ods${wr}`}
            role="button"
            aria-label={wr === 6 ? "Pokaż lantanowce" : "Pokaż aktynowce"}
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              setOkno((o) => ({ ...o, c0: 3, f: true }));
            }}
          >
            <rect x={x + 1} y={y + 1} width={cwW - 2} height={chW - 2} rx={5} fill="rgba(255,255,255,0.02)" stroke={NEUTRAL_BRZEG} strokeDasharray="3 3" />
            <text x={x + cwW / 2} y={y + chW * 0.42} textAnchor="middle" fontSize={12} fill={C.muted} fontFamily={FONT}>
              {wr === 6 ? "57–71" : "89–103"}
            </text>
            <text x={x + cwW / 2} y={y + chW * 0.8} textAnchor="middle" fontSize={13} fill={C.muted} fontFamily={FONT}>
              ↓
            </text>
          </g>,
        );
      }
    }),
  );

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Układ okresowy pierwiastków chemicznych: mapka i powiększony fragment">
      {tlo}
      {/* mapka całej tablicy (stuknięcie przesuwa lupę) */}
      <rect x={mx0 - 2} y={my0 - 2} width={18 * cwM + 4} height={miniH + 4} rx={6} fill="rgba(255,255,255,0.02)" style={{ cursor: "pointer" }} onClick={klikMapka} />
      {CZESCI.map((id) => {
        const a = PO_Z(KOTWICA[id])!;
        return (
          <SvgPart key={id} id={id} anchor={[mxc(a.kol) + cwM / 2, myc(a.wiersz) + mh(a.wiersz) / 2]}>
            <g pointerEvents="none">
              {PO_CZESCI.get(id)!.map((p) => {
                const s = wyglad(p);
                return (
                  <rect
                    key={p.z}
                    x={mxc(p.kol) + 0.5}
                    y={myc(p.wiersz) + 0.5}
                    width={cwM - 1}
                    height={mh(p.wiersz) - 1}
                    rx={1.5}
                    fill={p.z === z ? C.accent : s.mini}
                    opacity={p.z === z ? 1 : s.opacity}
                  />
                );
              })}
            </g>
          </SvgPart>
        );
      })}
      {pokazSchodki && (
        <SvgPart id="schodki" anchor={[mxc(14), myc(4)]}>
          <polyline points={SCHODKI.map(([c, r]) => `${mx0 + c * cwM},${my0 + r * chM}`).join(" ")} fill="none" stroke={C.text} strokeOpacity={0.9} strokeWidth={1.8} strokeLinejoin="round" pointerEvents="none" />
        </SvgPart>
      )}
      <g pointerEvents="none">
        {grupa > 0 && <rect x={mxc(grupa) - 0.5} y={my0 - 0.5} width={cwM + 1} height={7 * chM + 1} rx={2} fill="none" stroke={C.accent} strokeWidth={1.3} />}
        {okres > 0 && <rect x={mx0 - 0.5} y={myc(okres) - 0.5} width={18 * cwM + 1} height={chM + 1} rx={2} fill="none" stroke={C.accent} strokeWidth={1.3} />}
        {sciezka &&
          z > 1 &&
          PIERWIASTKI.slice(1, z).map((p) => {
            const q = PO_Z(p.z - 1)!;
            const nowyWiersz = q.wiersz !== p.wiersz && !SKOKI.has(p.z);
            return (
              <line
                key={p.z}
                x1={mxc(q.kol) + cwM / 2}
                y1={myc(q.wiersz) + mh(q.wiersz) / 2}
                x2={mxc(p.kol) + cwM / 2}
                y2={myc(p.wiersz) + mh(p.wiersz) / 2}
                stroke={C.accent}
                strokeOpacity={nowyWiersz ? 0.25 : 0.85}
                strokeWidth={nowyWiersz ? 0.8 : 1.3}
                strokeDasharray={nowyWiersz || SKOKI.has(p.z) ? "2 3" : undefined}
              />
            );
          })}
        <rect x={mxc(okno.c0) - 1} y={lupaY - 1} width={6 * cwM + 2} height={lupaH + 2} rx={3} fill="none" stroke={C.text} strokeWidth={1.6} />
      </g>

      {/* lupa: nagłówki */}
      {okno.f ? (
        <text x={wx0} y={wy0 - 5} fontSize={13} fontWeight={600} fill={C.muted} fontFamily={FONT}>
          lantanowce (okres 6) · aktynowce (okres 7)
        </text>
      ) : (
        <SvgPart id="grupy" anchor={[wx0 + 3 * cwW, wy0 - headHW / 2]}>
          {kolumny.map((g, i) => {
            const klucz = tryb === "wartosciowosc" ? KLUCZ_WARTOSCIOWOSCI.find((k) => k.g === g) : undefined;
            const on = grupa === g || !!klucz;
            return (
              <g
                key={g}
                role="button"
                aria-label={`Grupa ${g}`}
                style={{ cursor: "pointer" }}
                onClick={(e) => {
                  e.stopPropagation();
                  klikGrupa(g);
                }}
              >
                <rect x={wx0 + i * cwW} y={wy0 - headHW} width={cwW} height={headHW} fill="transparent" />
                <text x={wx0 + i * cwW + cwW / 2} y={wy0 - 5} textAnchor="middle" fontSize={13} fontWeight={on ? 800 : 600} fill={on ? C.accent : C.muted} fontFamily={FONT}>
                  {klucz ? `${g} → ${klucz.w}` : `gr. ${g}`}
                </text>
              </g>
            );
          })}
        </SvgPart>
      )}
      <SvgPart id="okresy" anchor={[padP + labWW / 2, wy0 + chW / 2]}>
        {wiersze.map((wr, j) => {
          const o = wr <= 7 ? wr : wr - 2;
          return (
            <g
              key={wr}
              role="button"
              aria-label={`Okres ${o}`}
              style={{ cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                klikOkres(o);
              }}
            >
              <rect x={padP} y={wy0 + j * chW} width={labWW - 2} height={chW} fill="transparent" />
              <text x={wx0 - 6} y={wy0 + j * chW + chW / 2 + 5} textAnchor="end" fontSize={14} fontWeight={okres === o ? 800 : 600} fill={okres === o ? C.accent : C.muted} fontFamily={FONT}>
                {o}
              </text>
            </g>
          );
        })}
      </SvgPart>
      {/* lupa: kratki */}
      {CZESCI.filter((id) => wLupie.has(id)).map((id) => (
        <SvgPart key={id} id={id}>
          {wLupie.get(id)}
        </SvgPart>
      ))}
      {odsylacze}
      {wybrany && kolumny.includes(wybrany.kol) && wiersze.includes(wybrany.wiersz) && (
        <rect
          x={wx0 + kolumny.indexOf(wybrany.kol) * cwW - 0.5}
          y={wy0 + wiersze.indexOf(wybrany.wiersz) * chW - 0.5}
          width={cwW + 1}
          height={chW + 1}
          rx={6}
          fill="none"
          stroke={C.accent}
          strokeWidth={2.6}
          pointerEvents="none"
        />
      )}

      {pas(padP, slotY, W - 2 * padP, slotH, true)}
    </SvgStage>
  );
}
