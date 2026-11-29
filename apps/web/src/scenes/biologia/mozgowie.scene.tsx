/**
 * Mózgowie i rdzeń kręgowy, skrzyżowanie dróg nerwowych i układ nerwowy w całym ciele (2D, SVG) – biologia kl. VII.
 * Trzy widoki (`widok`):
 *
 *  „bok” – głowa i szyja z boku (twarzą w lewo – widać lewą półkulę). Mózg z czterema płatami kory (czołowy,
 *          ciemieniowy, skroniowy, potyliczny), pod nim móżdżek, przed móżdżkiem pień mózgu przechodzący w rdzeń
 *          kręgowy. Czaszkę i kręgosłup narysowano w przekroju. Przy `oslony` widać trzy warstwy ochrony:
 *          kości, opony (w powiększeniu – trzy błony) i płyn mózgowo-rdzeniowy między oponami.
 *          `osrodki` pokazuje, gdzie leżą ośrodki odruchów (bezwarunkowych: rdzeń, pień; warunkowych: kora)
 *          z przykładami z lekcji „Odruchy”.
 *  „tyl” – postać od tyłu (jej lewa strona jest po lewej stronie rysunku), głowę i mózg powiększono.
 *          Lewa półkula steruje prawą stroną ciała i odbiera z niej dotyk: drogi krzyżują się w pniu mózgu.
 *          Impuls (bursztynowa kropka) biegnie drogą ruchową (fioletowa, w dół) albo czuciową (niebieska, w górę).
 *  „cialo” – całe ciało od przodu: ośrodkowy układ nerwowy (mózgowie + rdzeń, kremowy) i obwodowy (nerwy
 *          czaszkowe i rdzeniowe). `pokaz`: „budowa”, „kierunki” (nerw czuciowy do OUN, ruchowy od OUN – w ręce
 *          biegną razem jak w nerwie mieszanym), „droga” (spadający kubek: oko → nerw czuciowy → mózgowie →
 *          rdzeń → nerw ruchowy → mięśnie ręki, `etap` 0–5) i „autonomiczny” (narządy wewnętrzne, `tryb`
 *          „gaz” – mobilizacja albo „hamulec” – odpoczynek; zmiany tylko te, które wymienia lekcja).
 * Kolory jak w scenach `luk-odruchowy` i `synapsa`: czuciowy jasnoniebieski, ruchowy jasnofioletowy, impuls bursztynowy.
 * Proporcje umowne, narysowano tylko niektóre nerwy.
 *
 * Elementy (id → YAML `parts`):
 *   bok:    "plat-czolowy", "plat-ciemieniowy", "plat-skroniowy", "plat-potyliczny", "mozdzek", "pien-mozgu",
 *           "rdzen-kregowy", przy `oslony`: "czaszka", "kregoslup", "opony", "plyn";
 *           przy `osrodki` ≠ "brak" mózg jest jednym elementem "mozg", a przykłady – elementem "przyklady".
 *   tyl:    "polkula-lewa", "polkula-prawa", "skrzyzowanie", "rdzen-kregowy", "droga-ruchowa", "droga-czuciowa".
 *   cialo:  "mozgowie", "rdzen-kregowy", "nerwy-czaszkowe", "nerwy-rdzeniowe", "oko", "nerw-czuciowy", "nerw-ruchowy",
 *           "miesnie-reki", "serce", "pluca", "narzady-trawienne", "nerwy-autonomiczne".
 * Stan (`controls` / `state` / `params`):
 *   widok   ("bok")   – "bok" | "tyl" | "cialo",
 *   oslony  (false)   – bok: kości, opony i płyn (z powiększeniem warstw),
 *   osrodki ("brak")  – bok: "brak" | "rdzen" | "pien" | "bezwarunkowe" | "warunkowe",
 *   strona  ("prawa") – tyl: która strona ciała – "prawa" | "lewa",
 *   droga   ("ruch")  – tyl: "ruch" (rozkaz z mózgu do ręki i nogi) | "dotyk" (meldunek z ręki do mózgu) | "obie",
 *   pokaz   ("budowa")– cialo: "budowa" | "kierunki" | "droga" | "autonomiczny",
 *   etap    (0)       – cialo, droga: 0 start, 1 bodziec i receptor, 2 nerw czuciowy, 3 analiza w OUN,
 *                       4 nerw ruchowy, 5 reakcja (przycisk w scenie przechodzi dalej),
 *   tryb    ("gaz")   – cialo, autonomiczny: "gaz" | "hamulec".
 */
import { useId, useState } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import {
  B,
  BOX,
  Btn,
  FONT,
  Label,
  N,
  Spike,
  arrowHead,
  at,
  clamp,
  mirror,
  path,
  rev,
  shape,
  smoothPath,
  sub,
  useRun,
  type Path,
  type Pt,
} from "./mozgowie-wspolne";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpPt = (a: Pt, b: Pt, t: number): Pt => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];

/** Szeroka, niewidoczna kreska pod cienkim nerwem – łatwiej go kliknąć. */
function Hit({ d }: { d: string }) {
  return <path d={d} fill="none" stroke="transparent" strokeWidth={18} strokeLinecap="round" />;
}

/* ═════════════════════════ widok z boku ═════════════════════════ */

const S: Pt = [150, 238]; // początek bruzdy bocznej
const CS_TOP: Pt = [280, 40]; // bruzda środkowa u góry
const SY_C: Pt = [234, 205]; // bruzda środkowa dochodzi do bocznej
const PO_TOP: Pt = [401, 72];
const OL_MID: Pt = [399, 191];
const PN: Pt = [395, 266];

const oF: Pt[] = [S, [116, 232], [84, 216], [70, 184], [77, 140], [106, 97], [148, 67], [207, 47], CS_TOP];
const oP: Pt[] = [CS_TOP, [340, 45], PO_TOP];
const oO: Pt[] = [PO_TOP, [436, 100], [461, 140], [470, 184], [458, 227], [429, 253], PN];
const oT: Pt[] = [PN, [340, 284], [269, 295], [200, 295], [157, 283], [134, 260], S];
const bCS: Pt[] = [CS_TOP, [267, 84], [253, 129], [248, 164], SY_C];
const bSYa: Pt[] = [S, [189, 223], SY_C];
const bSYb: Pt[] = [SY_C, [287, 196], [340, 193], OL_MID];
const bPOu: Pt[] = [PO_TOP, [402, 129], OL_MID];
const bPOl: Pt[] = [OL_MID, [397, 231], PN];

