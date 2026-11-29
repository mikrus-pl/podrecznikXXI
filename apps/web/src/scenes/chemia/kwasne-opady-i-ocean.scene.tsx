/**
 * CO₂, SO₂ i NOₓ: kwaśne opady i zakwaszanie oceanów (2D, SVG, bez three.js) – chemia kl. I LO,
 * lekcja „CO₂, SO₂ i tlenki azotu: kwaśne opady i zakwaszanie oceanów”.
 *
 * Trzy widoki (`widok`):
 * 1. "kropla" – kropla deszczu pod lupą: wybrany tlenek (`tlenek`: CO₂ albo SO₂) wpada do kropli, łączy się
 *    z cząsteczką wody w kwas (H₂CO₃ / H₂SO₃), a potem kwas odłącza jeden kation H⁺ (pierwszy etap dysocjacji,
 *    zostaje HCO₃⁻ / HSO₃⁻). Równania jak w lekcji: C + O₂ → CO₂, CO₂ + H₂O ⇌ H₂CO₃, H₂CO₃ → H⁺ + HCO₃⁻ (z H₂O nad
 *    strzałką) i to samo dla siarki. Przycisk „Rozpuść w kropli” (start / pauza / dalej / od nowa).
 * 2. "deszcz" – krajobraz: elektrownia (SO₂), samochód (NOₓ), chmura z deszczem, pH-metr deszczówki i trzy skutki
 *    z lekcji (las i gleba, jezioro, zabytek z wapienia). Model pH (umowna skala emisji 0–100 %):
 *      [H⁺] = 10^(−5,6) + 2,5·10⁻⁴ · s + 1,45·10⁻⁴ · n  (mol/dm³),  s = SO₂/100 (× 0,2 z odsiarczaniem), n = NOₓ/100,
 *    czyli bez SO₂ i NOₓ deszcz ma pH 5,6 (sam CO₂ – jak w lekcji), a kwaśny opad pH < 5,6: np. SO₂ 20 % i NOₓ 10 %
 *    → pH ≈ 4,2 (lekcja: „często 4,0–4,5”), oba suwaki na 100 % → pH ≈ 3,4 („lokalnie poniżej 3,5”).
 *    Odsiarczanie spalin zmniejsza emisję SO₂ o 80 % (jak w Europie od 1990 r. – lekcja). Skutki rosną z
 *    s = (5,6 − pH) / (5,6 − 3,4); rysunek skutków jest umowny (bez liczb).
 * 3. "ocean" – CO₂ w powietrzu (`co2`, 280–420 ppm: przed epoką przemysłową i dziś) i woda morska. Model:
 *      pH = 8,2 − 0,568 · log₁₀(ppm / 280)   → 280 ppm: 8,20; 420 ppm: 8,10 (jak w lekcji),
 *      względna liczba jonów H⁺ = 10^(8,2 − pH) → 420 ppm: +26 % (lekcja: „ok. 26–30%”).
 *    Lupa: 12 „cegiełek” CO₃²⁻ – część z nich wiąże nadmiar H⁺ i staje się HCO₃⁻ (umownie 12 · (280/ppm)^0,45
 *    zostaje CO₃²⁻, przy 420 ppm – 10), wolnych H⁺ 4 → 5. Muszla z CaCO₃ ma ścianki tym cieńsze, im mniej cegiełek.
 *    Pasek pH 0–14 pokazuje, że woda morska jest nadal zasadowa (pH > 7).
 *
 * Elementy (id → YAML `parts`): "kropla", "tlenek", "kwas", "jon-wodorowy", "rownania",
 *   "elektrownia", "samochod", "chmura", "ph-deszczu", "las", "jezioro", "zabytek",
 *   "powietrze-co2", "ph-oceanu", "lupa-ocean", "muszla", "skala-ph".
 * Stan (`controls` / `state` / `params`):
 *   widok        ("deszcz") – "kropla" | "deszcz" | "ocean",
 *   tlenek       ("CO2")    – "CO2" | "SO2" (widok „kropla”),
 *   faza         ("start")  – widok „kropla”, stan bez animacji (zanim uczeń kliknie przycisk): "start" – tlenek poza
 *                             kroplą, "kwas" – powstał kwas, "jony" – po dysocjacji (`gotowe: true` = "jony"),
 *   opisy        (true)     – widok „kropla”: false ukrywa równania i podpis (pytanie w powtórce),
 *   so2          (0)        – emisja SO₂, 0–100 (umowne %),
 *   nox          (0)        – emisja NOₓ, 0–100 (umowne %),
 *   odsiarczanie (false)    – filtr na kominie elektrowni: SO₂ × 0,2,
 *   co2          (280)      – CO₂ w powietrzu, 280–420 ppm.
 */
