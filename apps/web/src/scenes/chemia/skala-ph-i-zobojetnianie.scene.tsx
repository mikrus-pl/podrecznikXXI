/**
 * Scena SVG: odczyn roztworu, skala pH, wskaźniki i reakcja zobojętniania.
 *
 * Zlewka z roztworem (barwa zależy od wybranego wskaźnika i pH), obok „lupa” pokazująca jony H⁺, OH⁻ i cząsteczki
 * wody (liczby drobin umowne), na dole skala pH 0–14 pomalowana barwami wybranego wskaźnika, ze wskazówką.
 * Widok „skala”: suwak pH i produkty z lekcji zaznaczone kropkami na skali (klik = ustaw pH produktu).
 * Widok „zobojetnianie”: pipeta wkrapla kwas HCl(aq) do zasady NaOH(aq) (albo odwrotnie); każda kropla wnosi jeden
 * jon H⁺, który łączy się z OH⁻ w cząsteczkę wody. pH liczone z nadmiaru jonów – dokładnie 7 po 5 kroplach.
 *
 * Elementy (`parts`): "zlewka", "lupa", "jon-h", "jon-oh", "woda", "sol" (jony soli Na⁺ i Cl⁻), "pipeta",
 *   "wskaznik" (nazwa i barwa wskaźnika, papierek), "skala" (skala pH ze wskazówką), "produkty" (kropki na skali),
 *   "piktogram" (substancja żrąca).
 * Klucze stanu:
 *   widok ("skala")      – skala | zobojetnianie,
 *   ph (7)               – pH roztworu w widoku „skala” (0–14),
 *   roztwor ("")         – kwas | woda | zasada: zamiast suwaka pH (lekcja przed wprowadzeniem skali),
 *   skala (true)         – pokazuj skalę pH (false: sam odczyn i jony),
 *   wskaznik ("papierek")– brak | papierek | fenoloftaleina | oranz | kapusta,
 *   krople (0)           – liczba wkroplonych kropli (0–8) w widoku „zobojetnianie”,
 *   wkraplanie (false)   – odtwarzanie: scena sama dodaje krople aż do `do`, potem się wyłącza,
 *   do (8)               – na ilu kroplach kończy się odtwarzanie,
 *   kierunek ("kwas-do-zasady") – albo "zasada-do-kwasu",
 *   sol (false)          – pokazuj w lupie jony soli (Na⁺, Cl⁻) i równanie cząsteczkowe.
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useAutoplay } from "../biologia/svg-wspolne";
import { useTween } from "../matematyka/wspolne-2d";
import { Atom, C, FONT, Zlewka, clamp, fmt, losowe } from "./svg-wspolne";
import {
  CzasteczkaWody,
  JonH,
  JonOH,
  NAZWA_WSKAZNIKA,
  PiktogramZracy,
  Rownanie,
  Zdanie,
  barwaWskaznika,
  kolorCieczy,
  krople as slowoKrople,
  odczyn,
  phMiareczkowania,
  type Wskaznik,
} from "./skala-ph-i-zobojetnianie-wspolne";

const VB = "0 0 600 600";
const N = 5; // tyle kropli zobojętnia roztwór w zlewce
const MAXK = 8;

// lupa
const LX = 432;
const LY = 252;
const LR = 124;
// skala pH
const SX0 = 40;
const SX1 = 560;
const SY = 506;
const SH = 26;
const phX = (ph: number) => SX0 + ((SX1 - SX0) * clamp(ph, 0, 14)) / 14;

/** Produkty z lekcji (wartości typowe, jak w tabeli wyników i w zadaniu z porządkowaniem). */
const PRODUKTY: { ph: number; nazwa: string }[] = [
  { ph: 1.5, nazwa: "sok żołądkowy" },
  { ph: 2.5, nazwa: "sok z cytryny" },
  { ph: 3, nazwa: "ocet, napój typu cola" },
  { ph: 5, nazwa: "czarna kawa" },
  { ph: 7, nazwa: "woda destylowana" },
  { ph: 7.5, nazwa: "woda z kranu" },
  { ph: 8.5, nazwa: "roztwór sody oczyszczonej" },
  { ph: 9.5, nazwa: "woda z mydłem" },
  { ph: 13.5, nazwa: "środek do udrażniania rur" },
];

