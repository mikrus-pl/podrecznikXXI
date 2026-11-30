/**
 * Drzewko, tabelka i losowanie (SVG) – reguła mnożenia i prawdopodobieństwo klasyczne (kl. VIII).
 *
 * Trzy widoki (`widok`):
 * - "drzewko" / "tabelka" – reguła mnożenia na przykładach z lekcji: `temat` "obiad" (zupy × drugie dania,
 *   3 · 4 = 12 zestawów) albo "trasy" (ścieżki A → B × drogi B → C, 3 · 5 = 15, plus obwodnice A → C „albo”:
 *   + 2 = 17). Drzewko rośnie etapami (`etap`: 0 start, 1 – gałęzie 1. wyboru, 2 – z końca każdej gałęzi
 *   gałęzie 2. wyboru, 3 – obwodnice). Tabelka par ma te same numery co końcówki drzewka. Kliknięcie końcówki
 *   albo pola zaznacza parę (ścieżka w drzewku, pole w tabelce). Na szerokim płótnie oba rysunki obok siebie.
 *   `temat` "cyfry" – tabelka 10 × 10 par cyfr (00…99), `warunek`: "pin" (100), "pin-rozne" (90), "liczba"
 *   (zero na początku odpada: 90), "liczba-rozne" (81), "nieparzyste-rozne" (najpierw jedności: 5 · 8 = 40),
 *   "piatka-rozne" (podzielne przez 5, różne cyfry – dwa rozłączne przypadki: na końcu 0 → 9, na końcu 5 → 8,
 *   razem 9 + 8 = 17); pola, które odpadają, są przekreślone (kliknięcie pola mówi dlaczego).
 *   `temat` "stroj" – to samo drzewko co „obiad”, ale koszulki × spodnie (lekcja LO kl. IV: 3 · 4 = 12 strojów).
 * - "symulator" – doświadczenie losowe (`doswiadczenie`: moneta, kostka, dwie-monety, dwie-kostki, kula,
 *   dwie-kule ze zwracaniem albo bez) i zdarzenie A (`zdarzenie`, lista w pliku pomocniczym). Po lewej wszystkie
 *   wyniki elementarne (dla dwóch kostek tabelka 6 × 6 sum albo iloczynów, dla dwóch kul tabelka par kul
 *   z przekreśloną przekątną bez zwracania); sprzyjające A – w kolorze akcentu, dopełnienie A′ (`dopelnienie`)
 *   – fioletowe. P(A) = m/n liczone dokładnie (ułamek zwykły po skróceniu). Przyciski „losuj”, „+10”, „+100”,
 *   „+1000” dokładają próby (seria biegnie ok. 2–3 s, przycisk w trakcie – „pauza”, potem „dalej”), „↺” – od nowa
 *   z nowym losowaniem. Losowanie powtarzalne (`seeded`, `ziarno`). Wykres: częstość A po każdej próbie
 *   (oś prób logarytmiczna 1…10 000) i przerywana linia P(A).
 *
 * Elementy (id → YAML `parts`):
 *   drzewko: "wzor", "korzen", "etap1", "etap2", "obwodnice", "licznik"; tabelka: "wzor", "wiersze", "kolumny",
 *   "pola", "obwodnice"; cyfry: "wzor", "cyfry-pierwsze", "cyfry-drugie", "pola";
 *   symulator: "zdarzenie", "wyniki", "ostatni", "czestosc", "prawdopodobienstwo", "wykres", "losowanie".
 * Stan / params: widok, temat, m (1–4), n (1–5), obwodnice (0–2), etap (0–3), zaznacz (numer pary), warunek,
 *   ukryj (bool – wynik „?” w krokach „sprawdź”), doswiadczenie, zdarzenie, czerwone / zielone / niebieskie
 *   (liczby kul), zwracanie (bool), dopelnienie (bool), proby (ile prób wykonanych na starcie kroku), ziarno.
 * Dodatki zespołu M4 (domyślnie dawne działanie): `biale` / `czarne` – kule białe i czarne w urnie (domyślnie 0;
 *   przy nich ustaw czerwone: 0 i niebieskie: 0), zdarzenia "dwie-biale", "dwie-czarne", "biala" (jedna kula)
 *   "rozne-oczka" i "pierwsza-wieksza" (dwie kostki: a ≠ b, a > b); `temat: stroj`; `warunek: piatka-rozne`.
 */
import { useMemo, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { usePlayer, useStanKroku } from "../fizyka/rozpad-jadra-wspolne";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import {
  DOSWIADCZENIA,
  KULA,
  ZDARZENIA,
  Kostka,
  KulaSvg,
  MAX_PROB,
  Moneta,
  Przycisk,
  STYL_PRZYCISKOW,
  Zapis,
  dopasuj,
  etykietaKuli,
  forma,
  ileWynikow,
  losujCiag,
  mozliwy,
  skroc,
  szer,
  szerZapisu,
  trafienia,
  wszystkieWyniki,
  wynikCiagu,
  zbudujDosw,
  znajdzZdarzenie,
  type Dosw,
  type DoswId,
  type Kawalek,
  type Zdarzenie,
} from "./drzewko-i-tabelka-losowania-wspolne";

const H = 470;

const calk = (v: unknown, lo: number, hi: number, def: number) => {
  const x = Math.round(Number(v));
  return Number.isFinite(x) ? Math.min(hi, Math.max(lo, x)) : def;
};

/** Napis z kolorowymi kawałkami (tspan). */
function Linia({ x, y, fs, czesci, anchor = "middle", weight = 700 }: { x: number; y: number; fs: number; czesci: { t: string; fill?: string }[]; anchor?: "start" | "middle" | "end"; weight?: number }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={fs} fontWeight={weight} fontFamily={FONT} fill={P.text} style={{ whiteSpace: "pre" }}>
      {czesci.map((c, i) => (
        <tspan key={i} fill={c.fill}>
          {c.t}
        </tspan>
      ))}
    </text>
  );
}
const dlugosc = (c: { t: string }[]) => c.reduce((s, p) => s + p.t.length, 0);

export default function DrzewkoITabelkaLosowania() {
  const widok = String(useSceneValue("widok", "drzewko"));
  const temat = String(useSceneValue("temat", "obiad"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 420, 1000, 540);
  let opis = "Reguła mnożenia: drzewko możliwości";
  if (widok === "symulator") opis = "Symulator doświadczenia losowego";
  else if (temat === "cyfry") opis = "Tabelka par cyfr";
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      <style>{STYL_PRZYCISKOW}</style>
      {widok === "symulator" ? <Symulator W={W} /> : temat === "cyfry" ? <Cyfry W={W} /> : <Drzewko W={W} tabelka={widok === "tabelka"} />}
    </SvgStage>
  );
}

/* ═════════════════════════ reguła mnożenia: drzewko i tabelka par ═════════════════════════ */

const ZUPY = ["pomidorowa", "rosół", "żurek", "ogórkowa"];
const DANIA = ["pierogi", "kotlet", "makaron", "ryba", "gulasz"];

