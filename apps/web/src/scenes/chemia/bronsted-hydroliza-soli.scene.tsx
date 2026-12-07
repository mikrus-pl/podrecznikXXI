// zespół: c2a
/**
 * Przeniesienie protonu według Brønsteda-Lowry'ego i hydroliza soli (SVG, bez three.js) – chemia LO kl. 2
 * (rozszerzona), lekcja `teoria-bronsteda-lowryego-i-hydroliza-soli`.
 *
 * Dwie drobiny w „bańkach”: z lewej donor protonu (kwas₁), z prawej akceptor (zasada₂). Przycisk „Przenieś proton”
 * (start / pauza / dalej / od nowa) przenosi H⁺ łukiem od donora do akceptora; wzory i role zmieniają się na
 * sprzężoną zasadę₁ i sprzężony kwas₂. Kolor ramki łączy sprzężone pary: para 1 – błękit, para 2 – fiolet (ten sam
 * kolor ma zapis w równaniu pod spodem). Dla soli – nad drobinami równanie dysocjacji (krok zerowy) i jon, który
 * z wodą nie reaguje. Na dole skala pH (barwy papierka uniwersalnego) ze wskazaniem pH roztworu 0,10 mol/dm³ w 25 °C.
 *
 * pH liczone z modelu (dokładne równanie kwadratowe x²/(c − x) = K, c = 0,10 mol/dm³), stałe z lekcji:
 *   HCl – mocny kwas, pH 1,0;  NH₃ – K_b = 1,8·10⁻⁵ → pH ≈ 11,1;  NaCl – brak hydrolizy, pH 7,0;
 *   CH₃COONa – K_b = K_w/K_a = 5,6·10⁻¹⁰ → pH ≈ 8,9;  Na₂CO₃ – K_b = K_w/K_a2 = 1,0·10⁻¹⁴/4,7·10⁻¹¹ → pH ≈ 11,7;
 *   NH₄Cl – K_a = K_w/K_b = 5,6·10⁻¹⁰ → pH ≈ 5,1;  FeCl₃ – K_a akwakompleksu ≈ 6,3·10⁻³ (pKₐ ≈ 2,2) → pH ≈ 1,7.
 *
 * Elementy (id → YAML `parts`): "donor", "akceptor", "proton", "rownanie", "widz", "skala".
 * Stan (`params` / `controls` / `state`):
 *   uklad  – "hcl" | "nh3" | "nacl" | "ch3coona" | "na2co3" | "nh4cl" | "fecl3" (domyślnie "ch3coona"),
 *   gotowe – true: przed kliknięciem pokaż stan po przeniesieniu protonu (domyślnie false),
 *   ph     – false: bez skali pH (np. gdy krok ma najpierw zapytać o odczyn), domyślnie true.
 */
import type { ReactElement } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { napisGuzika } from "../biologia/kosc-laboratorium-wspolne";
import { C, FONT, Guzik, Wzor, clamp, fmt, lerp, rozbierzWzor, usePlay } from "./svg-wspolne";
import { barwaWskaznika } from "./skala-ph-i-zobojetnianie-wspolne";
import { Napis, S, StrzalkaRownowagi, Strzalka, Tekst } from "./rownowaga-wspolne";

const W = 540;
const H = 540;
const DUR = 2.4;

type Cz = [string, "n" | "d" | "g"];
const PARA1 = C.cold;
const PARA2 = C.violet;

interface Uklad {
  /** równanie dysocjacji soli (krok zerowy) albo opis – zapis `Tekst` */
  naglowek: Cz[];
  donor: string;
  akceptor: string;
  zasada1: string;
  kwas2: string;
  /** mocny kwas – strzałka jednokierunkowa */
  calkowita?: boolean;
  /** jon, który nie reaguje z wodą */
  widz?: Cz[];
  /** stała protolizy (K_a albo K_b) albo null dla mocnego kwasu; typ – czy powstaje H₃O⁺ czy OH⁻ */
  K: number | null;
  daje: "H3O" | "OH" | "nic";
}

