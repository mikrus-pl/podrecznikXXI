/**
 * Rozszczepienie uranu-235, reakcja łańcuchowa w rdzeniu i trzy obiegi wody elektrowni jądrowej (SVG).
 *
 * Widok „rozszczepienie” (`widok: rozszczepienie`): powolny neutron wpada w jądro ²³⁵U (235 policzalnych nukleonów:
 *   92 protony, 143 neutrony), powstaje ²³⁶U, które wydłuża się i pęka na dwa fragmenty oraz 3 albo 2 neutrony
 *   (`produkty`: "3n" → ¹⁴¹Ba + ⁹²Kr + 3n, "2n" → ¹⁴⁴Ba + ⁹⁰Kr + 2n – oba kanały prawdziwe). Każdy nukleon trafia
 *   do konkretnego fragmentu, więc liczby się zgadzają: 236 = 141 + 92 + 3, 92 = 56 + 36.
 * Widok „rdzen” (`widok: rdzen`): cztery pręty paliwowe w wodzie, między nimi dwa pręty regulacyjne. Cztery
 *   rozszczepienia dają 10 neutronów (3 + 2 + 2 + 3, średnio 2,5). Los każdego neutronu widać na rysunku:
 *   4 giną zawsze (2 uciekają z rdzenia, 2 pochłania woda), 4 lecą przez kanały prętów regulacyjnych na głębokościach
 *   1/8, 3/8, 5/8, 7/8 – pręt zanurzony głębiej przecina ich tor i je pochłania – a 2 zawsze trafiają w kolejne
 *   jądra. Stąd liczba następnych rozszczepień 6 − 4·s (s – zanurzenie prętów 0…1) i mnożnik k = 1,5 − s:
 *   pręty w połowie → 4 → 4 (reakcja stała), głębiej → wygasa, płycej → narasta. Wykres: 100·k^(n−1) rozszczepień
 *   w kolejnych pokoleniach. Zygzaki torów = spowalnianie w wodzie (moderator); bez wody (`moderator: false`)
 *   neutrony zostają szybkie, lecą prosto i nie rozszczepiają kolejnych jąder.
 *   Model jest umowny: w prawdziwym reaktorze mnożnik różni się od 1 o ułamki procenta, a jąder jest niewyobrażalnie wiele.
 * Widok „elektrownia” (`widok: elektrownia`): schemat bloku z reaktorem wodnym ciśnieniowym – trzy rozdzielone
 *   obiegi wody: 1) rdzeń ↔ wytwornica pary (woda pod ciśnieniem, ok. 300 °C, zamknięta w obudowie bezpieczeństwa),
 *   2) wytwornica → turbina z generatorem → skraplacz → z powrotem, 3) skraplacz ↔ chłodnia kominowa.
 *   Suwak mocy skaluje przepływy i bilans: typowy duży blok – ok. 3400 MW ciepła → ok. 1100 MW prądu
 *   (sprawność ok. 1/3), reszta ciepła trafia przez trzeci obieg do otoczenia.
 *
 * Elementy (id → YAML `parts`):
 *   rozszczepienie: "paliwo" (jądro uranu, potem fragmenty), "neutrony" (pocisk, potem nowe neutrony),
 *                   "bilans" (równanie reakcji) – te same id co w rdzeniu, żeby jedna lista `parts` obsłużyła oba widoki
 *   rdzen:          "paliwo", "prety", "moderator", "neutrony", "straty", "bilans", "pokolenia"
 *   elektrownia:    "obudowa", "reaktor", "obieg-1", "wytwornica", "obieg-2", "turbina", "generator", "skraplacz",
 *                   "obieg-3", "chlodnia"
 * Stan (`params` / `state` / `controls`):
 *   widok     – "rozszczepienie" | "rdzen" | "elektrownia"
 *   produkty  – "3n" | "2n" (widok rozszczepienie)
 *   etap      – "przed" | "po" (widok rozszczepienie; „po” odtwarza rozszczepienie przy wejściu w krok)
 *   prety     – zanurzenie prętów regulacyjnych w % (0, 25, 50, 75, 100)
 *   moderator – czy w rdzeniu jest ciekła woda (bool, domyślnie true)
 *   moc       – moc bloku w % (widok elektrownia, 0–100)
 *   odtwarzaj – ciągły przepływ w obiegach (widok elektrownia; bez tego przepływ rusza tylko na chwilę po zmianie)
 */
import { useMemo, type ReactNode } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, lerp, useElementSize, viewWidth } from "./svg-wspolne";
import {
  Guzik,
  J,
  Kulka,
  Malina,
  Nuklid,
  R_KULKI,
  Rownanie,
  STYL_GUZIKA,
  Strzalka,
  faza,
  miejsca,
  obrotDla,
  promienJadra,
  szerNuklidu,
  typyNukleonow,
  useCzas,
  useNaEkranie,
  useOzywienie,
  usePlayer,
  useRun,
  useStanKroku,
  type Czlon,
  type Pt,
} from "./rozpad-jadra-wspolne";

const H = 440;
const PRET = "#8f7fe6";
const WODA = F.minus;

/* ═════════════════════════ rozszczepienie jednego jądra ═════════════════════════ */

const WARIANTY = {
  "3n": { ciezki: { Z: 56, A: 141, sym: "Ba" }, lekki: { Z: 36, A: 92, sym: "Kr" }, n: 3 },
  "2n": { ciezki: { Z: 56, A: 144, sym: "Ba" }, lekki: { Z: 36, A: 90, sym: "Kr" }, n: 2 },
} as const;
type Wariant = keyof typeof WARIANTY;
const T_ROZ = 3.4;

