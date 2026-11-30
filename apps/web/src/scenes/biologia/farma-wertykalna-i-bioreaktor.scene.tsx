/**
 * Farma wertykalna i bioreaktor (2D, SVG) – zespół B3, biologia LO kl. III, lekcje
 * `uprawy-wertykalne-hydroponika-i-aeroponika` i `bioreaktory-bioremediacja-i-biopaliwa`.
 * Trzy widoki (`tryb`), każdy uczy jednej rzeczy:
 *
 *  "uprawa"     – ta sama sałata w trzech systemach (`uprawa`): pole, hydroponika, aeroponika. U góry przekrój:
 *                 na polu woda z podlewania paruje z gleby, wsiąka poniżej korzeni i spływa z nawozami do rzeki,
 *                 a woda pobrana przez korzenie ulatuje z liści (transpiracja); w hali korzenie siedzą w napowietrzanej
 *                 pożywce (hydroponika) albo wiszą w ciemnej komorze zraszanej mgiełką (aeroponika), a woda krąży
 *                 w obiegu zamkniętym (pompa i filtr, osuszacz zawraca parę z liści). Tlen przy korzeniach: kieszenie
 *                 powietrza w glebie / pęcherzyki z kamienia napowietrzającego / powietrze w komorze.
 *                 Pod spodem wskaźniki – liczby wyłącznie z lekcji: woda na 1 kg sałaty ok. 250 l (pole), ok. 20 l
 *                 (o 90–95% mniej), ok. 5–10 l (o 95–98% mniej); nawozy, pestycydy i odporność na awarię prądu –
 *                 jakościowo (jak w tabeli lekcji); energia: Słońce za darmo / prąd (farma LED ok. 10 kWh na 1 kg).
 *                 `awaria` – zanik prądu: w hydroponice staje napowietrzanie, w aeroponice mgiełka i korzenie wysychają.
 *  "swiatlo"    – lampa LED nad liściem i wykres: schematyczne widma pochłaniania chlorofilu a i b (wyciąg; maksima
 *                 ok. 430 i 662 nm oraz 455 i 643 nm, dolina w zieleni), widmo wybranej lampy i jego część pochłonięta
 *                 (iloczyn widma lampy i pochłaniania). Barwa lampy, barwa liścia (to, co liść odbija) i werdykt
 *                 „pochłania większość / część / mało” są liczone z tych krzywych, bez podawania procentów.
 *                 Pasma z lekcji: niebieskie 430–470 nm, zielone 500–580 nm, czerwone 640–680 nm.
 *  "bioreaktor" – zbiornik z płaszczem grzewczo-chłodzącym, mieszadłem i napowietrzaniem (rysunek i model:
 *                 `farma-wertykalna-i-bioreaktor-wspolne.tsx`): odpady z tlenem → CO₂, woda i ciepło (kompost),
 *                 bez tlenu → biogaz (CH₄ 55–70%, CO₂ 30–45% – z lekcji); ropa + bakterie Alcanivorax (tlenowce)
 *                 → CO₂ i woda, szybciej po dodaniu azotu i fosforu (biostymulacja). Przycisk „Uruchom proces”
 *                 odtwarza ok. 8 s (start / pauza / dalej / jeszcze raz); tempo jest jakościowe (bez liczb).
 *
 * Elementy (id → YAML `parts`):
 *   uprawa:     "slonce", "podlewanie", "parowanie", "wsiakanie", "splyw", "transpiracja", "gleba", "korzenie",
 *               "szkodniki", "led", "pietra", "filtr", "pozywka", "napowietrzanie", "mgielka", "obieg", "osuszacz",
 *               "woda", "nawozy", "pestycydy", "energia", "awaria"
 *   swiatlo:    "lampa", "lisc", "oko", "chlorofil-a", "chlorofil-b", "widmo-lampy", "pochloniete", "pasma"
 *   bioreaktor: "zbiornik", "plaszcz", "mieszadlo", "napowietrzanie", "mikroorganizmy", "wsad", "gaz", "biogeny",
 *               "tempo"
 * Stan (`params` / `state` / `controls`):
 *   tryb        ("uprawa")     – "uprawa" | "swiatlo" | "bioreaktor",
 *   uprawa      ("pole")       – "pole" | "hydroponika" | "aeroponika" (uprawa),
 *   awaria      (false)        – zanik prądu (uprawa),
 *   led         ("biale")      – "biale" | "zielone" | "niebieskie" | "czerwone" | "czerwono-niebieskie" (swiatlo),
 *   ukryj       (false)        – powtórka „przypomnij → sprawdź”: ukrywa krzywe chlorofilu, pole pochłonięte i werdykt
 *                                (lampa, liść i widmo lampy zostają) (swiatlo),
 *   wsad        ("odpady")     – "odpady" | "ropa" (bioreaktor),
 *   tlen        (true)         – napowietrzanie (bioreaktor),
 *   mieszanie   (true)         – mieszadło pracuje (bioreaktor),
 *   temperatura ("optimum")    – "zimno" | "optimum" | "goraco" (bioreaktor),
 *   biogeny     (true)         – dodany azot i fosfor (bioreaktor, wsad „ropa”).
 */