import type { ReactElement } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { Guzik, napisGuzika, usePlay } from "../biologia/kosc-laboratorium-wspolne";
import { Jon, Napis, Rown } from "./ogniwo-volty-i-daniella-wspolne";
import { Rownanie } from "./skala-ph-i-zobojetnianie-wspolne";
import { Atom, C, FONT, Wiazanie, clamp, fmt, kolorPierwiastka, lerp, losowe, mieszajKolor } from "./svg-wspolne";
import { Drobina, FS } from "./gazy-powietrza-lab-wspolne";

const VB = "0 0 600 600";

/* ───────────────────────── modele ───────────────────────── */

const H_NAT = 10 ** -5.6;
const K_SO2 = 2.5e-4;
const K_NOX = 1.45e-4;
const PH_MIN = 3.4;

function phDeszczu(so2: number, nox: number, odsiarczanie: boolean): number {
  const s = (clamp(so2, 0, 100) / 100) * (odsiarczanie ? 0.2 : 1);
  const n = clamp(nox, 0, 100) / 100;
  return -Math.log10(H_NAT + K_SO2 * s + K_NOX * n);
}

/** wykładnik dobrany tak, by 280 ppm → pH 8,2, a 420 ppm → pH 8,1 (wartości z lekcji) */
const WYK = 0.1 / Math.log10(420 / 280);
function phOceanu(ppm: number): number {
  return 8.2 - WYK * Math.log10(ppm / 280);
}

/* ───────────────────────── widok 1: kropla ───────────────────────── */

const DUR_K = 5.6;
const LX = 300;
const LY = 236;
const LR = 162;

type Tlenek = "CO2" | "SO2";
const X_CENTR: Record<Tlenek, string> = { CO2: "C", SO2: "S" };
const NAZWA_KWASU: Record<Tlenek, string> = { CO2: "kwas węglowy", SO2: "kwas siarkowy(IV)" };

/** Duży tlenek z podpisanymi atomami: CO₂ liniowy, SO₂ kątowy. */
function TlenekDuzy({ t, x, y, opacity }: { t: Tlenek; x: number; y: number; opacity: number }) {
  const X = X_CENTR[t];
  const o1: [number, number] = t === "CO2" ? [-40, 0] : [-36, 16];
  const o2: [number, number] = t === "CO2" ? [40, 0] : [36, 16];
  const c: [number, number] = t === "CO2" ? [0, 0] : [0, -8];
  return (
    <g opacity={opacity} pointerEvents="none">
      <Wiazanie x1={x + c[0]} y1={y + c[1]} x2={x + o1[0]} y2={y + o1[1]} krotnosc={2} />
      <Wiazanie x1={x + c[0]} y1={y + c[1]} x2={x + o2[0]} y2={y + o2[1]} krotnosc={2} />
      <Atom x={x + o1[0]} y={y + o1[1]} el="O" r={17} />
      <Atom x={x + o2[0]} y={y + o2[1]} el="O" r={17} />
      <Atom x={x + c[0]} y={y + c[1]} el={X} r={X === "S" ? 21 : 19} />
    </g>
  );
}

function WodaDuza({ x, y, opacity = 1 }: { x: number; y: number; opacity?: number }) {
  return (
    <g opacity={opacity} pointerEvents="none">
      <Wiazanie x1={x} y1={y} x2={x - 26} y2={y + 18} />
      <Wiazanie x1={x} y1={y} x2={x + 26} y2={y + 18} />
      <Atom x={x - 26} y={y + 18} el="H" r={12} />
      <Atom x={x + 26} y={y + 18} el="H" r={12} />
      <Atom x={x} y={y} el="O" r={17} />
    </g>
  );
}

