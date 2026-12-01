/**
 * Ogniwa połączone szeregowo – napięcia się dodają (SVG, bez three.js). zespół: flo1
 * Lekcja fizyki LO kl. I: dodawanie napięć ogniw połączonych szeregowo i jego związek z zasadą zachowania energii.
 *
 * U góry zestaw 1–4 ogniw 1,5 V (jak „paluszki” AA) w jednym rzędzie: biegun „+” jednego dotyka bieguna „−” następnego.
 * Kliknięcie ogniwa odwraca je. Woltomierz (czarna sonda COM na lewym zacisku zestawu, czerwona na prawym) pokazuje
 * sumę ze znakiem: U = 1,5 V · (liczba ogniw zwykłych − liczba odwróconych). To napięcie bez obciążenia – opór
 * wewnętrzny ogniw pomijamy (umowność: z żarówką prawdziwy zestaw daje trochę mniej).
 * Opcjonalnie do zestawu dołączona jest żarówka 4,5 V / 0,3 A – umownie o stałym oporze 15 Ω: I = U : 15 Ω,
 * moc P = U² : 15 Ω, jasność ∝ P (pełna przy 1,35 W, czyli przy 4,5 V). Przy 6 V żarówka jest przeciążona (napis).
 * Przy ujemnej sumie prąd płynie w drugą stronę – żarówka świeci tak samo. Niebieskie kropki to elektrony: płyną
 * w przewodach od bieguna „−” zestawu przez żarówkę do „+” przez ok. 10 s po każdej zmianie, potem stoją.
 *
 * Pod spodem „schody energii”: potencjał (energia przypadająca na 1 C ładunku) wzdłuż obwodu. Start na biegunie „−”
 * całego zestawu (przy ujemnej sumie to prawy zacisk – wtedy schody czytamy od prawej strony rzędu ogniw).
 * Każde ogniwo to stopień o +1,5 J/C (odwrócone – o −1,5 J/C), potem na zewnątrz zejście do zera: w żarówce
 * (ładunek oddaje jej tyle energii, ile dostał w ogniwach) albo – bez żarówki – tylko pomiar woltomierza (prąd nie
 * płynie). Przycisk „puść ładunek” (tylko z żarówką i U ≠ 0): umowny ładunek dodatni 1 C (kółko z „+”) okrąża obwód
 * w kierunku umownym prądu (elektrony płyną odwrotnie), a jego znacznik wędruje po schodach; pauza / dalej / od nowa.
 *
 * Elementy (id → YAML `parts`): "ogniwo" (wszystkie ogniwa), "woltomierz", "zarowka" (gdy `zarowka`), "schody"
 * (gdy `schody`), "suma" (zapis dodawania u góry), "ladunek" (przycisk i kółko 1 C – gdy żarówka i U ≠ 0).
 *
 * Stan (`params` / `controls` / `state`):
 *   liczba     1–4 – liczba ogniw                                                  (1)
 *   odwrocone  numery odwróconych ogniw, np. "2" albo "2,3" (od lewej, od 1)          ("")
 *              kliknięcia w scenie są lokalne – wracają do tej wartości przy zmianie kroku
 *   zarowka    żarówka 4,5 V / 0,3 A dołączona do zestawu                          (false)
 *   schody     wykres „schody energii” pod obwodem                                 (true)
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, MONO, clamp, fmt, liczba, useElementSize, viewWidth } from "./svg-wspolne";
import { useCzas, useOzywienie, usePlayer, useStanKroku } from "./rozpad-jadra-wspolne";
import { Btn } from "./dzialo-newtona-wspolne";
import { KOL, Tabliczka, useWidoczny } from "./laboratorium-obwodow-wspolne";

const H = 490;
const U1 = 1.5; // napięcie jednego ogniwa [V]
const R_Z = 15; // opór żarówki (umownie stały) [Ω]
const P_NOM = 1.35; // moc znamionowa żarówki: 4,5 V · 0,3 A [W]
const CZAS_RUCHU = 10; // tyle sekund po zmianie płyną elektrony
const CZAS_LADUNKU = 9; // jedno okrążenie umownego ładunku 1 C [s]
const CW = 62; // długość ogniwa na rysunku (z noskiem)
const CH = 26; // grubość ogniwa
const N_EL = 20; // elektrony w przewodach

type Pt = [number, number];

/** Łamana z parametryzacją długością łuku. */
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