const KW = 1.0e-14;
const UKLADY: Record<string, Uklad> = {
  hcl: { naglowek: [["kwas solny, 0,10 mol/dm³", "n"]], donor: "HCl", akceptor: "H2O", zasada1: "Cl^-", kwas2: "H3O^+", calkowita: true, K: null, daje: "H3O" },
  nh3: { naglowek: [["amoniak w wodzie, 0,10 mol/dm³", "n"]], donor: "H2O", akceptor: "NH3", zasada1: "OH^-", kwas2: "NH4^+", K: 1.8e-5, daje: "OH" },
  nacl: {
    naglowek: [["NaCl → Na", "n"], ["+", "g"], [" + Cl", "n"], ["−", "g"]],
    donor: "Na^+",
    akceptor: "Cl^-",
    zasada1: "Na^+",
    kwas2: "Cl^-",
    widz: [["Na", "n"], ["+", "g"], [" i Cl", "n"], ["−", "g"], [" nie reagują z wodą", "n"]],
    K: 0,
    daje: "nic",
  },
  ch3coona: {
    naglowek: [["CH", "n"], ["3", "d"], ["COONa → Na", "n"], ["+", "g"], [" + CH", "n"], ["3", "d"], ["COO", "n"], ["−", "g"]],
    donor: "H2O",
    akceptor: "CH3COO^-",
    zasada1: "OH^-",
    kwas2: "CH3COOH",
    widz: [["Na", "n"], ["+", "g"], [" nie reaguje z wodą", "n"]],
    K: KW / 1.8e-5,
    daje: "OH",
  },
  na2co3: {
    naglowek: [["Na", "n"], ["2", "d"], ["CO", "n"], ["3", "d"], [" → 2Na", "n"], ["+", "g"], [" + CO", "n"], ["3", "d"], ["2−", "g"]],
    donor: "H2O",
    akceptor: "CO3^2-",
    zasada1: "OH^-",
    kwas2: "HCO3^-",
    widz: [["Na", "n"], ["+", "g"], [" nie reaguje z wodą", "n"]],
    K: KW / 4.7e-11,
    daje: "OH",
  },
  nh4cl: {
    naglowek: [["NH", "n"], ["4", "d"], ["Cl → NH", "n"], ["4", "d"], ["+", "g"], [" + Cl", "n"], ["−", "g"]],
    donor: "NH4^+",
    akceptor: "H2O",
    zasada1: "NH3",
    kwas2: "H3O^+",
    widz: [["Cl", "n"], ["−", "g"], [" nie reaguje z wodą", "n"]],
    K: KW / 1.8e-5,
    daje: "H3O",
  },
  fecl3: {
    naglowek: [["FeCl", "n"], ["3", "d"], [" + 6H", "n"], ["2", "d"], ["O → [Fe(H", "n"], ["2", "d"], ["O)", "n"], ["6", "d"], ["]", "n"], ["3+", "g"], [" + 3Cl", "n"], ["−", "g"]],
    donor: "[Fe(H2O)6]^3+",
    akceptor: "H2O",
    zasada1: "[Fe(OH)(H2O)5]^2+",
    kwas2: "H3O^+",
    widz: [["Cl", "n"], ["−", "g"], [" nie reaguje z wodą", "n"]],
    K: 6.3e-3,
    daje: "H3O",
  },
};

const C0 = 0.1;
function phUkladu(u: Uklad): number {
  if (u.daje === "nic") return 7;
  if (u.K === null) return -Math.log10(C0);
  const x = (-u.K + Math.sqrt(u.K * u.K + 4 * u.K * C0)) / 2;
  return u.daje === "H3O" ? -Math.log10(x) : 14 + Math.log10(x);
}

/** Przybliżona szerokość wzoru (jednostki rysunku). */
function szer(s: string, size: number): number {
  return rozbierzWzor(s).reduce((a, k) => a + k.t.length * size * (k.poz === "zwykly" ? 0.7 : 0.5), 0);
}