/** Kwas H₂XO₃ (X = C albo S); `odlacz` 0–1 – drugi atom H odchodzi jako H⁺, zostaje anion HXO₃⁻. */
function Kwas({ t, x, y, opacity, odlacz }: { t: Tlenek; x: number; y: number; opacity: number; odlacz: number }) {
  const X = X_CENTR[t];
  const O1: [number, number] = [x, y - 50];
  const O2: [number, number] = [x - 46, y + 26];
  const O3: [number, number] = [x + 46, y + 26];
  const H1: [number, number] = [x - 84, y + 8];
  const H2a: [number, number] = [x + 84, y + 8];
  const H2b: [number, number] = [x + 104, y + 84];
  const q = smooth(clamp(odlacz, 0, 1));
  const H2: [number, number] = [lerp(H2a[0], H2b[0], q), lerp(H2a[1], H2b[1], q)];
  return (
    <g opacity={opacity} pointerEvents="none">
      <Wiazanie x1={x} y1={y} x2={O1[0]} y2={O1[1]} krotnosc={2} />
      <Wiazanie x1={x} y1={y} x2={O2[0]} y2={O2[1]} />
      <Wiazanie x1={x} y1={y} x2={O3[0]} y2={O3[1]} />
      <Wiazanie x1={O2[0]} y1={O2[1]} x2={H1[0]} y2={H1[1]} />
      {q < 0.15 && <Wiazanie x1={O3[0]} y1={O3[1]} x2={H2[0]} y2={H2[1]} />}
      <Atom x={O1[0]} y={O1[1]} el="O" r={17} />
      <Atom x={O2[0]} y={O2[1]} el="O" r={17} />
      <Atom x={O3[0]} y={O3[1]} el="O" r={17} ladunek={q > 0.5 ? -1 : undefined} />
      <Atom x={H1[0]} y={H1[1]} el="H" r={12} />
      <Atom x={x} y={y} el={X} r={X === "S" ? 21 : 19} />
      <Atom x={H2[0]} y={H2[1]} el="H" r={12} ladunek={q > 0.5 ? 1 : undefined} wyroznij={q > 0.5} />
    </g>
  );
}

function WidokKropla({ tlenek, t, opisy }: { tlenek: Tlenek; t: number; opisy: boolean }) {
  const X = X_CENTR[tlenek];
  const pA = smooth(clamp(t / 1.5, 0, 1)); // tlenek wpada do kropli
  const pB = clamp((t - 1.6) / 1.0, 0, 1); // powstaje kwas
  const pC = clamp((t - 3.0) / 1.4, 0, 1); // dysocjacja
  const tx = lerp(70, LX, pA);
  const ty = lerp(30, LY - 72, pA);
  const kwas = tlenek === "CO2" ? "H2CO3" : "H2SO3";
  const anion = tlenek === "CO2" ? "HCO3^-" : "HSO3^-";
  const etap = pC >= 1 ? 2 : pB >= 1 ? 1 : 0;
  return (
    <g>
      {opisy && <Rownanie x={300} y={34} czesci={[X, "+", "O2", "->", tlenek]} size={22} color={C.muted} />}
      <SvgPart id="kropla" anchor={[LX - LR + 24, LY - LR + 30]}>
        <circle cx={LX} cy={LY} r={LR} fill="rgba(13,12,24,0.9)" />
        <circle cx={LX} cy={LY} r={LR} fill={C.woda} />
        <WodaDuza x={LX - 96} y={LY - 100} opacity={0.55} />
        <WodaDuza x={LX + 92} y={LY - 96} opacity={0.55} />
        <WodaDuza x={LX - 100} y={LY + 86} opacity={0.55} />
        <WodaDuza x={LX + 6} y={LY + 112} opacity={0.55} />
        <circle cx={LX} cy={LY} r={LR} fill="none" stroke={C.szklo} strokeWidth={5} />
      </SvgPart>
      <SvgPart id="kwas" anchor={[LX - 104, LY + 34]}>
        <WodaDuza x={LX} y={LY + 4} opacity={1 - pB} />
        <Kwas t={tlenek} x={LX} y={LY} opacity={pB} odlacz={pC} />
      </SvgPart>
      <SvgPart id="tlenek" anchor={[tx + 58, ty - 24]}>
        <TlenekDuzy t={tlenek} x={tx} y={ty} opacity={1 - pB} />
      </SvgPart>
      <SvgPart id="jon-wodorowy" anchor={[LX + 136, LY + 62]}>
        <rect x={LX + 80} y={LY + 60} width={50} height={50} fill="transparent" />
      </SvgPart>
      {opisy && (
        <SvgPart id="rownania" anchor={[30, 418]}>
          <Rownanie x={300} y={440} czesci={[tlenek, "+", "H2O", "⇌", kwas]} size={24} color={etap >= 1 ? C.text : C.dim} />
          <Rownanie x={300} y={478} czesci={[kwas, "->", "H^+", "+", anion]} nad="H2O" size={24} color={etap >= 2 ? C.text : C.dim} />
        </SvgPart>
      )}
      {opisy && (
        <Rown
          x={300}
          y={512}
          s={etap < 2 ? `powstaje ${NAZWA_KWASU[tlenek]}` : tlenek === "CO2" ? "słaby kwas: czysty deszcz ma pH ≈ 5,6" : "mocniejszy kwas: deszcz ma pH < 5,6"}
          size={FS.small}
          color={etap < 2 ? C.muted : tlenek === "CO2" ? C.text : C.plus}
          weight={etap < 2 ? 500 : 700}
        />
      )}
    </g>
  );
}

