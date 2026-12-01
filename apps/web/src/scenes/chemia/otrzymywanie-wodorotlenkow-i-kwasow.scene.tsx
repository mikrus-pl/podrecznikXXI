// zespół: c8
/**
 * Jak otrzymać wodorotlenek i kwas – pięć doświadczeń (SVG, bez three.js) – chemia kl. VIII, lekcja
 * „Laboratorium: jak otrzymać wodorotlenek i kwas”.
 *
 * Jedno naczynie na raz (`metoda`):
 *   "na"    – sód + woda w krystalizatorze z fenoloftaleiną: kawałek sodu spada na wodę, topi się w kulkę, biega po
 *             powierzchni i znika, wydziela się gaz (wodór), woda barwi się na malinowo → NaOH (rozpuszczalny),
 *   "cao"   – tlenek wapnia (wapno palone) + woda w zlewce: biała zawiesina, mieszanina się ogrzewa, po dodaniu
 *             fenoloftaleiny – malinowa → Ca(OH)₂ (trudno rozpuszczalny),
 *   "cu"    – roztwór CuSO₄ + zasada sodowa w probówce: krople z pipety, niebieski galaretowaty osad opada, roztwór nad
 *             nim blednie → Cu(OH)₂ (praktycznie nierozpuszczalny),
 *   "hcl"   – chlorowodór (gaz z syntezy H₂ + Cl₂) wprowadzany rurką do wody z oranżem metylowym: pęcherzyki znikają
 *             w wodzie, barwa z żółtej na czerwoną → kwas chlorowodorowy (beztlenowy),
 *   "p4o10" – kolba z wodą i oranżem, nad wodą biały dym tlenku fosforu(V) (po spaleniu fosforu); po wstrząśnięciu
 *             dym znika, woda czerwienieje → H₃PO₄ (tlenowy).
 * Przycisk (pauza / dalej / od nowa, `usePlay`) odtwarza przebieg; przy ograniczeniu ruchu – od razu stan końcowy.
 * `etap` 0 / 1 – stan przed / po bez odtwarzania (kroki przewodnika).
 * Obok: wskaźnik (barwa przed → po), produkt (wzór, nazwa, rozpuszczalność albo rodzaj kwasu); pod spodem obserwacje
 * i równanie cząsteczkowe (↑ gaz, ↓ osad). Barwy wskaźników przybliżone; ilości i tempo umowne.
 *
 * Elementy (`parts`): "naczynie", "odczynnik", "wskaznik", "produkt", "obserwacje", "rownanie".
 * Stan (`controls` / `state` / `params`): metoda ("na"), etap (0), rownanie (true – false: prawa strona równania
 *   zakryta, zadanie „zapisz sam”).
 */
import { useId } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Guzik, napisGuzika, usePlay } from "../biologia/kosc-laboratorium-wspolne";
import { C, Wzor, Zlewka, clamp, lerp, losowe } from "./svg-wspolne";
import { BARWA, FS, Probowka, Rownanie, Tekst } from "./stracanie-osadow-wspolne";

type Metoda = "na" | "cao" | "cu" | "hcl" | "p4o10";

const MALINOWY = "#d81b72";
/** oranż metylowy w wodzie (pH powyżej ok. 4,4) jest żółty – jak w lekcji o skali pH */
const ZOLTY = "#efc23a";
const CZERWONY = "#e0352b";
const BIALY = "#ecebe4";
const T = 6.5;

interface Dane {
  rodzaj: string;
  pokaz: boolean;
  guzik: string;
  wskaznik: string;
  przed: [string, string];
  po: [string, string];
  wzor: string;
  nazwa: string;
  cecha: string;
  obs: [string, string];
  rownanie: string[];
  dodatkowe?: string[];
  notka?: string;
}