const LOBES = [
  { id: "plat-czolowy", d: shape(oF, bCS, rev(bSYa)), color: N.lobe.czolowy, anchor: [120, 118] as Pt },
  { id: "plat-ciemieniowy", d: shape(oP, bPOu, rev(bSYb), rev(bCS)), color: N.lobe.ciemieniowy, anchor: [356, 70] as Pt },
  { id: "plat-potyliczny", d: shape(oO, rev(bPOl), rev(bPOu)), color: N.lobe.potyliczny, anchor: [440, 214] as Pt },
  { id: "plat-skroniowy", d: shape(bSYa, bSYb, bPOl, oT), color: N.lobe.skroniowy, anchor: [214, 270] as Pt },
] as const;
const CEREBRUM = shape(oF, oP, oO, oT);
/** zakręty i bruzdy – kora jest pofałdowana */
const GYRI: Pt[][] = [
  [[98, 128], [136, 112], [178, 120]],
  [[86, 172], [130, 160], [172, 172], [208, 160]],
  [[104, 206], [148, 198], [184, 206]],
  [[236, 58], [224, 102], [212, 148], [206, 186]],
  [[306, 46], [294, 92], [284, 138], [278, 178]],
  [[300, 150], [338, 140], [378, 152]],
  [[168, 262], [226, 248], [296, 236], [366, 226]],
  [[212, 284], [268, 278], [330, 268]],
  [[418, 108], [438, 148], [446, 196]],
  [[412, 238], [440, 230]],
];
const CEREBELLUM: Pt[] = [[330, 300], [360, 276], [405, 266], [448, 272], [468, 296], [458, 324], [420, 342], [372, 342], [338, 326], [330, 300]];
const FOLIA: Pt[][] = [
  [[344, 298], [392, 286], [448, 292]],
  [[338, 314], [394, 304], [460, 310]],
  [[350, 330], [398, 324], [448, 328]],
];
const STEM = shape(
  [[302, 268], [290, 312], [296, 338], [312, 374]],
  [[312, 374], [338, 374]],
  [[338, 374], [343, 332], [341, 300], [338, 268]],
  [[338, 268], [302, 268]],
);
const CORD = shape(
  [[312, 372], [310, 460], [313, 560], [317, 700]],
  [[317, 700], [341, 700]],
  [[341, 700], [337, 560], [334, 460], [338, 372]],
  [[338, 372], [312, 372]],
);
const CANAL = shape(
  [[300, 376], [297, 460], [300, 560], [304, 700]],
  [[304, 700], [356, 700]],
  [[356, 700], [350, 560], [348, 460], [352, 376]],
  [[352, 376], [300, 376]],
);
const DURA_SPINE = [smoothPath([[301, 380], [298, 460], [301, 560], [305, 700]]), smoothPath([[351, 380], [347, 460], [349, 560], [355, 700]])];
/** czaszka (przekrój) – od przedniego brzegu otworu wielkiego dookoła do tylnego */
const BONE_PTS: Pt[] = [
  [300, 378], [284, 334], [262, 310], [205, 308], [148, 298], [120, 268], [98, 246], [70, 226], [56, 186], [62, 132], [94, 82],
  [150, 44], [228, 22], [302, 18], [372, 26], [434, 54], [476, 100], [494, 162], [496, 232], [488, 300], [472, 346], [442, 368],
  [396, 374], [354, 378],
];
const BONE = smoothPath(BONE_PTS);
const CAVITY = `${BONE} Z`;
const VERTEBRAE = [392, 450, 508, 566, 624];
const FACE = smoothPath([
  [46, 96], [36, 150], [34, 200], [40, 236], [30, 262], [14, 300], [30, 316], [28, 336], [38, 354], [30, 372], [40, 396], [72, 414], [112, 430],
]);

type Osrodki = "brak" | "rdzen" | "pien" | "bezwarunkowe" | "warunkowe";

function Panel({ x, y, w, h, lines }: { x: number; y: number; w: number; h: number; lines: { t: string; c?: string; b?: boolean; s?: number }[] }) {
  return (
    <>
      <rect x={x} y={y} width={w} height={h} rx={16} fill="#0f0e22" stroke={B.line} strokeWidth={1.5} />
      {lines.map((l, i) => (
        <Label key={i} x={x + 14} y={y + 36 + i * 31} anchor="start" size={l.s ?? 24} color={l.c ?? B.text} weight={l.b ? 700 : undefined}>
          {l.t}
        </Label>
      ))}
    </>
  );
}