/* ───────────────────────── widok 2: deszcz ───────────────────────── */

const PH_Y = (ph: number) => 250 - (ph - 3) * 52;

function Chmura() {
  const kolka: [number, number, number][] = [
    [246, 74, 30],
    [286, 58, 38],
    [332, 64, 34],
    [368, 80, 26],
    [300, 84, 30],
  ];
  return (
    <g pointerEvents="none">
      {kolka.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#2a2a3b" />
      ))}
      {kolka.map(([x, y, r], i) => (
        <circle key={`o${i}`} cx={x} cy={y} r={r} fill="rgba(220,226,240,0.14)" stroke="rgba(220,226,240,0.28)" strokeWidth={1.4} />
      ))}
      {Array.from({ length: 9 }, (_, i) => {
        const x = 236 + i * 17;
        return <line key={`d${i}`} x1={x} y1={112} x2={x - 18} y2={238} stroke={C.wodaBrzeg} strokeWidth={2} strokeDasharray="10 14" strokeDashoffset={i * 7} strokeLinecap="round" />;
      })}
    </g>
  );
}

function Dym({ x, y, dx, dy, moc }: { x: number; y: number; dx: number; dy: number; moc: number }) {
  if (moc <= 0.01) return null;
  return (
    <g pointerEvents="none">
      {Array.from({ length: 6 }, (_, i) => (
        <circle key={i} cx={x + dx * i} cy={y + dy * i} r={8 + i * 4} fill="#b9b6c8" opacity={(0.12 + 0.5 * moc) * (1 - i / 7)} />
      ))}
    </g>
  );
}

function Drzewo({ x, y, h, kolor }: { x: number; y: number; h: number; kolor: string }) {
  return (
    <g pointerEvents="none">
      <rect x={x - 4} y={y - 14} width={8} height={14} fill="#6b5240" />
      <path d={`M${x},${y - 14 - h} L${x + h * 0.34},${y - 14} L${x - h * 0.34},${y - 14} Z`} fill={kolor} />
      <path d={`M${x},${y - 14 - h} L${x + h * 0.24},${y - 14 - h * 0.42} L${x - h * 0.24},${y - 14 - h * 0.42} Z`} fill={kolor} stroke="rgba(0,0,0,0.25)" />
    </g>
  );
}

function Ryba({ x, y, opacity }: { x: number; y: number; opacity: number }) {
  return (
    <g opacity={opacity} pointerEvents="none">
      <ellipse cx={x} cy={y} rx={13} ry={6} fill="#9fc6e8" />
      <path d={`M${x + 11},${y} L${x + 21},${y - 7} L${x + 21},${y + 7} Z`} fill="#9fc6e8" />
      <circle cx={x - 7} cy={y - 1.5} r={1.6} fill={C.ink} />
    </g>
  );
}

function Zabytek({ s }: { s: number }) {
  const cx = 495;
  const ubytki = Math.round(s * 7);
  const rnd = losowe(41);
  const punkty: [number, number][] = [];
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI * (0.1 + 0.8 * rnd());
    punkty.push([cx + Math.cos(a) * 27, 322 + Math.sin(a) * 32]);
  }
  return (
    <g pointerEvents="none">
      <rect x={450} y={374} width={90} height={26} rx={3} fill={C.osad} opacity={0.85} />
      <path d={`M${cx - 44},374 Q${cx - 40},346 ${cx},344 Q${cx + 40},346 ${cx + 44},374 Z`} fill={C.osad} />
      <ellipse cx={cx} cy={318} rx={27} ry={33} fill={C.osad} />
      <g opacity={1 - s} stroke="#7d776a" strokeWidth={2} strokeLinecap="round" fill="none">
        <path d={`M${cx - 12},312 q4,-3 8,0`} />
        <path d={`M${cx + 4},312 q4,-3 8,0`} />
        <path d={`M${cx},314 l-3,12 l5,0`} />
        <path d={`M${cx - 7},334 q7,4 14,0`} />
      </g>
      {punkty.slice(0, ubytki).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={5 + (i % 3)} fill="#1b1a26" />
      ))}
      {s > 0.2 &&
        [cx - 16, cx + 8, cx + 22].map((x, i) => <line key={i} x1={x} y1={352 + i * 3} x2={x - 1} y2={352 + i * 3 + 18 * s} stroke="#d9d4c4" strokeWidth={2} opacity={0.6} strokeLinecap="round" />)}
    </g>
  );
}

