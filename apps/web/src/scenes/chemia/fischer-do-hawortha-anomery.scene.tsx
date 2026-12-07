// zespół: c4b
/**
 * Od projekcji Fischera do wzoru Hawortha: cyklizacja D-glukozy i D-fruktozy, anomery α i β, mutarotacja
 * (SVG, bez three.js) – chemia LO kl. 4 (rozszerzona), lekcja `monosacharydy-fischer-haworth-anomery-i-proby-odrozniania`
 * (i powtórka klasy IV).
 *
 * Atomy węgla szkieletu to kółka z numerami 1–5 (C-6 – napis CH₂OH, w fruktozie także C-1). Grupy –OH mają kolor
 * zależny od strony łańcucha w projekcji Fischera: pomarańczowe – po prawej, błękitne – po lewej. Etapy (`etap`,
 * przejścia płynne):
 *   0 – projekcja Fischera (C-1 na górze; glukoza: –OH przy C-2, C-4, C-5 po prawej, przy C-3 po lewej;
 *       fruktoza: C=O przy C-2, –OH przy C-3 po lewej, przy C-4 i C-5 po prawej),
 *   1 – rysunek obrócony o 90° w prawo: łańcuch leży, C-1 z prawej; to, co było po prawej stronie, jest pod łańcuchem,
 *       to, co po lewej – nad nim („prawa w dół, lewa w górę”),
 *   2 – łańcuch zwija się do tyłu w kształt pierścienia (gruba krawędź = przód); grupy przy C-2…C-4 nie zmieniają
 *       położenia góra–dół; C-6 jeszcze leży w miejscu przyszłego tlenu pierścienia,
 *   3 – obrót fragmentu przy C-5 wokół wiązania C-4–C-5 (o ok. 120°): tlen grupy –OH przy C-5 kieruje się na węgiel
 *       karbonylowy (strzałka), –CH₂OH (C-6) idzie w górę, H w dół – tak jest w każdym cukrze szeregu D,
 *   4 – pierścień zamknięty (półacetal / półketal): tlen z C-5 związany z C-1 (glukoza, piranoza – 5 C + O) albo
 *       z C-2 (fruktoza, furanoza – 4 C + O); atom H z grupy –OH przy C-5 przechodzi na tlen dawnej grupy C=O –
 *       powstaje anomeryczna grupa –OH (akcent): w dół = anomer α (trans do –CH₂OH), w górę = anomer β.
 * Zmiana anomeru w etapie 4 przechodzi przez formę łańcuchową (pierścień otwiera się i zamyka) – mutarotacja; pasek
 * pod rysunkiem: równowaga w wodzie dla glukozy 36 % α, < 0,1 % formy łańcuchowej, 64 % β (jak w lekcji).
 * Umowność: perspektywa pierścienia uproszczona, długości wiązań nie w skali.
 *
 * Elementy (`parts`): "lancuch", "wegiel-anomeryczny", "grupa-ch2oh", "tlen-pierscienia", "legenda", "mutarotacja".
 * Stan (`controls` / `state` / `params`):
 *   cukier – "glukoza" | "fruktoza" (domyślnie "glukoza"),
 *   etap   – 0–4 (domyślnie 0),
 *   anomer – "alfa" | "beta" (domyślnie "alfa"; działa w etapie 4),
 *   wniosek – true; false zakrywa nazwę anomeru w nagłówku (pytanie w kroku powtórki).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, clamp } from "./svg-wspolne";
import { Grupa, KC, Kreska, Napis, S, Wezel, lerpP, type P } from "./cukry-wspolne";

const H = 540;
/** kadr: rysunek mieści się w pasie x 36…504 – węższy viewBox to większe napisy na telefonie */
const VX = 36;
const VW = 468;
const C0: P = [270, 255]; // środek obrotu projekcji Fischera
const C1: P = [270, 300]; // środek łańcucha po obrocie

type Rodzaj = "wezel" | "grupa";
interface El {
  id: string;
  rodzaj: Rodzaj;
  /** numer atomu C (węzeł) */
  n?: number;
  /** stały napis (dla grup bez zmiany wzoru) */
  s?: string;
  kolor?: string;
  /** położenia w etapach 0, 2, 3, 4 (α); etap 1 = obrót etapu 0 */
  poz: [P, P, P, P];
  /** położenie w etapie 4 dla anomeru β (jeśli inne) */
  beta?: P;
}

