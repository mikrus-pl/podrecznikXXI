// zespół: c4a
/**
 * Efekt indukcyjny a moc kwasów karboksylowych (SVG, bez three.js) – chemia LO kl. 4 (rozszerzona), lekcja
 * `kwasy-karboksylowe-budowa-otrzymywanie-i-moc`.
 *
 * U góry wzór strukturalny wybranego kwasu (`kwas`) – wszystkie atomy, grupa –COOH z prawej. Na wiązaniach σ małe
 * groty pokazują, w którą stronę przesuwa się gęstość elektronowa: do atomów Cl (efekt −I, słabnie z każdym kolejnym
 * wiązaniem) albo od grupy alkilowej w stronę –COOH (efekt +I). Wielkość grotów jest umowna (model jakościowy:
 * Cl = 1 przy własnym wiązaniu, każde kolejne wiązanie osłabia efekt ok. 2,2 raza; grupa alkilowa ok. 0,25).
 * Pod spodem 100 cząsteczek w roztworze o stężeniu 0,10 mol/dm³ – zapełnione to te, które oddały proton
 * (RCOO⁻ + H₃O⁺); ich liczba i α, pH są LICZONE z Kₐ tak jak w lekcji: gdy c₀/Kₐ ≥ 400, wzór uproszczony
 * [H₃O⁺] = √(Kₐ·c₀), w przeciwnym razie pełne równanie kwadratowe x² + Kₐx − Kₐc₀ = 0.
 * Na dole logarytmiczna oś Kₐ (10⁻⁶ … 1): limonkowy znacznik – wybrany kwas, szary – kwas odniesienia
 * (octowy; dla pochodnych kwasu butanowego – butanowy).
 * Kₐ (25 °C): HCOOH 1,8·10⁻⁴, CH₃COOH 1,8·10⁻⁵, C₂H₅COOH 1,3·10⁻⁵, CH₂ClCOOH 1,4·10⁻³, CCl₃COOH 2,2·10⁻¹
 * (jak w tabeli lekcji); CHCl₂COOH 4,5·10⁻² (pKₐ 1,35), kwas 2-chlorobutanowy 1,4·10⁻³, 4-chlorobutanowy 3,0·10⁻⁵,
 * butanowy 1,5·10⁻⁵ (wartości tablicowe).
 *
 * Elementy (`parts`): "czasteczka", "grupa-karboksylowa", "podstawnik", "przesuniecie", "roztwor", "liczby", "skala".
 * Stan (`controls` / `state` / `params`):
 *   kwas – "mrowkowy" | "octowy" | "propanowy" | "chlorooctowy" | "dichlorooctowy" | "trichlorooctowy" |
 *          "2-chlorobutanowy" | "4-chlorobutanowy" (domyślnie "octowy").
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, useSceneValue } from "../kit";
import { Atom, C, FONT, Wiazanie, Wzor, clamp, fmt } from "./svg-wspolne";

const C0 = 0.1;

type Pod = "H" | "Cl";
interface Kwas {
  nazwa: string;
  wzor: string;
  ka: number;
  /** podstawniki atomów węgla łańcucha od C2 w lewo: [góra, dół, lewo (tylko ostatni)] */
  lancuch: Pod[][];
  /** kwas mrówkowy: przy C1 atom H zamiast łańcucha */
  mrowkowy?: boolean;
  odn: string | null;
}

