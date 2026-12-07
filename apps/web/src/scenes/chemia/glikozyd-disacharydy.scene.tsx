// zespół: c4b
/**
 * Wiązanie O-glikozydowe w czterech disacharydach z lekcji – wzory Hawortha (SVG, bez three.js) – chemia LO kl. 4
 * (rozszerzona), lekcja `disacharydy-i-polisacharydy-wiazanie-glikozydowe-skrobia-celuloza` (i powtórka klasy IV).
 *
 * Dwa pierścienie we wzorach Hawortha (atomy C – kółka z numerami, atomy H przy węglach pierścienia pominięto, gruba
 * krawędź = przód pierścienia). Etapy (`etap`, przejście płynne):
 *   0 – dwa monosacharydy obok siebie; zaznaczone grupy, które przereagują: anomeryczna –OH pierwszej cząsteczki
 *       i atom H z grupy –OH drugiej (przy C-4, w sacharozie – anomeryczna –OH przy C-2 fruktozy),
 *   1 – –OH i H odchodzą jako H₂O, tlen drugiej cząsteczki łączy pierścienie: wiązanie O-glikozydowe (akcent).
 * Disacharydy (`cukier`):
 *   "maltoza"   – α-D-glukopiranoza + D-glukopiranoza, α-1,4; mostek w dół (–OH anomeru α jest w dół),
 *   "celobioza" – β-D-glukopiranoza + D-glukopiranoza, β-1,4; mostek w górę, druga reszta obrócona o 180°
 *                 (wokół osi C-1…C-4: tlen pierścienia z przodu) – tak jak co druga reszta w celulozie,
 *   "laktoza"   – β-D-galaktopiranoza (–OH przy C-4 w górę) + D-glukopiranoza, β-1,4; jak celobioza,
 *   "sacharoza" – α-D-glukopiranoza + β-D-fruktofuranoza, α-1,2-β; pierścień fruktozy narysowany obrócony o 180°
 *                 (C-2 z lewej, góra ↔ dół), żeby mostek łączył oba węgle anomeryczne.
 * Wolny węgiel anomeryczny (C-1 drugiej reszty glukozy z grupą –OH półacetalową) – obwódka akcentu; przy nim –OH
 * narysowana w położeniu β (w roztworze może być α albo β). Bilans: C₆H₁₂O₆ + C₆H₁₂O₆ → C₁₂H₂₂O₁₁ + H₂O.
 *
 * Elementy (`parts`): "pierwsza-reszta", "druga-reszta", "mostek", "woda", "wegiel-anomeryczny", "bilans".
 * Stan (`controls` / `state` / `params`):
 *   cukier  – "maltoza" | "celobioza" | "laktoza" | "sacharoza" (domyślnie "maltoza"),
 *   etap    – 0 | 1 (domyślnie 1),
 *   wniosek – true; false zakrywa nazwę wiązania, wniosek „redukuje / nie redukuje” i obwódkę wolnego węgla
 *             anomerycznego (pytanie w kroku powtórki).
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { Rownanie } from "./stracanie-osadow-wspolne";
import { C, FONT, clamp } from "./svg-wspolne";
import { Grupa, KC, Kreska, Napis, S, Wezel, lerpP, type P } from "./cukry-wspolne";

const W = 540;
const H = 540;
const L = 44; // długość wiązania z podstawnikiem
const XA = 145; // środki pierścieni (po kondensacji)
const XB = 385;

type Uklad = "zwykly" | "odwrocony" | "obrocony";
interface Podst {
  at: string;
  s: string;
  /** +1 – w górę, −1 – w dół (w zwykłym ułożeniu pierścienia) */
  kier: 1 | -1;
  dx?: number;
  dy?: number;
}
interface Reszta {
  typ: "piranoza" | "furanoza";
  uklad: Uklad;
  podst: Podst[];
  nazwa: string;
  /** węgiel anomeryczny */
  anom: string;
}
interface Disacharyd {
  nazwa: string;
  a: Reszta;
  b: Reszta;
  /** atomy łączone mostkiem */
  laczA: string;
  laczB: string;
  wiazanie: string;
  /** wolny węgiel anomeryczny drugiej reszty (null – oba zajęte) */
  wolny: string | null;
  /** przesunięcie całego rysunku w poziomie */
  przesun?: number;
}