function WidokBok() {
  const oslony = !!useSceneValue("oslony", false);
  const raw = String(useSceneValue("osrodki", "brak"));
  const osrodki: Osrodki = (["rdzen", "pien", "bezwarunkowe", "warunkowe"] as readonly string[]).includes(raw) ? (raw as Osrodki) : "brak";
  const uid = useId().replace(/:/g, "");
  const clipCavity = `mz-cav-${uid}`;
  const clipInset = `mz-ins-${uid}`;
  const lit = {
    rdzen: osrodki === "rdzen" || osrodki === "bezwarunkowe",
    pien: osrodki === "pien" || osrodki === "bezwarunkowe",
    kora: osrodki === "warunkowe",
  };
  const showLabels = !oslony && osrodki === "brak";
  const boneOpacity = oslony ? 0.85 : 0.32;

  const bones = (
    <>
      <path d={BONE} fill="none" stroke={N.bone} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={boneOpacity} />
    </>
  );
  const spine = (
    <g opacity={boneOpacity}>
      {VERTEBRAE.map((y0, i) => (
        <g key={y0}>
          <rect x={232} y={y0} width={60} height={48} rx={9} fill={N.bone} />
          {i < VERTEBRAE.length - 1 && <rect x={238} y={y0 + 49} width={48} height={8} rx={4} fill="#8790b4" />}
          <path
            d={`M354,${y0 + 6} L384,${y0 + 4} L426,${y0 + 30} L420,${y0 + 44} L382,${y0 + 40} L354,${y0 + 40} Z`}
            fill={N.bone}
            stroke={N.bone}
            strokeWidth={4}
            strokeLinejoin="round"
          />
        </g>
      ))}
    </g>
  );

  const lobes = LOBES.map((l) => (
    <path key={l.id} d={l.d} fill={l.color} fillOpacity={0.9} stroke={N.ink} strokeWidth={2.2} strokeLinejoin="round" />
  ));
  const gyri = GYRI.map((g, i) => <path key={i} d={smoothPath(g)} fill="none" stroke={N.ink} strokeOpacity={0.4} strokeWidth={2.4} strokeLinecap="round" />);

  return (
    <>
      <defs>
        <clipPath id={clipCavity}>
          <path d={CAVITY} />
        </clipPath>
        <clipPath id={clipInset}>
          <rect x={404} y={404} width={228} height={248} rx={16} />
        </clipPath>
      </defs>

      {/* zarys twarzy – żeby było widać, gdzie przód */}
      <path d={FACE} fill="none" stroke={N.skinEdge} strokeWidth={3} strokeLinecap="round" pointerEvents="none" />

      {/* płyn mózgowo-rdzeniowy (pod spodem) i opona twarda */}
      {oslony && (
        <>
          <SvgPart id="plyn">
            <path d={CAVITY} fill={N.csf} fillOpacity={0.24} />
            <path d={CANAL} fill={N.csf} fillOpacity={0.24} />
          </SvgPart>
          <SvgPart id="opony">
            <path d={BONE} fill="none" stroke={N.men} strokeWidth={27} clipPath={`url(#${clipCavity})`} opacity={0.9} />
            {DURA_SPINE.map((d, i) => (
              <path key={i} d={d} fill="none" stroke={N.men} strokeWidth={3} opacity={0.9} />
            ))}
          </SvgPart>
        </>
      )}

      {/* kości */}
      {oslony ? (
        <>
          <SvgPart id="czaszka" anchor={[70, 64]}>
            {bones}
          </SvgPart>
          <SvgPart id="kregoslup" anchor={[226, 630]}>
            {spine}
          </SvgPart>
        </>
      ) : (
        <g pointerEvents="none">
          {bones}
          {spine}
        </g>
      )}

      {/* pień mózgu, rdzeń kręgowy, móżdżek */}
      <SvgPart id="pien-mozgu" anchor={[286, 352]}>
        <path d={STEM} fill={N.pien} stroke={N.ink} strokeWidth={2} />
      </SvgPart>
      <SvgPart id="rdzen-kregowy" anchor={[364, 610]}>
        <path d={CORD} fill={N.cns} stroke={N.ink} strokeWidth={2} />
        {/* korzenie nerwów rdzeniowych między kręgami */}
        {[446, 504, 562, 620].map((y) => (
          <path key={y} d={`M312,${y} C296,${y + 2} 284,${y + 6} 272,${y + 8}`} fill="none" stroke={N.cns} strokeWidth={4} strokeLinecap="round" opacity={0.75} />
        ))}
      </SvgPart>
      <SvgPart id="mozdzek" anchor={[476, 336]}>
        <path d={smoothPath(CEREBELLUM)} fill={N.mozdzek} fillOpacity={0.92} stroke={N.ink} strokeWidth={2.2} />
        {FOLIA.map((f, i) => (
          <path key={i} d={smoothPath(f)} fill="none" stroke={N.ink} strokeOpacity={0.45} strokeWidth={2.2} strokeLinecap="round" />
        ))}
      </SvgPart>

      {/* mózg: cztery płaty albo – przy ośrodkach odruchów – jedna całość */}
      {osrodki === "brak" ? (
        LOBES.map((l, i) => (
          <SvgPart key={l.id} id={l.id} anchor={l.anchor}>
            {lobes[i]}
            {gyri.filter((_, gi) => [[0, 1, 2, 3], [4, 5], [8, 9], [6, 7]][i]!.includes(gi))}
          </SvgPart>
        ))
      ) : (
        <SvgPart id="mozg" anchor={[120, 118]}>
          {lobes}
          {gyri}
        </SvgPart>
      )}

      {/* opona miękka przylega do mózgu */}
      {oslony && (
        <SvgPart id="opony">
          <path d={CEREBRUM} fill="none" stroke={N.men} strokeWidth={2.5} opacity={0.9} />
          <path d={smoothPath(CEREBELLUM)} fill="none" stroke={N.men} strokeWidth={2.5} opacity={0.9} />
        </SvgPart>
      )}

      {/* podpisy części */}
      {showLabels && (
        <g pointerEvents="none">
          <Label x={168} y={150} color={N.ink} weight={700}>czołowy</Label>
          <Label x={334} y={118} color={N.ink} weight={700}>ciemieniowy</Label>
          <Label x={292} y={262} color={N.ink} weight={700}>skroniowy</Label>
          <line x1={448} y1={146} x2={508} y2={146} stroke={B.muted} strokeWidth={1.5} />
          <Label x={514} y={154} anchor="start" color={B.text}>potyliczny</Label>
          <Label x={400} y={318} color={N.ink} weight={700}>móżdżek</Label>
          <line x1={344} y1={356} x2={370} y2={392} stroke={B.muted} strokeWidth={1.5} />
          <Label x={374} y={410} anchor="start" color={B.text}>pień mózgu</Label>
          <line x1={340} y1={516} x2={436} y2={512} stroke={B.muted} strokeWidth={1.5} />
          <Label x={442} y={520} anchor="start" color={B.text}>rdzeń kręgowy</Label>
        </g>
      )}

      {/* warstwy ochrony w powiększeniu */}
      {oslony && (
        <g>
          <g pointerEvents="none" stroke={B.muted} strokeWidth={1.5} fill="none">
            <circle cx={492} cy={262} r={22} strokeWidth={2.5} />
            <line x1={486} y1={284} x2={470} y2={404} />
            <line x1={500} y1={283} x2={600} y2={404} />
          </g>
          <rect x={404} y={404} width={228} height={248} rx={16} fill="#0f0e22" stroke={B.line} strokeWidth={1.5} />
          <g clipPath={`url(#${clipInset})`}>
            <SvgPart id="czaszka">
              <rect x={404} y={404} width={228} height={66} fill={N.bone} opacity={0.85} />
              {[[430, 424], [470, 446], [520, 428], [566, 450], [608, 430], [446, 458], [590, 458]].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r={5} fill="#a99c7c" />
              ))}
              <Label x={418} y={452} anchor="start" color={N.ink} weight={700}>kość</Label>
            </SvgPart>
            <SvgPart id="plyn">
              <rect x={404} y={490} width={228} height={70} fill={N.csf} fillOpacity={0.28} />
              {[444, 482].map((x) => (
                <line key={x} x1={x} y1={490} x2={x + 6} y2={552} stroke={N.men} strokeWidth={1.5} opacity={0.45} />
              ))}
              <Label x={418} y={530} anchor="start" color={B.text} weight={700}>płyn</Label>
            </SvgPart>
            <g pointerEvents="none">
              <path d="M404,560 Q430,538 456,558 T508,558 T560,558 T612,558 T664,558 L664,660 L404,660 Z" fill={N.lobe.ciemieniowy} opacity={0.92} />
              <Label x={418} y={618} anchor="start" color={N.ink} weight={700}>mózg</Label>
            </g>
            <SvgPart id="opony" anchor={[610, 640]}>
              <rect x={404} y={470} width={228} height={10} fill={N.men} opacity={0.9} />
              <rect x={404} y={486} width={228} height={4} fill={N.men} opacity={0.75} />
              <path d="M404,560 Q430,538 456,558 T508,558 T560,558 T612,558 T664,558" fill="none" stroke={N.men} strokeWidth={4} />
            </SvgPart>
          </g>
          <g pointerEvents="none" stroke={B.text} strokeWidth={1.6} fill="none">
            <path d="M600,475 H614 V556 H600 M600,488 H614" />
          </g>
          <Label x={596} y={530} anchor="end" color={B.text}>3 opony</Label>
          <Label x={222} y={490} anchor="end" color={B.text}>kręgosłup</Label>
        </g>
      )}

      {/* ośrodki odruchów */}
      {osrodki !== "brak" && (
        <>
          <g pointerEvents="none" fill="none" stroke={B.accent} strokeWidth={3.5} strokeLinejoin="round">
            {lit.kora && <path d={CEREBRUM} />}
            {lit.pien && <path d={STEM} />}
            {lit.rdzen && <path d={CORD} />}
            <g strokeWidth={1.6} strokeDasharray="5 5">
              {lit.pien && <line x1={226} y1={470} x2={294} y2={352} />}
              {lit.rdzen && <line x1={404} y1={470} x2={340} y2={470} />}
              {lit.kora && <line x1={470} y1={404} x2={452} y2={250} />}
            </g>
          </g>
          <SvgPart id="przyklady" anchor={[612, 426]}>
            {lit.pien && (
              <Panel
                x={6}
                y={438}
                w={220}
                h={214}
                lines={[
                  { t: "pień mózgu", c: B.accent, b: true },
                  { t: "zwężenie źrenicy" },
                  { t: "mruganie" },
                  { t: "kaszel, kichanie" },
                  { t: "przełykanie" },
                ]}
              />
            )}
            {lit.rdzen && (
              <Panel
                x={404}
                y={438}
                w={230}
                h={160}
                lines={[
                  { t: "rdzeń kręgowy", c: B.accent, b: true },
                  { t: "cofnięcie ręki" },
                  { t: "odruch kolanowy" },
                ]}
              />
            )}
            {lit.kora && (
              <Panel
                x={394}
                y={404}
                w={240}
                h={248}
                lines={[
                  { t: "kora mózgowa", c: B.accent, b: true },
                  { t: "jazda na rowerze" },
                  { t: "zatrzymanie się" },
                  { t: "na czerwonym" },
                  { t: "ślinienie na widok" },
                  { t: "cytryny" },
                ]}
              />
            )}
          </SvgPart>
        </>
      )}
    </>
  );
}

