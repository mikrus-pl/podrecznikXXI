/**
 * Płaziniec i nicień – dwa plany budowy (2D, SVG): wypławek biały widziany z góry i glista ludzka widziana z boku,
 * każde zwierzę z przekrojem poprzecznym ciała (miejsce przekroju – przerywana kreska na zwierzęciu).
 *   wypławek – ciało płaskie jak listek, przód z dwiema plamkami ocznymi, rozgałęzione jelito (trzy główne odnogi)
 *              prześwitujące przez ciało, JEDEN otwór – gębowy, na spodzie ciała w połowie długości; w przekroju:
 *              cienkie, płaskie ciało bez wolnej przestrzeni w środku, przekroje odgałęzień jelita, rzęski na spodzie;
 *   glista   – ciało obłe, zwężone na końcach, gładkie; prosty przewód pokarmowy od otworu gębowego (przód) do odbytu
 *              (tuż przed końcem ciała, po stronie brzusznej); w przekroju: oskórek, pod nim mięśnie podłużne, płyn
 *              wypełniający wnętrze i jelito pośrodku.
 * Przycisk „Nakarm” (start / pauza / dalej / jeszcze raz) pokazuje drogę pokarmu: u wypławka porcja wchodzi otworem
 * gębowym, jelito rozprowadza ją po ciele, a resztki wracają tym samym otworem – następna porcja czeka; u glisty
 * porcje idą jedna za drugą w jedną stronę i resztki wychodzą odbytem. Licznik liczy przyjęte porcje z przebiegu
 * animacji. Tempo jest umowne. Rysunki schematyczne, zwierzęta nie w skali (wypławek 1–2 cm, glista 15–35 cm –
 * na rysunku skrócona i pogrubiona). Przy ograniczeniu ruchu – od razu stan końcowy.
 *
 * Elementy (id → YAML `parts`):
 *   wypławek: "cialo-plazinca", "plamki-oczne", "jelito-plazinca", "otwor-plazinca", "rzeski"
 *   glista:   "cialo-nicienia", "oskorek", "miesnie-podluzne", "plyn", "jelito-nicienia", "otwor-gebowy", "odbyt"
 * Stan (`controls` / `state` / `params`):
 *   zwierze  ("oba")  – "oba" | "wyplawek" | "glista" (jedno zwierzę – większy rysunek),
 *   pokarm   (true)   – przycisk „Nakarm” i licznik porcji,
 *   symetria (false)  – oś symetrii dwubocznej na wypławku,
 *   koniec   (false)  – stan końcowy karmienia bez animacji (dla kroków przewodnika).
 * Rysunki są drobne, więc scena nie podaje kotwic znaczników – osadzaj z `markers: false`.
 *
 * zespół: B6a
 */
import type { ReactElement } from "react";
import { SvgPart, SvgStage, seeded, smooth, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, lerp, mix } from "./svg-wspolne";
import { Guzik, napisGuzika, usePlay } from "./kosc-laboratorium-wspolne";
import { Podpis, Txt, Z, dlugosc, gladka, lamana, naLinii, odmiana, probki, wstega, type Pt } from "./plazince-i-nicienie-budowa-wspolne";

type Tryb = "oba" | "wyplawek" | "glista";

/** czas całego karmienia (s) */
const T = 10;

/* ═══════════════════════════ wypławek (z góry; przód po lewej) ═══════════════════════════ */

/** górny brzeg ciała (prawa strona zwierzęcia); dolny – lustro */
const WYP_GORA: Pt[] = [
  [3, 0],
  [2, -9],
  [5, -18],
  [12, -23],
  [22, -21],
  [33, -18],
  [62, -21],
  [112, -28],
  [180, -34],
  [248, -32],
  [298, -22],
  [328, -10],
  [342, 0],
];
const WYP_KONTUR = gladka([...WYP_GORA, ...WYP_GORA.slice(1, -1).reverse().map(([x, y]) => [x, -y] as Pt)], true);

/** półszerokość ciała w miejscu x */
function wypPol(x: number): number {
  for (let i = 1; i < WYP_GORA.length; i++) {
    const a = WYP_GORA[i - 1]!;
    const b = WYP_GORA[i]!;
    if (x <= b[0]) return -lerp(a[1], b[1], clamp((x - a[0]) / (b[0] - a[0] || 1), 0, 1));
  }
  return 0;
}