function WidokDeszcz({ so2, nox, odsiarczanie }: { so2: number; nox: number; odsiarczanie: boolean }) {
  const ph = phDeszczu(so2, nox, odsiarczanie);
  const s = clamp((5.6 - ph) / (5.6 - PH_MIN), 0, 1);
  const sEff = (so2 / 100) * (odsiarczanie ? 0.2 : 1);
  const nEff = nox / 100;
  const kwasny = ph < 5.595;
  const rownania: string[] = [];
  if (sEff > 0) rownania.push("SO_{2} + H_{2}O ⇌ H_{2}SO_{3}");
  if (nEff > 0) rownania.push("NO_{2} (+ woda i tlen) → HNO_{3}");
  if (rownania.length === 0) rownania.push("CO_{2} + H_{2}O ⇌ H_{2}CO_{3}");
  const kolorIgiel = mieszajKolor("#4f9a62", "#9c7b4a", s);
  const ryby = s < 0.3 ? 3 : s < 0.65 ? 2 : 1;
  const yR = 452;
  const yK = yR + rownania.length * 30 + 8;
  return (
    <g>
      <SvgPart id="chmura" anchor={[392, 44]}>
        <Chmura />
        <Rown x={300} y={20} s="CO_{2} jest w powietrzu zawsze" size={FS.tiny} color={C.muted} weight={500} />
      </SvgPart>
      <line x1={8} y1={262} x2={592} y2={262} stroke={C.line} strokeWidth={2} />
      <SvgPart id="elektrownia" anchor={[22, 140]}>
        <Dym x={54} y={110} dx={28} dy={-9} moc={sEff} />
        <rect x={18} y={204} width={92} height={58} rx={3} fill={C.panel} stroke={C.line} />
        <rect x={40} y={118} width={28} height={144} fill="#3b3a4a" stroke={C.line} />
        {odsiarczanie && (
          <g>
            <rect x={34} y={150} width={40} height={30} rx={4} fill={C.ink} stroke={C.accent} strokeWidth={2.4} />
            <Napis x={54} y={171} anchor="middle" color={C.accent} size={15} weight={700}>
              filtr
            </Napis>
          </g>
        )}
        {sEff > 0.02 && <Rown x={132} y={96} s="SO_{2}" size={FS.small} color={C.text} />}
      </SvgPart>
      <SvgPart id="samochod" anchor={[150, 206]}>
        <Dym x={214} y={244} dx={14} dy={-12} moc={nEff * 0.8} />
        <path d="M128,252 L128,238 L144,238 L154,224 L188,224 L198,238 L210,238 L210,252 Z" fill="#5d6a8a" stroke={C.line} />
        <circle cx={146} cy={254} r={8} fill={C.ink} stroke={C.dim} strokeWidth={2} />
        <circle cx={194} cy={254} r={8} fill={C.ink} stroke={C.dim} strokeWidth={2} />
        {nEff > 0.02 && <Rown x={246} y={196} s="NO_{x}" size={FS.small} color={C.text} />}
      </SvgPart>
      <SvgPart id="ph-deszczu" anchor={[574, 262 - 14]}>
        <rect x={522} y={PH_Y(5.6)} width={16} height={PH_Y(3) - PH_Y(5.6)} fill={C.plus} opacity={0.22} />
        <rect x={522} y={PH_Y(7)} width={16} height={PH_Y(3) - PH_Y(7)} fill="none" stroke={C.line} strokeWidth={2} />
        {[3, 4, 5, 7].map((v) => (
          <g key={v}>
            <line x1={538} y1={PH_Y(v)} x2={546} y2={PH_Y(v)} stroke={C.dim} strokeWidth={2} />
            <text x={550} y={PH_Y(v) + 6} fontSize={FS.tiny} fill={C.muted} fontFamily={FONT}>
              {v}
            </text>
          </g>
        ))}
        <line x1={514} y1={PH_Y(5.6)} x2={548} y2={PH_Y(5.6)} stroke={C.accent} strokeWidth={2} strokeDasharray="5 4" />
        <text x={552} y={PH_Y(5.6) + 6} fontSize={FS.tiny} fill={C.accent} fontFamily={FONT} fontWeight={700}>
          5,6
        </text>
        <path d={`M${518},${PH_Y(ph)} l-12,-8 l0,16 Z`} fill={kwasny ? C.plus : C.text} />
        <text x={500} y={PH_Y(ph) + 8} textAnchor="end" fontSize={FS.txt} fontWeight={800} fill={kwasny ? C.plus : C.text} fontFamily={FONT}>
          pH {fmt(ph, 1)}
        </text>
      </SvgPart>
      <SvgPart id="las" anchor={[24, 288]}>
        <Drzewo x={58} y={400} h={92 - 30 * s} kolor={kolorIgiel} />
        <Drzewo x={108} y={400} h={104 - 34 * s} kolor={kolorIgiel} />
        <Drzewo x={158} y={400} h={86 - 28 * s} kolor={kolorIgiel} />
        {s > 0.3 && [40, 76, 96, 130, 170].map((x, i) => <line key={i} x1={x} y1={396} x2={x + 8} y2={398} stroke="#9c7b4a" strokeWidth={2} />)}
        <Napis x={105} y={428} anchor="middle" color={C.muted} size={FS.tiny}>
          las i gleba
        </Napis>
      </SvgPart>
      <SvgPart id="jezioro" anchor={[222, 306]}>
        <ellipse cx={300} cy={366} rx={82} ry={32} fill="rgba(74,168,255,0.22)" stroke={C.wodaBrzeg} strokeWidth={1.6} />
        <Ryba x={270} y={360} opacity={1} />
        <Ryba x={318} y={372} opacity={ryby >= 2 ? 1 : 0.15} />
        <Ryba x={336} y={352} opacity={ryby >= 3 ? 1 : 0.15} />
        <Napis x={300} y={428} anchor="middle" color={C.muted} size={FS.tiny}>
          jezioro
        </Napis>
      </SvgPart>
      <SvgPart id="zabytek" anchor={[562, 300]}>
        <Zabytek s={s} />
        <Napis x={495} y={428} anchor="middle" color={C.muted} size={FS.tiny}>
          wapień, marmur
        </Napis>
      </SvgPart>
      {rownania.map((r, i) => (
        <Rown key={r} x={300} y={yR + i * 30} s={r} size={FS.small} color={C.text} />
      ))}
      <Rown x={300} y={yK} s={kwasny ? `pH ${fmt(ph, 1)} < 5,6 – kwaśny opad` : "pH ≈ 5,6 – naturalny deszcz"} size={FS.txt} color={kwasny ? C.plus : C.accent} weight={800} />
      {odsiarczanie ? (
        <Rown x={300} y={yK + 32} s="odsiarczanie spalin: SO_{2} mniej o 80%" size={FS.small} color={C.accent} weight={600} />
      ) : (
        s > 0.05 && <Rown x={300} y={yK + 32} s="uszkodzone igły i korzenie, mniej ikry, kruszeje wapień" size={FS.tiny} color={C.muted} weight={500} />
      )}
    </g>
  );
}