const DANE: Record<Metoda, Dane> = {
  na: {
    rodzaj: "metal aktywny + woda",
    pokaz: true,
    guzik: "Wrzuć sód",
    wskaznik: "fenoloftaleina",
    przed: ["", "bezbarwna"],
    po: [MALINOWY, "malinowa"],
    wzor: "NaOH",
    nazwa: "wodorotlenek sodu",
    cecha: "rozpuszczalny – zasada",
    obs: ["sód topi się w kulkę i biega po wodzie;", "wydziela się gaz, woda robi się malinowa"],
    rownanie: ["2Na", "+", "2H2O", "→", "2NaOH", "+", "H2↑"],
  },
  cao: {
    rodzaj: "tlenek metalu + woda",
    pokaz: false,
    guzik: "Dolej wody",
    wskaznik: "fenoloftaleina",
    przed: ["", "bezbarwna"],
    po: [MALINOWY, "malinowa"],
    wzor: "Ca(OH)2",
    nazwa: "wodorotlenek wapnia",
    cecha: "trudno rozpuszczalny",
    obs: ["mieszanina się ogrzewa, powstaje biała", "zawiesina; fenoloftaleina – malinowa"],
    rownanie: ["CaO", "+", "H2O", "→", "Ca(OH)2"],
  },
  cu: {
    rodzaj: "sól + zasada",
    pokaz: false,
    guzik: "Dodaj NaOH",
    wskaznik: "bez wskaźnika",
    przed: [BARWA.miedz, "niebieski"],
    po: [BARWA.CuOH2, "osad"],
    wzor: "Cu(OH)2",
    nazwa: "wodorotlenek miedzi(II)",
    cecha: "nierozpuszczalny",
    obs: ["wypada niebieski, galaretowaty osad;", "roztwór nad osadem blednie"],
    rownanie: ["CuSO4", "+", "2NaOH", "→", "Cu(OH)2↓", "+", "Na2SO4"],
  },
  hcl: {
    rodzaj: "wodór + chlor → gaz → woda",
    pokaz: true,
    guzik: "Wprowadź gaz",
    wskaznik: "oranż metylowy",
    przed: [ZOLTY, "żółty"],
    po: [CZERWONY, "czerwony"],
    wzor: "HCl",
    nazwa: "kwas chlorowodorowy",
    cecha: "kwas beztlenowy",
    obs: ["pęcherzyki gazu znikają w wodzie;", "oranż metylowy zmienia barwę na czerwoną"],
    rownanie: ["H2", "+", "Cl2", "→", "2HCl"],
    notka: "chlorowodór (gaz) + woda → kwas chlorowodorowy",
  },
  p4o10: {
    rodzaj: "tlenek niemetalu + woda",
    pokaz: true,
    guzik: "Wstrząśnij",
    wskaznik: "oranż metylowy",
    przed: [ZOLTY, "żółty"],
    po: [CZERWONY, "czerwony"],
    wzor: "H3PO4",
    nazwa: "kwas fosforowy(V)",
    cecha: "kwas tlenowy",
    obs: ["po wstrząśnięciu biały dym znika;", "oranż metylowy zmienia barwę na czerwoną"],
    rownanie: ["P4O10", "+", "6H2O", "→", "4H3PO4"],
    dodatkowe: ["wcześniej:", "4P", "+", "5O2", "→", "P4O10"],
  },
};

const ease = (x: number) => {
  const t = clamp(x, 0, 1);
  return t * t * (3 - 2 * t);
};