/* ═════════════════════════ widok od tyłu: skrzyżowanie ═════════════════════════ */

const CX = 320;
const HEMI_L: Pt[] = [[311, 36], [240, 28], [178, 62], [148, 120], [152, 180], [190, 226], [252, 240], [304, 232], [311, 200], [311, 36]];
const HEMI_R = mirror(HEMI_L, CX);
const GYRI_L: Pt[][] = [
  [[280, 52], [236, 60], [200, 92]],
  [[296, 96], [240, 104], [184, 136]],
  [[298, 150], [244, 156], [176, 184]],
  [[290, 200], [244, 206], [204, 214]],
];
// droga ruchowa z LEWEJ półkuli do PRAWEJ ręki (i nogi); dla lewej strony – odbicie lustrzane
const MOT_R: Pt[] = [[232, 64], [252, 120], [282, 184], [304, 226], [312, 248], [326, 288], [324, 304], [324, 322], [366, 318], [420, 318], [446, 330], [472, 404], [488, 466], [494, 490]];
const MOT_R_FORK = 7; // indeks punktu, w którym droga do nogi odchodzi od drogi do ręki
const MOT_R_LEG: Pt[] = [[324, 322], [324, 462], [348, 480], [372, 544], [382, 604], [386, 632]];
const SEN_R: Pt[] = [[486, 492], [480, 466], [462, 404], [436, 338], [412, 330], [360, 330], [332, 330], [331, 304], [330, 292], [313, 254], [298, 228], [262, 168], [196, 112]];

function Hemisphere({ pts, gyri }: { pts: Pt[]; gyri: Pt[][] }) {
  return (
    <>
      <path d={smoothPath(pts)} fill={N.lobe.czolowy} fillOpacity={0.88} stroke={N.ink} strokeWidth={2.2} />
      {gyri.map((g, i) => (
        <path key={i} d={smoothPath(g)} fill="none" stroke={N.ink} strokeOpacity={0.38} strokeWidth={2.4} strokeLinecap="round" />
      ))}
    </>
  );
}

function Limb({ pts, w }: { pts: Pt[]; w: number }) {
  const d = `M${pts.map((p) => p.join(",")).join(" L")}`;
  return (
    <>
      <path d={d} fill="none" stroke={N.skinEdge} strokeWidth={w + 4} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={N.skin} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
    </>
  );
}

function BackBody() {
  return (
    <g pointerEvents="none">
      <Limb pts={[[CX, 226], [CX, 300]]} w={70} />
      <rect x={212} y={290} width={216} height={190} rx={44} fill={N.skinEdge} />
      <rect x={214} y={292} width={212} height={186} rx={42} fill={N.skin} />
      <Limb pts={[[206, 316], [168, 404], [150, 470]]} w={40} />
      <Limb pts={[[434, 316], [472, 404], [490, 470]]} w={40} />
      <ellipse cx={146} cy={498} rx={21} ry={27} fill={N.skin} stroke={N.skinEdge} strokeWidth={2} />
      <ellipse cx={494} cy={498} rx={21} ry={27} fill={N.skin} stroke={N.skinEdge} strokeWidth={2} />
      <Limb pts={[[264, 470], [258, 560], [254, 628]]} w={50} />
      <Limb pts={[[376, 470], [382, 560], [386, 628]]} w={50} />
      <ellipse cx={250} cy={644} rx={30} ry={12} fill={N.skin} stroke={N.skinEdge} strokeWidth={2} />
      <ellipse cx={390} cy={644} rx={30} ry={12} fill={N.skin} stroke={N.skinEdge} strokeWidth={2} />
      <ellipse cx={CX} cy={134} rx={198} ry={124} fill={N.skin} stroke={N.skinEdge} strokeWidth={3} />
    </g>
  );
}