/** Bańka z drobiną: ramka w kolorze pary, wzór w środku. */
function Banka({ cx, cy, s, kolor, rola }: { cx: number; cy: number; s: string; kolor: string; rola: Cz[] }) {
  const size = szer(s, S.big) > 196 ? S.txt : S.big;
  return (
    <g>
      <rect x={cx - 112} y={cy - 46} width={224} height={92} rx={30} fill="rgba(255,255,255,0.04)" stroke={kolor} strokeWidth={2.6} />
      <Wzor x={cx} y={cy + 10} s={s} size={size} anchor="middle" weight={650} />
      <Tekst x={cx} y={cy + 82} anchor="middle" size={S.small} color={kolor} weight={650} czesci={rola} />
    </g>
  );
}

export default function BronstedHydrolizaSoli() {
  const scene = useScene();
  const uIn = String(useSceneValue("uklad", "ch3coona"));
  const gotowe = !!useSceneValue("gotowe", false);
  const pokazPh = useSceneValue<unknown>("ph", true) !== false;
  const u = UKLADY[uIn] ?? UKLADY.ch3coona!;
  const play = usePlay(`${uIn}|${scene.step}`, DUR, scene.motion > 0);
  const p = play.faza === "idle" ? (gotowe ? 1 : 0) : play.t / DUR;
  const brak = u.daje === "nic";
  const po = !brak && p > 0.55;
  const ph = phUkladu(u);

  // drobiny
  const LXc = 134;
  const RXc = 406;
  const Yc = 176;
  const lewa = po ? u.zasada1 : u.donor;
  const prawa = po ? u.kwas2 : u.akceptor;
  const rolaL: Cz[] = brak ? [["kation", "n"]] : po ? [["zasada", "n"], ["1", "d"]] : [["kwas", "n"], ["1", "d"]];
  const rolaP: Cz[] = brak ? [["anion", "n"]] : po ? [["kwas", "n"], ["2", "d"]] : [["zasada", "n"], ["2", "d"]];
  const kL = brak ? C.muted : PARA1;
  const kP = brak ? C.muted : PARA2;

  // proton: łuk od donora do akceptora
  const u01 = smooth(clamp(p / 0.9, 0, 1));
  const px0 = LXc + 92;
  const px1 = RXc - 92;
  const ppx = lerp(px0, px1, u01);
  const ppy = Yc - 58 - Math.sin(Math.PI * u01) * 44;

  // równanie pod spodem
  const sz = S.txt;
  const czlony = [
    { s: u.donor, k: kL },
    { s: "+", k: C.text },
    { s: u.akceptor, k: kP },
    { s: "⇌", k: C.text },
    { s: u.zasada1, k: kL },
    { s: "+", k: C.text },
    { s: u.kwas2, k: kP },
  ];
  const gap = 14;
  const wCz = czlony.map((c) => (c.s === "+" ? sz * 0.7 : c.s === "⇌" ? 44 : szer(c.s, sz)));
  const calosc = wCz.reduce((a, b) => a + b, 0) + gap * (czlony.length - 1);
  const dwieLinie = calosc > W - 32;
  const rysujCzlon = (c: { s: string; k: string }, x: number, y: number, w: number, i: number) =>
    c.s === "⇌" ? (
      u.calkowita ? (
        <Strzalka key={i} x={x} y={y - 8} w={w} />
      ) : (
        <StrzalkaRownowagi key={i} x={x} y={y - 8} w={w} />
      )
    ) : c.s === "+" ? (
      <text key={i} x={x + w / 2} y={y} textAnchor="middle" fontSize={sz} fill={C.text} fontFamily={FONT}>
        +
      </text>
    ) : (
      <Wzor key={i} x={x} y={y} s={c.s} size={sz} color={c.k} weight={600} />
    );
  const rownanie: ReactElement[] = [];
  if (!brak) {
    if (!dwieLinie) {
      let x = (W - calosc) / 2;
      czlony.forEach((c, i) => {
        rownanie.push(rysujCzlon(c, x, 330, wCz[i]!, i));
        x += wCz[i]! + gap;
      });
    } else {
      const l1 = [0, 1, 2];
      const l2 = [3, 4, 5, 6];
      const w1 = l1.reduce((a, i) => a + wCz[i]!, 0) + gap * 2;
      const w2 = l2.reduce((a, i) => a + wCz[i]!, 0) + gap * 3;
      let x = (W - w1) / 2;
      l1.forEach((i) => {
        rownanie.push(rysujCzlon(czlony[i]!, x, 316, wCz[i]!, i));
        x += wCz[i]! + gap;
      });
      x = (W - w2) / 2;
      l2.forEach((i) => {
        rownanie.push(rysujCzlon(czlony[i]!, x, 352, wCz[i]!, i));
        x += wCz[i]! + gap;
      });
    }
  }

  // skala pH
  const SX0 = 30;
  const SX1 = 510;
  const SY = 410;
  const xPh = (v: number) => SX0 + ((SX1 - SX0) * clamp(v, 0, 14)) / 14;
  const odczyn = ph < 6.95 ? "kwasowy" : ph > 7.05 ? "zasadowy" : "obojętny";
  const etykieta = napisGuzika(play.faza, gotowe ? "Od nowa" : "Przenieś proton", "Od nowa");

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Protoliza: ${u.donor} oddaje proton, ${u.akceptor} go przyjmuje. pH roztworu około ${fmt(ph, 1)}, odczyn ${odczyn}.`}>
      <Tekst x={W / 2} y={34} anchor="middle" size={S.small} color={C.muted} czesci={u.naglowek} />

      <SvgPart id="donor" anchor={[LXc - 100, Yc - 40]}>
        <Banka cx={LXc} cy={Yc} s={lewa} kolor={kL} rola={rolaL} />
      </SvgPart>
      <SvgPart id="akceptor" anchor={[RXc + 100, Yc - 40]}>
        <Banka cx={RXc} cy={Yc} s={prawa} kolor={kP} rola={rolaP} />
      </SvgPart>
      {!brak && (
        <SvgPart id="proton" anchor={[W / 2, Yc - 120]}>
          {p > 0 && p < 1 && <path d={`M${px0},${Yc - 58} Q${W / 2},${Yc - 146} ${px1},${Yc - 58}`} fill="none" stroke={C.plus} strokeWidth={1.6} strokeDasharray="4 6" opacity={0.6} />}
          {(p > 0 && p < 0.95) || (play.faza === "idle" && !gotowe) ? (
            <g>
              <circle cx={ppx} cy={ppy} r={17} fill={C.plus} />
              <Tekst x={ppx - 1} y={ppy + 8} anchor="middle" size={S.small} color={C.ink} weight={700} czesci={[["H", "n"], ["+", "g"]]} />
            </g>
          ) : null}
        </SvgPart>
      )}

      {!brak && (
        <SvgPart id="rownanie" anchor={[W - 20, 300]}>
          {rownanie}
        </SvgPart>
      )}
      {u.widz && (
        <SvgPart id="widz" anchor={[W - 20, brak ? 318 : 374]}>
          <Tekst x={W / 2} y={brak ? 326 : 386} anchor="middle" size={S.small} color={C.muted} czesci={u.widz} />
        </SvgPart>
      )}

      {pokazPh && (
        <SvgPart id="skala" anchor={[SX0 + 10, SY - 10]}>
          {Array.from({ length: 28 }, (_, i) => {
            const v = (i + 0.5) / 2;
            const b = barwaWskaznika("papierek", v);
            return <rect key={i} x={xPh(i / 2)} y={SY} width={(SX1 - SX0) / 28 + 0.5} height={22} fill={b.kolor ?? "#888"} opacity={0.85} />;
          })}
          {[0, 7, 14].map((v) => (
            <text key={v} x={xPh(v)} y={SY + 50} textAnchor="middle" fontSize={S.small} fill={C.muted} fontFamily={FONT}>
              {v}
            </text>
          ))}
          <path d={`M${xPh(ph)},${SY - 2} l-9,-14 l18,0 Z`} fill={C.accent} />
          <line x1={xPh(ph)} y1={SY} x2={xPh(ph)} y2={SY + 22} stroke={C.ink} strokeWidth={2.4} />
          <Napis x={16} y={SY + 92} size={S.txt} color={C.accent} weight={700}>
            {`pH ≈ ${fmt(ph, 1)}: ${odczyn}`}
          </Napis>
        </SvgPart>
      )}

      {!brak && <Guzik x={W - 16 - 210} y={SY + 62} w={210} h={58} fs={S.small} label={etykieta} onClick={play.toggle} />}
    </SvgStage>
  );
}