const PIR: Record<string, P> = { C1: [86, 0], C2: [43, 38], C3: [-43, 38], C4: [-86, 0], C5: [-43, -38], O5: [43, -38] };
const PIR_KOLEJ = ["C1", "C2", "C3", "C4", "C5", "O5"];
const FUR: Record<string, P> = { O5: [0, -42], C2: [80, -4], C3: [48, 40], C4: [-48, 40], C5: [-80, -4] };
const FUR_KOLEJ = ["C2", "C3", "C4", "C5", "O5"];

const glc = (anomKier: 1 | -1): Podst[] => [
  { at: "C1", s: "OH", kier: anomKier },
  { at: "C2", s: "OH", kier: -1 },
  { at: "C3", s: "OH", kier: 1 },
  { at: "C4", s: "OH", kier: -1 },
  { at: "C5", s: "CH2OH", kier: 1 },
];
const GAL_B: Podst[] = [
  { at: "C1", s: "OH", kier: 1 },
  { at: "C2", s: "OH", kier: -1 },
  { at: "C3", s: "OH", kier: 1 },
  { at: "C4", s: "OH", kier: 1 },
  { at: "C5", s: "CH2OH", kier: 1 },
];
const FRU_B: Podst[] = [
  { at: "C2", s: "OH", kier: 1 },
  { at: "C2", s: "CH2OH", kier: -1 },
  { at: "C3", s: "OH", kier: 1 },
  { at: "C4", s: "OH", kier: -1, dx: -12 },
  { at: "C5", s: "CH2OH", kier: 1, dx: 38, dy: 18 },
];

const DISACHARYDY: Record<string, Disacharyd> = {
  maltoza: {
    nazwa: "maltoza",
    a: { typ: "piranoza", uklad: "zwykly", podst: glc(-1), nazwa: "α-D-glukopiranoza", anom: "C1" },
    b: { typ: "piranoza", uklad: "zwykly", podst: glc(1), nazwa: "D-glukopiranoza", anom: "C1" },
    laczA: "C1",
    laczB: "C4",
    wiazanie: "α-1,4",
    wolny: "C1",
  },
  celobioza: {
    nazwa: "celobioza",
    a: { typ: "piranoza", uklad: "zwykly", podst: glc(1), nazwa: "β-D-glukopiranoza", anom: "C1" },
    b: { typ: "piranoza", uklad: "odwrocony", podst: glc(1), nazwa: "D-glukopiranoza", anom: "C1" },
    laczA: "C1",
    laczB: "C4",
    wiazanie: "β-1,4",
    wolny: "C1",
  },
  laktoza: {
    nazwa: "laktoza",
    a: { typ: "piranoza", uklad: "zwykly", podst: GAL_B, nazwa: "β-D-galaktopiranoza", anom: "C1" },
    b: { typ: "piranoza", uklad: "odwrocony", podst: glc(1), nazwa: "D-glukopiranoza", anom: "C1" },
    laczA: "C1",
    laczB: "C4",
    wiazanie: "β-1,4",
    wolny: "C1",
  },
  sacharoza: {
    nazwa: "sacharoza",
    a: { typ: "piranoza", uklad: "zwykly", podst: glc(-1), nazwa: "α-D-glukopiranoza", anom: "C1" },
    b: { typ: "furanoza", uklad: "obrocony", podst: FRU_B, nazwa: "β-D-fruktofuranoza", anom: "C2" },
    laczA: "C1",
    laczB: "C2",
    wiazanie: "α-1,2-β",
    wolny: null,
    przesun: -8,
  },
};

/** Położenia atomów pierścienia (środek `o`) z uwzględnieniem ułożenia. */
function atomy(r: Reszta, o: P): Record<string, P> {
  const wz = r.typ === "piranoza" ? PIR : FUR;
  const out: Record<string, P> = {};
  for (const [k, [x, y]] of Object.entries(wz)) {
    const xx = r.uklad === "obrocony" ? -x : x;
    const yy = r.uklad === "odwrocony" ? -y : y;
    out[k] = [o[0] + xx, o[1] + yy];
  }
  return out;
}
const kierunek = (r: Reszta, k: 1 | -1): 1 | -1 => (r.uklad === "zwykly" ? k : ((-k) as 1 | -1));

