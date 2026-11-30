/**
 * Estryfikacja: kwas karboksylowy + alkohol ⇌ ester + woda (SVG, bez three.js) – zespół: C3, chemia liceum kl. III.
 *
 * Wzory strukturalne w jednym rzędzie: R₁–C(=O)–O–H oraz H–O–R₂. Trzy etapy (`etap`):
 *   0 – substraty obok siebie,
 *   1 – zaznaczone fragmenty, które odejdą jako woda: grupa –OH z KWASU i atom H z grupy –OH ALKOHOLU
 *       (tak jak w lekcji – dowód z izotopem ¹⁸O),
 *   2 – reszta alkoholu –O–R₂ dołącza do atomu węgla grupy karbonylowej (powstaje grupa estrowa –COO–),
 *       a odłączone –OH i H tworzą cząsteczkę H₂O; przejście jest płynne.
 * `izotop` oznacza atom tlenu alkoholu (¹⁸O) – widać, że zostaje w estrze, a nie w wodzie.
 * Panel: równanie ze strzałką ⇌, warunki (stęż. H₂SO₄, ogrzewanie), nazwa estru (zwyczajowa i systematyczna),
 * rachunek atomów węgla i bilans atomów C, H, O liczony z wybranych reszt.
 *
 * Elementy (id → YAML `parts`): "reszta-kwasowa", "grupa-oh", "wodor-alkoholu", "reszta-alkoholu",
 *   "grupa-estrowa", "woda", "rownanie".
 * Stan (`params` / `controls` / `state`):
 *   kwas    – "mrowkowy" | "octowy" | "propanowy" | "maslowy" (domyślnie "octowy"),
 *   alkohol – "metanol" | "etanol" | "propanol" | "butanol" (domyślnie "etanol"),
 *   etap    – 0 | 1 | 2 (domyślnie 0),
 *   izotop  – true: tlen alkoholu oznaczony jako ¹⁸O (domyślnie false),
 *   nazwa   – false: nazwa estru zakryta (krok z pytaniem), domyślnie true.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { Atom, C, FONT, Wzor, clamp, lerp } from "./svg-wspolne";

interface Reszta {
  wzor: string;
  c: number;
  h: number;
}
const KWASY: Record<string, { r: Reszta; nazwa: string; sol: string; syst: string }> = {
  mrowkowy: { r: { wzor: "H", c: 0, h: 1 }, nazwa: "kwas mrówkowy", sol: "mrówczan", syst: "metanian" },
  octowy: { r: { wzor: "CH3", c: 1, h: 3 }, nazwa: "kwas octowy", sol: "octan", syst: "etanian" },
  propanowy: { r: { wzor: "C2H5", c: 2, h: 5 }, nazwa: "kwas propanowy", sol: "propanian", syst: "" },
  maslowy: { r: { wzor: "C3H7", c: 3, h: 7 }, nazwa: "kwas masłowy", sol: "maślan", syst: "butanian" },
};
const ALKOHOLE: Record<string, { r: Reszta; nazwa: string; grupa: string }> = {
  metanol: { r: { wzor: "CH3", c: 1, h: 3 }, nazwa: "metanol", grupa: "metylu" },
  etanol: { r: { wzor: "C2H5", c: 2, h: 5 }, nazwa: "etanol", grupa: "etylu" },
  propanol: { r: { wzor: "C3H7", c: 3, h: 7 }, nazwa: "propan-1-ol", grupa: "propylu" },
  butanol: { r: { wzor: "C4H9", c: 4, h: 9 }, nazwa: "butan-1-ol", grupa: "butylu" },
};

const Y = 190;
const BOND = "rgba(255,255,255,0.62)";

function Grupa({ x, y, s }: { x: number; y: number; s: string }) {
  if (s === "H") return <Atom x={x} y={y} el="H" r={15} />;
  return (
    <g>
      <rect x={x - 36} y={y - 20} width={72} height={40} rx={11} fill={C.ink} stroke={C.violet} strokeWidth={1.6} />
      <Wzor x={x} y={y + 9} s={s} size={24} anchor="middle" />
    </g>
  );
}

const Kreska = ({ a, b, o = 1, kolor = BOND, podwojna = false }: { a: [number, number]; b: [number, number]; o?: number; kolor?: string; podwojna?: boolean }) =>
  o <= 0.01 ? null : podwojna ? (
    <g opacity={o} stroke={kolor} strokeWidth={3.4} strokeLinecap="round">
      <line x1={a[0] - 5} y1={a[1]} x2={b[0] - 5} y2={b[1]} />
      <line x1={a[0] + 5} y1={a[1]} x2={b[0] + 5} y2={b[1]} />
    </g>
  ) : (
    <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={kolor} strokeWidth={3.4} strokeLinecap="round" opacity={o} />
  );

export default function EstryfikacjaKwasIAlkohol() {
  const scene = useScene();
  const kw = KWASY[String(useSceneValue("kwas", "octowy"))] ?? KWASY.octowy!;
  const al = ALKOHOLE[String(useSceneValue("alkohol", "etanol"))] ?? ALKOHOLE.etanol!;
  const etap = clamp(Math.round(Number(useSceneValue("etap", 0)) || 0), 0, 2);
  const izotop = useSceneValue<unknown>("izotop", false) === true;
  const pokazNazwe = useSceneValue<unknown>("nazwa", true) !== false;
  const [p] = useTween([etap === 2 ? 1 : 0], 3.2, scene.motion !== 0) as [number];

  const dol = 62 * Math.sin(Math.PI * clamp(p, 0, 1)); // odchodząca woda omija dołem dołączającą resztę alkoholu
  const R1: [number, number] = [70, Y];
  const Cw: [number, number] = [150, Y];
  const Od: [number, number] = [150, Y - 84];
  const Oa: [number, number] = [lerp(224, 484, p), Y + dol];
  const Ha: [number, number] = [lerp(280, 540, p), Y + dol];
  const Hb: [number, number] = [lerp(362, 428, p), Y + dol];
  const Ob: [number, number] = [lerp(418, 224, p), Y];
  const R2: [number, number] = [lerp(500, 306, p), Y];
  const gotowe = p > 0.97;

  const kwasWzor = kw.r.wzor === "H" ? "HCOOH" : `${kw.r.wzor}COOH`;
  const alkWzor = `${al.r.wzor}OH`;
  const esterWzor = `${kw.r.wzor === "H" ? "H" : kw.r.wzor}COO${al.r.wzor}`;
  const nC = [kw.r.c + 1, al.r.c];
  const lewa = { C: nC[0]! + nC[1]!, H: kw.r.h + 1 + al.r.h + 1, O: 3 };
  const prawa = { C: kw.r.c + 1 + al.r.c, H: kw.r.h + al.r.h + 2, O: 2 + 1 };
  const nazwa = `${kw.sol} ${al.grupa}${kw.syst ? ` (${kw.syst} ${al.grupa})` : ""}`;
  const opis = `Estryfikacja: ${kw.nazwa} i ${al.nazwa}, etap ${etap + 1} z 3.${etap === 2 && pokazNazwe ? ` Powstaje ${nazwa} i woda.` : ""}`;

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={opis}>
      <text x={12} y={32} fontSize={24} fontWeight={700} fill={C.text} fontFamily={FONT}>
        {`${kw.nazwa} + ${al.nazwa}`}
      </text>
      <text x={12} y={62} fontSize={22} fill={C.muted} fontFamily={FONT}>
        {etap === 0 ? "Dwie osobne cząsteczki." : etap === 1 ? "Te fragmenty odejdą jako woda." : "Powstał ester i cząsteczka wody."}
      </text>

      {/* wiązania */}
      <Kreska a={R1} b={Cw} />
      <Kreska a={Cw} b={Od} podwojna />
      <Kreska a={Cw} b={Oa} o={1 - p * 2.5} />
      <Kreska a={Oa} b={Ha} />
      <Kreska a={Hb} b={Ob} o={1 - p * 2.5} />
      <Kreska a={Ob} b={R2} />
      <Kreska a={Cw} b={Ob} o={(p - 0.75) * 4} kolor={C.accent} />
      <Kreska a={Hb} b={Oa} o={(p - 0.6) * 2.5} />

      {/* znak + między cząsteczkami */}
      <text x={lerp(321, 372, p)} y={Y + 10} textAnchor="middle" fontSize={30} fontWeight={700} fill={C.muted} fontFamily={FONT} opacity={Math.abs(p - 0.5) * 2}>
        +
      </text>

      <SvgPart id="reszta-kwasowa" anchor={[100, Y - 84]}>
        <Grupa x={R1[0]} y={R1[1]} s={kw.r.wzor} />
        <Atom x={Cw[0]} y={Cw[1]} el="C" r={20} />
        <Atom x={Od[0]} y={Od[1]} el="O" r={20} />
      </SvgPart>

      <SvgPart id="reszta-alkoholu" anchor={[R2[0], Y - 46]}>
        <Atom x={Ob[0]} y={Ob[1]} el="O" r={20} wyroznij={izotop} />
        {izotop && (
          <text x={Ob[0]} y={Ob[1] - 28} textAnchor="middle" fontSize={21} fontWeight={700} fill={C.accent} fontFamily={FONT}>
            ¹⁸O
          </text>
        )}
        <Grupa x={R2[0]} y={R2[1]} s={al.r.wzor} />
      </SvgPart>

      <SvgPart id="grupa-oh" anchor={[(Oa[0] + Ha[0]) / 2, Oa[1] + 46]}>
        {etap === 1 && <rect x={Oa[0] - 27} y={Y - 27} width={Ha[0] - Oa[0] + 50} height={54} rx={14} fill={C.light} fillOpacity={0.1} stroke={C.light} strokeWidth={2.2} strokeDasharray="7 6" />}
        <Atom x={Oa[0]} y={Oa[1]} el="O" r={20} />
        <Atom x={Ha[0]} y={Ha[1]} el="H" r={15} />
      </SvgPart>

      <SvgPart id="wodor-alkoholu" anchor={[Hb[0], Hb[1] - 44]}>
        {etap === 1 && <rect x={Hb[0] - 23} y={Y - 27} width={46} height={54} rx={14} fill={C.light} fillOpacity={0.1} stroke={C.light} strokeWidth={2.2} strokeDasharray="7 6" />}
        <Atom x={Hb[0]} y={Hb[1]} el="H" r={15} />
      </SvgPart>

      {etap === 1 && (
        <g>
          <path d={`M ${252} ${Y + 32} v 22 H ${362} v -22`} fill="none" stroke={C.light} strokeWidth={2.2} strokeLinejoin="round" />
          <Wzor x={307} y={Y + 84} s="H2O" size={24} anchor="middle" color={C.light} />
        </g>
      )}

      {gotowe && (
        <SvgPart id="grupa-estrowa" anchor={[187, Y + 84]}>
          <path d={`M 126 ${Y + 34} v 12 H 248 v -12`} fill="none" stroke={C.accent} strokeWidth={2.6} strokeLinejoin="round" />
          <text x={187} y={Y + 74} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.accent} fontFamily={FONT}>
            grupa estrowa
          </text>
        </SvgPart>
      )}
      {gotowe && (
        <SvgPart id="woda" anchor={[484, Y + 84]}>
          <rect x={404} y={Y - 30} width={162} height={60} rx={16} fill={C.minus} fillOpacity={0.08} stroke={C.minus} strokeWidth={1.8} />
          <text x={484} y={Y + 62} textAnchor="middle" fontSize={22} fontWeight={700} fill={C.minus} fontFamily={FONT}>
            woda
          </text>
        </SvgPart>
      )}

      {/* równanie, nazwa, bilans */}
      <SvgPart id="rownanie" anchor={[572, 332]}>
        <rect x={8} y={300} width={584} height={292} rx={12} fill={C.panel} stroke={C.line} strokeWidth={1.2} />
        <Wzor x={22} y={338} s={`${kwasWzor} + ${alkWzor}`} size={25} color={etap === 2 ? C.muted : C.text} />
        <Wzor x={22} y={378} s={`⇌ ${esterWzor} + H2O`} size={25} color={etap === 2 ? C.accent : C.muted} />
        <Wzor x={22} y={416} s="nad strzałką: H2SO4 (stęż.), ogrzewanie" size={22} color={C.muted} weight={500} />
        <text x={22} y={462} fontSize={24} fontWeight={700} fill={C.text} fontFamily={FONT}>
          {etap === 2 && pokazNazwe ? nazwa : "nazwa estru: ?"}
        </text>
        <text x={22} y={506} fontSize={23} fill={C.text} fontFamily={FONT}>
          {`atomy C: ${nC[0]} (kwas) + ${nC[1]} (alkohol) = ${nC[0]! + nC[1]!}`}
        </text>
        <text x={22} y={546} fontSize={23} fill={etap === 2 ? C.text : C.dim} fontFamily={FONT}>
          {etap === 2 ? `bilans: C ${lewa.C} = ${prawa.C} · H ${lewa.H} = ${prawa.H} · O ${lewa.O} = ${prawa.O}` : "bilans atomów – po reakcji"}
        </text>
        <text x={22} y={578} fontSize={21} fill={C.dim} fontFamily={FONT}>
          ⇌ reakcja odwracalna: w lewo biegnie hydroliza
        </text>
      </SvgPart>
    </SvgStage>
  );
}
