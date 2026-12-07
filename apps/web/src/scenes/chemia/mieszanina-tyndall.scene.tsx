/**
 * Roztwór właściwy, koloid i zawiesina – trzy proste badania (2D, SVG, bez three.js).
 * Zespół: C1b (chemia LO kl. I, zakres rozszerzony) – lekcja `mieszaniny-emulsje-i-rozdzielanie-roztworow`.
 *
 * U góry trzy naczynia z lekcji: roztwór NaCl w wodzie, rozcieńczony zol białka jaja, zawiesina kredy (CaCO₃) w wodzie.
 * Badanie (`badanie`):
 *   "oko"         – światło dzienne: roztwór i zol są klarowne, zawiesina mętna i biała,
 *   "laser"       – wąska wiązka z boku: w roztworze jej nie widać (ślad tylko na ściankach szkła), w zolu widać jasną
 *                   smugę (efekt Tyndalla), w zawiesinie światło rozprasza się tuż przy ściance i dalej nie przechodzi,
 *   "saczek"      – sączenie przez bibułę: jony i cząstki koloidu przechodzą do przesączu, ziarna kredy zostają na sączku,
 *   "odstawienie" – po odstawieniu ziarna kredy opadają na dno (krótkie przejście, potem stoi), zol i roztwór bez zmian.
 * Na dole – średnica cząstek na skali logarytmicznej (0,1 nm – 10 µm): granice 1 nm i 100 nm jak w tabeli lekcji,
 * znaczniki: jony (ok. 0,3 nm), cząsteczka białka (ok. 7 nm), ziarno kredy (ok. 5 µm), pasmo długości fali światła
 * widzialnego (400–700 nm). Rozmiary – rzędy wielkości (umowne punkty na skali).
 *
 * Elementy (id → YAML `parts`): "roztwor", "koloid", "zawiesina", "wiazka", "rozmiary".
 * Stan (`controls` / `state` / `params`): badanie ("laser") – "oko" | "laser" | "saczek" | "odstawienie".
 */
import { useId } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { C, FONT, Zlewka, clamp, lerp } from "./svg-wspolne";

const VB = "0 0 600 600";
const BY = 202; // wysokość wiązki
const ZL_Y = 118;
const ZL_W = 146;
const ZL_H = 196;
const POZIOM = 0.86;
const KOL = [56, 232, 408];
const cx = (i: number) => KOL[i]! + ZL_W / 2;
const DNO_Z = ZL_Y + ZL_H;

const NAZWY = [
  { id: "roztwor", typ: "roztwór", sklad: "NaCl w wodzie" },
  { id: "koloid", typ: "koloid", sklad: "białko jaja" },
  { id: "zawiesina", typ: "zawiesina", sklad: "kreda w wodzie" },
] as const;

const OPIS: Record<string, string> = {
  oko: "światło dzienne",
  laser: "wąska wiązka lasera z boku",
  saczek: "sączenie przez bibułę",
  odstawienie: "po odstawieniu na kilkanaście minut",
};

const KREDA = "#eeece4";
/** zmętnienie (biała mgiełka) na tle wody: zol – ledwie widoczne, zawiesina – mleczna */
const MGLA_ZOL = 0.05;

// skala logarytmiczna: 0,1 nm … 10 µm (10⁻¹ … 10⁴ nm), 104 j. na dekadę
const SX0 = 40;
const DEK = 104;
const sx = (nm: number) => SX0 + (Math.log10(nm) + 1) * DEK;

