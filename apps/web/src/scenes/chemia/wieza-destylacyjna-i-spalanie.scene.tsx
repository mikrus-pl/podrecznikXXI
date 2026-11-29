/**
 * Scena SVG zespołu C8: paliwa i spalanie (chemia kl. VIII). Trzy widoki (`widok` w `params`):
 *
 * 1. "wieza" – destylacja frakcyjna ropy naftowej. Piec podgrzewa ropę do ok. 350–400 °C, pary wchodzą do dołu
 *    kolumny; temperatura w kolumnie spada liniowo od 350 °C (dół) do 40 °C (szczyt), a nad szczytem jest poniżej
 *    40 °C. Składnik skrapla się na wysokości, na której jest już chłodniej niż jego temperatura wrzenia – stąd
 *    frakcje odbierane od góry: gaz rafineryjny (< 40 °C), benzyny (ok. 40–180 °C), nafty (ok. 180–250 °C),
 *    oleje napędowe (ok. 250–350 °C), na dnie mazut (> 350 °C). Zakresy przybliżone (lekcja podaje tylko 350–400 °C
 *    w piecu i < 40 °C na szczycie). Suwak `twrz` – temperatura wrzenia jednego składnika: limonkowa kropka pokazuje,
 *    gdzie się skropli. Przycisk „Podgrzej ropę” – animacja: pary (kropki; większa = cięższy składnik) wędrują
 *    w górę i skraplają się na swoich półkach.
 *    Elementy: "piec", "kolumna", "termometr", "gaz", "benzyny", "nafty", "oleje", "mazut", "skladnik".
 *    Klucze: twrz (120, °C), skladnik (true – pokaż kropkę składnika).
 *
 * 2. "palnik" – spalanie alkanu w palniku z pierścieniem regulującym dopływ powietrza. Suwak `tlen` (0–100 %):
 *    < 34 % – spalanie niecałkowite do sadzy (żółty, kopcący płomień), 34–66 % – półspalanie do CO, ≥ 67 % – spalanie
 *    całkowite (niebieski płomień). Równanie liczone z bilansu atomów (C → H → O, ułamek → × 2) – zgodne z tablicą
 *    z lekcji; pod nim sprawdzenie liczby atomów i sposób wykrycia produktów.
 *    Elementy: "palnik", "pierscien", "plomien", "sadza", "rownanie", "bilans", "produkty", "proba", "skala-tlenu".
 *    Klucze: paliwo ("metan" | "etan" | "propan" | "butan"), tlen (100), proby (false – zlewka / parownica nad płomieniem).
 *
 * 3. "lab" – lekcja laboratoryjna: spalanie siarki i węgla pod wyciągiem (dygestorium), dziennik obserwacji
 *    i wniosek z modelem drobinowym. `proba` "siarka" | "wegiel" (etapy `faza` 1–4 jak w przewodnikach lekcji)
 *    albo "czad" – sam model: 2 atomy C i 2 albo 1 cząsteczka O₂ (`tlen` "duzo" | "malo") → 2 CO₂ albo 2 CO.
 *    Elementy: "wyciag", "lyzeczka", "kolba", "palnik", "plomien", "woda-wapienna", "obserwacje", "rownanie",
 *    "model", "czujnik", "zasada".
 *    Klucze: proba ("siarka"), faza (1–4), tlen ("duzo").
 */
import { useId } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { Atom, C, FONT, Guzik, Wiazanie, clamp, losowe, usePlay } from "./svg-wspolne";
import {
  NIEBIESKI,
  OLEJ,
  Palnik,
  Plomien,
  Rownanie,
  SADZA,
  STYL_GUZIKA,
  Sadza,
  Strzalka,
  Tx,
  ZOLTY,
  Zasada,
  napisGuzika,
  policz,
  rownanieSpalania,
  sciezkaPlomienia,
  szerRownania,
  useSzeroko,
  type Czlon,
  type Spalanie,
} from "./wieza-destylacyjna-i-spalanie-wspolne";

export default function WiezaDestylacyjnaISpalanie() {
  const widok = String(useSceneValue("widok", "wieza"));
  if (widok === "palnik") return <WidokPalnik />;
  if (widok === "lab") return <WidokLab />;
  return <WidokWieza />;
}

/* ════════════════════════════ 1. wieża destylacyjna ════════════════════════════ */

const T_DOL = 350;
const T_GORA = 40;
/** wysokość w kolumnie (0 – dół, 1 – szczyt), na której panuje temperatura T */
const hT = (T: number) => (T_DOL - T) / (T_DOL - T_GORA);

interface Frakcja {
  id: string;
  nazwa: string;
  zakres: string;
  uzycie: string;
  od: number;
  do: number;
}
const FRAKCJE: Frakcja[] = [
  { id: "gaz", nazwa: "gaz rafineryjny", zakres: "poniżej 40 °C", uzycie: "butle, gaz LPG", od: -200, do: 40 },
  { id: "benzyny", nazwa: "benzyny", zakres: "ok. 40–180 °C", uzycie: "silniki iskrowe aut", od: 40, do: 180 },
  { id: "nafty", nazwa: "nafty", zakres: "ok. 180–250 °C", uzycie: "paliwo lotnicze", od: 180, do: 250 },
  { id: "oleje", nazwa: "oleje napędowe", zakres: "ok. 250–350 °C", uzycie: "silniki Diesla", od: 250, do: 350 },
  { id: "mazut", nazwa: "mazut", zakres: "powyżej 350 °C", uzycie: "oleje smarowe, asfalt", od: 350, do: 900 },
];
const frakcjaDla = (T: number) => FRAKCJE.find((f) => T < f.do) ?? FRAKCJE[4]!;

/** Pary w animacji: temperatura wrzenia i chwila wejścia do kolumny (powtarzalnie). */
const PARY = (() => {
  const rnd = losowe(7);
  const zakresy: [number, number, number][] = [
    [4, -40, 30],
    [9, 50, 170],
    [6, 190, 240],
    [6, 260, 340],
  ];
  const out: { T: number; s: number; dx: number }[] = [];
  zakresy.forEach(([n, a, b]) => {
    for (let i = 0; i < n; i++) out.push({ T: a + ((b - a) * (i + 0.5)) / n, s: 0, dx: rnd() });
  });
  // kolejność wejścia wymieszana
  const kol = out.map((_, i) => ({ i, k: rnd() })).sort((p, q) => p.k - q.k);
  kol.forEach(({ i }, j) => (out[i]!.s = (j / out.length) * 3.2));
  return out;
})();
const V_PARY = 0.6; // wysokości kolumny na sekundę
const CZAS_WIEZY = 7;