import { useEffect, useId, useRef, type ReactNode } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { B, clamp } from "./svg-wspolne";
import { FS, Napis, VB_H, VB_W } from "./kosc-laboratorium-wspolne";
import { BioreaktorView } from "./farma-wertykalna-i-bioreaktor-wspolne";

const VB = `0 0 ${VB_W} ${VB_H}`;

/* ───── kolory znaczeniowe (te same w całej scenie) ───── */
const KOL = {
  woda: B.cyan,
  wodaPozywka: "#2f6f9f",
  gleba: "#4a3a2d",
  glebaBrzeg: "#6b533e",
  lisc: "#79c46a",
  liscCien: "#4c9446",
  korzen: "#e6dcc2",
  korzenSuchy: "#a3845a",
  nawoz: B.sun,
  zle: B.pink,
  dobre: B.mint,
  hala: "rgba(255,255,255,0.025)",
  komora: "#15142a",
  rura: "#8b88a3",
  tlen: "#f2f1f8",
} as const;

type Uprawa = "pole" | "hydroponika" | "aeroponika";

/* ───── widma: lampy LED i pochłanianie chlorofilu (schemat) ───── */
const gs = (l: number, mu: number, s: number) => Math.exp(-((l - mu) ** 2) / (2 * s * s));
/** chlorofil a (wyciąg): maksima ok. 430 i 662 nm, mało w zieleni – kształt schematyczny, skala 0–1 */
const chlA = (l: number) => 0.02 + 0.88 * gs(l, 430, 11) + 0.3 * gs(l, 412, 12) + 0.78 * gs(l, 662, 9) + 0.14 * gs(l, 616, 13) + 0.07 * gs(l, 578, 14);
/** chlorofil b (wyciąg): maksima ok. 455 i 643 nm */
const chlB = (l: number) => 0.02 + 0.88 * gs(l, 455, 11) + 0.4 * gs(l, 432, 13) + 0.34 * gs(l, 643, 9) + 0.07 * gs(l, 598, 14);
/** ile światła o danej długości fali pochłaniają barwniki razem (0–1) */
const pochlania = (l: number) => Math.min(1, Math.max(chlA(l), chlB(l)));

type Led = "biale" | "zielone" | "niebieskie" | "czerwone" | "czerwono-niebieskie";
const LED: Record<Led, (l: number) => number> = {
  biale: (l) => 0.9 * gs(l, 450, 10) + 0.7 * gs(l, 570, 55), // dioda niebieska + luminofor
  zielone: (l) => gs(l, 530, 15),
  niebieskie: (l) => gs(l, 450, 10),
  czerwone: (l) => gs(l, 660, 10),
  "czerwono-niebieskie": (l) => 0.75 * gs(l, 450, 10) + gs(l, 660, 10),
};
const LED_NAZWA: Record<Led, string> = {
  biale: "biała",
  zielone: "zielona",
  niebieskie: "niebieska",
  czerwone: "czerwona",
  "czerwono-niebieskie": "czerwono-niebieska",
};
const LISC_WYGLADA: Record<Led, string> = {
  biale: "zielony",
  zielone: "jasnozielony",
  niebieskie: "bardzo ciemny, granatowy",
  czerwone: "ciemnoczerwony",
  "czerwono-niebieskie": "ciemny, fioletowoczerwony",
};

/** przybliżona barwa światła o długości fali l (nm), składowe 0–1 */
function rgbFali(l: number): [number, number, number] {
  let r = 0;
  let g = 0;
  let b = 0;
  if (l < 440) [r, g, b] = [-(l - 440) / 60, 0, 1];
  else if (l < 490) [r, g, b] = [0, (l - 440) / 50, 1];
  else if (l < 510) [r, g, b] = [0, 1, -(l - 510) / 20];
  else if (l < 580) [r, g, b] = [(l - 510) / 70, 1, 0];
  else if (l < 645) [r, g, b] = [1, -(l - 645) / 65, 0];
  else [r, g, b] = [1, 0, 0];
  const f = l < 420 ? 0.3 + (0.7 * (l - 380)) / 40 : l > 700 ? 0.3 + (0.7 * (780 - l)) / 80 : 1;
  return [r * f, g * f, b * f];
}
const hex = (c: [number, number, number]) =>
  `#${c.map((v) => Math.round(clamp(v, 0, 1) * 255).toString(16).padStart(2, "0")).join("")}`;

const L0 = 400;
const L1 = 700;
const FALE = Array.from({ length: (L1 - L0) / 2 + 1 }, (_, i) => L0 + 2 * i);

