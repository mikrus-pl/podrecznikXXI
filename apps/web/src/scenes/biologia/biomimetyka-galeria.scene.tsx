/**
 * Mikroorganizmy w recyklingu i biomimetyka (2D, SVG) – trzy widoki (`widok`), każdy uczy jednej rzeczy:
 *
 *  "galeria" – pięć par z lekcji: owoc łopianu → rzep, dziób zimorodka → przód pociągu Shinkansen, liść lotosu →
 *              powłoka samooczyszczająca, skóra rekina → folia z mikrożebrami, kopiec termitów → budynek bez
 *              klimatyzacji (Eastgate, Harare). Panel „natura” i „technika”, pod spodem zasada i korzyść (liczby z lekcji:
 *              Shinkansen +10% prędkości, −15% energii). `lupa` – ta sama zasada w powiększeniu: element, który ją niesie,
 *              jest w akcencie – tak samo w naturze i w technice (rysunki: `biomimetyka-galeria-wspolne.tsx`).
 *  "procesy" – co mikroorganizmy robią z odpadem: kompostowanie (z tlenem → kompost), biogazownia (szczelnie, bez tlenu →
 *              biogaz z metanem → prąd i ciepło, poferment → nawóz), wysypisko (bez tlenu, metan ucieka do atmosfery),
 *              oczyszczalnia ścieków (osad czynny → oczyszczona woda), bioremediacja (bakterie rozkładają ropę na wodę
 *              i dwutlenek węgla). Po zmianie procesu odpad wpada do środka, a produkty pojawiają się (ok. 1,4 s).
 *  "pet"     – butelka PET w dwóch rodzajach recyklingu, obok siebie, suwak `cykl` (0–3 przetworzenia):
 *              mechaniczny – przetapianie skraca łańcuchy tworzywa, jakość spada: butelka → polar → doniczka → odpad;
 *              biologiczny – enzym PET-aza tnie łańcuch na cegiełki, z których znów powstaje pełnowartościowa butelka.
 *              Łańcuch = 12 cegiełek, długości fragmentów i pasek jakości są umowne (kierunek zmian – jak w lekcji).
 *
 * Elementy (id → YAML `parts`):
 *   galeria: "natura", "technika", "zasada", "korzysc"
 *   procesy: "wejscie", "mikroorganizmy", "tlen", "wyjscie", "uwaga"
 *   pet:     "mechaniczny", "biologiczny", "lancuch", "enzym", "jakosc"
 * Stan (`params` / `state` / `controls`):
 *   widok ("galeria") – "galeria" | "procesy" | "pet",
 *   para ("lopian") – "lopian" | "zimorodek" | "lotos" | "rekin" | "termity",  lupa (false),
 *   proces ("kompost") – "kompost" | "biogazownia" | "wysypisko" | "oczyszczalnia" | "bioremediacja",
 *   cykl (0) – 0…3.
 */
import { useRef } from "react";
import { SvgPart, SvgStage, seeded, smooth, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, mix } from "./svg-wspolne";
import { ArrowLine, BG, FS, H, Head, Label, W, useOnce, wrap } from "./gamety-wspolne";
import { BRUD, RYSUNKI, WODA, type Para } from "./biomimetyka-galeria-wspolne";

/* ════════════════════════════ widok „galeria” ════════════════════════════ */