/** 27 miejsc na drobiny w lupie, w stałej, wymieszanej kolejności. */
function miejsca(): [number, number][] {
  const pts: [number, number][] = [];
  const d = 40;
  for (let r = -2; r <= 2; r++) {
    const off = r % 2 === 0 ? 0 : d / 2;
    for (let c = -3; c <= 3; c++) {
      const x = c * d + off;
      const y = r * d;
      if (Math.hypot(x, y) <= LR - 14) pts.push([x, y]);
    }
  }
  const rnd = losowe(11);
  const out = pts.map((p) => ({ p, k: rnd() })).sort((a, b) => a.k - b.k);
  return out.map(({ p }) => [LX + p[0] + (rnd() - 0.5) * 7, LY + p[1] + (rnd() - 0.5) * 7]);
}

type Drobina = "H" | "OH" | "woda" | "nowa" | "Na" | "Cl" | "tlo";

export default function SkalaPhIZobojetnianie() {
  const scene = useScene();
  const widok = String(useSceneValue("widok", "skala"));
  const tytr = widok === "zobojetnianie";
  const wsk = String(useSceneValue("wskaznik", "papierek")) as Wskaznik;
  const pokazSkale = !!useSceneValue<boolean>("skala", true);
  const roztwor = String(useSceneValue("roztwor", ""));
  const phSuwak = Number(useSceneValue("ph", 7));
  const k = clamp(Math.round(Number(useSceneValue("krople", 0))), 0, MAXK);
  const odwrotnie = String(useSceneValue("kierunek", "kwas-do-zasady")) === "zasada-do-kwasu";
  const sol = !!useSceneValue("sol", false);
  const doIlu = clamp(Number(useSceneValue("do", MAXK)), 1, MAXK);
  const anim = scene.motion > 0;
  const gra = useAutoplay("wkraplanie", "krople", k, { min: 0, max: doIlu, inc: 1, ms: anim ? 1000 : 0 });
  const sloty = useMemo(miejsca, []);

  const ph = tytr ? phMiareczkowania(k, N, odwrotnie) : roztwor === "kwas" ? 2 : roztwor === "woda" ? 7 : roztwor === "zasada" ? 12 : clamp(phSuwak, 0, 14);
  const [phA] = useTween([ph], 5, anim);
  const phRys = phA ?? ph;
  const barwa = barwaWskaznika(wsk, phRys);
  const barwaDocelowa = barwaWskaznika(wsk, ph);
  const odcz = odczyn(ph);

  /* ───── drobiny w lupie ───── */
  const drobiny: Drobina[] = [];
  let nH = 0;
  let nOH = 0;
  let nNowa = 0;
  if (tytr) {
    // w zlewce N jonów (OH⁻ albo H⁺), każda kropla wnosi jeden jon przeciwny
    const swoj: Drobina = odwrotnie ? "H" : "OH";
    const obcy: Drobina = odwrotnie ? "OH" : "H";
    nNowa = Math.min(k, N);
    const zostalo = N - nNowa;
    const nadmiar = Math.max(0, k - N);
    for (let i = 0; i < N; i++) drobiny.push(i < nNowa ? "nowa" : swoj);
    for (let i = 0; i < MAXK - N; i++) drobiny.push(i < nadmiar ? obcy : "tlo");
    const wZlewce: Drobina = odwrotnie ? "Cl" : "Na";
    const zKropli: Drobina = odwrotnie ? "Na" : "Cl";
    for (let i = 0; i < N; i++) drobiny.push(sol ? wZlewce : "tlo");
    for (let i = 0; i < MAXK; i++) drobiny.push(sol && i < k ? zKropli : "tlo");
    nH = odwrotnie ? zostalo : nadmiar;
    nOH = odwrotnie ? nadmiar : zostalo;
  } else {
    // liczby umowne: przy pH 7 po jednym jonie, im dalej od 7, tym większa przewaga
    nH = 1 + Math.round(Math.max(0, 7 - ph) * 1.2);
    nOH = 1 + Math.round(Math.max(0, ph - 7) * 1.2);
    for (let i = 0; i < nH; i++) drobiny.push("H");
    for (let i = 0; i < nOH; i++) drobiny.push("OH");
  }
  while (drobiny.length < sloty.length) drobiny.push("tlo");

  const rys = (typ: Drobina) =>
    drobiny.map((d, i) => {
      if (d !== typ) return null;
      const [x, y] = sloty[i]!;
      if (d === "H") return <JonH key={i} x={x} y={y} />;
      if (d === "OH") return <JonOH key={i} x={x} y={y} />;
      if (d === "nowa") return <CzasteczkaWody key={i} x={x} y={y} nowa />;
      if (d === "Na") return <Atom key={i} x={x} y={y} el="Na" r={13} ladunek={1} />;
      if (d === "Cl") return <Atom key={i} x={x} y={y} el="Cl" r={14} ladunek={-1} />;
      return <CzasteczkaWody key={i} x={x} y={y} opacity={0.22} />;
    });

  /* ───── napisy ───── */
  const produkt = !tytr && pokazSkale && !roztwor ? PRODUKTY.find((p) => Math.abs(p.ph - ph) < 0.01) : undefined;
  let tytul: string;
  if (tytr) tytul = `Wkroplono: ${slowoKrople(k)} ${odwrotnie ? "NaOH(aq)" : "HCl(aq)"}`;
  else if (roztwor === "kwas") tytul = "roztwór kwasu HCl(aq)";
  else if (roztwor === "woda") tytul = "czysta woda destylowana";
  else if (roztwor === "zasada") tytul = "roztwór zasady NaOH(aq)";
  else if (produkt) tytul = `${produkt.nazwa}: pH ${produkt.ph === 7 ? "=" : "ok."} ${fmt(produkt.ph, produkt.ph % 1 ? 1 : 0)}`;
  else tytul = `roztwór o pH = ${fmt(ph, 1)}`;
  const przewaga = nH > nOH ? "więcej H⁺ niż OH⁻" : nH < nOH ? "więcej OH⁻ niż H⁺" : tytr ? "nie ma nadmiaru H⁺ ani OH⁻" : "tyle samo H⁺ co OH⁻";
  const zracy = tytr || ph <= 1.5 || ph >= 12.5 || roztwor === "kwas" || roztwor === "zasada";
  // podpis zlewki: przed punktem zobojętnienia roztwór wyjściowy, w punkcie – sam roztwór soli, potem sól i nadmiar
  const wZlewce = !tytr ? "" : k < N ? (odwrotnie ? "HCl(aq)" : "NaOH(aq)") : k === N ? "NaCl(aq)" : odwrotnie ? "NaCl + NaOH" : "NaCl + HCl";

  const poziom = 0.62 + (tytr ? 0.022 * k : 0);
  const ciecz = wsk === "papierek" || wsk === "brak" ? C.woda : kolorCieczy(barwa);
  const px = phX(phRys);
  const tx = tytr ? 186 : 300;

  return (
    <SvgStage viewBox={VB} role="img" aria-label={`${tytul}. Odczyn ${odcz}, pH ${fmt(ph, 1)}. ${NAZWA_WSKAZNIKA[wsk]}: barwa ${barwaDocelowa.nazwa}.`}>
      {/* ───── nagłówek ───── */}
      <text x={tx} y={34} textAnchor={tytr ? "start" : "middle"} fontSize={24} fontWeight={700} fill={C.text} fontFamily={FONT} pointerEvents="none">
        {tytul}
      </text>
      {tytr ? (
        <Rownanie x={386} y={74} czesci={sol ? ["HCl", "+", "NaOH", "->", "NaCl", "+", "H2O"] : ["H^+", "+", "OH^-", "->", "H2O"]} size={23} maxW={390} color={C.accent} />
      ) : (
        <Zdanie x={300} y={68} size={22} czesci={[`odczyn ${odcz}: ${przewaga}`]} color={C.accent} weight={600} />
      )}

      {zracy && (
        <SvgPart id="piktogram">
          <PiktogramZracy x={46} y={tytr ? 62 : 112} r={24} />
          <text x={tytr ? 20 : 78} y={tytr ? 112 : 120} fontSize={21} fill={C.muted} fontFamily={FONT}>
            żrące
          </text>
        </SvgPart>
      )}

      {/* ───── pipeta ───── */}
      {tytr && (
        <SvgPart id="pipeta" anchor={[168, 70]}>
          <path d="M127,22 q8,-10 16,0 l0,22 l-16,0 Z" fill={C.plus} opacity={0.75} />
          <path d="M129,44 L141,44 L141,104 L137,128 L133,128 L129,104 Z" fill="rgba(220,230,255,0.10)" stroke={C.szklo} strokeWidth={2} strokeLinejoin="round" />
          <path d={`M131,${62 + 5 * k} L139,${62 + 5 * k} L139,104 L136.4,124 L133.6,124 L131,104 Z`} fill={C.wodaBrzeg} opacity={k >= MAXK ? 0 : 0.7} />
          {gra && k < doIlu && <path d="M135,134 q-5,9 0,12 q5,-3 0,-12 Z" fill={C.wodaBrzeg} />}
        </SvgPart>
      )}

      {/* ───── zlewka ───── */}
      <SvgPart id="zlewka" anchor={[62, 180]}>
        <Zlewka x={40} y={150} w={190} h={250} poziom={poziom} ciecz={ciecz} />
        {wZlewce && <Zdanie x={135} y={385} czesci={[{ w: wZlewce, kolor: C.muted }]} size={21} />}
      </SvgPart>

      {/* ───── wskaźnik: papierek obok zlewki, nazwa i barwa pod zlewką ───── */}
      {wsk !== "brak" && (
        <SvgPart id="wskaznik" anchor={[262, 172]}>
          {wsk === "papierek" && (
            <g>
              <rect x={250} y={190} width={24} height={170} rx={3} fill="#efe9d8" stroke="rgba(0,0,0,0.25)" />
              <rect x={250} y={290} width={24} height={70} rx={3} fill={barwa.kolor ?? "#efe9d8"} />
            </g>
          )}
          <text x={40} y={422} fontSize={21} fill={C.muted} fontFamily={FONT}>
            {NAZWA_WSKAZNIKA[wsk]}:
          </text>
          <rect x={40} y={430} width={24} height={24} rx={6} fill={barwa.kolor ?? "transparent"} fillOpacity={barwa.kolor ? 0.3 + 0.7 * barwa.moc : 0} stroke={C.szklo} strokeWidth={1.4} />
          <text x={74} y={449} fontSize={23} fontWeight={700} fill={C.text} fontFamily={FONT}>
            {barwaDocelowa.nazwa}
          </text>
        </SvgPart>
      )}

      {/* ───── lupa ───── */}
      <g pointerEvents="none" opacity={0.7}>
        <circle cx={196} cy={318} r={13} fill="none" stroke={C.szklo} strokeWidth={1.6} />
        <line x1={204} y1={308} x2={LX - LR * 0.82} y2={LY - LR * 0.57} stroke={C.szklo} strokeWidth={1.2} strokeDasharray="5 5" />
        <line x1={205} y1={328} x2={LX - LR * 0.7} y2={LY + LR * 0.71} stroke={C.szklo} strokeWidth={1.2} strokeDasharray="5 5" />
      </g>
      <SvgPart id="lupa" anchor={[LX + LR * 0.74, LY - LR * 0.74]}>
        <circle cx={LX} cy={LY} r={LR} fill={wsk === "papierek" || wsk === "brak" ? C.woda : kolorCieczy(barwa, 0.45)} stroke={C.szklo} strokeWidth={2.4} />
      </SvgPart>
      <SvgPart id="woda" anchor={[LX - 20, LY + LR - 6]}>
        {rys("tlo")}
        {rys("nowa")}
      </SvgPart>
      <SvgPart id="sol">
        {rys("Na")}
        {rys("Cl")}
      </SvgPart>
      <SvgPart id="jon-oh" anchor={[494, 396]}>
        {rys("OH")}
        <Zdanie x={470} y={404} anchor="start" size={22} color={C.text} czesci={[{ w: "OH^-", kolor: C.minus }, `: ${nOH}`]} />
      </SvgPart>
      <SvgPart id="jon-h" anchor={[366, 396]}>
        {rys("H")}
        <Zdanie x={350} y={404} anchor="start" size={22} color={C.text} czesci={[{ w: "H^+", kolor: C.plus }, `: ${nH}`]} />
      </SvgPart>
      {tytr && <Zdanie x={LX} y={436} size={22} color={C.muted} czesci={["nowe cząsteczki ", { w: "H2O", kolor: C.accent }, `: ${nNowa}`]} />}
      {tytr && sol && <Zdanie x={LX} y={466} size={21} color={C.muted} czesci={["jony soli: ", { w: "Na^+" }, " i ", { w: "Cl^-" }]} />}

      {/* ───── skala pH ───── */}
      {pokazSkale && (
        <>
          <SvgPart id="skala" anchor={[SX1 - 6, SY - 24]}>
            <rect x={SX0} y={SY} width={SX1 - SX0} height={SH} rx={6} fill="rgba(255,255,255,0.04)" />
            {Array.from({ length: 56 }, (_, i) => {
              const p = (i + 0.5) / 4;
              const b = wsk === "brak" ? null : barwaWskaznika(wsk, p);
              if (!b || !b.kolor) return null;
              const w = (SX1 - SX0) / 56;
              return <rect key={i} x={SX0 + i * w - 0.3} y={SY} width={w + 0.6} height={SH} fill={b.kolor} opacity={0.3 + 0.7 * b.moc} />;
            })}
            <rect x={SX0} y={SY} width={SX1 - SX0} height={SH} rx={6} fill="none" stroke={C.szklo} strokeWidth={1.6} />
            <line x1={phX(7)} y1={SY - 4} x2={phX(7)} y2={SY + SH + 4} stroke={C.text} strokeWidth={1.6} opacity={0.7} />
            {[0, 2, 4, 6, 8, 10, 12, 14].map((v) => (
              <text key={v} x={phX(v)} y={SY + SH + 23} textAnchor="middle" fontSize={21} fill={C.muted} fontFamily={FONT}>
                {v}
              </text>
            ))}
            <text x={phX(7)} y={SY + SH + 23} textAnchor="middle" fontSize={21} fontWeight={700} fill={C.text} fontFamily={FONT}>
              7
            </text>
            <text x={phX(3)} y={592} textAnchor="middle" fontSize={21} fill={odcz === "kwasowy" ? C.text : C.dim} fontFamily={FONT}>
              odczyn kwasowy
            </text>
            <text x={phX(11)} y={592} textAnchor="middle" fontSize={21} fill={odcz === "zasadowy" ? C.text : C.dim} fontFamily={FONT}>
              odczyn zasadowy
            </text>
            {/* wskazówka */}
            <path d={`M${px - 10},${SY - 16} L${px + 10},${SY - 16} L${px},${SY - 2} Z`} fill={C.accent} />
            <line x1={px} y1={SY} x2={px} y2={SY + SH} stroke={C.accent} strokeWidth={2.4} />
            <text x={clamp(px, SX0 + 44, SX1 - 44)} y={SY - 22} textAnchor="middle" fontSize={23} fontWeight={700} fill={C.accent} fontFamily={FONT}>
              pH {fmt(phRys, 1)}
            </text>
          </SvgPart>
          {!tytr && !roztwor && (
            <SvgPart id="produkty" anchor={[phX(5), SY - 20]}>
              {PRODUKTY.map((p) => (
                <g
                  key={p.ph}
                  role="button"
                  tabIndex={0}
                  aria-label={`${p.nazwa}, pH około ${fmt(p.ph, 1)}`}
                  style={{ cursor: "pointer" }}
                  onClick={(ev) => {
                    ev.stopPropagation();
                    if (phSuwak !== p.ph) scene.setValue("ph", p.ph);
                  }}
                  onKeyDown={(ev) => {
                    if (ev.key === "Enter" || ev.key === " ") {
                      ev.preventDefault();
                      if (phSuwak !== p.ph) scene.setValue("ph", p.ph);
                    }
                  }}
                >
                  <rect x={phX(p.ph) - 9} y={SY - 8} width={18} height={SH + 16} fill="transparent" />
                  <circle cx={phX(p.ph)} cy={SY + SH / 2} r={6.5} fill={C.ink} stroke={C.text} strokeWidth={2} />
                </g>
              ))}
            </SvgPart>
          )}
        </>
      )}
    </SvgStage>
  );
}