function liczSwiatlo(led: Led) {
  const E = LED[led];
  const emax = Math.max(...FALE.map(E));
  let sE = 0;
  let sA = 0;
  const inc: [number, number, number] = [0, 0, 0];
  const odb: [number, number, number] = [0, 0, 0];
  for (const l of FALE) {
    const e = E(l) / emax;
    const a = pochlania(l);
    const c = rgbFali(l);
    sE += e;
    sA += e * a;
    for (let k = 0; k < 3; k++) {
      inc[k] = inc[k]! + e * c[k]!;
      odb[k] = odb[k]! + e * (1 - a) * c[k]!;
    }
  }
  const m = Math.max(...inc);
  const lampa = hex(inc.map((v) => Math.pow(v / m, 0.8)) as [number, number, number]);
  const odbN = odb.map((v) => v / m) as [number, number, number];
  const jasnoscOdb = Math.max(...odbN);
  const baza = [0.09, 0.13, 0.1];
  const lisc = hex(odbN.map((v, k) => baza[k]! + 0.85 * Math.pow(v, 0.8)) as [number, number, number]);
  return { emax, czesc: sA / sE, lampa, lisc, odbity: hex(odbN.map((v) => Math.pow(v / Math.max(1e-6, jasnoscOdb), 0.8)) as [number, number, number]), jasnoscOdb };
}

/* ───── widok „uprawa” ───── */

const TYTUL: Record<Uprawa, string> = {
  pole: "Pole uprawne",
  hydroponika: "Hydroponika w hali wertykalnej",
  aeroponika: "Aeroponika w hali wertykalnej",
};

/** strzałka (linia + grot) */
function Strzalka({ d, color, w = 3, dash, head }: { d: string; color: string; w?: number; dash?: string; head: [number, number, number] }) {
  const [x, y, ang] = head;
  const a = (ang * Math.PI) / 180;
  const p = (r: number, da: number): string => `${(x - r * Math.cos(a + da)).toFixed(1)},${(y - r * Math.sin(a + da)).toFixed(1)}`;
  return (
    <g pointerEvents="none">
      <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dash} />
      <path d={`M${x},${y} L${p(12, 0.45)} L${p(12, -0.45)} Z`} fill={color} />
    </g>
  );
}

function Salata({ x, y, s = 1, kolor = KOL.lisc }: { x: number; y: number; s?: number; kolor?: string }) {
  const liscie: [number, number, number][] = [
    [-30, -4, -35],
    [30, -4, 35],
    [-16, -18, -15],
    [16, -18, 15],
    [0, -24, 0],
  ];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} pointerEvents="none">
      {liscie.map(([dx, dy, r], i) => (
        <ellipse key={i} cx={dx} cy={dy} rx={24} ry={15} transform={`rotate(${r} ${dx} ${dy})`} fill={i % 2 ? kolor : KOL.liscCien} stroke="#0b0b1a" strokeOpacity={0.35} strokeWidth={1.5} />
      ))}
      <ellipse cx={0} cy={-6} rx={14} ry={10} fill={kolor} />
    </g>
  );
}

function Korzenie({ x, y, dl, kolor = KOL.korzen, n = 7, rozrzut = 34 }: { x: number; y: number; dl: number; kolor?: string; n?: number; rozrzut?: number }) {
  return (
    <g pointerEvents="none" stroke={kolor} strokeWidth={2} fill="none" strokeLinecap="round">
      {Array.from({ length: n }, (_, i) => {
        const u = n === 1 ? 0 : i / (n - 1) - 0.5;
        const ex = x + u * rozrzut * 2;
        const ey = y + dl * (0.75 + 0.25 * Math.cos(u * 3));
        return <path key={i} d={`M${x + u * 8},${y} C${x + u * 20},${y + dl * 0.4} ${ex - u * 10},${y + dl * 0.6} ${ex},${ey}`} />;
      })}
    </g>
  );
}