/** otwór gębowy (na spodzie ciała) i miejsce, w którym gardziel łączy się z jelitem */
const WYP_OTWOR: Pt = [204, 0];
const WYP_WEZEL: Pt = [148, 0];
const WYP_PRZOD: Pt[] = [WYP_WEZEL, [100, 0], [36, 0]];
/** tylna odnoga (górna na rysunku); druga – lustro */
const WYP_TYL: Pt[] = [WYP_WEZEL, [158, -9], [178, -12], [215, -12], [262, -10], [300, -7], [320, -4]];
const lustroY = (pts: Pt[]) => pts.map(([x, y]) => [x, -y] as Pt);

/** boczne odgałęzienie jelita: od pnia (x, y0) do brzegu ciała; rozwidlone na końcu */
function odgalezienie(x: number, y0: number, strona: 1 | -1, skos: number): { glowne: Pt[]; boczne: Pt[] } {
  const y1 = strona * (wypPol(x + skos) - 6.5);
  const ym = lerp(y0, y1, 0.55);
  return {
    glowne: [
      [x, y0],
      [x + skos * 0.45, ym],
      [x + skos - 4.5, y1],
    ],
    boczne: [
      [x + skos * 0.45, ym],
      [x + skos + 5, lerp(y0, y1, 0.93)],
    ],
  };
}

const WYP_ODG: { glowne: Pt[]; boczne: Pt[]; pien: Pt[] }[] = (() => {
  const out: { glowne: Pt[]; boczne: Pt[]; pien: Pt[] }[] = [];
  // przednia odnoga: odgałęzienia w obie strony, lekko ku przodowi
  for (const x of [46, 62, 79, 96, 113, 130]) {
    for (const s of [-1, 1] as const) out.push({ ...odgalezienie(x, 0, s, -5), pien: [WYP_WEZEL, [x, 0]] });
  }
  // tylne odnogi: odgałęzienia na zewnątrz, lekko ku tyłowi
  for (const x of [166, 184, 202, 220, 238, 256, 274, 292, 308]) {
    for (const s of [-1, 1] as const) {
      const pien = (s === -1 ? WYP_TYL : lustroY(WYP_TYL)).filter((p) => p[0] < x);
      const yPnia = s * Math.abs(naX(WYP_TYL, x));
      out.push({ ...odgalezienie(x, yPnia, s, 5), pien: [...pien, [x, yPnia]] });
    }
  }
  return out;
})();

/** y łamanej w miejscu x (łamana rosnąca w x) */
function naX(pts: Pt[], x: number): number {
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1]!;
    const b = pts[i]!;
    if (x <= b[0]) return lerp(a[1], b[1], clamp((x - a[0]) / (b[0] - a[0] || 1), 0, 1));
  }
  return pts[pts.length - 1]![1];
}

/** drogi kropek pokarmu: otwór gębowy → gardziel → pień → koniec odgałęzienia */
const WYP_DROGI: Pt[][] = [1, 4, 7, 10, 12, 15, 19, 22, 24, 27, 28].map((i) => {
  const o = WYP_ODG[i % WYP_ODG.length]!;
  const koniec = naLinii(o.glowne, 0.82);
  return [WYP_OTWOR, ...o.pien, o.glowne[1]!, koniec];
});
/** skąd przychodzi pokarm i dokąd trafiają resztki (poza ciałem; otwór leży na spodzie ciała) */
const WYP_START: Pt = [176, 62];
const WYP_META: Pt = [236, 62];