function WidokTyl() {
  const scene = useScene();
  const strona = String(useSceneValue("strona", "prawa")) === "lewa" ? "lewa" : "prawa";
  const rawD = String(useSceneValue("droga", "ruch"));
  const droga = rawD === "dotyk" || rawD === "obie" ? rawD : "ruch";
  const [replay, setReplay] = useState(0);
  const motion = scene.motion > 0;
  const DUR = 2.2;
  const run = useRun(`${strona}|${droga}|${scene.step}|${replay}`, DUR, motion);
  const f = clamp(run.t / DUR, 0, 1);

  const flip = (pts: Pt[]) => (strona === "prawa" ? pts : mirror(pts, CX));
  const other = (pts: Pt[]) => (strona === "prawa" ? mirror(pts, CX) : pts);
  const mot = path(flip(MOT_R));
  const motLeg = path(flip(MOT_R_LEG));
  const sen = path(flip(SEN_R));
  const showMot = droga !== "dotyk";
  const showSen = droga !== "ruch";

  // ruch: kropka biegnie z kory do ręki; druga rusza do nogi, gdy pierwsza mija rozwidlenie w rdzeniu (ta sama prędkość)
  const dFork = mot.L[MOT_R_FORK]!;
  const D = Math.max(mot.total, dFork + motLeg.total);
  const fArm = clamp((f * D) / mot.total, 0, 1);
  const fLeg = clamp((f * D - dFork) / motLeg.total, 0, 1);
  const done = f >= 1;
  const ACTIVE_W = 5;

  const lane = (p: Path, color: string, lit: number) => (
    <>
      <Hit d={`M${sub(p).replace(/ /g, " L")}`} />
      <polyline points={sub(p)} fill="none" stroke={color} strokeWidth={ACTIVE_W} strokeLinecap="round" strokeLinejoin="round" opacity={0.9} />
      {lit > 0 && lit < 1 && (
        <polyline points={sub(p, Math.max(0, lit - 0.22), lit)} fill="none" stroke={N.spike} strokeWidth={ACTIVE_W} strokeLinecap="round" strokeLinejoin="round" opacity={0.7} />
      )}
      {[0.3, 0.62, 0.9].map((a) => (
        <path key={a} d={arrowHead(p, a, 12)} fill={color} stroke={N.ink} strokeWidth={1} />
      ))}
    </>
  );
  const faint = (pts: Pt[]) => <polyline points={sub(path(pts))} fill="none" stroke={B.dim} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" opacity={0.45} />;

  const handX = strona === "prawa" ? 494 : 146;

  return (
    <>
      <BackBody />
      <Label x={14} y={30} anchor="start" size={24} color={B.muted}>widok od tyłu</Label>

      {/* pień mózgu i rdzeń kręgowy */}
      <SvgPart id="skrzyzowanie" anchor={[372, 262]}>
        <path d="M300,222 L340,222 L336,300 L304,300 Z" fill={N.pien} stroke={N.ink} strokeWidth={2} strokeLinejoin="round" />
      </SvgPart>
      <SvgPart id="rdzen-kregowy" anchor={[286, 420]}>
        <rect x={306} y={296} width={28} height={176} rx={12} fill={N.cns} stroke={N.ink} strokeWidth={2} />
      </SvgPart>

      {/* półkule */}
      <SvgPart id="polkula-lewa" anchor={[150, 60]}>
        <Hemisphere pts={HEMI_L} gyri={GYRI_L} />
      </SvgPart>
      <SvgPart id="polkula-prawa" anchor={[490, 60]}>
        <Hemisphere pts={HEMI_R} gyri={GYRI_L.map((g) => mirror(g, CX))} />
      </SvgPart>
      <g pointerEvents="none">
        <Label x={210} y={188} color={N.ink} weight={700} size={26}>lewa</Label>
        <Label x={210} y={214} color={N.ink} size={24}>półkula</Label>
        <Label x={430} y={188} color={N.ink} weight={700} size={26}>prawa</Label>
        <Label x={430} y={214} color={N.ink} size={24}>półkula</Label>
      </g>

      {/* drogi drugiej strony – blado, żeby było widać całe skrzyżowanie */}
      <g pointerEvents="none">
        {showMot && faint(other(MOT_R))}
        {showMot && faint(other(MOT_R_LEG))}
        {showSen && faint(other(SEN_R))}
      </g>

      {showMot && (
        <SvgPart id="droga-ruchowa" anchor={strona === "prawa" ? [470, 362] : [170, 362]}>
          {lane(mot, N.mot, fArm)}
          {lane(motLeg, N.mot, fLeg)}
        </SvgPart>
      )}
      {showSen && (
        <SvgPart id="droga-czuciowa" anchor={strona === "prawa" ? [404, 300] : [236, 300]}>
          {lane(sen, N.sens, f)}
        </SvgPart>
      )}

      {/* ośrodki w korze: skąd rusza rozkaz / dokąd dochodzi dotyk */}
      <g pointerEvents="none">
        {showMot && <circle cx={at(mot, 0)[0]} cy={at(mot, 0)[1]} r={12} fill={N.mot} stroke={N.ink} strokeWidth={2} />}
        {showSen && (
          <circle cx={at(sen, 1)[0]} cy={at(sen, 1)[1]} r={done ? 15 : 12} fill={N.sens} stroke={done ? B.text : N.ink} strokeWidth={done ? 3 : 2} />
        )}
        {/* dotyk na dłoni */}
        {showSen && f < 0.25 && <circle cx={handX} cy={498} r={30 + 30 * f} fill="none" stroke={N.spike} strokeWidth={3} opacity={1 - f * 3} />}
        {/* ruch ręki */}
        {showMot && done && (
          <g stroke={N.mot} strokeWidth={3} fill="none" strokeLinecap="round">
            <path d={strona === "prawa" ? "M526,470 q14,22 0,44 M540,462 q18,30 0,60" : "M114,470 q-14,22 0,44 M100,462 q-18,30 0,60"} />
          </g>
        )}
      </g>

      {/* impulsy */}
      {run.t > 0 && !done && (
        <>
          {showMot && fArm < 1 && <Spike p={at(mot, fArm)} />}
          {showMot && fLeg > 0 && fLeg < 1 && <Spike p={at(motLeg, fLeg)} />}
          {showSen && <Spike p={at(sen, f)} />}
        </>
      )}

      <g pointerEvents="none">
        <Label x={366} y={282} anchor="start" color={B.text}>pień mózgu</Label>
        <Label x={344} y={404} anchor="start" color={B.muted}>rdzeń</Label>
        <Label x={344} y={432} anchor="start" color={B.muted}>kręgowy</Label>
        <Label x={146} y={558} color={strona === "lewa" ? B.text : B.muted} weight={strona === "lewa" ? 700 : undefined}>lewa ręka</Label>
        <Label x={494} y={558} color={strona === "prawa" ? B.text : B.muted} weight={strona === "prawa" ? 700 : undefined}>prawa ręka</Label>
      </g>

      <Btn
        x={424}
        y={588}
        w={212}
        label={run.playing ? "Pauza" : run.t > 0 && run.t < DUR ? "Dalej" : "Wyślij impuls"}
        icon={run.playing ? "pause" : "play"}
        size={24}
        onPress={() => {
          if (!run.playing && run.t >= DUR) setReplay((r) => r + 1);
          else run.toggle();
        }}
      />
    </>
  );
}

/* ═════════════════════════ całe ciało ═════════════════════════ */

const HEAD = { cx: 270, cy: 96, rx: 70, ry: 80 };
const EYE_L: Pt = [248, 124];
const EYE_R: Pt = [292, 124];
const SHOULDER_R: Pt = [348, 222];
/** prawa ręka (po prawej stronie rysunku): 0 – opuszczona, 1 – wyciągnięta po kubek */
function armR(r: number) {
  const e = lerpPt([372, 322], [424, 236], r);
  const w = lerpPt([382, 410], [500, 226], r);
  const h = lerpPt([384, 436], [526, 220], r);
  return { e, w, h };
}
const ARM_L: Pt[] = [[192, 222], [166, 322], [156, 410]];
const HAND_L: Pt = [152, 436];

const CRANIAL = [
  smoothPath([[262, 110], [254, 116], [EYE_L[0] + 2, EYE_L[1] - 6]]),
  smoothPath([[278, 110], [286, 116], [EYE_R[0] - 2, EYE_R[1] - 6]]),
  smoothPath([[256, 104], [226, 118], [214, 146]]),
  smoothPath([[284, 104], [314, 118], [326, 146]]),
];
/** nerw błędny – nerw czaszkowy sięgający do serca, płuc i narządów brzucha */
const VAGUS_PTS: Pt[] = [[262, 146], [252, 196], [254, 240], [266, 270], [280, 300], [292, 334]];
const VAGUS = smoothPath(VAGUS_PTS);
const INTERCOSTAL = [250, 282, 314, 346];
const LEG_NERVE_L: Pt[] = [[266, 372], [248, 404], [238, 450], [232, 530], [228, 628]];
const LEG_NERVE_R = mirror(LEG_NERVE_L, HEAD.cx);
const SENS_EYE: Pt[] = [[EYE_R[0], EYE_R[1] - 8], [308, 104], [302, 82], [282, 72]];