function PoleRys({ awaria }: { awaria: boolean }) {
  const SURF = 205;
  const DNO = 322;
  const rnd = seeded(7);
  const kieszenie = Array.from({ length: 9 }, () => [190 + rnd() * 90, SURF + 18 + rnd() * 42] as [number, number]);
  return (
    <g>
      <SvgPart id="slonce" anchor={[548, 128]}>
        <circle cx={548} cy={88} r={24} fill={B.sun} />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return <line key={i} x1={548 + 31 * Math.cos(a)} y1={88 + 31 * Math.sin(a)} x2={548 + 41 * Math.cos(a)} y2={88 + 41 * Math.sin(a)} stroke={B.sun} strokeWidth={4} strokeLinecap="round" />;
        })}
      </SvgPart>

      <SvgPart id="gleba" anchor={[40, 300]}>
        <rect x={0} y={SURF} width={VB_W} height={DNO - SURF} fill={KOL.gleba} />
        <line x1={0} x2={VB_W} y1={SURF} y2={SURF} stroke={KOL.glebaBrzeg} strokeWidth={4} />
        <line x1={150} x2={420} y1={272} y2={272} stroke={B.muted} strokeWidth={1.5} strokeDasharray="6 6" opacity={0.7} />
        <Napis x={300} y={294} size={FS.small} color={B.muted}>
          tu kończą się korzenie
        </Napis>
        {kieszenie.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={3.5} fill="none" stroke={KOL.tlen} strokeOpacity={0.75} strokeWidth={1.5} />
        ))}
        <Napis x={286} y={248} size={FS.small} color={KOL.tlen}>
          O₂
        </Napis>
      </SvgPart>

      <SvgPart id="korzenie" anchor={[180, 262]}>
        <Korzenie x={230} y={SURF} dl={58} />
      </SvgPart>

      <SvgPart id="podlewanie" anchor={[40, 96]}>
        <Napis x={22} y={68} size={FS.small}>
          podlewanie
        </Napis>
        {Array.from({ length: 12 }, (_, i) => {
          const x = 40 + (i % 4) * 30 + (Math.floor(i / 4) % 2) * 12;
          const y = 92 + Math.floor(i / 4) * 34;
          return <path key={i} d={`M${x},${y} q5,9 0,13 q-5,-4 0,-13 Z`} fill={KOL.woda} opacity={0.85} />;
        })}
      </SvgPart>

      <SvgPart id="transpiracja" anchor={[300, 104]}>
        <Strzalka d="M252,150 C262,122 276,104 296,86" color={KOL.woda} dash="7 6" head={[296, 86, -45]} />
        <Napis x={304} y={80} size={FS.small} color={KOL.woda}>
          transpiracja
        </Napis>
      </SvgPart>

      <SvgPart id="parowanie" anchor={[452, 150]}>
        {[340, 370, 400].map((x) => (
          <Strzalka key={x} d={`M${x},${SURF - 6} q8,-12 0,-22 q-8,-10 0,-22`} color={KOL.woda} w={2.5} head={[x, SURF - 52, -90]} />
        ))}
        <Napis x={320} y={132} size={FS.small} color={KOL.woda}>
          parowanie z gleby
        </Napis>
      </SvgPart>

      <SvgPart id="wsiakanie" anchor={[40, 252]}>
        <Strzalka d={`M60,${SURF + 16} L60,${DNO - 14}`} color={KOL.woda} head={[60, DNO - 14, 90]} />
        <Napis x={76} y={314} size={FS.small} color={KOL.woda}>
          wsiąka za głęboko
        </Napis>
      </SvgPart>

      <SvgPart id="splyw" anchor={[520, 262]}>
        <rect x={566} y={SURF - 6} width={34} height={36} fill={KOL.woda} opacity={0.6} />
        <Strzalka d={`M432,${SURF + 12} L556,${SURF + 12}`} color={KOL.woda} head={[556, SURF + 12, 0]} />
        {[452, 484, 516].map((x, i) => (
          <circle key={x} cx={x} cy={SURF + 12 + (i % 2 ? 7 : -7)} r={5} fill={KOL.nawoz} />
        ))}
        <Napis x={396} y={252} size={FS.small} color={KOL.woda}>
          spływ z nawozami
        </Napis>
      </SvgPart>

      <SvgPart id="szkodniki" anchor={[132, 172]}>
        {/* chwast i mszyca na liściu */}
        <path d={`M120,${SURF} l-8,-26 M126,${SURF} l2,-30 M132,${SURF} l10,-24`} stroke="#9bbf56" strokeWidth={3} strokeLinecap="round" />
        <g transform="translate(206 160)">
          <ellipse cx={0} cy={0} rx={7} ry={5} fill={KOL.zle} />
          <path d="M-5,4 l-4,5 M0,5 l0,6 M5,4 l4,5" stroke={KOL.zle} strokeWidth={1.5} />
        </g>
      </SvgPart>

      <Salata x={230} y={SURF - 6} s={1.15} />

      {awaria && (
        <Napis x={22} y={196} size={FS.small} color={B.text} weight={700}>
          awaria prądu? Pole świeci Słońce
        </Napis>
      )}
    </g>
  );
}