type Formy = readonly [string, string, string];
/** Napisy drzewka „wybór 1 i wybór 2” (temat obiad – kl. VIII, temat stroj – LO kl. IV). */
const SLOWNIK: Record<"obiad" | "stroj", { l1: string[]; l2: string[]; nag1: string; nag2: string; f1: Formy; f1z: Formy; f2: Formy; start: string; razem: Formy }> = {
  obiad: {
    l1: ZUPY,
    l2: DANIA,
    nag1: "zupa",
    nag2: "drugie danie",
    f1: ["zupa", "zupy", "zup"],
    f1z: ["zupy", "zup", "zup"],
    f2: ["drugie danie", "drugie dania", "drugich dań"],
    start: "do każdej zupy dobierzemy drugie danie",
    razem: ["zestaw", "zestawy", "zestawów"],
  },
  stroj: {
    l1: ["biała", "czarna", "niebieska", "szara"],
    l2: ["dżinsy", "dresy", "szorty", "chinosy", "sztruksy"],
    nag1: "koszulka",
    nag2: "spodnie",
    f1: ["koszulka", "koszulki", "koszulek"],
    f1z: ["koszulki", "koszulek", "koszulek"],
    f2: ["para spodni", "pary spodni", "par spodni"],
    start: "do każdej koszulki dobierzemy spodnie",
    razem: ["strój", "stroje", "strojów"],
  },
};

interface Lisc {
  idx: number;
  i?: number;
  j?: number;
  o?: number;
  y: number;
}