const KWASY: Record<string, Kwas> = {
  mrowkowy: { nazwa: "kwas mrówkowy", wzor: "HCOOH", ka: 1.8e-4, lancuch: [], mrowkowy: true, odn: "octowy" },
  octowy: { nazwa: "kwas octowy", wzor: "CH3COOH", ka: 1.8e-5, lancuch: [["H", "H", "H"]], odn: null },
  propanowy: { nazwa: "kwas propanowy", wzor: "C2H5COOH", ka: 1.3e-5, lancuch: [["H", "H"], ["H", "H", "H"]], odn: "octowy" },
  chlorooctowy: { nazwa: "kwas chlorooctowy", wzor: "CH2ClCOOH", ka: 1.4e-3, lancuch: [["H", "Cl", "H"]], odn: "octowy" },
  dichlorooctowy: { nazwa: "kwas dichlorooctowy", wzor: "CHCl2COOH", ka: 4.5e-2, lancuch: [["Cl", "Cl", "H"]], odn: "octowy" },
  trichlorooctowy: { nazwa: "kwas trichlorooctowy", wzor: "CCl3COOH", ka: 2.2e-1, lancuch: [["Cl", "Cl", "Cl"]], odn: "octowy" },
  "2-chlorobutanowy": {
    nazwa: "kwas 2-chlorobutanowy",
    wzor: "CH3CH2CHClCOOH",
    ka: 1.4e-3,
    lancuch: [["H", "Cl"], ["H", "H"], ["H", "H", "H"]],
    odn: "butanowy",
  },
  "4-chlorobutanowy": {
    nazwa: "kwas 4-chlorobutanowy",
    wzor: "CH2ClCH2CH2COOH",
    ka: 3.0e-5,
    lancuch: [["H", "H"], ["H", "H"], ["H", "Cl", "H"]],
    odn: "butanowy",
  },
};
const ODNIESIENIE: Record<string, { wzor: string; ka: number }> = {
  octowy: { wzor: "CH3COOH", ka: 1.8e-5 },
  butanowy: { wzor: "C3H7COOH", ka: 1.5e-5 },
};

/** [H₃O⁺] jak w lekcji: wzór uproszczony, gdy c₀/Kₐ ≥ 400, inaczej równanie kwadratowe. */
function dysocjacja(ka: number) {
  const uproszczony = C0 / ka >= 400;
  const x = uproszczony ? Math.sqrt(ka * C0) : (-ka + Math.sqrt(ka * ka + 4 * ka * C0)) / 2;
  return { x, alfa: x / C0, ph: -Math.log10(x), uproszczony, stosunek: C0 / ka };
}

/** „1,4·10⁻³” jako tspany (mantysa z jedną cyfrą po przecinku). */
function Potega({ v }: { v: number }) {
  let e = Math.floor(Math.log10(v));
  let m = v / 10 ** e;
  if (m >= 9.95) {
    m /= 10;
    e += 1;
  }
  if (e === 0) return <tspan>{fmt(m, 1)}</tspan>;
  return (
    <>
      <tspan>{`${fmt(m, 1)}·10`}</tspan>
      <tspan dy={-9} fontSize="0.68em">
        {String(e).replace("-", "−")}
      </tspan>
      <tspan dy={9}> </tspan>
    </>
  );
}

/* ── wzór strukturalny ── */
const MY = 132;
const X1 = 404; // C1 (węgiel grupy karboksylowej)
const DX = 72;
const DY = 52;

interface At {
  el: string;
  x: number;
  y: number;
}
interface Wi {
  a: At;
  b: At;
  k?: 1 | 2;
  /** przesunięcie gęstości elektronowej: >0 – w stronę `b`, <0 – w stronę `a`; |v| ≤ ok. 1 */
  v?: number;
}

const OSLABIENIE = 0.45;
const ALKIL = 0.25;