function HalaRys({ aero, awaria, ledKolor }: { aero: boolean; awaria: boolean; ledKolor: string }) {
  const TOP = 172; // dno doniczek = poziom pożywki / sufit komory
  const DOL = aero ? 262 : 250;
  const RURA = aero ? 322 : 314;
  const XS = [262, 386, 510];
  const rnd = seeded(aero ? 11 : 12);
  const babelki = Array.from({ length: 16 }, () => [180 + rnd() * 390, TOP + 12 + rnd() * (DOL - TOP - 26)] as [number, number]);
  const krople = XS.flatMap((x, j) =>
    Array.from({ length: 12 }, (_, i) => {
      const a = (-90 + (i - 5.5) * 9) * (Math.PI / 180);
      const r = 18 + ((i * 7 + j * 5) % 5) * 9;
      return [x + r * Math.cos(a), DOL - 10 + r * Math.sin(a)] as [number, number];
    }),
  );
  const pompaX = 552;
  const pompaY = RURA - 14;
  return (
    <g>
      <rect x={8} y={48} width={584} height={286} rx={14} fill={KOL.hala} stroke={B.line} strokeWidth={2} pointerEvents="none" />
      <Napis x={22} y={74} size={FS.small}>
        szczelna hala
      </Napis>

      <SvgPart id="filtr" anchor={[44, 140]}>
        <rect x={20} y={88} width={44} height={30} rx={4} fill="#2a2940" stroke={B.muted} strokeWidth={1.5} />
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1={26 + i * 10} x2={26 + i * 10} y1={92} y2={114} stroke={B.muted} strokeWidth={1} />
        ))}
        <Napis x={70} y={110} size={FS.small}>
          filtr
        </Napis>
      </SvgPart>

      <SvgPart id="pietra" anchor={[70, 322]}>
        {[0, 1, 2].map((k) => {
          const y = 162 + k * 54;
          return (
            <g key={k}>
              <rect x={22} y={y} width={92} height={5} rx={2} fill={ledKolor} />
              {[38, 68, 98].map((x) => (
                <ellipse key={x} cx={x} cy={y + 24} rx={11} ry={7} fill={KOL.lisc} />
              ))}
              <rect x={22} y={y + 32} width={92} height={8} rx={3} fill={KOL.wodaPozywka} opacity={0.8} />
            </g>
          );
        })}
        <Napis x={22} y={150} size={FS.small}>
          piętra
        </Napis>
      </SvgPart>

      <SvgPart id="led" anchor={[388, 102]}>
        <polygon points={`200,82 576,82 586,136 190,136`} fill={ledKolor} opacity={0.08} />
        <rect x={200} y={64} width={376} height={18} rx={6} fill={ledKolor} />
      </SvgPart>

      {XS.map((x) => (
        <g key={x} pointerEvents="none">
          <Salata x={x} y={150} />
          <path d={`M${x - 20},150 L${x + 20},150 L${x + 14},${TOP} L${x - 14},${TOP} Z`} fill="#8f8ca0" />
          {[-9, -2, 5, 11, -5, 2, 8].map((dx, i) => (
            <circle key={i} cx={x + dx} cy={154 + (i % 3) * 5} r={1.8} fill="#e8e6f2" />
          ))}
        </g>
      ))}

      {aero ? (
        <SvgPart id="mgielka" anchor={[440, 286]}>
          <rect x={170} y={TOP} width={412} height={DOL - TOP} rx={6} fill={KOL.komora} stroke={B.line} strokeWidth={2} />
          {XS.map((x) => (
            <path key={x} d={`M${x - 7},${DOL} l3,-10 h8 l3,10 Z`} fill={KOL.rura} />
          ))}
          {!awaria && krople.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.2} fill={KOL.woda} opacity={0.7} />)}
          <Napis x={176} y={282} size={FS.small} color={awaria ? KOL.zle : KOL.woda} weight={awaria ? 700 : 400}>
            {awaria ? "brak mgiełki – korzenie schną" : "dysze: mgiełka co kilka minut"}
          </Napis>
        </SvgPart>
      ) : (
        <>
          <SvgPart id="pozywka" anchor={[186, 236]}>
            <rect x={170} y={TOP} width={412} height={DOL - TOP} rx={6} fill={KOL.wodaPozywka} opacity={0.55} />
            <path d={`M170,${TOP + 6} ${Array.from({ length: 21 }, (_, i) => `Q${180 + i * 20},${TOP + (i % 2 ? 2 : 10)} ${190 + i * 20},${TOP + 6}`).join(" ")}`} fill="none" stroke={KOL.woda} strokeWidth={1.5} opacity={0.7} />
          </SvgPart>
          <SvgPart id="napowietrzanie" anchor={[440, 270]}>
            <rect x={232} y={DOL - 12} width={290} height={8} rx={4} fill="#9c9ab0" />
            {!awaria && babelki.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill="none" stroke={KOL.tlen} strokeWidth={1.4} opacity={0.8} />)}
            <Napis x={176} y={274} size={FS.small} color={awaria ? KOL.zle : KOL.tlen} weight={awaria ? 700 : 400}>
              {awaria ? "pompa stoi – tlenu ubywa" : "napowietrzanie: pęcherzyki O₂"}
            </Napis>
          </SvgPart>
        </>
      )}

      <SvgPart id="korzenie" anchor={[300, aero ? 236 : 226]}>
        {XS.map((x) => (
          <Korzenie key={x} x={x} y={TOP} dl={aero ? 66 : 58} kolor={aero && awaria ? KOL.korzenSuchy : KOL.korzen} rozrzut={aero ? 26 : 32} />
        ))}
      </SvgPart>

      <SvgPart id="obieg" anchor={[150, 250]}>
        <path d={`M576,${DOL} L576,${pompaY - 16} M${pompaX - 16},${RURA} L156,${RURA} L156,${TOP + 22} L168,${TOP + 22}`} fill="none" stroke={KOL.rura} strokeWidth={5} strokeLinejoin="round" />
        <circle cx={pompaX} cy={pompaY} r={16} fill="#33324c" stroke={awaria ? KOL.zle : KOL.rura} strokeWidth={3} />
        {awaria ? (
          <path d={`M${pompaX - 7},${pompaY - 7} l14,14 M${pompaX + 7},${pompaY - 7} l-14,14`} stroke={KOL.zle} strokeWidth={3} strokeLinecap="round" />
        ) : (
          <path d={`M${pompaX - 6},${pompaY - 8} L${pompaX + 8},${pompaY} L${pompaX - 6},${pompaY + 8} Z`} fill={KOL.rura} />
        )}
        <path d={`M164,${TOP + 15} L172,${TOP + 22} L164,${TOP + 29} Z`} fill={KOL.rura} />
        <Napis x={176} y={RURA - 12} size={FS.small}>
          obieg zamknięty: pompa i filtr
        </Napis>
      </SvgPart>

      <SvgPart id="osuszacz" anchor={[560, 160]}>
        <Strzalka d="M532,118 C548,108 562,104 574,100" color={KOL.woda} w={2.5} dash="6 5" head={[574, 100, -20]} />
        <Strzalka d={`M586,104 L586,${TOP - 6}`} color={KOL.woda} w={2.5} dash="6 5" head={[586, TOP - 6, 90]} />
      </SvgPart>
    </g>
  );
}