/** Który nukleon ²³⁶U trafia do którego fragmentu i na jakie miejsce (0 – ciężki, 1 – lekki, 2+ – wolne neutrony). */
function podzial(d: number, wariant: Wariant) {
  const Wr = WARIANTY[wariant];
  const pts = miejsca(236, d, obrotDla(235, Math.PI));
  const typy = [...typyNukleonow(92, 235), false];
  const idx = pts.map((_, i) => i);
  const poX = (a: number, b: number) => pts[a]!.x - pts[b]!.x;
  const prot = idx.filter((i) => typy[i]).sort(poX);
  const neut = idx.filter((i) => !typy[i]).sort(poX);
  const grupa = new Array<number>(236).fill(0);
  for (const i of prot.slice(Wr.ciezki.Z)) grupa[i] = 1;
  const nC = Wr.ciezki.A - Wr.ciezki.Z;
  neut.slice(nC, nC + Wr.n).forEach((i, k) => (grupa[i] = 2 + k));
  for (const i of neut.slice(nC + Wr.n)) grupa[i] = 1;
  const cel: Pt[] = pts.map((p) => ({ ...p }));
  for (const g of [0, 1]) {
    const czl = idx.filter((i) => grupa[i] === g);
    const mx = czl.reduce((s, i) => s + pts[i]!.x, 0) / czl.length;
    const my = czl.reduce((s, i) => s + pts[i]!.y, 0) / czl.length;
    const sl = miejsca(czl.length, d);
    const wolne = new Set(czl);
    // od środka fragmentu na zewnątrz: środek wypełnia się od razu, na brzeg dolatują najdalsze nukleony
    for (let s = 0; s < sl.length; s++) {
      let best = -1;
      let bd = Infinity;
      for (const i of wolne) {
        const q = (pts[i]!.x - mx - sl[s]!.x) ** 2 + (pts[i]!.y - my - sl[s]!.y) ** 2;
        if (q < bd) {
          bd = q;
          best = i;
        }
      }
      wolne.delete(best);
      cel[best] = sl[s]!;
    }
  }
  return { pts, typy, grupa, cel };
}

