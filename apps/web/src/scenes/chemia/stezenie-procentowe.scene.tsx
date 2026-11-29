/**
 * Stężenie procentowe (2D, SVG): naczynie na wadze, odczyty mas i „klocki” masy.
 *
 * U góry po lewej waga z naczyniem (zlewka, szkiełko zegarkowe albo parownica) – wyświetlacz pokazuje masę
 * zawartości (albo zawartości z naczyniem, gdy waga nie jest wytarowana). Po prawej trzy masy: m_s, m_wody, m_r
 * i wynik c_p = m_s : m_r · 100% (albo rozpuszczalność R = m_s : m_wody · 100 g). Na dole klocki masy w jednej
 * skali: kremowy = substancja, niebieski = woda. Bez operacji drugi pasek to „porcja 100 g roztworu”
 * (ile gramów substancji przypada na 100 g roztworu = c_p). Po operacji (dolanie wody, odparowanie wody,
 * dosypanie substancji) górny pasek to stan „przed”, dolny – „po”; dodane kawałki mają przerywaną obwódkę,
 * odparowana woda zostaje jako pusty zarys. Widać, co się zmienia, a co nie.
 * Wynik można zakryć: `wynik: false` albo `ukryj: true` (wtedy wynik widać tylko dla ustawień kroku przewodnika,
 * a po ruszeniu suwaków dopiero po kliknięciu „Pokaż wynik”) – scena nie podpowiada odpowiedzi do zadań.
 *
 * Elementy (id → YAML `parts`): "waga", "naczynie", "odczyty", "klocki", "klocki-po".
 * Stan (`controls` / `state` / `params`):
 *   ms (10), woda (90)        – masa substancji i masa wody na starcie, w gramach,
 *   dolej (0), odparuj (0), dosyp (0) – operacje: dolana woda, odparowana woda, dosypana substancja (g),
 *   skala (300)               – ile gramów mieści cała szerokość paska klocków (i pełne naczynie),
 *   naczynie ("zlewka")       – "zlewka" | "szkielko" | "parownica",
 *   tara (0), tarowanie (true) – masa naczynia i to, czy wagę wytarowano,
 *   rozpuszczone (100)        – jaka część substancji już się rozpuściła, w procentach (reszta leży na dnie),
 *   pokaz ("cp")              – "cp" | "R" | "masy" | "waga": co liczy scena ("masy" – same masy bez wyniku,
 *                               "waga" – tylko waga z naczyniem, bez odczytów i klocków),
 *   dokl (brak)               – liczba miejsc po przecinku w masach (domyślnie tyle, ile trzeba),
 *   wynik (true), ukryj (false) – zakrywanie wyniku (patrz wyżej).
 * Zmiany stanu są wygładzane krótką animacją; przy ograniczeniu ruchu – od razu stan końcowy.
 */
import { useId, useState, type ReactElement } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, MONO, Zlewka, clamp, fmt } from "./svg-wspolne";
import { Drobina, FS, KOL, Napis, Przycisk, VB, gramy, halton, procent, stos } from "./roztwor-i-rozpuszczalnosc-wspolne";

const KLUCZE = ["ms", "woda", "dolej", "odparuj", "dosyp"] as const;
const SUB = KOL.sol;
const WODA = KOL.woda;