const WIERSZ_Y = 342;
const WIERSZ_H = 51;

function Wiersz({ id, i, nazwa, children }: { id: string; i: number; nazwa: string; children: ReactNode }) {
  const y = WIERSZ_Y + i * WIERSZ_H;
  return (
    <SvgPart id={id} anchor={[VB_W - 22, y + 24]}>
      <rect x={8} y={y} width={VB_W - 16} height={WIERSZ_H - 5} rx={10} fill={B.panel} />
      <Napis x={20} y={y + 31} size={FS.small}>
        {nazwa}
      </Napis>
      {children}
    </SvgPart>
  );
}

/** elementy widoczne tylko w części systemów – wybranie takiego elementu (lista „Odkrywaj”) przełącza system */
const TYLKO: Record<string, Uprawa[]> = {
  slonce: ["pole"],
  podlewanie: ["pole"],
  parowanie: ["pole"],
  wsiakanie: ["pole"],
  splyw: ["pole"],
  transpiracja: ["pole"],
  gleba: ["pole"],
  szkodniki: ["pole"],
  led: ["hydroponika", "aeroponika"],
  pietra: ["hydroponika", "aeroponika"],
  filtr: ["hydroponika", "aeroponika"],
  obieg: ["hydroponika", "aeroponika"],
  osuszacz: ["hydroponika", "aeroponika"],
  pozywka: ["hydroponika"],
  napowietrzanie: ["hydroponika"],
  mgielka: ["aeroponika"],
};

function UprawaView() {
  const scene = useScene();
  const uprawaIn = String(useSceneValue<string>("uprawa", "pole"));
  const awaria = useSceneValue<boolean>("awaria", false) === true;
  const uprawa: Uprawa = uprawaIn === "hydroponika" || uprawaIn === "aeroponika" ? uprawaIn : "pole";
  const teraz = useRef({ uprawa, setValue: scene.setValue });
  teraz.current = { uprawa, setValue: scene.setValue };
  const active = scene.active;
  useEffect(() => {
    const cel = active ? TYLKO[active] : undefined;
    if (cel && !cel.includes(teraz.current.uprawa)) teraz.current.setValue("uprawa", cel[0]);
  }, [active]);
  const pole = uprawa === "pole";
  const ledKolor = liczSwiatlo("czerwono-niebieskie").lampa;

  // woda na 1 kg sałaty – wyłącznie liczby z lekcji
  const WX = 196;
  const WSKALA = 230 / 250; // px na litr
  const wodaTxt = pole ? "ok. 250 l" : uprawa === "hydroponika" ? "ok. 20 l – o 90–95% mniej" : "ok. 5–10 l – o 95–98% mniej";
  const wodaOd = pole ? 250 : uprawa === "hydroponika" ? 20 : 5;
  const wodaDo = pole ? 250 : uprawa === "hydroponika" ? 20 : 10;
  const tx = (v: number) => WX + v * WSKALA;
  const yW = (i: number) => WIERSZ_Y + i * WIERSZ_H + 31;

  return (
    <SvgStage viewBox={VB} role="img" aria-label={`${TYTUL[uprawa]}. Woda na 1 kilogram sałaty: ${wodaTxt}.${awaria ? " Awaria prądu." : ""}`}>
      <Napis x={20} y={36} size={FS.big} color={B.text} weight={700}>
        {TYTUL[uprawa]}
      </Napis>
      {pole ? <PoleRys awaria={awaria} /> : <HalaRys aero={uprawa === "aeroponika"} awaria={awaria} ledKolor={ledKolor} />}

      <Wiersz id="woda" i={0} nazwa="woda / 1 kg">
        <rect x={WX} y={yW(0) - 15} width={230} height={16} rx={8} fill="rgba(255,255,255,0.06)" />
        {wodaOd < wodaDo && <rect x={WX} y={yW(0) - 15} width={tx(wodaDo) - WX} height={16} rx={8} fill={KOL.woda} opacity={0.45} />}
        <rect x={WX} y={yW(0) - 15} width={Math.max(6, tx(wodaOd) - WX)} height={16} rx={8} fill={KOL.woda} />
        <Napis x={pole ? tx(250) + 10 : tx(wodaDo) + 14} y={yW(0)} size={FS.small} color={B.text} weight={700}>
          {wodaTxt}
        </Napis>
      </Wiersz>
      <Wiersz id="nawozy" i={1} nazwa="nawozy">
        <Napis x={WX} y={yW(1)} size={FS.small} color={pole ? KOL.zle : KOL.dobre} weight={700}>
          {pole ? "część spływa do rzek" : "krążą w obiegu zamkniętym"}
        </Napis>
      </Wiersz>
      <Wiersz id="pestycydy" i={2} nazwa="pestycydy">
        <Napis x={WX} y={yW(2)} size={FS.small} color={pole ? KOL.zle : KOL.dobre} weight={700}>
          {pole ? "dużo (szkodniki, chwasty)" : "niemal zero (szczelna hala)"}
        </Napis>
      </Wiersz>
      <Wiersz id="energia" i={3} nazwa="światło">
        <Napis x={WX} y={yW(3)} size={FS.small} color={pole ? KOL.dobre : KOL.zle} weight={700}>
          {pole ? "Słońce – za darmo" : uprawa === "hydroponika" ? "prąd: LED, ok. 10 kWh / 1 kg" : "prąd: LED i pompy mgiełki"}
        </Napis>
      </Wiersz>
      <Wiersz id="awaria" i={4} nazwa="awaria prądu">
        <Napis x={WX} y={yW(4)} size={FS.small} color={pole ? KOL.dobre : uprawa === "hydroponika" ? B.sun : KOL.zle} weight={700}>
          {pole ? "nic się nie dzieje" : uprawa === "hydroponika" ? "średnio groźna (korzenie w wodzie)" : "groźna (korzenie wysychają)"}
        </Napis>
      </Wiersz>
    </SvgStage>
  );
}