interface ParaInfo {
  tytul: string;
  natura: string;
  technika: string;
  zasada: string;
  korzysc: string;
}
const PARY: Record<Para, ParaInfo> = {
  lopian: {
    tytul: "Łopian → rzep",
    natura: "owoc łopianu",
    technika: "zapięcie na rzep",
    zasada: "Setki elastycznych haczyków zaczepiają się o pętelki i dają się odpiąć bez zniszczenia.",
    korzysc: "Trwałe mocowanie wielokrotnego użytku, bez klejów.",
  },
  zimorodek: {
    tytul: "Zimorodek → Shinkansen",
    natura: "dziób zimorodka",
    technika: "pociąg Shinkansen",
    zasada: "Długi, smukły, klinowaty dziób łagodnie rozcina granicę powietrza i wody – prawie bez rozbryzgu.",
    korzysc: "Brak huku przy wyjeździe z tunelu, prędkość o 10% większa, zużycie energii o 15% mniejsze.",
  },
  lotos: {
    tytul: "Liść lotosu → powłoka",
    natura: "liść lotosu",
    technika: "panel słoneczny",
    zasada: "Mikroskopijne wypustki pokryte woskiem odpychają wodę: kropla zwija się w kulkę, stacza i zabiera brud.",
    korzysc: "Mniej wody i detergentów do mycia farb, szyb i paneli.",
  },
  rekin: {
    tytul: "Skóra rekina → folia",
    natura: "skóra rekina",
    technika: "folia na samolot",
    zasada: "Drobne ząbki skórne z podłużnymi rowkami porządkują przepływ tuż przy skórze i ograniczają zawirowania.",
    korzysc: "Mniejszy opór: statki i samoloty zużywają mniej paliwa i emitują mniej CO₂.",
  },
  termity: {
    tytul: "Kopiec termitów → budynek",
    natura: "kopiec termitów",
    technika: "Eastgate, Harare",
    zasada: "Ogrzane powietrze unosi się i uchodzi kominami górą, a chłodniejsze wpływa dołem – bez wentylatorów.",
    korzysc: "Budynek zużywa wielokrotnie mniej energii na chłodzenie niż podobne biurowce.",
  },
};
const PARA_IDS = Object.keys(PARY) as Para[];

const PAN_Y = 96;
const PAN_H = 300;
const PAN = [
  { x: 16, w: 306 },
  { x: 338, w: 306 },
];

/** akapit z pogrubionym słowem na początku (łamany na linie) */
function Akapit({ y, prefix, text, color, maxLines = 3 }: { y: number; prefix: string; text: string; color: string; maxLines?: number }) {
  const lines = wrap(`${prefix} ${text}`, 612).slice(0, maxLines);
  return (
    <g pointerEvents="none">
      {lines.map((l, i) => (
        <text key={i} x={24} y={y + i * 32} fontSize={FS} fill={B.text} fontFamily={FONT}>
          {i === 0 && l.startsWith(prefix) ? (
            <>
              <tspan fontWeight={700} fill={color}>
                {prefix}
              </tspan>
              {l.slice(prefix.length)}
            </>
          ) : (
            l
          )}
        </text>
      ))}
    </g>
  );
}

function Galeria() {
  const paraRaw = useSceneValue<string>("para", "lopian");
  const para: Para = PARA_IDS.includes(paraRaw as Para) ? (paraRaw as Para) : "lopian";
  const lupa = !!useSceneValue<boolean>("lupa", false);
  const info = PARY[para];
  const Rys = RYSUNKI[para];

  return (
    <>
      <Head title={info.tytul} sub={lupa ? "ta sama zasada w powiększeniu" : "natura i technika"} />
      {PAN.map((pn, i) => {
        const id = i === 0 ? "natura" : "technika";
        const cx = pn.x + pn.w / 2;
        return (
          <SvgPart key={id} id={id} anchor={[pn.x + 20, PAN_Y + 22]}>
            <rect x={pn.x} y={PAN_Y} width={pn.w} height={PAN_H} rx={16} fill={B.panel} stroke={B.line} />
            <Label x={pn.x + 44} y={PAN_Y + 30} color={B.muted} fs={24}>
              {i === 0 ? "natura" : "technika"}
            </Label>
            <Label x={pn.x + 18} y={PAN_Y + 62} weight={700}>
              {i === 0 ? info.natura : info.technika}
            </Label>
            <g transform={`translate(${cx} ${PAN_Y + 176})`}>{i === 0 ? Rys.natura({ lupa }) : Rys.technika({ lupa })}</g>
          </SvgPart>
        );
      })}
      <SvgPart id="zasada" anchor={[12, 432]}>
        <rect x={12} y={410} width={636} height={104} fill="transparent" />
        <Akapit y={440} prefix="Zasada:" text={info.zasada} color={B.accent} />
      </SvgPart>
      <SvgPart id="korzysc" anchor={[12, 550]}>
        <rect x={12} y={528} width={636} height={104} fill="transparent" />
        <Akapit y={558} prefix="Korzyść:" text={info.korzysc} color={B.mint} />
      </SvgPart>
    </>
  );
}

/* ════════════════════════════ widok „procesy” ════════════════════════════ */