const sciezka = (pts: Pt[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");

const bool = (v: unknown) => v === true || v === "true" || v === 1;

/** "2,3" → [false, true, true, false] */
function odczytaj(s: string): boolean[] {
  const w = [false, false, false, false];
  for (const c of s.split(/[,\s;]+/)) {
    const k = Math.round(Number(c));
    if (k >= 1 && k <= 4) w[k - 1] = true;
  }
  return w;
}

/** Napięcie po polsku ze znakiem i jedną cyfrą po przecinku, bez zbędnych zer („4,5 V”, „3 V”, „−1,5 V”). */
const volty = (u: number) => `${liczba(Math.abs(u) < 1e-9 ? 0 : u, 1)} V`;

/** Ogniwo AA leżące poziomo: korpus, nosek przy „+”, pasy biegunów w kodzie kolorów ładunków. */
function Ogniwo({ x, y, odwr, nr, onFlip }: { x: number; y: number; odwr: boolean; nr: number; onFlip: () => void }) {
  const xb = odwr ? x + 5 : x; // początek korpusu
  const wb = CW - 5;
  const xPlus = odwr ? xb : xb + wb - 16; // pas „+”
  const xMinus = odwr ? xb + wb - 16 : xb;
  const klik = () => onFlip();
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`Ogniwo ${nr}${odwr ? " (odwrócone)" : ""} – kliknij, aby je odwrócić`}
      style={{ cursor: "pointer", outline: "none" }}
      onClick={(e) => {
        e.stopPropagation();
        klik();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          e.stopPropagation();
          klik();
        }
      }}
    >
      <rect x={x - 2} y={y - CH / 2 - 8} width={CW + 4} height={CH + 16} fill="transparent" />
      {/* nosek bieguna „+” */}
      <rect x={odwr ? x : x + CW - 6} y={y - 5} width={6} height={10} rx={1.5} fill={F.metal} />
      <rect x={xb} y={y - CH / 2} width={wb} height={CH} rx={5} fill="#1d1c36" stroke={F.metal} strokeWidth={1.8} />
      <rect x={xPlus + 1} y={y - CH / 2 + 1} width={15} height={CH - 2} rx={4} fill={F.plus} opacity={0.28} />
      <rect x={xMinus + 1} y={y - CH / 2 + 1} width={15} height={CH - 2} rx={4} fill={F.minus} opacity={0.28} />
      <text x={xPlus + 8.5} y={y} dy="0.36em" textAnchor="middle" fontSize={15} fontWeight={800} fill={F.plus} fontFamily={FONT} pointerEvents="none">
        +
      </text>
      <text x={xMinus + 8.5} y={y} dy="0.36em" textAnchor="middle" fontSize={16} fontWeight={800} fill={F.minus} fontFamily={FONT} pointerEvents="none">
        −
      </text>
      <text x={xb + wb / 2} y={y} dy="0.36em" textAnchor="middle" fontSize={13} fontWeight={600} fill={F.text} fontFamily={FONT} pointerEvents="none">
        1,5 V
      </text>
      <text x={x + CW / 2} y={y + CH / 2 + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={odwr ? F.plus : F.muted} fontFamily={FONT} pointerEvents="none">
        {nr}
      </text>
    </g>
  );
}