/** Położenie podstawnika: krócej, gdy wchodzi nad / pod pierścień (przód w górę, tył w dół). */
function podstawnik(r: Reszta, at: Record<string, P>, p: Podst): P {
  const [x, y] = at[p.at]!;
  const k = kierunek(r, p.kier);
  const srodekY = (Math.min(...Object.values(at).map((q) => q[1])) + Math.max(...Object.values(at).map((q) => q[1]))) / 2;
  const doSrodka = (k > 0 && y > srodekY + 5) || (k < 0 && y < srodekY - 5);
  const d = doSrodka ? 40 : L;
  return [x + (p.dx ?? 0), y - k * d + (p.dy ?? 0)];
}

/** Krawędź przednia (gruba): para atomów o największym y. */
function przod(r: Reszta, at: Record<string, P>): [string, string] {
  const kol = r.typ === "piranoza" ? PIR_KOLEJ : FUR_KOLEJ;
  let best: [string, string] = [kol[0]!, kol[1]!];
  let by = -Infinity;
  kol.forEach((k, i) => {
    const n = kol[(i + 1) % kol.length]!;
    const yy = at[k]![1] + at[n]![1];
    if (yy > by) {
      by = yy;
      best = [k, n];
    }
  });
  return best;
}

function Pierscien({ r, at, pomin, wyroznij }: { r: Reszta; at: Record<string, P>; pomin: Set<number>; wyroznij: string | null }) {
  const kol = r.typ === "piranoza" ? PIR_KOLEJ : FUR_KOLEJ;
  const [f1, f2] = przod(r, at);
  return (
    <g>
      {kol.map((k, i) => {
        const n = kol[(i + 1) % kol.length]!;
        const gruba = (k === f1 && n === f2) || (k === f2 && n === f1);
        return <Kreska key={`${k}${n}`} a={at[k]!} b={at[n]!} la={k === "O5" ? "O" : null} lb={n === "O5" ? "O" : null} szer={gruba ? 7.4 : 3.2} />;
      })}
      {r.podst.map((p, i) =>
        pomin.has(i) ? null : <Kreska key={`p${i}`} a={at[p.at]!} b={podstawnik(r, at, p)} lb={p.s} />,
      )}
      {r.podst.map((p, i) => {
        if (pomin.has(i)) return null;
        const [x, y] = podstawnik(r, at, p);
        const anom = wyroznij !== null && p.at === wyroznij && p.s === "OH";
        return <Grupa key={`g${i}`} x={x} y={y} s={p.s} kolor={anom ? KC.nowa : C.text} />;
      })}
      <Grupa x={at.O5![0]} y={at.O5![1]} s="O" kolor={C.text} />
      {kol
        .filter((k) => k !== "O5")
        .map((k) => (
          <Wezel key={k} x={at[k]![0]} y={at[k]![1]} n={Number(k.slice(1))} wyroznij={wyroznij === k} />
        ))}
    </g>
  );
}

