/**
 * Budżet na słupkach (SVG, kl. IV) – lekcje „Moje kieszonkowe” i „Projekt: planujemy wycieczkę klasową”.
 *
 * Tryb "kieszonkowe": 4 tygodnie Amelii z lekcji (przychód 30 / 30 / 50 / 30 zł; wydatki 8,50 / 16 / 9,50 / 6 zł).
 *   Każdy tydzień to słupek przychodu podzielony na odłożone (na dole) i wydatki (nad nimi). Obok skarbonka –
 *   stos odłożonych kwot, który rośnie tydzień po tygodniu do linii celu 115 zł. Tydzień 5 to prognoza „jak tydzień 4”
 *   (30 zł przychodu, 6 zł wydatków). Wybór „drobiazgi” dokłada batonik za 3,50 zł: w piątki (1 w tygodniu,
 *   4 w miesiącu = 14 zł) albo codziennie (5 w tygodniu, 20 w miesiącu = 70 zł) – słupek odłożonych maleje,
 *   skarbonka rośnie wolniej, a cel przesuwa się na późniejszy tydzień (plan: 5, piątki: 6, codziennie: 18).
 *   Gdy wydatki przekraczają przychód, brakująca kwota wychodzi ze skarbonki (stos maleje).
 * Tryb "wycieczka": koszt na jednego ucznia w trzech wariantach z lekcji jako słupki złożone z części
 *   (transport, atrakcje, posiłek, rezerwa) przy linii limitu 95 zł. Części za całą grupę (autokar 840 zł,
 *   przewodnik 120 zł) są kreskowane – dzielimy je przez liczbę uczniów, więc przy mniejszej liczbie uczniów
 *   rosną (24 → 20: autokar 35 → 42 zł, przewodnik 5 → 6 zł). Po prawej rozliczenie wybranego wariantu.
 *
 * Elementy (id → YAML `parts`):
 *   kieszonkowe: "przychod", "odlozone", "wydatki", "drobiazgi", "skarbonka", "cel", "opis";
 *   wycieczka: "transport", "atrakcje", "posilek", "rezerwa", "limit", "rozliczenie", "koszt-staly".
 * Stan: tryb ("kieszonkowe" | "wycieczka"),
 *   kieszonkowe: tydzien (1–5), drobiazgi ("nie" | "piatki" | "codziennie");
 *   wycieczka: wariant ("1" | "2" | "3"), uczniowie (20–24).
 * Przyciski w scenie: podpisy tygodni („tydz. 1”…) i wariantów („W1”…) wybierają tydzień / wariant.
 */
import { useId } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 440;
const fit = (s: string, maxW: number, fs: number, min = 12) => Math.max(min, Math.min(fs, maxW / Math.max(1, s.length * 0.56)));
/** Kwota z groszami po polsku: „21,50 zł”; „≈” gdy dzielenie nie wychodzi w pełnych groszach. */
const zl = (v: number) => {
  const r = Math.round(v * 100) / 100;
  const s = `${Math.abs(r).toFixed(2).replace(".", ",")} zł`;
  const ok = Math.abs(v * 100 - Math.round(v * 100)) < 1e-6;
  return `${ok ? "" : "≈ "}${r < 0 ? "−" : ""}${s}`;
};
const tygodni = (n: number) => (n === 1 ? "tydzień" : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? "tygodnie" : "tygodni");

export default function BudzetSlupki() {
  const tryb = String(useSceneValue("tryb", "kieszonkowe"));
  return tryb === "wycieczka" ? <Wycieczka /> : <Kieszonkowe />;
}

/* ───────────────────────── kieszonkowe ───────────────────────── */

const TYG = [
  { p: 30, w: 8.5, opis: "lody, naklejki" },
  { p: 30, w: 16, opis: "prezent urodzinowy" },
  { p: 50, w: 9.5, opis: "bilet szkolny, bułka" },
  { p: 30, w: 6, opis: "drobne przekąski" },
  { p: 30, w: 6, opis: "prognoza: jak tydzień 4" },
];
const CEL = 115;
const DROB: Record<string, number> = { nie: 0, piatki: 3.5, codziennie: 17.5 };
const DROB_OPIS: Record<string, string> = { nie: "", piatki: "batonik w piątki", codziennie: "batonik codziennie" };