interface Cukier {
  nazwa: string;
  alfa: string;
  beta: string;
  /** węzeł anomeryczny i tlen dawnej grupy C=O */
  anom: string;
  tlenCO: string;
  /** krawędź przednia pierścienia (gruba) */
  przod: [string, string];
  el: El[];
  /** wiązania łańcucha [a, b] */
  wiaz: [string, string][];
  /** pasek równowagi anomerów (procenty α, β) */
  rownowaga: [number, number] | null;
}

const X = 270;
const yF = (k: number) => 100 + 62 * k; // wysokość atomu C-(k+1) w projekcji Fischera
const LEWO = 188;
const PRAWO = 352;

/* ── D-glukoza → D-glukopiranoza ── */
const GLUKOZA: Cukier = {
  nazwa: "D-glukoza",
  alfa: "α-D-glukopiranoza",
  beta: "β-D-glukopiranoza",
  anom: "c1",
  tlenCO: "o1",
  przod: ["c2", "c3"],
  rownowaga: [36, 64],
  wiaz: [
    ["c1", "c2"],
    ["c2", "c3"],
    ["c3", "c4"],
    ["c4", "c5"],
    ["c5", "c6"],
  ],
  el: [
    { id: "c1", rodzaj: "wezel", n: 1, poz: [[X, yF(0)], [410, 300], [410, 300], [410, 300]] },
    { id: "c2", rodzaj: "wezel", n: 2, poz: [[X, yF(1)], [340, 360], [340, 360], [340, 360]] },
    { id: "c3", rodzaj: "wezel", n: 3, poz: [[X, yF(2)], [200, 360], [200, 360], [200, 360]] },
    { id: "c4", rodzaj: "wezel", n: 4, poz: [[X, yF(3)], [130, 300], [130, 300], [130, 300]] },
    { id: "c5", rodzaj: "wezel", n: 5, poz: [[X, yF(4)], [200, 240], [200, 240], [200, 240]] },
    { id: "c6", rodzaj: "grupa", s: "CH2OH", poz: [[X, yF(5)], [272, 240], [172, 194], [172, 194]] },
    // C-1: grupa aldehydowa (H i =O), potem anomeryczne H i –OH
    { id: "h1", rodzaj: "grupa", s: "H", kolor: KC.wodor, poz: [[238, 66], [452, 262], [452, 262], [410, 252]], beta: [410, 350] },
    { id: "o1", rodzaj: "grupa", poz: [[302, 66], [454, 338], [454, 338], [410, 350]], beta: [410, 252] },
    { id: "h2", rodzaj: "grupa", s: "H", kolor: KC.wodor, poz: [[LEWO, yF(1)], [340, 312], [340, 312], [340, 312]] },
    { id: "oh2", rodzaj: "grupa", s: "OH", kolor: KC.prawa, poz: [[PRAWO, yF(1)], [340, 410], [340, 410], [340, 410]] },
    { id: "oh3", rodzaj: "grupa", s: "OH", kolor: KC.lewa, poz: [[LEWO, yF(2)], [206, 312], [206, 312], [206, 312]] },
    { id: "h3", rodzaj: "grupa", s: "H", kolor: KC.wodor, poz: [[PRAWO, yF(2)], [200, 410], [200, 410], [200, 410]] },
    { id: "h4", rodzaj: "grupa", s: "H", kolor: KC.wodor, poz: [[LEWO, yF(3)], [130, 252], [130, 252], [130, 252]] },
    { id: "oh4", rodzaj: "grupa", s: "OH", kolor: KC.prawa, poz: [[PRAWO, yF(3)], [130, 350], [130, 350], [130, 350]] },
    { id: "h5", rodzaj: "grupa", s: "H", kolor: KC.wodor, poz: [[LEWO, yF(4)], [172, 194], [176, 290], [176, 290]] },
    { id: "o5", rodzaj: "grupa", kolor: KC.prawa, poz: [[PRAWO, yF(4)], [176, 290], [272, 240], [340, 240]] },
  ],
};