function Drzewko({ W, tabelka }: { W: number; tabelka: boolean }) {
  const scene = useScene();
  const tematRaw = String(useSceneValue("temat", "obiad"));
  const trasy = tematRaw === "trasy";
  const sl = SLOWNIK[tematRaw === "stroj" ? "stroj" : "obiad"];
  const m = calk(useSceneValue("m", 3), 1, 4, 3);
  const n = calk(useSceneValue("n", trasy ? 5 : 4), 1, 5, 4);
  const obwIn = calk(useSceneValue("obwodnice", 0), 0, 2, 0);
  const obw = trasy ? obwIn : 0;
  const etap = calk(useSceneValue("etap", 3), 0, 3, 3);
  const ukryj = !!useSceneValue("ukryj", false);
  const zaznacz = calk(useSceneValue("zaznacz", 0), 0, 40, 0);
  const [wybor, setWybor] = useStanKroku<number>(`${trasy}|${m}|${n}|${obw}|${zaznacz}|${scene.step}`, () => zaznacz);
  const g = useTween([etap >= 1 ? 1 : 0, etap >= 2 ? 1 : 0, etap >= 3 ? 1 : 0], 4, scene.motion > 0);
  const [g1, g2, g3] = [g[0]!, g[1]!, g[2]!];

  const wide = W >= 820;
  const pokazDrzewo = wide || !tabelka;
  const pokazTabele = wide || tabelka;

  const l1 = (i: number) => (trasy ? `ścieżka ${i + 1}` : sl.l1[i]!);
  const l2 = (j: number) => (trasy ? `droga ${j + 1}` : sl.l2[j]!);
  const lo = (o: number) => `obwodnica ${o + 1}`;
  const L = m * n + obw;
  const pokazane = etap >= 3 ? L : etap >= 2 ? m * n : 0;
  const wyb = wybor > 0 && wybor <= pokazane ? wybor : 0;
  const klik = (idx: number) => (e: { stopPropagation(): void }) => {
    e.stopPropagation();
    setWybor(wybor === idx ? 0 : idx);
  };

  /* ── nagłówek: wzór ── */
  const cz: { t: string; fill?: string }[] = [];
  const wynik = (v: number) => (ukryj ? "?" : String(v));
  if (trasy) {
    if (etap <= 1) cz.push({ t: "A → B: " }, { t: String(m), fill: P.x }, { t: ` ${forma(m, ["ścieżka", "ścieżki", "ścieżek"])}` });
    else {
      cz.push({ t: String(m), fill: P.x }, { t: " · " }, { t: String(n), fill: P.y });
      if (etap >= 3 && obw) cz.push({ t: " + " }, { t: String(obw) });
      const tot = etap >= 3 ? L : m * n;
      cz.push({ t: " = " }, { t: wynik(tot), fill: P.accent }, { t: ` ${ukryj ? "tras" : forma(tot, ["trasa", "trasy", "tras"])}` });
    }
  } else if (etap <= 1) cz.push({ t: String(m), fill: P.x }, { t: ` ${forma(m, sl.f1)} do wyboru` });
  else cz.push({ t: String(m), fill: P.x }, { t: " · " }, { t: String(n), fill: P.y }, { t: " = " }, { t: wynik(m * n), fill: P.accent }, { t: ` ${ukryj ? sl.razem[2] : forma(m * n, sl.razem)}` });
  const fsWzor = Math.min(22, (W - 24) / (dlugosc(cz) * 0.58));

  let pod: { t: string; fill?: string }[];
  if (wyb) {
    const lf = wyb <= m * n ? { i: Math.floor((wyb - 1) / n), j: (wyb - 1) % n } : null;
    if (trasy)
      pod = lf
        ? [{ t: `trasa ${wyb}: ` }, { t: l1(lf.i), fill: P.x }, { t: ", potem " }, { t: l2(lf.j), fill: P.y }]
        : [{ t: `trasa ${wyb}: ` }, { t: lo(wyb - m * n - 1) }, { t: " (prosto do C)" }];
    else pod = [{ t: `${sl.razem[0]} ${wyb}: ` }, { t: l1(lf!.i), fill: P.x }, { t: " + " }, { t: l2(lf!.j), fill: P.y }];
  } else if (trasy) pod = [{ t: "A → B " }, { t: "i potem", fill: P.text }, { t: " B → C" }, ...(obw && etap >= 3 ? [{ t: " albo", fill: P.text }, { t: " prosto A → C" }] : [])];
  else if (etap <= 1) pod = [{ t: sl.start }];
  else pod = [{ t: "do " }, { t: "każdej", fill: P.text }, { t: ` z ${m} ${forma(m, sl.f1z)} – ${n} ${forma(n, sl.f2)}` }];
  const fsPod = dopasuj("x".repeat(dlugosc(pod)), 17, W - 24, 14);

  /* ── układ ── */
  const yTop = 104;
  const yBot = H - 14;
  const xA = 12;
  const xB = wide ? W * 0.56 : W - 12;
  const xT0 = wide ? W * 0.58 : 12;

  /* ── drzewko ── */
  const groups = m + (obw ? 1 : 0);
  const units = L - 1 + 0.7 * (groups - 1);
  const step = units > 0 ? Math.min(34, (yBot - yTop) / units) : 0;
  const lisc: Lisc[] = [];
  {
    let y = yTop + (yBot - yTop - step * units) / 2;
    let first = true;
    for (let i = 0; i < m; i++)
      for (let j = 0; j < n; j++) {
        if (!first) y += j === 0 ? step * 1.7 : step;
        first = false;
        lisc.push({ idx: i * n + j + 1, i, j, y });
      }
    for (let o = 0; o < obw; o++) {
      y += o === 0 ? step * 1.7 : step;
      lisc.push({ idx: m * n + o + 1, o, y });
    }
  }
  const yNode = Array.from({ length: m }, (_, i) => {
    const ys = lisc.filter((l) => l.i === i).map((l) => l.y);
    return ys.reduce((a, b) => a + b, 0) / ys.length;
  });
  const yRoot = (lisc[0]!.y + lisc[lisc.length - 1]!.y) / 2;
  const fsN = 17;
  const nodeW = Math.max(...Array.from({ length: m }, (_, i) => szer(l1(i), fsN))) + 22;
  const xRoot = xA + 16;
  const xNode = xRoot + 34 + nodeW / 2;
  const fsL = Math.min(17, Math.max(13, step * 0.86));
  const leafW = Math.max(...Array.from({ length: n }, (_, j) => szer(l2(j), fsL)), obw ? szer(lo(0), fsL) : 0);
  const xNum = xB - 4;
  const nodeR = xNode + nodeW / 2;
  const xLeaf = Math.min(xNum - 30 - leafW - 14, nodeR + Math.max(46, (xNum - nodeR - leafW - 60) * 0.5));
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const naSciezce = (l: Lisc) => wyb === l.idx;
  const wezelWybrany = (i: number) => wyb > 0 && wyb <= m * n && Math.floor((wyb - 1) / n) === i;

  const drzewo = pokazDrzewo && (
    <g>
      <g fontFamily={FONT} fontSize={16} fontWeight={600} textAnchor="middle">
        <text x={xRoot} y={yTop - 22} fill={P.muted}>
          {trasy ? "" : "start"}
        </text>
        <text x={xNode} y={yTop - 22} fill={P.x} opacity={g1}>
          {trasy ? "A → B" : sl.nag1}
        </text>
        <text x={xLeaf + leafW / 2 + 6} y={yTop - 22} fill={P.y} opacity={g2}>
          {trasy ? "B → C" : sl.nag2}
        </text>
        <text x={xNum} y={yTop - 22} textAnchor="end" fill={P.accent} opacity={g2 * (ukryj ? 0 : 1)}>
          nr
        </text>
      </g>

      <SvgPart id="etap1" anchor={[xNode + nodeW / 2 + 4, (yNode[0] ?? yRoot) - 22]}>
        {yNode.map((yn, i) => {
          const on = wezelWybrany(i);
          return (
            <g key={i} opacity={g1 > 0.01 ? 1 : 0}>
              <line x1={xRoot} y1={yRoot} x2={lerp(xRoot, xNode - nodeW / 2, g1)} y2={lerp(yRoot, yn, g1)} stroke={on ? P.accent : P.x} strokeOpacity={on ? 1 : 0.7} strokeWidth={on ? 3.2 : 2} />
              <g opacity={g1}>
                <rect x={xNode - nodeW / 2} y={yn - 16} width={nodeW} height={32} rx={10} fill={P.x} fillOpacity={0.1} stroke={on ? P.accent : P.x} strokeWidth={on ? 2.4 : 1.4} />
                <text x={xNode} y={yn + 6} textAnchor="middle" fontSize={fsN} fontWeight={600} fill={P.text} fontFamily={FONT}>
                  {l1(i)}
                </text>
              </g>
            </g>
          );
        })}
      </SvgPart>

      <SvgPart id="etap2" anchor={[xLeaf, (lisc[0]?.y ?? yRoot) - 18]}>
        {lisc
          .filter((l) => l.i !== undefined)
          .map((l) => {
            const on = naSciezce(l);
            const yn = yNode[l.i!]!;
            return (
              <g key={l.idx} className="dtl-klik" onClick={klik(l.idx)}>
                <line x1={nodeR} y1={yn} x2={lerp(nodeR, xLeaf, g2)} y2={lerp(yn, l.y, g2)} stroke={on ? P.accent : P.y} strokeOpacity={on ? 1 : 0.65} strokeWidth={on ? 3.2 : 1.6} />
                <g opacity={g2}>
                  <circle cx={xLeaf} cy={l.y} r={4.5} fill={on ? P.accent : P.y} />
                  <rect x={xLeaf + 4} y={l.y - step / 2} width={xNum - xLeaf} height={Math.max(step, 14)} fill="transparent" />
                  <text x={xLeaf + 11} y={l.y + fsL * 0.36} fontSize={fsL} fontWeight={on ? 700 : 500} fill={on ? P.accent : P.text} fontFamily={FONT}>
                    {l2(l.j!)}
                  </text>
                </g>
              </g>
            );
          })}
      </SvgPart>

      {obw > 0 && (
        <SvgPart id="obwodnice" anchor={[xLeaf - 24, (lisc[lisc.length - 1]?.y ?? yRoot) - 16]}>
          {lisc
            .filter((l) => l.o !== undefined)
            .map((l) => {
              const on = naSciezce(l);
              return (
                <g key={l.idx} className="dtl-klik" onClick={klik(l.idx)} opacity={g3}>
                  {/* łokieć: z A w dół, potem prosto do C – pod gałęziami ścieżek, nie przez nie */}
                  <path
                    d={`M${xRoot + l.o! * 7},${yRoot + 15} L${xRoot + l.o! * 7},${l.y - 12} Q${xRoot + l.o! * 7},${l.y} ${xRoot + l.o! * 7 + 12},${l.y} L${xLeaf},${l.y}`}
                    fill="none"
                    stroke={on ? P.accent : P.text}
                    strokeOpacity={on ? 1 : 0.55}
                    strokeWidth={on ? 3 : 1.6}
                    strokeDasharray="6 5"
                  />
                  <g opacity={g3}>
                    <circle cx={xLeaf} cy={l.y} r={4.5} fill={on ? P.accent : P.text} />
                    <rect x={xLeaf + 4} y={l.y - step / 2} width={xNum - xLeaf} height={Math.max(step, 14)} fill="transparent" />
                    <text x={xLeaf + 11} y={l.y + fsL * 0.36} fontSize={fsL} fontWeight={on ? 700 : 500} fill={on ? P.accent : P.text} fontFamily={FONT}>
                      {lo(l.o!)}
                    </text>
                  </g>
                </g>
              );
            })}
        </SvgPart>
      )}

      <SvgPart id="korzen" anchor={[xRoot, yRoot + 30]}>
        {trasy ? (
          <g>
            <circle cx={xRoot} cy={yRoot} r={15} fill="#0d0c22" stroke={P.text} strokeWidth={2} />
            <text x={xRoot} y={yRoot + 6} textAnchor="middle" fontSize={17} fontWeight={800} fill={P.text} fontFamily={FONT}>
              A
            </text>
          </g>
        ) : (
          <circle cx={xRoot} cy={yRoot} r={7} fill={P.text} />
        )}
      </SvgPart>

      <SvgPart id="licznik" anchor={[xNum - 8, (lisc[0]?.y ?? yRoot) + 26]}>
        {!ukryj &&
          lisc.map((l) => {
            const vis = l.o !== undefined ? g3 : g2;
            const on = naSciezce(l);
            return (
              <text key={l.idx} x={xNum} y={l.y + fsL * 0.36} textAnchor="end" fontSize={fsL} fontWeight={700} fill={on ? P.accent : P.muted} opacity={vis} fontFamily={FONT} className="dtl-klik" onClick={klik(l.idx)}>
                {l.idx}
              </text>
            );
          })}
      </SvgPart>
    </g>
  );

  /* ── tabelka par ── */
  const tabela = pokazTabele && (() => {
    const x0 = xT0;
    const x1 = W - 12;
    const fsH = 17;
    const rowW = Math.max(...Array.from({ length: m }, (_, i) => szer(l1(i), fsH))) + 18;
    const colW = Math.min(96, (x1 - x0 - rowW) / n);
    const hdrH = 34;
    const obwH = obw ? 58 : 0;
    const rowH = Math.min(52, (yBot - yTop - hdrH - obwH) / m);
    const tw = rowW + colW * n;
    const tx = x0 + (x1 - x0 - tw) / 2;
    const ty = yTop - 16 + Math.max(0, (yBot - yTop + 16 - (hdrH + rowH * m + obwH)) / 2);
    const cellFs = Math.min(20, rowH * 0.5);
    return (
      <g>
        <SvgPart id="kolumny" anchor={[tx + rowW + colW * n - 10, ty - 6]}>
          {Array.from({ length: n }, (_, j) => (
            <text key={j} x={tx + rowW + colW * (j + 0.5)} y={ty + hdrH / 2 + 6} textAnchor="middle" fontSize={dopasuj(l2(j), fsH, colW - 6)} fontWeight={600} fill={P.y} opacity={g2} fontFamily={FONT}>
              {l2(j)}
            </text>
          ))}
        </SvgPart>
        <SvgPart id="wiersze" anchor={[tx + 10, ty + hdrH + rowH * m + 18]}>
          {Array.from({ length: m }, (_, i) => (
            <text key={i} x={tx + rowW - 10} y={ty + hdrH + rowH * (i + 0.5) + 6} textAnchor="end" fontSize={fsH} fontWeight={600} fill={P.x} opacity={g1} fontFamily={FONT}>
              {l1(i)}
            </text>
          ))}
        </SvgPart>
        <SvgPart id="pola" anchor={[tx + rowW + colW * n - 8, ty + hdrH + rowH * m - 8]}>
          {Array.from({ length: m * n }, (_, k) => {
            const i = Math.floor(k / n);
            const j = k % n;
            const idx = k + 1;
            const on = wyb === idx;
            const x = tx + rowW + colW * j;
            const y = ty + hdrH + rowH * i;
            return (
              <g key={k} className="dtl-klik" onClick={klik(idx)} opacity={g2}>
                <rect x={x + 2} y={y + 2} width={colW - 4} height={rowH - 4} rx={8} fill={on ? P.accent : P.text} fillOpacity={on ? 0.22 : 0.05} stroke={on ? P.accent : P.faint} strokeWidth={on ? 2.2 : 1} />
                {!ukryj && (
                  <text x={x + colW / 2} y={y + rowH / 2 + cellFs * 0.36} textAnchor="middle" fontSize={cellFs} fontWeight={700} fill={on ? P.accent : P.muted} fontFamily={FONT}>
                    {idx}
                  </text>
                )}
              </g>
            );
          })}
        </SvgPart>
        {obw > 0 && !pokazDrzewo && (
          <SvgPart id="obwodnice" anchor={[tx + 10, ty + hdrH + rowH * m + 34]}>
            <g opacity={g3}>
              <text x={tx} y={ty + hdrH + rowH * m + 36} fontSize={16} fill={P.muted} fontFamily={FONT}>
                albo prosto A → C:
              </text>
              {Array.from({ length: obw }, (_, o) => {
                const idx = m * n + o + 1;
                const on = wyb === idx;
                const w = szer(lo(o), 16) + 48;
                const x = tx + szer("albo prosto A → C:", 16) + 10 + o * (w + 8);
                const y = ty + hdrH + rowH * m + 16;
                return (
                  <g key={o} className="dtl-klik" onClick={klik(idx)}>
                    <rect x={x} y={y} width={w} height={32} rx={10} fill={on ? P.accent : P.text} fillOpacity={on ? 0.22 : 0.05} stroke={on ? P.accent : P.faint} strokeDasharray="5 4" />
                    <text x={x + 10} y={y + 22} fontSize={16} fontWeight={700} fill={on ? P.accent : P.muted} fontFamily={FONT}>
                      {ukryj ? "" : idx}
                    </text>
                    <text x={x + 38} y={y + 22} fontSize={16} fill={P.text} fontFamily={FONT}>
                      {lo(o)}
                    </text>
                  </g>
                );
              })}
            </g>
          </SvgPart>
        )}
      </g>
    );
  })();

  return (
    <g>
      <SvgPart id="wzor" anchor={[Math.min(W - 24, W / 2 + (dlugosc(cz) * fsWzor * 0.29) + 22), 30]}>
        <Linia x={W / 2} y={36} fs={fsWzor} czesci={cz} />
        <Linia x={W / 2} y={64} fs={fsPod} weight={500} czesci={pod.map((p) => ({ ...p, fill: p.fill ?? P.muted }))} />
      </SvgPart>
      {drzewo}
      {tabela}
    </g>
  );
}