function rgba(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${clamp(a, 0, 1).toFixed(3)})`;
}

/** Barwa cieczy: tło wody + wskaźnik / sól (kolor z kryciem). */
function Ciecz({ d, kolor, krycie, extra }: { d: string; kolor?: string; krycie: number; extra?: { kolor: string; krycie: number } }) {
  return (
    <g pointerEvents="none">
      <path d={d} fill={C.woda} />
      {extra && extra.krycie > 0.005 && <path d={d} fill={extra.kolor} opacity={extra.krycie} />}
      {kolor && krycie > 0.005 && <path d={d} fill={kolor} opacity={krycie} />}
    </g>
  );
}

/** Pipeta z gumową gruszką (kroplomierz), czubek w (x, y). */
function Pipeta({ x, y, op = 1 }: { x: number; y: number; op?: number }) {
  return (
    <g opacity={op} pointerEvents="none">
      <path d={`M${x - 5},${y - 56} L${x - 5},${y - 8} L${x},${y} L${x + 5},${y - 8} L${x + 5},${y - 56} Z`} fill="rgba(220,230,255,0.12)" stroke={C.szklo} strokeWidth={2} />
      <rect x={x - 9} y={y - 84} width={18} height={30} rx={8} fill="#7a4a5a" />
    </g>
  );
}

export default function OtrzymywanieWodorotlenkowIKwasow() {
  const scene = useScene();
  const mIn = String(useSceneValue("metoda", "na"));
  const metoda: Metoda = mIn in DANE ? (mIn as Metoda) : "na";
  const etap = Number(useSceneValue("etap", 0));
  const pokazRownanie = useSceneValue<unknown>("rownanie", true) !== false;
  const anim = scene.motion > 0;
  const uid = useId().replace(/:/g, "");
  const d = DANE[metoda];

  const play = usePlay(`${metoda}|${etap}|${scene.step}`, T, anim);
  const p = play.faza === "idle" ? (etap >= 1 ? 1 : 0) : play.t / T;
  const ruch = play.faza !== "idle" && p > 0 && p < 1;
  const tt = play.t;
  const po = p >= 0.85;
  const rnd = losowe(Object.keys(DANE).indexOf(metoda) * 97 + 13);

  // wspólny postęp barwy wskaźnika
  const zmiana = metoda === "na" ? ease((p - 0.15) / 0.7) : metoda === "cao" ? ease((p - 0.72) / 0.16) : metoda === "hcl" ? ease((p - 0.12) / 0.72) : metoda === "p4o10" ? ease((p - 0.2) / 0.65) : ease((p - 0.1) / 0.5);

  const naczynie = (() => {
    switch (metoda) {
      case "na": {
        // krystalizator
        const x0 = 30;
        const x1 = 292;
        const lustro = 236;
        const ciecz = `M${x0},${lustro} L${x0},286 Q${x0},300 ${x0 + 14},300 L${x1 - 14},300 Q${x1},300 ${x1},286 L${x1},${lustro} Z`;
        const spad = ease(p / 0.12);
        const topi = ease((p - 0.12) / 0.06);
        const znika = ease((p - 0.6) / 0.28);
        const kx = p < 0.12 ? 161 : 161 + 92 * Math.sin(2 * Math.PI * 0.42 * Math.max(0, tt - 0.78));
        const ky = lerp(130, lustro - 6, spad);
        const r = 10 * (1 - znika);
        const babelki = ruch && p > 0.14 && p < 0.9 ? Array.from({ length: 6 }, (_, i) => ({ x: kx + (rnd() - 0.5) * 40, y: lustro - 10 - ((tt * 40 + i * 9) % 34), r: 2.5 + (i % 3) })) : [];
        return {
          szklo: (
            <>
              <Ciecz d={ciecz} kolor={MALINOWY} krycie={0.5 * zmiana} />
              <line x1={x0} y1={lustro} x2={x1} y2={lustro} stroke={C.wodaBrzeg} strokeWidth={1.6} />
              <path d={`M${x0 - 6},200 L${x0},206 L${x0},286 Q${x0},300 ${x0 + 14},300 L${x1 - 14},300 Q${x1},300 ${x1},286 L${x1},206 L${x1 + 6},200`} fill="none" stroke={C.szklo} strokeWidth={2.4} strokeLinejoin="round" />
            </>
          ),
          dodatek:
            p < 0.88 ? (
              <g>
                {p < 0.12 ? (
                  <rect x={kx - 10} y={ky - 8} width={20} height={15} rx={3} fill={C.metal} stroke="rgba(255,255,255,0.5)" />
                ) : (
                  r > 0.5 && <circle cx={kx} cy={ky} r={lerp(9, r, topi)} fill={C.metal} stroke="rgba(255,255,255,0.7)" strokeWidth={1.4} />
                )}
                {babelki.map((b, i) => (
                  <circle key={i} cx={b.x} cy={b.y} r={b.r} fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth={1.2} />
                ))}
                {p < 0.06 && (
                  <Tekst x={kx + 18} y={ky + 6} size={FS.small} color={C.muted}>
                    sód
                  </Tekst>
                )}
              </g>
            ) : null,
          kotwica: [x1 - 10, 214] as [number, number],
          kotwicaDodatku: [kx + 22, ky - 24] as [number, number],
        };
      }
      case "cao": {
        const zx = 80;
        const zy = 100;
        const zw = 180;
        const zh = 200;
        const lej = ease(p / 0.28);
        const rozp = ease((p - 0.3) / 0.3);
        const poziom = 0.62 * lej;
        const top = zy + zh - zh * 0.92 * poziom;
        const ciecz = `M${zx},${top} L${zx},${zy + zh - 10} Q${zx},${zy + zh} ${zx + 10},${zy + zh} L${zx + zw - 10},${zy + zh} Q${zx + zw},${zy + zh} ${zx + zw},${zy + zh - 10} L${zx + zw},${top} Z`;
        const hKopca = 26 * (1 - 0.85 * rozp);
        const cieplo = ease((p - 0.32) / 0.2);
        const kropla = p > 0.66 && p < 0.76 ? lerp(70, top, (p - 0.66) / 0.1) : -1;
        return {
          szklo: (
            <>
              {poziom > 0.01 && <Ciecz d={ciecz} kolor={MALINOWY} krycie={0.4 * zmiana} extra={{ kolor: BIALY, krycie: 0.5 * rozp }} />}
              <Zlewka x={zx} y={zy} w={zw} h={zh} poziom={0} ciecz="transparent" brzeg="transparent" />
              {cieplo > 0.01 &&
                [0, 1, 2].map((i) => (
                  <path
                    key={i}
                    d={`M${zx + 50 + i * 40},${zy - 8} q8,-10 0,-20 q-8,-10 0,-20`}
                    fill="none"
                    stroke={C.hot}
                    strokeWidth={2.4}
                    strokeLinecap="round"
                    opacity={cieplo * (0.85 - 0.25 * ease((p - 0.9) / 0.1))}
                  />
                ))}
              {cieplo > 0.3 && (
                <Tekst x={zx + 40} y={zy - 22} size={FS.small} color={C.hot} anchor="end">
                  ciepło
                </Tekst>
              )}
            </>
          ),
          dodatek: (
            <g>
              <path d={`M${zx + 34},${zy + zh - 2} Q${zx + zw / 2},${zy + zh - 2 - 2 * hKopca} ${zx + zw - 34},${zy + zh - 2} Z`} fill={BIALY} opacity={1 - 0.7 * rozp} />
              {lej > 0.01 && lej < 0.99 && <line x1={zx + 40} y1={zy - 30} x2={zx + 40} y2={top} stroke={C.wodaBrzeg} strokeWidth={6} strokeLinecap="round" />}
              {p > 0.6 && p < 0.86 && <Pipeta x={zx + zw - 50} y={zy - 10} />}
              {kropla > 0 && <circle cx={zx + zw - 50} cy={kropla} r={4} fill={rgba("#f2f1f8", 0.8)} />}
              {p < 0.05 && (
                <Tekst x={zx + zw / 2} y={zy + zh - 40} size={FS.small} color={C.muted} anchor="middle">
                  CaO
                </Tekst>
              )}
            </g>
          ),
          kotwica: [zx + zw + 14, zy + zh - 60] as [number, number],
          kotwicaDodatku: [zx + 24, zy + zh - 46] as [number, number],
        };
      }
      case "cu": {
        const px = 140;
        const py = 96;
        const pw = 80;
        const ph = 220;
        const zaw = ease((p - 0.1) / 0.35) * (1 - 0.9 * ease((p - 0.55) / 0.4));
        const osad = 0.28 * ease((p - 0.55) / 0.4);
        const krople = [0.08, 0.2, 0.32].map((t0) => (p > t0 && p < t0 + 0.08 ? lerp(py - 4, py + ph - ph * 0.95 * 0.55, (p - t0) / 0.08) : -1));
        return {
          szklo: <Probowka x={px} y={py} w={pw} h={ph} poziom={0.55} barwa={BARWA.miedz} krycie={lerp(0.5, 0.1, ease((p - 0.4) / 0.5))} osadBarwa={BARWA.CuOH2} zawiesina={zaw * 0.7} osad={osad} wyglad="galaretowaty" />,
          dodatek: (
            <g>
              {p < 0.45 && <Pipeta x={px + pw / 2} y={py - 8} />}
              {krople.map((y, i) => (y > 0 ? <circle key={i} cx={px + pw / 2} cy={y} r={4} fill={rgba("#f2f1f8", 0.8)} /> : null))}
              {p < 0.45 && (
                <Wzor x={px + pw / 2 + 18} y={py - 50} s="NaOH" size={FS.small} color={C.muted} weight={500} />
              )}
            </g>
          ),
          kotwica: [px + pw + 18, py + ph - 40] as [number, number],
          kotwicaDodatku: [px + pw / 2 - 30, py - 60] as [number, number],
        };
      }
      case "hcl": {
        const zx = 70;
        const zy = 110;
        const zw = 210;
        const zh = 190;
        const poziom = 0.75;
        const top = zy + zh - zh * 0.92 * poziom;
        const ciecz = `M${zx},${top} L${zx},${zy + zh - 10} Q${zx},${zy + zh} ${zx + 10},${zy + zh} L${zx + zw - 10},${zy + zh} Q${zx + zw},${zy + zh} ${zx + zw},${zy + zh - 10} L${zx + zw},${top} Z`;
        const rx = 175;
        const dol = zy + zh - 26;
        const babelki = ruch && p > 0.06 && p < 0.86 ? Array.from({ length: 6 }, (_, i) => {
          const f = (tt * 0.8 + i / 6) % 1;
          return { x: rx + Math.sin((f + i) * 6) * 5, y: lerp(dol, dol - 60, f), r: 6 * (1 - f) };
        }) : [];
        return {
          szklo: (
            <>
              <Ciecz d={ciecz} kolor={ZOLTY} krycie={0.5 * (1 - zmiana)} extra={{ kolor: CZERWONY, krycie: 0.5 * zmiana }} />
              <Zlewka x={zx} y={zy} w={zw} h={zh} poziom={0} ciecz="transparent" brzeg="transparent" />
              <line x1={zx} y1={top} x2={zx + zw} y2={top} stroke={C.wodaBrzeg} strokeWidth={1.6} />
            </>
          ),
          dodatek: (
            <g>
              <path d={`M296,62 L${rx},62 L${rx},${dol}`} fill="none" stroke={C.szklo} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
              <path d={`M296,62 L${rx},62 L${rx},${dol}`} fill="none" stroke="#14131f" strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />
              <Tekst x={196} y={48} size={FS.small} color={C.muted}>
                chlorowodór (gaz)
              </Tekst>
              {babelki.map((b, i) => (b.r > 0.6 ? <circle key={i} cx={b.x} cy={b.y} r={b.r} fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth={1.3} /> : null))}
            </g>
          ),
          kotwica: [zx - 2, zy + 40] as [number, number],
          kotwicaDodatku: [270, 86] as [number, number],
        };
      }
      case "p4o10":
      default: {
        const kontur = "M150,64 L150,124 L70,284 Q64,300 84,300 L256,300 Q276,300 270,284 L190,124 L190,64";
        const wnetrze = "M152,64 L152,124 L72,284 Q66,298 84,298 L256,298 Q274,298 268,284 L188,124 L188,64 Z";
        const ciecz = "M84,256 L70,284 Q64,300 84,300 L256,300 Q276,300 270,284 L256,256 Z";
        const env = ruch ? Math.min(1, p * 10) * (1 - ease((p - 0.4) / 0.15)) : 0;
        const kat = 5 * Math.sin(2 * Math.PI * 2.6 * tt) * env;
        const dym = 1 - ease((p - 0.08) / 0.7);
        const kleby = Array.from({ length: 16 }, (_, i) => {
          const y = lerp(140, 240, ((i * 37) % 16) / 15);
          const pol = 20 + (y - 124) * 0.5 - 14;
          return { x: 170 + (((i * 53) % 17) / 16 - 0.5) * 2 * pol, y, r: 16 + (i % 4) * 4 };
        });
        return {
          szklo: (
            <g transform={`rotate(${kat} 170 300)`}>
              <Ciecz d={ciecz} kolor={ZOLTY} krycie={0.5 * (1 - zmiana)} extra={{ kolor: CZERWONY, krycie: 0.5 * zmiana }} />
              <line x1={84} y1={256} x2={256} y2={256} stroke={C.wodaBrzeg} strokeWidth={1.6} />
              <path d={kontur} fill="none" stroke={C.szklo} strokeWidth={2.4} strokeLinejoin="round" />
              <rect x={144} y={50} width={52} height={18} rx={4} fill="#8a6a4a" />
            </g>
          ),
          dodatek: (
            <g transform={`rotate(${kat} 170 300)`}>
              <defs>
                <clipPath id={`kolba-${uid}`}>
                  <path d={wnetrze} />
                </clipPath>
              </defs>
              <g clipPath={`url(#kolba-${uid})`} opacity={dym}>
                {kleby.map((k, i) => (
                  <circle key={i} cx={k.x} cy={k.y} r={k.r} fill="#f4f4f0" opacity={0.2} />
                ))}
              </g>
            </g>
          ),
          kotwica: [286, 280] as [number, number],
          kotwicaDodatku: [214, 150] as [number, number],
        };
      }
    }
  })();

  // ── wskaźnik ──
  const chip = (x: number, kolor: string, krycie: number) => (
    <rect x={x} y={124} width={38} height={28} rx={7} fill={kolor || "transparent"} opacity={kolor ? krycie : 1} stroke={C.muted} strokeWidth={1.4} />
  );
  const etykieta = play.faza === "idle" && etap >= 1 ? "Od nowa" : napisGuzika(play.faza, d.guzik, "Od nowa");
  const lewa = d.rownanie.slice(0, d.rownanie.indexOf("→") + 1);

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={`${d.rodzaj}: ${d.nazwa}`}>
      <Tekst x={24} y={30} size={FS.small} color={C.accent} weight={600}>
        {d.rodzaj}
      </Tekst>
      {d.pokaz && (
        <Tekst x={580} y={30} size={FS.small} color={C.plus} anchor="end">
          pokaz nauczyciela
        </Tekst>
      )}
      <SvgPart id="naczynie" anchor={naczynie.kotwica}>
        {naczynie.szklo}
      </SvgPart>
      <SvgPart id="odczynnik" anchor={naczynie.kotwicaDodatku}>
        {naczynie.dodatek}
      </SvgPart>

      {/* ── wskaźnik i produkt ── */}
      <SvgPart id="wskaznik" anchor={[572, 80]}>
        <rect x={310} y={56} width={282} height={124} fill="transparent" />
        <Tekst x={318} y={78} size={FS.small} color={C.muted}>
          wskaźnik:
        </Tekst>
        <Tekst x={318} y={108} size={d.wskaznik.length > 18 ? FS.small : FS.txt}>
          {d.wskaznik}
        </Tekst>
        {chip(318, d.przed[0], 0.85)}
        <Tekst x={366} y={146} size={FS.txt} color={C.muted}>
          →
        </Tekst>
        {p > 0.02 ? chip(394, d.po[0], 0.15 + 0.7 * zmiana) : chip(394, d.przed[0], 0.85)}
        <Tekst x={318} y={176} size={FS.small} color={po ? C.text : C.dim}>
          {po ? `${d.przed[1]} → ${d.po[1]}` : `${d.przed[1]} → ?`}
        </Tekst>
      </SvgPart>
      <SvgPart id="produkt" anchor={[572, 206]}>
        <rect x={310} y={192} width={282} height={118} fill="transparent" />
        <Tekst x={318} y={214} size={FS.small} color={C.muted}>
          produkt:
        </Tekst>
        {po ? (
          <>
            <Wzor x={318} y={252} s={d.wzor} size={34} weight={750} />
            <Tekst x={318} y={280} size={FS.small}>
              {d.nazwa}
            </Tekst>
            <Tekst x={318} y={304} size={FS.small} color={C.accent}>
              {d.cecha}
            </Tekst>
          </>
        ) : (
          <Tekst x={318} y={252} size={34} color={C.dim} weight={700}>
            ?
          </Tekst>
        )}
      </SvgPart>
      <Guzik x={314} y={320} w={270} h={54} label={etykieta} onClick={play.toggle} />

      {/* ── obserwacje i równanie ── */}
      <SvgPart id="obserwacje" anchor={[572, 396]}>
        <rect x={16} y={386} width={568} height={92} fill="transparent" />
        <Tekst x={24} y={404} size={FS.small} color={C.muted}>
          obserwacje
        </Tekst>
        {po ? (
          d.obs.map((l, i) => (
            <Tekst key={i} x={24} y={436 + i * 30}>
              {l}
            </Tekst>
          ))
        ) : (
          <Tekst x={24} y={436} size={FS.small} color={C.dim}>
            {`naciśnij „${d.guzik}” i patrz na naczynie`}
          </Tekst>
        )}
      </SvgPart>
      <SvgPart id="rownanie" anchor={[572, 500]}>
        <rect x={16} y={488} width={568} height={106} fill="transparent" />
        <Tekst x={24} y={506} size={FS.small} color={C.muted}>
          równanie reakcji
        </Tekst>
        {d.dodatkowe && <Rownanie x={24} y={584} t={d.dodatkowe} size={FS.small} weight={500} color={C.muted} />}
        {d.notka && po && pokazRownanie && (
          <Tekst x={24} y={584} size={FS.small} color={C.muted}>
            {d.notka}
          </Tekst>
        )}
        <Rownanie x={24} y={546} t={po && pokazRownanie ? d.rownanie : [...lewa, "?"]} size={26} color={po && pokazRownanie ? C.text : C.muted} />
      </SvgPart>
    </SvgStage>
  );
}