/* ── D-fruktoza → D-fruktofuranoza ── */
const FRUKTOZA: Cukier = {
  nazwa: "D-fruktoza",
  alfa: "α-D-fruktofuranoza",
  beta: "β-D-fruktofuranoza",
  anom: "c2",
  tlenCO: "o2",
  przod: ["c3", "c4"],
  rownowaga: null,
  wiaz: [
    ["c1", "c2"],
    ["c2", "c3"],
    ["c3", "c4"],
    ["c4", "c5"],
    ["c5", "c6"],
  ],
  el: [
    { id: "c1", rodzaj: "grupa", s: "CH2OH", poz: [[X, yF(0)], [456, 254], [456, 254], [400, 242]], beta: [400, 344] },
    { id: "c2", rodzaj: "wezel", n: 2, poz: [[X, yF(1)], [400, 292], [400, 292], [400, 292]] },
    { id: "c3", rodzaj: "wezel", n: 3, poz: [[X, yF(2)], [340, 358], [340, 358], [340, 358]] },
    { id: "c4", rodzaj: "wezel", n: 4, poz: [[X, yF(3)], [200, 358], [200, 358], [200, 358]] },
    { id: "c5", rodzaj: "wezel", n: 5, poz: [[X, yF(4)], [140, 292], [140, 292], [140, 292]] },
    { id: "c6", rodzaj: "grupa", s: "CH2OH", poz: [[X, yF(5)], [201, 266], [112, 246], [112, 246]] },
    { id: "o2", rodzaj: "grupa", poz: [[PRAWO, yF(1)], [456, 332], [456, 332], [400, 344]], beta: [400, 242] },
    { id: "oh3", rodzaj: "grupa", s: "OH", kolor: KC.lewa, poz: [[LEWO, yF(2)], [340, 310], [340, 310], [340, 310]] },
    { id: "h3", rodzaj: "grupa", s: "H", kolor: KC.wodor, poz: [[PRAWO, yF(2)], [340, 406], [340, 406], [340, 406]] },
    { id: "h4", rodzaj: "grupa", s: "H", kolor: KC.wodor, poz: [[LEWO, yF(3)], [200, 310], [200, 310], [200, 310]] },
    { id: "oh4", rodzaj: "grupa", s: "OH", kolor: KC.prawa, poz: [[PRAWO, yF(3)], [200, 406], [200, 406], [200, 406]] },
    { id: "h5", rodzaj: "grupa", s: "H", kolor: KC.wodor, poz: [[LEWO, yF(4)], [112, 246], [112, 334], [112, 334]] },
    { id: "o5", rodzaj: "grupa", kolor: KC.prawa, poz: [[PRAWO, yF(4)], [112, 334], [201, 266], [270, 236]] },
  ],
};

const CUKRY: Record<string, Cukier> = { glukoza: GLUKOZA, fruktoza: FRUKTOZA };
/** fragment przy C-5, który obraca się w etapie 2 → 3 */
const GRUPA_C5 = new Set(["c6", "h5", "o5"]);

/** Obrót o kąt `th` (radiany) zgodnie z ruchem wskazówek zegara na ekranie (oś y w dół). */
function obroc(p: P, th: number, c: P, cn: P): P {
  const dx = p[0] - c[0];
  const dy = p[1] - c[1];
  const cs = Math.cos(th);
  const sn = Math.sin(th);
  return [cn[0] + dx * cs - dy * sn, cn[1] + dx * sn + dy * cs];
}
const etap1 = (p: P): P => obroc(p, Math.PI / 2, C0, C1);

/** Ruch po łuku wokół punktu `o`: od przesunięcia `s` do `f`; `kier` +1 – kąt rośnie, −1 – maleje. */
function luk(o: P, s: P, f: P, t: number, kier: 1 | -1): P {
  const a0 = Math.atan2(s[1], s[0]);
  const a1 = Math.atan2(f[1], f[0]);
  const pelny = 2 * Math.PI;
  const d = kier > 0 ? (((a1 - a0) % pelny) + pelny) % pelny : (((a0 - a1) % pelny) + pelny) % pelny;
  const a = a0 + kier * d * t;
  const r = Math.hypot(...s) + (Math.hypot(...f) - Math.hypot(...s)) * t;
  return [o[0] + r * Math.cos(a), o[1] + r * Math.sin(a)];
}