/* ═════════════════════════ tabelka par cyfr: PIN-y i liczby dwucyfrowe ═════════════════════════ */

function Cyfry({ W }: { W: number }) {
  const scene = useScene();
  const war = String(useSceneValue("warunek", "pin"));
  const ukryj = !!useSceneValue("ukryj", false);
  const [wybor, setWybor] = useStanKroku<number>(`${war}|${scene.step}`, () => -1);
  const pin = war === "pin" || war === "pin-rozne";
  const piatka = war === "piatka-rozne";
  const rozne = war === "pin-rozne" || war === "liczba-rozne" || war === "nieparzyste-rozne" || piatka;
  const niep = war === "nieparzyste-rozne";
  const powod = (d: number, j: number): string | null => {
    if (ukryj) return null;
    if (!pin && d === 0) return "zero na początku – to liczba jednocyfrowa";
    if (rozne && d === j) return "cyfra się powtarza";
    if (niep && j % 2 === 0) return "liczba parzysta";
    if (piatka && j !== 0 && j !== 5) return "nie kończy się na 0 ani na 5";
    return null;
  };
  let zostaje = 0;
  for (let d = 0; d < 10; d++) for (let j = 0; j < 10; j++) if (!powod(d, j)) zostaje++;
  // czynniki reguły mnożenia (najpierw pozycja z ostrzejszym warunkiem)
  const f1 = niep ? 5 : pin ? 10 : 9;
  const f2 = niep ? 8 : rozne ? 9 : 10;
  const k1 = niep ? P.y : P.x;
  const k2 = niep ? P.x : P.y;
  const rzecz = pin ? forma(zostaje, ["kod", "kody", "kodów"]) : forma(zostaje, ["liczba", "liczby", "liczb"]);
  // „piatka-rozne”: dwa rozłączne przypadki (reguła dodawania) – na końcu 0 albo na końcu 5
  let zKoncem0 = 0;
  for (let d = 0; d < 10; d++) if (!powod(d, 0)) zKoncem0++;
  const cz = ukryj
    ? [{ t: piatka ? "? + ? = ?" : "? · ? = ?", fill: P.accent }]
    : piatka
      ? [{ t: String(zKoncem0), fill: P.y }, { t: " + " }, { t: String(zostaje - zKoncem0), fill: P.y }, { t: " = " }, { t: String(zostaje), fill: P.accent }, { t: ` ${rzecz}` }]
      : [{ t: String(f1), fill: k1 }, { t: " · " }, { t: String(f2), fill: k2 }, { t: " = " }, { t: String(zostaje), fill: P.accent }, { t: ` ${rzecz}` }];
  const opisy: Record<string, [string, string]> = {
    pin: ["1. cyfra: 10 możliwości (0 też)", "2. cyfra: 10 możliwości"],
    "pin-rozne": ["1. cyfra: 10 możliwości", "2. cyfra: 9 (inna niż pierwsza)"],
    liczba: ["dziesiątki: 9 (bez zera)", "jedności: 10 (z zerem)"],
    "liczba-rozne": ["dziesiątki: 9 (bez zera)", "jedności: 9 (inna niż dziesiątki)"],
    "nieparzyste-rozne": ["najpierw jedności: 5 (1, 3, 5, 7, 9)", "potem dziesiątki: 8 (bez 0 i tej cyfry)"],
    "piatka-rozne": ["na końcu 0: dziesiątki 9 (1–9)", "na końcu 5: dziesiątki 8 (bez 0 i bez 5)"],
  };
  const [o1, o2] = ukryj
    ? piatka
      ? ["na końcu 0: ?", "na końcu 5: ?"]
      : [pin ? "1. cyfra: ?" : "dziesiątki: ?", pin ? "2. cyfra: ?" : "jedności: ?"]
    : (opisy[war] ?? opisy.pin!);
  let linia1: { t: string; fill?: string }[] = [{ t: o1, fill: k1 }];
  const linia2 = [{ t: o2, fill: k2 }];
  if (wybor >= 0) {
    const d = Math.floor(wybor / 10);
    const j = wybor % 10;
    const pw = powod(d, j);
    linia1 = [{ t: `${d}${j}: `, fill: P.text }, { t: pw ? `odpada – ${pw}` : "pasuje", fill: pw ? P.warn : P.accent }];
  }

  const yT = 104;
  const hw = 32;
  const cw = Math.min(50, (W - 24 - hw) / 10);
  const hdr = 28;
  const ch = Math.min(34, (H - 10 - yT - hdr) / 10);
  const tw = hw + cw * 10;
  const tx = (W - tw) / 2;
  const fsC = Math.min(18, dopasuj("00", 18, cw - 8));

  return (
    <g>
      <SvgPart id="wzor" anchor={[Math.min(W - 22, W / 2 + dlugosc(cz) * 6.5 + 24), 28]}>
        <Linia x={W / 2} y={34} fs={22} czesci={cz} />
        <Linia x={W / 2} y={62} fs={dopasuj("x".repeat(dlugosc(linia1)), 17, W - 24, 14)} weight={600} czesci={linia1} />
        <Linia x={W / 2} y={86} fs={dopasuj("x".repeat(dlugosc(linia2)), 17, W - 24, 14)} weight={600} czesci={linia2} />
      </SvgPart>
      <SvgPart id="cyfry-drugie" anchor={[tx + tw - 10, yT - 2]}>
        {Array.from({ length: 10 }, (_, j) => (
          <text key={j} x={tx + hw + cw * (j + 0.5)} y={yT + hdr / 2 + 6} textAnchor="middle" fontSize={17} fontWeight={700} fill={P.y} fontFamily={FONT}>
            {j}
          </text>
        ))}
      </SvgPart>
      <SvgPart id="cyfry-pierwsze" anchor={[tx + 6, yT + hdr + ch * 10 - 2]}>
        {Array.from({ length: 10 }, (_, d) => (
          <text key={d} x={tx + hw / 2} y={yT + hdr + ch * (d + 0.5) + 6} textAnchor="middle" fontSize={17} fontWeight={700} fill={P.x} fontFamily={FONT}>
            {d}
          </text>
        ))}
      </SvgPart>
      <SvgPart id="pola" anchor={[tx + tw - 12, yT + hdr + ch * 10 - 12]}>
        {Array.from({ length: 100 }, (_, k) => {
          const d = Math.floor(k / 10);
          const j = k % 10;
          const pw = powod(d, j);
          const on = wybor === k;
          const x = tx + hw + cw * j;
          const y = yT + hdr + ch * d;
          return (
            <g
              key={k}
              className="dtl-klik"
              onClick={(e) => {
                e.stopPropagation();
                setWybor(wybor === k ? -1 : k);
              }}
            >
              <rect
                x={x + 1.5}
                y={y + 1.5}
                width={cw - 3}
                height={ch - 3}
                rx={5}
                className="dtl-fade"
                fill={on ? (pw ? P.warn : P.accent) : P.accent}
                fillOpacity={on ? 0.28 : pw || ukryj ? 0 : 0.11}
                stroke={on ? (pw ? P.warn : P.accent) : P.faint}
                strokeWidth={on ? 2 : 1}
              />
              <text x={x + cw / 2} y={y + ch / 2 + fsC * 0.36} textAnchor="middle" fontSize={fsC} fontWeight={600} fill={pw ? P.dim : P.text} fontFamily={FONT} className="dtl-fade">
                {d}
                {j}
              </text>
              <line x1={x + 5} y1={y + ch - 6} x2={x + cw - 5} y2={y + 6} stroke={P.warn} strokeWidth={1.8} className="dtl-fade" opacity={pw ? 0.85 : 0} />
            </g>
          );
        })}
      </SvgPart>
    </g>
  );
}