type Proces = "kompost" | "biogazownia" | "wysypisko" | "oczyszczalnia" | "bioremediacja";
type Srodek = "pryzma" | "zbiornik" | "halda" | "basen" | "gleba";
interface Wyjscie {
  t: [string, string];
  c: string;
}
interface ProcesInfo {
  tytul: string;
  sub: string;
  wejscie: string;
  srodek: Srodek;
  mikroby: string;
  tlen: boolean | null;
  wyjscia: Wyjscie[];
  uwaga: string;
}
const METAN = B.sun;
/** kompost, poferment, gleba – jaśniejszy brąz, czytelny na ciemnym tle */
const NAWOZ = "#c49a6c";
const PROCESY: Record<Proces, ProcesInfo> = {
  kompost: {
    tytul: "Kompostowanie",
    sub: "z dostępem tlenu",
    wejscie: "obierki, liście, skoszona trawa",
    srodek: "pryzma",
    mikroby: "bakterie, grzyby, drobne bezkręgowce",
    tlen: true,
    wyjscia: [
      { t: ["kompost –", "naturalny nawóz"], c: NAWOZ },
      { t: ["dwutlenek węgla", "i para wodna"], c: B.muted },
    ],
    uwaga: "Kompost poprawia strukturę gleby i zatrzymuje w niej wodę.",
  },
  biogazownia: {
    tytul: "Biogazownia",
    sub: "szczelny zbiornik, bez tlenu",
    wejscie: "resztki roślin, odpady z rolnictwa",
    srodek: "zbiornik",
    mikroby: "mikroorganizmy beztlenowe",
    tlen: false,
    wyjscia: [
      { t: ["biogaz (metan)", "→ prąd i ciepło"], c: METAN },
      { t: ["poferment", "→ nawóz"], c: NAWOZ },
    ],
    uwaga: "Metan nie ucieka do atmosfery – wychwytuje się go i spala w elektrowni lub ciepłowni.",
  },
  wysypisko: {
    tytul: "Wysypisko",
    sub: "gnicie bez tlenu, bez wychwytu",
    wejscie: "bioodpady wyrzucone na składowisko",
    srodek: "halda",
    mikroby: "mikroorganizmy beztlenowe",
    tlen: false,
    wyjscia: [{ t: ["metan ucieka", "do atmosfery"], c: B.pink }],
    uwaga: "Metan ogrzewa klimat znacznie silniej niż dwutlenek węgla.",
  },
  oczyszczalnia: {
    tytul: "Oczyszczalnia ścieków",
    sub: "osad czynny",
    wejscie: "ścieki z domów",
    srodek: "basen",
    mikroby: "osad czynny – mieszanina mikroorganizmów",
    tlen: true,
    wyjscia: [{ t: ["oczyszczona", "woda"], c: WODA }],
    uwaga: "Mikroorganizmy rozkładają domowe zanieczyszczenia organiczne.",
  },
  bioremediacja: {
    tytul: "Bioremediacja",
    sub: "sprzątanie po wycieku ropy",
    wejscie: "gleba lub woda skażona ropą",
    srodek: "gleba",
    mikroby: "bakterie, które „żywią się” ropą",
    tlen: null,
    wyjscia: [
      { t: ["woda i dwutlenek", "węgla"], c: WODA },
      { t: ["oczyszczona", "gleba"], c: NAWOZ },
    ],
    uwaga: "Bakterie rozkładają toksyczne skażenia na nieszkodliwe związki proste.",
  },
};
const PROCES_IDS = Object.keys(PROCESY) as Proces[];

const MIKROBY: [number, number, number][] = (() => {
  const rnd = seeded(7);
  const out: [number, number, number][] = [];
  for (let i = 0; i < 12; i++) out.push([170 + rnd() * 320, 262 + rnd() * 70, rnd() * 180]);
  return out;
})();

function Mikrob({ x, y, rot, s = 1 }: { x: number; y: number; rot: number; s?: number }) {
  return <rect x={-9} y={-4} width={18} height={8} rx={4} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill={B.mint} stroke={BG} strokeWidth={1} />;
}

