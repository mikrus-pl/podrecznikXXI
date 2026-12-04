/**
 * Rysunki do sceny `biologia/mieczaki-trzy-gromady` (SVG, bez three.js – plik pomocniczy, nie scena):
 * ślimak winniczek, małż szczeżuja i ośmiornica narysowane „jak na prześwietleniu”. Te same części wspólnego planu
 * budowy mają we wszystkich trzech rysunkach ten sam kolor (`M`): głowa, noga, worek trzewiowy, płaszcz, muszla.
 * Rysunki są schematyczne, nie w skali; narządy wewnętrzne uproszczone.
 *
 * zespół: B6a
 */
import { useId, type ReactElement } from "react";
import { SvgPart } from "../kit";
import { B, clamp, lerp } from "./svg-wspolne";
import { Podpis, Z, gladka, lamana, naLinii, wstega, type Pt } from "./plazince-i-nicienie-budowa-wspolne";

/** Kolory części wspólnego planu budowy – te same u ślimaka, małża i głowonoga. */
export const M = {
  glowa: B.violet,
  noga: "#e2995f",
  worek: "#e58fb3",
  plaszcz: B.mint,
  muszla: "#c9ae84",
  skrzela: "#aebfda",
  zwieracz: "#9a5f5c",
  woda: Z.woda,
  pokarm: Z.pokarm,
  linia: Z.linia,
  ciemny: "#1b1922",
  czernidlo: "#6b5546",
} as const;

export type On = (id: string) => boolean;

const rad = (deg: number) => (deg * Math.PI) / 180;

/* ═══════════════════════════ ślimak winniczek (z prawego boku; głowa po prawej) ═══════════════════════════ */

/** wierzchołek muszli, promień ostatniego skrętu, przyrost na jeden skręt, kierunek brzegu otworu muszli */
const S_A: Pt = [246, 232];
const S_R = 138;
const S_W = 2.2;
const S_KONIEC = 20;
const sR = (deg: number) => S_R * Math.pow(S_W, (deg - S_KONIEC) / 360);
const sPkt = (deg: number, k = 1): Pt => [S_A[0] + sR(deg) * k * Math.cos(rad(deg)), S_A[1] + sR(deg) * k * Math.sin(rad(deg))];
/** spirala (szew muszli) od wierzchołka do brzegu otworu */
const S_SPIRALA: Pt[] = Array.from({ length: 151 }, (_, i) => sPkt(S_KONIEC - 360 * 2.75 + (360 * 2.75 * i) / 150));
/** obrys muszli: ostatni skręt i brzeg otworu */
const S_OBRYS: Pt[] = [...Array.from({ length: 73 }, (_, i) => sPkt(S_KONIEC - 360 + i * 5)), sPkt(S_KONIEC - 360)];
/** środek skrętu (między dwiema liniami szwu) – tędy biegną narządy wewnątrz muszli */
const sSrodek = (deg: number): Pt => sPkt(deg, (1 + 1 / S_W) / 2);
const sPolSzer = (deg: number) => (sR(deg) * (1 - 1 / S_W)) / 2;
function sWstega(od: number, doo: number, wypelnienie: number) {
  const n = Math.max(8, Math.round((doo - od) / 6));
  const os = Array.from({ length: n + 1 }, (_, i) => sSrodek(od + ((doo - od) * i) / n));
  return wstega(os, (s) => {
    const deg = od + (doo - od) * s;
    // zwężenie na obu końcach – narząd kończy się łagodnie
    const koniec = Math.min(1, s / 0.08, (1 - s) / 0.06);
    return sPolSzer(deg) * wypelnienie * (0.35 + 0.65 * Math.sqrt(clamp(koniec, 0, 1)));
  });
}
const S_WOREK = sWstega(S_KONIEC - 360 * 2.3, S_KONIEC - 150, 0.74);
const S_PLUCO = sWstega(S_KONIEC - 158, S_KONIEC - 6, 0.76);
const S_GRUNT = 366;