function Wyplawek({ k, on, symetria, podpisy }: { k: number; on: (id: string) => boolean; symetria: boolean; podpisy: boolean }) {
  const fs = 23 / k;
  const kolorJelita = on("jelito-plazinca") ? B.accent : Z.jelito;
  return (
    <>
      <SvgPart id="cialo-plazinca">
        <path d={WYP_KONTUR} fill={Z.cialo} fillOpacity={0.6} stroke={on("cialo-plazinca") ? B.accent : Z.linia} strokeWidth={(on("cialo-plazinca") ? 3.4 : 2) / Math.sqrt(k)} strokeLinejoin="round" />
      </SvgPart>

      <SvgPart id="jelito-plazinca">
        <g fill="none" stroke={kolorJelita} strokeLinecap="round" strokeLinejoin="round" opacity={0.92}>
          {WYP_ODG.map((o, i) => (
            <g key={i} strokeWidth={3.3}>
              <path d={gladka(o.glowne)} />
              <path d={lamana(o.boczne)} strokeWidth={2.8} />
            </g>
          ))}
          <path d={lamana(WYP_PRZOD)} strokeWidth={6.5} />
          <path d={gladka(WYP_TYL)} strokeWidth={6} />
          <path d={gladka(lustroY(WYP_TYL))} strokeWidth={6} />
        </g>
      </SvgPart>

      {/* gardziel i jedyny otwór (na spodzie ciała) */}
      <SvgPart id="otwor-plazinca">
        <line x1={WYP_WEZEL[0] + 5} y1={0} x2={WYP_OTWOR[0] - 4} y2={0} stroke={on("otwor-plazinca") ? B.accent : "#e2d2b4"} strokeWidth={8.5} strokeLinecap="round" />
        <line x1={WYP_WEZEL[0] + 8} y1={0} x2={WYP_OTWOR[0] - 6} y2={0} stroke={Z.jelitoCiemne} strokeWidth={2.6} strokeLinecap="round" opacity={0.7} />
        <circle cx={WYP_OTWOR[0]} cy={0} r={6.2} fill="#1a1820" stroke={on("otwor-plazinca") ? B.accent : "#f0e6d0"} strokeWidth={2.6} />
        {podpisy && (
          <Podpis x={WYP_OTWOR[0] + 18} y={-48} to={[WYP_OTWOR[0] + 2, -7]} size={fs} anchor="middle" color={on("otwor-plazinca") ? B.accent : B.text}>
            jedyny otwór
          </Podpis>
        )}
      </SvgPart>

      <SvgPart id="plamki-oczne">
        <circle cx={19} cy={0} r={13} fill="transparent" />
        {[-5.2, 5.2].map((y) => (
          <g key={y}>
            <circle cx={18.4} cy={y} r={3.5} fill="#f4efe2" opacity={0.55} />
            <circle cx={19.4} cy={y} r={2.5} fill={on("plamki-oczne") ? B.accent : Z.oko} />
          </g>
        ))}
      </SvgPart>

      {symetria && (
        <g pointerEvents="none">
          <line x1={-12} y1={0} x2={356} y2={0} stroke={B.accent} strokeWidth={2.4 / Math.sqrt(k)} strokeDasharray="9 7" />
          <Txt x={346} y={-40} size={fs} color={B.accent} anchor="end">
            prawa połowa
          </Txt>
          <Txt x={346} y={40 + fs * 0.7} size={fs} color={B.accent} anchor="end">
            lewa połowa
          </Txt>
        </g>
      )}
    </>
  );
}