function Srodek({ k, puls }: { k: Srodek; puls: number }) {
  const s = 1 + 0.18 * Math.sin(puls * Math.PI);
  const mikroby = MIKROBY.map(([x, y, r], i) => <Mikrob key={i} x={x} y={y} rot={r} s={s} />);
  switch (k) {
    case "pryzma":
      return (
        <g pointerEvents="none">
          <path d="M140 370 Q200 236 330 226 Q460 236 520 370 Z" fill={mix(BRUD, BG, 0.35)} />
          {[
            [214, 300, -30],
            [300, 250, 20],
            [430, 290, 40],
          ].map(([x, y, r], i) => (
            <path key={i} d={`M${x} ${y} q8 -12 16 0 q8 12 16 0`} fill="none" stroke="#6fa865" strokeWidth={3} transform={`rotate(${r} ${x} ${y})`} />
          ))}
          {mikroby}
        </g>
      );
    case "zbiornik":
      return (
        <g pointerEvents="none">
          <path d="M150 370 L150 262 Q150 222 330 218 Q510 222 510 262 L510 370 Z" fill={mix("#8a8c9e", BG, 0.4)} stroke="#8a8c9e" strokeWidth={2.5} />
          <rect x={160} y={276} width={340} height={88} fill={mix(BRUD, BG, 0.3)} />
          <path d="M330 218 L330 200" stroke="#8a8c9e" strokeWidth={8} />
          {[
            [220, 250],
            [380, 246],
            [450, 256],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={7} fill="none" stroke={METAN} strokeWidth={2} />
          ))}
          {mikroby}
        </g>
      );
    case "halda":
      return (
        <g pointerEvents="none">
          <path d="M120 370 Q170 250 280 240 Q340 226 400 246 Q500 262 540 370 Z" fill={mix("#7d7868", BG, 0.3)} />
          {[
            [250, 232],
            [330, 212],
            [420, 230],
            [300, 218],
            [380, 214],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={7} fill="none" stroke={METAN} strokeWidth={2} />
          ))}
          {mikroby}
        </g>
      );
    case "basen":
      return (
        <g pointerEvents="none">
          <rect x={140} y={236} width={380} height={134} rx={6} fill={mix(WODA, BG, 0.75)} stroke={WODA} strokeOpacity={0.6} strokeWidth={2} />
          {[180, 240, 300, 360, 420, 480].map((x, i) => (
            <circle key={i} cx={x} cy={350 - (i % 3) * 30} r={5} fill="none" stroke={WODA} strokeWidth={1.8} />
          ))}
          {mikroby}
        </g>
      );
    case "gleba":
      return (
        <g pointerEvents="none">
          <rect x={140} y={236} width={380} height={134} rx={6} fill={mix(BRUD, BG, 0.45)} />
          <ellipse cx={330} cy={300} rx={130} ry={44} fill="#1b1714" fillOpacity={0.85} />
          {mikroby}
        </g>
      );
  }
}