function WidokWieza() {
  const scene = useScene();
  const { ref, wide } = useSzeroko();
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const Tw = clamp(Number(useSceneValue("twrz", 120)), -60, 500);
  const pokazSkladnik = !!useSceneValue("skladnik", true);
  const anim = scene.motion > 0;
  const play = usePlay(`wieza|${scene.step}`, CZAS_WIEZY, anim);

  const L = wide
    ? { W: 940, H: 500, fs: 18, x0: 340, x1: 460, yTop: 84, yBot: 392, dome: 58, pool: 462, sx: 322, lx: 520, gazY: 34, piec: { x: 40, y: 384, w: 150, h: 86 } }
    : { W: 560, H: 590, fs: 22, x0: 150, x1: 250, yTop: 128, yBot: 448, dome: 104, pool: 506, sx: 138, lx: 290, gazY: 72, piec: { x: 14, y: 474, w: 100, h: 64 } };
  const { W, H, fs, x0, x1, yTop, yBot } = L;
  const cx = (x0 + x1) / 2;
  const hToY = (h: number) => yBot - h * (yBot - yTop);
  const yWlot = yBot + (L.pool - yBot) * 0.32;

  // wysokość, na której skrapla się wybrany składnik
  const fr = frakcjaDla(Tw);
  const yCel = Tw < T_GORA ? L.dome - 4 : Tw >= T_DOL ? L.pool - 18 : hToY(hT(Tw));
  const [yAnim] = useTween([yCel], 5, anim);
  const yS = yAnim ?? yCel;

  const yFrakcji = (f: Frakcja) => (f.id === "gaz" ? L.gazY : f.id === "mazut" ? L.pool - 6 : hToY((hT(f.do) + hT(f.od)) / 2));
  const gradId = `${uid}-gr`;

  const opis = Tw < T_GORA ? "nie skrapla się w wieży" : Tw >= T_DOL ? "w piecu nie paruje" : "skrapla się tutaj";
  const t = play.t;
  const biegnie = play.faza === "run" || play.faza === "pause";

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Wieża destylacyjna. Składnik o temperaturze wrzenia ${Math.round(Tw)} °C: ${fr.nazwa}.`}>
      <style>{STYL_GUZIKA}</style>
      <defs>
        <linearGradient id={gradId} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor={C.hot} stopOpacity={0.34} />
          <stop offset="1" stopColor={C.cold} stopOpacity={0.2} />
        </linearGradient>
      </defs>

      {/* ── piec ── */}
      <SvgPart id="piec" anchor={[L.piec.x + L.piec.w - 10, L.piec.y + 8]}>
        <rect x={L.piec.x} y={L.piec.y} width={L.piec.w} height={L.piec.h} rx={10} fill="#3a2f36" stroke="rgba(255,138,61,0.6)" strokeWidth={1.6} />
        {[0.3, 0.5, 0.7].map((k) => (
          <Plomien key={k} x={L.piec.x + L.piec.w * k} y={L.piec.y + L.piec.h - 8} tlen={0.15} skala={wide ? 0.2 : 0.15} />
        ))}
        <text x={L.piec.x + L.piec.w / 2} y={L.piec.y + fs * 1.1} textAnchor="middle" fontSize={fs} fontWeight={700} fill={C.text} fontFamily={FONT}>
          piec
        </text>
        <text x={L.piec.x} y={L.piec.y + L.piec.h + fs * 1.3} fontSize={fs} fill={C.muted} fontFamily={FONT}>
          ok. 350–400 °C
        </text>
        {wide && (
          <>
            <Strzalka x1={4} y1={L.piec.y + L.piec.h * 0.55} x2={L.piec.x - 2} y2={L.piec.y + L.piec.h * 0.55} kolor={C.muted} w={3} />
            <text x={4} y={L.piec.y - 10} fontSize={fs} fill={C.muted} fontFamily={FONT}>
              ropa naftowa
            </text>
          </>
        )}
        {/* przewód z parami do kolumny */}
        <path
          d={`M${L.piec.x + L.piec.w},${L.piec.y + L.piec.h * 0.4} L${x0 - 30},${L.piec.y + L.piec.h * 0.4} L${x0 - 30},${yWlot} L${x0},${yWlot}`}
          fill="none"
          stroke="rgba(255,138,61,0.55)"
          strokeWidth={wide ? 8 : 7}
          strokeLinejoin="round"
        />
      </SvgPart>

      {/* ── kolumna ── */}
      <SvgPart id="kolumna" anchor={[x0 + 18, yBot - 20]}>
        <path d={`M${x0},${L.pool} L${x0},${yTop} Q${x0},${L.dome} ${cx},${L.dome} Q${x1},${L.dome} ${x1},${yTop} L${x1},${L.pool} Z`} fill={`url(#${gradId})`} stroke="rgba(220,230,255,0.5)" strokeWidth={2} />
        {/* półki: co 1/12 wysokości, na przemian z przelewem z lewej i z prawej */}
        {Array.from({ length: 12 }, (_, i) => {
          const y = hToY((i + 0.5) / 12);
          const lewy = i % 2 === 0;
          return <line key={i} x1={lewy ? x0 : x0 + 18} y1={y} x2={lewy ? x1 - 18 : x1} y2={y} stroke="rgba(220,230,255,0.35)" strokeWidth={2} />;
        })}
        {/* mazut na dnie */}
        <rect x={x0 + 2} y={L.pool - 26} width={x1 - x0 - 4} height={24} fill="#3b2b1e" stroke="rgba(216,180,106,0.4)" />
        {/* granice frakcji */}
        {[180, 250].map((T) => (
          <line key={T} x1={x0} y1={hToY(hT(T))} x2={x1} y2={hToY(hT(T))} stroke="rgba(255,255,255,0.35)" strokeWidth={1.2} strokeDasharray="5 5" />
        ))}
        <text x={cx} y={yWlot + fs * 0.35} textAnchor="middle" fontSize={fs * 0.82} fill={C.muted} fontFamily={FONT}>
          pary
        </text>
      </SvgPart>

      {/* ── skala temperatury ── */}
      <SvgPart id="termometr" anchor={[L.sx - (wide ? 40 : 30), (yTop + yBot) / 2]}>
        <line x1={L.sx} y1={yBot} x2={L.sx} y2={yTop} stroke={C.muted} strokeWidth={2} />
        {[350, 250, 180, 40].map((T) => {
          const y = hToY(hT(T));
          return (
            <g key={T}>
              <line x1={L.sx - 7} y1={y} x2={L.sx + 4} y2={y} stroke={C.muted} strokeWidth={2} />
              <text x={L.sx - 11} y={y + fs * 0.35} textAnchor="end" fontSize={fs} fill={C.muted} fontFamily={FONT}>
                {T} °C
              </text>
            </g>
          );
        })}
        <text x={L.sx - 11} y={L.dome - 6} textAnchor="end" fontSize={fs} fill={C.cold} fontWeight={650} fontFamily={FONT}>
          {"< 40 °C"}
        </text>
      </SvgPart>

      {/* ── odbiór frakcji ── */}
      {FRAKCJE.map((f) => {
        const y = yFrakcji(f);
        const wyb = pokazSkladnik && f.id === fr.id;
        const kol = wyb ? C.accent : C.text;
        const rura =
          f.id === "gaz"
            ? `M${cx},${L.dome} L${cx},${y - 6} L${L.lx - 10},${y - 6}`
            : f.id === "mazut"
              ? `M${x1},${L.pool - 14} L${L.lx - 10},${L.pool - 14}`
              : `M${x1},${y} L${L.lx - 10},${y}`;
        const yl = f.id === "mazut" ? L.pool - 14 + fs * 0.35 : f.id === "gaz" ? y - 6 + fs * 0.35 : y + fs * 0.35;
        return (
          <SvgPart key={f.id} id={f.id} anchor={[L.lx + (wide ? 170 : 200), yl - fs * 0.4]}>
            <path d={rura} fill="none" stroke={wyb ? C.accent : "rgba(220,230,255,0.5)"} strokeWidth={wide ? 5 : 5} strokeLinejoin="round" />
            <rect x={L.lx - 6} y={yl - fs * 1.1} width={W - L.lx} height={fs * (wide ? 3.3 : 2.5)} fill="transparent" />
            <text x={L.lx} y={yl} fontSize={fs} fontWeight={700} fill={kol} fontFamily={FONT}>
              {f.nazwa}
            </text>
            <text x={L.lx} y={yl + fs * 1.2} fontSize={fs} fill={wyb ? C.accent : C.muted} fontFamily={FONT}>
              {f.zakres}
            </text>
            {wide && (
              <text x={L.lx} y={yl + fs * 2.3} fontSize={fs * 0.9} fill={C.dim} fontFamily={FONT}>
                {f.uzycie}
              </text>
            )}
          </SvgPart>
        );
      })}

      {/* ── animacja par ── */}
      {biegnie && (
        <g pointerEvents="none">
          {PARY.map((p, i) => {
            const tt = t - p.s;
            if (tt <= 0) return null;
            const gaz = p.T < T_GORA;
            const hc = gaz ? 1.12 : hT(p.T);
            const tWzn = hc / V_PARY;
            const r = (wide ? 3.2 : 3.6) + (p.T / 340) * (wide ? 3.2 : 3.6);
            const xs = x0 + 12 + p.dx * (x1 - x0 - 24);
            if (tt < tWzn) {
              const y = gaz ? yBot - (tt * V_PARY) * (yBot - yTop) : hToY(tt * V_PARY);
              return <circle key={i} cx={xs} cy={Math.max(L.dome + 6, Math.min(yWlot, y))} r={r} fill="rgba(235,238,255,0.75)" />;
            }
            // po skropleniu: kropla spływa na półce do odbioru (gaz – rurą szczytową)
            const tp = tt - tWzn;
            const dl = 1.1;
            if (tp > dl) return null;
            if (gaz) {
              const y = L.dome + 6 - tp * 60;
              return <circle key={i} cx={cx + (p.dx - 0.5) * 20} cy={Math.max(L.gazY, y)} r={r} fill="rgba(235,238,255,0.75)" opacity={1 - tp / dl} />;
            }
            const xk = xs + (x1 + 20 - xs) * smooth(tp / dl);
            return <circle key={i} cx={xk} cy={hToY(hc)} r={r} fill={OLEJ} opacity={1 - Math.max(0, (tp - 0.7) / 0.4)} />;
          })}
        </g>
      )}

      {/* ── wybrany składnik ── */}
      {pokazSkladnik && (
        <SvgPart id="skladnik" anchor={[cx + (wide ? 34 : 30), yS - 18]}>
          <line x1={cx} y1={yWlot} x2={cx} y2={yS} stroke={C.accent} strokeWidth={2} strokeDasharray="4 5" opacity={0.7} />
          <circle cx={cx} cy={yS} r={wide ? 9 : 10} fill={C.accent} stroke={C.ink} strokeWidth={2} />
          {wide ? (
            <g>
              <text x={14} y={44} fontSize={fs} fill={C.muted} fontFamily={FONT}>
                wybrany składnik wrze w
              </text>
              <text x={14} y={44 + fs * 1.7} fontSize={fs * 1.5} fontWeight={750} fill={C.accent} fontFamily={FONT}>
                {Math.round(Tw)} °C
              </text>
              <text x={14} y={44 + fs * 3.1} fontSize={fs} fill={C.text} fontFamily={FONT}>
                {opis}
              </text>
              <text x={14} y={44 + fs * 4.3} fontSize={fs} fontWeight={700} fill={C.accent} fontFamily={FONT}>
                → {fr.nazwa}
              </text>
            </g>
          ) : (
            <text x={14} y={32} fontSize={fs} fill={C.text} fontFamily={FONT}>
              <tspan fill={C.muted}>składnik wrze w </tspan>
              <tspan fontWeight={750} fill={C.accent}>
                {Math.round(Tw)} °C
              </tspan>
              <tspan fill={C.muted}> → </tspan>
              <tspan fontWeight={700} fill={C.accent}>
                {fr.nazwa}
              </tspan>
            </text>
          )}
        </SvgPart>
      )}

      <Guzik
        x={wide ? 14 : 300}
        y={wide ? 300 : 538}
        w={wide ? 196 : 246}
        h={44}
        fs={fs}
        label={napisGuzika(play.faza, "Podgrzej ropę", "Jeszcze raz")}
        onClick={play.toggle}
      />
    </SvgStage>
  );
}