function budowa(k: Kwas) {
  const at: At[] = [];
  const wi: Wi[] = [];
  const c1: At = { el: "C", x: X1, y: MY };
  const oD: At = { el: "O", x: X1, y: MY - DY - 6 };
  const oH: At = { el: "O", x: X1 + DX, y: MY };
  const h: At = { el: "H", x: X1 + DX + 52, y: MY };
  at.push(oD, oH, h);
  if (k.mrowkowy) {
    const hL: At = { el: "H", x: X1 - 58, y: MY };
    at.push(hL);
    wi.push({ a: c1, b: hL });
    wi.push({ a: c1, b: oD, k: 2 }, { a: c1, b: oH }, { a: oH, b: h, v: -0.45 });
    at.push(c1);
    return { at, wi, przesuniecie: 0, xMin: hL.x };
  }
  // łańcuch: C2, C3, … w lewo
  const wegle: At[] = k.lancuch.map((_, i) => ({ el: "C", x: X1 - DX * (i + 1), y: MY }));
  // przesunięcie na wiązaniu między C(i+1) a C(i) (i = 0 → C2–C1): suma efektów podstawników po lewej
  const naWiazaniu = (i: number) => {
    let s = 0;
    for (let j = i; j < k.lancuch.length; j++) {
      const ileCl = k.lancuch[j]!.filter((p) => p === "Cl").length;
      s -= ileCl * OSLABIENIE ** (j - i + 1); // −I: gęstość odpływa od C1 (w lewo)
    }
    // +I: grupa alkilowa po lewej popycha gęstość w stronę C1
    if (s === 0) s += ALKIL * Math.min(1.25, 1 + 0.15 * (k.lancuch.length - i - 1));
    return s;
  };
  wegle.forEach((c, i) => {
    const prev = i === 0 ? c1 : wegle[i - 1]!;
    wi.push({ a: c, b: prev, v: naWiazaniu(i) });
    const pod = k.lancuch[i]!;
    const miejsca: [number, number][] = [
      [c.x, MY - DY],
      [c.x, MY + DY],
      [c.x - 58, MY],
    ];
    pod.forEach((p, j) => {
      const [x, y] = miejsca[j]!;
      const a: At = { el: p, x: p === "Cl" && j === 2 ? x - 6 : x, y: p === "Cl" ? (j === 0 ? y - 6 : j === 1 ? y + 6 : y) : y };
      at.push(a);
      wi.push({ a: c, b: a, v: p === "Cl" ? 1 : 0 });
    });
  });
  // wiązanie O–H: zawsze spolaryzowane w stronę O; efekt −I wzmacnia tę polaryzację, +I ją osłabia
  const pd = naWiazaniu(0);
  wi.push({ a: c1, b: oD, k: 2 }, { a: c1, b: oH }, { a: oH, b: h, v: -clamp(0.45 - 0.35 * pd, 0.3, 1.2) });
  at.push(...wegle, c1);
  const ost = wegle[wegle.length - 1]!;
  return { at, wi, przesuniecie: pd, xMin: ost.x - 58 };
}

/** Grot przesunięcia gęstości elektronowej na środku wiązania. */
function Grot({ w }: { w: Wi }) {
  const v = w.v ?? 0;
  if (Math.abs(v) < 0.03) return null;
  const [p, q] = v > 0 ? [w.a, w.b] : [w.b, w.a];
  const m = clamp(Math.abs(v), 0, 1.2);
  const dx = q.x - p.x;
  const dy = q.y - p.y;
  const L = Math.hypot(dx, dy) || 1;
  const ux = dx / L;
  const uy = dy / L;
  const cx = (p.x + q.x) / 2;
  const cy = (p.y + q.y) / 2;
  const dl = 7 + 9 * m;
  const sz = 5 + 6 * m;
  const tip = [cx + ux * dl * 0.6, cy + uy * dl * 0.6];
  const tyl = [cx - ux * dl * 0.4, cy - uy * dl * 0.4];
  const d = `M${tip[0]},${tip[1]} L${tyl[0]! - uy * sz},${tyl[1]! + ux * sz} L${tyl[0]! + uy * sz},${tyl[1]! - ux * sz} Z`;
  return <path d={d} fill={C.minus} opacity={0.45 + 0.5 * Math.min(1, m)} stroke={C.ink} strokeWidth={1} />;
}