function polozenia(cuk: Cukier, e: number, beta: boolean): Record<string, P> {
  const byId = Object.fromEntries(cuk.el.map((el) => [el.id, el])) as Record<string, El>;
  const c5 = (k: 0 | 1 | 2 | 3) => byId.c5!.poz[k];
  const out: Record<string, P> = {};
  for (const el of cuk.el) {
    const [p0, p2, p3, p4a] = el.poz;
    const p4 = beta && el.beta ? el.beta : p4a;
    let p: P;
    if (e <= 1) {
      const t = clamp(e, 0, 1);
      p = obroc(p0, (Math.PI / 2) * t, C0, lerpP(C0, C1, t));
    } else if (e <= 2) {
      const t = e - 1;
      if (el.id === "c6") {
        // koniec łańcucha przechodzi nad atomem C-5 na drugą stronę
        const c5p1 = etap1(c5(0));
        const c5t = lerpP(c5p1, c5(1), t);
        const s: P = [etap1(p0)[0] - c5p1[0], etap1(p0)[1] - c5p1[1]];
        const f: P = [p2[0] - c5(1)[0], p2[1] - c5(1)[1]];
        p = luk(c5t, s, f, t, 1);
      } else p = lerpP(etap1(p0), p2, t);
    } else if (e <= 3) {
      const t = e - 2;
      if (GRUPA_C5.has(el.id)) {
        const o = c5(1);
        p = luk(o, [p2[0] - o[0], p2[1] - o[1]], [p3[0] - o[0], p3[1] - o[1]], t, -1);
      } else p = lerpP(p2, p3, t);
    } else p = lerpP(p3, p4, clamp(e - 3, 0, 1));
    out[el.id] = p;
  }
  return out;
}

const OPISY = ["projekcja Fischera", "łańcuch obrócony w prawo o 90°", "łańcuch zwija się w pierścień", "obrót przy C-5", ""];