/* ════════════════════════════ 2. palnik ════════════════════════════ */

const PALIWA: Record<string, { n: number; nazwa: string }> = {
  metan: { n: 1, nazwa: "metan" },
  etan: { n: 2, nazwa: "etan" },
  propan: { n: 3, nazwa: "propan" },
  butan: { n: 4, nazwa: "butan" },
};

const RODZAJ: Record<Spalanie, { nazwa: string; plomien: string; tlen: string }> = {
  sadza: { nazwa: "spalanie niecałkowite (do sadzy)", plomien: "żółty, świecący, kopcący", tlen: "bardzo mało tlenu" },
  co: { nazwa: "półspalanie (do CO)", plomien: "żółtawy, niespokojny", tlen: "mało tlenu" },
  calkowite: { nazwa: "spalanie całkowite", plomien: "jasnoniebieski, bez sadzy", tlen: "dużo tlenu" },
};

const rodzajDla = (tlen: number): Spalanie => (tlen < 34 ? "sadza" : tlen < 67 ? "co" : "calkowite");

/** „C: 2 = 2   H: 6 = 6   O: 7 = 7” */
function linijkaBilansu(lewa: Czlon[], prawa: Czlon[]) {
  const a = policz(lewa);
  const b = policz(prawa);
  return ["C", "H", "O"].map((el) => `${el}: ${a[el] ?? 0} = ${b[el] ?? 0}`).join("  ·  ");
}