/* ═════════════════════════ symulator doświadczenia losowego ═════════════════════════ */

/** Czas serii (s): jeden rzut – krótki obrót, serie – ok. 2–3 s. */
const czasSerii = (N: number) => (N <= 1 ? 0.6 : N <= 10 ? 2 : N <= 100 ? 2.4 : 3);

interface StanSym {
  restart: number;
  id: number;
  base: number;
  N: number;
  btn: number;
}

function Symulator({ W }: { W: number }) {
  const scene = useScene();
  const dRaw = String(useSceneValue("doswiadczenie", "dwie-kostki")) as DoswId;
  const zdId = String(useSceneValue("zdarzenie", ""));
  // zdarzenie wskazuje swoje doświadczenie (jedna lista wyboru może przełączać np. jedną i dwie kostki)
  const zAny = ZDARZENIA.find((q) => q.id === zdId);
  const doswId: DoswId = zAny ? zAny.dla : DOSWIADCZENIA.includes(dRaw) ? dRaw : "dwie-kostki";
  const czerwone = calk(useSceneValue("czerwone", 3), 0, 12, 3);
  const zielone = calk(useSceneValue("zielone", 0), 0, 12, 0);
  const niebieskie = calk(useSceneValue("niebieskie", 2), 0, 12, 2);
  const biale = calk(useSceneValue("biale", 0), 0, 12, 0);
  const czarne = calk(useSceneValue("czarne", 0), 0, 12, 0);
  const zwracanie = useSceneValue<unknown>("zwracanie", true) !== false;
  const dopelnienie = !!useSceneValue("dopelnienie", false);
  const ukryj = !!useSceneValue("ukryj", false);
  const ziarno = calk(useSceneValue("ziarno", 1), 0, 9999, 1);
  const probyStart = calk(useSceneValue("proby", 0), 0, MAX_PROB, 0);

  const d = useMemo(
    () => zbudujDosw(doswId, { czerwone, zielone, niebieskie, biale, czarne }, zwracanie),
    [doswId, czerwone, zielone, niebieskie, biale, czarne, zwracanie],
  );
  const z = znajdzZdarzenie(d.id, zdId);
  const ustKey = `${doswId}|${czerwone},${zielone},${niebieskie},${biale},${czarne}|${zwracanie}|${ziarno}|${probyStart}|${scene.step}`;
  const [st, setSt] = useStanKroku<StanSym>(ustKey, () => ({ restart: 0, id: 0, base: probyStart, N: 0, btn: 0 }));
  const ciag = useMemo(() => losujCiag(d, ziarno * 101 + st.restart), [d, ziarno, st.restart]);
  const traf = useMemo(() => trafienia(ciag, d, z), [ciag, d, z]);

  const sec = st.N ? czasSerii(st.N) : 0.001;
  const pl = usePlayer(`${ustKey}|${st.id}`, sec, scene.motion > 0);
  const ul = st.N === 0 ? 0 : st.N === 1 ? (pl.t >= sec ? 1 : 0) : Math.min(st.N, Math.floor((st.N * pl.t) / sec + 1e-6));
  const n = Math.min(MAX_PROB, st.base + ul);
  const biegnie = st.N > 1 && pl.running;
  const pauza = st.N > 1 && pl.paused;
  const rzut = st.N === 1 && pl.running;
  const k = traf[n] ?? 0;
  const ostatni = n > 0 && !rzut ? wynikCiagu(ciag, d, n - 1) : null;

  const seria = (c: number) => {
    if (rzut) return;
    if ((biegnie || pauza) && st.btn === c) {
      pl.toggle();
      return;
    }
    if (biegnie || n >= MAX_PROB) return;
    setSt({ ...st, id: st.id + 1, base: n, N: Math.min(c, MAX_PROB - n), btn: c });
  };
  const odNowa = () => setSt({ restart: st.restart + 1, id: st.id + 1, base: 0, N: 0, btn: 0 });

  /* ── prawdopodobieństwo teoretyczne ── */
  const wyniki = useMemo(() => wszystkieWyniki(d), [d]);
  const nW = ileWynikow(d);
  const mA = wyniki.filter((w) => mozliwy(d, w) && z.test(w, d)).length;
  const p = mA / nW;
  const [pa, pb] = skroc(mA, nW);

  /* ── układ ── */
  const wide = W >= 820;
  const mx = 12;
  const my0 = 74;
  const my1 = 302;
  const mw = wide ? W * 0.5 : Math.max(220, W * 0.52);
  const sx = mx + mw + 14;
  const sw = W - 12 - sx;

  /* ── nagłówek ── */
  const kolorow = (c: number, f: readonly [string, string, string]) => (c ? `${c} ${forma(c, f)}` : "");
  const sklad = [
    kolorow(czerwone, KULA.czerwona.formy),
    kolorow(zielone, KULA.zielona.formy),
    kolorow(niebieskie, KULA.niebieska.formy),
    kolorow(biale, KULA.biala.formy),
    kolorow(czarne, KULA.czarna.formy),
  ]
    .filter(Boolean)
    .join(", ");
  const par = (v: number) => `${v} ${forma(v, ["para", "pary", "par"])}`;
  const opis: Record<DoswId, string> = {
    moneta: "rzut monetą · 2 wyniki: orzeł (O), reszka (R)",
    kostka: "rzut kostką · 6 wyników: 1, 2, 3, 4, 5, 6",
    "dwie-monety": `dwa rzuty monetą · 2 · 2 = ${par(4)}`,
    "dwie-kostki": `dwa rzuty kostką · 6 · 6 = ${par(36)}`,
    kula: `1 kula z ${d.k}: ${sklad}`,
    "dwie-kule": `2 kule ${d.bez ? "bez zwracania" : "ze zwracaniem"} · ${ukryj ? "? par" : d.bez ? `${d.k} · ${d.k - 1} = ${par(nW)}` : `${d.k} · ${d.k} = ${par(nW)}`}`,
  };
  const naglowek = [{ t: "A: ", fill: P.accent }, { t: z.nazwa }];

  /* ── statystyki ── */
  const fsS = 17;
  const fr = (v: number) => liczba(v, 3);
  const czestosc: Kawalek[] = n ? [{ m: k, n }, { t: ` ≈ ${fr(k / n)}` }] : [{ t: "—" }];
  let pZapis: Kawalek[];
  let pEtykieta = "P(A)";
  if (ukryj) pZapis = [{ t: "?" }];
  else if (dopelnienie) {
    const [ca, cb] = skroc(nW - mA, nW);
    pEtykieta = "P(A) = 1 − P(A′)";
    pZapis = [{ t: "1 − " }, { m: nW - mA, n: nW, fill: P.y }, { t: " = " }, { m: mA, n: nW }];
    if (ca !== nW - mA) pZapis[1] = { m: ca, n: cb, fill: P.y };
    if (pa !== mA) pZapis[3] = { m: pa, n: pb };
  } else {
    pZapis = mA === 0 ? [{ m: 0, n: nW }, { t: " = 0" }] : mA === nW ? [{ m: nW, n: nW }, { t: " = 1" }] : [{ m: mA, n: nW }];
    if (mA > 0 && mA < nW && pa !== mA) pZapis.push({ t: " = " }, { m: pa, n: pb });
    const z2 = [...pZapis, { t: ` ≈ ${fr(p)}` }];
    if (mA > 0 && mA < nW && szerZapisu(z2, fsS) <= sw) pZapis = z2;
  }
  const fsP = Math.min(fsS, (fsS * sw) / Math.max(1, szerZapisu(pZapis, fsS)));

  /* ── wykres ── */
  const gx0 = 54;
  const gx1 = W - 18;
  const gy0 = 322;
  const gy1 = 390;
  const ymax = ukryj ? 1 : p <= 0.05 ? 0.1 : p <= 0.1 ? 0.2 : p <= 0.25 ? 0.5 : 1;
  const X = (i: number) => gx0 + (Math.log10(Math.max(1, i)) / 4) * (gx1 - gx0);
  const Y = (f: number) => gy1 - (Math.min(f, ymax) / ymax) * (gy1 - gy0);
  let sciezka = "";
  if (n > 0) {
    const pts: number[] = [];
    for (let i = 1; i <= Math.min(n, 150); i++) pts.push(i);
    for (let i = 150 * 1.02; i < n; i *= 1.02) pts.push(Math.floor(i));
    if (pts[pts.length - 1] !== n) pts.push(n);
    sciezka = pts.map((i, j) => `${j ? "L" : "M"}${X(i).toFixed(1)},${Y((traf[i] ?? 0) / i).toFixed(1)}`).join(" ");
  }

  /* ── przyciski ── */
  const btns = [
    { c: 1, label: "losuj", aria: "Losuj jeden raz" },
    { c: 10, label: "+10", aria: "Seria 10 prób" },
    { c: 100, label: "+100", aria: "Seria 100 prób" },
    { c: 1000, label: "+1000", aria: "Seria 1000 prób" },
  ];
  const bw = Math.min(84, (W - 24 - 52 - 4 * 8) / 4);
  const bTot = bw * 4 + 52 + 4 * 8;
  const bx0 = (W - bTot) / 2;
  const by = 422;

  return (
    <g>
      <SvgPart id="zdarzenie" anchor={[Math.min(W - 22, W / 2 + dlugosc(naglowek) * 5.8 + 22), 26]}>
        <Linia x={W / 2} y={33} fs={Math.min(21, (W - 24) / (dlugosc(naglowek) * 0.6))} czesci={naglowek} />
        <text x={W / 2} y={59} textAnchor="middle" fontSize={dopasuj(opis[d.id], 16, W - 24, 14)} fill={P.muted} fontFamily={FONT}>
          {opis[d.id]}
        </text>
      </SvgPart>

      <SvgPart id="wyniki" anchor={[mx + 12, my1 - 6]}>
        <Model d={d} z={z} wyniki={wyniki} x={mx} y={my0} w={mw} h={my1 - my0} ostatni={ostatni} dopelnienie={dopelnienie && !ukryj} ukryj={ukryj} />
      </SvgPart>

      <SvgPart id="ostatni" anchor={[W - 20, my0 + 22]}>
        <text x={sx} y={my0 + 28} fontSize={16} fill={P.muted} fontFamily={FONT}>
          ostatnio:
        </text>
        <Ostatni d={d} x={sx + 84} y={my0 + 22} wynik={ostatni} rzut={rzut ? pl.t : null} />
      </SvgPart>

      <SvgPart id="czestosc" anchor={[W - 20, my0 + 98]}>
        <g fontFamily={FONT} fontSize={fsS} fill={P.text}>
          <text x={sx} y={my0 + 78}>
            próby: <tspan fontWeight={700}>{n}</tspan>
          </text>
          <text x={sx} y={my0 + 104}>
            <tspan fill={P.accent}>A</tspan> zaszło: <tspan fontWeight={700}>{k}</tspan>
          </text>
          <text x={sx} y={my0 + 130} fontSize={16} fill={P.muted}>
            częstość
          </text>
        </g>
        <Zapis x={sx} y={my0 + 156} k={czestosc} fs={fsS} fill={P.accent} />
      </SvgPart>

      <SvgPart id="prawdopodobienstwo" anchor={[W - 20, my0 + 182]}>
        <text x={sx} y={my0 + 194} fontSize={dopasuj(pEtykieta, 16, sw, 13)} fill={P.muted} fontFamily={FONT}>
          {pEtykieta}
        </text>
        <Zapis x={sx} y={my0 + 220} k={pZapis} fs={fsP} />
      </SvgPart>

      <SvgPart id="wykres" anchor={[gx0 + 14, gy0 - 4]}>
        <rect x={gx0} y={gy0} width={gx1 - gx0} height={gy1 - gy0} fill={P.text} fillOpacity={0.03} stroke={P.faint} />
        {[0, 0.5, 1].map((f) => (
          <g key={f}>
            <line x1={gx0} x2={gx1} y1={Y(f * ymax)} y2={Y(f * ymax)} stroke={P.grid} />
            <text x={gx0 - 6} y={Y(f * ymax) + 5} textAnchor="end" fontSize={15} fill={P.muted} fontFamily={FONT}>
              {liczba(f * ymax, 2)}
            </text>
          </g>
        ))}
        {[1, 10, 100, 1000, 10000].map((i) => (
          <g key={i}>
            <line x1={X(i)} x2={X(i)} y1={gy1} y2={gy1 + 5} stroke={P.faint} />
            <text x={X(i)} y={gy1 + 21} textAnchor={i === 10000 ? "end" : i === 1 ? "start" : "middle"} fontSize={15} fill={P.muted} fontFamily={FONT}>
              {i === 10000 ? "10 000" : i}
            </text>
          </g>
        ))}
        {!ukryj && (
          <g>
            <line x1={gx0} x2={gx1} y1={Y(p)} y2={Y(p)} stroke={P.text} strokeWidth={1.6} strokeDasharray="6 5" />
            <text x={gx1 - 6} y={p > 0.8 * ymax ? Y(p) + 18 : Y(p) - 7} textAnchor="end" fontSize={15} fontWeight={600} fill={P.text} fontFamily={FONT}>
              P(A)
            </text>
          </g>
        )}
        {sciezka && <path d={sciezka} fill="none" stroke={P.accent} strokeWidth={2.2} strokeLinejoin="round" />}
        {n > 0 && <circle cx={X(n)} cy={Y(k / n)} r={4.5} fill={P.accent} />}
      </SvgPart>

      <SvgPart id="losowanie" anchor={[Math.min(W - 18, bx0 + bTot + 14), by - 8]}>
        {btns.map((b, i) => {
          const moj = st.btn === b.c && st.N > 0;
          const label = moj && biegnie ? "pauza" : moj && pauza ? "dalej" : b.label;
          const wyl = rzut || (biegnie && !moj) || (n >= MAX_PROB && !(moj && pauza));
          return (
            <Przycisk
              key={b.c}
              x={bx0 + i * (bw + 8)}
              y={by}
              w={bw}
              label={label}
              aria={label === b.label ? b.aria : label === "pauza" ? "Pauza" : "Dalej"}
              fs={dopasuj(label, 18, bw - 16, 14)}
              wyl={wyl}
              onClick={() => seria(b.c)}
            />
          );
        })}
        <Przycisk x={bx0 + 4 * (bw + 8)} y={by} w={52} label="↺" aria="Od nowa – nowe losowanie" kolor={P.muted} wyl={n === 0 && st.N === 0} onClick={odNowa} />
      </SvgPart>
    </g>
  );
}