export default function MieszaninaTyndall() {
  const scene = useScene();
  const id = useId().replace(/:/g, "");
  const raw = String(useSceneValue<string>("badanie", "laser"));
  const badanie = raw in OPIS ? raw : "laser";
  const laser = badanie === "laser";
  const [osiad = 0] = useTween([badanie === "odstawienie" ? 1 : 0], 1.6, scene.motion > 0);

  const zlewki = () =>
    NAZWY.map((n, i) => {
      const x = KOL[i]!;
      const mgla = i === 0 ? 0 : i === 1 ? MGLA_ZOL : lerp(0.75, 0.05, osiad);
      return (
        <SvgPart key={n.id} id={n.id} anchor={[x + 18, ZL_Y + 22]}>
          <Zlewka x={x} y={ZL_Y} w={ZL_W} h={ZL_H} poziom={POZIOM} podzialka={false} />
          {mgla > 0 && <Zlewka x={x} y={ZL_Y} w={ZL_W} h={ZL_H} poziom={POZIOM} ciecz={`rgba(240,238,230,${mgla.toFixed(3)})`} podzialka={false} />}
          {i === 2 && osiad > 0.02 && <rect x={x + 3} y={DNO_Z - 2 - 16 * osiad} width={ZL_W - 6} height={16 * osiad} rx={4} fill={KREDA} />}
          {i === 1 && laser && (
            <g>
              <line x1={x + 2} y1={BY} x2={x + ZL_W - 2} y2={BY} stroke={C.accent} strokeWidth={9} strokeOpacity={0.3} strokeLinecap="round" />
              <line x1={x + 2} y1={BY} x2={x + ZL_W - 2} y2={BY} stroke={C.accent} strokeWidth={2.5} strokeOpacity={0.95} />
            </g>
          )}
          {i === 2 && laser && (
            <g>
              <path d={`M${x + 2},${BY - 5} L${x + 70},${BY - 34} L${x + 70},${BY + 34} L${x + 2},${BY + 5} Z`} fill={`url(#rozb-${id})`} />
              <circle cx={x + 6} cy={BY} r={9} fill={C.accent} fillOpacity={0.55} />
            </g>
          )}
          <text x={cx(i)} y={348} textAnchor="middle" fontSize={27} fontWeight={700} fill={C.text} fontFamily={FONT}>
            {n.typ}
          </text>
          <text x={cx(i)} y={378} textAnchor="middle" fontSize={24} fill={C.muted} fontFamily={FONT}>
            {n.sklad}
          </text>
        </SvgPart>
      );
    });

  const saczki = () =>
    NAZWY.map((n, i) => {
      const c = cx(i);

      return (
        <SvgPart key={n.id} id={n.id} anchor={[c - 66, 124]}>
          {/* lejek z bibułą */}
          <path d={`M${c - 62},${118} L${c - 7},${190} L${c - 7},${226} L${c + 7},${226} L${c + 7},${190} L${c + 62},${118} Z`} fill="rgba(220,230,255,0.07)" stroke={C.szklo} strokeWidth={2.2} strokeLinejoin="round" />
          <path d={`M${c - 54},${122} L${c},${186} L${c + 54},${122} Z`} fill="#e8e4d6" opacity={0.85} />
          {i === 2 && <path d={`M${c - 30},${150} L${c},${186} L${c + 30},${150} Q${c},${142} ${c - 30},${150} Z`} fill={KREDA} stroke="rgba(0,0,0,0.25)" />}
          <path d={`M${c},${236} q5,7 0,10 q-5,-3 0,-10 Z`} fill={C.wodaBrzeg} />
          <Zlewka x={c - 48} y={250} w={96} h={72} poziom={0.55} podzialka={false} />
          {i === 1 && <Zlewka x={c - 48} y={250} w={96} h={72} poziom={0.55} ciecz={`rgba(240,238,230,${MGLA_ZOL})`} podzialka={false} />}
          <text x={c} y={348} textAnchor="middle" fontSize={27} fontWeight={700} fill={C.text} fontFamily={FONT}>
            {n.typ}
          </text>
          <text x={c} y={378} textAnchor="middle" fontSize={24} fill={i === 2 ? C.text : C.muted} fontFamily={FONT}>
            {i === 2 ? "osad na sączku" : "przechodzi"}
          </text>
        </SvgPart>
      );
    });

  return (
    <SvgStage viewBox={VB} role="img" aria-label={`Roztwór NaCl, zol białka i zawiesina kredy – ${OPIS[badanie]}.`}>
      <defs>
        <linearGradient id={`rozb-${id}`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={C.accent} stopOpacity={0.6} />
          <stop offset="1" stopColor={C.accent} stopOpacity={0} />
        </linearGradient>
      </defs>
      <text x={300} y={58} textAnchor="middle" fontSize={26} fill={C.muted} fontFamily={FONT}>
        {OPIS[badanie]}
      </text>

      {badanie === "saczek" ? saczki() : zlewki()}

      {/* laser i wiązka w powietrzu */}
      {badanie !== "saczek" && (
        <SvgPart id="wiazka" anchor={[22, BY - 34]}>
          <rect x={2} y={BY - 13} width={42} height={26} rx={5} fill="#3a3c50" stroke={C.line} />
          <rect x={44} y={BY - 5} width={6} height={10} fill="#5b5e74" />
          {laser && (
            <g>
              {[
                [50, KOL[0]!],
                [KOL[0]! + ZL_W, KOL[1]!],
                [KOL[1]! + ZL_W, KOL[2]!],
              ].map(([a, b], k) => (
                <line key={k} x1={a} y1={BY} x2={b} y2={BY} stroke={C.accent} strokeWidth={1.6} strokeOpacity={0.35} strokeDasharray="3 5" />
              ))}
              {/* ślady wiązki na ściankach szkła */}
              {[KOL[0]!, KOL[0]! + ZL_W, KOL[1]!, KOL[1]! + ZL_W, KOL[2]!].map((x, k) => (
                <circle key={k} cx={x} cy={BY} r={3.2} fill={C.accent} />
              ))}
            </g>
          )}
        </SvgPart>
      )}

      {/* skala rozmiarów */}
      <SvgPart id="rozmiary" anchor={[578, 410]}>
        <rect x={8} y={398} width={584} height={198} rx={14} fill={C.panel} stroke={C.line} />
        <text x={22} y={430} fontSize={24} fill={C.muted} fontFamily={FONT}>
          średnica cząstek (skala logarytmiczna)
        </text>
        {/* pasmo światła widzialnego */}
        <rect x={sx(400)} y={468} width={sx(700) - sx(400)} height={42} fill={C.light} fillOpacity={0.55} />
        {[
          [0.1, 1, "roztwór", 0.03],
          [1, 100, "koloid", 0.08],
          [100, 10000, "zawiesina", 0.03],
        ].map(([a, b, t, op], k) => (
          <g key={k}>
            <rect x={sx(a as number)} y={468} width={sx(b as number) - sx(a as number)} height={42} fill="#ffffff" fillOpacity={op as number} stroke={C.line} />
            <text x={k === 2 ? sx(3000) : (sx(a as number) + sx(b as number)) / 2} y={498} textAnchor="middle" fontSize={25} fontWeight={700} fill={C.text} fontFamily={FONT}>
              {t}
            </text>
          </g>
        ))}
        <line x1={SX0} y1={510} x2={sx(10000)} y2={510} stroke={C.muted} strokeWidth={1.5} />
        {[
          [1, "1 nm"],
          [100, "100 nm"],
        ].map(([v, t]) => (
          <g key={t as string}>
            <line x1={sx(v as number)} y1={468} x2={sx(v as number)} y2={520} stroke={C.text} strokeWidth={2} />
            <text x={sx(v as number)} y={546} textAnchor="middle" fontSize={26} fill={C.text} fontFamily={FONT}>
              {t}
            </text>
          </g>
        ))}
        <text x={sx(550)} y={582} textAnchor="middle" fontSize={24} fill={C.light} fontFamily={FONT}>
          fala światła: 400–700 nm
        </text>
        {/* znaczniki drobin */}
        {[
          [0.3, "jony", "middle"],
          [7, "białko", "middle"],
          [5000, "ziarno kredy", "end"],
        ].map(([d, t, an]) => {
          const x = sx(d as number);
          return (
            <g key={t as string}>
              <text x={an === "end" ? clamp(x + 46, 0, 584) : x} y={454} textAnchor={an as "middle" | "end"} fontSize={24} fill={C.text} fontFamily={FONT}>
                {t}
              </text>
              <path d={`M${x - 6},${459} L${x + 6},${459} L${x},${468} Z`} fill={C.text} />
            </g>
          );
        })}
      </SvgPart>
    </SvgStage>
  );
}