export default function GlikozydDisacharydy() {
  const scene = useScene();
  const cukierIn = String(useSceneValue("cukier", "maltoza"));
  const etapIn = Number(useSceneValue("etap", 1));
  const pokazWniosek = useSceneValue<unknown>("wniosek", true) !== false;
  const d = DISACHARYDY[cukierIn] ?? DISACHARYDY.maltoza!;
  const etap = etapIn >= 0.5 ? 1 : 0;
  const [e] = useTween([etap], 3, scene.motion > 0) as [number];

  const oA: P = [XA + (d.przesun ?? 0) - 24 * (1 - e), 268];
  const oB: P = [XB + (d.przesun ?? 0) + 24 * (1 - e), 268];
  const atA = atomy(d.a, oA);
  const atB = atomy(d.b, oB);
  // podstawniki, które reagują
  const iA = d.a.podst.findIndex((p) => p.at === d.laczA && p.s === "OH");
  const iB = d.b.podst.findIndex((p) => p.at === d.laczB && p.s === "OH");
  const ohA = podstawnik(d.a, atA, d.a.podst[iA]!);
  const oBpos = podstawnik(d.b, atB, d.b.podst[iB]!);
  const kierMostka = kierunek(d.a, d.a.podst[iA]!.kier); // +1 – mostek w górę
  const mostek: P = [(atA[d.laczA]![0] + atB[d.laczB]![0]) / 2, (ohA[1] + oBpos[1]) / 2];
  const woda: P = [mostek[0], kierMostka > 0 ? 166 : 368];

  const pOH = lerpP(ohA, woda, e);
  const pH = lerpP([oBpos[0] - 18, oBpos[1]], woda, e);
  const pO = lerpP(oBpos, mostek, e);
  const znika = 1 - clamp((e - 0.55) / 0.3, 0, 1);
  const wodaWidac = clamp((e - 0.55) / 0.3, 0, 1);
  const wolny = pokazWniosek ? d.wolny : null;

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${d.nazwa}: ${e > 0.5 ? `wiązanie ${d.wiazanie}-glikozydowe` : "dwa monosacharydy przed reakcją"}`}>
      <text x={16} y={36} fontSize={S.big} fontWeight={700} fill={C.text} fontFamily={FONT}>
        {d.nazwa}
      </text>
      <Napis x={W - 16} y={36} anchor="end" size={S.small}>
        {etap === 0 ? "przed reakcją" : "po kondensacji"}
      </Napis>

      {/* mostek: wiązania z tlenem */}
      <SvgPart id="mostek" anchor={[mostek[0] + 22, mostek[1] + kierMostka * -24]}>
        <Kreska a={atA[d.laczA]!} b={pOH} lb="OH" opacity={1 - e} />
        <Kreska a={atA[d.laczA]!} b={pO} lb="O" opacity={e} kolor={KC.nowa} szer={3.6} />
        <Kreska a={atB[d.laczB]!} b={pO} lb="O" kolor={e > 0.5 ? KC.nowa : KC.wiazanie} szer={e > 0.5 ? 3.6 : 3.2} />
        <Grupa x={pO[0]} y={pO[1]} s="O" kolor={e > 0.5 ? KC.nowa : C.text} />
      </SvgPart>

      <SvgPart id="pierwsza-reszta" anchor={[oA[0] - 70, oA[1] - 70]}>
        <Pierscien r={d.a} at={atA} pomin={new Set([iA])} wyroznij={null} />
      </SvgPart>
      <SvgPart id="druga-reszta" anchor={[oB[0] + 70, oB[1] - 70]}>
        <Pierscien r={d.b} at={atB} pomin={new Set([iB])} wyroznij={wolny} />
      </SvgPart>

      {/* grupy, które odchodzą jako woda */}
      <SvgPart id="woda" anchor={[woda[0] + 40, woda[1]]}>
        <Grupa x={pOH[0]} y={pOH[1]} s="OH" kolor={KC.nowa} opacity={znika} />
        <Grupa x={pH[0]} y={pH[1]} s="H" kolor={KC.nowa} opacity={znika} />
        <Grupa x={woda[0]} y={woda[1]} s="H2O" kolor={C.muted} opacity={wodaWidac} />
      </SvgPart>

      {/* obwódka wolnego węgla anomerycznego */}
      {wolny && (
        <SvgPart id="wegiel-anomeryczny" anchor={[atB[wolny]![0] + 26, atB[wolny]![1] - 26]}>
          <circle cx={atB[wolny]![0]} cy={atB[wolny]![1]} r={26} fill="none" stroke={KC.nowa} strokeWidth={2} strokeDasharray="5 4" opacity={e} />
        </SvgPart>
      )}

      <Napis x={XA} y={420} anchor="middle" size={S.small}>
        {d.a.nazwa}
      </Napis>
      <Napis x={XB} y={420} anchor="middle" size={S.small}>
        {d.b.nazwa}
      </Napis>

      <SvgPart id="bilans" anchor={[W - 30, 452]}>
        <Rownanie
          x={270}
          y={462}
          anchor="middle"
          size={S.txt}
          t={e > 0.5 ? ["C6H12O6", "+", "C6H12O6", "→", "C12H22O11", "+", "H2O"] : ["C6H12O6", "+", "C6H12O6"]}
        />
      </SvgPart>
      {e > 0.5 && (
        <g opacity={clamp((e - 0.5) * 2, 0, 1)}>
          <Napis x={270} y={496} anchor="middle" size={S.txt} kolor={pokazWniosek ? KC.nowa : C.muted} weight={700}>
            {pokazWniosek ? `wiązanie ${d.wiazanie}-glikozydowe` : "jakie to wiązanie?"}
          </Napis>
          {pokazWniosek ? (
            <Napis x={270} y={528} anchor="middle" size={S.small} kolor={C.text}>
              {d.wolny ? "wolny C-1 drugiej reszty → redukuje" : "C-1 i C-2 zajęte → nie redukuje"}
            </Napis>
          ) : (
            <Napis x={270} y={528} anchor="middle" size={S.small}>
              czy ten cukier redukuje?
            </Napis>
          )}
        </g>
      )}
    </SvgStage>
  );
}