/** czułek: zwężająca się wypustka wzdłuż łuku a → b → c */
function czulek(a: Pt, b: Pt, c: Pt, w0: number, w1: number): string {
  const os = Array.from({ length: 13 }, (_, i) => {
    const t = i / 12;
    return [(1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * b[0] + t * t * c[0], (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * b[1] + t * t * c[1]] as Pt;
  });
  return wstega(os, (q) => lerp(w0, w1, q)).d;
}

export function Slimak({ on, podpisy }: { on: On; podpisy: boolean }): ReactElement {
  const warga0 = sPkt(S_KONIEC - 360); // wewnętrzny koniec brzegu otworu
  const warga1 = sPkt(S_KONIEC); // zewnętrzny koniec
  const otworOddechowy: Pt = [warga0[0] + 40, warga0[1] + 26];
  const noga: Pt[] = [
    [50, 365],
    [92, 352],
    [140, 339],
    [190, 324],
    [240, 313],
    [300, 310],
    [350, 312],
    [392, 306],
    [430, 298],
    [452, 296],
    [448, 320],
    [454, 346],
    [490, 353],
    [516, 357],
    [525, 364],
    [505, 369],
    [400, 370],
    [250, 370],
    [120, 370],
  ];
  const glowa: Pt[] = [
    [452, 296],
    [476, 287],
    [500, 289],
    [520, 301],
    [532, 321],
    [531, 339],
    [519, 352],
    [490, 353],
    [454, 346],
    [448, 320],
  ];
  const hl = (id: string, kolor: string) => (on(id) ? B.accent : kolor);
  const brzegGlowy = hl("glowa", "#d6cffb");
  const czulki: { a: Pt; b: Pt; c: Pt; w0: number; w1: number; oko: boolean }[] = [
    { a: [484, 291], b: [485, 256], c: [497, 227], w0: 4.8, w1: 3, oko: true },
    { a: [503, 293], b: [515, 262], c: [537, 240], w0: 4.8, w1: 3, oko: true },
    { a: [527, 317], b: [540, 312], c: [551, 303], w0: 3.4, w1: 2.3, oko: false },
    { a: [531, 331], b: [545, 332], c: [556, 327], w0: 3.4, w1: 2.3, oko: false },
  ];
  // naczynie krwionośne płuca z odgałęzieniami
  const naczynie = Array.from({ length: 18 }, (_, i) => sSrodek(S_KONIEC - 150 + i * 8));
  return (
    <>
      {/* podłoże */}
      <line x1={20} y1={S_GRUNT + 5} x2={580} y2={S_GRUNT + 5} stroke={B.dim} strokeWidth={2} pointerEvents="none" />

      <SvgPart id="noga">
        <path d={gladka(noga, true, 0.8)} fill={M.noga} fillOpacity={0.8} stroke={hl("noga", "#f1c7a2")} strokeWidth={on("noga") ? 3.4 : 1.8} strokeLinejoin="round" />
        {/* podeszwa: tędy biegną fale skurczów, a gruczoły wydzielają śluz */}
        <path d="M74,367 L506,367" stroke="#7a4a2a" strokeWidth={2} strokeDasharray="9 7" opacity={0.55} />
      </SvgPart>

      <SvgPart id="glowa">
        {/* dwie pary czułków: dłuższe z oczami, krótsze niżej */}
        {czulki.map((c, i) => (
          <g key={i}>
            <path d={czulek(c.a, c.b, c.c, c.w0, c.w1)} fill={M.glowa} stroke={brzegGlowy} strokeWidth={on("glowa") ? 2.4 : 1.2} strokeLinejoin="round" />
            <circle cx={c.c[0]} cy={c.c[1]} r={c.oko ? 5.2 : 3.3} fill={M.glowa} stroke={brzegGlowy} strokeWidth={on("glowa") ? 2.4 : 1.2} />
            {c.oko && <circle cx={c.c[0] + 0.8} cy={c.c[1] - 0.6} r={2.5} fill={Z.oko} />}
          </g>
        ))}
        <path d={gladka(glowa, true, 0.8)} fill={M.glowa} fillOpacity={0.92} stroke={brzegGlowy} strokeWidth={on("glowa") ? 3.4 : 1.8} strokeLinejoin="round" />
        {/* otwór gębowy (w środku tarka) – szczelina u dołu głowy */}
        <ellipse cx={527} cy={343} rx={2.6} ry={4.2} fill={M.ciemny} />
      </SvgPart>

      {/* muszla – prześwituje, żeby było widać, co jest w środku */}
      <SvgPart id="muszla">
        <path d={lamana(S_OBRYS, true)} fill={M.muszla} fillOpacity={0.36} stroke={hl("muszla", M.muszla)} strokeWidth={on("muszla") ? 4.4 : 3.2} strokeLinejoin="round" />
      </SvgPart>

      {/* worek trzewiowy: zwinięty w skrętach muszli */}
      <SvgPart id="worek-trzewiowy">
        <path d={S_WOREK.d} fill={M.worek} fillOpacity={0.82} stroke={hl("worek-trzewiowy", "#f6c3d8")} strokeWidth={on("worek-trzewiowy") ? 3.2 : 1.4} strokeLinejoin="round" />
      </SvgPart>

      {/* płaszcz: wyściela muszlę; w ostatnim skręcie jego ukrwiona ściana to płuco; przy otworze muszli – kołnierz */}
      <SvgPart id="plaszcz">
        <path d={S_PLUCO.d} fill={M.plaszcz} fillOpacity={0.6} stroke={hl("plaszcz", "#bff0dc")} strokeWidth={on("plaszcz") ? 3.2 : 1.4} strokeLinejoin="round" />
        <g fill="none" stroke="#1f6a4c" strokeWidth={1.7} strokeLinecap="round" opacity={0.7}>
          <path d={lamana(naczynie)} />
          {[-132, -106, -80, -54, -28].map((d) => {
            const deg = S_KONIEC + d;
            const sr = sSrodek(deg);
            const g = sPkt(deg + 9, (1 + 1 / S_W) / 2 + 0.16);
            const w = sPkt(deg + 9, (1 + 1 / S_W) / 2 - 0.16);
            return <path key={d} d={`M${g[0].toFixed(1)},${g[1].toFixed(1)} L${sr[0].toFixed(1)},${sr[1].toFixed(1)} L${w[0].toFixed(1)},${w[1].toFixed(1)}`} />;
          })}
        </g>
        {/* kołnierz płaszcza przy otworze muszli, z otworem oddechowym */}
        <path
          d={gladka(
            [
              [warga0[0] - 4, warga0[1] + 6],
              [warga0[0] + 34, warga0[1] + 12],
              [warga1[0] - 2, warga1[1] + 2],
              [warga1[0] - 4, warga1[1] + 20],
              [warga0[0] + 30, warga0[1] + 36],
              [warga0[0] - 2, warga0[1] + 30],
            ],
            true,
            0.7,
          )}
          fill={M.plaszcz}
          fillOpacity={0.9}
          stroke={hl("plaszcz", "#bff0dc")}
          strokeWidth={on("plaszcz") ? 3.2 : 1.4}
          strokeLinejoin="round"
        />
        <ellipse cx={otworOddechowy[0]} cy={otworOddechowy[1]} rx={5} ry={3.6} fill={M.ciemny} />
      </SvgPart>

      {/* szew muszli – jedna, spiralnie skręcona część */}
      <g pointerEvents="none">
        <path d={lamana(S_SPIRALA)} fill="none" stroke={on("muszla") ? B.accent : "#5e4a2c"} strokeWidth={2.4} strokeLinecap="round" opacity={0.9} />
        <path d={`M${warga0[0].toFixed(1)},${warga0[1].toFixed(1)} L${warga1[0].toFixed(1)},${warga1[1].toFixed(1)}`} stroke={on("muszla") ? B.accent : "#efdcb8"} strokeWidth={4} strokeLinecap="round" />
      </g>

      {podpisy && (
        <g pointerEvents="none">
          <Podpis x={592} y={196} to={[541, 236]} anchor="end">
            czułki z oczami
          </Podpis>
          <Podpis x={404} y={112} to={[otworOddechowy[0] + 3, otworOddechowy[1] - 4]} anchor="start">
            otwór oddechowy
          </Podpis>
        </g>
      )}
    </>
  );
}

/* ═══════════════════════════ małż – szczeżuja (lewa połówka muszli zdjęta; przód po lewej) ═══════════════════════════ */

const MZ_MUSZLA: Pt[] = [
  [168, 104],
  [240, 95],
  [330, 99],
  [420, 117],
  [488, 150],
  [526, 200],
  [512, 250],
  [455, 296],
  [370, 324],
  [280, 332],
  [190, 322],
  [115, 292],
  [66, 245],
  [52, 195],
  [72, 148],
  [116, 114],
];
const MZ_SRODEK: Pt = [290, 214];
const mzDoSrodka = (k: number) => MZ_MUSZLA.map(([x, y]) => [MZ_SRODEK[0] + (x - MZ_SRODEK[0]) * k, MZ_SRODEK[1] + (y - MZ_SRODEK[1]) * k] as Pt);
const MZ_WOREK: Pt[] = [
  [150, 162],
  [215, 141],
  [290, 146],
  [345, 172],
  [352, 214],
  [322, 250],
  [265, 266],
  [200, 260],
  [158, 232],
  [140, 195],
];
const MZ_NOGA: Pt[] = [
  [176, 252],
  [236, 268],
  [292, 264],
  [306, 284],
  [276, 318],
  [224, 348],
  [176, 372],
  [140, 378],
  [122, 364],
  [134, 326],
  [152, 288],
];
/** skrzela: brzeg grzbietowy i brzeg brzuszny (od przodu do tyłu) */
const MZ_SKRZ_G: Pt[] = [
  [206, 230],
  [300, 222],
  [380, 198],
  [452, 190],
  [478, 204],
];
const MZ_SKRZ_B: Pt[] = [
  [212, 262],
  [262, 296],
  [340, 297],
  [420, 270],
  [472, 232],
];
export const MZ_GEBA: Pt = [160, 230];
/** wloty syfonów: wpustowy (dolny) i wypustowy (górny) */
export const MZ_WPUST: Pt = [556, 210];
export const MZ_WYPUST: Pt = [552, 160];

/** drogi wody: syfon wpustowy → pod skrzelami ku przodowi → przez skrzela w górę → nad skrzelami do tyłu → syfon wypustowy */
export const MZ_DROGI: Pt[][] = [452, 404, 356, 308, 262].map((x, i) => {
  const dol = 262 + (i < 2 ? 0 : 24) + (i === 1 ? 14 : 0);
  const gora = 178 + (x < 320 ? 30 : x < 400 ? 12 : 0);
  return [[600, 216 + i * 2], MZ_WPUST, [506, 212], [x + 26, dol], [x, dol - 6], [x - 4, gora + 12], [x + 20, gora], [450, 170], [504, 166], MZ_WYPUST, [600, 146 - i * 3]] as Pt[];
});
/** miejsce na drodze, w którym woda przechodzi przez skrzela (ułamek długości drogi) – tu zostaje pokarm */
export const MZ_F_SKRZELA = MZ_DROGI.map((d) => {
  const doSkrzeli = [...d.slice(0, 5), [(d[4]![0] + d[5]![0]) / 2, (d[4]![1] + d[5]![1]) / 2] as Pt];
  let l = 0;
  let calosc = 0;
  for (let i = 1; i < d.length; i++) calosc += Math.hypot(d[i]![0] - d[i - 1]![0], d[i]![1] - d[i - 1]![1]);
  for (let i = 1; i < doSkrzeli.length; i++) l += Math.hypot(doSkrzeli[i]![0] - doSkrzeli[i - 1]![0], doSkrzeli[i]![1] - doSkrzeli[i - 1]![1]);
  return l / calosc;
});
/** droga pokarmu po skrzelach do otworu gębowego: brzegiem brzusznym skrzeli ku przodowi */
export function mzDrogaPokarmu(i: number): Pt[] {
  const d = MZ_DROGI[i]!;
  const start: Pt = [(d[4]![0] + d[5]![0]) / 2, (d[4]![1] + d[5]![1]) / 2];
  const brzeg = [...MZ_SKRZ_B].reverse().filter((p) => p[0] < start[0] - 6);
  return [start, [start[0] - 8, Math.min(292, start[1] + 26)], ...brzeg.map(([x, y]) => [x, y - 4] as Pt), [186, 244], MZ_GEBA];
}

export function Malz({ on, podpisy }: { on: On; podpisy: boolean }): ReactElement {
  const clip = useId();
  const hl = (id: string, kolor: string) => (on(id) ? B.accent : kolor);
  const muszla = gladka(MZ_MUSZLA, true, 0.85);
  const wnetrze = gladka(mzDoSrodka(0.9), true, 0.85);
  const skrzela = gladka([...MZ_SKRZ_G, ...[...MZ_SKRZ_B].reverse()], true, 0.8);
  const zwieracz = (cx: number, cy: number, rx: number, ry: number) => (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={M.zwieracz} stroke="#d7a5a0" strokeWidth={1.4} />
      {[-0.5, 0, 0.5].map((f) => (
        <line key={f} x1={cx + f * rx * 1.2} y1={cy - ry * Math.sqrt(1 - f * f * 1.44) * 0.9} x2={cx + f * rx * 1.2} y2={cy + ry * Math.sqrt(1 - f * f * 1.44) * 0.9} stroke="#5a3432" strokeWidth={1.4} />
      ))}
    </g>
  );
  const syfon = (pts: Pt[]) => <path d={gladka(pts, true, 0.6)} fill={M.plaszcz} fillOpacity={0.8} stroke={hl("syfony", hl("plaszcz", "#bff0dc"))} strokeWidth={on("syfony") ? 3.4 : 1.6} strokeLinejoin="round" />;
  return (
    <>
      {/* muszla: widać wnętrze prawej połówki; u góry zawias z więzadłem */}
      <SvgPart id="muszla">
        <path d={muszla} fill={M.muszla} fillOpacity={0.3} stroke={hl("muszla", M.muszla)} strokeWidth={on("muszla") ? 4.6 : 3.4} strokeLinejoin="round" />
        <path d="M186,100 Q290,88 404,112" fill="none" stroke={on("muszla") ? B.accent : "#5e4a2c"} strokeWidth={5} strokeLinecap="round" opacity={0.85} />
      </SvgPart>

      {/* płaszcz: wyściela obie połówki muszli */}
      <SvgPart id="plaszcz">
        <path d={`${gladka(mzDoSrodka(0.975), true, 0.85)} ${wnetrze}`} fillRule="evenodd" fill={M.plaszcz} fillOpacity={0.5} stroke={hl("plaszcz", "#bff0dc")} strokeWidth={on("plaszcz") ? 2.6 : 1} strokeLinejoin="round" />
      </SvgPart>

      {/* syfony: dwa otwory utworzone z tyłu przez brzegi płaszcza */}
      <SvgPart id="syfony">
        {syfon([
          [500, 152],
          [546, 146],
          [554, 160],
          [548, 174],
          [504, 178],
        ])}
        {syfon([
          [506, 190],
          [550, 190],
          [560, 210],
          [552, 230],
          [508, 228],
        ])}
        {/* brodawki na brzegu syfonu wpustowego */}
        {[196, 204, 212, 220, 226].map((y) => (
          <line key={y} x1={556} y1={y} x2={563} y2={y + (y - 211) * 0.25} stroke={hl("syfony", "#bff0dc")} strokeWidth={1.8} strokeLinecap="round" />
        ))}
        {podpisy && (
          <>
            <Podpis x={592} y={108} to={[540, 150]} anchor="end" color={on("syfony") ? B.accent : B.text}>
              syfon wypustowy
            </Podpis>
            <Podpis x={592} y={374} to={[546, 228]} anchor="end" color={on("syfony") ? B.accent : B.text}>
              syfon wpustowy
            </Podpis>
          </>
        )}
      </SvgPart>

      {/* mięśnie zwieracze zamykają muszlę */}
      <g pointerEvents="none">
        {zwieracz(116, 180, 21, 18)}
        {zwieracz(448, 160, 22, 17)}
        {podpisy && (
          <Podpis x={14} y={92} to={[112, 166]} anchor="start">
            mięsień zwieracz
          </Podpis>
        )}
      </g>

      <SvgPart id="worek-trzewiowy">
        <path d={gladka(MZ_WOREK, true, 0.85)} fill={M.worek} fillOpacity={0.8} stroke={hl("worek-trzewiowy", "#f6c3d8")} strokeWidth={on("worek-trzewiowy") ? 3.2 : 1.6} strokeLinejoin="round" />
      </SvgPart>

      <SvgPart id="noga">
        <path d={gladka(MZ_NOGA, true, 0.85)} fill={M.noga} fillOpacity={0.82} stroke={hl("noga", "#f1c7a2")} strokeWidth={on("noga") ? 3.4 : 1.8} strokeLinejoin="round" />
      </SvgPart>

      <SvgPart id="skrzela">
        <clipPath id={clip}>
          <path d={skrzela} />
        </clipPath>
        <path d={skrzela} fill={M.skrzela} fillOpacity={0.62} stroke={hl("skrzela", "#dfe7f3")} strokeWidth={on("skrzela") ? 3.2 : 1.6} strokeLinejoin="round" />
        <g clipPath={`url(#${clip})`}>
          {Array.from({ length: 34 }, (_, i) => (
            <line key={i} x1={214 + i * 8} y1={180} x2={206 + i * 8} y2={304} stroke="#56617a" strokeWidth={1.2} opacity={0.75} />
          ))}
        </g>
        {podpisy && (
          <Podpis x={352} y={384} to={[352, 290]} anchor="middle" color={on("skrzela") ? B.accent : B.text}>
            skrzela
          </Podpis>
        )}
      </SvgPart>

      {/* otwór gębowy z płatami, które podają pokarm – głowy nie ma */}
      <SvgPart id="glowa">
        <circle cx={MZ_GEBA[0]} cy={MZ_GEBA[1]} r={15} fill="transparent" />
        <path d="M166,236 Q188,236 204,252 Q182,254 166,244 Z" fill="#f0d9c9" stroke="#8a6a5a" strokeWidth={1.2} />
        <circle cx={MZ_GEBA[0]} cy={MZ_GEBA[1]} r={5} fill={M.ciemny} stroke={on("glowa") ? B.accent : "#f0e6d0"} strokeWidth={2} />
        {podpisy && (
          <Podpis x={14} y={346} to={[MZ_GEBA[0] - 3, MZ_GEBA[1] + 5]} anchor="start" color={on("glowa") ? B.accent : B.text}>
            otwór gębowy
          </Podpis>
        )}
      </SvgPart>
    </>
  );
}

/* ═══════════════════════════ ośmiornica (z boku; płaszcz po lewej, ramiona po prawej) ═══════════════════════════ */

const O_PLASZCZ: Pt[] = [
  [118, 226],
  [128, 178],
  [168, 146],
  [228, 134],
  [284, 146],
  [314, 182],
  [320, 244],
  [300, 284],
  [244, 304],
  [180, 296],
  [136, 268],
];
/** punkt przy szyi – płaszcz kurczy się i rozszerza względem niego */
const O_SZYJA: Pt = [318, 214];
const O_GLOWA: Pt[] = [
  [310, 184],
  [330, 168],
  [352, 170],
  [368, 188],
  [373, 216],
  [368, 246],
  [346, 260],
  [318, 252],
];
const O_WOREK: Pt[] = [
  [150, 204],
  [176, 168],
  [228, 154],
  [280, 166],
  [298, 198],
  [284, 224],
  [226, 232],
  [168, 228],
];
/** jama płaszczowa – brzuszna część wnętrza płaszcza */
const O_JAMA: Pt[] = [
  [150, 256],
  [220, 246],
  [296, 244],
  [310, 264],
  [290, 284],
  [236, 293],
  [176, 286],
];
/** wylot lejka, jego wlot w jamie płaszczowej i szczelina, którą woda wpływa pod płaszcz */
export const O_LEJEK_WYLOT: Pt = [380, 284];
export const O_LEJEK_WLOT: Pt = [304, 268];
export const O_SZCZELINA: Pt = [322, 258];
const O_LEJEK: Pt[] = [
  [296, 264],
  [318, 254],
  [374, 272],
  [383, 285],
  [370, 295],
  [310, 288],
];

/** o ile stopni zwija się koniec każdego ramienia (znak = kierunek) */
const ZWINIECIE = [-230, 150, 190, -140, -170, 160, 240, 120];

/** ramię: oś od nasady; `q` = 0 – ramiona rozłożone, 1 – złożone w wiązkę (podczas odrzutu) */
function ramie(i: number, q: number): Pt[] {
  const baza: Pt = [366 + (i % 2 ? -3 : 0), 196 + i * 7.6];
  const kat0 = lerp(-30, 36, i / 7);
  const kat = lerp(kat0, kat0 * 0.15 + 2, q);
  const skret = lerp(lerp(-22, 22, i / 7) + (i % 2 ? 13 : -9), i % 2 ? 4 : -4, q);
  const dl = lerp(190 + 8 * ((i * 3) % 4), 204, q);
  const n = 30;
  const pts: Pt[] = [baza];
  let [x, y] = baza;
  for (let k = 1; k <= n; k++) {
    const s = k / n;
    // koniec ramienia zwija się w spiralkę (w spoczynku); przy odrzucie ramiona prostują się w wiązkę
    const zwin = ZWINIECIE[i]! * Math.pow(clamp((s - 0.55) / 0.45, 0, 1), 1.6) * (1 - q);
    const a = rad(kat * (1 - 0.3 * s) + skret * s * s + 6 * Math.sin(s * 5 + i * 1.3) * (1 - 0.6 * q) + zwin);
    x += (dl / n) * Math.cos(a);
    y += (dl / n) * Math.sin(a);
    pts.push([x, y]);
  }
  return pts;
}

/**
 * Ośmiornica. `skurcz` – skala płaszcza (1 = spoczynek, > 1 nabrał wody, < 1 skurczony), `q` – złożenie ramion.
 */
export function Osmiornica({ on, skurcz, q, podpisy }: { on: On; skurcz: number; q: number; podpisy: boolean }): ReactElement {
  const hl = (id: string, kolor: string) => (on(id) ? B.accent : kolor);
  const sk = (p: Pt): Pt => [O_SZYJA[0] + (p[0] - O_SZYJA[0]) * (1 + (skurcz - 1) * 0.35), O_SZYJA[1] + (p[1] - O_SZYJA[1]) * skurcz];
  const ramiona = Array.from({ length: 8 }, (_, i) => {
    const os = ramie(i, q);
    return { i, os, w: wstega(os, (s) => 9 * Math.pow(1 - s, 0.7) + 1.2) };
  });
  // ramiona dalsze (nieparzyste) rysujemy pod spodem i ciemniej; razem jest ich osiem
  const dalsze = ramiona.filter((r) => r.i % 2 === 1);
  const blizsze = ramiona.filter((r) => r.i % 2 === 0);
  const gruczol = sk([256, 214]);
  const skA = sk([188, 272]);
  const skB = sk([288, 262]);
  const piorko: ReactElement[] = [];
  for (let k = 0; k <= 10; k++) {
    const p: Pt = [lerp(skA[0], skB[0], k / 10), lerp(skA[1], skB[1], k / 10)];
    const h = 5 + 8 * Math.sin((Math.PI * (k + 1)) / 12);
    piorko.push(<path key={k} d={`M${(p[0] - 6).toFixed(1)},${(p[1] - h).toFixed(1)} L${p[0].toFixed(1)},${p[1].toFixed(1)} L${(p[0] - 6).toFixed(1)},${(p[1] + h).toFixed(1)}`} fill="none" stroke={hl("skrzela", M.skrzela)} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />);
  }
  return (
    <>
      <SvgPart id="noga">
        {dalsze.map((r) => (
          <path key={r.i} d={r.w.d} fill={M.noga} fillOpacity={0.5} stroke={hl("noga", "#f1c7a2")} strokeWidth={on("noga") ? 2.6 : 1.2} strokeLinejoin="round" strokeOpacity={0.7} />
        ))}
      </SvgPart>

      {/* płaszcz: umięśniony worek; w środku worek trzewiowy i jama płaszczowa ze skrzelami */}
      <SvgPart id="plaszcz">
        <path d={gladka(O_PLASZCZ.map(sk), true, 0.9)} fill={M.plaszcz} fillOpacity={0.3} stroke={hl("plaszcz", M.plaszcz)} strokeWidth={on("plaszcz") ? 6.5 : 5} strokeLinejoin="round" />
        {/* jama płaszczowa – tu wpływa woda */}
        <path d={gladka(O_JAMA.map(sk), true, 0.85)} fill={M.woda} fillOpacity={0.14} stroke={M.woda} strokeOpacity={0.5} strokeWidth={1.4} strokeDasharray="5 4" />
      </SvgPart>
      <SvgPart id="worek-trzewiowy">
        <path d={gladka(O_WOREK.map(sk), true, 0.85)} fill={M.worek} fillOpacity={0.82} stroke={hl("worek-trzewiowy", "#f6c3d8")} strokeWidth={on("worek-trzewiowy") ? 3.2 : 1.6} strokeLinejoin="round" />
        {/* gruczoł czernidłowy z przewodem do lejka */}
        <path d={gladka([[gruczol[0] + 10, gruczol[1] + 6], sk([288, 246]), O_LEJEK_WLOT])} fill="none" stroke={M.czernidlo} strokeWidth={3} strokeLinecap="round" />
        <ellipse cx={gruczol[0]} cy={gruczol[1]} rx={14} ry={9} fill={M.czernidlo} stroke="#d9c9b8" strokeWidth={1.4} transform={`rotate(28 ${gruczol[0].toFixed(1)} ${gruczol[1].toFixed(1)})`} />
      </SvgPart>
      <SvgPart id="skrzela">
        <rect x={skA[0] - 10} y={skA[1] - 20} width={skB[0] - skA[0] + 16} height={36} fill="transparent" />
        {piorko}
        <line x1={skA[0]} y1={skA[1]} x2={skB[0]} y2={skB[1]} stroke={hl("skrzela", "#dfe7f3")} strokeWidth={2.4} strokeLinecap="round" />
      </SvgPart>

      {/* lejek – druga część przekształconej nogi */}
      <SvgPart id="noga">
        <path d={gladka(O_LEJEK, true, 0.7)} fill={M.noga} fillOpacity={0.92} stroke={hl("noga", "#f1c7a2")} strokeWidth={on("noga") ? 3.4 : 1.8} strokeLinejoin="round" />
        <ellipse cx={O_LEJEK_WYLOT[0] - 1} cy={O_LEJEK_WYLOT[1]} rx={3.2} ry={7} fill={M.ciemny} transform={`rotate(-14 ${O_LEJEK_WYLOT[0]} ${O_LEJEK_WYLOT[1]})`} />
      </SvgPart>

      <SvgPart id="glowa">
        <path d={gladka(O_GLOWA, true, 0.85)} fill={M.glowa} fillOpacity={0.9} stroke={hl("glowa", "#d6cffb")} strokeWidth={on("glowa") ? 3.4 : 1.8} strokeLinejoin="round" />
        {/* oko z poziomą źrenicą */}
        <ellipse cx={346} cy={195} rx={14} ry={12} fill="#e9dcae" stroke="#5b4f7c" strokeWidth={1.6} />
        <rect x={337} y={192} width={18} height={6.4} rx={3.2} fill={Z.oko} />
      </SvgPart>

      <SvgPart id="noga">
        {blizsze.map((r) => (
          <g key={r.i}>
            <path d={r.w.d} fill={M.noga} fillOpacity={0.92} stroke={hl("noga", "#f1c7a2")} strokeWidth={on("noga") ? 3 : 1.6} strokeLinejoin="round" />
            {/* przyssawki */}
            {r.os.map((p, k) => {
              if (k < 2 || k % 2 || k > 27) return null;
              const s = k / 30;
              const d = r.w.dol[k]!;
              return <circle key={k} cx={lerp(p[0], d[0], 0.55)} cy={lerp(p[1], d[1], 0.55)} r={2.9 * (1 - s) + 0.8} fill="#fbe9d6" stroke="#8a5a34" strokeWidth={0.8} />;
            })}
          </g>
        ))}
      </SvgPart>

      {podpisy && (
        <g pointerEvents="none">
          <Podpis x={318} y={352} to={[352, 290]} anchor="end" color={on("noga") ? B.accent : B.text}>
            lejek
          </Podpis>
          <Podpis x={592} y={84} to={blizsze[0]!.os[17]!} anchor="end" color={on("noga") ? B.accent : B.text}>
            8 ramion z przyssawkami
          </Podpis>
          <Podpis x={14} y={98} to={[gruczol[0] - 6, gruczol[1] - 5]} anchor="start">
            gruczoł czernidłowy
          </Podpis>
          <Podpis x={14} y={352} to={[skA[0] + 14, skA[1] + 8]} anchor="start" color={on("skrzela") ? B.accent : B.text}>
            skrzela
          </Podpis>
        </g>
      )}
    </>
  );
}

/** położenie kropli wody w jamie płaszczowej – zależne od numeru kropli i od tego, jak rozszerzony jest płaszcz */
export function wJamie(i: number, n: number, skurcz: number): Pt {
  const u = (i + 0.5) / n;
  const p = naLinii(
    [
      [176, 272],
      [236, 268],
      [298, 262],
    ],
    (u * 7) % 1,
  );
  const dy = ((i * 37) % 17) - 8;
  return [O_SZYJA[0] + (p[0] - O_SZYJA[0]) * (1 + (skurcz - 1) * 0.35), O_SZYJA[1] + (p[1] + dy * 0.9 - O_SZYJA[1]) * skurcz];
}
