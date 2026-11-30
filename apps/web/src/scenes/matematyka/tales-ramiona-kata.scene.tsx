/**
 * Twierdzenie Talesa, układ klepsydry, twierdzenie odwrotne i odcinek łączący środki boków (SVG).
 * Scena spoza listy flagowej – zespół: R2b. Lekcje LO 2 rozszerzony „Twierdzenie Talesa i twierdzenie odwrotne”,
 * „Projekt badawczy: hipotezy…” (środki boków czworokąta) i powtórka klasy II.
 *
 * Tryby (`tryb`):
 * - "kat": ramiona kąta o wierzchołku O przecięte prostymi równoległymi k ∥ l (A, A′ ∈ k; B, B′ ∈ l). Trójkąt OBB′
 *   ma boki `ob`, `obp` (OB′) i `bbp` (BB′) – domyślnie 10, 15, 20 jak w lekcji. Punkt A przeciąga się po ramieniu
 *   (albo suwak `oa`) – prosta k jedzie równolegle, długości liczą się z modelu. Kawałki ramion od wierzchołka są
 *   niebieskie, dolne kawałki – fioletowe. `pokaz`: "ramiona" (OA : AB = OA′ : A′B′ i OA : OB = OA′ : OB′),
 *   "rownolegle" (AA′ : BB′ = OA : OB, a obok pułapka OA : AB – inna liczba), "trojkaty" (△OAA′ ∼ △OBB′).
 * - "klepsydra": trapez ABCD (AB ∥ CD) z przekątnymi przecinającymi się w S: AB = `ab`, CD = `cd`, AC = `ac`,
 *   wysokość `h` (umowna). Trójkąty CSD i ASB są podobne (kąty wierzchołkowe i naprzemianległe – `katy: true`),
 *   więc CS : AS = CD : AB. `wynik: false` ukrywa długości CS i AS.
 * - "odwrotne": trójkąt OBB′ (`ob` 12, `obp` 10, `bbp` 8), A na OB (`oa` 6) i A′ przeciągany po OB′ (`oap`).
 *   Prosta AA′ jest zielona, gdy OA : OB = OA′ : OB′ (wtedy AA′ ∥ BB′), różowa – gdy nie. `kontr: true` – cyrkiel
 *   z A o promieniu (OA : OB)·BB′ tnie ramię OB′ w dwóch punktach A′₁, A′₂: oba dają AA′ : BB′ = OA : OB,
 *   ale tylko jeden daje równoległość (kontrprzykład z lekcji).
 * - "srodki": `figura` "trojkat" – środki M, N boków PQ i PR: MN ∥ QR i |MN| = ½|QR|; "czworokat" – środki
 *   K, L, M, N boków czworokąta ABCD tworzą równoległobok (twierdzenie Varignona); `przekatna: true` pokazuje AC,
 *   do której KL i NM są równoległe. Wierzchołki przeciąga się (stan lokalny – wraca przy zmianie kroku).
 *
 * Elementy (id → YAML `parts`):
 *   kat: "ramiona", "rownolegle", "trojkaty", "proporcje";
 *   klepsydra: "podstawy", "przekatne", "trojkaty", "proporcje";
 *   odwrotne: "ramiona", "prosta-aa", "cyrkiel", "proporcje";
 *   srodki: "figura", "srodki", "odcinek-srodkow", "przekatna", "proporcje".
 * Stan (`params` / `state` / `controls`): tryb, pokaz, ob, obp, bbp, oa (kat, odwrotne; przeciąganie A zmienia `oa`
 *   przez setValue – w lekcji `oa` musi być suwakiem), oap (odwrotne – tak samo), kontr, ab, cd, ac, h, katy, wynik,
 *   figura, przekatna, krok (dokładność przeciągania, domyślnie 0,5).
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useStepLocal } from "./zegar-skoki-wspolne";
import { ulamekLubPrzyblizenie, useDragSvg } from "./parabola-z-parametrem-viete-wspolne";
import {
  LukKata,
  Odcinek,
  Panel,
  Punkt,
  Uchwyt,
  TLO,
  add,
  dist,
  kadr,
  katMiedzy,
  lerp,
  mul,
  rowne,
  rownolegle,
  stosunekTxt,
  sub,
  trojkatZBokow,
  wielokat,
  type V,
} from "./tales-ramiona-kata-wspolne";

const H = 440;
const num = (v: unknown, d: number) => {
  const n = Number(v);
  return v === null || v === undefined || v === "" || !Number.isFinite(n) ? d : n;
};
const r1 = (v: number) => liczba(v, 1);

type Row = { t: string; c?: string; bold?: boolean };

export default function TalesRamionaKata() {
  const scene = useScene();
  const trybIn = String(useSceneValue("tryb", "kat"));
  const pokaz = String(useSceneValue("pokaz", "ramiona"));
  const obIn = useSceneValue<unknown>("ob", null);
  const obpIn = useSceneValue<unknown>("obp", null);
  const bbpIn = useSceneValue<unknown>("bbp", null);
  const oaIn = useSceneValue<unknown>("oa", null);
  const oapIn = num(useSceneValue("oap", 5), 5);
  const kontr = useSceneValue<unknown>("kontr", false) === true;
  const ab = Math.max(1, num(useSceneValue("ab", 15), 15));
  const cd = Math.max(0.5, num(useSceneValue("cd", 9), 9));
  const acIn = num(useSceneValue("ac", 16), 16);
  const hIn = num(useSceneValue("h", 8), 8);
  const katy = useSceneValue<unknown>("katy", false) === true;
  const wynik = useSceneValue<unknown>("wynik", true) !== false;
  const figura = String(useSceneValue("figura", "trojkat")) === "czworokat" ? "czworokat" : "trojkat";
  const przekatna = useSceneValue<unknown>("przekatna", false) === true;
  const krok = Math.max(0.1, num(useSceneValue("krok", 0.5), 0.5));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 980);
  const wide = W >= 720;
  const fz = wide ? 1 : 1.25;
  const tryb = trybIn === "klepsydra" || trybIn === "odwrotne" || trybIn === "srodki" ? trybIn : "kat";

  // lokalne wierzchołki (tryb „srodki”)
  const startTroj: V[] = [
    [3.2, 7],
    [0.4, 0.6],
    [9.6, 1.6],
  ];
  const startCzw: V[] = [
    [0.6, 1.2],
    [7.8, 0.4],
    [9.4, 5.6],
    [2.6, 7.2],
  ];
  const [pts, setPts] = useStepLocal<V[]>(figura === "czworokat" ? startCzw : startTroj, `${tryb}|${figura}`);

  /* ── układ ── */
  const L = wide ? 24 : 12;
  const R = wide ? W - 330 : W - 12;
  const T = wide ? 56 : 52;
  const nRows = 4;
  const B = wide ? H - 20 : H - 18 - nRows * 24 - 8;
  const panelX = wide ? W - 312 : 16;
  const panelW = wide ? 296 : W - 32;
  const rowH = wide ? 30 : 24;
  const py0 = wide ? 96 : B + 30;
  const fsP = wide ? 17 : 14.5 * fz;
  const fsL = 14.5 * fz;

  let tytul = "";
  const rows: Row[] = [];
  let rysunek: ReactNode = null;
  let uchwyty: ReactNode = null;

  // przeciąganie (hooki zawsze, niezależnie od trybu); geometria bieżącego rysunku trafia do `geo` / `geoS`
  const geo = { current: null as null | { O: V; B: V; ob: number; oa: number; oap: number; klucz: "oa" | "oap"; fromS: (q: { x: number; y: number }) => V } };
  const geoS = { current: null as null | { fromS: (q: { x: number; y: number }) => V } };
  const dragA = useDragSvg(svgRef, (pt) => {
    const g = geo.current;
    if (!g) return;
    const w = g.fromS(pt);
    const d = sub(g.B, g.O);
    const t = ((w[0] - g.O[0]) * d[0] + (w[1] - g.O[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]);
    const v = Math.round(Math.max(krok, Math.min(g.ob - krok, t * g.ob)) / krok) * krok;
    const vv = Math.round(v * 1e6) / 1e6;
    if (g.klucz === "oa" ? vv !== g.oa : vv !== g.oap) scene.setValue(g.klucz, vv);
  });
  const przesunWierzcholek = (i: number) => (pt: { x: number; y: number }) => {
    if (!geoS.current) return;
    const w = geoS.current.fromS(pt);
    const c: V = [Math.max(0, Math.min(10, w[0])), Math.max(0, Math.min(7.6, w[1]))];
    if (i >= pts.length) return;
    const next = pts.slice();
    next[i] = c;
    setPts(next);
  };
  const dragV = [
    useDragSvg(svgRef, przesunWierzcholek(0)),
    useDragSvg(svgRef, przesunWierzcholek(1)),
    useDragSvg(svgRef, przesunWierzcholek(2)),
    useDragSvg(svgRef, przesunWierzcholek(3)),
  ];

  if (tryb === "kat") {
    const ob = Math.max(1, num(obIn, 10));
    const obp = Math.max(1, num(obpIn, 15));
    const bbp = Math.max(1, num(bbpIn, 20));
    const oa = Math.max(0.1, Math.min(ob - 0.1, num(oaIn, 4)));
    const tr = trojkatZBokow(obp, ob, bbp);
    const O = tr.R;
    const Bw = tr.P;
    const Bp = tr.Q;
    const t = oa / ob;
    const A = lerp(O, Bw, t);
    const Ap = lerp(O, Bp, t);
    const k = kadr([O, Bw, Bp, lerp(O, Bw, 1.12), lerp(O, Bp, 1.12)], L, R, T, B, 26);
    const s = k.toS;
    geo.current = { O, B: Bw, ob, oa, oap: 0, klucz: "oa", fromS: k.fromS };
    const srodek = s([(O[0] + Bw[0] + Bp[0]) / 3, (O[1] + Bw[1] + Bp[1]) / 3]);
    const oaL = oa;
    const abL = ob - oa;
    const oapL = obp * t;
    const apbpL = obp - oapL;
    const aapL = bbp * t;
    const pulapka = pokaz === "rownolegle";
    tytul = "k || l";
    const ext = (p: V, q: V, e: number): [V, V] => [lerp(p, q, -e), lerp(p, q, 1 + e)];
    const [k1, k2] = ext(A, Ap, 0.22);
    const [l1, l2] = ext(Bw, Bp, 0.12);
    rysunek = (
      <>
        {pokaz === "trojkaty" && (
          <SvgPart id="trojkaty" anchor={add(s(lerp(O, Bp, 0.75)), [26, 0])}>
            <path d={wielokat([s(O), s(Bw), s(Bp)])} fill={P.y} fillOpacity={0.12} stroke={P.y} strokeOpacity={0.5} strokeWidth={1.5} />
            <path d={wielokat([s(O), s(A), s(Ap)])} fill={P.x} fillOpacity={0.22} stroke={P.x} strokeWidth={2} />
          </SvgPart>
        )}
        {/* proste k i l */}
        <SvgPart id="rownolegle" anchor={add(s(l2), [-10, 24])}>
          <line x1={s(k1)[0]} y1={s(k1)[1]} x2={s(k2)[0]} y2={s(k2)[1]} stroke={P.muted} strokeWidth={1.6} />
          <line x1={s(l1)[0]} y1={s(l1)[1]} x2={s(l2)[0]} y2={s(l2)[1]} stroke={P.muted} strokeWidth={1.6} />
          <Odcinek p={s(A)} q={s(Ap)} kolor={pulapka ? P.accent : P.text} grubosc={pulapka ? 4 : 2.6} podpis={r1(aapL)} od={srodek} fs={fsL} odst={10} />
          <Odcinek p={s(Bw)} q={s(Bp)} kolor={pulapka ? P.accent : P.text} grubosc={pulapka ? 4 : 2.6} podpis={r1(bbp)} od={srodek} fs={fsL} odst={10} />
          <text x={s(k2)[0] + 6} y={s(k2)[1] + 5} fontSize={16 * fz} fontWeight={700} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            k
          </text>
          <text x={s(l2)[0] + 6} y={s(l2)[1] + 5} fontSize={16 * fz} fontWeight={700} fill={P.muted} fontFamily={FONT} pointerEvents="none">
            l
          </text>
          <rect x={s(l1)[0]} y={s(l1)[1] - 8} width={Math.abs(s(l2)[0] - s(l1)[0])} height={16} fill="transparent" />
        </SvgPart>
        {/* ramiona */}
        <SvgPart id="ramiona" anchor={add(s(lerp(O, Bw, 0.5)), [-34, 0])}>
          <line x1={s(Bw)[0]} y1={s(Bw)[1]} x2={s(lerp(O, Bw, 1.12))[0]} y2={s(lerp(O, Bw, 1.12))[1]} stroke={P.faint} strokeWidth={2} />
          <line x1={s(Bp)[0]} y1={s(Bp)[1]} x2={s(lerp(O, Bp, 1.12))[0]} y2={s(lerp(O, Bp, 1.12))[1]} stroke={P.faint} strokeWidth={2} />
          <Odcinek p={s(O)} q={s(A)} kolor={P.x} grubosc={5} podpis={r1(oaL)} od={srodek} fs={fsL} />
          <Odcinek p={s(A)} q={s(Bw)} kolor={P.y} grubosc={5} podpis={r1(abL)} od={srodek} fs={fsL} />
          <Odcinek p={s(O)} q={s(Ap)} kolor={P.x} grubosc={5} podpis={r1(oapL)} od={srodek} fs={fsL} />
          <Odcinek p={s(Ap)} q={s(Bp)} kolor={P.y} grubosc={5} podpis={r1(apbpL)} od={srodek} fs={fsL} />
        </SvgPart>
        <Punkt p={s(O)} nazwa="O" od={srodek} fs={16 * fz} />
        <Punkt p={s(Bw)} nazwa="B" od={srodek} fs={16 * fz} />
        <Punkt p={s(Bp)} nazwa="B′" od={srodek} fs={16 * fz} />
        <Punkt p={s(Ap)} nazwa="A′" od={srodek} fs={16 * fz} />
        <text x={s(A)[0] - 24 * fz} y={s(A)[1] - 6} textAnchor="end" fontSize={16 * fz} fontWeight={700} fill={P.accent} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
          A
        </text>
      </>
    );
    uchwyty = <Uchwyt p={s(A)} aria="Punkt A – przeciągnij po ramieniu" handlers={dragA} />;
    if (pokaz === "rownolegle") {
      rows.push({ t: `AA′ : BB′ = ${stosunekTxt(aapL, bbp)}`, c: P.accent, bold: true });
      rows.push({ t: `OA : OB = ${stosunekTxt(oaL, ob)} ✓`, c: P.x, bold: true });
      rows.push({ t: `OA : AB = ${stosunekTxt(oaL, abL)} ✗ pułapka`, c: P.warn, bold: true });
    } else if (pokaz === "trojkaty") {
      rows.push({ t: "△OAA′ ~ △OBB′ (kąt O wspólny, k || l)", c: P.text, bold: true });
      rows.push({ t: `skala: OA : OB = ${stosunekTxt(oaL, ob)}`, c: P.x, bold: true });
      rows.push({ t: `OA′ : OB′ = ${stosunekTxt(oapL, obp)}`, c: P.x });
      rows.push({ t: `AA′ : BB′ = ${stosunekTxt(aapL, bbp)}`, c: P.x });
    } else {
      rows.push({ t: `OA : AB = ${stosunekTxt(oaL, abL)}`, c: P.text, bold: true });
      rows.push({ t: `OA′ : A′B′ = ${stosunekTxt(oapL, apbpL)}`, c: P.text, bold: true });
      rows.push({ t: `OA : OB = OA′ : OB′ = ${ulamekLubPrzyblizenie(t)}`, c: P.x });
      rows.push({ t: "równe stosunki na obu ramionach ✓", c: P.accent, bold: true });
    }
  } else if (tryb === "klepsydra") {
    const h = Math.max(1, hIn);
    const ac = Math.max(h + 0.5, acIn);
    const cxw = Math.sqrt(ac * ac - h * h);
    const A: V = [0, 0];
    const Bw: V = [ab, 0];
    const C: V = [cxw, h];
    const D: V = [cxw - cd, h];
    const as = (ac * ab) / (ab + cd);
    const cs = ac - as;
    const S = lerp(A, C, as / ac);
    const k = kadr([A, Bw, C, D], L, R, T, B, 30);
    const s = k.toS;
    const srodek = s(S);
    tytul = "AB || CD";
    rysunek = (
      <>
        <SvgPart id="trojkaty" anchor={add(s(lerp(S, lerp(A, Bw, 0.5), 0.5)), [0, 0])}>
          <path d={wielokat([s(C), s(S), s(D)])} fill={P.y} fillOpacity={0.2} stroke="none" />
          <path d={wielokat([s(A), s(S), s(Bw)])} fill={P.x} fillOpacity={0.14} stroke="none" />
          {katy && (
            <>
              <LukKata w={s(S)} a={s(C)} b={s(D)} r={22} kolor={P.accent} />
              <LukKata w={s(S)} a={s(A)} b={s(Bw)} r={22} kolor={P.accent} />
              <LukKata w={s(C)} a={s(S)} b={s(D)} r={30} kolor={P.y} n={2} />
              <LukKata w={s(A)} a={s(S)} b={s(Bw)} r={30} kolor={P.y} n={2} />
            </>
          )}
        </SvgPart>
        <path d={wielokat([s(A), s(Bw), s(C), s(D)])} fill="none" stroke={P.faint} strokeWidth={2} pointerEvents="none" />
        <SvgPart id="podstawy" anchor={add(s(lerp(A, Bw, 0.8)), [0, 26])}>
          <Odcinek p={s(A)} q={s(Bw)} kolor={P.x} grubosc={4.5} podpis={`AB = ${r1(ab)}`} od={srodek} fs={fsL} />
          <Odcinek p={s(D)} q={s(C)} kolor={P.y} grubosc={4.5} podpis={`CD = ${r1(cd)}`} od={srodek} fs={fsL} />
        </SvgPart>
        <SvgPart id="przekatne" anchor={add(s(lerp(A, S, 0.4)), [-22, -16])}>
          <Odcinek p={s(Bw)} q={s(D)} kolor={P.muted} grubosc={2} przerywany />
          <Odcinek p={s(A)} q={s(S)} kolor={P.text} grubosc={3.2} podpis={wynik ? `AS = ${r1(as)}` : "AS = ?"} od={s(Bw)} fs={fsL} odst={12} />
          <Odcinek p={s(S)} q={s(C)} kolor={P.text} grubosc={3.2} podpis={wynik ? `CS = ${r1(cs)}` : "CS = ?"} od={s(Bw)} fs={fsL} odst={12} />
        </SvgPart>
        <Punkt p={s(A)} nazwa="A" od={srodek} fs={16 * fz} />
        <Punkt p={s(Bw)} nazwa="B" od={srodek} fs={16 * fz} />
        <Punkt p={s(C)} nazwa="C" od={srodek} fs={16 * fz} />
        <Punkt p={s(D)} nazwa="D" od={srodek} fs={16 * fz} />
        <Punkt p={s(S)} nazwa="S" od={s(lerp(A, D, 0.5))} kolor={P.accent} fs={16 * fz} />
      </>
    );
    rows.push({ t: "△CSD ~ △ASB", c: P.text, bold: true });
    rows.push({ t: `CS : AS = CD : AB = ${stosunekTxt(cd, ab)}`, c: P.accent, bold: true });
    rows.push({ t: `AC = ${r1(ac)}`, c: P.muted });
    if (wynik) rows.push({ t: `CS = ${r1(cs)},  AS = ${r1(as)}`, c: P.accent, bold: true });
  } else if (tryb === "odwrotne") {
    const ob = Math.max(1, num(obIn, 12));
    const obp = Math.max(1, num(obpIn, 10));
    const bbp = Math.max(1, num(bbpIn, 8));
    const oa = Math.max(0.1, Math.min(ob - 0.1, num(oaIn, 6)));
    const oap = Math.max(0.1, Math.min(obp - 0.1, oapIn));
    const tr = trojkatZBokow(obp, ob, bbp);
    const O = tr.R;
    const Bw = tr.P;
    const Bp = tr.Q;
    const A = lerp(O, Bw, oa / ob);
    const Ap = lerp(O, Bp, oap / obp);
    const k = kadr([O, Bw, Bp, lerp(O, Bp, 1.1), lerp(O, Bw, 1.1)], L, R, T, B, 28);
    const s = k.toS;
    geo.current = { O: O, B: Bp, ob: obp, oa, oap, klucz: "oap", fromS: k.fromS };
    const srodek = s([(O[0] + Bw[0] + Bp[0]) / 3, (O[1] + Bw[1] + Bp[1]) / 3]);
    const rown = rowne(oa / ob, oap / obp);
    const promien = (oa / ob) * bbp;
    // punkty przecięcia okręgu (A, promien) z odcinkiem OB′
    const d = sub(Bp, O);
    const f = sub(O, A);
    const qa = d[0] * d[0] + d[1] * d[1];
    const qb = 2 * (f[0] * d[0] + f[1] * d[1]);
    const qc = f[0] * f[0] + f[1] * f[1] - promien * promien;
    const disc = qb * qb - 4 * qa * qc;
    const cieciwy = disc >= 0 ? [(-qb - Math.sqrt(disc)) / (2 * qa), (-qb + Math.sqrt(disc)) / (2 * qa)].filter((t) => t > 0 && t < 1).sort((u, v) => u - v) : [];
    tytul = "Czy AA′ || BB′?";
    rysunek = (
      <>
        {kontr && (
          <SvgPart id="cyrkiel" anchor={add(s(A), [-promien * k.s * 0.72 - 10, -promien * k.s * 0.72])}>
            <circle cx={s(A)[0]} cy={s(A)[1]} r={promien * k.s} fill="none" stroke={P.y} strokeWidth={1.6} strokeDasharray="6 6" />
            {cieciwy.map((t, i) => {
              const p = s(lerp(O, Bp, t));
              return (
                <g key={i} pointerEvents="none">
                  <circle cx={p[0]} cy={p[1]} r={7} fill="none" stroke={P.y} strokeWidth={2.4} />
                  <text x={p[0] + 14} y={p[1] + 18} fontSize={13.5 * fz} fontWeight={700} fill={P.y} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke">
                    {`OA′ = ${r1(t * obp)}`}
                  </text>
                </g>
              );
            })}
          </SvgPart>
        )}
        <SvgPart id="ramiona" anchor={add(s(lerp(O, Bw, 0.5)), [-32, 0])}>
          <line x1={s(Bw)[0]} y1={s(Bw)[1]} x2={s(lerp(O, Bw, 1.1))[0]} y2={s(lerp(O, Bw, 1.1))[1]} stroke={P.faint} strokeWidth={2} />
          <line x1={s(Bp)[0]} y1={s(Bp)[1]} x2={s(lerp(O, Bp, 1.1))[0]} y2={s(lerp(O, Bp, 1.1))[1]} stroke={P.faint} strokeWidth={2} />
          <Odcinek p={s(O)} q={s(A)} kolor={P.x} grubosc={5} podpis={r1(oa)} od={srodek} fs={fsL} />
          <Odcinek p={s(A)} q={s(Bw)} kolor={P.y} grubosc={5} podpis={r1(ob - oa)} od={srodek} fs={fsL} />
          <Odcinek p={s(O)} q={s(Ap)} kolor={P.x} grubosc={5} podpis={r1(oap)} od={srodek} fs={fsL} />
          <Odcinek p={s(Ap)} q={s(Bp)} kolor={P.y} grubosc={5} podpis={r1(obp - oap)} od={srodek} fs={fsL} />
          <Odcinek p={s(Bw)} q={s(Bp)} kolor={P.text} grubosc={2.6} podpis={`BB′ = ${r1(bbp)}`} od={srodek} fs={fsL} odst={10} />
        </SvgPart>
        <SvgPart id="prosta-aa" anchor={add(s(lerp(A, Ap, 0.5)), [0, -26])}>
          <Odcinek p={s(lerp(A, Ap, -0.25))} q={s(lerp(A, Ap, 1.25))} kolor={rown ? P.accent : P.warn} grubosc={3.2} />
          <Odcinek p={s(A)} q={s(Ap)} kolor={rown ? P.accent : P.warn} grubosc={3.2} podpis={kontr ? `AA′ = ${r1(dist(A, Ap))}` : undefined} od={s(O)} fs={fsL} odst={-10} />
        </SvgPart>
        <Punkt p={s(O)} nazwa="O" od={srodek} fs={16 * fz} />
        <Punkt p={s(A)} nazwa="A" od={srodek} fs={16 * fz} />
        <Punkt p={s(Bw)} nazwa="B" od={srodek} fs={16 * fz} />
        <Punkt p={s(Bp)} nazwa="B′" od={srodek} fs={16 * fz} />
        <text x={s(Ap)[0] + 22 * fz} y={s(Ap)[1] - 8} fontSize={16 * fz} fontWeight={700} fill={P.accent} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
          A′
        </text>
      </>
    );
    uchwyty = <Uchwyt p={s(Ap)} aria="Punkt A′ – przeciągnij po ramieniu OB′" handlers={dragA} />;
    rows.push({ t: `OA : OB = ${stosunekTxt(oa, ob)}`, c: P.x, bold: true });
    rows.push({ t: `OA′ : OB′ = ${stosunekTxt(oap, obp)} ${rown ? "✓" : "✗"}`, c: rown ? P.x : P.warn, bold: true });
    if (kontr) rows.push({ t: `AA′ : BB′ = ${stosunekTxt(dist(A, Ap), bbp)}`, c: P.y });
    rows.push({
      t: rown ? "AA′ || BB′" : `AA′ nie jest równoległa do BB′ (${liczba(katMiedzy(A, Ap, Bw, Bp), 1)}°)`,
      c: rown ? P.accent : P.warn,
      bold: true,
    });
  } else {
    // środki boków
    const box: V[] = [
      [0, 0],
      [10, 7.6],
    ];
    const k = kadr(box, L, R, T, B, 18);
    const s = k.toS;
    geoS.current = { fromS: k.fromS };
    const p = pts.length === (figura === "czworokat" ? 4 : 3) ? pts : figura === "czworokat" ? startCzw : startTroj;
    if (figura === "trojkat") {
      const [Pp, Q, Rr] = p as [V, V, V];
      const M = lerp(Pp, Q, 0.5);
      const N = lerp(Pp, Rr, 0.5);
      const srodek = s([(Pp[0] + Q[0] + Rr[0]) / 3, (Pp[1] + Q[1] + Rr[1]) / 3]);
      const rown = rownolegle(M, N, Q, Rr);
      tytul = "M, N – środki boków";
      rysunek = (
        <>
          <SvgPart id="figura" anchor={add(s(lerp(Pp, Q, 0.25)), [-26, 0])}>
            <path d={wielokat([s(Pp), s(Q), s(Rr)])} fill={P.text} fillOpacity={0.04} stroke="none" />
            <Odcinek p={s(Pp)} q={s(M)} kolor={P.text} grubosc={2.6} kreska={1} />
            <Odcinek p={s(M)} q={s(Q)} kolor={P.text} grubosc={2.6} kreska={1} />
            <Odcinek p={s(Pp)} q={s(N)} kolor={P.text} grubosc={2.6} kreska={2} />
            <Odcinek p={s(N)} q={s(Rr)} kolor={P.text} grubosc={2.6} kreska={2} />
            <Odcinek p={s(Q)} q={s(Rr)} kolor={P.x} grubosc={4} podpis={`|QR| = ${r1(dist(Q, Rr))}`} od={srodek} fs={fsL} />
          </SvgPart>
          <SvgPart id="odcinek-srodkow" anchor={add(s(lerp(M, N, 0.5)), [0, -24])}>
            <Odcinek p={s(M)} q={s(N)} kolor={P.accent} grubosc={4.5} podpis={`|MN| = ${r1(dist(M, N))}`} od={s(Q)} fs={fsL} />
          </SvgPart>
          <SvgPart id="srodki" anchor={add(s(M), [-24, 0])}>
            <Punkt p={s(M)} nazwa="M" od={srodek} kolor={P.accent} fs={16 * fz} />
            <Punkt p={s(N)} nazwa="N" od={srodek} kolor={P.accent} fs={16 * fz} />
          </SvgPart>
          <Punkt p={s(Pp)} nazwa="P" od={srodek} fs={16 * fz} r={4} />
          <Punkt p={s(Q)} nazwa="Q" od={srodek} fs={16 * fz} r={4} />
          <Punkt p={s(Rr)} nazwa="R" od={srodek} fs={16 * fz} r={4} />
        </>
      );
      uchwyty = p.map((v, i) => <Uchwyt key={i} p={s(v)} kolor={P.text} aria={`Wierzchołek ${"PQR"[i]} – przeciągnij`} handlers={dragV[i]!} />);
      rows.push({ t: `|MN| = ${r1(dist(M, N))},  |QR| = ${r1(dist(Q, Rr))}`, c: P.text, bold: true });
      rows.push({ t: `|MN| : |QR| = ${ulamekLubPrzyblizenie(dist(M, N) / dist(Q, Rr))}`, c: P.accent, bold: true });
      rows.push({ t: rown ? "MN || QR ✓" : "MN nie jest równoległy do QR", c: rown ? P.accent : P.warn, bold: true });
      rows.push({ t: "Przeciągaj wierzchołki – to się nie zmienia.", c: P.muted });
    } else {
      const [A, Bv, C, D] = p as [V, V, V, V];
      const K = lerp(A, Bv, 0.5);
      const Lm = lerp(Bv, C, 0.5);
      const M = lerp(C, D, 0.5);
      const N = lerp(D, A, 0.5);
      const srodek = s([(A[0] + Bv[0] + C[0] + D[0]) / 4, (A[1] + Bv[1] + C[1] + D[1]) / 4]);
      const r1ok = rownolegle(K, Lm, N, M);
      const r2ok = rownolegle(Lm, M, K, N);
      tytul = "K, L, M, N – środki boków";
      rysunek = (
        <>
          <SvgPart id="figura" anchor={add(s(lerp(A, D, 0.3)), [-26, 0])}>
            <path d={wielokat([s(A), s(Bv), s(C), s(D)])} fill={P.text} fillOpacity={0.04} stroke={P.text} strokeOpacity={0.85} strokeWidth={2.4} strokeLinejoin="round" />
          </SvgPart>
          {przekatna && (
            <SvgPart id="przekatna" anchor={add(s(lerp(A, C, 0.62)), [18, -18])}>
              <Odcinek p={s(A)} q={s(C)} kolor={P.x} grubosc={2.4} przerywany podpis={`|AC| = ${r1(dist(A, C))}`} od={s(Bv)} fs={fsL} />
            </SvgPart>
          )}
          <SvgPart id="odcinek-srodkow" anchor={add(s(lerp(K, Lm, 0.5)), [20, 18])}>
            <path d={wielokat([s(K), s(Lm), s(M), s(N)])} fill={P.accent} fillOpacity={0.1} stroke="none" />
            <Odcinek p={s(K)} q={s(Lm)} kolor={P.accent} grubosc={4} podpis={r1(dist(K, Lm))} od={srodek} fs={fsL} odst={-6} kreska={1} />
            <Odcinek p={s(N)} q={s(M)} kolor={P.accent} grubosc={4} podpis={r1(dist(N, M))} od={srodek} fs={fsL} odst={-6} kreska={1} />
            <Odcinek p={s(Lm)} q={s(M)} kolor={P.y} grubosc={4} podpis={r1(dist(Lm, M))} od={srodek} fs={fsL} odst={-6} kreska={2} />
            <Odcinek p={s(K)} q={s(N)} kolor={P.y} grubosc={4} podpis={r1(dist(K, N))} od={srodek} fs={fsL} odst={-6} kreska={2} />
          </SvgPart>
          <SvgPart id="srodki" anchor={add(s(K), [0, 26])}>
            {(
              [
                [K, "K"],
                [Lm, "L"],
                [M, "M"],
                [N, "N"],
              ] as [V, string][]
            ).map(([v, n]) => (
              <Punkt key={n} p={s(v)} nazwa={n} od={srodek} kolor={P.accent} fs={16 * fz} />
            ))}
          </SvgPart>
          {(
            [
              [A, "A"],
              [Bv, "B"],
              [C, "C"],
              [D, "D"],
            ] as [V, string][]
          ).map(([v, n]) => (
            <text key={n} x={s(v)[0] + (s(v)[0] - srodek[0] > 0 ? 18 : -18)} y={s(v)[1] + (s(v)[1] - srodek[1] > 0 ? 22 : -14)} textAnchor="middle" fontSize={16 * fz} fontWeight={700} fill={P.text} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
              {n}
            </text>
          ))}
        </>
      );
      uchwyty = p.map((v, i) => <Uchwyt key={i} p={s(v)} kolor={P.text} aria={`Wierzchołek ${"ABCD"[i]} – przeciągnij`} handlers={dragV[i]!} />);
      rows.push({ t: `${r1ok ? "KL || NM" : "KL, NM nierównoległe"},  |KL| = |NM| = ${r1(dist(K, Lm))}`, c: P.accent, bold: true });
      rows.push({ t: `${r2ok ? "LM || KN" : "LM, KN nierównoległe"},  |LM| = |KN| = ${r1(dist(Lm, M))}`, c: P.y, bold: true });
      if (przekatna) rows.push({ t: `KL || AC || NM,  |AC| = ${r1(dist(A, C))} = 2 · ${r1(dist(K, Lm))}`, c: P.x });
      rows.push({ t: "Przeciągaj wierzchołki A, B, C, D.", c: P.muted });
    }
  }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${tytul}: ${rows.map((r) => r.t).join("; ")}`}>
      <text x={18} y={32} fontSize={wide ? 21 : 20} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
        {tytul}
      </text>
      {rysunek}
      <SvgPart id="proporcje" anchor={[panelX + panelW - 12, py0 - 24]}>
        <rect x={panelX - 6} y={py0 - rowH + 2} width={panelW} height={rows.length * rowH + 4} fill="transparent" />
        <Panel x={panelX} y={py0} w={panelW} rowH={rowH} fs={fsP} rows={rows} />
      </SvgPart>
      {uchwyty}
    </SvgStage>
  );
}