/** przekrój poprzeczny wypławka (środek w 0,0; spód ciała u dołu) */
function PrzekrojWyplawka({ k, on, podpisy }: { k: number; on: (id: string) => boolean; podpisy: boolean }) {
  const rz = on("rzeski");
  const fs = 23 / k;
  const spod = (x: number) => 14 - 4.2 * Math.pow(Math.abs(x) / 100, 3);
  return (
    <>
      <SvgPart id="cialo-plazinca">
        <path
          d="M-100,3 C-100,-7 -62,-16 0,-17 C62,-16 100,-7 100,3 C96,11 60,14 0,14 C-60,14 -96,11 -100,3 Z"
          fill={Z.cialo}
          fillOpacity={0.6}
          stroke={on("cialo-plazinca") ? B.accent : Z.linia}
          strokeWidth={(on("cialo-plazinca") ? 3.2 : 2) / Math.sqrt(k)}
        />
      </SvgPart>
      <SvgPart id="jelito-plazinca">
        {(
          [
            [0, -2, 10.5, 6.6],
            [-27, -1.5, 8.6, 5.6],
            [27, -1.5, 8.6, 5.6],
            [-52, -0.5, 7.4, 4.8],
            [52, -0.5, 7.4, 4.8],
            [-74, 1.5, 5.6, 3.6],
            [74, 1.5, 5.6, 3.6],
          ] as const
        ).map(([x, y, rx, ry], i) => (
          <g key={i}>
            <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={on("jelito-plazinca") ? B.accent : Z.jelito} />
            <ellipse cx={x} cy={y} rx={rx * 0.52} ry={ry * 0.42} fill={Z.jelitoCiemne} opacity={0.85} />
          </g>
        ))}
        {podpisy && (
          <Podpis x={12} y={-27} to={[27, -6.5]} size={fs} color={on("jelito-plazinca") ? B.accent : B.text}>
            odgałęzienia jelita
          </Podpis>
        )}
      </SvgPart>
      <SvgPart id="rzeski">
        <rect x={-96} y={11} width={192} height={12} fill="transparent" />
        {Array.from({ length: 45 }, (_, i) => {
          const x = -88 + i * 4;
          return <line key={i} x1={x} y1={spod(x) - 0.5} x2={x - 1.6} y2={spod(x) + 5.4} stroke={rz ? B.accent : "#e6e2d6"} strokeWidth={(rz ? 1.5 : 1.05) / Math.sqrt(k)} strokeLinecap="round" />;
        })}
        {podpisy && (
          <Podpis x={-30} y={32} to={[-45, 19.5]} size={fs} color={rz ? B.accent : B.text}>
            rzęski na spodzie ciała
          </Podpis>
        )}
      </SvgPart>
    </>
  );
}

/* ═══════════════════════════ glista (z boku; przód po lewej) ═══════════════════════════ */

const GLI_L = 330;
const gliOs = (s: number): Pt => [GLI_L * s, 40 * Math.sin(2 * Math.PI * 1.05 * s + 0.35)];
/** półgrubość: ciało zwężone na obu końcach */
const gliPol = (s: number) => Math.max(1.3, 8.8 * Math.min(1, Math.pow((s + 0.012) / 0.085, 0.55), Math.pow((1 - s) / 0.11, 0.7)));
const GLI_OS = probki(gliOs, 90);
const GLI = wstega(GLI_OS, gliPol);
/** odbyt: tuż przed końcem ciała, po stronie brzusznej (dolny brzeg wstęgi) */
const GLI_S_ODBYT = 0.95;
const GLI_ODBYT: Pt = GLI.dol[Math.round(GLI_S_ODBYT * 90)]!;
const GLI_GEBA: Pt = GLI_OS[0]!;
/** przewód pokarmowy: wzdłuż osi, na końcu skręca do odbytu */
const GLI_JELITO: Pt[] = [...GLI_OS.slice(0, Math.round(0.9 * 90)), GLI_ODBYT];
/** pokarm przed otworem gębowym i resztki za odbytem */
const GLI_START: Pt = [GLI_GEBA[0] - 26, GLI_GEBA[1] - 12];
const GLI_META: Pt = [GLI_ODBYT[0] + 6, GLI_ODBYT[1] + 30];
const GLI_TOR: Pt[] = [GLI_START, ...GLI_JELITO, GLI_META];
const GLI_F_WEJSCIE = dlugosc([GLI_START, GLI_GEBA]) / dlugosc(GLI_TOR);
const GLI_F_WYJSCIE = 1 - dlugosc([GLI_ODBYT, GLI_META]) / dlugosc(GLI_TOR);
/** początki kolejnych porcji (s) i czas przejścia całej drogi */
const GLI_PORCJE = [0, 2.4, 4.8, 7.2];
const GLI_PRZEJSCIE = 5.6;

