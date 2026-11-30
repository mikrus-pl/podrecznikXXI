/**
 * Środkowe i środek ciężkości, dwusieczna kąta wewnętrznego w trójkącie (SVG). Scena spoza listy flagowej –
 * zespół: R2b. Lekcje LO 2 rozszerzony „Twierdzenie o środkowych i twierdzenie o dwusiecznej…” i powtórka klasy II.
 *
 * Tryb "srodkowe": trójkąt ABC (wierzchołki przeciąga się – stan lokalny, wraca przy zmianie kroku; albo gotowy
 *   `trojkat`: "prostopadle" – środkowe AD = 9 i BE = 12 przecinają się pod kątem prostym, jak w przykładzie 1).
 *   D, E, F – środki boków BC, AC, AB; S – środek ciężkości. `etap`:
 *   1 – jedna środkowa CF dzieli trójkąt na dwie części o równych polach (ta sama wysokość, równe podstawy),
 *   2 – trzy środkowe w jednym punkcie S,
 *   3 – podział 2 : 1 (każda środkowa pocięta na trzy równe kawałki, dwa od wierzchołka),
 *   4 – sześć małych trójkątów o równych polach,
 *   5 – dowód: ED ∥ AB i |ED| = ½|AB|, trójkąty SAB i SDE podobne w skali 2.
 *   Długości liczone z modelu (w jednostkach rysunku; przy „prostopadle” w cm).
 * Tryb "dwusieczna": trójkąt o bokach `ac`, `bc`, `ab` (AB poziomo), dwusieczna CD kąta C (dwa równe kąty α).
 *   D dzieli AB w stosunku AC : BC – dłuższy kawałek przy dłuższym boku. `srodek: true` – środek M boku AB
 *   dla porównania (D ≠ M, gdy AC ≠ BC). `dowod` (0–3): 1 – prosta przez B równoległa do CD przecina
 *   przedłużenie AC w E, 2 – kąty przy E i przy B też mają miarę α, więc |CE| = |BC|, 3 – Tales w kącie A:
 *   AD : DB = AC : CE = AC : BC. `jedn` – jednostka podpisów ("m", "cm" albo "").
 *
 * Elementy (id → YAML `parts`):
 *   srodkowe: "trojkat", "srodkowe", "srodek-ciezkosci", "podzial", "pola", "dowod", "obliczenia";
 *   dwusieczna: "trojkat", "dwusieczna", "katy", "odcinki", "srodek", "dowod", "obliczenia".
 * Stan (`params` / `state` / `controls`): tryb ("srodkowe" | "dwusieczna"), etap (1–5), trojkat ("dowolny" |
 *   "prostopadle"), ac, bc, ab, jedn, srodek (bool), dowod (0–3), wynik (bool, domyślnie true; false – długości
 *   AD i BD zakryte „?”, do pytań w powtórce).
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useStepLocal } from "./zegar-skoki-wspolne";
import { ulamekLubPrzyblizenie, useDragSvg } from "./parabola-z-parametrem-viete-wspolne";
import { LukKata, Odcinek, Panel, Punkt, TLO, Uchwyt, add, cross, dist, kadr, lerp, mul, sub, trojkatZBokow, wielokat, type V } from "./tales-ramiona-kata-wspolne";

const H = 440;
const num = (v: unknown, d: number) => {
  const n = Number(v);
  return v === null || v === undefined || v === "" || !Number.isFinite(n) ? d : n;
};
const r1 = (v: number) => liczba(v, 1);
const pole = (a: V, b: V, c: V) => Math.abs(cross(sub(b, a), sub(c, a))) / 2;
const sr3 = (a: V, b: V, c: V): V => [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3];

type Row = { t: string; c?: string; bold?: boolean };

export default function SrodkoweIDwusiecznaTrojkata() {
  const tryb = String(useSceneValue("tryb", "srodkowe")) === "dwusieczna" ? "dwusieczna" : "srodkowe";
  const etap = Math.max(1, Math.min(5, Math.round(num(useSceneValue("etap", 3), 3))));
  const trojkatIn = String(useSceneValue("trojkat", "dowolny"));
  const acIn = num(useSceneValue("ac", 60), 60);
  const bcIn = num(useSceneValue("bc", 90), 90);
  const abIn = num(useSceneValue("ab", 100), 100);
  const jednIn = useSceneValue<unknown>("jedn", "m");
  const srodekOn = useSceneValue<unknown>("srodek", false) === true;
  const dowod = Math.max(0, Math.min(3, Math.round(num(useSceneValue("dowod", 0), 0))));
  const wynik = useSceneValue<unknown>("wynik", true) !== false;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 980);
  const wide = W >= 720;
  const fz = wide ? 1 : 1.25;
  const jedn = typeof jednIn === "string" ? jednIn : "";
  const u = (v: number) => `${r1(v)}${jedn ? ` ${jedn}` : ""}`;

  const prostopadle = trojkatIn === "prostopadle";
  // przykład 1: S = (0, 0), A = (−6, 0), B = (0, −8), C = (6, 8) → AD = 9, BE = 12, AD ⊥ BE
  const start: V[] = prostopadle
    ? [
        [-6, 0],
        [0, -8],
        [6, 8],
      ]
    : [
        [0.6, 0.8],
        [9.4, 0.4],
        [3.4, 7.4],
      ];
  const [pts, setPts] = useStepLocal<V[]>(start, `${tryb}|${trojkatIn}`);

  const L = wide ? 24 : 12;
  const R = wide ? W - 330 : W - 12;
  const T = wide ? 56 : 50;
  const B = wide ? H - 20 : H - 18 - 4 * 24 - 8;
  const panelX = wide ? W - 312 : 16;
  const panelW = wide ? 296 : W - 32;
  const rowH = wide ? 30 : 24;
  const py0 = wide ? 96 : B + 30;
  const fsP = wide ? 17 : 14.5 * fz;
  const fsL = 14.5 * fz;
  const fsN = 16 * fz;

  // kadr: dla przeciąganego trójkąta stałe pudełko (rysunek nie skacze), dla gotowych – dopasowany
  const box: V[] = prostopadle
    ? [
        [-7.5, -9],
        [7.5, 9],
      ]
    : [
        [0, 0],
        [10, 7.6],
      ];
  const kS = kadr(box, L, R, T, B, 20);
  const przesun = (i: number) => (pt: { x: number; y: number }) => {
    const w = kS.fromS(pt);
    const c: V = [Math.max(box[0]![0], Math.min(box[1]![0], w[0])), Math.max(box[0]![1], Math.min(box[1]![1], w[1]))];
    const next = pts.slice();
    next[i] = c;
    setPts(next);
  };
  const dv = [useDragSvg(svgRef, przesun(0)), useDragSvg(svgRef, przesun(1)), useDragSvg(svgRef, przesun(2))];

  let tytul = "";
  const rows: Row[] = [];
  let rysunek: ReactNode = null;
  let uchwyty: ReactNode = null;

  if (tryb === "srodkowe") {
    const s = kS.toS;
    const [A, Bv, C] = (pts.length === 3 ? pts : start) as [V, V, V];
    const D = lerp(Bv, C, 0.5);
    const E = lerp(A, C, 0.5);
    const F = lerp(A, Bv, 0.5);
    const S = sr3(A, Bv, C);
    const Pc = pole(A, Bv, C);
    const srodek = s(S);
    const jd = prostopadle ? " cm" : "";
    tytul = etap === 1 ? "Środkowa CF" : etap === 5 ? "Dlaczego 2 : 1?" : "Środkowe i środek ciężkości";
    const med: [V, V, string][] = [
      [A, D, "AD"],
      [Bv, E, "BE"],
      [C, F, "CF"],
    ];
    const widoczne = etap === 1 ? [med[2]!] : etap === 5 ? [med[0]!, med[1]!] : med;
    rysunek = (
      <>
        {/* pola */}
        {(etap === 1 || etap === 4) && (
          <SvgPart id="pola" anchor={add(s(lerp(F, C, 0.5)), [30, 10])}>
            {etap === 1 ? (
              <>
                <path d={wielokat([s(A), s(F), s(C)])} fill={P.x} fillOpacity={0.2} />
                <path d={wielokat([s(F), s(Bv), s(C)])} fill={P.y} fillOpacity={0.2} />
                {[
                  [A, F, C, P.x],
                  [F, Bv, C, P.y],
                ].map(([a, b, c, col], i) => {
                  const m = s(sr3(a as V, b as V, c as V));
                  return (
                    <text key={i} x={m[0]} y={m[1] + 6} textAnchor="middle" fontSize={fsL} fontWeight={700} fill={col as string} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
                      {r1(pole(a as V, b as V, c as V))}
                    </text>
                  );
                })}
              </>
            ) : (
              ([
                [A, F, S],
                [F, Bv, S],
                [Bv, D, S],
                [D, C, S],
                [C, E, S],
                [E, A, S],
              ] as [V, V, V][]).map(([a, b, c], i) => {
                const m = s(sr3(a, b, c));
                return (
                  <g key={i}>
                    <path d={wielokat([s(a), s(b), s(c)])} fill={i % 2 ? P.y : P.x} fillOpacity={0.22} />
                    <text x={m[0]} y={m[1] + 5} textAnchor="middle" fontSize={13 * fz} fontWeight={700} fill={P.text} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
                      {r1(pole(a, b, c))}
                    </text>
                  </g>
                );
              })
            )}
          </SvgPart>
        )}
        {/* dowód: ED ∥ AB, trójkąty SAB i SDE */}
        {etap === 5 && (
          <SvgPart id="dowod" anchor={add(s(lerp(E, D, 0.5)), [0, -22])}>
            <path d={wielokat([s(S), s(A), s(Bv)])} fill={P.x} fillOpacity={0.2} />
            <path d={wielokat([s(S), s(D), s(E)])} fill={P.y} fillOpacity={0.32} />
            <Odcinek p={s(E)} q={s(D)} kolor={P.y} grubosc={4} podpis={`|ED| = ${r1(dist(E, D))}${jd}`} od={s(S)} fs={fsL} />
            <Odcinek p={s(A)} q={s(Bv)} kolor={P.x} grubosc={4} podpis={`|AB| = ${r1(dist(A, Bv))}${jd}`} od={s(C)} fs={fsL} />
          </SvgPart>
        )}
        <SvgPart id="trojkat" anchor={add(s(lerp(A, C, 0.3)), [-26, 0])}>
          <path d={wielokat([s(A), s(Bv), s(C)])} fill="none" stroke={P.text} strokeWidth={2.6} strokeLinejoin="round" />
        </SvgPart>
        <SvgPart id="srodkowe" anchor={add(s(lerp(C, F, 0.25)), [22, 0])}>
          {widoczne.map(([p, q, n]) => (
            <g key={n}>
              <line x1={s(p)[0]} y1={s(p)[1]} x2={s(q)[0]} y2={s(q)[1]} stroke={P.accent} strokeWidth={3} />
              <line x1={s(p)[0]} y1={s(p)[1]} x2={s(q)[0]} y2={s(q)[1]} stroke="transparent" strokeWidth={16} />
            </g>
          ))}
          {/* równe połowy boków */}
          {widoczne.map(([, , n]) => {
            const [p1, p2] = n === "AD" ? [Bv, C] : n === "BE" ? [A, C] : [A, Bv];
            const mid = lerp(p1, p2, 0.5);
            return (
              <g key={`k${n}`} pointerEvents="none">
                {[lerp(p1, mid, 0.5), lerp(mid, p2, 0.5)].map((c, j) => {
                  const d = sub(s(p2), s(p1));
                  const l = Math.hypot(d[0], d[1]) || 1;
                  const nn: V = [(-d[1] / l) * 7, (d[0] / l) * 7];
                  const cc = s(c);
                  const ile = n === "AD" ? 1 : n === "BE" ? 2 : 3;
                  return Array.from({ length: ile }, (_, q) => {
                    const off = mul([d[0] / l, d[1] / l], (q - (ile - 1) / 2) * 5);
                    return <line key={`${j}-${q}`} x1={cc[0] + off[0] - nn[0]} y1={cc[1] + off[1] - nn[1]} x2={cc[0] + off[0] + nn[0]} y2={cc[1] + off[1] + nn[1]} stroke={P.text} strokeWidth={2} />;
                  });
                })}
              </g>
            );
          })}
        </SvgPart>
        {etap === 3 && (
          <SvgPart id="podzial" anchor={add(s(lerp(A, D, 0.33)), [0, -24])}>
            {med.map(([p, q, n]) =>
              [1, 2].map((j) => {
                const c = s(lerp(p, q, j / 3));
                return <circle key={`${n}${j}`} cx={c[0]} cy={c[1]} r={4.5} fill={j === 2 ? P.accent : P.text} stroke={TLO} strokeWidth={1.5} pointerEvents="none" />;
              }),
            )}
            {med.map(([p, q, n]) => (
              <Odcinek key={`l${n}`} p={s(p)} q={s(S)} kolor="transparent" grubosc={1} podpis="2" od={srodek} fs={13 * fz} odst={-20} kolorPodpisu={P.accent} />
            ))}
            {med.map(([, q, n]) => (
              <Odcinek key={`r${n}`} p={s(S)} q={s(q)} kolor="transparent" grubosc={1} podpis="1" od={srodek} fs={13 * fz} odst={-20} kolorPodpisu={P.accent} />
            ))}
          </SvgPart>
        )}
        {etap >= 2 && (
          <SvgPart id="srodek-ciezkosci" anchor={add(srodek, [24, 22])}>
            <circle cx={srodek[0]} cy={srodek[1]} r={7.5} fill={P.accent} stroke={TLO} strokeWidth={2} />
            <text x={srodek[0] + 12} y={srodek[1] - 10} fontSize={fsN} fontWeight={700} fill={P.accent} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
              S
            </text>
          </SvgPart>
        )}
        {(
          [
            [D, "D", etap !== 1],
            [E, "E", etap !== 1],
            [F, "F", etap !== 5],
          ] as [V, string, boolean][]
        ).map(([v, n, on]) => (on ? <Punkt key={n} p={s(v)} nazwa={n} od={srodek} fs={fsN} r={4.5} /> : null))}
        {(
          [
            [A, "A"],
            [Bv, "B"],
            [C, "C"],
          ] as [V, string][]
        ).map(([v, n]) => {
          const q = s(v);
          const d = sub(q, srodek);
          const l = Math.hypot(d[0], d[1]) || 1;
          return (
            <text key={n} x={q[0] + (d[0] / l) * 24} y={q[1] + (d[1] / l) * 24 + 6} textAnchor="middle" fontSize={fsN} fontWeight={700} fill={P.text} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
              {n}
            </text>
          );
        })}
      </>
    );
    uchwyty = [A, Bv, C].map((v, i) => <Uchwyt key={i} p={s(v)} kolor={P.text} aria={`Wierzchołek ${"ABC"[i]} – przeciągnij`} handlers={dv[i]!} />);
    const AD = dist(A, D);
    const AS = dist(A, S);
    const SD = dist(S, D);
    if (etap === 1) {
      rows.push({ t: `|AF| = |FB| = ${r1(dist(A, F))}${jd}`, c: P.text, bold: true });
      rows.push({ t: `pola: ${r1(pole(A, F, C))} i ${r1(pole(F, Bv, C))} – równe`, c: P.accent, bold: true });
      rows.push({ t: "ta sama wysokość z C, równe podstawy", c: P.muted });
    } else if (etap === 2) {
      rows.push({ t: "trzy środkowe: AD, BE, CF", c: P.text, bold: true });
      rows.push({ t: "przecinają się w jednym punkcie S", c: P.accent, bold: true });
      rows.push({ t: "Przeciągaj wierzchołki – zawsze jeden punkt.", c: P.muted });
    } else if (etap === 3) {
      rows.push({ t: `|AD| = ${r1(AD)}${jd}`, c: P.text, bold: true });
      rows.push({ t: `|AS| = ${r1(AS)}${jd},  |SD| = ${r1(SD)}${jd}`, c: P.accent, bold: true });
      rows.push({ t: `|AS| : |SD| = ${ulamekLubPrzyblizenie(AS / SD)} : 1`, c: P.accent, bold: true });
      if (prostopadle) rows.push({ t: `|BS| = ${r1(dist(Bv, S))}${jd},  |AB| = ${r1(dist(A, Bv))}${jd}`, c: P.muted });
    } else if (etap === 4) {
      rows.push({ t: `pole △ABC = ${r1(Pc)}${prostopadle ? " cm²" : ""}`, c: P.text, bold: true });
      rows.push({ t: `każdy z 6 trójkątów: ${r1(Pc / 6)}${prostopadle ? " cm²" : ""}`, c: P.accent, bold: true });
      rows.push({ t: "= 1/6 pola całego trójkąta", c: P.accent });
    } else {
      rows.push({ t: "E, D – środki boków AC i BC", c: P.text, bold: true });
      rows.push({ t: `ED || AB,  |AB| : |ED| = ${ulamekLubPrzyblizenie(dist(A, Bv) / dist(E, D))}`, c: P.y, bold: true });
      rows.push({ t: "△SAB ~ △SDE w skali 2", c: P.x, bold: true });
      rows.push({ t: `|SA| : |SD| = ${ulamekLubPrzyblizenie(AS / SD)} : 1`, c: P.accent, bold: true });
    }
  } else {
    const ac = Math.max(0.5, acIn);
    const bc = Math.max(0.5, bcIn);
    const ab = Math.max(0.5, abIn);
    const tr = trojkatZBokow(bc, ac, ab);
    const A = tr.P;
    const Bv = tr.Q;
    const C = tr.R;
    tytul = "Dwusieczna kąta C";
    if (!tr.ok) {
      rysunek = (
        <text x={W / 2} y={(T + B) / 2} textAnchor="middle" fontSize={17 * fz} fontWeight={700} fill={P.warn} fontFamily={FONT}>
          Taki trójkąt nie istnieje – sprawdź nierówność trójkąta.
        </text>
      );
      rows.push({ t: `AC = ${u(ac)}, BC = ${u(bc)}, AB = ${u(ab)}`, c: P.warn, bold: true });
    } else {
      const ad = (ab * ac) / (ac + bc);
      const bd = ab - ad;
      const D = lerp(A, Bv, ad / ab);
      const M = lerp(A, Bv, 0.5);
      // E: przedłużenie AC za C, |CE| = |BC|
      const E = add(C, mul(sub(C, A), bc / ac));
      const pts2: V[] = dowod >= 1 ? [A, Bv, C, E] : [A, Bv, C];
      const k = kadr(pts2, L, R, T, B, dowod >= 1 ? 24 : 34);
      const krotko = dowod >= 1;
      const s = k.toS;
      const srodek = s(sr3(A, Bv, C));
      rysunek = (
        <>
          {dowod >= 1 && (
            <SvgPart id="dowod" anchor={add(s(lerp(Bv, E, 0.5)), [26, 0])}>
              <Odcinek p={s(C)} q={s(E)} kolor={P.y} grubosc={2.6} przerywany podpis={dowod >= 2 ? u(bc) : undefined} od={s(Bv)} fs={fsL} />
              <Odcinek p={s(Bv)} q={s(E)} kolor={P.y} grubosc={2.6} />
              {dowod >= 2 && <path d={wielokat([s(C), s(Bv), s(E)])} fill={P.y} fillOpacity={0.12} stroke="none" />}
              {dowod >= 2 && <LukKata w={s(E)} a={s(C)} b={s(Bv)} r={26} kolor={P.accent} />}
              {dowod >= 2 && <LukKata w={s(Bv)} a={s(C)} b={s(E)} r={26} kolor={P.accent} />}
              <Punkt p={s(E)} nazwa="E" od={srodek} fs={fsN} r={4.5} />
            </SvgPart>
          )}
          <SvgPart id="trojkat" anchor={add(s(lerp(A, C, 0.35)), [-28, 0])}>
            <path d={wielokat([s(A), s(Bv), s(C)])} fill={P.text} fillOpacity={0.03} stroke="none" />
            <Odcinek p={s(A)} q={s(C)} kolor={P.x} grubosc={4} podpis={krotko ? u(ac) : `AC = ${u(ac)}`} od={srodek} fs={fsL} />
            <Odcinek p={s(Bv)} q={s(C)} kolor={P.y} grubosc={4} podpis={krotko ? u(bc) : `BC = ${u(bc)}`} od={srodek} fs={fsL} />
          </SvgPart>
          <SvgPart id="odcinki" anchor={add(s(lerp(A, D, 0.5)), [0, 34])}>
            <Odcinek p={s(A)} q={s(D)} kolor={P.x} grubosc={5} podpis={wynik ? (krotko ? u(ad) : `AD = ${u(ad)}`) : "AD = ?"} od={srodek} fs={fsL} />
            <Odcinek p={s(D)} q={s(Bv)} kolor={P.y} grubosc={5} podpis={wynik ? (krotko ? u(bd) : `BD = ${u(bd)}`) : "BD = ?"} od={srodek} fs={fsL} />
          </SvgPart>
          <SvgPart id="dwusieczna" anchor={add(s(lerp(C, D, 0.45)), [18, 0])}>
            <line x1={s(C)[0]} y1={s(C)[1]} x2={s(D)[0]} y2={s(D)[1]} stroke={P.accent} strokeWidth={3.2} />
            <line x1={s(C)[0]} y1={s(C)[1]} x2={s(D)[0]} y2={s(D)[1]} stroke="transparent" strokeWidth={16} />
          </SvgPart>
          <SvgPart id="katy" anchor={add(s(C), [0, 46])}>
            <LukKata w={s(C)} a={s(A)} b={s(D)} r={30} kolor={P.accent} />
            <LukKata w={s(C)} a={s(D)} b={s(Bv)} r={36} kolor={P.accent} />
          </SvgPart>
          {srodekOn && (
            <SvgPart id="srodek" anchor={add(s(M), [0, -26])}>
              <circle cx={s(M)[0]} cy={s(M)[1]} r={6} fill="none" stroke={P.text} strokeWidth={2.4} />
              <text x={s(M)[0]} y={s(M)[1] - 12} textAnchor="middle" fontSize={fsN} fontWeight={700} fill={P.text} fontFamily={FONT} stroke={TLO} strokeWidth={4} paintOrder="stroke" pointerEvents="none">
                M
              </text>
            </SvgPart>
          )}
          <Punkt p={s(A)} nazwa="A" od={srodek} fs={fsN} r={4.5} />
          <Punkt p={s(Bv)} nazwa="B" od={srodek} fs={fsN} r={4.5} />
          <Punkt p={s(C)} nazwa="C" od={srodek} fs={fsN} r={4.5} />
          <Punkt p={s(D)} nazwa="D" od={s(C)} fs={fsN} r={5} kolor={P.accent} />
        </>
      );
      rows.push({ t: `AD : BD = AC : BC = ${liczba(ac)} : ${liczba(bc)} = ${ulamekLubPrzyblizenie(ac / bc)}`, c: P.accent, bold: true });
      rows.push({ t: wynik ? `AD = ${u(ad)},  BD = ${u(bd)}` : `AD + BD = ${u(ab)},  AD = ?`, c: P.text, bold: true });
      if (srodekOn && wynik) rows.push({ t: `środek M: AM = ${u(ab / 2)} → |MD| = ${u(Math.abs(ab / 2 - ad))}`, c: P.muted });
      if (dowod >= 2) rows.push({ t: `△CBE: dwa kąty α → |CE| = |BC| = ${u(bc)}`, c: P.y, bold: true });
      if (dowod >= 3) rows.push({ t: `Tales (kąt A): AD : DB = AC : CE`, c: P.x, bold: true });
    }
  }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${tytul}: ${rows.map((r) => r.t).join("; ")}`}>
      <text x={18} y={32} fontSize={wide ? 21 : 20} fontWeight={700} fill={P.text} fontFamily={FONT} pointerEvents="none">
        {tytul}
      </text>
      {rysunek}
      <SvgPart id="obliczenia" anchor={[panelX + panelW - 12, py0 - 24]}>
        <rect x={panelX - 6} y={py0 - rowH + 2} width={panelW} height={rows.length * rowH + 4} fill="transparent" />
        <Panel x={panelX} y={py0} w={panelW} rowH={rowH} fs={fsP} rows={rows} />
      </SvgPart>
      {uchwyty}
    </SvgStage>
  );
}
