/**
 * Przeobrażenie żaby (2D, SVG) – rozwój złożony z lekcji `plazy-zycie-na-granicy-dwoch-swiatow`.
 *
 * Suwak `etap` prowadzi przez sześć etapów w kolejności z lekcji:
 *   1 skrzek (jaja w galaretowatej osłonce) → 2 beznoga kijanka ze skrzelami zewnętrznymi → 3 kijanka z tylnymi
 *   kończynami (skrzela wewnętrzne pod fałdem skóry) → 4 kijanka z czterema kończynami (rozwijają się płuca) →
 *   5 młoda żabka: skrzela zanikły, ogon się wchłania, wychodzi na brzeg → 6 żaba na lądzie.
 * Rysunek to przekrój stawu z brzegiem po lewej; kadr przesuwa się z wody na ląd razem ze zwierzęciem. Narządy wymiany
 * gazowej (skrzela – czerwone, płuca – jasne) widać w obrysie ciała „jak na prześwietleniu”. Pod rysunkiem karta:
 * gdzie żyje, czym oddycha, czym się żywi. Zmiana etapu to krótkie płynne przejście (kończyny rosną, ogon się skraca),
 * potem scena stoi. Przycisk „Odtwarzaj” przechodzi etapy po kolei i można nim zatrzymać odtwarzanie.
 * Rysunki nie są w jednej skali (kijanka ma kilka centymetrów, dorosła żaba trawna do ok. 10 cm).
 *
 * Elementy (id → YAML `parts`): "skrzek", "ogon", "skrzela", "linia-boczna", "konczyny-tylne", "konczyny-przednie",
 *   "pluca", "skora", "karta". Wybranie elementu, którego na bieżącym etapie nie ma, przenosi do etapu, na którym jest.
 * Stan (`controls` / `state` / `params`):
 *   etap      (1)     – 1…6,
 *   odtwarzaj (false) – scena sama przechodzi do kolejnych etapów (przycisk w scenie włącza i zatrzymuje).
 * Zespół: B6c.
 */
import { useEffect, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, clamp, lerp, useAutoplay } from "./svg-wspolne";
import { useTween } from "./blona-plynna-mozaika-i-plazmoliza-wspolne";
import { Guzik } from "./kosc-laboratorium-wspolne";
import { OsEtapow, R, T, Wiersz } from "./ryba-przystosowania-wspolne";
import { Kijanka, Skrzek, Zaba, type PlazId } from "./plaz-przeobrazenie-wspolne";

const W = 600;
const H = 600;
const N = 6;
const PANEL = { x: 10, y: 118, w: 580, h: 340 };
const DNO = 448;

const NAZWY = [
  "skrzek – jaja w galaretowatej osłonce",
  "kijanka ze skrzelami zewnętrznymi",
  "kijanka z tylnymi kończynami",
  "kijanka z czterema kończynami",
  "młoda żabka – ogon się wchłania",
  "żaba na lądzie",
] as const;

const KARTA: { zyje: string; oddycha: string; pokarm: string; lad: number; pluca: number }[] = [
  { zyje: "w wodzie", oddycha: "zarodek pobiera tlen z wody", pokarm: "zapas w jaju", lad: 0, pluca: 0 },
  { zyje: "w wodzie", oddycha: "skrzelami zewnętrznymi", pokarm: "głównie glony", lad: 0, pluca: 0 },
  { zyje: "w wodzie", oddycha: "skrzelami wewnętrznymi", pokarm: "głównie glony", lad: 0, pluca: 0 },
  { zyje: "w wodzie", oddycha: "skrzelami, rosną płuca", pokarm: "głównie glony", lad: 0, pluca: 0.5 },
  { zyje: "wychodzi z wody na brzeg", oddycha: "płucami i przez skórę", pokarm: "zapas z wchłanianego ogona", lad: 0.5, pluca: 1 },
  { zyje: "na wilgotnym lądzie", oddycha: "płucami i wilgotną skórą", pokarm: "poluje na owady", lad: 1, pluca: 1 },
];

/** Etap (1–6), na którym widać element; `null` – bieżący etap wystarczy. */
function etapDla(id: string, etap: number): number | null {
  switch (id) {
    case "skrzek":
      return etap === 1 ? null : 1;
    case "skrzela":
      return etap >= 2 && etap <= 4 ? null : 2;
    case "linia-boczna":
      return etap >= 2 && etap <= 4 ? null : 2;
    case "ogon":
      return etap >= 2 && etap <= 5 ? null : 2;
    case "konczyny-tylne":
      return etap >= 3 ? null : 3;
    case "konczyny-przednie":
      return etap >= 4 ? null : 4;
    case "pluca":
      return etap >= 4 ? null : 6;
    case "skora":
      return etap >= 5 ? null : 6;
    default:
      return null;
  }
}