function Procesy() {
  const scene = useScene();
  const pRaw = useSceneValue<string>("proces", "kompost");
  const proces: Proces = PROCES_IDS.includes(pRaw as Proces) ? (pRaw as Proces) : "kompost";
  const info = PROCESY[proces];
  const p = useOnce(proces, 1400, scene.motion > 0);
  const spad = smooth(clamp(p / 0.45, 0, 1));
  const puls = clamp((p - 0.35) / 0.4, 0, 1);
  const wynik = smooth(clamp((p - 0.7) / 0.3, 0, 1));
  const n = info.wyjscia.length;
  const boxes = n === 2 ? [{ x: 24 }, { x: 338 }] : [{ x: 181 }];
  const uwaga = wrap(info.uwaga, 612);

  return (
    <>
      <Head title={info.tytul} sub={info.sub} />
      <SvgPart id="wejscie" anchor={[16, 106]}>
        <rect x={24} y={98} width={612} height={62} rx={14} fill={B.panel} stroke={B.line} />
        <Label x={330} y={138} anchor="middle">
          {info.wejscie}
        </Label>
      </SvgPart>
      <ArrowLine from={[330, 162]} to={[330, 198]} color={B.muted} width={2.5} />
      {/* odpad wpada do środka */}
      {p < 1 &&
        [-120, -60, 0, 60, 120].map((dx, i) => (
          <rect
            key={i}
            x={330 + dx - 8}
            y={150 + spad * (120 + (i % 2) * 30)}
            width={16}
            height={16}
            rx={3}
            fill={proces === "oczyszczalnia" || proces === "bioremediacja" ? "#6b5a48" : "#8aa05a"}
            opacity={1 - spad * 0.9}
            pointerEvents="none"
          />
        ))}

      <SvgPart id="mikroorganizmy" anchor={[16, 210]}>
        <rect x={24} y={202} width={612} height={200} rx={16} fill="transparent" stroke={B.line} />
        <Srodek k={info.srodek} puls={puls} />
        <Label x={330} y={394} anchor="middle" color={B.mint} fs={24}>
          {info.mikroby}
        </Label>
      </SvgPart>
      {info.tlen !== null && (
        <SvgPart id="tlen" anchor={[40, 222]}>
          <Label x={40} y={240} color={info.tlen ? WODA : B.dim} fs={24} weight={700}>
            {info.tlen ? "O₂ – z tlenem" : "bez tlenu"}
          </Label>
          {info.tlen && <ArrowLine from={[60, 262]} to={[140, 300]} color={WODA} width={2.5} />}
          {info.tlen && <ArrowLine from={[600, 262]} to={[520, 300]} color={WODA} width={2.5} />}
        </SvgPart>
      )}

      <SvgPart id="wyjscie" anchor={[boxes[0]!.x - 6, 444]}>
        {boxes.map((b, i) => {
          const w = info.wyjscia[i]!;
          return (
            <g key={i} opacity={wynik} pointerEvents="none">
              <ArrowLine from={[b.x + 149, 404]} to={[b.x + 149, 436]} color={w.c} width={2.5} />
              <rect x={b.x} y={440} width={298} height={100} rx={14} fill={w.c} fillOpacity={0.08} stroke={w.c} strokeOpacity={0.7} strokeWidth={2} />
              <Label x={b.x + 149} y={482} anchor="middle" weight={700} color={w.c === B.muted ? B.text : w.c}>
                {w.t[0]}
              </Label>
              <Label x={b.x + 149} y={516} anchor="middle">
                {w.t[1]}
              </Label>
            </g>
          );
        })}
        {proces === "wysypisko" &&
          [
            [190, 470],
            [480, 460],
            [500, 520],
          ].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={8} fill="none" stroke={METAN} strokeWidth={2} opacity={wynik} pointerEvents="none" />)}
      </SvgPart>

      <SvgPart id="uwaga" anchor={[12, 572]}>
        <rect x={12} y={562} width={636} height={76} fill="transparent" />
        {uwaga.slice(0, 2).map((l, i) => (
          <Label key={i} x={24} y={592 + i * 32} color={proces === "wysypisko" ? B.pink : B.muted}>
            {l}
          </Label>
        ))}
      </SvgPart>
    </>
  );
}

/* ════════════════════════════ widok „pet” ════════════════════════════ */

const PRODUKT_MECH = ["butelka", "polar", "doniczka", "odpad"] as const;
const FRAGMENTY: number[][] = [[12], [7, 5], [4, 4, 4], [3, 3, 3, 3]];
const OPIS_LANC = ["długi łańcuch", "krótsze łańcuchy", "coraz krótsze", "za krótkie"];
const C_PET = B.cyan;

function Produkt({ typ, x, y }: { typ: (typeof PRODUKT_MECH)[number]; x: number; y: number }) {
  switch (typ) {
    case "butelka":
      return (
        <g transform={`translate(${x} ${y})`} pointerEvents="none">
          <rect x={-9} y={-58} width={18} height={10} rx={2} fill={B.accent} fillOpacity={0.7} />
          <path d="M-8 -48 L-8 -36 Q-26 -26 -26 -6 L-26 48 Q-26 56 -18 56 L18 56 Q26 56 26 48 L26 -6 Q26 -26 8 -36 L8 -48 Z" fill={C_PET} fillOpacity={0.18} stroke={C_PET} strokeWidth={2.5} />
          <line x1={-26} y1={6} x2={26} y2={6} stroke={C_PET} strokeOpacity={0.6} strokeWidth={2} />
        </g>
      );
    case "polar":
      return (
        <g transform={`translate(${x} ${y})`} pointerEvents="none">
          <path d="M-20 -46 L-48 -30 L-60 0 L-40 8 L-36 -4 L-36 50 L36 50 L36 -4 L40 8 L60 0 L48 -30 L20 -46 Q0 -32 -20 -46 Z" fill={B.violet} fillOpacity={0.45} stroke={B.violet} strokeWidth={2.5} strokeLinejoin="round" />
          <line x1={0} y1={-38} x2={0} y2={50} stroke={B.violet} strokeWidth={2} />
        </g>
      );
    case "doniczka":
      return (
        <g transform={`translate(${x} ${y})`} pointerEvents="none">
          <rect x={-46} y={-24} width={92} height={14} rx={4} fill="#7d7868" />
          <path d="M-40 -10 L-30 50 L30 50 L40 -10 Z" fill="#7d7868" fillOpacity={0.7} stroke="#9a9484" strokeWidth={2} />
        </g>
      );
    case "odpad":
      return (
        <g transform={`translate(${x} ${y})`} pointerEvents="none">
          <rect x={-40} y={-34} width={80} height={10} rx={3} fill={B.dim} />
          <rect x={-10} y={-44} width={20} height={10} rx={3} fill={B.dim} />
          <path d="M-34 -22 L-28 54 L28 54 L34 -22 Z" fill={B.dim} fillOpacity={0.5} stroke={B.dim} strokeWidth={2} />
          {[-14, 0, 14].map((dx) => (
            <line key={dx} x1={dx} y1={-12} x2={dx} y2={44} stroke={BG} strokeWidth={2.5} />
          ))}
        </g>
      );
  }
}