function Zarowka({ x, y, j }: { x: number; y: number; j: number }) {
  const zar = j < 0.02 ? "#6c6a8c" : `rgb(${Math.round(150 + 105 * j)},${Math.round(140 + 100 * j)},${Math.round(150 + 40 * j)})`;
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={24} fill={KOL.szklo} stroke={F.metal} strokeWidth={2} />
      <circle cx={x} cy={y} r={22} fill={KOL.swiatlo} opacity={0.85 * j} />
      <path
        d={`M${x - 24} ${y} L${x - 13} ${y} L${x - 8} ${y - 8} L${x - 3} ${y + 4} L${x + 3} ${y - 8} L${x + 8} ${y + 4} L${x + 13} ${y} L${x + 24} ${y}`}
        stroke={zar}
        strokeWidth={2.2}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
}

/** Znacznik umownego ładunku dodatniego 1 C. */
function Kulomb({ x, y }: { x: number; y: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={x} cy={y} r={10} fill={KOL.tlo} stroke={F.accent} strokeWidth={2.4} />
      <text x={x} y={y} dy="0.36em" textAnchor="middle" fontSize={15} fontWeight={800} fill={F.accent} fontFamily={FONT}>
        +
      </text>
    </g>
  );
}

export default function OgniwaSzeregowo() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 860);
  const motion = scene.motion > 0;
  const widoczny = useWidoczny(svgRef);
  const waski = W < 520;

  const n = clamp(Math.round(Number(useSceneValue("liczba", 1)) || 1), 1, 4);
  const odwStr = String(useSceneValue<unknown>("odwrocone", "") ?? "");
  const zarowka = bool(useSceneValue<unknown>("zarowka", false));
  const schody = bool(useSceneValue<unknown>("schody", true));

  const [odw, setOdw] = useStanKroku<boolean[]>(`${scene.step}|${odwStr}`, () => odczytaj(odwStr));
  const znaki = Array.from({ length: n }, (_, i) => (odw[i] ? -1 : 1));
  const U = U1 * znaki.reduce((a, b) => a + b, 0);
  const plynie = zarowka && Math.abs(U) > 1e-9;
  const I = zarowka ? U / R_Z : 0;
  const P = zarowka ? (U * U) / R_Z : 0;
  const jasnosc = clamp(P / P_NOM, 0, 1);
  const przeciazona = P > P_NOM + 1e-6;

  const zmiana = `${scene.step}|${n}|${znaki.join("")}|${zarowka}`;
  const ozyw = useOzywienie(zmiana, CZAS_RUCHU, motion);
  const [puszczony, setPuszczony] = useStanKroku<number>(zmiana, () => 0);
  const gracz = usePlayer(`${zmiana}|${puszczony}`, CZAS_LADUNKU, motion, puszczony > 0 && widoczny && plynie);
  const tEl = useCzas(ozyw && widoczny && plynie && !gracz.running);

  const flip = (i: number) => {
    const nowe = [...odw];
    nowe[i] = !nowe[i];
    setOdw(nowe);
  };

  // ── geometria obwodu ──
  const cx = W / 2;
  const yTop = 96; // przewód z żarówką
  const yV = 154; // woltomierz
  const yc = 222; // rząd ogniw
  const halfW = Math.min(W / 2 - 22, 2 * CW + 48);
  const xL = cx - halfW;
  const xR = cx + halfW;
  const stackL = cx - (n * CW) / 2;
  const stackR = cx + (n * CW) / 2;
  // przewody zewnętrzne: od lewego zacisku przez żarówkę do prawego (symetrycznie – żarówka w połowie drogi)
  const zewn: Pt[] = [
    [stackL, yc],
    [xL, yc],
    [xL, yTop],
    [xR, yTop],
    [xR, yc],
    [stackR, yc],
  ];
  const Z = lamana(zewn);

  // elektrony: od bieguna „−” zestawu przez żarówkę do „+” (przy U > 0 od lewego zacisku do prawego)
  const kier = U >= 0 ? 1 : -1;
  const vEl = (48 * Math.abs(I)) / 0.3; // px/s – proporcjonalnie do natężenia
  const elektrony: Pt[] = [];
  if (zarowka) {
    for (let k = 0; k < N_EL; k++) {
      let s = (((k + 0.5) / N_EL) * Z.len + kier * vEl * tEl) % Z.len;
      if (s < 0) s += Z.len;
      elektrony.push(Z.at(s));
    }
  }

  // ── schody energii ──
  const dodatni = U >= 0;
  const kolejnosc = Array.from({ length: n }, (_, i) => (dodatni ? i : n - 1 - i));
  const kroki = kolejnosc.map((i) => ({ i, v: (dodatni ? znaki[i]! : -znaki[i]!) * U1 }));
  const poziomy = [0];
  for (const k of kroki) poziomy.push(poziomy[poziomy.length - 1]! + k.v);
  const koniec = poziomy[poziomy.length - 1]!; // = |U|
  const lo = Math.min(0, ...poziomy);
  const hi = Math.max(lo + 1.5, ...poziomy);
  const gx0 = 52;
  const gx1 = W - 18;
  const gyT = 334;
  const gyB = 440;
  const Y = (v: number) => gyB - ((v - lo) / (hi - lo)) * (gyB - gyT);
  const sw = (gx1 - gx0) / (n + 1);
  const xe = gx0 + n * sw;
  const pts: Pt[] = [[gx0, Y(0)]];
  for (let j = 0; j < n; j++) {
    pts.push([gx0 + (j + 0.4) * sw, Y(poziomy[j]!)]);
    pts.push([gx0 + (j + 0.6) * sw, Y(poziomy[j + 1]!)]);
  }
  if (zarowka) pts.push([xe + 0.25 * sw, Y(koniec)], [xe + 0.75 * sw, Y(0)], [gx1, Y(0)]);
  else pts.push([xe + 0.5 * sw, Y(koniec)]);
  const yNaSchodach = (x: number) => {
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1]!;
      const b = pts[i]!;
      if (x <= b[0] || i === pts.length - 1) {
        const f = b[0] > a[0] ? clamp((x - a[0]) / (b[0] - a[0]), 0, 1) : 1;
        return a[1] + (b[1] - a[1]) * f;
      }
    }
    return pts[pts.length - 1]![1];
  };
  const ticks: number[] = [];
  for (let v = Math.ceil(lo / U1 - 1e-9) * U1; v <= hi + 1e-9; v += U1) ticks.push(v);

  // ── umowny ładunek 1 C ──
  const pokazLadunek = plynie && puszczony > 0;
  const p = clamp(gracz.t / CZAS_LADUNKU, 0, 1);
  let lad: Pt = [stackL, yc];
  let ladSchody: Pt = [gx0, Y(0)];
  if (pokazLadunek) {
    const czCel = n / (n + 1);
    if (p <= czCel) {
      const f = p / czCel;
      lad = dodatni ? [stackL + f * (stackR - stackL), yc] : [stackR - f * (stackR - stackL), yc];
    } else {
      // na zewnątrz: od bieguna „+” zestawu przez żarówkę do „−” (kierunek umowny prądu)
      const q = (p - czCel) * (n + 1);
      const pol = Z.len / 2;
      const s = q < 0.25 ? (q / 0.25) * (pol - 24) : q < 0.75 ? pol - 24 + ((q - 0.25) / 0.5) * 48 : pol + 24 + ((q - 0.75) / 0.25) * (pol - 24);
      lad = Z.at(dodatni ? Z.len - s : s);
    }
    const xs = gx0 + p * (gx1 - gx0);
    ladSchody = [xs, yNaSchodach(xs)];
  }

  // ── napisy ──
  const skladniki = znaki.map((z, i) => (i === 0 ? (z < 0 ? "−" : "") : z < 0 ? " − " : " + ") + (waski ? "1,5" : "1,5 V"));
  const zapis = n === 1 ? `U = ${volty(U)}` : `U = ${skladniki.join("")} = ${volty(U)}`;
  const odczyt = `${Math.abs(U) < 1e-9 ? "" : U < 0 ? "−" : ""}${fmt(Math.abs(U), 2)} V`;
  const zyskW = kroki.filter((k) => k.v > 0).length * U1;
  const stratW = kroki.filter((k) => k.v < 0).length * U1;
  const opisSchodow = zarowka
    ? Math.abs(U) < 1e-9
      ? "ładunek wraca na ten sam poziom – żarówka nic nie dostaje"
      : waski
        ? `ogniwa: +${liczba(koniec, 1)} J/C, żarówka: −${liczba(koniec, 1)} J/C`
        : `w ogniwach 1 C zyskuje ${liczba(koniec, 1)} J${stratW > 0 ? ` (${liczba(zyskW, 1)} J − ${liczba(stratW, 1)} J)` : ""}, w żarówce oddaje ${liczba(koniec, 1)} J`
    : waski
      ? "bez żarówki prąd nie płynie – tylko pomiar"
      : "bez żarówki prąd nie płynie – woltomierz mierzy różnicę poziomów";

  const btnLabel = gracz.running ? "pauza" : gracz.paused ? "dalej" : puszczony > 0 && gracz.t >= CZAS_LADUNKU - 1e-6 ? "od nowa" : "puść ładunek";
  const btnIcon = gracz.running ? ("pause" as const) : ("play" as const);
  const onBtn = () => {
    if (gracz.running || gracz.paused) gracz.toggle();
    else setPuszczony(puszczony + 1);
  };
  const btnW = 160;

  const opis =
    `${n} ${n === 1 ? "ogniwo" : "ogniwa"} 1,5 V połączone szeregowo` +
    (znaki.some((z) => z < 0) ? ` (odwrócone: ${znaki.map((z, i) => (z < 0 ? i + 1 : 0)).filter(Boolean).join(", ")})` : "") +
    `. Woltomierz pokazuje ${odczyt}.` +
    (zarowka ? ` Żarówka: prąd ${fmt(Math.abs(I), 2)} A.` : "");

  // przewody woltomierza: od gniazd do skrajnych zacisków zestawu
  const gniazdoCom: Pt = [cx - 34, yV + 30];
  const gniazdoV: Pt = [cx + 34, yV + 30];
  const sondaL: Pt = [stackL + 3, yc - CH / 2 - 2];
  const sondaP: Pt = [stackR - 3, yc - CH / 2 - 2];
  const przewodSondy = (a: Pt, b: Pt) => `M${a[0]},${a[1]} C${a[0]},${a[1] + 30} ${b[0]},${b[1] - 34} ${b[0]},${b[1]}`;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      {/* ── zapis dodawania ── */}
      <SvgPart id="suma" anchor={[Math.min(W - 26, cx + 150), 18]}>
        <rect x={10} y={8} width={W - 20} height={34} fill="transparent" />
        <text x={cx} y={32} textAnchor="middle" fontSize={waski ? 16 : 18} fontWeight={700} fill={F.accent} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {zapis}
        </text>
      </SvgPart>

      {/* ── żarówka i przewody ── */}
      {zarowka && (
        <SvgPart id="zarowka" anchor={[cx - 40, yTop - 26]}>
          <path d={sciezka(zewn)} fill="none" stroke="transparent" strokeWidth={14} />
          <path d={sciezka(zewn)} fill="none" stroke={KOL.przewod} strokeWidth={3} strokeLinejoin="round" />
          <Zarowka x={cx} y={yTop} j={jasnosc} />
          <text x={cx - 32} y={yTop - 16} textAnchor="end" fontSize={13} fill={F.muted} fontFamily={FONT}>
            4,5 V; 0,3 A
          </text>
          <Tabliczka x={cx + 32} y={yTop - 22} szer={96} kotwica="start" kolor={KOL.prad} rozmiar={14}>
            {`I = ${fmt(Math.abs(I), 2)} A`}
          </Tabliczka>
          {przeciazona && (
            <text x={xL + 8} y={yTop + 22} fontSize={13} fontWeight={600} fill={KOL.awaria} fontFamily={FONT}>
              {waski ? "za duże napięcie" : "napięcie większe niż 4,5 V"}
            </text>
          )}
        </SvgPart>
      )}
      {zarowka && (
        <g pointerEvents="none">
          {elektrony.map((e, k) => (
            <circle key={k} cx={e[0].toFixed(1)} cy={e[1].toFixed(1)} r={3.2} fill={KOL.prad} />
          ))}
        </g>
      )}

      {/* ── woltomierz ── */}
      <SvgPart id="woltomierz" anchor={[cx + 74, yV - 22]}>
        <path d={przewodSondy(gniazdoCom, sondaL)} fill="none" stroke="#5d6080" strokeWidth={3} strokeLinecap="round" />
        <path d={przewodSondy(gniazdoV, sondaP)} fill="none" stroke={F.plus} strokeWidth={3} strokeLinecap="round" />
        <circle cx={sondaL[0]} cy={sondaL[1]} r={4} fill="#5d6080" />
        <circle cx={sondaP[0]} cy={sondaP[1]} r={4} fill={F.plus} />
        <rect x={cx - 62} y={yV - 28} width={124} height={62} rx={10} fill="#191830" stroke={KOL.napiecie} strokeOpacity={0.7} strokeWidth={1.8} />
        <rect x={cx - 52} y={yV - 21} width={104} height={30} rx={5} fill="#0b0b14" stroke={F.line} />
        <text x={cx + 44} y={yV - 6} dy="0.36em" textAnchor="end" fontSize={20} fontWeight={700} fill={KOL.napiecie} fontFamily={MONO} style={{ fontVariantNumeric: "tabular-nums" }}>
          {odczyt}
        </text>
        <circle cx={gniazdoCom[0]} cy={gniazdoCom[1] - 6} r={4.5} fill="#5d6080" />
        <circle cx={gniazdoV[0]} cy={gniazdoV[1] - 6} r={4.5} fill={F.plus} />
        <text x={cx} y={yV + 24} dy="0.36em" textAnchor="middle" fontSize={13} fontWeight={600} fill={F.muted} fontFamily={FONT}>
          V⎓
        </text>
      </SvgPart>

      {/* ── ogniwa ── */}
      <SvgPart id="ogniwo" anchor={[stackL - 14, yc - 30]}>
        {znaki.map((z, i) => (
          <Ogniwo key={i} x={stackL + i * CW} y={yc} odwr={z < 0} nr={i + 1} onFlip={() => flip(i)} />
        ))}
        <text x={cx} y={yc + 46} textAnchor="middle" fontSize={13} fill={F.dim} fontFamily={FONT} pointerEvents="none">
          {pokazLadunek && W >= 660 ? "kółko „+” – umowny ładunek 1 C (płynie jak prąd umowny, elektrony – odwrotnie)" : "kliknij ogniwo, żeby je odwrócić"}
        </text>
      </SvgPart>

      {/* ── schody energii ── */}
      {schody && (
        <SvgPart id="schody" anchor={[gx0 + 24, gyT - 10]}>
          <rect x={gx0 - 40} y={gyT - 40} width={gx1 - gx0 + 50} height={gyB - gyT + 78} fill="transparent" />
          <text x={16} y={306} fontSize={waski ? 14 : 15} fontWeight={700} fill={F.text} fontFamily={FONT}>
            {waski ? "Energia 1 C (J/C = V)" : "Schody energii: ile dżuli ma 1 C (J/C = V)"}
          </text>
          {ticks.map((v) => (
            <g key={v.toFixed(2)}>
              <line x1={gx0} y1={Y(v)} x2={gx1} y2={Y(v)} stroke={F.line} strokeWidth={Math.abs(v) < 1e-9 ? 1.4 : 1} />
              <text x={gx0 - 7} y={Y(v)} dy="0.36em" textAnchor="end" fontSize={13} fill={F.muted} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
                {liczba(v, 1)}
              </text>
            </g>
          ))}
          <line x1={gx0} y1={gyT - 6} x2={gx0} y2={gyB + 4} stroke={F.dim} strokeWidth={1.4} />
          {/* stopnie: ogniwa */}
          {kroki.map((k, j) => {
            const xm = gx0 + (j + 0.5) * sw;
            const ya = Y(poziomy[j]!);
            const yb = Y(poziomy[j + 1]!);
            const plus = k.v > 0;
            return (
              <g key={j}>
                <rect x={gx0 + j * sw + 3} y={gyT - 4} width={sw - 6} height={gyB - gyT + 8} rx={6} fill={F.panel} />
                <text x={xm} y={Math.min(ya, yb) - 8} textAnchor="middle" fontSize={13} fontWeight={700} fill={plus ? F.accent : F.plus} fontFamily={FONT}>
                  {`${plus ? "+" : "−"}1,5${sw >= 90 ? " J/C" : ""}`}
                </text>
                <text x={xm} y={gyB + 20} textAnchor="middle" fontSize={13} fill={F.muted} fontFamily={FONT}>
                  {sw >= 90 ? `ogniwo ${k.i + 1}` : String(k.i + 1)}
                </text>
              </g>
            );
          })}
          <text x={xe + sw / 2} y={gyB + 20} textAnchor="middle" fontSize={13} fill={F.muted} fontFamily={FONT}>
            {zarowka ? "żarówka" : "pomiar"}
          </text>
          <path d={sciezka(pts)} fill="none" stroke={F.accent} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
          {!zarowka && (
            <g>
              <line x1={xe + 0.5 * sw} y1={Y(koniec)} x2={xe + 0.5 * sw} y2={Y(0)} stroke={KOL.napiecie} strokeWidth={2} strokeDasharray="5 5" />
              {Math.abs(koniec) > 1e-9 && (
                <text x={xe + 0.5 * sw - 6} y={(Y(koniec) + Y(0)) / 2} dy="0.36em" textAnchor="end" fontSize={13} fontWeight={700} fill={KOL.napiecie} fontFamily={FONT}>
                  {volty(koniec)}
                </text>
              )}
            </g>
          )}
          {zarowka && Math.abs(koniec) > 1e-9 && (
            <text x={xe + 0.5 * sw - 4} y={(Y(koniec) + Y(0)) / 2} dy="0.36em" textAnchor="end" fontSize={13} fontWeight={700} fill={F.plus} fontFamily={FONT}>
              {`−${liczba(koniec, 1)}`}
            </text>
          )}
          <text x={W / 2} y={H - 10} textAnchor="middle" fontSize={13} fontWeight={600} fill={zarowka && Math.abs(U) > 1e-9 ? F.accent : F.muted} fontFamily={FONT}>
            {opisSchodow}
          </text>
        </SvgPart>
      )}

      {/* ── umowny ładunek 1 C ── */}
      {plynie && motion && (
        <SvgPart id="ladunek" anchor={[W - 30, 268]}>
          <Btn x={W - 16 - btnW} y={276} w={btnW} label={btnLabel} icon={btnIcon} on={onBtn} />
          {pokazLadunek && (
            <>
              <Kulomb x={lad[0]} y={lad[1]} />
              {schody && <Kulomb x={ladSchody[0]} y={ladSchody[1]} />}
            </>
          )}
        </SvgPart>
      )}
    </SvgStage>
  );
}