/* ───── widok „światło” ───── */

const GX0 = 70;
const GX1 = 580;
const GY0 = 314; // góra wykresu
const GY1 = 502; // oś
const gx = (l: number) => GX0 + ((l - L0) / (L1 - L0)) * (GX1 - GX0);
const gy = (v: number) => GY1 - v * (GY1 - GY0 - 8);

const PASMA: { id: string; od: number; do: number; nazwa: string; kolor: string }[] = [
  { id: "niebieskie", od: 430, do: 470, nazwa: "niebieskie", kolor: "#5b7cf0" },
  { id: "zielone", od: 500, do: 580, nazwa: "zielone", kolor: "#5fd36a" },
  { id: "czerwone", od: 640, do: 680, nazwa: "czerwone", kolor: "#f06060" },
];

function SwiatloView() {
  const ledIn = String(useSceneValue<string>("led", "biale"));
  const led: Led = (Object.keys(LED) as Led[]).includes(ledIn as Led) ? (ledIn as Led) : "biale";
  const ukryj = useSceneValue<boolean>("ukryj", false) === true;
  const uid = useId().replace(/:/g, "");
  const S = liczSwiatlo(led);
  const E = (l: number) => LED[led](l) / S.emax;
  const werdykt = S.czesc >= 0.5 ? "większość tego światła" : S.czesc >= 0.15 ? "część – niebieską i czerwoną" : "mało – zielone odbija";

  const linia = (f: (l: number) => number) => FALE.map((l, i) => `${i ? "L" : "M"}${gx(l).toFixed(1)},${gy(f(l)).toFixed(1)}`).join("");
  const pole = (f: (l: number) => number) => `${linia(f)} L${gx(L1)},${GY1} L${gx(L0)},${GY1} Z`;
  const promienJasnosc = S.jasnoscOdb;

  return (
    <SvgStage viewBox={VB} role="img" aria-label={`Lampa ${LED_NAZWA[led]}. Chlorofil pochłania: ${werdykt}. Liść wygląda: ${LISC_WYGLADA[led]}.`}>
      <defs>
        <linearGradient id={`widmo-${uid}`} x1={gx(L0)} x2={gx(L1)} y1={0} y2={0} gradientUnits="userSpaceOnUse">
          {Array.from({ length: 16 }, (_, i) => {
            const l = L0 + (i * (L1 - L0)) / 15;
            return <stop key={i} offset={i / 15} stopColor={hex(rgbFali(l))} />;
          })}
        </linearGradient>
      </defs>
      <Napis x={20} y={36} size={FS.big} color={B.text} weight={700}>
        {`Lampa LED: ${LED_NAZWA[led]}`}
      </Napis>

      <SvgPart id="lampa" anchor={[436, 66]}>
        <polygon points="190,80 410,80 382,150 218,150" fill={S.lampa} opacity={0.12} />
        <rect x={180} y={58} width={240} height={22} rx={8} fill={S.lampa} />
      </SvgPart>

      <SvgPart id="oko" anchor={[542, 162]}>
        {promienJasnosc > 0.04 ? (
          [-8, 8].map((o) => (
            <line key={o} x1={372} y1={170 + o} x2={512} y2={124 + o * 0.5} stroke={S.odbity} strokeWidth={1.5 + 6 * Math.min(1, promienJasnosc)} strokeLinecap="round" opacity={0.85} />
          ))
        ) : (
          <line x1={372} y1={170} x2={512} y2={124} stroke={B.dim} strokeWidth={1.5} strokeDasharray="5 6" />
        )}
        <path d="M512,124 Q538,104 566,124 Q538,144 512,124 Z" fill="#e8e4f2" stroke="#0b0b1a" strokeWidth={1.5} />
        <circle cx={539} cy={124} r={8} fill="#2b2a44" />
      </SvgPart>

      <SvgPart id="lisc" anchor={[300, 232]}>
        <path d="M196,184 C236,140 330,138 404,176 C334,214 240,222 196,184 Z" fill={S.lisc} stroke="#d8ecd2" strokeOpacity={0.35} strokeWidth={2} />
        <path d="M200,184 C260,178 330,176 398,176" fill="none" stroke="#d8ecd2" strokeOpacity={0.35} strokeWidth={2} />
      </SvgPart>

      <Napis x={20} y={112} size={FS.small}>
        chlorofil pochłania:
      </Napis>
      <Napis x={20} y={138} size={FS.txt} color={B.accent} weight={700}>
        {ukryj ? "?" : werdykt}
      </Napis>
      <Napis x={20} y={244} size={FS.small}>
        liść widzisz jako:
      </Napis>
      <Napis x={20} y={270} size={FS.txt} color={B.text} weight={700}>
        {LISC_WYGLADA[led]}
      </Napis>

      {/* ───── wykres ───── */}
      <SvgPart id="pasma" anchor={[gx(540), GY0 + 22]}>
        {PASMA.map((p) => (
          <g key={p.id}>
            <rect x={gx(p.od)} y={GY0} width={gx(p.do) - gx(p.od)} height={GY1 - GY0} fill={p.kolor} opacity={0.09} />
            <Napis x={(gx(p.od) + gx(p.do)) / 2} y={GY0 - 6} size={FS.small} anchor="middle" color={B.text}>
              {p.nazwa}
            </Napis>
          </g>
        ))}
      </SvgPart>
      <SvgPart id="widmo-lampy" anchor={[gx(L1) - 4, GY0 + 60]}>
        <path d={pole((l) => 0.92 * E(l))} fill={B.text} opacity={0.14} />
        <path d={linia((l) => 0.92 * E(l))} fill="none" stroke={B.text} strokeOpacity={0.6} strokeWidth={2} />
      </SvgPart>
      {ukryj ? (
        <Napis x={(GX0 + GX1) / 2} y={GY0 + 70} size={FS.small} anchor="middle" color={B.text} weight={700}>
          krzywe chlorofilu ukryte – przypomnij je sobie
        </Napis>
      ) : (
        <>
          <SvgPart id="pochloniete" anchor={[gx(L0) + 26, GY1 - 22]}>
            <path d={pole((l) => 0.92 * E(l) * pochlania(l))} fill={B.accent} opacity={0.55} />
          </SvgPart>
          <SvgPart id="chlorofil-a" anchor={[gx(662) + 22, gy(0.78) - 10]}>
            <path d={linia(chlA)} fill="none" stroke={B.mint} strokeWidth={3.5} strokeLinejoin="round" />
          </SvgPart>
          <SvgPart id="chlorofil-b" anchor={[gx(455) + 26, gy(0.98) + 4]}>
            <path d={linia(chlB)} fill="none" stroke={B.mint} strokeWidth={3} strokeDasharray="8 6" strokeLinejoin="round" opacity={0.85} />
          </SvgPart>
        </>
      )}

      <line x1={GX0} x2={GX1} y1={GY1} y2={GY1} stroke={B.muted} strokeWidth={2} pointerEvents="none" />
      <rect x={GX0} y={GY1 + 4} width={GX1 - GX0} height={12} rx={3} fill={`url(#widmo-${uid})`} pointerEvents="none" />
      {[400, 500, 600, 700].map((l) => (
        <Napis key={l} x={gx(l)} y={GY1 + 40} size={FS.small} anchor={l === 400 ? "start" : l === 700 ? "end" : "middle"}>
          {l === 700 ? "700 nm" : String(l)}
        </Napis>
      ))}
      <text x={46} y={(GY0 + GY1) / 2} transform={`rotate(-90 46 ${(GY0 + GY1) / 2})`} textAnchor="middle" fontSize={FS.small} fill={B.muted} pointerEvents="none" fontFamily="Inter, system-ui, sans-serif">
        pochłanianie
      </text>

      {/* legenda */}
      <g pointerEvents="none">
        <line x1={20} x2={48} y1={566} y2={566} stroke={B.mint} strokeWidth={3.5} />
        <Napis x={56} y={573} size={FS.small}>
          chlorofil a
        </Napis>
        <line x1={190} x2={218} y1={566} y2={566} stroke={B.mint} strokeWidth={3} strokeDasharray="8 6" />
        <Napis x={226} y={573} size={FS.small}>
          chlorofil b
        </Napis>
        <rect x={20} y={584} width={28} height={12} rx={3} fill={B.text} opacity={0.3} />
        <Napis x={56} y={596} size={FS.small}>
          światło lampy
        </Napis>
        <rect x={210} y={584} width={28} height={12} rx={3} fill={B.accent} opacity={0.6} />
        <Napis x={246} y={596} size={FS.small}>
          pochłonięte
        </Napis>
        <Napis x={VB_W - 16} y={596} size={FS.small} anchor="end" color={B.dim}>
          krzywe – schemat
        </Napis>
      </g>
    </SvgStage>
  );
}

export default function FarmaWertykalnaIBioreaktor() {
  const tryb = String(useSceneValue<string>("tryb", "uprawa"));
  if (tryb === "bioreaktor") return <BioreaktorView />;
  if (tryb === "swiatlo") return <SwiatloView />;
  return <UprawaView />;
}