/** łańcuch cegiełek: fragmenty o podanych długościach; `rozpad` 0…1 – cegiełki rozchodzą się (enzym) */
function Lancuch({ x0, y, frag, rozpad = 0 }: { x0: number; y: number; frag: number[]; rozpad?: number }) {
  const step = 20;
  const gap = 14;
  const total = frag.reduce((a, b) => a + b, 0) * step - step + (frag.length - 1) * gap;
  let x = x0 - total / 2;
  const out = [];
  let k = 0;
  for (let f = 0; f < frag.length; f++) {
    const n = frag[f]!;
    const xs: number[] = [];
    for (let i = 0; i < n; i++) xs.push(x + i * step);
    out.push(
      <g key={f}>
        {xs.length > 1 && rozpad < 0.05 && <line x1={xs[0]} y1={y} x2={xs[xs.length - 1]} y2={y} stroke={C_PET} strokeWidth={4} />}
        {xs.map((bx, i) => {
          const j = k + i;
          const dy = rozpad * (j % 2 === 0 ? -16 : 16);
          const dx = rozpad * (j - 5.5) * 3;
          return <circle key={i} cx={bx + dx} cy={y + dy} r={8.5} fill={mix(C_PET, BG, 0.35)} stroke={C_PET} strokeWidth={2} />;
        })}
      </g>,
    );
    k += n;
    x += n * step - step + step + gap;
  }
  return <g pointerEvents="none">{out}</g>;
}