function Glista({ k, on, podpisy }: { k: number; on: (id: string) => boolean; podpisy: boolean }) {
  const fs = 23 / k;
  const osk = on("oskorek");
  const cialo = on("cialo-nicienia");
  return (
    <>
      <SvgPart id="cialo-nicienia">
        <path d={GLI.d} fill={Z.cialo} fillOpacity={0.5} stroke={cialo ? B.accent : "none"} strokeWidth={3 / Math.sqrt(k)} strokeLinejoin="round" />
      </SvgPart>
      {/* oskórek – gładka, ciągła powłoka całego ciała */}
      <SvgPart id="oskorek">
        <path d={GLI.d} fill="none" stroke={osk ? B.accent : Z.oskorek} strokeWidth={(osk ? 3.6 : 2.6) / Math.sqrt(k)} strokeLinejoin="round" />
      </SvgPart>
      <SvgPart id="jelito-nicienia">
        <path d={lamana(GLI_JELITO)} fill="none" stroke={on("jelito-nicienia") ? B.accent : Z.jelito} strokeWidth={5.4} strokeLinecap="round" strokeLinejoin="round" opacity={0.95} />
      </SvgPart>
      <SvgPart id="otwor-gebowy">
        <circle cx={GLI_GEBA[0]} cy={GLI_GEBA[1]} r={13} fill="transparent" />
        <circle cx={GLI_GEBA[0] + 1.5} cy={GLI_GEBA[1]} r={3.1} fill="#1a1820" stroke={on("otwor-gebowy") ? B.accent : "#f0e6d0"} strokeWidth={1.8} />
        {podpisy && (
          <Podpis x={GLI_GEBA[0] - 16} y={GLI_GEBA[1] + 62} to={[GLI_GEBA[0] + 1, GLI_GEBA[1] + 8]} size={fs} anchor="start" color={on("otwor-gebowy") ? B.accent : B.text}>
            otwór gębowy
          </Podpis>
        )}
      </SvgPart>
      <SvgPart id="odbyt">
        <circle cx={GLI_ODBYT[0]} cy={GLI_ODBYT[1]} r={13} fill="transparent" />
        <circle cx={GLI_ODBYT[0]} cy={GLI_ODBYT[1]} r={3.1} fill="#1a1820" stroke={on("odbyt") ? B.accent : "#f0e6d0"} strokeWidth={1.8} />
        {podpisy && (
          <Podpis x={GLI_ODBYT[0] - 60} y={GLI_ODBYT[1] + 50} to={[GLI_ODBYT[0] - 3, GLI_ODBYT[1] + 7]} size={fs} anchor="end" color={on("odbyt") ? B.accent : B.text}>
            odbyt
          </Podpis>
        )}
      </SvgPart>
    </>
  );
}

/** przekrój poprzeczny glisty (środek w 0,0; promień 62) */
function PrzekrojGlisty({ k, on, podpisy }: { k: number; on: (id: string) => boolean; podpisy: boolean }) {
  const fs = 23 / k;
  const kat = (deg: number, r: number): Pt => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)];
  return (
    <>
      <SvgPart id="plyn">
        <circle r={39.5} fill={Z.woda} fillOpacity={on("plyn") ? 0.55 : 0.3} stroke={on("plyn") ? B.accent : "none"} strokeWidth={2.6 / Math.sqrt(k)} />
        {podpisy && (
          <Podpis x={-78} y={34} to={[-24, 20]} size={fs} anchor="end" color={on("plyn") ? B.accent : B.text}>
            płyn
          </Podpis>
        )}
      </SvgPart>
      <SvgPart id="miesnie-podluzne">
        <circle r={47} fill="none" stroke={on("miesnie-podluzne") ? B.accent : Z.miesien} strokeWidth={15} opacity={0.9} />
        {/* komórki mięśniowe przecięte w poprzek i cztery pasma bez mięśni (grzbietowe, brzuszne, dwa boczne) */}
        {Array.from({ length: 36 }, (_, i) => {
          const a = kat(i * 10 + 5, 40.5);
          const b = kat(i * 10 + 5, 53.5);
          return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#3a2228" strokeWidth={1.1} opacity={0.7} />;
        })}
        {[0, 90, 180, 270].map((deg) => {
          const a = kat(deg, 39);
          const b = kat(deg, 55);
          return <line key={deg} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="#262431" strokeWidth={deg % 180 ? 5 : 8} />;
        })}
        {podpisy && (
          <Podpis x={-78} y={-14} to={[-44, -17]} size={fs} anchor="end" color={on("miesnie-podluzne") ? B.accent : B.text}>
            mięśnie podłużne
          </Podpis>
        )}
      </SvgPart>
      <SvgPart id="oskorek">
        <circle r={58.5} fill="none" stroke={on("oskorek") ? B.accent : Z.oskorek} strokeWidth={7} />
        {podpisy && (
          <Podpis x={78} y={-14} to={[56, -17]} size={fs} color={on("oskorek") ? B.accent : B.text}>
            oskórek
          </Podpis>
        )}
      </SvgPart>
      <SvgPart id="jelito-nicienia">
        <ellipse rx={17} ry={11.5} fill={on("jelito-nicienia") ? B.accent : Z.jelito} />
        <ellipse rx={9.5} ry={4.4} fill={Z.jelitoCiemne} opacity={0.9} />
        {podpisy && (
          <Podpis x={78} y={34} to={[13, 5]} size={fs} color={on("jelito-nicienia") ? B.accent : B.text}>
            jelito
          </Podpis>
        )}
      </SvgPart>
    </>
  );
}

