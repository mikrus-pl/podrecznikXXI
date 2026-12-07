// zespół: c2a
/**
 * Stopień dysocjacji i prawo rozcieńczeń Ostwalda (SVG, bez three.js) – chemia LO kl. 2 (rozszerzona), lekcja
 * `dysocjacja-stopien-dysocjacji-i-prawo-ostwalda`.
 *
 * Z lewej – „próbka” 100 cząsteczek wprowadzonego kwasu (siatka 10 × 10): szara cząsteczka niezdysocjowana HA albo
 * rozdzielona para jonów – H₃O⁺ (różowy, ładunek dodatni) i anion reszty kwasowej (niebieski, ujemny). Liczba
 * rozdzielonych par = α · 100 (zaokrąglone). Z prawej – odczyt z modelu: c₀, Kₐ, α (pełny wzór Ostwalda, równanie
 * kwadratowe), [H₃O⁺] = c₀·α oraz warunek uproszczenia c₀/Kₐ ≥ 400.
 * Na dole dwa wykresy względem rozcieńczania (c₀ od 0,1 do 0,0001 mol/dm³, skala logarytmiczna, w prawo = bardziej
 * rozcieńczony): α rośnie, a [H₃O⁺] maleje. Kreska przerywana – HCl dla porównania (α = 100 %, [H₃O⁺] = c₀).
 *
 * Model: α = (−Kₐ + √(Kₐ² + 4Kₐc₀)) / (2c₀), Kₐ z tabeli lekcji (25 °C): HCOOH 1,8·10⁻⁴, CH₃COOH 1,8·10⁻⁵;
 * HCl – dysocjacja całkowita. Autodysocjację wody pominięto (w zakresie suwaka zmienia wynik o mniej niż 1 %).
 *
 * Elementy (id → YAML `parts`): "probka", "odczyt", "alfa", "stezenie", "wykres-alfa", "wykres-h".
 * Stan (`params` / `controls` / `state`):
 *   kwas – "ch3cooh" | "hcooh" | "hcl" (domyślnie "ch3cooh"),
 *   c0   – 0.1 | 0.01 | 0.001 | 0.0001 (mol/dm³, domyślnie 0.1; inne wartości z przedziału 10⁻⁴–10⁻¹ też działają),
 *   wykresy – true: wykresy względem rozcieńczania (domyślnie true; false – sama próbka i odczyt, niższy rysunek).
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, useSceneValue } from "../kit";
import { C, FONT, Wzor, clamp } from "./svg-wspolne";
import { Napis, S, Tekst, dziesietnie, sciCzesci } from "./rownowaga-wspolne";

const W = 540;
const H = 540;

interface Kwas {
  wzor: string;
  ka: number | null;
  nazwa: string;
}
const KWASY: Record<string, Kwas> = {
  ch3cooh: { wzor: "CH3COOH", ka: 1.8e-5, nazwa: "kwas octowy" },
  hcooh: { wzor: "HCOOH", ka: 1.8e-4, nazwa: "kwas mrówkowy" },
  hcl: { wzor: "HCl", ka: null, nazwa: "kwas solny" },
};

const alfa = (ka: number | null, c0: number) => (ka === null ? 1 : (-ka + Math.sqrt(ka * ka + 4 * ka * c0)) / (2 * c0));

/* siatka */
const GX = 16;
const GY = 54;
const KOM = 25;
/* wykresy */
const LOG_MIN = -4;
const LOG_MAX = -1;
const PY0 = 360;
const PY1 = 470;
const A_X0 = 62;
const A_X1 = 250;
const H_X0 = 344;
const H_X1 = 530;
const px = (x0: number, x1: number, lc: number) => x0 + ((LOG_MAX - lc) / (LOG_MAX - LOG_MIN)) * (x1 - x0);
const pyA = (a: number) => PY1 - clamp(a, 0, 1) * (PY1 - PY0);
const H_LMAX = -1;
const H_LMIN = -5;
const pyH = (h: number) => PY1 - ((clamp(Math.log10(h), H_LMIN, H_LMAX) - H_LMIN) / (H_LMAX - H_LMIN)) * (PY1 - PY0);

const NIEZDYS = "#8d89ad";

function Komorka({ x, y, zdys, r }: { x: number; y: number; zdys: boolean; r: number }) {
  if (zdys) {
    return (
      <g>
        <circle cx={x - 6} cy={y - 5} r={4.6} fill={C.plus} />
        <circle cx={x + 5} cy={y + 5} r={6.2} fill={C.minus} />
      </g>
    );
  }
  const dx = Math.cos(r) * 7;
  const dy = Math.sin(r) * 7;
  return (
    <g>
      <circle cx={x - dx * 0.3} cy={y - dy * 0.3} r={6.6} fill={NIEZDYS} />
      <circle cx={x + dx} cy={y + dy} r={3.8} fill="#e9e9f2" />
    </g>
  );
}