export default function StezenieProcentowe() {
  const scene = useScene();
  const clipId = useId();
  const ms0 = Math.max(0, Number(useSceneValue<number>("ms", 10)));
  const woda0 = Math.max(0, Number(useSceneValue<number>("woda", 90)));
  const dolej = Math.max(0, Number(useSceneValue<number>("dolej", 0)));
  const odparujRaw = Math.max(0, Number(useSceneValue<number>("odparuj", 0)));
  const dosyp = Math.max(0, Number(useSceneValue<number>("dosyp", 0)));
  const skalaRaw = Math.max(20, Number(useSceneValue<number>("skala", 300)));
  const naczRaw = useSceneValue<string>("naczynie", "zlewka");
  const naczynie = naczRaw === "szkielko" || naczRaw === "parownica" ? naczRaw : "zlewka";
  const tara = Math.max(0, Number(useSceneValue<number>("tara", 0)));
  const tarowanie = useSceneValue<boolean>("tarowanie", true) !== false;
  const rozp = clamp(Number(useSceneValue<number>("rozpuszczone", 100)), 0, 100) / 100;
  const pokazRaw = useSceneValue<string>("pokaz", "cp");
  const pokaz = pokazRaw === "R" || pokazRaw === "masy" || pokazRaw === "waga" ? pokazRaw : "cp";
  const doklRaw = useSceneValue<number | null>("dokl", null);
  const dokl = doklRaw === null ? undefined : clamp(Math.round(Number(doklRaw)), 0, 2);
  const wynik = useSceneValue<boolean>("wynik", true) !== false;
  const ukryj = !!useSceneValue<boolean>("ukryj", false);
  const [odkryte, setOdkryte] = useState<string | null>(null);

  const odp = Math.min(odparujRaw, woda0 + dolej);
  const ms2 = ms0 + dosyp;
  const w2 = woda0 + dolej - odp;
  const mr1 = ms0 + woda0;
  const mr2 = ms2 + w2;
  const cp1 = mr1 > 0 ? (ms0 / mr1) * 100 : 0;
  const cp2 = mr2 > 0 ? (ms2 / mr2) * 100 : 0;
  const wodaR = woda0 + dolej; // woda w porcji roztworu, zanim ją odparowano
  const R = wodaR > 0 ? (ms2 / wodaR) * 100 : 0;
  const op = dolej > 0 || odp > 0 || dosyp > 0;
  const g = (v: number) => gramy(v, dokl);
  // skala paska rośnie sama, gdy roztwór by się w niej nie zmieścił (klocki nie mogą wyjść poza planszę)
  const skala = Math.max(skalaRaw, mr1, ms2 + woda0 + dolej);

  // zakrywanie wyniku
  const teraz: Record<(typeof KLUCZE)[number], number> = { ms: ms0, woda: woda0, dolej, odparuj: odparujRaw, dosyp };
  const klucz = KLUCZE.map((k) => teraz[k]).join("|");
  const st = scene.stepInfo?.state;
  const jakWKroku = scene.step >= 0 && !!st && KLUCZE.some((k) => st[k] !== undefined) && KLUCZE.every((k) => st[k] === undefined || Number(st[k]) === teraz[k]);
  const widac = pokaz === "masy" || pokaz === "waga" || odkryte === klucz || (wynik && (!ukryj || jakWKroku));

  // rysunek z wartości wygładzonych
  const [a = ms0, b = dosyp, c = woda0, d = dolej, e = odp, f = rozp] = useTween([ms0, dosyp, woda0, dolej, odp, rozp], 4, scene.motion > 0);
  const msT = a + b;
  const wT = Math.max(0, c + d - e);
  const mrT = msT + wT;

  /* ───── waga i naczynie ───── */
  const CX = 155;
  const PLAT = 306;
  const odczyt = mr2 + (tarowanie ? 0 : tara);
  const frac = f * clamp(wT / (0.5 * msT + 1e-9), 0, 1);
  const und = msT * (1 - frac);
  const nKr = und > skala * 0.002 ? clamp(Math.ceil((und / skala) * 60), 1, 60) : 0;
  const nDr = msT * frac > skala * 0.002 ? clamp(Math.round(((msT * frac) / skala) * 160), 1, 90) : 0;
  const lvl = clamp(mrT / skala, 0, 1);

  let szklo: ReactElement;
  let zawartosc: ReactElement[] = [];
  let gora = 100;
  if (naczynie === "zlewka") {
    const x = 88;
    const y = 100;
    const w = 134;
    const h = PLAT - y;
    const top = y + h - h * 0.92 * lvl;
    szklo = <Zlewka x={x} y={y} w={w} h={h} poziom={wT > 0.01 ? lvl : 0} />;
    if (wT > 0.01) {
      for (let i = 0; i < nDr; i++) {
        zawartosc.push(<Drobina key={`d${i}`} x={x + 12 + halton(i + 1, 2) * (w - 24)} y={top + 10 + halton(i + 1, 3) * Math.max(0, PLAT - top - 22)} rodzaj="sol" r={3.4} kolor={SUB} />);
      }
    }
    zawartosc = zawartosc.concat(stos(nKr, CX, PLAT - 3, 10, 10, SUB));
  } else if (naczynie === "parownica") {
    gora = 236;
    const misa = `M70,236 Q78,${PLAT} ${CX},${PLAT} Q232,${PLAT} 240,236`;
    const pow = PLAT - 64 * lvl;
    szklo = (
      <g>
        <clipPath id={clipId}>
          <path d={`${misa} Z`} />
        </clipPath>
        {wT > 0.01 && <rect x={60} y={pow} width={190} height={PLAT - pow} fill={C.woda} clipPath={`url(#${clipId})`} />}
        {wT > 0.01 && <line x1={72 + (pow - 236) * 0.35} y1={pow} x2={238 - (pow - 236) * 0.35} y2={pow} stroke={C.wodaBrzeg} strokeWidth={2} />}
        <path d={misa} fill="none" stroke={C.szklo} strokeWidth={3} strokeLinecap="round" />
      </g>
    );
    if (wT > 0.01) {
      // w płytkiej parownicy mieści się mniej umownych drobin
      for (let i = 0; i < Math.min(nDr, 12); i++) {
        zawartosc.push(<Drobina key={`d${i}`} x={112 + halton(i + 1, 2) * 86} y={pow + 8 + halton(i + 1, 3) * Math.max(0, PLAT - pow - 20)} rodzaj="sol" r={3.4} kolor={SUB} />);
      }
    }
    zawartosc = zawartosc.concat(stos(nKr, CX, PLAT - 5, 8, 8, SUB, 1));
  } else {
    gora = 262;
    szklo = <path d={`M68,284 Q${CX},${PLAT + 22} 242,284`} fill="none" stroke={C.szklo} strokeWidth={3} strokeLinecap="round" />;
    zawartosc = stos(nKr, CX, PLAT - 4, 9, 11, SUB, 1);
  }

  /* ───── klocki ───── */
  const BX = 30;
  const BWID = VB - 2 * BX;
  const k = BWID / skala;
  const RA = 410;
  const RB = 512;
  const RH = 42;
  const klocek = (x: number, wid: number, y: number, kolor: string, napis: string, tryb: "pelny" | "dodany" | "duch", key: string) => {
    if (wid < 0.6) return null;
    const jasny = kolor === SUB;
    return (
      <g key={key}>
        <rect
          x={x}
          y={y}
          width={wid}
          height={RH}
          rx={5}
          fill={tryb === "duch" ? "transparent" : kolor}
          fillOpacity={tryb === "duch" ? 0 : jasny ? 0.95 : 0.55}
          stroke={tryb === "pelny" ? "rgba(13,12,24,0.6)" : tryb === "dodany" ? C.accent : kolor}
          strokeWidth={tryb === "pelny" ? 1.5 : 2.5}
          strokeDasharray={tryb === "pelny" ? undefined : "7 5"}
        />
        {wid >= napis.length * 11 + 10 && (
          <text x={x + wid / 2} y={y + RH / 2 + 7} textAnchor="middle" fontSize={FS.small} fontWeight={700} fill={tryb === "duch" ? C.muted : jasny ? C.ink : C.text} fontFamily={FONT} pointerEvents="none">
            {napis}
          </text>
        )}
      </g>
    );
  };

  // pasek „przed” / cały roztwór
  const rzadA: (ReactElement | null)[] = [klocek(BX, a * k, RA, SUB, `${g(ms0)} g`, "pelny", "a-s"), klocek(BX + a * k, c * k, RA, WODA, `${g(woda0)} g`, "pelny", "a-w")];
  // pasek „po” albo porcja 100 g
  const rzadB: (ReactElement | null)[] = [];
  let napisB = "";
  if (op) {
    const zOryg = Math.min(e, c); // odparowanie zabiera najpierw wodę, która była od początku
    const wOryg = c - zOryg;
    const wDod = Math.max(0, d - (e - zOryg));
    let x = BX;
    rzadB.push(klocek(x, a * k, RB, SUB, `${g(ms0)} g`, "pelny", "b-s"));
    x += a * k;
    rzadB.push(klocek(x, b * k, RB, SUB, `+${g(dosyp)} g`, "dodany", "b-sd"));
    x += b * k;
    rzadB.push(klocek(x, wOryg * k, RB, WODA, `${g(Math.max(0, woda0 - Math.min(odp, woda0)))} g`, "pelny", "b-w"));
    x += wOryg * k;
    rzadB.push(klocek(x, wDod * k, RB, WODA, `+${g(dolej)} g`, "dodany", "b-wd"));
    x += wDod * k;
    rzadB.push(klocek(x, e * k, RB, WODA, `−${g(odp)} g`, "duch", "b-wo"));
    if (w2 <= 1e-6) napisB = `po: sucha substancja, ${g(ms2)} g`;
    else if (pokaz === "cp") napisB = `po: m_r = ${g(mr2)} g, c_p = ${widac ? procent(cp2) : "?"}`;
    else napisB = `po: m_r = ${g(mr2)} g`;
  } else if (pokaz === "cp" && widac && mr1 > 0) {
    const sW = cp1 * k;
    rzadB.push(klocek(BX, sW, RB, SUB, `${gramy(cp1)} g`, "pelny", "p-s"));
    rzadB.push(klocek(BX + sW, (100 - cp1) * k, RB, WODA, `${gramy(100 - cp1)} g`, "pelny", "p-w"));
    napisB = `w 100 g roztworu: ${gramy(cp1)} g substancji`;
  }
  const napisA = op
    ? pokaz === "cp"
      ? `przed: m_r = ${g(mr1)} g, c_p = ${procent(cp1)}`
      : `przed: m_r = ${g(mr1)} g`
    : woda0 > 0
      ? `cały roztwór: m_r = ${g(mr1)} g`
      : `sama substancja: ${g(ms0)} g`;

  /* ───── odczyty ───── */
  const RX = 306;
  const msOdczyt = ms2;
  // po odparowaniu do sucha (i przy liczeniu R) odczyty opisują pobraną porcję roztworu: m_wody = woda, która w niej była
  const wOdczyt = pokaz === "R" || (odp > 0 && w2 <= 1e-6) ? wodaR : w2;
  const mrOdczyt = msOdczyt + wOdczyt;
  const wartosc = pokaz === "R" ? `${fmt(R, 1)} g` : procent(cp2);
  const maWynik = (pokaz === "cp" || pokaz === "R") && mrOdczyt > 0 && wOdczyt > 0;
  const tylkoWaga = pokaz === "waga";

  return (
    <SvgStage
      viewBox={`0 0 ${VB} ${VB}`}
      role="img"
      aria-label={`Waga pokazuje ${fmt(odczyt, dokl ?? 1)} g. Substancja ${g(msOdczyt)} g, woda ${g(wOdczyt)} g, roztwór ${g(mrOdczyt)} g.${maWynik && widac ? (pokaz === "R" ? ` Rozpuszczalność ${wartosc} na 100 g wody.` : ` Stężenie ${wartosc}.`) : ""}`}
    >
      {/* para wodna przy odparowywaniu */}
      {e > skala * 0.004 && (
        <g opacity={0.75}>
          {[-34, 0, 34].map((dx) => (
            <path key={dx} d={`M${CX + dx},${gora - 12} q-10,-12 0,-24 q10,-12 0,-24`} fill="none" stroke={WODA} strokeWidth={3} strokeLinecap="round" />
          ))}
          <Napis x={CX} y={gora - 72} s="para wodna" anchor="middle" size={FS.small} color={C.muted} />
        </g>
      )}

      <SvgPart id="naczynie" anchor={[70, gora + 12]}>
        {szklo}
        {zawartosc}
      </SvgPart>

      <SvgPart id="waga" anchor={[276, PLAT + 30]}>
        <rect x={46} y={PLAT} width={218} height={10} rx={4} fill={C.metal} />
        <rect x={30} y={PLAT + 10} width={250} height={56} rx={12} fill="rgba(255,255,255,0.08)" stroke={C.line} strokeWidth={1.5} />
        <rect x={98} y={PLAT + 18} width={172} height={40} rx={8} fill={C.ink} stroke={C.line} strokeWidth={1.5} />
        <text x={262} y={PLAT + 47} textAnchor="end" fontSize={26} fontWeight={700} fill={C.text} fontFamily={MONO} pointerEvents="none">
          {`${fmt(odczyt, dokl ?? 1)} g`}
        </text>
        <text x={64} y={PLAT + 45} textAnchor="middle" fontSize={18} fontWeight={700} fill={tarowanie && tara > 0 ? C.accent : C.dim} fontFamily={FONT} pointerEvents="none">
          TARE
        </text>
      </SvgPart>

      {!tylkoWaga && (
      <SvgPart id="odczyty" anchor={[VB - 22, 26]}>
        <Napis x={RX} y={46} s={`m_s = ${g(msOdczyt)} g`} color={SUB} weight={700} />
        {(wOdczyt > 0 || pokaz !== "masy") && <Napis x={RX} y={82} s={`m_{wody} = ${g(wOdczyt)} g`} color={WODA} weight={700} />}
        {(wOdczyt > 0 || pokaz !== "masy") && <Napis x={RX} y={118} s={`m_r = ${g(mrOdczyt)} g`} color={C.text} weight={700} />}
        {maWynik && (
          <g>
            <line x1={RX} y1={136} x2={VB - 16} y2={136} stroke={C.line} strokeWidth={1.5} />
            <Napis x={RX} y={168} s={pokaz === "R" ? "R = m_s : m_{wody} · 100 g" : "c_p = m_s : m_r · 100%"} size={FS.small} color={C.muted} />
            {widac && <Napis x={RX} y={198} s={pokaz === "R" ? `= ${g(msOdczyt)} : ${g(wOdczyt)} · 100 g` : `= ${g(msOdczyt)} : ${g(mrOdczyt)} · 100%`} size={FS.small} color={C.muted} />}
            <Napis x={RX} y={246} s={`${pokaz === "R" ? "R" : "c_p"} = ${widac ? wartosc : "?"}`} size={34} weight={700} color={C.accent} />
            {widac && pokaz === "R" && <Napis x={RX} y={276} s="na 100 g wody" size={FS.small} color={C.muted} />}
          </g>
        )}
      </SvgPart>
      )}
      {maWynik && !widac && <Przycisk x={RX} y={270} w={230} label="Pokaż wynik" onClick={() => setOdkryte(klucz)} />}

      {!tylkoWaga && (
      <g>
      <SvgPart id="klocki" anchor={[VB - 22, RA - 16]}>
        <Napis x={BX} y={RA - 10} s={napisA} size={FS.small} color={C.muted} />
        <rect x={BX} y={RA} width={BWID} height={RH} rx={5} fill="none" stroke={C.line} strokeWidth={1} />
        {rzadA}
      </SvgPart>
      <SvgPart id="klocki-po" anchor={[VB - 22, RB - 16]}>
        {napisB && <Napis x={BX} y={RB - 10} s={napisB} size={FS.small} color={op ? C.text : C.muted} weight={op ? 700 : 500} />}
        {rzadB}
      </SvgPart>

      {/* legenda */}
      <rect x={BX} y={574} width={18} height={18} rx={4} fill={SUB} />
      <Napis x={BX + 26} y={590} s="substancja" size={FS.small} color={C.muted} />
      <rect x={BX + 150} y={574} width={18} height={18} rx={4} fill={WODA} fillOpacity={0.55} />
      <Napis x={BX + 176} y={590} s="woda" size={FS.small} color={C.muted} />
      {op && (
        <g>
          <rect x={BX + 250} y={574} width={18} height={18} rx={4} fill="none" stroke={C.accent} strokeWidth={2.5} strokeDasharray="5 4" />
          <Napis x={BX + 276} y={590} s="zmiana" size={FS.small} color={C.muted} />
        </g>
      )}
      </g>
      )}
    </SvgStage>
  );
}