/** nerw do prawej ręki: od rdzenia przez bark wzdłuż ramienia do dłoni; `off` – przesunięcie toru w poprzek */
function armNerve(r: number, off = 0): Pt[] {
  const { e, w, h } = armR(r);
  const o = (p: Pt, dx: number, dy: number): Pt => [p[0] + dx * off, p[1] + dy * off];
  return [o([276, 214], 0, -1), o([316, 214], 0, -1), o(SHOULDER_R, 0.4, -1), o(e, 0.8, -0.4), o(w, 0.6, -0.6), o(h, 0, 0)];
}

const ORGANS = {
  lungL: "M238,214 C214,220 206,262 212,300 C218,322 246,324 258,304 C262,270 260,232 238,214 Z",
  lungR: "M302,214 C326,220 334,262 328,300 C322,322 294,324 282,304 C278,270 280,232 302,214 Z",
  heart: "M290,268 C282,256 266,258 266,272 C266,288 284,298 292,306 C300,298 316,288 316,272 C316,258 298,256 290,268 Z",
  stomach: "M296,322 C320,318 330,334 324,352 C318,368 296,370 286,360 C298,354 304,344 296,322 Z",
  gut: "M236,372 C236,352 304,352 304,372 C304,388 248,384 250,398 C252,410 300,406 300,396",
};
const AUTO_GAZ: Pt[][] = [
  [[276, 236], [298, 196], [300, 150], [EYE_R[0] + 2, EYE_R[1] + 6]],
  [[276, 262], [296, 250], [304, 244]],
  [[276, 280], [286, 282]],
  [[276, 318], [292, 334]],
  [[276, 344], [270, 372]],
];
const AUTO_HAM: Pt[][] = [
  [[262, 146], [252, 196], [254, 236], [244, 248]],
  [[254, 236], [270, 262], [284, 280]],
  [[270, 262], [282, 300], [298, 334]],
  [[282, 300], [270, 360], [268, 372]],
];

type Pokaz = "budowa" | "kierunki" | "droga" | "autonomiczny";
const ETAPY = ["", "1. bodziec i receptor", "2. nerw czuciowy", "3. analiza w OUN", "4. nerw ruchowy", "5. reakcja"];
const CUP: Pt[] = [[548, 70], [548, 96], [548, 128], [548, 156], [546, 184], [526, 200]];

function Cup({ p, tilt }: { p: Pt; tilt: number }) {
  return (
    <g transform={`translate(${p[0]} ${p[1]}) rotate(${tilt})`} pointerEvents="none">
      <path d="M-15,-16 L15,-16 L12,16 Q0,20 -12,16 Z" fill="#e8e4f2" stroke={N.ink} strokeWidth={2} />
      <path d="M15,-8 q12,2 10,12 q-2,8 -12,8" fill="none" stroke="#e8e4f2" strokeWidth={4} />
    </g>
  );
}