/* ═══════════════════════════ pokarm ═══════════════════════════ */

const ROZRZUT: Pt[] = (() => {
  const rnd = seeded(7);
  return Array.from({ length: 12 }, () => [(rnd() - 0.5) * 22, (rnd() - 0.5) * 16] as Pt);
})();

function Kropka({ p, r, resztki, opacity = 1 }: { p: Pt; r: number; resztki: number; opacity?: number }) {
  return <circle cx={p[0]} cy={p[1]} r={r} fill={mix(Z.pokarm, Z.resztki, resztki)} stroke="#1a1820" strokeWidth={0.8} opacity={opacity} />;
}

/** pokarm w wypławku w chwili t: jedna porcja wchodzi i wraca tym samym otworem; druga czeka */
function PokarmWyplawka({ t }: { t: number }): ReactElement {
  const out: ReactElement[] = [];
  WYP_DROGI.forEach((droga, i) => {
    const op = ROZRZUT[i]!;
    const start: Pt = [WYP_START[0] + op[0], WYP_START[1] + op[1]];
    const meta: Pt = [WYP_META[0] + op[0], WYP_META[1] + op[1]];
    const d = 0.05 * i;
    let p: Pt;
    let res = 0;
    let r = 3.5;
    if (t < 1.1 + d) p = naLinii([start, WYP_OTWOR], smooth((t - d) / 1.1));
    else if (t < 3.5) p = naLinii(droga, smooth((t - 1.1 - d) / (2.4 - d)));
    else if (t < 6.1) {
      p = droga[droga.length - 1]!;
      res = smooth((t - 3.5) / 2.6);
      r = lerp(3.5, 2.6, res);
    } else if (t < 8.5) {
      p = naLinii(droga, 1 - smooth((t - 6.1 - d * 0.6) / (2.4 - d * 0.6)));
      res = 1;
      r = 2.6;
    } else {
      p = naLinii([WYP_OTWOR, meta], smooth((t - 8.5 - d * 0.6) / 0.9));
      res = 1;
      r = 2.6;
    }
    out.push(<Kropka key={i} p={p} r={r} resztki={res} />);
  });
  // następna porcja: podpływa i czeka przed otworem, aż jelito się opróżni
  const czeka = clamp((t - 1.6) / 0.8, 0, 1);
  if (czeka > 0) {
    ROZRZUT.slice(0, 9).forEach((op, i) => {
      const stoi: Pt = [WYP_START[0] + op[0] * 0.9, WYP_START[1] + op[1] * 0.9];
      const p = t > 9.5 ? naLinii([stoi, WYP_OTWOR], smooth((t - 9.5 - 0.03 * i) / 0.5) * 0.55) : stoi;
      out.push(<Kropka key={`n${i}`} p={p} r={3.5} resztki={0} opacity={czeka} />);
    });
  }
  return <g pointerEvents="none">{out}</g>;
}