/** liniowo między punktami (x rosnące) */
function odc(x: number, pts: [number, number][]): number {
  if (x <= pts[0]![0]) return pts[0]![1];
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i]!;
    const b = pts[i + 1]!;
    if (x <= b[0]) return lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0]));
  }
  return pts[pts.length - 1]![1];
}

function Trzcina({ x, y, h }: { x: number; y: number; h: number }) {
  return (
    <g pointerEvents="none" opacity={0.6}>
      <path d={`M${x},${y} C${x - 6},${y - h * 0.5} ${x + 8},${y - h * 0.8} ${x + 2},${y - h}`} fill="none" stroke={R.roslina} strokeWidth={5} strokeLinecap="round" />
      <path d={`M${x + 12},${y} C${x + 20},${y - h * 0.4} ${x + 6},${y - h * 0.6} ${x + 16},${y - h * 0.8}`} fill="none" stroke={R.roslina} strokeWidth={4} strokeLinecap="round" />
    </g>
  );
}

export default function PlazPrzeobrazenie() {
  const scene = useScene();
  const etap = clamp(Math.round(Number(useSceneValue<number>("etap", 1)) || 1), 1, N);
  const ruch = scene.motion > 0;
  const e = useTween(etap - 1, 0.9, ruch); // 0…5, płynnie
  const { setValue, motion, active, step } = scene;

  // odtwarzanie: gotowy `useAutoplay` + przycisk start / pauza / dalej / od nowa
  const gra = useAutoplay("odtwarzaj", "etap", etap, { min: 1, max: N, inc: 1, ms: 1700 });
  const [pauza, setPauza] = useState<number | null>(null);
  useEffect(() => {
    if (gra && motion === 0) {
      setValue("etap", N);
      setValue("odtwarzaj", false);
    }
  }, [gra, motion, setValue]);
  // zmiana kroku przewodnika zatrzymuje odtwarzanie
  useEffect(() => {
    setValue("odtwarzaj", false);
    setPauza(null);
  }, [step]); // eslint-disable-line react-hooks/exhaustive-deps
  const napis = gra ? "Pauza" : etap >= N ? "Od nowa" : pauza === etap ? "Dalej" : "Odtwarzaj";
  const przelacz = () => {
    setPauza(gra ? etap : null);
    setValue("odtwarzaj", !gra);
  };

  // wybrany element, którego teraz nie widać – pokaż etap, na którym jest
  useEffect(() => {
    if (!active) return;
    const cel = etapDla(active, etap);
    if (cel !== null) setValue("etap", cel);
  }, [active]); // eslint-disable-line react-hooks/exhaustive-deps

  const hl = (id: PlazId) => scene.active === id || scene.focus === id;
  const owin = (id: PlazId, dzieci: ReactNode, klucz?: string) => (
    <SvgPart key={`${id}-${klucz ?? ""}`} id={id}>
      {dzieci}
    </SvgPart>
  );

  // kadr: z wody (etapy 1–4) na brzeg (5) i ląd (6)
  const xs = odc(e, [
    [3, 56],
    [4, 286],
    [5, 404],
  ]); // linia brzegu
  const yw = odc(e, [
    [3, 196],
    [4, 292],
  ]); // lustro wody
  const grunt = `M${PANEL.x},${PANEL.y + PANEL.h} L${PANEL.x},${yw - 24} C${xs - 120},${yw - 24} ${xs - 60},${yw - 12} ${xs},${yw} C${xs + 54},${yw + 10} ${xs + 92},${DNO} ${xs + 178},${DNO} L${PANEL.x + PANEL.w},${DNO} L${PANEL.x + PANEL.w},${PANEL.y + PANEL.h} Z`;

  // widoczność rysunków
  const opSkrzek = clamp(1 - e * 2.2, 0, 1);
  const opKijanka = clamp((e - 0.55) * 2.2, 0, 1) * clamp((3.45 - e) * 2.2, 0, 1);
  const opZaba = clamp((e - 3.55) * 2.2, 0, 1);
  // kijanka
  const skrzelaZewn = odc(e, [
    [1, 1],
    [1.7, 0],
  ]);
  const skrzelaWewn = odc(e, [
    [1.5, 0],
    [2, 1],
  ]);
  const tylne = odc(e, [
    [1.15, 0],
    [2, 0.72],
    [3, 1],
  ]);
  const przednie = odc(e, [
    [2.2, 0],
    [3, 1],
  ]);
  const plucaK = odc(e, [
    [2.3, 0],
    [3, 0.6],
  ]);
  const kijY = odc(e, [
    [2, 208],
    [3, 188],
  ]);
  // żaba
  const ogon = odc(e, [
    [4, 0.62],
    [5, 0],
  ]);
  const skalaZ = odc(e, [
    [4, 0.8],
    [5, 0.96],
  ]);
  const zabaX = odc(e, [
    [4, 78],
    [5, 96],
  ]);

  const k = KARTA[etap - 1]!;
  const opis = `Etap ${etap} z ${N}: ${NAZWY[etap - 1]}. Żyje ${k.zyje}; oddycha: ${k.oddycha}; pokarm: ${k.pokarm}.`;

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      <defs>
        <clipPath id="b6c-plaz-panel">
          <rect x={PANEL.x} y={PANEL.y} width={PANEL.w} height={PANEL.h} rx={16} />
        </clipPath>
      </defs>

      <OsEtapow n={N} etap={etap - 1} x0={46} x1={554} y={40} nazwy={NAZWY} onPick={(i) => setValue("etap", i + 1)} />
      <T x={W / 2} y={102} size={25} weight={700} anchor="middle">
        {NAZWY[etap - 1]}
      </T>

      {/* ── staw i brzeg ── */}
      <rect x={PANEL.x} y={PANEL.y} width={PANEL.w} height={PANEL.h} rx={16} fill="rgba(255,255,255,0.03)" stroke={B.line} strokeWidth={1.5} />
      <g clipPath="url(#b6c-plaz-panel)">
        <g pointerEvents="none">
          <rect x={PANEL.x} y={yw} width={PANEL.w} height={PANEL.y + PANEL.h - yw} fill={R.woda} fillOpacity={0.13} />
          <path d={`M${xs - 6},${yw} ${Array.from({ length: 11 }, (_, i) => `q14,-6 28,0 t28,0`).join(" ")}`} fill="none" stroke={R.woda} strokeWidth={2.5} strokeOpacity={0.8} />
          <path d={grunt} fill="#4d4a3a" fillOpacity={0.92} stroke="#6f6a52" strokeWidth={2} />
          {/* trawa na brzegu */}
          {Array.from({ length: 9 }, (_, i) => {
            const x = xs - 30 - i * 46;
            const y = yw - 14 - Math.min(10, i * 3);
            return <path key={i} d={`M${x},${y} l-5,-18 M${x + 6},${y} l2,-22 M${x + 12},${y} l7,-16`} fill="none" stroke={R.roslina} strokeWidth={3} strokeLinecap="round" opacity={0.75} />;
          })}
          {/* kamień z glonami na dnie – pokarm kijanek */}
          <g transform={`translate(${xs + 236} ${DNO})`}>
            <path d="M-40,2 C-40,-22 -14,-34 10,-30 C34,-28 46,-14 44,2 Z" fill="#6d6a78" />
            <path d="M-34,-12 C-24,-30 -6,-36 12,-33 C28,-30 38,-22 42,-10 C28,-22 4,-28 -34,-12 Z" fill={R.roslina} />
          </g>
          <Trzcina x={PANEL.x + PANEL.w - 34} y={DNO + 4} h={170} />
        </g>

        {/* zwierzę */}
        {opSkrzek > 0.01 && (
          <g transform={`translate(${xs + 246} ${yw + 96})`} opacity={opSkrzek}>
            <Skrzek hl={hl} owin={owin} />
          </g>
        )}
        {opKijanka > 0.01 && (
          <g transform={`translate(${(xs + 112).toFixed(1)} ${kijY.toFixed(1)})`} opacity={opKijanka}>
            <Kijanka hl={hl} owin={owin} skrzelaZewn={skrzelaZewn} skrzelaWewn={skrzelaWewn} tylne={tylne} przednie={przednie} pluca={plucaK} />
          </g>
        )}
        {opZaba > 0.01 && (
          <g transform={`translate(${zabaX.toFixed(1)} ${(yw - 12 - 186 * skalaZ).toFixed(1)}) scale(${skalaZ.toFixed(3)})`} opacity={opZaba}>
            <Zaba hl={hl} owin={owin} ogon={ogon} pluca />
          </g>
        )}
      </g>
      <Guzik x={PANEL.x + PANEL.w - 196} y={PANEL.y + 8} w={188} h={62} label={napis} onClick={przelacz} />

      {/* ── karta etapu ── */}
      <SvgPart id="karta">
        <rect x={10} y={466} width={580} height={128} rx={14} fill={B.panel} stroke={B.line} />
        <Wiersz x={16} y={502} etykieta="żyje:" wartosc={k.zyje} kolor={k.lad >= 1 ? R.roslina : k.lad > 0 ? "#8fb7a0" : R.woda} szer={150} size={26} />
        <Wiersz x={16} y={540} etykieta="oddycha:" wartosc={k.oddycha} kolor={k.pluca >= 1 ? R.gaz : k.pluca > 0 ? "#eeaf9f" : etap === 1 ? R.woda : R.skrzela} szer={150} size={26} />
        <Wiersz x={16} y={578} etykieta="pokarm:" wartosc={k.pokarm} kolor={R.zoltko} szer={150} size={26} />
      </SvgPart>
    </SvgStage>
  );
}