/** W którym tygodniu skarbonka dojdzie do celu (dalsze tygodnie jak tydzień 4). */
function tydzienCelu(d: number) {
  let s = 0;
  for (let t = 1; t <= 200; t++) {
    const w = TYG[Math.min(t, TYG.length) - 1]!;
    s += w.p - w.w - d;
    if (s >= CEL - 1e-9) return t;
  }
  return Infinity;
}

function Kieszonkowe() {
  const scene = useScene();
  const tydzien = Math.min(5, Math.max(1, Math.round(Number(useSceneValue("tydzien", 4)) || 4)));
  const drobKey = String(useSceneValue("drobiazgi", "nie"));
  const d = DROB[drobKey] ?? 0;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const [dT] = useTween([d], 6, scene.motion > 0);

  /* ── skala słupków ── */
  const ax = 34;
  const xb1 = Math.round(W * 0.64);
  const base = 318;
  const top = 62;
  const k = (base - top) / 55; // px na 1 zł
  const colW = (xb1 - ax) / TYG.length;
  const bw = Math.min(46, colW * 0.62);
  const cx = (i: number) => ax + colW * (i + 0.5);

  /* ── skarbonka: stos (klocki dokładane i zdejmowane z góry) ── */
  const stos: { od: number; do: number; t: number }[] = [];
  let suma = 0;
  let sumaPlan = 0;
  for (let i = 0; i < tydzien; i++) {
    const t = TYG[i]!;
    const c = t.p - t.w - dT!;
    sumaPlan += t.p - t.w;
    if (c >= 0) {
      stos.push({ od: suma, do: suma + c, t: i });
      suma += c;
    } else {
      let zabierz = -c;
      while (zabierz > 1e-9 && stos.length) {
        const g = stos[stos.length - 1]!;
        const h = g.do - g.od;
        if (h <= zabierz) {
          stos.pop();
          zabierz -= h;
        } else {
          g.do -= zabierz;
          zabierz = 0;
        }
      }
      suma = Math.max(0, suma + c);
    }
  }
  // dokładne kwoty do napisów (bez animacji)
  let sumaDok = 0;
  for (let i = 0; i < tydzien; i++) sumaDok = Math.max(0, sumaDok + TYG[i]!.p - TYG[i]!.w - d);
  const px0 = xb1 + 14;
  const px1 = W - 10;
  const pw = Math.min(84, (px1 - px0) * 0.56);
  const pcx = (px0 + px1) / 2;
  const kp = (base - top) / 130;
  const yCel = base - CEL * kp;

  const tc = tydzienCelu(d);
  const tcPlan = tydzienCelu(0);
  const wk = TYG[tydzien - 1]!;
  const odl = wk.p - wk.w - d;

  const L1 = `Tydzień ${tydzien}${tydzien === 5 ? " (prognoza)" : ""}: przychód ${zl(wk.p)}`;
  const kw = (v: number) => zl(v).replace(" zł", "");
  const L2 =
    odl >= 0
      ? `wydatki ${kw(wk.w)}${d ? ` + batoniki ${kw(d)}` : ""} + odłożone ${kw(odl)} zł`
      : `wydatki ${kw(wk.w)} + batoniki ${kw(d)} = ${kw(wk.w + d)} zł – za mało!`;
  const L3 = sumaDok >= CEL ? `w skarbonce ${zl(sumaDok)} – cel osiągnięty!` : `w skarbonce ${zl(sumaDok)} · do celu brakuje ${zl(CEL - sumaDok)}`;
  const L4 = d ? `cel w tygodniu ${tc} zamiast ${tcPlan} – o ${tc - tcPlan} ${tygodni(tc - tcPlan)} później` : `według planu cel w tygodniu ${tcPlan}`;

  const seg = (i: number, y0: number, y1: number, kolor: string, op: number, dash?: string) => (
    <rect x={cx(i) - bw / 2} y={base - y1 * k} width={bw} height={Math.max(0, (y1 - y0) * k)} fill={kolor} fillOpacity={op} stroke={dash ? kolor : "none"} strokeDasharray={dash} strokeWidth={1.4} />
  );
  const widac = (i: number) => (i < tydzien ? 1 : 0.18);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${L1}. ${L3}.`}>
      {/* legenda */}
      <g fontFamily={FONT} fontSize={13} fill={P.muted}>
        <rect x={ax} y={14} width={14} height={12} rx={2} fill={P.accent} fillOpacity={0.75} />
        <text x={ax + 19} y={25}>odłożone</text>
        <rect x={ax + 90} y={14} width={14} height={12} rx={2} fill={P.y} fillOpacity={0.7} />
        <text x={ax + 109} y={25}>wydatki</text>
        {d > 0 && (
          <>
            <rect x={ax + 172} y={14} width={14} height={12} rx={2} fill={P.warn} fillOpacity={0.75} />
            <text x={ax + 191} y={25}>{W < 470 ? "baton" : DROB_OPIS[drobKey]}</text>
          </>
        )}
      </g>

      {/* oś złotówek */}
      <g fontFamily={FONT} fontSize={12} fill={P.dim}>
        {[0, 10, 20, 30, 40, 50].map((v) => (
          <g key={v}>
            <line x1={ax - 4} x2={xb1} y1={base - v * k} y2={base - v * k} stroke={P.grid} strokeWidth={1} />
            <text x={ax - 7} y={base - v * k + 4} textAnchor="end">
              {v}
            </text>
          </g>
        ))}
        <text x={4} y={top - 14}>zł</text>
      </g>
      <line x1={ax - 4} x2={xb1} y1={base} y2={base} stroke={P.line} strokeWidth={1.5} />

      <SvgPart id="odlozone" anchor={[cx(0) - bw / 2 - 2, base - 8]}>
        {TYG.map((t, i) => {
          const o = Math.max(0, t.p - t.w - dT!);
          return (
            <g key={i} opacity={widac(i)}>
              {seg(i, 0, o, P.accent, i === 4 ? 0.35 : 0.75, i === 4 ? "4 3" : undefined)}
              {o * k > 18 && bw >= 34 && (
                <text x={cx(i)} y={base - (o * k) / 2 + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill="#11101f" fontFamily={FONT}>
                  {Math.round(o * 100) % 100 ? (Math.round(o * 100) / 100).toFixed(2).replace(".", ",") : Math.round(o)}
                </text>
              )}
            </g>
          );
        })}
      </SvgPart>
      <SvgPart id="wydatki" anchor={[cx(1) + bw / 2 + 2, base - 22 * k]}>
        {TYG.map((t, i) => {
          const o = Math.max(0, t.p - t.w - dT!);
          return (
            <g key={i} opacity={widac(i)}>
              {seg(i, o, o + t.w, P.y, i === 4 ? 0.3 : 0.7, i === 4 ? "4 3" : undefined)}
            </g>
          );
        })}
      </SvgPart>
      <SvgPart id="drobiazgi" anchor={[cx(2) + bw / 2 + 2, base - 46 * k]}>
        {dT! > 0.01 &&
          TYG.map((t, i) => {
            const o = Math.max(0, t.p - t.w - dT!);
            return (
              <g key={i} opacity={widac(i)}>
                {seg(i, o + t.w, o + t.w + dT!, P.warn, 0.72)}
              </g>
            );
          })}
      </SvgPart>
      <SvgPart id="przychod" anchor={[cx(2), base - 50 * k - 30]}>
        {TYG.map((t, i) => (
          <g key={i} opacity={widac(i)}>
            <rect x={cx(i) - bw / 2} y={base - t.p * k} width={bw} height={t.p * k} fill="none" stroke={P.text} strokeWidth={1.6} strokeDasharray={i === 4 ? "4 3" : undefined} />
            <text x={cx(i)} y={base - Math.max(t.p, t.w + dT!) * k - 7} textAnchor="middle" fontSize={fit(`${t.p} zł`, colW, 13)} fontWeight={600} fill={P.text} fontFamily={FONT}>
              {t.p} zł
            </text>
          </g>
        ))}
      </SvgPart>
      {/* podpisy tygodni = przyciski */}
      {TYG.map((_, i) => {
        const lab = colW > 54 ? `tydz. ${i + 1}` : `${i + 1}`;
        const on = i + 1 === tydzien;
        return (
          <g
            key={i}
            role="button"
            aria-label={`Tydzień ${i + 1}`}
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              if (!on) scene.setValue("tydzien", i + 1);
            }}
          >
            <rect x={cx(i) - colW / 2 + 2} y={base + 4} width={colW - 4} height={40} rx={8} fill={on ? P.accent : "transparent"} fillOpacity={on ? 0.14 : 0} />
            <text x={cx(i)} y={base + 29} textAnchor="middle" fontSize={13} fontWeight={on ? 700 : 500} fill={on ? P.accent : P.muted} fontFamily={FONT}>
              {lab}
            </text>
          </g>
        );
      })}

      {/* skarbonka */}
      <SvgPart id="skarbonka" anchor={[pcx - pw / 2 - 4, base - 10]}>
        <rect x={pcx - pw / 2} y={top - 6} width={pw} height={base - top + 6} rx={10} fill="rgba(242,241,248,0.04)" stroke={P.faint} strokeWidth={1.5} />
        {stos.map((g, j) => (
          <rect key={j} x={pcx - pw / 2 + 4} y={base - g.do * kp} width={pw - 8} height={Math.max(0, (g.do - g.od) * kp - 1.5)} rx={3} fill={P.accent} fillOpacity={g.t === 4 ? 0.35 : 0.55 + 0.1 * (j % 2)} />
        ))}
        {d > 0 && (
          <g>
            <line x1={pcx - pw / 2 - 4} x2={pcx + pw / 2 + 4} y1={base - sumaPlan * kp} y2={base - sumaPlan * kp} stroke={P.warn} strokeWidth={1.6} strokeDasharray="4 3" />
            <text x={pcx} y={base - sumaPlan * kp - 5} textAnchor="middle" fontSize={12} fill={P.warn} fontFamily={FONT}>
              −{zl(sumaPlan - sumaDok).replace(" zł", "")}
            </text>
          </g>
        )}
        <text x={pcx} y={suma * kp > 26 ? base - (suma * kp) / 2 + 5 : base - suma * kp - 6} textAnchor="middle" fontSize={fit(zl(sumaDok), pw - 6, 14)} fontWeight={700} fill={suma * kp > 26 ? "#11101f" : P.accent} fontFamily={FONT}>
          {zl(sumaDok)}
        </text>
        <text x={pcx} y={base + 29} textAnchor="middle" fontSize={13} fill={P.muted} fontFamily={FONT}>
          skarbonka
        </text>
      </SvgPart>
      <SvgPart id="cel" anchor={[pcx + pw / 2 + 2, yCel]}>
        <line x1={pcx - pw / 2 - 6} x2={pcx + pw / 2 + 6} y1={yCel} y2={yCel} stroke={P.text} strokeWidth={2} strokeDasharray="7 4" />
        <text x={pcx} y={top - 14} textAnchor="middle" fontSize={13} fontWeight={700} fill={P.text} fontFamily={FONT}>
          cel {CEL} zł
        </text>
      </SvgPart>

      <SvgPart id="opis" anchor={[W - 20, 364]}>
        <text x={12} y={376} fontSize={fit(L1, W - 44, 15)} fontWeight={700} fill={P.text} fontFamily={FONT}>
          {L1}
        </text>
        <text x={12} y={396} fontSize={fit(L2, W - 24, 14)} fill={odl < 0 ? P.warn : P.muted} fontFamily={FONT}>
          {L2}
        </text>
        <text x={12} y={416} fontSize={fit(L3, W - 24, 15)} fontWeight={700} fill={P.accent} fontFamily={FONT}>
          {L3}
        </text>
        <text x={12} y={435} fontSize={fit(L4, W - 24, 14)} fontWeight={d ? 700 : 400} fill={d ? P.warn : P.muted} fontFamily={FONT}>
          {L4}
        </text>
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── wycieczka ───────────────────────── */

interface Wariant {
  nazwa: string;
  autokar: boolean; // autokar 840 zł za grupę albo pociąg 25 zł / os.
  pakiet: boolean; // pakiet 34 zł / os. + przewodnik 120 zł za grupę albo bilety osobne 52 zł / os.
  restauracja: boolean; // 29,50 zł albo bar 19,50 zł
  rezerwa: boolean; // 5 zł / os.
}
const WARIANTY: Record<string, Wariant> = {
  "1": { nazwa: "Wszystko naraz", autokar: true, pakiet: false, restauracja: true, rezerwa: false },
  "2": { nazwa: "Autokar w budżecie", autokar: true, pakiet: true, restauracja: false, rezerwa: false },
  "3": { nazwa: "Pociąg z rezerwą", autokar: false, pakiet: true, restauracja: false, rezerwa: true },
};
const LIMIT = 95;

function koszty(v: Wariant, n: number) {
  const transport = v.autokar ? 840 / n : 25;
  const atrStala = v.pakiet ? 120 / n : 0; // przewodnik za grupę
  const atrOs = v.pakiet ? 34 : 52;
  const posilek = v.restauracja ? 29.5 : 19.5;
  const rezerwa = v.rezerwa ? 5 : 0;
  const razem = transport + atrStala + atrOs + posilek + rezerwa;
  const klasa = (v.autokar ? 840 : 25 * n) + (v.pakiet ? 120 + 34 * n : 52 * n) + posilek * n + rezerwa * n;
  return { transport, atrStala, atrOs, posilek, rezerwa, razem, klasa };
}

function Wycieczka() {
  const scene = useScene();
  const wKey = String(useSceneValue("wariant", "2"));
  const wybrany = WARIANTY[wKey] ? wKey : "2";
  const n = Math.min(24, Math.max(20, Math.round(Number(useSceneValue("uczniowie", 24)) || 24)));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const [nT] = useTween([n], 6, scene.motion > 0);
  const hatch = `kreski-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  const ax = 34;
  const xc1 = Math.round(W * (W < 520 ? 0.45 : 0.5));
  const base = 352;
  const top = 46;
  const k = (base - top) / 130;
  const klucze = ["1", "2", "3"];
  const colW = (xc1 - ax) / 3;
  const bw = Math.min(54, colW * 0.64);
  const cx = (i: number) => ax + colW * (i + 0.5);

  const kT = klucze.map((key) => koszty(WARIANTY[key]!, nT!)); // do rysunku (płynnie)
  const kD = koszty(WARIANTY[wybrany]!, n); // do napisów (dokładnie)
  const v = WARIANTY[wybrany]!;

  // odcinki słupka: [od, do, kolor, kreskowany]
  const odcinki = (c: ReturnType<typeof koszty>, wv: Wariant) => {
    const t = { od: 0, do: c.transport, stala: wv.autokar };
    const a1 = { od: t.do, do: t.do + c.atrOs };
    const a2 = { od: a1.do, do: a1.do + c.atrStala };
    const p = { od: a2.do, do: a2.do + c.posilek };
    const r = { od: p.do, do: p.do + c.rezerwa };
    return { t, a1, a2, p, r };
  };
  const rect = (i: number, od: number, doo: number, kolor: string, op: number, kresk = false, key?: string) =>
    doo - od <= 0.001 ? null : (
      <g key={key}>
        <rect x={cx(i) - bw / 2} y={base - doo * k} width={bw} height={Math.max(0, (doo - od) * k - 1.2)} fill={kolor} fillOpacity={op} />
        {kresk && <rect x={cx(i) - bw / 2} y={base - doo * k} width={bw} height={Math.max(0, (doo - od) * k - 1.2)} fill={`url(#${hatch})`} />}
      </g>
    );
  const op = (i: number) => (klucze[i] === wybrany ? 0.8 : 0.28);

  const KOL = { transport: P.x, atrakcje: P.y, posilek: P.muted, rezerwa: P.accent };

  /* ── rozliczenie (prawa strona) ── */
  const rx = xc1 + 16;
  const rw = W - 12 - rx;
  const wiersze = [
    {
      kolor: KOL.transport,
      nazwa: "transport",
      wart: kD.transport,
      wzor: v.autokar ? `autokar 840 zł : ${n}` : "pociąg 25 zł za osobę",
    },
    {
      kolor: KOL.atrakcje,
      nazwa: "atrakcje",
      wart: kD.atrOs + kD.atrStala,
      wzor: v.pakiet ? `34 zł + 120 zł : ${n}` : "bilety 28 + 14 + 10",
    },
    { kolor: KOL.posilek, nazwa: "posiłek", wart: kD.posilek, wzor: v.restauracja ? "restauracja" : "bar grupowy" },
    { kolor: KOL.rezerwa, nazwa: "rezerwa", wart: kD.rezerwa, wzor: v.rezerwa ? "lody, niespodzianki" : "brak rezerwy" },
  ];
  const ponad = kD.razem > LIMIT + 1e-9;
  const werdykt = ponad ? `przekracza limit o ${zl(kD.razem - LIMIT)}` : `mieści się – zapas ${zl(LIMIT - kD.razem)}`;
  const stalaTxt = v.autokar ? `autokar: 840 zł : ${n} = ${zl(840 / n)} na ucznia` : "pociąg: 25 zł od osoby – nie zależy od liczby uczniów";
  const legendaTxt = `kreski = koszt za całą grupę (dzielimy przez ${n})`;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Wariant ${wybrany}, ${n} uczniów: ${zl(kD.razem)} na ucznia, ${werdykt}`}>
      <defs>
        <pattern id={hatch} width={8} height={8} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} y1={0} x2={0} y2={8} stroke="#0d0c1c" strokeWidth={2.6} strokeOpacity={0.55} />
        </pattern>
      </defs>

      {/* oś */}
      <g fontFamily={FONT} fontSize={12} fill={P.dim}>
        {[0, 20, 40, 60, 80, 100, 120].map((z) => (
          <g key={z}>
            <line x1={ax - 4} x2={xc1} y1={base - z * k} y2={base - z * k} stroke={P.grid} strokeWidth={1} />
            <text x={ax - 7} y={base - z * k + 4} textAnchor="end">
              {z}
            </text>
          </g>
        ))}
        <text x={4} y={top - 12}>zł</text>
      </g>
      <line x1={ax - 4} x2={xc1} y1={base} y2={base} stroke={P.line} strokeWidth={1.5} />

      <SvgPart id="transport" anchor={[cx(0) - bw / 2 - 4, base - 14]}>
        {klucze.map((key, i) => {
          const o = odcinki(kT[i]!, WARIANTY[key]!);
          return rect(i, o.t.od, o.t.do, KOL.transport, op(i), o.t.stala, key);
        })}
      </SvgPart>
      <SvgPart id="atrakcje" anchor={[cx(0) - bw / 2 - 4, base - 70 * k]}>
        {klucze.map((key, i) => {
          const o = odcinki(kT[i]!, WARIANTY[key]!);
          return (
            <g key={key}>
              {rect(i, o.a1.od, o.a1.do, KOL.atrakcje, op(i))}
              {rect(i, o.a2.od, o.a2.do, KOL.atrakcje, op(i), true)}
            </g>
          );
        })}
      </SvgPart>
      <SvgPart id="posilek" anchor={[cx(2) + bw / 2 + 4, base - 72 * k]}>
        {klucze.map((key, i) => {
          const o = odcinki(kT[i]!, WARIANTY[key]!);
          return rect(i, o.p.od, o.p.do, KOL.posilek, op(i) * 0.85, false, key);
        })}
      </SvgPart>
      <SvgPart id="rezerwa" anchor={[cx(2) + bw / 2 + 4, base - 92 * k]}>
        {klucze.map((key, i) => {
          const o = odcinki(kT[i]!, WARIANTY[key]!);
          return rect(i, o.r.od, o.r.do, KOL.rezerwa, op(i), false, key);
        })}
      </SvgPart>

      {/* sumy nad słupkami */}
      {klucze.map((key, i) => {
        const r = kT[i]!.razem;
        const dok = koszty(WARIANTY[key]!, n).razem;
        const on = key === wybrany;
        const lab = zl(dok).replace(" zł", "");
        let ly = base - r * k - 7;
        const yl = base - LIMIT * k;
        if (ly > yl - 4 && ly < yl + 14) ly = yl - 5; // napis nad linią limitu, nie na niej
        return (
          <text key={key} x={cx(i)} y={ly} textAnchor="middle" fontSize={fit(lab, colW + 4, 13)} fontWeight={on ? 700 : 500} fill={dok > LIMIT ? P.warn : on ? P.text : P.muted} fontFamily={FONT}>
            {lab}
          </text>
        );
      })}

      <SvgPart id="limit" anchor={[xc1 - 14, base - LIMIT * k - 18]}>
        <line x1={ax - 4} x2={xc1 + 4} y1={base - LIMIT * k} y2={base - LIMIT * k} stroke={P.text} strokeWidth={2} strokeDasharray="7 4" />
        <line x1={ax + 4} x2={ax + 26} y1={top - 18} y2={top - 18} stroke={P.text} strokeWidth={2} strokeDasharray="7 4" />
        <text x={ax + 32} y={top - 13} fontSize={13} fontWeight={700} fill={P.text} fontFamily={FONT}>
          limit 95 zł
        </text>
      </SvgPart>

      {/* podpisy wariantów = przyciski */}
      {klucze.map((key, i) => {
        const on = key === wybrany;
        const lab = colW > 76 ? `wariant ${key}` : `W${key}`;
        return (
          <g
            key={key}
            role="button"
            aria-label={`Wariant ${key}`}
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              if (!on) scene.setValue("wariant", key);
            }}
          >
            <rect x={cx(i) - colW / 2 + 2} y={base + 4} width={colW - 4} height={40} rx={8} fill={P.accent} fillOpacity={on ? 0.14 : 0} />
            <text x={cx(i)} y={base + 29} textAnchor="middle" fontSize={14} fontWeight={on ? 700 : 500} fill={on ? P.accent : P.muted} fontFamily={FONT}>
              {lab}
            </text>
          </g>
        );
      })}

      <SvgPart id="rozliczenie" anchor={[W - 22, 26]}>
        <text x={rx} y={30} fontSize={fit(`Wariant ${wybrany} · ${n} uczniów`, rw, 17, 13)} fontWeight={700} fill={P.text} fontFamily={FONT}>
          Wariant {wybrany} · {n} uczniów
        </text>
        <text x={rx} y={50} fontSize={fit(`„${v.nazwa}”`, rw, 14)} fill={P.muted} fontFamily={FONT}>
          „{v.nazwa}”
        </text>
        {wiersze.map((w, j) => {
          const y = 84 + j * 50;
          const val = zl(w.wart);
          return (
            <g key={w.nazwa} opacity={w.wart > 0 ? 1 : 0.5}>
              <rect x={rx} y={y - 11} width={12} height={12} rx={2} fill={w.kolor} fillOpacity={0.8} />
              <text x={rx + 18} y={y} fontSize={fit(w.nazwa, rw * 0.45, 15, 13)} fontWeight={600} fill={P.text} fontFamily={FONT}>
                {w.nazwa}
              </text>
              <text x={rx + rw} y={y} textAnchor="end" fontSize={fit(val, rw * 0.5, 15, 13)} fontWeight={700} fill={P.text} fontFamily={FONT}>
                {val}
              </text>
              <text x={rx + 18} y={y + 20} fontSize={fit(w.wzor, rw - 18, 13)} fill={P.dim} fontFamily={FONT}>
                {w.wzor}
              </text>
            </g>
          );
        })}
        <line x1={rx} x2={rx + rw} y1={284} y2={284} stroke={P.faint} strokeWidth={1.2} />
        <text x={rx} y={308} fontSize={fit(`razem ${zl(kD.razem)}`, rw, 19, 14)} fontWeight={800} fill={ponad ? P.warn : P.accent} fontFamily={FONT}>
          razem {zl(kD.razem)}
        </text>
        <text x={rx} y={330} fontSize={fit(werdykt, rw, 14)} fontWeight={600} fill={ponad ? P.warn : P.accent} fontFamily={FONT}>
          {werdykt}
        </text>
        <text x={rx} y={352} fontSize={fit(`cała klasa: ${zl(kD.klasa)}`, rw, 13)} fill={P.muted} fontFamily={FONT}>
          cała klasa: {zl(kD.klasa)}
        </text>
      </SvgPart>

      <SvgPart id="koszt-staly" anchor={[22, 412]}>
        <rect x={12} y={402} width={14} height={14} rx={2} fill={P.x} fillOpacity={0.7} />
        <rect x={12} y={402} width={14} height={14} rx={2} fill={`url(#${hatch})`} />
        <text x={32} y={414} fontSize={fit(legendaTxt, W - 44, 13)} fill={P.muted} fontFamily={FONT}>
          {legendaTxt}
        </text>
        <text x={12} y={434} fontSize={fit(stalaTxt, W - 24, 14)} fontWeight={600} fill={n < 24 ? P.warn : P.text} fontFamily={FONT}>
          {stalaTxt}
        </text>
      </SvgPart>
    </SvgStage>
  );
}