function Rozszczepienie({ W, narrow, naEkranie }: { W: number; narrow: boolean; naEkranie: boolean }) {
  const scene = useScene();
  const wariant: Wariant = String(useSceneValue("produkty", "3n")) === "2n" ? "2n" : "3n";
  const etapIn = String(useSceneValue("etap", "po"));
  const [lok, setLok] = useStanKroku(`${etapIn}|${wariant}|${scene.step}`, () => ({ po: etapIn !== "przed", nr: 0 }));
  const Wr = WARIANTY[wariant];
  const fs = narrow ? 17 : 15;

  const cx = W / 2;
  const cy = narrow ? 138 : 150;
  const RU = narrow ? 76 : 92;
  const d = RU / promienJadra(236, 1);
  const r = R_KULKI * d;
  const P = useMemo(() => podzial(d, wariant), [d, wariant]);
  const gracz = usePlayer(`${wariant}|${lok.po}|${lok.nr}|${scene.step}`, T_ROZ, scene.motion > 0 && lok.po, naEkranie);
  const t = gracz.t;
  const tt = lok.po ? t : 0;

  const RC = promienJadra(Wr.ciezki.A, d);
  const RL = promienJadra(Wr.lekki.A, d);
  const srodki: Pt[] = [
    { x: Math.max(RC + 12, cx - W * 0.27) - cx, y: 8 },
    { x: Math.min(W - RL - 12, cx + W * 0.36) - cx, y: -8 },
  ];
  const wolne: Pt[] = [
    { x: W * 0.08, y: -RU + 4 },
    { x: -W * 0.06, y: RU + 16 },
    { x: W * 0.13, y: RU + 6 },
  ];
  const wlot = smooth(faza(tt, 0, 0.9));
  const wyd = smooth(faza(tt, 0.9, 1.5));
  const roz = smooth(faza(tt, 1.5, 2.7));
  const wyl = smooth(faza(tt, 1.45, 2.5));

  const kulki: ReactNode[] = [];
  const wolneEl: ReactNode[] = [];
  const px0 = 26;
  P.pts.forEach((p, i) => {
    let x = p.x * (1 + 0.2 * wyd);
    let y = p.y * (1 - 0.12 * wyd);
    const g = P.grupa[i]!;
    if (i === 235 && !lok.po) return;
    if (i === 235 && tt < 0.9) {
      x = lerp(-cx + px0, p.x, wlot);
      y = lerp(0, p.y, wlot);
    }
    if (g >= 2) {
      const c = wolne[g - 2]!;
      x = lerp(x, c.x, wyl);
      y = lerp(y, c.y, wyl);
      (wyl > 0.02 ? wolneEl : kulki).push(<Kulka key={i} x={cx + x} y={cy + y} r={lerp(r, 6.5, wyl)} p={false} />);
      return;
    }
    const s = srodki[g]!;
    const c = P.cel[i]!;
    x = lerp(x, s.x + c.x, roz);
    y = lerp(y, s.y + c.y, roz);
    kulki.push(<Kulka key={i} x={cx + x} y={cy + y} r={i === 235 && tt < 0.9 ? lerp(6.5, r, wlot) : r} p={P.typy[i]!} />);
  });

  const poRozpadzie = lok.po && tt >= 2.7;
  const op = lok.po ? faza(tt, 2.7, 3.2) : 0;
  const eqY = narrow ? 316 : 326;
  const czlony: Czlon[] = [
    { k: "n", A: 1, Z: 0, sym: "n", fill: J.neutron },
    { k: "t", s: "+" },
    { k: "n", A: 235, Z: 92, sym: "U" },
    { k: "t", s: "→" },
    ...(lok.po
      ? ([
          { k: "n", A: Wr.ciezki.A, Z: Wr.ciezki.Z, sym: Wr.ciezki.sym, opacity: op },
          { k: "t", s: "+", opacity: op },
          { k: "n", A: Wr.lekki.A, Z: Wr.lekki.Z, sym: Wr.lekki.sym, opacity: op },
          { k: "t", s: `+ ${Wr.n}`, opacity: op },
          { k: "n", A: 1, Z: 0, sym: "n", fill: J.neutron, opacity: op },
        ] as Czlon[])
      : ([{ k: "t", s: "?", fill: F.accent, waga: 700 }] as Czlon[])),
  ];
  const sumy = [`nukleony: 1 + 235 = ${Wr.ciezki.A} + ${Wr.lekki.A} + ${Wr.n} · 1`, `ładunek: 0 + 92 = ${Wr.ciezki.Z} + ${Wr.lekki.Z} + 0`];
  const fsN = narrow ? 21 : 22;
  const podpis = (s: Pt, R: number, f: { A: number; Z: number; sym: string }) => (
    <g opacity={op}>
      <Nuklid x={cx + s.x - szerNuklidu(f.A, f.Z, f.sym, fsN) / 2} y={cy + s.y + R + 30} A={f.A} Z={f.Z} sym={f.sym} fs={fsN} />
    </g>
  );
  const bw = narrow ? 176 : 170;
  const bh = narrow ? 50 : 42;
  const by = H - bh - 6;

  return (
    <>
      {/* górny podpis */}
      <text x={cx} y={narrow ? 26 : 30} textAnchor="middle" fontSize={fs} fill={poRozpadzie ? F.accent : F.muted} fontFamily={FONT} fontWeight={poRozpadzie ? 600 : 400}>
        {!lok.po ? "powolny neutron leci w stronę jądra uranu-235" : tt < 0.9 ? "jądro pochłania neutron…" : tt < 1.5 ? "uran-236: jądro się wydłuża…" : tt < 2.7 ? "…i pęka" : "fragmenty i neutrony unoszą energię"}
      </text>

      {!lok.po && (
        <SvgPart id="neutrony" anchor={[px0 + 6, cy - 30]}>
          <rect x={8} y={cy - 18} width={cx - RU - 16} height={36} fill="transparent" />
          <Strzalka x1={px0 + 12} y1={cy} x2={cx - RU - 10} y2={cy} kolor={J.neutron} w={2} dash="2 6" />
          <Kulka x={px0} y={cy} r={6.5} p={false} />
          <text x={px0 - 12} y={cy + 30} fontSize={fs - 0.5} fill={F.muted} fontFamily={FONT}>
            neutron
          </text>
        </SvgPart>
      )}

      <SvgPart id="paliwo" anchor={tt >= 1.5 ? [cx + srodki[0]!.x + RC * 0.5, cy + srodki[0]!.y + RC * 0.75] : [cx + RU * 0.7, cy - RU * 0.7]}>
        {kulki}
        {poRozpadzie && (
          <>
            {podpis(srodki[0]!, RC, Wr.ciezki)}
            {podpis(srodki[1]!, RL, Wr.lekki)}
            <g opacity={op}>
              <Strzalka x1={cx + srodki[0]!.x - RC * 0.2} y1={cy + srodki[0]!.y - RC - 12} x2={cx + srodki[0]!.x - RC * 0.2 - 30} y2={cy + srodki[0]!.y - RC - 12} kolor={F.accent} w={3} />
              <Strzalka x1={cx + srodki[1]!.x - 22} y1={cy + srodki[1]!.y - RL - 12} x2={cx + srodki[1]!.x + 24} y2={cy + srodki[1]!.y - RL - 12} kolor={F.accent} w={3} />
            </g>
          </>
        )}
      </SvgPart>

      {wolneEl.length > 0 && (
        <SvgPart id="neutrony" anchor={[cx + wolne[0]!.x + 26, cy + wolne[0]!.y + 4]}>
          {wolne.slice(0, Wr.n).map((c, k) => {
            const L = Math.hypot(c.x, c.y) || 1;
            return <Strzalka key={k} x1={cx + c.x + (c.x / L) * 10} y1={cy + c.y + (c.y / L) * 10} x2={cx + c.x + (c.x / L) * 30} y2={cy + c.y + (c.y / L) * 30} kolor={J.neutron} w={2.2} opacity={op} />;
          })}
          {wolneEl}
        </SvgPart>
      )}

      <SvgPart id="bilans" anchor={[W - 24, eqY - 30]}>
        <rect x={10} y={eqY - 28} width={W - 20} height={narrow ? 78 : 58} fill="transparent" />
        <Rownanie cx={cx} y={eqY} fs={narrow ? 24 : 27} czlony={czlony} maxW={W - 24} />
        {lok.po &&
          (narrow ? (
            sumy.map((s, i) => (
              <text key={i} x={cx} y={eqY + 27 + i * 21} textAnchor="middle" fontSize={fs - 0.5} fill={F.muted} fontFamily={FONT} opacity={op} style={{ fontVariantNumeric: "tabular-nums" }}>
                {s}
              </text>
            ))
          ) : (
            <text x={cx} y={eqY + 30} textAnchor="middle" fontSize={fs} fill={F.muted} fontFamily={FONT} opacity={op} style={{ fontVariantNumeric: "tabular-nums" }}>
              {sumy.join("   ·   ")}
            </text>
          ))}
      </SvgPart>

      <Guzik x={cx - bw / 2} y={by} w={bw} h={bh} label={gracz.running ? "pauza" : gracz.paused ? "▶ dalej" : lok.po ? "↺ jeszcze raz" : "▶ wyślij neutron"} opis={gracz.running ? "pauza" : gracz.paused ? "dalej" : lok.po ? "jeszcze raz" : "wyślij neutron"} onClick={() => (gracz.running || gracz.paused ? gracz.toggle() : setLok(lok.po ? { po: true, nr: lok.nr + 1 } : { po: true, nr: lok.nr }))} fs={narrow ? 17 : 16} />
    </>
  );
}