function WidokCialo() {
  const scene = useScene();
  const raw = String(useSceneValue("pokaz", "budowa"));
  const pokaz: Pokaz = (["kierunki", "droga", "autonomiczny"] as readonly string[]).includes(raw) ? (raw as Pokaz) : "budowa";
  const etapIn = useSceneValue("etap", 0);
  const etap = pokaz === "droga" ? clamp(Math.round(Number(etapIn) || 0), 0, 5) : 0;
  const gaz = String(useSceneValue("tryb", "gaz")) !== "hamulec";
  const motion = scene.motion > 0;
  const [replay, setReplay] = useState(0);
  const DUR = 1.3;
  const run = useRun(`${pokaz}|${etap}|${scene.step}|${replay}`, DUR, motion, pokaz === "droga");
  const f = clamp(run.t / DUR, 0, 1);
  const fs = smooth(f);

  const reach = pokaz === "droga" ? (etap < 5 ? 0 : fs) : 0;
  const arm = armR(reach);
  const cupP = etap === 0 ? null : lerpPt(CUP[Math.max(0, etap - 1)]!, CUP[etap]!, fs);
  const cupTilt = etap >= 5 ? lerp(-24, 0, fs) : -24 - etap * 6;

  const sensEye = path(SENS_EYE);
  const armMot = path(armNerve(reach, -7));
  const armSen = path(rev(armNerve(reach, 7)));
  const legMot = path(LEG_NERVE_R.map(([x, y]) => [x - 6, y] as Pt));
  const legSen = path(rev(LEG_NERVE_R).map(([x, y]) => [x + 6, y] as Pt));

  const showDirs = pokaz === "kierunki" || pokaz === "droga";
  const nerveCol = showDirs || pokaz === "autonomiczny" ? B.dim : N.nerve;
  const cnsGlow = pokaz === "droga" && etap === 3 ? 0.55 + 0.45 * Math.sin(f * Math.PI) : 0;

  const lane = (p: Path, color: string, opts: { lit?: number; arrows?: number[]; w?: number } = {}) => (
    <>
      <Hit d={`M${sub(p).replace(/ /g, " L")}`} />
      <polyline points={sub(p)} fill="none" stroke={color} strokeWidth={opts.w ?? 4.5} strokeLinecap="round" strokeLinejoin="round" />
      {opts.lit !== undefined && opts.lit > 0 && opts.lit < 1 && (
        <polyline points={sub(p, Math.max(0, opts.lit - 0.3), opts.lit)} fill="none" stroke={N.spike} strokeWidth={opts.w ?? 4.5} strokeLinecap="round" strokeLinejoin="round" opacity={0.7} />
      )}
      {(opts.arrows ?? [0.35, 0.75]).map((a) => (
        <path key={a} d={arrowHead(p, a, 11)} fill={color} stroke={N.ink} strokeWidth={1} />
      ))}
    </>
  );

  const nextEtap = () => {
    const n = etap >= 5 ? 1 : etap + 1;
    if (n === etap) setReplay((r) => r + 1);
    else scene.setValue("etap", n);
  };

  return (
    <>
      {/* ciało */}
      <g pointerEvents="none">
        <Limb pts={[[HEAD.cx, 160], [HEAD.cx, 214]]} w={52} />
        <rect x={184} y={198} width={172} height={226} rx={46} fill={N.skinEdge} />
        <rect x={186} y={200} width={168} height={222} rx={44} fill={N.skin} />
        <Limb pts={ARM_L} w={34} />
        <circle cx={HAND_L[0]} cy={HAND_L[1]} r={19} fill={N.skin} stroke={N.skinEdge} strokeWidth={2} />
        <Limb pts={[[236, 412], [230, 530], [226, 628]]} w={44} />
        <Limb pts={[[304, 412], [310, 530], [314, 628]]} w={44} />
        <ellipse cx={220} cy={644} rx={28} ry={12} fill={N.skin} stroke={N.skinEdge} strokeWidth={2} />
        <ellipse cx={320} cy={644} rx={28} ry={12} fill={N.skin} stroke={N.skinEdge} strokeWidth={2} />
        <ellipse cx={HEAD.cx} cy={HEAD.cy} rx={HEAD.rx} ry={HEAD.ry} fill={N.skin} stroke={N.skinEdge} strokeWidth={3} />
      </g>
      {/* prawa ręka (efektor w przykładzie z kubkiem) */}
      <SvgPart id="miesnie-reki" anchor={[arm.e[0] + 30, arm.e[1] + 6]}>
        <Limb pts={[SHOULDER_R, arm.e, arm.w]} w={34} />
        <circle cx={arm.h[0]} cy={arm.h[1]} r={19} fill={N.skin} stroke={N.skinEdge} strokeWidth={2} />
      </SvgPart>

      {/* narządy wewnętrzne */}
      {pokaz === "autonomiczny" && (
        <>
          <SvgPart id="pluca" anchor={[198, 238]}>
            <path d={ORGANS.lungL} fill="#d98fa0" fillOpacity={0.32} stroke="#d98fa0" strokeWidth={2} />
            <path d={ORGANS.lungR} fill="#d98fa0" fillOpacity={0.32} stroke="#d98fa0" strokeWidth={2} />
          </SvgPart>
          <SvgPart id="narzady-trawienne" anchor={[214, 388]}>
            <path d={ORGANS.stomach} fill="#d9b48f" fillOpacity={0.55} stroke="#d9b48f" strokeWidth={2} />
            <path d={ORGANS.gut} fill="none" stroke="#d9b48f" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
          </SvgPart>
        </>
      )}

      {/* OUN */}
      <SvgPart id="rdzen-kregowy" anchor={[236, 300]}>
        <path d={`M${HEAD.cx},150 L${HEAD.cx},374`} stroke={N.ink} strokeWidth={15} strokeLinecap="round" />
        <path d={`M${HEAD.cx},150 L${HEAD.cx},374`} stroke={N.cns} strokeWidth={11} strokeLinecap="round" />
      </SvgPart>
      <SvgPart id="mozgowie" anchor={[208, 46]}>
        <ellipse cx={HEAD.cx} cy={78} rx={54} ry={42} fill={N.cns} stroke={N.ink} strokeWidth={2} />
        <path d="M232,70 C246,58 258,72 270,62 C282,52 296,70 308,62 M236,92 C250,84 262,96 276,88 C290,80 300,94 306,88" fill="none" stroke={N.ink} strokeOpacity={0.35} strokeWidth={2.2} />
        <path d={`M${HEAD.cx - 9},116 L${HEAD.cx + 9},116 L${HEAD.cx + 6},152 L${HEAD.cx - 6},152 Z`} fill={N.cns} stroke={N.ink} strokeWidth={1.5} />
        {cnsGlow > 0 && <ellipse cx={HEAD.cx} cy={78} rx={58} ry={46} fill="none" stroke={N.spike} strokeWidth={4} opacity={cnsGlow} />}
      </SvgPart>

      {/* oczy (receptory światła) */}
      <SvgPart id="oko" anchor={[EYE_L[0] - 34, EYE_L[1] + 10]}>
        {[EYE_L, EYE_R].map((e, i) => (
          <g key={i}>
            <ellipse cx={e[0]} cy={e[1]} rx={13} ry={9} fill="#e8e4f2" stroke={N.ink} strokeWidth={1.5} />
            <circle cx={e[0]} cy={e[1]} r={pokaz === "autonomiczny" && gaz ? 6.5 : 4} fill={N.ink} />
          </g>
        ))}
        {pokaz === "droga" && etap === 1 && <circle cx={EYE_R[0]} cy={EYE_R[1]} r={18 + 6 * f} fill="none" stroke={N.spike} strokeWidth={3} />}
      </SvgPart>

      {/* obwodowy układ nerwowy */}
      <SvgPart id="nerwy-czaszkowe" anchor={[340, 72]}>
        {[...CRANIAL, VAGUS].map((d, i) => (
          <g key={i}>
            <Hit d={d} />
            <path d={d} fill="none" stroke={nerveCol} strokeWidth={3} strokeLinecap="round" />
          </g>
        ))}
      </SvgPart>
      <SvgPart id="nerwy-rdzeniowe" anchor={[214, 512]}>
        {[smoothPath([[264, 214], [228, 214], [198, 228], [172, 322], [160, 410], [HAND_L[0], HAND_L[1] - 6]]), smoothPath(armNerve(reach))].map((d, i) => (
          <g key={i}>
            <Hit d={d} />
            <path d={d} fill="none" stroke={nerveCol} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
        {INTERCOSTAL.map((y) => (
          <g key={y}>
            <path d={`M264,${y} C240,${y + 2} 214,${y + 10} 200,${y + 22}`} fill="none" stroke={nerveCol} strokeWidth={2.5} strokeLinecap="round" />
            <path d={`M276,${y} C300,${y + 2} 326,${y + 10} 340,${y + 22}`} fill="none" stroke={nerveCol} strokeWidth={2.5} strokeLinecap="round" />
          </g>
        ))}
        {[LEG_NERVE_L, LEG_NERVE_R].map((pts, i) => (
          <g key={i}>
            <Hit d={smoothPath(pts)} />
            <path d={smoothPath(pts)} fill="none" stroke={nerveCol} strokeWidth={3} strokeLinecap="round" />
          </g>
        ))}
      </SvgPart>

      {/* kierunek impulsów: czuciowy do OUN, ruchowy od OUN */}
      {showDirs && (
        <>
          <SvgPart id="nerw-czuciowy" anchor={pokaz === "kierunki" ? [430, 480] : [334, 92]}>
            {(pokaz === "kierunki" || etap >= 2) && lane(sensEye, N.sens, { arrows: [0.55], lit: pokaz === "droga" && etap === 2 ? f : undefined })}
            {pokaz === "kierunki" && lane(armSen, N.sens)}
            {pokaz === "kierunki" && lane(legSen, N.sens, { arrows: [0.4, 0.8] })}
          </SvgPart>
          <SvgPart id="nerw-ruchowy" anchor={pokaz === "kierunki" ? [400, 360] : [400, 360]}>
            {pokaz === "kierunki" && lane(armMot, N.mot)}
            {pokaz === "kierunki" && lane(legMot, N.mot, { arrows: [0.4, 0.8] })}
            {pokaz === "droga" && etap >= 4 && lane(armMot, N.mot, { arrows: [0.5, 0.85], lit: etap === 4 ? clamp((f - 0.35) / 0.65, 0, 1) : undefined })}
          </SvgPart>
        </>
      )}

      {/* nerwy autonomiczne */}
      {pokaz === "autonomiczny" && (
        <SvgPart id="nerwy-autonomiczne" anchor={[214, 168]}>
          {(gaz ? AUTO_HAM : AUTO_GAZ).map((p, i) => (
            <path key={`f${i}`} d={smoothPath(p)} fill="none" stroke={B.dim} strokeWidth={2.5} strokeDasharray="6 6" opacity={0.6} />
          ))}
          {(gaz ? AUTO_GAZ : AUTO_HAM).map((p, i) => (
            <g key={i}>
              <Hit d={smoothPath(p)} />
              <path d={smoothPath(p)} fill="none" stroke={N.auto} strokeWidth={3.5} strokeLinecap="round" />
            </g>
          ))}
        </SvgPart>
      )}
      {pokaz === "autonomiczny" && (
        <SvgPart id="serce" anchor={[300, 250]}>
          <path d={ORGANS.heart} fill="#e0505f" fillOpacity={0.85} stroke={N.ink} strokeWidth={2} />
        </SvgPart>
      )}

      {/* przykład: spadający kubek */}
      {pokaz === "droga" && cupP && (
        <>
          {etap === 1 && (
            <line x1={cupP[0] - 18} y1={cupP[1]} x2={EYE_R[0] + 16} y2={EYE_R[1]} stroke={B.sun} strokeWidth={3} strokeDasharray="8 8" opacity={0.85} pointerEvents="none" />
          )}
          {etap < 5 && (
            <g stroke={B.muted} strokeWidth={2} strokeLinecap="round" pointerEvents="none" opacity={0.7}>
              <line x1={cupP[0] - 8} y1={cupP[1] - 30} x2={cupP[0] - 8} y2={cupP[1] - 48} />
              <line x1={cupP[0] + 8} y1={cupP[1] - 30} x2={cupP[0] + 8} y2={cupP[1] - 44} />
            </g>
          )}
          <Cup p={cupP} tilt={cupTilt} />
          {etap === 3 && (
            <g pointerEvents="none">
              <rect x={352} y={22} width={196} height={50} rx={25} fill="#0f0e22" stroke={N.spike} strokeWidth={2} />
              <path d="M360,62 L344,80 L376,66" fill="#0f0e22" stroke={N.spike} strokeWidth={2} strokeLinejoin="round" />
              <Label x={450} y={56} color={N.spike} weight={700}>„kubek spada!”</Label>
            </g>
          )}
          {etap === 5 && f >= 1 && <Label x={532} y={290} color={B.text} weight={700}>złapany!</Label>}
        </>
      )}
      {pokaz === "droga" && etap === 2 && run.t > 0 && f < 1 && <Spike p={at(sensEye, f)} r={7} />}
      {pokaz === "droga" && etap === 4 && run.t > 0 && f < 1 && (
        <Spike p={f < 0.35 ? at(path([[270, 84], [270, 150], [272, 210]]), f / 0.35) : at(armMot, (f - 0.35) / 0.65)} r={7} />
      )}

      {/* podpisy */}
      {pokaz === "budowa" && (
        <g pointerEvents="none">
          <Label x={196} y={66} anchor="end" color={B.text}>mózgowie</Label>
          <line x1={180} y1={292} x2={262} y2={292} stroke={B.muted} strokeWidth={1.5} />
          <Label x={176} y={290} anchor="end" color={B.text}>rdzeń</Label>
          <Label x={176} y={318} anchor="end" color={B.text}>kręgowy</Label>
          <Label x={350} y={112} anchor="start" color={B.text}>nerwy czaszkowe</Label>
          <Label x={350} y={140} anchor="start" size={22} color={B.muted}>12 par</Label>
          <Label x={414} y={262} anchor="start" color={B.text}>nerwy rdzeniowe</Label>
          <Label x={414} y={290} anchor="start" size={22} color={B.muted}>31 par</Label>
          <rect x={398} y={560} width={24} height={14} rx={7} fill={N.cns} />
          <Label x={432} y={575} anchor="start" color={B.text}>ośrodkowy (OUN)</Label>
          <rect x={398} y={600} width={24} height={6} rx={3} fill={N.nerve} />
          <Label x={432} y={612} anchor="start" color={B.text}>obwodowy</Label>
        </g>
      )}
      {pokaz === "kierunki" && (
        <g pointerEvents="none">
          <path d="M370,566 h34" stroke={N.sens} strokeWidth={5} strokeLinecap="round" />
          <Label x={412} y={575} anchor="start" color={B.text}>czuciowy: do OUN</Label>
          <path d="M370,610 h34" stroke={N.mot} strokeWidth={5} strokeLinecap="round" />
          <Label x={412} y={619} anchor="start" color={B.text}>ruchowy: od OUN</Label>
        </g>
      )}
      {pokaz === "autonomiczny" && (
        <g pointerEvents="none">
          <Label x={632} y={34} anchor="end" color={B.text} weight={700}>{gaz ? "„gaz” – mobilizacja" : "„hamulec” – odpoczynek"}</Label>
          {(
            [
              { y: 130, org: "źrenice", st: gaz ? "szersze" : null, to: [EYE_R[0] + 14, EYE_R[1]] as Pt },
              { y: 214, org: "oddech", st: gaz ? "głębszy" : "spokojniejszy", to: [324, 234] as Pt },
              { y: 296, org: "serce", st: gaz ? "bije szybciej" : "zwalnia", to: [314, 280] as Pt },
              { y: 378, org: "trawienie", st: gaz ? "zwalnia" : "pełną parą", to: [324, 346] as Pt },
            ] as const
          ).map((c) =>
            c.st ? (
              <g key={c.org}>
                <line x1={430} y1={c.y - 8} x2={c.to[0]} y2={c.to[1]} stroke={B.muted} strokeWidth={1.4} />
                <Label x={436} y={c.y - 12} anchor="start" size={24} color={B.muted}>{c.org}</Label>
                <Label x={436} y={c.y + 16} anchor="start" size={26} color={B.text} weight={700}>{c.st}</Label>
              </g>
            ) : null,
          )}
          <Label x={632} y={640} anchor="end" size={24} color={B.muted}>niezależnie od woli</Label>
        </g>
      )}
      {pokaz === "droga" && (
        <>
          <Label x={632} y={572} anchor="end" color={B.text} weight={700}>{ETAPY[etap] || "spadający kubek"}</Label>
          <Btn x={432} y={588} w={200} label={etap === 0 ? "Start" : etap >= 5 ? "Od nowa" : "Dalej"} icon={etap >= 5 ? "play" : "next"} size={24} onPress={nextEtap} />
        </>
      )}
    </>
  );
}

/* ═════════════════════════ scena ═════════════════════════ */

export default function Mozgowie() {
  const raw = String(useSceneValue("widok", "bok"));
  const widok = raw === "tyl" || raw === "cialo" ? raw : "bok";
  const label =
    widok === "bok"
      ? "Mózgowie i rdzeń kręgowy z boku: płaty kory mózgowej, móżdżek, pień mózgu, rdzeń kręgowy i ich osłony."
      : widok === "tyl"
        ? "Postać od tyłu: lewa półkula steruje prawą stroną ciała, drogi nerwowe krzyżują się w pniu mózgu."
        : "Układ nerwowy w całym ciele: ośrodkowy (mózgowie i rdzeń kręgowy) i obwodowy (nerwy).";
  return (
    <SvgStage viewBox={`0 0 ${BOX.w} ${BOX.h}`} role="img" aria-label={label} style={{ fontFamily: FONT }}>
      {widok === "bok" && <WidokBok />}
      {widok === "tyl" && <WidokTyl />}
      {widok === "cialo" && <WidokCialo />}
    </SvgStage>
  );
}