const PRODUKT: Record<string, { wzor: string; jak: string }> = {
  H2O: { wzor: "H_{2}O", jak: "zaparowana chłodna zlewka" },
  CO2: { wzor: "CO_{2}", jak: "woda wapienna mętnieje" },
  CO: { wzor: "CO", jak: "bez barwy i zapachu – czujnik czadu" },
  C: { wzor: "C", jak: "czarny nalot na porcelanie" },
};

function WidokPalnik() {
  const scene = useScene();
  const { ref, wide } = useSzeroko();
  const p = PALIWA[String(useSceneValue("paliwo", "metan"))] ?? PALIWA.metan!;
  const tlenPr = clamp(Number(useSceneValue("tlen", 100)), 0, 100);
  const proby = !!useSceneValue("proby", false);
  const anim = scene.motion > 0;
  const [tl] = useTween([tlenPr / 100], 6, anim);
  const tlen = tl ?? tlenPr / 100;
  const typ = rodzajDla(tlenPr);
  const r = rownanieSpalania(p.n, false, typ);
  const R = RODZAJ[typ];

  const W = wide ? 940 : 560;
  const H = wide ? 500 : 590;
  const fs = wide ? 18 : 22;
  const sk = wide ? 1.05 : 0.95;
  const bx = wide ? 190 : 112;
  const by = wide ? 250 : 204;
  const hPl = (128 - 40 * tlen) * sk;
  const sadza = clamp((0.4 - tlen) / 0.4, 0, 1);

  // równanie: dobór czcionki do szerokości
  const eqW = wide ? 470 : 532;
  const eqFs = Math.min(wide ? 28 : 28, (eqW / szerRownania(r.lewa, r.prawa, 1)) * 0.98);
  const px = wide ? 440 : 14;
  const eqY = wide ? 150 : 452;
  const eqX = wide ? px + eqW / 2 : W / 2;

  // skala tlenu
  const sk0 = wide ? 30 : 14;
  const sk1 = wide ? 400 : 546;
  const skY = wide ? 462 : 370;
  const xT = (v: number) => sk0 + (sk1 - sk0) * v;

  const produkty = r.prawa.map(([, s]) => s);
  const wzorPaliwa = r.lewa[0]![1];

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Spalanie: ${p.nazwa}, dopływ tlenu ${Math.round(tlenPr)} %: ${R.nazwa}.`}>
      {/* ── palnik i płomień ── */}
      <SvgPart id="palnik" anchor={[bx + 34, by + 80 * sk]}>
        <Palnik x={bx} y={by} tlen={tlen} skala={sk} plomien={false} />
        <Tx x={bx + 76 * sk} y={by + 118 * sk - 12 * sk - fs * 0.7} s={wzorPaliwa.replace(/(\d+)/g, "_{$1}")} size={fs} color={C.muted} weight={650} />
      </SvgPart>
      <SvgPart id="pierscien" anchor={[bx - 34 * sk, by + 92 * sk]}>
        <rect x={bx - 20 * sk} y={by + 76 * sk} width={40 * sk} height={30 * sk} fill="transparent" />
      </SvgPart>
      <SvgPart id="plomien" anchor={[bx + 30, by - hPl * 0.55]}>
        <Plomien x={bx} y={by} tlen={tlen} skala={sk} />
      </SvgPart>
      {sadza > 0.02 && (
        <SvgPart id="sadza" anchor={[bx - 40, by - hPl - 30]}>
          <Sadza x={bx + 4} y={by - hPl + 6} ile={sadza} skala={sk} />
        </SvgPart>
      )}

      {/* próby nad płomieniem: zlewka (woda), parownica (sadza) */}
      {proby && (
        <SvgPart id="proba" anchor={[bx + 70, by - hPl - 30]}>
          {typ === "sadza" ? (
            <g>
              <path d={`M${bx - 44},${by - hPl * 0.82} Q${bx},${by - hPl * 0.82 + 26} ${bx + 44},${by - hPl * 0.82}`} fill="#ecebe6" stroke="#bdbcb4" strokeWidth={1.5} />
              <ellipse cx={bx} cy={by - hPl * 0.82 + 9} rx={22} ry={6} fill={SADZA} opacity={0.85} />
              <line x1={bx + 44} y1={by - hPl * 0.82} x2={bx + 100} y2={by - hPl * 0.82 - 40} stroke="#8a8ca3" strokeWidth={4} strokeLinecap="round" />
            </g>
          ) : (
            <g>
              {/* odwrócona zlewka nad płomieniem */}
              <path d={`M${bx - 40},${by - hPl - 8} L${bx - 40},${by - hPl - 78} Q${bx - 40},${by - hPl - 86} ${bx - 32},${by - hPl - 86} L${bx + 32},${by - hPl - 86} Q${bx + 40},${by - hPl - 86} ${bx + 40},${by - hPl - 78} L${bx + 40},${by - hPl - 8}`} fill="rgba(220,230,255,0.06)" stroke={C.szklo} strokeWidth={2} />
              {Array.from({ length: 10 }, (_, i) => (
                <circle key={i} cx={bx + (i % 2 ? 35 : -35) + ((i >> 1) % 2) * (i % 2 ? -2 : 2)} cy={by - hPl - 20 - (i >> 1) * 12} r={2.4} fill={C.wodaBrzeg} />
              ))}
            </g>
          )}
        </SvgPart>
      )}

      {/* ── skala tlenu: trzy rodzaje spalania ── */}
      <SvgPart id="skala-tlenu" anchor={[sk1 - 10, skY - 34]}>
        {(["sadza", "co", "calkowite"] as Spalanie[]).map((k, i) => {
          const a = xT([0, 0.34, 0.67][i]!);
          const b = xT([0.34, 0.67, 1][i]!);
          const on = k === typ;
          const kol = k === "calkowite" ? NIEBIESKI : k === "co" ? "#e0a84a" : ZOLTY;
          return (
            <g key={k}>
              <rect x={a + 2} y={skY - 12} width={b - a - 4} height={18} rx={6} fill={kol} fillOpacity={on ? 0.55 : 0.16} stroke={on ? C.text : "none"} strokeWidth={1.4} />
              <Tx x={(a + b) / 2} y={skY + fs * 1.45} s={k === "sadza" ? "C (sadza)" : k === "co" ? "CO" : "CO_{2}"} size={fs} anchor="middle" color={on ? C.text : C.muted} weight={on ? 700 : 500} />
            </g>
          );
        })}
        <path d={`M${xT(tlen)},${skY - 16} l-8,-12 h16 Z`} fill={C.accent} />
        {/* napis po przeciwnej stronie niż znacznik – nie nachodzą na siebie */}
        <text x={tlen < 0.5 ? sk1 : sk0} y={skY - 20} textAnchor={tlen < 0.5 ? "end" : "start"} fontSize={fs} fill={C.muted} fontFamily={FONT}>
          dopływ tlenu: {Math.round(tlenPr)} %
        </text>
      </SvgPart>

      {/* ── równanie i bilans ── */}
      <SvgPart id="rownanie" anchor={[wide ? px + eqW - 14 : W - 24, eqY - eqFs * 1.3]}>
        {(() => {
          // nagłówek: rodzaj spalania, dostęp tlenu, wygląd płomienia (na wąskim ekranie do prawej, w kilku liniach)
          const xh = wide ? px : W - 14;
          const an = wide ? "start" : "end";
          const nazwa = wide ? [R.nazwa] : R.nazwa.split(" (").map((c, i) => (i ? `(${c}` : c));
          const linie = [R.tlen, wide ? `płomień: ${R.plomien}` : R.plomien];
          let y = wide ? 48 : 40;
          const out = nazwa.map((l, i) => {
            const el = (
              <text key={`n${i}`} x={xh} y={y} textAnchor={an} fontSize={fs * 1.1} fontWeight={750} fill={C.accent} fontFamily={FONT}>
                {l}
              </text>
            );
            y += fs * 1.25;
            return el;
          });
          linie.forEach((l, i) => {
            out.push(
              <text key={`l${i}`} x={xh} y={y + fs * 0.15} textAnchor={an} fontSize={fs} fill={C.muted} fontFamily={FONT}>
                {l}
              </text>,
            );
            y += fs * 1.25;
          });
          if (r.razy2 && !wide)
            out.push(<Tx key="x2" x={xh} y={y + fs * 0.15} anchor="end" s={`${r.tlenNaJedna}/2 O_{2} → mnożymy × 2`} size={fs} color={C.dim} />);
          return out;
        })()}
        <Rownanie x={eqX} y={eqY} lewa={r.lewa} prawa={r.prawa} size={eqFs} />
        {r.razy2 && wide && <Tx x={eqX} y={eqY + fs * 1.7} anchor="middle" s={`dla 1 cząsteczki: ${r.tlenNaJedna}/2 O_{2} → mnożymy × 2`} size={fs} color={C.dim} />}
      </SvgPart>
      <SvgPart id="bilans" anchor={[wide ? px + eqW - 14 : W - 24, (wide ? eqY + fs * 3.6 : eqY + fs * 1.6) - fs * 0.5]}>
        <text x={eqX} y={wide ? eqY + fs * 3.6 : eqY + fs * 1.65} textAnchor="middle" fontSize={fs} fill={C.text} fontFamily={FONT}>
          {linijkaBilansu(r.lewa, r.prawa)}
        </text>
      </SvgPart>

      {/* ── produkty i jak je wykryć ── */}
      <SvgPart id="produkty" anchor={[wide ? px + eqW - 14 : W - 24, wide ? 262 : 514]}>
        {wide && (
          <text x={px} y={262} fontSize={fs} fill={C.muted} fontFamily={FONT}>
            produkty i jak je wykryć
          </text>
        )}
        {produkty.map((s, i) => {
          const pr = PRODUKT[s]!;
          const y = wide ? 296 + i * fs * 1.7 : 524 + i * fs * 1.3;
          return (
            <g key={s}>
              <Tx x={wide ? px : 14} y={y} s={pr.wzor} size={fs} weight={750} color={s === "CO" || s === "C" ? C.plus : C.text} />
              <text x={(wide ? px : 14) + fs * 3} y={y} fontSize={fs} fill={C.muted} fontFamily={FONT}>
                {pr.jak}
              </text>
            </g>
          );
        })}
        {wide && typ !== "calkowite" && (
          <Zasada x={px} y={370} w={480} fs={fs * 0.95} linie={["Żółty płomień w kuchence = za mało powietrza.", "Obok sadzy może powstawać trujący czad (CO)."]} />
        )}
      </SvgPart>
    </SvgStage>
  );
}

/* ════════════════════════════ 3. laboratorium: siarka i węgiel ════════════════════════════ */

const OBS: Record<string, string[][]> = {
  siarka: [
    ["żółte, kruche ciało stałe"],
    ["topi się w brunatną ciecz,", "pali się bladoniebieskim płomieniem"],
    ["w czystym tlenie płomień jest", "intensywnie niebieski"],
    ["bezbarwny gaz o ostrym,", "duszącym zapachu"],
  ],
  wegiel: [
    ["węgiel żarzy się", "czerwono-pomarańczowo"],
    ["w czystym tlenie: bardzo jasny", "płomień i iskry"],
    ["wlewamy klarowną wodę wapienną", "i wstrząsamy kolbą"],
    ["woda wapienna mętnieje", "(staje się biała)"],
  ],
};

/** Model drobinowy reakcji: grupy atomów po lewej, strzałka, produkty po prawej. */
function ModelReakcji({ x, y, w, r, lewa, prawa, fs }: { x: number; y: number; w: number; r: number; lewa: string[][]; prawa: string[][]; fs: number }) {
  // każda drobina: lista symboli; rysujemy je w poziomie (cząsteczka) z odstępem między drobinami
  const d = r * 1.55; // odstęp środków atomów w cząsteczce
  const gap = r * 1.6;
  const szerD = (m: string[]) => (m.length - 1) * d + 2 * r;
  const strona = (ms: string[][]) => ms.reduce((a, m) => a + szerD(m), 0) + gap * (ms.length - 1);
  const wl = strona(lewa);
  const wp = strona(prawa);
  const strz = r * 3;
  const sum = wl + wp + strz;
  const sc = Math.min(1, w / sum);
  const x0 = x + (w - sum * sc) / 2;
  const rys = (ms: string[][], start: number) => {
    let cx = start;
    return ms.map((m, i) => {
      const left = cx;
      cx += szerD(m) + gap;
      const zgieta = m.length === 3 && m[0] === "O" && m[1] === "S";
      const pos = m.map((_, j) => ({ x: left + r + j * d, y: y + (zgieta && j === 1 ? -r * 0.7 : 0) }));
      return (
        <g key={i}>
          {pos.slice(1).map((p, j) => (
            <Wiazanie key={j} x1={pos[j]!.x} y1={pos[j]!.y} x2={p.x} y2={p.y} krotnosc={m.length === 2 && m[0] === "O" ? 2 : m.length === 3 ? 2 : m[0] === "C" && m[1] === "O" ? 3 : 1} width={2} />
          ))}
          {m.map((el, j) => (
            <Atom key={j} x={pos[j]!.x} y={pos[j]!.y} el={el} r={el === "S" ? r * 1.15 : r} />
          ))}
        </g>
      );
    });
  };
  return (
    <g transform={`translate(${x0} ${y}) scale(${sc}) translate(${-x0} ${-y})`} pointerEvents="none">
      {rys(lewa, x0)}
      <Strzalka x1={x0 + wl + r * 0.6} y1={y} x2={x0 + wl + strz - r * 0.6} y2={y} kolor={C.muted} w={2.4} grot={fs * 0.5} />
      {rys(prawa, x0 + wl + strz)}
    </g>
  );
}

function Lyzeczka({ x, y, zaw, kat = -35 }: { x: number; y: number; zaw: "siarka" | "siarka-ciekla" | "wegiel" | "wegiel-zar" | "pusta"; kat?: number }) {
  const kol = zaw === "siarka" ? "#f2c14e" : zaw === "siarka-ciekla" ? "#b4652e" : zaw === "wegiel" ? "#2c2c34" : zaw === "wegiel-zar" ? "#e0602e" : "none";
  return (
    <g transform={`translate(${x} ${y})`}>
      <g transform={`rotate(${kat})`}>
        <line x1={0} y1={0} x2={0} y2={-150} stroke="#9a9db3" strokeWidth={3.5} strokeLinecap="round" />
      </g>
      <path d="M-13,-3 Q-13,9 0,9 Q13,9 13,-3 Z" fill="#9a9db3" />
      {zaw !== "pusta" && <ellipse cx={0} cy={-3} rx={11} ry={zaw === "wegiel" || zaw === "wegiel-zar" ? 7 : 4} fill={kol} />}
    </g>
  );
}

function WidokLab() {
  const scene = useScene();
  const { ref, wide } = useSzeroko();
  const proba = String(useSceneValue("proba", "siarka"));
  const faza = clamp(Math.round(Number(useSceneValue("faza", 1))), 1, 4);
  const malo = String(useSceneValue("tlen", "duzo")) === "malo";
  const siarka = proba === "siarka";
  const czad = proba === "czad";

  const W = wide ? 940 : 560;
  const H = wide ? 500 : 590;
  const fs = wide ? 18 : 22;
  // obszar aparatury (dygestorium)
  const A = wide ? { x: 14, y: 40, w: 520, h: 444 } : { x: 14, y: 30, w: 532, h: 306 };
  const s = wide ? 1 : 0.95;
  const P = wide ? { x: 556, y: 24, w: 370 } : { x: 14, y: 342, w: 532 };

  // aparatura: palnik, kolba, łyżeczka
  const pal = { x: A.x + A.w * 0.27, y: A.y + A.h - 150 * s };
  const kolba = { x: A.x + A.w * 0.7, y0: A.y + A.h * 0.36, y1: A.y + A.h - 16 * s, w: 104 * s };
  const wKolbie = faza === 3 && siarka ? true : faza === 2 && !siarka;
  const nadPlomieniem = (siarka && faza === 2) || (!siarka && faza === 1);
  const palnikWl = nadPlomieniem;
  const spoon = wKolbie
    ? { x: kolba.x, y: kolba.y0 + (kolba.y1 - kolba.y0) * 0.62, kat: -24 }
    : nadPlomieniem
      ? { x: pal.x, y: pal.y - 70 * s, kat: 55 }
      : faza === 1
        ? { x: pal.x - 40 * s, y: pal.y - 40 * s, kat: 50 }
        : null;
  const zaw = siarka ? (faza === 1 ? "siarka" : "siarka-ciekla") : faza === 1 ? "wegiel-zar" : "wegiel-zar";
  const pokrywa = !wKolbie; // płytka szklana na kolbie
  const wapienna = !siarka && faza >= 3;
  const metna = !siarka && faza === 4;

  const obs = (OBS[siarka ? "siarka" : "wegiel"] ?? []).slice(0, faza);
  const rown: { lewa: Czlon[]; prawa: Czlon[]; nazwa: string; mL: string[][]; mP: string[][] } = czad
    ? malo
      ? { lewa: [[2, "C"], [1, "O2"]], prawa: [[2, "CO"]], nazwa: "tlenek węgla(II) – czad", mL: [["C"], ["C"], ["O", "O"]], mP: [["C", "O"], ["C", "O"]] }
      : { lewa: [[2, "C"], [2, "O2"]], prawa: [[2, "CO2"]], nazwa: "tlenek węgla(IV)", mL: [["C"], ["C"], ["O", "O"], ["O", "O"]], mP: [["O", "C", "O"], ["O", "C", "O"]] }
    : siarka
      ? { lewa: [[1, "S"], [1, "O2"]], prawa: [[1, "SO2"]], nazwa: "tlenek siarki(IV)", mL: [["S"], ["O", "O"]], mP: [["O", "S", "O"]] }
      : { lewa: [[1, "C"], [1, "O2"]], prawa: [[1, "CO2"]], nazwa: "tlenek węgla(IV)", mL: [["C"], ["O", "O"]], mP: [["O", "C", "O"]] };
  const wniosek = czad || faza === 4;
  const zasada = czad
    ? ["CO nie otrzymuje się w pracowni –", "poznajemy go na modelu."]
    : siarka
      ? wide
        ? ["Pokaz nauczyciela pod wyciągiem.", "SO₂ jest toksyczny i silnie", "drażni drogi oddechowe."]
        : ["Pod wyciągiem: SO₂ jest toksyczny."]
      : wide
        ? ["Pokaz nauczyciela pod wyciągiem,", "w okularach ochronnych."]
        : ["Pokaz pod wyciągiem, w okularach."];

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={czad ? "Model: spalanie węgla przy małym i dużym dostępie tlenu." : `Spalanie ${siarka ? "siarki" : "węgla"} w tlenie, etap ${faza} z 4.`}>
      {czad ? (
        <SvgPart id="model" anchor={[A.x + A.w - 24, A.y + 22]}>
          <rect x={A.x} y={A.y} width={A.w} height={A.h} rx={16} fill={C.panel} stroke={C.line} />
          <text x={A.x + 18} y={A.y + fs * 1.6} fontSize={fs} fontWeight={700} fill={C.text} fontFamily={FONT}>
            {malo ? "Mało tlenu: 1 cząsteczka O₂ na 2 atomy C" : "Dużo tlenu: 1 cząsteczka O₂ na 1 atom C"}
          </text>
          <ModelReakcji x={A.x + 16} y={A.y + A.h * 0.42} w={A.w - 32} r={wide ? 22 : 20} lewa={rown.mL} prawa={rown.mP} fs={fs} />
          <Rownanie x={A.x + A.w / 2} y={A.y + A.h * 0.72} lewa={rown.lewa} prawa={rown.prawa} size={fs * 1.5} />
          <text x={A.x + A.w / 2} y={A.y + A.h * 0.72 + fs * 1.8} textAnchor="middle" fontSize={fs} fill={C.muted} fontFamily={FONT}>
            {malo ? "każdy atom C dostaje tylko 1 atom O" : "każdy atom C dostaje 2 atomy O"}
          </text>
        </SvgPart>
      ) : (
        <>
          <SvgPart id="wyciag" anchor={[A.x + A.w - 24, A.y + 22]}>
            <rect x={A.x} y={A.y} width={A.w} height={A.h} rx={14} fill="rgba(255,255,255,0.03)" stroke="rgba(220,230,255,0.4)" strokeWidth={2} />
            <rect x={A.x + 4} y={A.y + 4} width={A.w - 8} height={A.h * 0.22} fill="rgba(160,190,255,0.08)" stroke="rgba(220,230,255,0.3)" />
            {[0.38, 0.62].map((k) => (
              <Strzalka key={k} x1={A.x + A.w * k} y1={A.y + A.h * 0.18} x2={A.x + A.w * k} y2={A.y + 8} kolor={C.cold} w={2.5} grot={10} opacity={0.8} />
            ))}
            <text x={A.x + 14} y={A.y + fs * 1.35} fontSize={fs} fill={C.cold} fontFamily={FONT}>
              wyciąg
            </text>
          </SvgPart>
          <SvgPart id="palnik" anchor={[pal.x - 36 * s, pal.y + 70 * s]}>
            <Palnik x={pal.x} y={pal.y} tlen={1} skala={s * 0.85} plomien={palnikWl} powietrze={false} />
          </SvgPart>
          <SvgPart id="kolba" anchor={[kolba.x + kolba.w / 2 + 14, kolba.y0 + 30]}>
            <rect x={kolba.x - kolba.w / 2} y={kolba.y0} width={kolba.w} height={kolba.y1 - kolba.y0} rx={10 * s} fill="rgba(220,230,255,0.04)" stroke={C.szklo} strokeWidth={2.2} />
            {pokrywa && <rect x={kolba.x - kolba.w / 2 - 8} y={kolba.y0 - 7} width={kolba.w + 16} height={6} rx={2} fill="rgba(220,230,255,0.5)" />}
            {!pokrywa && <rect x={kolba.x + kolba.w / 2 + 2} y={kolba.y0 - 2} width={kolba.w * 0.8} height={6} rx={2} fill="rgba(220,230,255,0.4)" transform={`rotate(12 ${kolba.x + kolba.w / 2} ${kolba.y0})`} />}
            {siarka && faza === 4 && <rect x={kolba.x - kolba.w / 2 + 3} y={kolba.y0 + 8} width={kolba.w - 6} height={kolba.y1 - kolba.y0 - 12} rx={8} fill="rgba(255,255,255,0.1)" />}
            <Tx
              x={kolba.x + kolba.w / 2 + 10}
              y={kolba.y0 + 44 * s + fs}
              anchor="start"
              s={siarka && faza === 4 ? "SO_{2}" : !siarka && faza >= 3 ? "CO_{2}" : "tlen O_{2}"}
              size={fs}
              color={(siarka && faza === 4) || (!siarka && faza >= 3) ? C.accent : C.muted}
              weight={650}
            />
          </SvgPart>
          {wapienna && (
            <SvgPart id="woda-wapienna" anchor={[kolba.x - kolba.w / 2 - 16, kolba.y1 - 30 * s]}>
              <rect x={kolba.x - kolba.w / 2 + 3} y={kolba.y1 - 58 * s} width={kolba.w - 6} height={56 * s} rx={8 * s} fill={metna ? "#e9e6dc" : C.woda} fillOpacity={metna ? 0.85 : 1} stroke={C.wodaBrzeg} strokeWidth={1.4} />
              <text x={kolba.x} y={kolba.y1 - 24 * s} textAnchor="middle" fontSize={fs * 0.85} fill={metna ? C.ink : C.muted} fontFamily={FONT}>
                {metna ? "mętna" : "klarowna"}
              </text>
            </SvgPart>
          )}
          {spoon && (
            <SvgPart id="lyzeczka" anchor={[spoon.x + 26, spoon.y + 14]}>
              <g transform={`translate(${spoon.x} ${spoon.y}) scale(${s}) translate(${-spoon.x} ${-spoon.y})`}>
                <Lyzeczka x={spoon.x} y={spoon.y} zaw={zaw} kat={spoon.kat} />
              </g>
            </SvgPart>
          )}
          {/* płomień na łyżeczce */}
          {spoon && (siarka ? faza >= 2 : faza === 2) && (
            <SvgPart id="plomien" anchor={[spoon.x + 24, spoon.y - 40 * s]}>
              {siarka ? (
                <path d={sciezkaPlomienia(spoon.x, spoon.y - 4 * s, (faza === 3 ? 30 : 18) * s, (faza === 3 ? 70 : 34) * s)} fill={NIEBIESKI} fillOpacity={faza === 3 ? 0.85 : 0.4} />
              ) : (
                <g>
                  <path d={sciezkaPlomienia(spoon.x, spoon.y - 4 * s, 34 * s, 64 * s)} fill="#fff4d6" fillOpacity={0.9} />
                  {Array.from({ length: 8 }, (_, i) => {
                    const a = ((i * 45 + 20) * Math.PI) / 180;
                    return <line key={i} x1={spoon.x + Math.cos(a) * 24 * s} y1={spoon.y - 20 * s + Math.sin(a) * 24 * s} x2={spoon.x + Math.cos(a) * 34 * s} y2={spoon.y - 20 * s + Math.sin(a) * 34 * s} stroke="#ffd98a" strokeWidth={2} strokeLinecap="round" />;
                  })}
                </g>
              )}
            </SvgPart>
          )}
        </>
      )}

      {/* ── panel: obserwacje, wniosek, zasada ── */}
      {!czad && (
        <SvgPart id="obserwacje" anchor={[P.x + P.w - 18, P.y + fs]}>
          <text x={P.x} y={P.y + fs * 1.2} fontSize={fs} fontWeight={700} fill={C.text} fontFamily={FONT}>
            {wide ? "Dziennik obserwacji" : `Etap ${faza} z 4 – obserwacja`}
          </text>
          {(wide ? obs : faza === 4 ? [[obs[3]!.join(" ")]] : obs.slice(-1)).map((o, i) => {
            const y0 = P.y + fs * 2.7 + i * fs * 2.75;
            const ost = wide ? i === obs.length - 1 : true;
            return (
              <g key={i}>
                {wide && (
                  <text x={P.x} y={y0} fontSize={fs} fontWeight={700} fill={ost ? C.accent : C.dim} fontFamily={FONT}>
                    {i + 1}.
                  </text>
                )}
                {o.map((l, j) => (
                  <text key={j} x={P.x + (wide ? fs * 1.4 : 0)} y={y0 + j * fs * 1.2} fontSize={fs} fill={ost ? C.text : C.muted} fontFamily={FONT}>
                    {l}
                  </text>
                ))}
              </g>
            );
          })}
        </SvgPart>
      )}
      {wniosek && (
        <SvgPart id="rownanie" anchor={[P.x + P.w - 18, wide ? 340 : 446]}>
          {czad ? (
            <g>
              <text x={P.x} y={wide ? 60 : 380} fontSize={fs} fontWeight={700} fill={C.text} fontFamily={FONT}>
                {wide ? "Tlenek węgla(II), CO – czad" : "CO – czad: bez barwy i zapachu"}
              </text>
              {wide &&
                ["bezbarwny i bezwonny – nie poczujesz", "go ani nie zobaczysz;", "blokuje transport tlenu we krwi", "(hemoglobina)"].map((l, i) => (
                  <text key={i} x={P.x} y={96 + i * fs * 1.3} fontSize={fs} fill={C.muted} fontFamily={FONT}>
                    {l}
                  </text>
                ))}
            </g>
          ) : (
            <g>
              <text x={P.x} y={wide ? 318 : 434} fontSize={fs} fill={C.muted} fontFamily={FONT}>
                wniosek: powstaje {rown.nazwa}
              </text>
              <Rownanie x={P.x} anchor="start" y={wide ? 356 : 482} lewa={rown.lewa} prawa={rown.prawa} size={fs * 1.45} />
            </g>
          )}
        </SvgPart>
      )}
      {wniosek && !czad && (
        <SvgPart id="model" anchor={[P.x + P.w - 18, wide ? 372 : 448]}>
          <ModelReakcji x={wide ? P.x + 190 : P.x + 250} y={wide ? 348 : 474} w={wide ? 180 : 282} r={wide ? 14 : 16} lewa={rown.mL} prawa={rown.mP} fs={fs} />
        </SvgPart>
      )}
      {czad && (
        <SvgPart id="czujnik" anchor={[P.x + P.w - 18, wide ? 250 : 420]}>
          <g transform={`translate(${P.x} ${wide ? 200 : 398})`}>
            <rect x={0} y={0} width={wide ? 92 : 80} height={wide ? 64 : 52} rx={10} fill="#e9e9f2" />
            <rect x={10} y={10} width={wide ? 72 : 60} height={wide ? 24 : 20} rx={4} fill="#1d2b22" />
            <text x={(wide ? 92 : 80) / 2} y={wide ? 28 : 25} textAnchor="middle" fontSize={wide ? 16 : 15} fontWeight={700} fill="#7cff9a" fontFamily={FONT}>
              CO
            </text>
            <circle cx={(wide ? 92 : 80) / 2} cy={wide ? 50 : 42} r={5} fill={C.plus} />
            <text x={(wide ? 92 : 80) + 14} y={fs * 1.1} fontSize={fs} fill={C.text} fontFamily={FONT}>
              czujnik czadu
            </text>
            <text x={(wide ? 92 : 80) + 14} y={fs * 2.4} fontSize={fs} fill={C.muted} fontFamily={FONT}>
              {wide ? "jedyny pewny sposób wykrycia" : "wykrywa CO"}
            </text>
          </g>
        </SvgPart>
      )}
      <SvgPart id="zasada" anchor={[P.x + P.w - 18, wide ? 432 : 556]}>
        <Zasada x={P.x} y={wide ? (siarka ? 398 : 412) : czad ? 470 : 534} w={P.w} fs={wide ? fs * 0.95 : fs} linie={czad && !wide ? ["Czadu nie otrzymuje się w pracowni."] : zasada} />
      </SvgPart>
    </SvgStage>
  );
}