/* ═════════════════════════ reakcja łańcuchowa w rdzeniu ═════════════════════════ */

type Los = "rozszczepia" | "pret" | "woda" | "ucieka" | "za-szybki";
interface Tor {
  pts: Pt[];
  los: Los;
  /** cel – jądro, które rozszczepi (gdy los = rozszczepia) */
  cel?: Pt;
}
const T_RDZ = 3.0;

function dlugosc(p: Pt[]): number {
  let L = 0;
  for (let i = 1; i < p.length; i++) L += Math.hypot(p[i]!.x - p[i - 1]!.x, p[i]!.y - p[i - 1]!.y);
  return L;
}
function punktNa(p: Pt[], u: number): Pt {
  let zost = dlugosc(p) * clamp(u, 0, 1);
  for (let i = 1; i < p.length; i++) {
    const seg = Math.hypot(p[i]!.x - p[i - 1]!.x, p[i]!.y - p[i - 1]!.y);
    if (zost <= seg || i === p.length - 1) {
      const f = seg > 0 ? Math.min(1, zost / seg) : 0;
      return { x: lerp(p[i - 1]!.x, p[i]!.x, f), y: lerp(p[i - 1]!.y, p[i]!.y, f) };
    }
    zost -= seg;
  }
  return p[p.length - 1]!;
}