function Pet() {
  const scene = useScene();
  const cykl = clamp(Math.round(Number(useSceneValue<number>("cykl", 0))), 0, 3);
  // animacja tylko przy przejściu o jeden cykl dalej (enzym tnie i łańcuch składa się od nowa)
  const prev = useRef(cykl);
  const key = useRef(0);
  if (cykl !== prev.current) {
    if (cykl === prev.current + 1) key.current += 1;
    prev.current = cykl;
  }
  const p = useOnce(key.current, 1400, scene.motion > 0);
  const rozpad = p < 1 ? Math.sin(Math.PI * clamp(p, 0, 1)) : 0;
  const jakosc = (4 - cykl) / 4;
  const cx = [PAN[0]!.x + PAN[0]!.w / 2, PAN[1]!.x + PAN[1]!.w / 2];

  return (
    <>
      <Head title="Butelka PET – dwa sposoby" sub={cykl === 0 ? "nowa butelka – jeszcze nie przetwarzana" : `przetworzenia: ${cykl}`} />

      {/* recykling mechaniczny */}
      <SvgPart id="mechaniczny" anchor={[PAN[0]!.x + 20, PAN_Y + 22]}>
        <rect x={PAN[0]!.x} y={PAN_Y} width={PAN[0]!.w} height={420} rx={16} fill={B.panel} stroke={B.line} />
        <Label x={PAN[0]!.x + 44} y={PAN_Y + 32} weight={700}>
          mechaniczny
        </Label>
        <Label x={PAN[0]!.x + 18} y={PAN_Y + 62} color={B.muted} fs={24}>
          mielenie, przetapianie
        </Label>
        <Produkt typ={PRODUKT_MECH[cykl]!} x={cx[0]!} y={PAN_Y + 150} />
        <Label x={cx[0]!} y={PAN_Y + 240} anchor="middle" weight={700} color={cykl === 3 ? B.pink : B.text}>
          {PRODUKT_MECH[cykl]!}
        </Label>
      </SvgPart>

      {/* recykling biologiczny */}
      <SvgPart id="biologiczny" anchor={[PAN[1]!.x + 20, PAN_Y + 22]}>
        <rect x={PAN[1]!.x} y={PAN_Y} width={PAN[1]!.w} height={420} rx={16} fill={B.panel} stroke={B.line} />
        <Label x={PAN[1]!.x + 44} y={PAN_Y + 32} weight={700}>
          biologiczny
        </Label>
        <Label x={PAN[1]!.x + 18} y={PAN_Y + 62} color={B.muted} fs={24}>
          enzym PET-aza
        </Label>
        <Produkt typ="butelka" x={cx[1]!} y={PAN_Y + 150} />
        <Label x={cx[1]!} y={PAN_Y + 240} anchor="middle" weight={700}>
          {cykl === 0 ? "butelka" : "butelka jak nowa"}
        </Label>
      </SvgPart>

      {/* łańcuchy tworzywa */}
      <SvgPart id="lancuch" anchor={[PAN[0]!.x + 8, PAN_Y + 278]}>
        <Lancuch x0={cx[0]!} y={PAN_Y + 290} frag={FRAGMENTY[cykl]!} />
        <Label x={cx[0]!} y={PAN_Y + 330} anchor="middle" color={B.muted} fs={24}>
          {OPIS_LANC[cykl]!}
        </Label>
        <Lancuch x0={cx[1]!} y={PAN_Y + 290} frag={[12]} rozpad={rozpad} />
        <Label x={cx[1]!} y={PAN_Y + 330} anchor="middle" color={B.muted} fs={24}>
          {rozpad > 0.3 ? "cegiełki" : "długi łańcuch"}
        </Label>
      </SvgPart>

      {/* enzym PET-aza – tnie łańcuch na cegiełki */}
      <SvgPart id="enzym" anchor={[PAN[1]!.x + 26, PAN_Y + 270]}>
        <g transform={`translate(${PAN[1]!.x + 26 + (p < 1 ? p * 250 : 0)} ${PAN_Y + 262})`} pointerEvents="none">
          <path d="M0 0 L14 -9 A16 16 0 1 0 14 9 Z" fill={B.accent} fillOpacity={0.85} />
        </g>
      </SvgPart>

      {/* jakość tworzywa */}
      <SvgPart id="jakosc" anchor={[PAN[0]!.x + 8, PAN_Y + 366]}>
        {[0, 1].map((i) => {
          const q = i === 0 ? jakosc : 1;
          const x = PAN[i]!.x + 18;
          return (
            <g key={i} pointerEvents="none">
              <Label x={x} y={PAN_Y + 386} color={B.muted} fs={24}>
                jakość
              </Label>
              <rect x={x + 92} y={PAN_Y + 370} width={180} height={20} rx={10} fill={B.text} fillOpacity={0.08} />
              <rect x={x + 92} y={PAN_Y + 370} width={180 * q} height={20} rx={10} fill={q < 0.5 ? B.pink : B.mint} fillOpacity={0.8} />
            </g>
          );
        })}
      </SvgPart>

      <Label x={24} y={560} color={B.muted} fs={24}>
        {"mechanicznie: butelka → polar → doniczka → odpad"}
      </Label>
      <Label x={24} y={592} color={B.muted} fs={24}>
        {"biologicznie: butelka → cegiełki → butelka…"}
      </Label>
      <Label x={24} y={626} color={B.dim} fs={24}>
        długości łańcuchów i pasek jakości – umowne
      </Label>
    </>
  );
}

/* ════════════════════════════ scena ════════════════════════════ */

export default function BiomimetykaGaleria() {
  const widokRaw = useSceneValue<string>("widok", "galeria");
  const widok = widokRaw === "procesy" || widokRaw === "pet" ? widokRaw : "galeria";
  const label =
    widok === "galeria"
      ? "Para: rozwiązanie z przyrody i wynalazek, który je naśladuje, z zasadą działania i korzyścią."
      : widok === "procesy"
        ? "Co mikroorganizmy robią z odpadem: wejście, mikroorganizmy, produkty."
        : "Recykling mechaniczny skraca łańcuchy tworzywa, biologiczny rozkłada je na cegiełki i buduje od nowa.";
  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      {widok === "galeria" ? <Galeria /> : widok === "procesy" ? <Procesy /> : <Pet />}
    </SvgStage>
  );
}