/** Ostatni wynik (albo obracająca się kostka / moneta w trakcie rzutu). */
function Ostatni({ d, x, y, wynik, rzut }: { d: Dosw; x: number; y: number; wynik: number[] | null; rzut: number | null }) {
  const items: ReactNode[] = [];
  const ile = d.etapy;
  for (let s = 0; s < ile; s++) {
    const cx = x + 16 + s * 38;
    const kol = ile === 2 ? (s === 0 ? P.x : P.y) : undefined;
    if (d.id === "kostka" || d.id === "dwie-kostki") {
      const v = rzut != null ? 1 + ((Math.floor(rzut * 17) + s * 3) % 6) : wynik?.[s];
      items.push(v ? <Kostka key={s} cx={cx} cy={y} s={30} v={v} stroke={kol} /> : <rect key={s} x={cx - 15} y={y - 15} width={30} height={30} rx={6} fill="none" stroke={P.faint} strokeDasharray="4 4" />);
    } else if (d.id === "moneta" || d.id === "dwie-monety") {
      const v = rzut != null ? Math.floor(rzut * 9 + s) % 2 : wynik?.[s];
      const sy = rzut != null ? Math.abs(Math.cos(rzut * 26 + s)) : 1;
      items.push(v != null ? <Moneta key={s} cx={cx} cy={y} r={16} v={v} sy={sy} stroke={kol} /> : <circle key={s} cx={cx} cy={y} r={16} fill="none" stroke={P.faint} strokeDasharray="4 4" />);
    } else {
      const v = rzut != null ? null : wynik?.[s];
      items.push(
        v != null ? (
          <g key={s}>
            <KulaSvg cx={cx} cy={y} r={15} k={d.kule[v]!} />
            <text x={cx} y={y + 34} textAnchor="middle" fontSize={15} fill={P.muted} fontFamily={FONT}>
              {etykietaKuli(d.kule, v)}
            </text>
          </g>
        ) : (
          <circle key={s} cx={cx} cy={y} r={15} fill="none" stroke={P.faint} strokeDasharray="4 4" />
        ),
      );
    }
  }
  return <g>{items}</g>;
}