function Rdzen({ W, narrow, naEkranie }: { W: number; narrow: boolean; naEkranie: boolean }) {
  const scene = useScene();
  const prety = clamp(Math.round((Number(useSceneValue("prety", 50)) || 0) / 25) * 25, 0, 100);
  const moderator = !!useSceneValue("moderator", true);
  const s = prety / 100;
  const fs = narrow ? 17 : 15;
  const t = useRun(`${prety}|${moderator}|${scene.step}`, T_RDZ, scene.motion > 0, naEkranie);

  /* geometria rdzenia */
  const mx = 12;
  const pitch = (W - 2 * mx) / 4;
  const fw = Math.min(64, pitch * 0.56);
  const yA = narrow ? 46 : 52;
  const Hc = narrow ? 192 : 206;
  const yB = yA + Hc;
  const cw = narrow ? 14 : 16;
  const Xp = (i: number) => mx + (i + 0.5) * pitch;
  const Xk = (k: number) => mx + (k + 1) * pitch;
  const Y = (g: number) => yA + g * Hc;
  const kol = fw * 0.23;
  const jadro = (pret: number, strona: number, rzad: number): Pt => ({ x: Xp(pret) + strona * kol, y: Y((rzad + 0.5) / 6) });
  const rj = narrow ? 9.5 : 10.5;

  /* cztery rozszczepienia i losy dziesięciu neutronów */
  const A = jadro(0, 1, 1);
  const B = jadro(1, 1, 3);
  const C = jadro(2, -1, 2);
  const D = jadro(3, -1, 4);
  const zrodla = [A, B, C, D];
  const zyg = (a: Pt, b: Pt, znak: number): Pt[] => {
    const n = 3;
    const out: Pt[] = [];
    for (let i = 1; i < n; i++) out.push({ x: lerp(a.x, b.x, i / n), y: lerp(a.y, b.y, i / n) + (i % 2 ? znak : -znak) * 9 });
    return out;
  };
  /** tor przez kanał pręta regulacyjnego `k` na głębokości `g` (ułamek wysokości rdzenia) do jądra `cel` */
  const przezKanal = (z: Pt, k: number, g: number, cel: Pt): Tor => {
    const krzyz = { x: Xk(k), y: Y(g) };
    if (!moderator) {
      const dx = cel.x - z.x;
      const dy = cel.y - z.y;
      const f = dx > 0 ? (W - mx + 8 - z.x) / dx : (mx - 8 - z.x) / dx;
      return { pts: [z, { x: z.x + dx * f, y: clamp(z.y + dy * f, yA - 6, yB + 6) }], los: "za-szybki" };
    }
    if (g < s) return { pts: [z, ...zyg(z, krzyz, 1), { x: krzyz.x - Math.sign(krzyz.x - z.x) * (cw / 2 - 2), y: krzyz.y }], los: "pret" };
    return { pts: [z, ...zyg(z, krzyz, 1), krzyz, ...zyg(krzyz, cel, -1), cel], los: "rozszczepia", cel };
  };
  const przezWode = (z: Pt, cel: Pt): Tor => {
    if (!moderator) {
      const dx = cel.x - z.x;
      const dy = cel.y - z.y;
      const f = dx > 0 ? (W - mx + 8 - z.x) / dx : (mx - 8 - z.x) / dx;
      return { pts: [z, { x: z.x + dx * f, y: clamp(z.y + dy * f, yA - 6, yB + 6) }], los: "za-szybki" };
    }
    const sr = { x: (z.x + cel.x) / 2, y: (z.y + cel.y) / 2 };
    return { pts: [z, ...zyg(z, sr, 1), sr, ...zyg(sr, cel, -1), cel], los: "rozszczepia", cel };
  };
  const tory: Tor[] = [
    przezKanal(A, 0, 0.125, jadro(1, -1, 0)),
    przezKanal(A, 0, 0.625, jadro(1, -1, 4)),
    { pts: [A, { x: mx - 8, y: Y(0.1) }], los: "ucieka" },
    przezWode(B, jadro(2, -1, 4)),
    { pts: [B, { x: Xk(1) - 15, y: Y(0.74) }, { x: Xk(1) - 5, y: Y(0.85) }], los: "woda" },
    przezWode(C, jadro(1, 1, 1)),
    { pts: [C, { x: Xk(1) + 12, y: Y(0.3) }, { x: Xk(1) + 3, y: Y(0.14) }], los: "woda" },
    przezKanal(D, 2, 0.375, jadro(2, 1, 1)),
    przezKanal(D, 2, 0.875, jadro(2, 1, 5)),
    { pts: [D, { x: W - mx + 8, y: Y(0.52) }], los: "ucieka" },
  ];
  const ile = (l: Los) => tory.filter((q) => q.los === l).length;
  const nPret = ile("pret");
  const nNowe = ile("rozszczepia");
  const nStraty = 10 - nPret - nNowe;
  const k = nNowe / 4;
  const werdykt = k > 1 ? "reakcja narasta" : k === 1 ? "reakcja stała" : "reakcja wygasa";
  const kolorW = k > 1 ? F.plus : k === 1 ? F.accent : F.cold;

  const lot = faza(t, 0.45, 2.2);
  const blysk = smooth(faza(t, 0, 0.5));
  const koniec = faza(t, 2.2, 2.7);
  const cele = tory.filter((q) => q.los === "rozszczepia").map((q) => q.cel!);
  const jestCelem = (p: Pt) => cele.some((c) => Math.abs(c.x - p.x) < 1 && Math.abs(c.y - p.y) < 1);
  const jestZrodlem = (p: Pt) => zrodla.some((c) => Math.abs(c.x - p.x) < 1 && Math.abs(c.y - p.y) < 1);

  /* wykres pokoleń */
  const pok = Array.from({ length: 6 }, (_, i) => 100 * k ** i);
  const skala = Math.max(100, pok[5]!);
  const gx0 = narrow ? 16 : W / 2 + 14;
  const gx1 = W - 16;
  const gBase = narrow ? 392 : 396;
  const gH = narrow ? 52 : 84;
  const slupW = (gx1 - gx0) / 6;

  const ty = narrow ? 258 : yB + 28;

  return (
    <>
      {/* woda (moderator) */}
      <SvgPart id="moderator" anchor={[Xk(1), yB - 20]}>
        <rect x={mx} y={yA} width={W - 2 * mx} height={Hc} rx={10} fill={WODA} fillOpacity={moderator ? 0.13 : 0.03} stroke={F.line} strokeWidth={1.4} />
        {!moderator &&
          Array.from({ length: 14 }, (_, i) => <circle key={i} cx={Xk(i % 3) + ((i * 37) % 30) - 15} cy={Y(0.08 + ((i * 0.173) % 0.86))} r={4 + (i % 3) * 2} fill="none" stroke={WODA} strokeOpacity={0.4} strokeWidth={1.2} />)}
        <text x={Xp(3)} y={yA - 14} textAnchor="middle" fontSize={fs - 0.5} fill={moderator ? WODA : F.muted} fontFamily={FONT}>
          {moderator ? "woda" : "para"}
        </text>
      </SvgPart>

      {/* pręty paliwowe z jądrami uranu-235 */}
      <SvgPart id="paliwo" anchor={[Xp(0) - fw / 2 + 6, yB - 8]}>
        <text x={Xp(0)} y={yA - 14} textAnchor="middle" fontSize={fs - 0.5} fill={F.muted} fontFamily={FONT}>
          paliwo
        </text>
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={Xp(i) - fw / 2} y={yA + 3} width={fw} height={Hc - 6} rx={12} fill={F.panel} stroke={F.line} strokeWidth={1.3} />
            {[-1, 1].map((st) =>
              [0, 1, 2, 3, 4, 5].map((rz) => {
                const p = jadro(i, st, rz);
                if (jestZrodlem(p)) {
                  const sep = 3 + 6 * blysk;
                  return (
                    <g key={`${st}${rz}`}>
                      <circle cx={p.x} cy={p.y} r={rj + 5} fill="none" stroke={F.accent} strokeWidth={2} opacity={1 - 0.45 * blysk} />
                      <Malina x={p.x - sep} y={p.y - 2} r={rj * 0.62} n={4} />
                      <Malina x={p.x + sep} y={p.y + 2} r={rj * 0.55} n={3} />
                    </g>
                  );
                }
                return <Malina key={`${st}${rz}`} x={p.x} y={p.y} r={rj} ring={jestCelem(p) && koniec > 0.5 ? F.accent : undefined} />;
              }),
            )}
          </g>
        ))}
      </SvgPart>

      {/* pręty regulacyjne */}
      <SvgPart id="prety" anchor={[Xk(0) + 18, Math.max(yA + 14, Y(s) - 14)]}>
        <text x={Xk(1)} y={yA - 14} textAnchor="middle" fontSize={fs - 0.5} fill={PRET} fontFamily={FONT}>
          pręty regulacyjne
        </text>
        {[0, 2].map((kn) => (
          <g key={kn}>
            <line x1={Xk(kn)} y1={yA} x2={Xk(kn)} y2={yB} stroke={PRET} strokeOpacity={0.25} strokeWidth={1} strokeDasharray="2 5" />
            <rect className="rj-pret" x={Xk(kn) - cw / 2} y={4} width={cw} height={Math.max(0, Y(s) - 4)} rx={4} fill={PRET} stroke={J.kontur} strokeWidth={1} />
          </g>
        ))}
      </SvgPart>

      {/* neutrony i ich tory */}
      <SvgPart id="neutrony" anchor={[A.x + 26, A.y + 30]}>
        {tory.map((q, i) => {
          if (q.los === "woda" || q.los === "ucieka") return null;
          const L = dlugosc(q.pts);
          const glowa = punktNa(q.pts, lot);
          return (
            <g key={i}>
              <polyline points={q.pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")} fill="none" stroke={J.neutron} strokeWidth={q.los === "za-szybki" ? 1.8 : 2.4} strokeOpacity={q.los === "za-szybki" ? 0.6 : 1} strokeDasharray={`${(L * lot).toFixed(1)} ${L.toFixed(1)}`} strokeLinejoin="round" />
              <circle cx={glowa.x} cy={glowa.y} r={4.2} fill={q.los === "pret" && lot >= 1 ? PRET : J.neutron} stroke={J.kontur} strokeWidth={1} />
            </g>
          );
        })}
      </SvgPart>
      <SvgPart id="straty" anchor={[Xk(1) + 22, Y(0.14)]}>
        {tory.map((q, i) => {
          if (q.los !== "woda" && q.los !== "ucieka") return null;
          const L = dlugosc(q.pts);
          const glowa = punktNa(q.pts, lot);
          const kon = q.pts[q.pts.length - 1]!;
          return (
            <g key={i} opacity={0.75}>
              <polyline points={q.pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")} fill="none" stroke={J.neutron} strokeWidth={1.6} strokeOpacity={0.6} strokeDasharray={`${(L * lot).toFixed(1)} ${L.toFixed(1)}`} />
              {lot >= 1 && q.los === "woda" ? (
                <path d={`M${kon.x - 4.5},${kon.y - 4.5} L${kon.x + 4.5},${kon.y + 4.5} M${kon.x + 4.5},${kon.y - 4.5} L${kon.x - 4.5},${kon.y + 4.5}`} stroke={F.text} strokeWidth={2} strokeLinecap="round" />
              ) : (
                <circle cx={glowa.x} cy={glowa.y} r={4} fill={J.neutron} stroke={J.kontur} strokeWidth={1} />
              )}
            </g>
          );
        })}
      </SvgPart>

      {/* bilans neutronów */}
      <SvgPart id="bilans" anchor={[narrow ? W - 24 : W / 2 - 20, ty - 4]}>
        <rect x={8} y={ty - 18} width={narrow ? W - 16 : W / 2 - 8} height={narrow ? 62 : 100} fill="transparent" />
        <g fontFamily={FONT} fontSize={fs - 0.5}>
          <text x={16} y={ty} fill={F.text}>
            {moderator ? "4 rozszczepienia dają 10 neutronów" : "bez wody neutrony są za szybkie"}
          </text>
          <text x={16} y={ty + 22} fill={F.muted}>
            <tspan fill={PRET}>{`pręty: ${nPret}`}</tspan>
            {`  ·  straty: ${nStraty}  ·  `}
            <tspan fill={F.accent}>{`nowe rozszczepienia: ${nNowe}`}</tspan>
          </text>
          <text x={16} y={ty + (narrow ? 48 : 54)} fontSize={narrow ? 20 : 21} fontWeight={700} fill={kolorW}>
            {`${werdykt}: 4 → ${nNowe}`}
          </text>
          {!narrow && (
            <>
              <text x={16} y={ty + 84} fill={F.muted}>
                Zygzak toru: neutron zwalnia
              </text>
              <text x={16} y={ty + 105} fill={F.muted}>
                w zderzeniach z cząsteczkami wody.
              </text>
            </>
          )}
        </g>
      </SvgPart>

      {/* kolejne pokolenia */}
      <SvgPart id="pokolenia" anchor={[gx1 - 8, gBase + 30]}>
        <rect x={gx0 - 4} y={gBase - gH - 22} width={gx1 - gx0 + 8} height={gH + 62} fill="transparent" />
        <line x1={gx0} y1={gBase} x2={gx1} y2={gBase} stroke={F.line} strokeWidth={1.4} />
        {pok.map((v, i) => {
          const h = Math.max(v > 0.5 ? 2 : 0, (v / skala) * gH);
          const x = gx0 + i * slupW;
          return (
            <g key={i} fontFamily={FONT} textAnchor="middle">
              <rect className="rj-slup" x={x + slupW * 0.2} y={gBase - h} width={slupW * 0.6} height={h} rx={3} fill={kolorW} fillOpacity={i === 0 ? 0.5 : 0.85} />
              <text x={x + slupW / 2} y={gBase - h - 6} fontSize={fs - 0.5} fontWeight={600} fill={F.text} style={{ fontVariantNumeric: "tabular-nums" }}>
                {Math.round(v)}
              </text>
              <text x={x + slupW / 2} y={gBase + 18} fontSize={fs - 0.5} fill={F.muted}>
                {i + 1}
              </text>
            </g>
          );
        })}
        <text x={(gx0 + gx1) / 2} y={gBase + 38} textAnchor="middle" fontSize={fs - 0.5} fill={F.muted} fontFamily={FONT}>
          {narrow ? "liczba rozszczepień w pokoleniach" : "rozszczepienia w pokoleniach"}
        </text>
      </SvgPart>
    </>
  );
}