/* ───────────────────────── widok 3: ocean ───────────────────────── */

const MOR = 176;
const OX = 166;
const OY = 296;
const OR = 104;
const SIATKA: [number, number][] = [-60, -20, 20, 60].flatMap((x) => [-46, 0, 46].map((y) => [x, y] as [number, number]));
const MIEJSCA_H: [number, number][] = [
  [-40, -23],
  [40, 23],
  [0, -23],
  [-40, 23],
  [40, -23],
  [0, 23],
];

function Weglan({ x, y, wodoro = false }: { x: number; y: number; wodoro?: boolean }) {
  const o = [-90, 30, 150].map((a) => [x + Math.cos((a * Math.PI) / 180) * 12, y + Math.sin((a * Math.PI) / 180) * 12] as [number, number]);
  return (
    <g opacity={wodoro ? 0.55 : 1} pointerEvents="none">
      {wodoro && <Atom x={o[0]![0] + 9} y={o[0]![1] - 7} el="H" r={4.6} podpis={false} />}
      {o.map(([ox, oy], i) => (
        <Atom key={i} x={ox} y={oy} el="O" r={7} podpis={false} />
      ))}
      <Atom x={x} y={y} el="C" r={6.5} podpis={false} />
    </g>
  );
}

function Muszla({ sat }: { sat: number }) {
  const cx = 448;
  const cy = 396;
  const R = 84;
  const zebra = Array.from({ length: 9 }, (_, i) => {
    const a = Math.PI * (1 + (i + 1) / 10);
    return <line key={i} x1={cx} y1={cy} x2={cx + Math.cos(a) * R * 0.96} y2={cy + Math.sin(a) * R * 0.96} stroke="#a99c7e" strokeWidth={1.2 + 1.6 * sat} opacity={0.8} />;
  });
  return (
    <g pointerEvents="none">
      <path d={`M${cx - R},${cy} A${R},${R} 0 0 1 ${cx + R},${cy} Z`} fill={C.osad} fillOpacity={0.25 + 0.6 * sat} stroke={C.osad} strokeWidth={1 + 7 * sat} strokeLinejoin="round" />
      {zebra}
      <circle cx={cx} cy={cy} r={8} fill={C.osad} />
    </g>
  );
}