/** Wszystkie wyniki elementarne doświadczenia; sprzyjające A – akcent, dopełnienie – fiolet, ostatni – obwódka. */
function Model({
  d,
  z,
  wyniki,
  x,
  y,
  w,
  h,
  ostatni,
  dopelnienie,
  ukryj,
}: {
  d: Dosw;
  z: Zdarzenie;
  wyniki: number[][];
  x: number;
  y: number;
  w: number;
  h: number;
  ostatni: number[] | null;
  dopelnienie: boolean;
  ukryj: boolean;
}) {
  const sprzyja = (wy: number[]) => !ukryj && mozliwy(d, wy) && z.test(wy, d);
  const dopel = (wy: number[]) => dopelnienie && mozliwy(d, wy) && !z.test(wy, d);
  const toOstatni = (wy: number[]) => !!ostatni && ostatni.every((v, i) => v === wy[i]);
  const kolorPola = (wy: number[]) =>
    !mozliwy(d, wy) ? { fill: "none", fo: 0, stroke: P.faint } : sprzyja(wy) ? { fill: P.accent, fo: 0.22, stroke: P.accent } : dopel(wy) ? { fill: P.y, fo: 0.22, stroke: P.y } : { fill: P.text, fo: 0.05, stroke: P.faint };

  if (d.etapy === 2) {
    // tabelka k × k: wiersze – 1. etap (P.x), kolumny – 2. etap (P.y)
    const kk = d.k;
    const hdr = d.id === "dwie-kule" ? 34 : 28;
    const c = Math.min(d.id === "dwie-monety" ? 84 : 56, (w - hdr) / kk, (h - hdr) / kk);
    const tw = hdr + c * kk;
    const tx = x + (w - tw) / 2;
    const ty = y + (h - tw) / 2;
    const o = d.id === "dwie-kostki" ? 1 : 0;
    const naglowek = (v: number, s: number, cx: number, cy: number) => {
      const kol = s === 0 ? P.x : P.y;
      if (d.id === "dwie-kule")
        return (
          <text x={cx} y={cy + 6} textAnchor="middle" fontSize={16} fontWeight={700} fill={KULA[d.kule[v]!].kolor} fontFamily={FONT}>
            {etykietaKuli(d.kule, v)}
          </text>
        );
      return (
        <text x={cx} y={cy + 6} textAnchor="middle" fontSize={17} fontWeight={700} fill={kol} fontFamily={FONT}>
          {d.id === "dwie-monety" ? (v === 0 ? "O" : "R") : v}
        </text>
      );
    };
    const fsC = dopasuj("12", 17, c - 6, 13);
    return (
      <g>
        {Array.from({ length: kk }, (_, j) => (
          <g key={`k${j}`}>{naglowek(o + j, 1, tx + hdr + c * (j + 0.5), ty + hdr / 2)}</g>
        ))}
        {Array.from({ length: kk }, (_, i) => (
          <g key={`w${i}`}>{naglowek(o + i, 0, tx + hdr / 2, ty + hdr + c * (i + 0.5))}</g>
        ))}
        {wyniki.map((wy) => {
          const i = wy[0]! - o;
          const j = wy[1]! - o;
          const cx = tx + hdr + c * j;
          const cy = ty + hdr + c * i;
          const kp = kolorPola(wy);
          const ost = toOstatni(wy);
          return (
            <g key={`${i}-${j}`}>
              <rect x={cx + 1.5} y={cy + 1.5} width={c - 3} height={c - 3} rx={5} fill={kp.fill} fillOpacity={kp.fo} stroke={kp.stroke} strokeWidth={kp.stroke === P.faint ? 1 : 1.6} className="dtl-fade" />
              {!mozliwy(d, wy) ? (
                <path d={`M${cx + 7},${cy + 7} L${cx + c - 7},${cy + c - 7} M${cx + c - 7},${cy + 7} L${cx + 7},${cy + c - 7}`} stroke={P.warn} strokeWidth={2} strokeOpacity={0.85} />
              ) : d.id === "dwie-kostki" ? (
                <text x={cx + c / 2} y={cy + c / 2 + fsC * 0.36} textAnchor="middle" fontSize={fsC} fontWeight={600} fill={sprzyja(wy) ? P.text : P.muted} fontFamily={FONT}>
                  {z.iloczyn ? wy[0]! * wy[1]! : wy[0]! + wy[1]!}
                </text>
              ) : d.id === "dwie-monety" ? (
                <g>
                  <Moneta cx={cx + c / 2 - c * 0.2} cy={cy + c / 2} r={Math.min(16, c * 0.19)} v={wy[0]!} />
                  <Moneta cx={cx + c / 2 + c * 0.2} cy={cy + c / 2} r={Math.min(16, c * 0.19)} v={wy[1]!} />
                </g>
              ) : (
                <g>
                  <KulaSvg cx={cx + c / 2 - c * 0.2} cy={cy + c / 2} r={c * 0.17} k={d.kule[wy[0]!]!} />
                  <KulaSvg cx={cx + c / 2 + c * 0.2} cy={cy + c / 2} r={c * 0.17} k={d.kule[wy[1]!]!} />
                </g>
              )}
              {ost && <rect x={cx - 0.5} y={cy - 0.5} width={c + 1} height={c + 1} rx={6} fill="none" stroke={P.text} strokeWidth={2.6} />}
            </g>
          );
        })}
      </g>
    );
  }

  // jeden etap: monety, ścianki kostki albo kule w urnie
  const kk = d.k;
  const cols = d.id === "moneta" ? 2 : d.id === "kostka" ? 3 : kk <= 6 ? kk : Math.ceil(kk / 3);
  const rows = Math.ceil(kk / cols);
  const cw = w / cols;
  const chh = Math.min(h / rows, cw * 1.1);
  const y0 = y + (h - chh * rows) / 2;
  const urna = d.id === "kula";
  return (
    <g>
      {urna && <rect x={x + 4} y={y0 - 8} width={w - 8} height={chh * rows + 16} rx={22} fill={P.text} fillOpacity={0.03} stroke={P.faint} strokeDasharray="6 5" />}
      {wyniki.map((wy, idx) => {
        const cx = x + cw * ((idx % cols) + 0.5);
        const cy = y0 + chh * (Math.floor(idx / cols) + 0.5);
        const s = Math.min(cw, chh);
        const on = sprzyja(wy);
        const dp = dopel(wy);
        const ost = toOstatni(wy);
        const rMon = Math.min(54, s * 0.36);
        const ds = s * 0.58;
        const rKul = s * 0.33;
        const ringR = d.id === "kostka" ? ds * 0.8 : d.id === "moneta" ? rMon + 9 : rKul + 6;
        return (
          <g key={idx}>
            {(on || dp) && <circle cx={cx} cy={cy} r={ringR} fill={on ? P.accent : P.y} fillOpacity={0.16} stroke={on ? P.accent : P.y} strokeWidth={2} className="dtl-fade" />}
            {d.id === "moneta" ? (
              <Moneta cx={cx} cy={cy} r={rMon} v={wy[0]!} />
            ) : d.id === "kostka" ? (
              <Kostka cx={cx} cy={cy} s={ds} v={wy[0]!} />
            ) : (
              <KulaSvg cx={cx} cy={cy} r={rKul} k={d.kule[wy[0]!]!} />
            )}
            {ost && <circle cx={cx} cy={cy} r={ringR + 4} fill="none" stroke={P.text} strokeWidth={2.6} />}
          </g>
        );
      })}
    </g>
  );
}