/* ═════════════════════════ elektrownia: trzy obiegi wody ═════════════════════════ */

const O1 = F.hot;
const O1_ZIMNY = "#b8683a";
const O2_PARA = "#ddd6ff";
const O2_WODA = F.violet;
const O3 = F.cold;
const O3_CIEPLY = "#a5dcc9";

function Elektrownia({ W, narrow }: { W: number; narrow: boolean }) {
  const scene = useScene();
  const moc = clamp(Number(useSceneValue("moc", 100)) || 0, 0, 100) / 100;
  const graj = !!useSceneValue("odtwarzaj", false);
  const ozyw = useOzywienie(`${Math.round(moc * 100)}|${scene.step}`, 5, scene.motion > 0);
  const czas = useCzas((graj || ozyw) && scene.motion > 0 && moc > 0);
  const fs = narrow ? 17 : 15;
  const sx = W / 424;
  const x = (v: number) => Math.round(v * sx * 10) / 10;
  const rura = narrow ? 6 : 6.5;
  const przes = -czas * 46 * (0.35 + 0.65 * moc);

  const rurka = (d: string, kolor: string) => (
    <>
      <path d={d} fill="none" stroke={kolor} strokeWidth={rura} strokeLinecap="round" strokeLinejoin="round" />
      {moc > 0 && <path d={d} fill="none" stroke={J.kontur} strokeOpacity={0.55} strokeWidth={rura * 0.42} strokeLinecap="round" strokeDasharray="3 15" strokeDashoffset={przes} />}
    </>
  );
  const grot = (px: number, py: number, kat: number, kolor: string) => (
    <path d="M-7,-7 L6,0 L-7,7 Z" transform={`translate(${px} ${py}) rotate(${kat})`} fill={kolor} stroke={J.kontur} strokeWidth={1.2} strokeLinejoin="round" />
  );
  const pompa = (px: number, py: number, kolor: string) => (
    <g transform={`translate(${px} ${py})`}>
      <circle r={9.5} fill="#16152a" stroke={kolor} strokeWidth={2.2} />
      <path d="M-3.5,-5 L5,0 L-3.5,5 Z" fill={kolor} transform={`rotate(${(czas * 220 * moc) % 360})`} />
    </g>
  );

  const pretY = 196 + (1 - moc) * 50;
  const th = Math.round((3400 * moc) / 100) * 100;
  const el = Math.round((1100 * moc) / 50) * 50;
  const lopatki = (czas * 30 * moc) % 11;

  return (
    <>
      {/* obudowa bezpieczeństwa */}
      <SvgPart id="obudowa" anchor={[x(22), 104]}>
        <path d={`M${x(8)},328 V118 A${x(96)},100 0 0 1 ${x(200)},118 V328 Z`} fill={F.panel} stroke={F.muted} strokeWidth={3} strokeLinejoin="round" />
      </SvgPart>

      {/* obieg 3: skraplacz ↔ chłodnia kominowa */}
      <SvgPart id="obieg-3" anchor={[x(314), 286]}>
        {rurka(`M${x(340)},376 H${x(314)} V196 H${x(250)} V180`, O3)}
        {rurka(`M${x(250)},180 V168 H${x(331)} V300 H${x(346)}`, O3_CIEPLY)}
        {grot(x(314), 270, -90, O3)}
        {grot(x(331), 240, 90, O3_CIEPLY)}
      </SvgPart>

      {/* chłodnia kominowa */}
      <SvgPart id="chlodnia" anchor={[x(398), 276]}>
        {moc > 0 &&
          [0, 1, 2, 3].map((i) => (
            <ellipse key={i} cx={x(371) + [0, 12, -8, 6][i]! + Math.sin(czas * 0.9 + i) * 2} cy={236 - i * 17 - ((czas * 5) % 6)} rx={(20 + i * 4) * (0.6 + 0.4 * moc)} ry={(11 + i * 2) * (0.6 + 0.4 * moc)} fill="#f2f1f8" opacity={(0.34 - i * 0.07) * (0.4 + 0.6 * moc)} />
          ))}
        <path d={`M${x(336)},388 Q${x(354)},318 ${x(347)},252 H${x(395)} Q${x(388)},318 ${x(406)},388 Z`} fill="#16152a" stroke={F.muted} strokeWidth={2} strokeLinejoin="round" />
        <path d={`M${x(340)},380 H${x(402)}`} stroke={O3} strokeWidth={4} strokeLinecap="round" />
        <path d={`M${x(352)},302 H${x(390)}`} stroke={O3_CIEPLY} strokeWidth={2} strokeDasharray="2 5" />
        <text x={x(371)} y={408} textAnchor="middle" fontSize={fs - 0.5} fill={F.text} fontFamily={FONT}>
          chłodnia
        </text>
        <text x={x(371)} y={428} textAnchor="middle" fontSize={fs - 0.5} fill={F.text} fontFamily={FONT}>
          kominowa
        </text>
      </SvgPart>

      {/* obieg 2: wytwornica → turbina → skraplacz → wytwornica */}
      <SvgPart id="obieg-2" anchor={[x(208), 52]}>
        {rurka(`M${x(150)},78 V66 H${x(240)}`, O2_PARA)}
        {rurka(`M${x(292)},92 V150`, O2_PARA)}
        {rurka(`M${x(236)},190 H${x(214)} V214 H${x(178)}`, O2_WODA)}
        {grot(x(200), 66, 0, O2_PARA)}
        {grot(x(292), 124, 90, O2_PARA)}
        {pompa(x(214), 202, O2_WODA)}
      </SvgPart>

      {/* skraplacz */}
      <SvgPart id="skraplacz" anchor={[x(246), 150]}>
        <rect x={x(236)} y={150} width={x(326) - x(236)} height={56} rx={10} fill="#16152a" fillOpacity={0.35} stroke={F.muted} strokeWidth={2} />
        <text x={x(270)} y={227} textAnchor="middle" fontSize={fs - 0.5} fill={F.text} fontFamily={FONT}>
          skraplacz
        </text>
      </SvgPart>

      {/* turbina i generator */}
      <SvgPart id="turbina" anchor={[x(250), 40]}>
        <path d={`M${x(240)},54 L${x(306)},40 V92 L${x(240)},78 Z`} fill="#16152a" stroke={O2_PARA} strokeWidth={2} strokeLinejoin="round" />
        {[0, 1, 2, 3, 4].map((i) => {
          const u = ((i * 11 + lopatki) % 55) / 55;
          const xx = x(240) + u * (x(306) - x(240));
          return <line key={i} x1={xx} y1={54 - 14 * u + 3} x2={xx} y2={78 + 14 * u - 3} stroke={O2_PARA} strokeOpacity={0.7} strokeWidth={2} />;
        })}
        <text x={x(273)} y={30} textAnchor="middle" fontSize={fs - 0.5} fill={F.text} fontFamily={FONT}>
          turbina
        </text>
      </SvgPart>
      <SvgPart id="generator" anchor={[x(392), 44]}>
        <line x1={x(306)} y1={66} x2={x(328)} y2={66} stroke={F.metal} strokeWidth={5} />
        <rect x={x(328)} y={44} width={x(400) - x(328)} height={44} rx={12} fill="#16152a" stroke={F.accent} strokeWidth={2} />
        <path d={`M${x(368)},50 L${x(357)},68 H${x(366)} L${x(360)},82 L${x(374)},63 H${x(365)} Z`} fill={moc > 0 ? F.accent : F.dim} />
        <text x={x(364)} y={30} textAnchor="middle" fontSize={fs - 0.5} fill={F.text} fontFamily={FONT}>
          generator
        </text>
        <text x={x(360)} y={110} textAnchor="middle" fontSize={fs - 0.5} fontWeight={700} fill={F.accent} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {`prąd: ${el} MW`}
        </text>
      </SvgPart>

      {/* wytwornica pary */}
      <SvgPart id="wytwornica" anchor={[x(132), 92]}>
        <rect x={x(122)} y={78} width={x(178) - x(122)} height={164} rx={22} fill="#16152a" stroke={F.muted} strokeWidth={2} />
        <rect x={x(124)} y={150} width={x(176) - x(124)} height={90} rx={18} fill={O2_WODA} fillOpacity={0.22} />
        {moc > 0 && [0, 1, 2].map((i) => <circle key={i} cx={x(134) + i * x(11)} cy={138 - ((czas * 14 + i * 9) % 26)} r={2.6} fill={O2_PARA} opacity={0.7} />)}
        <text x={x(196)} y={302} textAnchor="end" fontSize={fs - 0.5} fill={F.text} fontFamily={FONT}>
          wytwornica
        </text>
        <text x={x(196)} y={320} textAnchor="end" fontSize={fs - 0.5} fill={F.text} fontFamily={FONT}>
          pary
        </text>
      </SvgPart>

      {/* obieg 1: rdzeń ↔ wytwornica (zamknięty w obudowie) */}
      <SvgPart id="obieg-1" anchor={[x(104), 160]}>
        {rurka(`M${x(84)},176 H${x(140)} V120 H${x(151)}`, O1)}
        {rurka(`M${x(151)},120 H${x(162)} V282 H${x(54)} V262`, O1_ZIMNY)}
        {grot(x(106), 176, 0, O1)}
        {pompa(x(104), 282, O1_ZIMNY)}
      </SvgPart>

      {/* reaktor */}
      <SvgPart id="reaktor" anchor={[x(34), 150]}>
        <rect x={x(24)} y={138} width={x(84) - x(24)} height={124} rx={22} fill="#16152a" stroke={F.muted} strokeWidth={2} />
        <rect x={x(31)} y={192} width={x(77) - x(31)} height={60} rx={8} fill={O1} fillOpacity={0.1 + 0.3 * moc} />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1={x(36) + i * x(9)} y1={198} x2={x(36) + i * x(9)} y2={248} stroke={F.copper} strokeWidth={3} strokeLinecap="round" />
        ))}
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={x(40.5) + i * x(9)} y1={126} x2={x(40.5) + i * x(9)} y2={pretY} stroke={PRET} strokeWidth={3} strokeLinecap="round" />
        ))}
        <text x={x(50)} y={302} textAnchor="middle" fontSize={fs - 0.5} fill={F.text} fontFamily={FONT}>
          reaktor
        </text>
      </SvgPart>

      {/* legenda i bilans mocy */}
      <g fontFamily={FONT} fontSize={fs - 0.5}>
        {[
          { k: O1, s: "obieg 1 – gorąca woda z rdzenia" },
          { k: O2_WODA, s: "obieg 2 – para i woda turbiny" },
          { k: O3, s: "obieg 3 – woda chłodząca" },
        ].map((o, i) => (
          <g key={i}>
            <line x1={12} y1={348 + i * 22} x2={30} y2={348 + i * 22} stroke={o.k} strokeWidth={6} strokeLinecap="round" />
            <text x={38} y={353.5 + i * 22} fill={F.text}>
              {o.s}
            </text>
          </g>
        ))}
        <text x={12} y={424} fill={F.muted} style={{ fontVariantNumeric: "tabular-nums" }}>
          {`${th} MW ciepła → ${el} MW prądu`}
        </text>
      </g>
    </>
  );
}

export default function ReaktorJadrowy() {
  const widok = String(useSceneValue("widok", "rdzen"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, widok === "elektrownia" ? 640 : 720);
  const narrow = W < 500;
  const naEkranie = useNaEkranie(svgRef);
  const opis = widok === "elektrownia" ? "Schemat elektrowni jądrowej: trzy rozdzielone obiegi wody" : widok === "rozszczepienie" ? "Rozszczepienie jądra uranu-235 przez neutron" : "Reakcja łańcuchowa w rdzeniu reaktora z prętami regulacyjnymi";
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      <style>{`${STYL_GUZIKA}
        .rj-pret { transition: height .5s ease; }
        .rj-slup { transition: y .45s ease, height .45s ease; }
        @media (prefers-reduced-motion: reduce) { .rj-pret, .rj-slup { transition: none; } }
      `}</style>
      {widok === "elektrownia" ? <Elektrownia W={W} narrow={narrow} /> : widok === "rozszczepienie" ? <Rozszczepienie W={W} narrow={narrow} naEkranie={naEkranie} /> : <Rdzen W={W} narrow={W < 700} naEkranie={naEkranie} />}
    </SvgStage>
  );
}