/** pokarm w gliście w chwili t: porcje jedna za drugą, w jedną stronę */
function PokarmGlisty({ t }: { t: number }): ReactElement {
  const out: ReactElement[] = [];
  GLI_PORCJE.forEach((t0, j) => {
    for (let i = 0; i < 5; i++) {
      const f = (t - t0 - 0.11 * i) / GLI_PRZEJSCIE;
      if (f <= 0) continue;
      const op = ROZRZUT[(j * 5 + i) % ROZRZUT.length]!;
      if (f >= 1) {
        out.push(<Kropka key={`${j}-${i}`} p={[GLI_META[0] + op[0] * 0.7, GLI_META[1] + op[1] * 0.5]} r={2.6} resztki={1} />);
        continue;
      }
      const res = smooth((f - 0.2) / 0.6);
      out.push(<Kropka key={`${j}-${i}`} p={naLinii(GLI_TOR, f)} r={lerp(3.5, 2.6, res)} resztki={res} />);
    }
  });
  return <g pointerEvents="none">{out}</g>;
}

/** ile porcji zwierzę przyjęło do chwili t (porcja liczy się, gdy minie otwór gębowy) */
function przyjeteGlisty(t: number): number {
  return GLI_PORCJE.filter((t0) => t - t0 >= GLI_F_WEJSCIE * GLI_PRZEJSCIE).length;
}
const przyjeteWyplawka = (t: number) => (t >= 1.1 ? 1 : 0);

/* ═══════════════════════════ scena ═══════════════════════════ */

const TRYBY: Tryb[] = ["oba", "wyplawek", "glista"];
const TYLKO_W = ["cialo-plazinca", "plamki-oczne", "jelito-plazinca", "otwor-plazinca", "rzeski"];
const TYLKO_G = ["cialo-nicienia", "oskorek", "miesnie-podluzne", "plyn", "jelito-nicienia", "otwor-gebowy", "odbyt"];

function Tytul({ x, y, nazwa, reszta }: { x: number; y: number; nazwa: string; reszta: string }) {
  return (
    <text x={x} y={y} fontSize={23} fontFamily={FONT} fill={B.muted} pointerEvents="none">
      <tspan fill={B.text} fontWeight={700}>
        {nazwa}
      </tspan>
      <tspan fill={B.muted}>{reszta}</tspan>
    </text>
  );
}