function WidokOcean({ co2 }: { co2: number }) {
  const ppm = clamp(co2, 280, 420);
  const ph = phOceanu(ppm);
  const wzrostH = 10 ** (8.2 - ph) - 1;
  const sat = (280 / ppm) ** 0.45;
  const nCO3 = Math.round(12 * sat);
  const nH = Math.round(4 * 10 ** (8.2 - ph));
  const nCzastek = Math.round(ppm / 35);
  // 12 miejsc w dwóch rzędach; kolejność zapełniania przeplata rzędy, żeby drobiny rozkładały się równo
  const czastki: [number, number][] = [0, 6, 2, 8, 4, 10, 1, 7, 3, 9, 5, 11].map((k) => {
    const c = k % 6;
    const r = Math.floor(k / 6);
    return [36 + c * 52 + r * 26, 98 + r * 30];
  });
  const epoka = ppm <= 285 ? "przed epoką przemysłową" : ppm >= 415 ? "dziś" : ppm >= 310 && ppm <= 320 ? "ok. 1958 r." : "";
  const skX = (v: number) => 30 + (v / 14) * 540;
  return (
    <g>
      <SvgPart id="powietrze-co2" anchor={[290, 40]}>
        <Rown x={20} y={36} s={`CO_{2} w powietrzu: ${Math.round(ppm)} ppm`} size={FS.txt} color={C.text} weight={700} anchor="start" />
        {epoka && <Napis x={20} y={64} color={C.muted} size={FS.tiny}>{epoka}</Napis>}
        {czastki.slice(0, nCzastek).map(([x, y], i) => (
          <Drobina key={i} wzor="CO2" x={x} y={y} s={1.05} />
        ))}
        <line x1={150} y1={140} x2={150} y2={MOR + 18} stroke={C.text} strokeWidth={2.4} />
        <path d={`M150,${MOR + 26} l-7,-12 l14,0 Z`} fill={C.text} />
        <Rown x={164} y={160} s="ocean pochłania ok. 25–30% CO_{2} z emisji" size={FS.tiny} color={C.muted} weight={500} anchor="start" />
      </SvgPart>
      <SvgPart id="ph-oceanu" anchor={[350, 30]}>
        <Napis x={590} y={30} anchor="end" color={C.muted} size={FS.tiny}>
          pH wody morskiej
        </Napis>
        <text x={590} y={78} textAnchor="end" fontSize={44} fontWeight={800} fill={C.accent} fontFamily={FONT}>
          {fmt(ph, 2)}
        </text>
        <Rown x={590} y={108} s={wzrostH > 0.005 ? `jonów H^{+} więcej o ${Math.round(wzrostH * 100)}%` : "jak przed epoką przemysłową"} size={FS.tiny} color={wzrostH > 0.005 ? C.plus : C.muted} weight={600} anchor="end" />
        <Rown x={590} y={132} s="nadal zasadowa (pH > 7)" size={FS.tiny} color={C.muted} weight={500} anchor="end" />
      </SvgPart>
      <rect x={0} y={MOR} width={600} height={418 - MOR} fill={C.woda} />
      <line x1={0} y1={MOR} x2={600} y2={MOR} stroke={C.wodaBrzeg} strokeWidth={2} />
      <SvgPart id="lupa-ocean" anchor={[OX + OR - 10, OY - OR + 6]}>
        <circle cx={OX} cy={OY} r={OR} fill="rgba(13,12,24,0.55)" stroke={C.szklo} strokeWidth={4} />
        {SIATKA.map(([dx, dy], i) => (
          <Weglan key={i} x={OX + dx} y={OY + dy} wodoro={i >= nCO3} />
        ))}
        {MIEJSCA_H.slice(0, nH).map(([dx, dy], i) => (
          <Jon key={`h${i}`} x={OX + dx} y={OY + dy} kolor={kolorPierwiastka("H")} znak="+" r={8} />
        ))}
      </SvgPart>
      <SvgPart id="muszla" anchor={[540, 300]}>
        <Muszla sat={sat} />
        <path d="M548,412 q-4,-26 6,-44 M554,368 q10,-10 8,-26 M552,392 q-14,-8 -16,-24" fill="none" stroke="#d99a92" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
        <Rown x={448} y={298} s="muszla z CaCO_{3}" size={FS.tiny} color={C.text} weight={600} />
      </SvgPart>
      <SvgPart id="skala-ph" anchor={[16, 448]}>
        <rect x={skX(0)} y={436} width={skX(7) - skX(0)} height={14} fill={C.plus} opacity={0.3} />
        <rect x={skX(7)} y={436} width={skX(14) - skX(7)} height={14} fill={C.minus} opacity={0.3} />
        <line x1={skX(7)} y1={430} x2={skX(7)} y2={456} stroke={C.text} strokeWidth={2} />
        <path d={`M${skX(ph)},432 l-8,-12 l16,0 Z`} fill={C.accent} />
        <Napis x={skX(3.5)} y={478} anchor="middle" color={C.muted} size={FS.tiny}>
          kwaśny
        </Napis>
        <Napis x={skX(7)} y={478} anchor="middle" color={C.muted} size={FS.tiny}>
          7
        </Napis>
        <Napis x={skX(10.5)} y={478} anchor="middle" color={C.muted} size={FS.tiny}>
          zasadowy
        </Napis>
      </SvgPart>
      <SvgPart id="rownania" anchor={[30, 530]}>
        <Rown x={300} y={520} s="CO_{2} + H_{2}O ⇌ H_{2}CO_{3} → H^{+} + HCO_{3}^{-}" size={FS.small} color={C.text} />
        <Rown x={300} y={554} s="H^{+} + CO_{3}^{2-} → HCO_{3}^{-}   (ubywa cegiełek muszli)" size={FS.small} color={C.text} />
      </SvgPart>
      <Rown x={300} y={588} s={`w lupie: ${nCO3} z 12 jonów CO_{3}^{2-}, wolnych H^{+}: ${nH}`} size={FS.tiny} color={C.muted} weight={500} />
    </g>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function KwasneOpadyIOcean() {
  const scene = useScene();
  const wRaw = String(useSceneValue<string>("widok", "deszcz"));
  const widok = wRaw === "kropla" || wRaw === "ocean" ? wRaw : "deszcz";
  const tlenek: Tlenek = String(useSceneValue<string>("tlenek", "CO2")) === "SO2" ? "SO2" : "CO2";
  const gotowe = Boolean(useSceneValue<boolean>("gotowe", false));
  const opisy = Boolean(useSceneValue<boolean>("opisy", true));
  const so2 = Number(useSceneValue<number>("so2", 0)) || 0;
  const nox = Number(useSceneValue<number>("nox", 0)) || 0;
  const odsiarczanie = Boolean(useSceneValue<boolean>("odsiarczanie", false));
  const co2 = Number(useSceneValue<number>("co2", 280)) || 280;
  const faza = String(useSceneValue<string>("faza", gotowe ? "jony" : "start"));
  const play = usePlay(`${widok}|${tlenek}|${scene.step}`, DUR_K, scene.motion > 0);
  const t = play.faza === "idle" ? (faza === "jony" ? DUR_K : faza === "kwas" ? 2.8 : 0) : play.t;

  let tresc: ReactElement;
  let opis: string;
  if (widok === "kropla") {
    tresc = (
      <>
        <WidokKropla tlenek={tlenek} t={t} opisy={opisy} />
        <Guzik x={170} y={530} w={260} h={64} label={napisGuzika(play.faza, faza === "start" ? "Rozpuść w kropli" : "Rozpuść od nowa", "Od nowa")} onClick={play.toggle} />
      </>
    );
    opis = `Kropla deszczu pod lupą: ${tlenek === "CO2" ? "dwutlenek węgla" : "dwutlenek siarki"} reaguje z wodą i powstaje kwas.`;
  } else if (widok === "ocean") {
    tresc = <WidokOcean co2={co2} />;
    opis = `Woda morska przy ${Math.round(co2)} ppm CO₂ w powietrzu: pH ${fmt(phOceanu(clamp(co2, 280, 420)), 2)}.`;
  } else {
    tresc = <WidokDeszcz so2={so2} nox={nox} odsiarczanie={odsiarczanie} />;
    opis = `Deszcz: pH ${fmt(phDeszczu(so2, nox, odsiarczanie), 1)}.`;
  }
  return (
    <SvgStage viewBox={VB} role="img" aria-label={opis}>
      {tresc}
    </SvgStage>
  );
}