export default function FischerDoHawortha() {
  const scene = useScene();
  const cukierIn = String(useSceneValue("cukier", "glukoza"));
  const etapIn = Number(useSceneValue("etap", 0));
  const anomerIn = String(useSceneValue("anomer", "alfa"));
  const pokazWniosek = useSceneValue<unknown>("wniosek", true) !== false;

  const cuk = CUKRY[cukierIn] ?? GLUKOZA;
  const etap = clamp(Math.round(Number.isFinite(etapIn) ? etapIn : 0), 0, 4);
  const bCel = anomerIn === "beta" ? 1 : 0;
  const [eT, aT] = useTween([etap, bCel], 3.2, scene.motion > 0) as [number, number];
  // zmiana anomeru w zamkniętym pierścieniu przechodzi przez formę łańcuchową (etap 3)
  const otwarcie = Math.sin(Math.PI * clamp(aT, 0, 1));
  const e = eT > 3 ? Math.min(eT, 4 - otwarcie) : eT;
  const beta = aT >= 0.5;
  const zamk = clamp((e - 3.5) / 0.5, 0, 1); // pierścień zamknięty
  const pier = clamp(e - 1, 0, 1); // perspektywa pierścienia

  const poz = polozenia(cuk, e, beta);
  const etyk = (id: string): string | null => {
    const el = cuk.el.find((x) => x.id === id);
    if (!el || el.rodzaj === "wezel") return null;
    return napis(id);
  };
  const napis = (id: string): string => {
    if (id === cuk.tlenCO) return e < 3.5 ? "O" : "OH";
    if (id === "o5") return e < 3.5 ? "OH" : "O";
    return cuk.el.find((x) => x.id === id)?.s ?? "";
  };
  const kolor = (el: El): string => {
    if (el.id === cuk.tlenCO) return e < 3.5 ? KC.tlen : KC.nowa;
    if (el.id === "o5") return e < 3.5 ? KC.prawa : C.text;
    return el.kolor ?? C.text;
  };
  const rodzic = (id: string): string | null => {
    if (id === "c6") return "c5";
    if (cuk === FRUKTOZA && (id === "c1" || id === "o2")) return "c2";
    const m = /^(?:h|oh|o)(\d)$/.exec(id);
    return m ? `c${m[1]}` : null;
  };

  const wiazania = [
    ...cuk.wiaz,
    ...cuk.el.filter((el) => el.rodzaj === "grupa" && rodzic(el.id) && !(el.id === "c6") && !(cuk === FRUKTOZA && el.id === "c1")).map((el) => [rodzic(el.id)!, el.id] as [string, string]),
  ];
  const przod = (a: string, b: string) => (a === cuk.przod[0] && b === cuk.przod[1]) || (a === cuk.przod[1] && b === cuk.przod[0]);

  const anomNazwa = beta ? cuk.beta : cuk.alfa;
  const naglowek =
    etap === 4
      ? otwarcie > 0.35
        ? "pierścień otwiera się i zamyka"
        : pokazWniosek
          ? anomNazwa
          : "który to anomer?"
      : etap === 0
        ? `${cuk.nazwa} – ${OPISY[0]}`
        : etap === 3
          ? `obrót przy C-5: tlen naprzeciw ${cuk === GLUKOZA ? "C-1" : "C-2"}`
          : OPISY[etap]!;

  const oAnom = poz[cuk.tlenCO]!;
  const cAnom = poz[cuk.anom]!;
  const o5 = poz.o5!;
  const strzalka = clamp(1 - Math.abs(e - 3) * 2.2, 0, 1);
  const legenda = clamp((3.4 - e) / 0.4, 0, 1);
  const pasek = clamp((e - 3.6) / 0.4, 0, 1) * (1 - otwarcie);

  // strzałka ataku: od tlenu przy C-5 do węgla karbonylowego
  const sx = o5[0] + 18;
  const sy = o5[1] - 12;
  const kx = cAnom[0] - 14;
  const ky = cAnom[1] - 16;
  const qx = (sx + kx) / 2 + 10;
  const qy = Math.min(sy, ky) - 46;

  return (
    <SvgStage
      viewBox={`${VX} 0 ${VW} ${H}`}
      role="img"
      aria-label={`${cuk.nazwa}, etap ${etap}: ${naglowek}`}
    >
      <Napis x={VX + 14} y={36} size={S.txt} kolor={C.text} weight={650}>
        {naglowek}
      </Napis>

      {/* wiązania (pod napisami) */}
      <g>
        {wiazania.map(([a, b]) => {
          const dwa = (a === cuk.anom && b === cuk.tlenCO) || (b === cuk.anom && a === cuk.tlenCO);
          return (
            <Kreska
              key={`${a}-${b}`}
              a={poz[a]!}
              b={poz[b]!}
              la={etyk(a)}
              lb={etyk(b)}
              krotnosc={dwa && e < 3.5 ? 2 : 1}
              szer={przod(a, b) ? 3.2 + 4.2 * pier : 3.2}
              kolor={dwa && e >= 3.5 ? KC.nowa : KC.wiazanie}
            />
          );
        })}
        {/* nowe wiązanie pierścienia: tlen z C-5 – węgiel anomeryczny */}
        {zamk > 0 && <Kreska a={o5} b={cAnom} la="O" lb={null} kolor={KC.nowa} szer={3.6} opacity={zamk} />}
      </g>

      {/* strzałka: tlen grupy –OH przy C-5 → węgiel karbonylowy */}
      {strzalka > 0.02 && (
        <g opacity={strzalka} pointerEvents="none">
          <path d={`M${sx},${sy} Q${qx},${qy} ${kx},${ky}`} fill="none" stroke={KC.nowa} strokeWidth={2.6} strokeDasharray="7 5" />
          <path d={`M${kx},${ky} l-12,-3 m12,3 l-3,-12`} stroke={KC.nowa} strokeWidth={2.6} fill="none" strokeLinecap="round" />
        </g>
      )}

      {/* łańcuch: węzły i grupy */}
      <SvgPart id="lancuch" anchor={[poz.c3![0] - 30, poz.c3![1] - 30]}>
        {cuk.el
          .filter((el) => el.rodzaj === "wezel" && el.id !== cuk.anom)
          .map((el) => (
            <Wezel key={el.id} x={poz[el.id]![0]} y={poz[el.id]![1]} n={el.n!} />
          ))}
        {cuk.el
          .filter((el) => el.rodzaj === "grupa" && !["c6", "o5", cuk.tlenCO].includes(el.id))
          .map((el) => (
            <Grupa key={el.id} x={poz[el.id]![0]} y={poz[el.id]![1]} s={napis(el.id)} kolor={kolor(el)} size={el.s === "H" ? S.small : S.txt} weight={el.s === "H" ? 500 : 650} />
          ))}
      </SvgPart>

      <SvgPart id="wegiel-anomeryczny" anchor={[cAnom[0] + 26, cAnom[1] - 22]}>
        <Wezel x={cAnom[0]} y={cAnom[1]} n={cuk === GLUKOZA ? 1 : 2} wyroznij={e >= 3.5} />
        <Grupa x={oAnom[0]} y={oAnom[1]} s={napis(cuk.tlenCO)} kolor={kolor(cuk.el.find((x) => x.id === cuk.tlenCO)!)} />
      </SvgPart>

      <SvgPart id="grupa-ch2oh" anchor={[poz.c6![0] - 44, poz.c6![1] - 18]}>
        <Grupa x={poz.c6![0]} y={poz.c6![1]} s="CH2OH" />
        <Napis x={poz.c6![0] - 46} y={poz.c6![1] - 8} size={18} kolor={C.dim}>
          6
        </Napis>
      </SvgPart>
      {cuk === FRUKTOZA && (
        <Napis x={poz.c1![0] - 46} y={poz.c1![1] - 8} size={18} kolor={C.dim}>
          1
        </Napis>
      )}

      <SvgPart id="tlen-pierscienia" anchor={[o5[0] + 24, o5[1] - 22]}>
        <Grupa x={o5[0]} y={o5[1]} s={napis("o5")} kolor={kolor(cuk.el.find((x) => x.id === "o5")!)} />
      </SvgPart>

      {/* legenda kolorów */}
      {legenda > 0.02 && (
        <SvgPart id="legenda" anchor={[VX + 20, 466]} opacity={legenda}>
          <circle cx={VX + 22} cy={471} r={8} fill={KC.prawa} />
          <Napis x={VX + 38} y={479} size={S.small} kolor={C.text}>
            –OH z prawej (Fischer) → w dół
          </Napis>
          <circle cx={VX + 22} cy={507} r={8} fill={KC.lewa} />
          <Napis x={VX + 38} y={515} size={S.small} kolor={C.text}>
            –OH z lewej (Fischer) → w górę
          </Napis>
        </SvgPart>
      )}

      {/* mutarotacja: równowaga anomerów w wodzie */}
      {pasek > 0.02 && (
        <SvgPart id="mutarotacja" anchor={[VX + 20, 462]} opacity={pasek}>
          <Napis x={VX + 14} y={466} size={S.small}>
            {cuk.rownowaga ? "w wodzie:" : "w wodzie anomery α i β przechodzą"}
          </Napis>
          {cuk.rownowaga ? (
            (() => {
              const [pa, pb] = cuk.rownowaga;
              const x0 = VX + 14;
              const szer = VW - 28;
              const wa = (szer - 6) * (pa / 100);
              const wb = szer - 6 - wa;
              const seg = (x: number, w: number, txt: string, akt: boolean) => (
                <g>
                  <rect x={x} y={480} width={w} height={40} rx={10} fill={akt ? KC.nowa : "rgba(255,255,255,0.07)"} stroke={akt ? KC.nowa : C.line} />
                  <text x={x + w / 2} y={508} textAnchor="middle" fontSize={S.small} fontWeight={700} fill={akt ? C.ink : C.text} fontFamily={FONT}>
                    {txt}
                  </text>
                </g>
              );
              return (
                <g>
                  {seg(x0, wa, `α ${pa}%`, !beta)}
                  <rect x={x0 + wa + 1} y={480} width={4} height={40} fill={C.muted} />
                  {seg(x0 + wa + 6, wb, `β ${pb}%`, beta)}
                  <Napis x={VX + VW - 14} y={466} anchor="end" size={S.small}>
                    forma łańcuchowa &lt; 0,1%
                  </Napis>
                </g>
              );
            })()
          ) : (
            <Napis x={VX + 14} y={498} size={S.small}>
              w siebie przez formę łańcuchową
            </Napis>
          )}
        </SvgPart>
      )}
    </SvgStage>
  );
}