export default function OstwaldRozcienczanie() {
  const kwasIn = String(useSceneValue("kwas", "ch3cooh"));
  const c0In = Number(useSceneValue("c0", 0.1));
  const wykresy = useSceneValue<unknown>("wykresy", true) !== false;
  const k = KWASY[kwasIn] ?? KWASY.ch3cooh!;
  const c0 = clamp(Number.isFinite(c0In) && c0In > 0 ? c0In : 0.1, 1e-4, 0.1);
  const a = alfa(k.ka, c0);
  const h = c0 * a;
  const n = Math.round(a * 100);

  const kolejnosc = useMemo(() => {
    const rnd = seeded(71);
    const idx = Array.from({ length: 100 }, (_, i) => i);
    for (let i = 99; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [idx[i], idx[j]] = [idx[j]!, idx[i]!];
    }
    const rang = new Array<number>(100);
    idx.forEach((komorka, r) => (rang[komorka] = r));
    const kat = Array.from({ length: 100 }, () => rnd() * Math.PI * 2);
    return { rang, kat };
  }, []);

  const krzywaA = useMemo(() => {
    let d = "";
    for (let i = 0; i <= 60; i++) {
      const lc = LOG_MAX - (i / 60) * (LOG_MAX - LOG_MIN);
      d += `${i ? "L" : "M"}${px(A_X0, A_X1, lc).toFixed(1)},${pyA(alfa(k.ka, 10 ** lc)).toFixed(1)}`;
    }
    return d;
  }, [k.ka]);
  const krzywaH = useMemo(() => {
    let d = "";
    for (let i = 0; i <= 60; i++) {
      const lc = LOG_MAX - (i / 60) * (LOG_MAX - LOG_MIN);
      const c = 10 ** lc;
      d += `${i ? "L" : "M"}${px(H_X0, H_X1, lc).toFixed(1)},${pyH(c * alfa(k.ka, c)).toFixed(1)}`;
    }
    return d;
  }, [k.ka]);

  const lc0 = Math.log10(c0);
  const iloraz = k.ka === null ? null : c0 / k.ka;
  const procent = a >= 0.995 ? "100" : dziesietnie(a * 100, 3);
  const c0Txt = dziesietnie(c0, 1);
  const ticksX = [-1, -2, -3, -4];
  const tickTxt = (lc: number) => (lc === -1 ? "0,1" : `10⁻${-lc}`);

  return (
    <SvgStage
      viewBox={`0 0 ${W} ${wykresy ? H : 316}`}
      role="img"
      aria-label={`${k.nazwa}, stężenie ${c0Txt} mola na decymetr sześcienny: stopień dysocjacji ${procent} procent, zdysocjowało ${n} na 100 cząsteczek.`}
    >
      {/* próbka 100 cząsteczek */}
      <SvgPart id="probka" anchor={[GX + 10, GY + 10]}>
        <Napis x={GX} y={36} size={S.small} color={C.muted}>
          100 cząsteczek kwasu
        </Napis>
        <rect x={GX - 4} y={GY - 4} width={KOM * 10 + 8} height={KOM * 10 + 8} rx={10} fill="rgba(74,168,255,0.07)" stroke="rgba(74,168,255,0.3)" strokeWidth={1.4} />
        {Array.from({ length: 100 }, (_, i) => (
          <Komorka key={i} x={GX + KOM * (i % 10) + KOM / 2} y={GY + KOM * Math.floor(i / 10) + KOM / 2} zdys={kolejnosc.rang[i]! < n} r={kolejnosc.kat[i]!} />
        ))}
      </SvgPart>

      {/* odczyt */}
      <SvgPart id="odczyt" anchor={[W - 16, 60]}>
        <Wzor x={286} y={74} s={k.wzor} size={S.big} weight={700} />
        <Tekst x={286} y={108} czesci={[["c", "n"], ["0", "d"], [` = ${c0Txt} mol/dm³`, "n"]]} />
        {k.ka === null ? (
          <Napis x={286} y={142} color={C.muted}>
            mocny kwas
          </Napis>
        ) : (
          <Tekst x={286} y={142} color={C.muted} czesci={[["K", "n"], ["a", "d"], [" = ", "n"], ...sciCzesci(k.ka)]} />
        )}
      </SvgPart>
      <SvgPart id="alfa" anchor={[W - 16, 168]}>
        <Napis x={286} y={182} size={S.big + 2} color={C.accent} weight={700}>
          {`α = ${procent} %`}
        </Napis>
      </SvgPart>
      <SvgPart id="stezenie" anchor={[W - 16, 206]}>
        <Tekst x={286} y={218} czesci={[["[H", "n"], ["3", "d"], ["O", "n"], ["+", "g"], ["] = ", "n"], ...sciCzesci(h)]} />
      </SvgPart>
      {iloraz === null ? (
        <Napis x={286} y={252} size={S.small} color={C.muted}>
          dysocjacja całkowita
        </Napis>
      ) : (
        <Tekst
          x={286}
          y={252}
          size={S.small}
          color={C.muted}
          czesci={[["c", "n"], ["0", "d"], ["/K", "n"], ["a", "d"], [` = ${iloraz >= 100 ? Math.round(iloraz) : dziesietnie(iloraz, 3)} ${iloraz >= 400 ? "≥" : "<"} 400`, "n"]]}
        />
      )}
      <circle cx={292} cy={286} r={6} fill={C.plus} />
      <Tekst x={304} y={294} size={S.small} color={C.muted} czesci={[["H", "n"], ["3", "d"], ["O", "n"], ["+", "g"]]} />
      <circle cx={384} cy={286} r={7} fill={C.minus} />
      <Napis x={398} y={294} size={S.small} color={C.muted}>
        anion
      </Napis>

      {/* wykresy względem rozcieńczania */}
      {wykresy && (
        <g>
          <SvgPart id="wykres-alfa" anchor={[A_X0 + 16, PY0 + 10]}>
            <Napis x={A_X0} y={PY0 - 16} size={S.small} color={C.text} weight={650}>
              α, %
            </Napis>
            <line x1={A_X0} y1={PY0} x2={A_X0} y2={PY1} stroke={C.muted} strokeWidth={1.4} />
            <line x1={A_X0} y1={PY1} x2={A_X1} y2={PY1} stroke={C.muted} strokeWidth={1.4} />
            {[0, 50, 100].map((v) => (
              <text key={v} x={A_X0 - 8} y={pyA(v / 100) + 8} textAnchor="end" fontSize={S.small} fill={C.muted} fontFamily={FONT}>
                {v}
              </text>
            ))}
            {k.ka !== null && <line x1={A_X0} y1={pyA(1)} x2={A_X1} y2={pyA(1)} stroke={C.muted} strokeWidth={1.6} strokeDasharray="5 6" opacity={0.6} />}
            <path d={krzywaA} fill="none" stroke={C.text} strokeWidth={3} />
            <circle cx={px(A_X0, A_X1, lc0)} cy={pyA(a)} r={7} fill={C.accent} />
            {ticksX.map((lc) => (
              <text key={lc} x={px(A_X0, A_X1, lc)} y={PY1 + 28} textAnchor="middle" fontSize={S.small} fill={C.muted} fontFamily={FONT}>
                {tickTxt(lc)}
              </text>
            ))}
          </SvgPart>
          <SvgPart id="wykres-h" anchor={[H_X0 + 16, PY0 + 10]}>
            <Tekst x={H_X0} y={PY0 - 16} size={S.small} weight={650} czesci={[["[H", "n"], ["3", "d"], ["O", "n"], ["+", "g"], ["]", "n"]]} />
            <line x1={H_X0} y1={PY0} x2={H_X0} y2={PY1} stroke={C.muted} strokeWidth={1.4} />
            <line x1={H_X0} y1={PY1} x2={H_X1} y2={PY1} stroke={C.muted} strokeWidth={1.4} />
            {[-1, -3, -5].map((l) => (
              <text key={l} x={H_X0 - 8} y={pyH(10 ** l) + 8} textAnchor="end" fontSize={S.small} fill={C.muted} fontFamily={FONT}>
                {`10⁻${-l}`}
              </text>
            ))}
            {k.ka !== null && (
              <line x1={px(H_X0, H_X1, -1)} y1={pyH(0.1)} x2={px(H_X0, H_X1, -4)} y2={pyH(1e-4)} stroke={C.muted} strokeWidth={1.6} strokeDasharray="5 6" opacity={0.6} />
            )}
            <path d={krzywaH} fill="none" stroke={C.text} strokeWidth={3} />
            <circle cx={px(H_X0, H_X1, lc0)} cy={pyH(h)} r={7} fill={C.accent} />
            {ticksX.map((lc) => (
              <text key={lc} x={px(H_X0, H_X1, lc)} y={PY1 + 28} textAnchor="middle" fontSize={S.small} fill={C.muted} fontFamily={FONT}>
                {tickTxt(lc)}
              </text>
            ))}
          </SvgPart>
          <Tekst
            x={W / 2}
            y={530}
            anchor="middle"
            size={S.small}
            color={C.muted}
            czesci={[["c", "n"], ["0", "d"], [" maleje (rozcieńczanie) →", "n"]]}
          />
          {k.ka !== null && (
            <g>
              <line x1={A_X1 - 74} y1={PY0 - 24} x2={A_X1 - 46} y2={PY0 - 24} stroke={C.muted} strokeWidth={1.6} strokeDasharray="5 6" opacity={0.8} />
              <Wzor x={A_X1 - 40} y={PY0 - 16} s="HCl" size={S.small} color={C.muted} weight={500} />
            </g>
          )}
        </g>
      )}
    </SvgStage>
  );
}