export default function PlazinceINicienieBudowa() {
  const scene = useScene();
  const raw = String(useSceneValue("zwierze", "oba")) as Tryb;
  const pokarm = useSceneValue<boolean>("pokarm", true) !== false;
  const symetria = !!useSceneValue("symetria", false);
  const koniec = !!useSceneValue("koniec", false);

  let tryb: Tryb = TRYBY.includes(raw) ? raw : "oba";
  // element wybrany w „Odkrywaj” należy do zwierzęcia, którego teraz nie widać – pokaż oba
  if (scene.active && ((tryb === "wyplawek" && TYLKO_G.includes(scene.active)) || (tryb === "glista" && TYLKO_W.includes(scene.active)))) tryb = "oba";
  const on = (id: string) => scene.active === id || scene.focus === id;

  const play = usePlay(`${tryb}|${scene.step}`, T, scene.motion > 0);
  const t = koniec && play.faza === "idle" ? T : play.t;
  const karmi = pokarm && (play.faza !== "idle" || koniec);
  const gotowe = karmi && t >= T - 1e-6;

  const W = tryb !== "glista";
  const G = tryb !== "wyplawek";
  const oba = tryb === "oba";
  // położenie i powiększenie rysunków
  const uW = oba ? { x: 22, y: 128, k: 1 } : { x: 24, y: 152, k: 1.62 };
  const uWP = oba ? { x: 490, y: 128, k: 1 } : { x: 300, y: 362, k: 2.55 };
  const uG = oba ? { x: 42, y: 350, k: 1 } : { x: 44, y: 160, k: 1.58 };
  const uGP = oba ? { x: 490, y: 350, k: 1 } : { x: 300, y: 374, k: 1.34 };
  const tf = (u: { x: number; y: number; k: number }) => `translate(${u.x} ${u.y}) scale(${u.k})`;

  const nW = przyjeteWyplawka(t);
  const nG = przyjeteGlisty(t);
  const porcje = (n: number) => `${n} ${odmiana(n, "porcja", "porcje", "porcji")}`;

  // napisy w panelu
  let l1: string;
  let l2: string;
  if (!karmi) {
    l1 = "Naciśnij „Nakarm” i śledź";
    l2 = oba ? "drogę pokarmu w obu zwierzętach." : "drogę pokarmu.";
  } else if (oba) {
    l1 = `wypławek przyjął: ${porcje(nW)}`;
    l2 = `glista przyjęła: ${porcje(nG)}`;
  } else if (tryb === "wyplawek") {
    l1 = t < 1.1 ? "Pokarm wchodzi jedynym otworem." : t < 3.5 ? "Jelito rozprowadza go po ciele." : t < 6.1 ? "Trawienie i wchłanianie." : t < 9.5 ? "Resztki wracają tą samą drogą." : "Teraz wejdzie następna porcja.";
    l2 = t < 1.6 ? "" : t < 9.5 ? "Następna porcja czeka." : `przyjęte: ${porcje(nW)}`;
  } else {
    l1 = t < 2.4 ? "Pokarm wchodzi otworem gębowym." : t < GLI_PRZEJSCIE ? "Porcje idą w jedną stronę." : "Resztki wychodzą odbytem.";
    l2 = `przyjęte: ${porcje(nG)}`;
  }

  const opis =
    (W ? "Wypławek biały: płaskie ciało, rozgałęzione jelito z jednym otworem. " : "") +
    (G ? "Glista ludzka: obłe ciało w oskórku, prosty przewód pokarmowy z otworem gębowym i odbytem. " : "") +
    (karmi ? `${l1} ${l2}` : "");

  const ciecie = (x: number, pol: number, k: number) => (
    <line x1={x} y1={-pol} x2={x} y2={pol} stroke={B.muted} strokeWidth={1.8 / Math.sqrt(k)} strokeDasharray={`${6 / k} ${5 / k}`} pointerEvents="none" />
  );

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={opis}>
      {W && (
        <>
          <Tytul x={20} y={36} nazwa="wypławek biały" reszta={oba ? " · płaziniec · 1–2 cm" : " · płaziniec · długość 1–2 cm"} />
          <g transform={tf(uW)}>
            <Wyplawek k={uW.k} on={on} symetria={symetria} podpisy={!symetria} />
            {ciecie(112, 44, uW.k)}
            {karmi && <PokarmWyplawka t={t} />}
          </g>
          <g transform={tf(uWP)}>
            <PrzekrojWyplawka k={uWP.k} on={on} podpisy={!oba} />
          </g>
          {oba ? (
            <Txt x={uWP.x} y={uWP.y + 17 * uWP.k + 34} color={B.dim}>
              przekrój
            </Txt>
          ) : (
            <Txt x={20} y={294} anchor="start" color={B.dim}>
              przekrój poprzeczny
            </Txt>
          )}
        </>
      )}

      {G && (
        <>
          <Tytul x={20} y={oba ? 262 : 36} nazwa="glista ludzka" reszta={oba ? " · nicień · 15–35 cm" : " · nicień · długość 15–35 cm"} />
          <g transform={tf(uG)}>
            <Glista k={uG.k} on={on} podpisy />
            {ciecie(gliOs(0.36)[0], 20, uG.k)}
            {karmi && <PokarmGlisty t={t} />}
          </g>
          <g transform={tf(uGP)}>
            <PrzekrojGlisty k={uGP.k} on={on} podpisy={!oba} />
          </g>
          {oba ? (
            <Txt x={uGP.x} y={uGP.y + 62 * uGP.k + 30} color={B.dim}>
              przekrój
            </Txt>
          ) : (
            <Txt x={20} y={482} anchor="start" color={B.dim}>
              przekrój poprzeczny
            </Txt>
          )}
        </>
      )}

      {/* panel: karmienie */}
      {pokarm && (
        <>
          <rect x={6} y={502} width={588} height={92} rx={16} fill={B.panel} stroke={B.line} pointerEvents="none" />
          <Guzik x={16} y={518} w={176} h={60} fs={23} label={napisGuzika(play.faza, "Nakarm", "Jeszcze raz")} onClick={play.toggle} />
          <Txt x={206} y={542} anchor="start" size={22} color={gotowe ? B.accent : B.text}>
            {l1}
          </Txt>
          <Txt x={206} y={572} anchor="start" size={22} color={gotowe ? B.accent : B.text}>
            {l2}
          </Txt>
        </>
      )}
    </SvgStage>
  );
}