export default function KwasyKarboksyloweEfektIndukcyjny() {
  const idIn = String(useSceneValue("kwas", "octowy"));
  const id = KWASY[idIn] ? idIn : "octowy";
  const k = KWASY[id]!;
  const b = useMemo(() => budowa(k), [k]);
  const d = dysocjacja(k.ka);
  const odn = k.odn ? ODNIESIENIE[k.odn]! : null;
  const ile = Math.round(d.alfa * 100);

  // kolejność „zapełniania” 100 kropek – rozrzucona, powtarzalna
  const kolej = useMemo(() => {
    const los = seeded(17);
    const idx = Array.from({ length: 100 }, (_, i) => i);
    for (let i = idx.length - 1; i > 0; i--) {
      const j = Math.floor(los() * (i + 1));
      [idx[i], idx[j]] = [idx[j]!, idx[i]!];
    }
    const ranga: number[] = [];
    idx.forEach((v, r) => (ranga[v] = r));
    return ranga;
  }, []);

  const pd = b.przesuniecie;
  const opisEf = k.mrowkowy
    ? "brak grupy alkilowej – punkt odniesienia dla +I"
    : pd < -0.03
      ? "Cl odciąga elektrony wiązań σ od –COOH"
      : "grupa alkilowa przesuwa elektrony ku –COOH";

  // oś logarytmiczna Kₐ: 10⁻⁶ … 10⁰
  const AX0 = 40;
  const AX1 = 560;
  const AY = 550;
  const ax = (ka: number) => AX0 + ((Math.log10(ka) + 6) / 6) * (AX1 - AX0);
  const krotnosc = odn ? k.ka / odn.ka : 1;
  const krot = krotnosc >= 10 ? Math.round(krotnosc).toLocaleString("pl-PL") : fmt(krotnosc, krotnosc < 1 ? 2 : 1);

  const opis = `${k.nazwa}: Ka = ${k.ka}, w roztworze 0,10 mol/dm³ stopień dysocjacji ${fmt(d.alfa * 100, 1)}%, pH ${fmt(d.ph, 2)}.`;

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={opis}>
      {/* nagłówek */}
      <text x={16} y={30} fontSize={23} fontWeight={700} fill={C.text} fontFamily={FONT}>
        {k.nazwa}
      </text>
      <Wzor x={584} y={30} s={k.wzor} size={23} anchor="end" color={C.muted} />

      {/* wzór strukturalny */}
      <SvgPart id="czasteczka" anchor={[b.xMin + 4, MY - DY - 30]}>
        <rect x={b.xMin - 24} y={MY - DY - 30} width={X1 + DX + 76 - b.xMin} height={2 * DY + 56} fill="transparent" />
        {b.wi.map((w, i) => (
          <Wiazanie key={i} x1={w.a.x} y1={w.a.y} x2={w.b.x} y2={w.b.y} krotnosc={w.k ?? 1} />
        ))}
        {b.at
          .filter((a) => a.el !== "Cl")
          .map((a, i) => (
            <Atom key={i} x={a.x} y={a.y} el={a.el} r={a.el === "H" ? 13 : a.el === "C" ? 19 : 17} />
          ))}
      </SvgPart>
      <SvgPart id="podstawnik" anchor={[b.xMin + 4, MY + DY + 34]}>
        {b.at
          .filter((a) => a.el === "Cl")
          .map((a, i) => (
            <Atom key={i} x={a.x} y={a.y} el="Cl" r={21} />
          ))}
      </SvgPart>
      <SvgPart id="grupa-karboksylowa" anchor={[X1 + DX + 70, MY - DY]}>
        <rect x={X1 - 30} y={MY - DY - 34} width={DX + 116} height={DY + 66} rx={16} fill="none" stroke={C.accent} strokeWidth={1.6} strokeDasharray="6 6" />
        <text x={X1 + DX + 52} y={MY - 22} textAnchor="middle" fontSize={20} fontWeight={700} fill={C.text} fontFamily={FONT}>
          δ⁺
        </text>
      </SvgPart>
      <SvgPart id="przesuniecie" anchor={[X1 - DX / 2, MY + 34]}>
        {b.wi.map((w, i) => (
          <Grot key={i} w={w} />
        ))}
      </SvgPart>
      <text x={16} y={234} fontSize={21} fill={C.muted} fontFamily={FONT}>
        {opisEf}
      </text>
      <line x1={12} y1={248} x2={588} y2={248} stroke={C.line} strokeWidth={1.2} />

      {/* 100 cząsteczek */}
      <SvgPart id="roztwor" anchor={[240, 270]}>
        <text x={16} y={274} fontSize={21} fill={C.muted} fontFamily={FONT}>
          100 cząsteczek · 0,10 mol/dm³
        </text>
        {Array.from({ length: 100 }, (_, i) => {
          const x = 30 + (i % 10) * 22;
          const y = 298 + Math.floor(i / 10) * 20;
          const odd = kolej[i]! < ile;
          return <circle key={i} cx={x} cy={y} r={7.5} fill={odd ? C.accent : "none"} stroke={odd ? C.accent : C.dim} strokeWidth={1.8} />;
        })}
        <circle cx={26} cy={502} r={7.5} fill={C.accent} />
        <text x={40} y={509} fontSize={20} fill={C.text} fontFamily={FONT}>
          oddała H⁺
        </text>
        <circle cx={152} cy={502} r={7.5} fill="none" stroke={C.dim} strokeWidth={1.8} />
        <text x={166} y={509} fontSize={20} fill={C.muted} fontFamily={FONT}>
          RCOOH
        </text>
      </SvgPart>

      {/* liczby */}
      <SvgPart id="liczby" anchor={[580, 290]}>
        <rect x={262} y={256} width={326} height={262} fill="transparent" />
        <text x={276} y={300} fontSize={25} fontWeight={700} fill={C.accent} fontFamily={FONT}>
          K<tspan dy={6} fontSize={17}>a</tspan>
          <tspan dy={-6}> = </tspan>
          <Potega v={k.ka} />
        </text>
        <text x={276} y={332} fontSize={21} fill={C.muted} fontFamily={FONT}>
          {odn ? `× ${krot} względem ` : "punkt odniesienia"}
          {odn && <tspan>{odn.wzor === "CH3COOH" ? "CH₃COOH" : "C₃H₇COOH"}</tspan>}
        </text>
        <text x={276} y={362} fontSize={21} fill={C.muted} fontFamily={FONT}>
          {`c₀/Kₐ ≈ ${d.stosunek >= 100 ? Math.round(d.stosunek).toLocaleString("pl-PL") : fmt(d.stosunek, d.stosunek < 10 ? 2 : 1)} ${d.uproszczony ? "≥" : "<"} 400`}
        </text>
        <text x={276} y={390} fontSize={21} fill={C.muted} fontFamily={FONT}>
          {d.uproszczony ? "→ wzór uproszczony" : "→ równanie kwadratowe"}
        </text>
        <text x={276} y={436} fontSize={25} fontWeight={700} fill={C.text} fontFamily={FONT}>
          {`α = ${fmt(d.alfa * 100, d.alfa < 0.1 ? 2 : 1)}%`}
        </text>
        <text x={276} y={472} fontSize={25} fontWeight={700} fill={C.text} fontFamily={FONT}>
          {`pH = ${fmt(d.ph, 2)}`}
        </text>
        <text x={276} y={506} fontSize={20} fill={C.muted} fontFamily={FONT}>
          {`ok. ${ile} na 100 cząsteczek`}
        </text>
      </SvgPart>

      {/* oś Kₐ */}
      <SvgPart id="skala" anchor={[AX1 + 16, AY - 30]}>
        <rect x={AX0 - 20} y={AY - 40} width={AX1 - AX0 + 40} height={78} fill="transparent" />
        <line x1={AX0} y1={AY} x2={AX1} y2={AY} stroke={C.muted} strokeWidth={2.4} strokeLinecap="round" />
        {[-6, -5, -4, -3, -2, -1, 0].map((e) => (
          <g key={e}>
            <line x1={ax(10 ** e)} y1={AY - 6} x2={ax(10 ** e)} y2={AY + 6} stroke={C.muted} strokeWidth={1.8} />
            {e % 2 === 0 && (
              <text x={ax(10 ** e)} y={AY - 14} textAnchor="middle" fontSize={19} fill={C.muted} fontFamily={FONT}>
                {e === 0 ? (
                  "1"
                ) : (
                  <>
                    10<tspan dy={-8} fontSize={14}>{String(e).replace("-", "−")}</tspan>
                  </>
                )}
              </text>
            )}
          </g>
        ))}
        {odn && <path d={`M${ax(odn.ka)},${AY - 4} l-8,-14 h16 z`} fill={C.dim} />}
        <path d={`M${ax(k.ka)},${AY + 4} l-9,15 h18 z`} fill={C.accent} />
        <Wzor x={clamp(ax(k.ka), 110, 490)} y={AY + 38} s={k.wzor} size={20} anchor="middle" color={C.accent} />
        <text x={AX1} y={AY + 38} textAnchor="end" fontSize={19} fill={C.dim} fontFamily={FONT} opacity={ax(k.ka) > 400 ? 0 : 1}>
          mocniejszy →
        </text>
      </SvgPart>
    </SvgStage>
  );
}
