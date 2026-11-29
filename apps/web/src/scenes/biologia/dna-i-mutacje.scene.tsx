/**
 * DNA i mutacje (2D, SVG): od chromosomu do cechy.
 *   1. chromosom – w powiększeniu okazuje się długą, podwójną nicią DNA (tu: rozprostowana „drabina”, 12 szczebli),
 *   2. szczeble to pary liter: A zawsze z T, G zawsze z C,
 *   3. zaznaczony odcinek to gen – przepis na białko; białko daje cechę,
 *   4. mutacja = zamiana jednej litery (para zmienia się razem): poza genem nic nie zmienia (neutralna),
 *      w genie zmienia białko, a przez to cechę.
 * Uproszczenia (nazwane w podpisie lekcji): prawdziwy gen ma tysiące liter, białko powstaje w kilku etapach,
 * a nie każda zmiana litery w genie zmienia białko.
 *
 * Elementy (id → YAML `parts`): chromosom, nici, pary-zasad, gen, mutacja, bialko, cecha.
 * Stan (`state` / `controls` / `params`):
 *   widok     (3)         – 1: chromosom i nić bez liter, 2: litery i pary, 3: gen → białko → cecha,
 *   mutacja   ("brak")    – "brak" | "poza" (litera poza genem) | "gen" (litera w genie),
 *   przyklad  ("barwnik") – "barwnik" (gen barwnika sierści: zając brązowy / albinos) |
 *                           "sol" (roślina na zasolonej glebie: więdnie / dobrze rośnie).
 *   klikanie  (true)      – czy kliknięcie pary liter ją zamienia (false: sama budowa, bez mutacji).
 * Uczeń może też kliknąć dowolną parę liter – scena zamieni ją i ustawi `mutacja` ("poza" / "gen");
 * ponowne kliknięcie cofa zmianę.
 */
import { useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp } from "./svg-wspolne";

const VB_W = 600;
const VB_H = 630;

/** kolory liter – te same w całej scenie */
const KOLOR: Record<string, string> = { A: "#e6c84f", T: B.violet, G: B.mint, C: B.cyan };
const PARA: Record<string, string> = { A: "T", T: "A", G: "C", C: "G" };
/** zamiana litery przy mutacji (para zmienia się razem z nią) */
const ZAMIANA: Record<string, string> = { A: "G", G: "A", T: "C", C: "T" };
const MUT = B.pink;

const SEKW = "CTAGATGCCTGA".split("");
const GEN_OD = 3;
const GEN_DO = 9;
const wGenie = (i: number) => i >= GEN_OD && i <= GEN_DO;
const DOMYSLNA = { poza: 1, gen: 6 } as const;

const px = (i: number) => 58 + i * 44;
const Y_TOP = 188;
const Y_BOT = 292;
const TILE = 36;

function Txt({ x, y, children, size = 23, color = B.muted, anchor = "middle", weight = 400 }: { x: number; y: number; children: ReactNode; size?: number; color?: string; anchor?: "start" | "middle" | "end"; weight?: number }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily={FONT} pointerEvents="none">
      {children}
    </text>
  );
}

function Kafel({ x, y, litera, pokaz, mut }: { x: number; y: number; litera: string; pokaz: boolean; mut?: boolean }) {
  const c = pokaz ? KOLOR[litera]! : "#6b6982";
  return (
    <g pointerEvents="none">
      <rect x={x - TILE / 2} y={y} width={TILE} height={38} rx={8} fill={c} fillOpacity={pokaz ? 0.22 : 0.18} stroke={mut ? MUT : c} strokeWidth={mut ? 3 : 1.6} />
      {pokaz && (
        <text x={x} y={y + 28} textAnchor="middle" fontSize={25} fontWeight={700} fill={c} fontFamily={FONT}>
          {litera}
        </text>
      )}
    </g>
  );
}

/* ───── białko: łańcuch koralików; zmienione białko ma jeden inny koralik i inny kształt ───── */
const KSZTALT_ZWYKLY: [number, number][] = [
  [-58, 26],
  [-44, -8],
  [-16, -30],
  [18, -30],
  [46, -8],
  [58, 26],
  [28, 44],
  [-4, 26],
];
const KSZTALT_ZMIENIONY: [number, number][] = [
  [-91, 12],
  [-65, -12],
  [-39, 12],
  [-13, -12],
  [13, 12],
  [39, -12],
  [65, 12],
  [91, -12],
];

function Bialko({ cx, cy, zmienione }: { cx: number; cy: number; zmienione: boolean }) {
  const pts = zmienione ? KSZTALT_ZMIENIONY : KSZTALT_ZWYKLY;
  return (
    <g pointerEvents="none">
      <polyline points={pts.map(([x, y]) => `${cx + x},${cy + y}`).join(" ")} fill="none" stroke={B.dim} strokeWidth={5} strokeLinejoin="round" />
      {pts.map(([x, y], i) => {
        const inny = zmienione && i === 4;
        return <circle key={i} cx={cx + x} cy={cy + y} r={13} fill={inny ? MUT : B.accent} fillOpacity={inny ? 0.9 : 0.75} stroke="#16151f" strokeWidth={2} />;
      })}
    </g>
  );
}

/* ───── cecha: zając (barwnik sierści) ───── */
function Zajac({ albinos }: { albinos: boolean }) {
  const f = albinos ? "#f2efe9" : "#9a7350";
  const s = albinos ? "#b9b3a8" : "#5f4630";
  return (
    <g pointerEvents="none">
      <rect x={332} y={404} width={242} height={142} rx={10} fill="#27352a" />
      <rect x={332} y={520} width={242} height={26} rx={8} fill="#34482f" />
      <circle cx={398} cy={490} r={9} fill={f} stroke={s} strokeWidth={2} />
      <ellipse cx={492} cy={428} rx={7} ry={24} transform="rotate(-8 492 428)" fill={f} stroke={s} strokeWidth={2} />
      <ellipse cx={507} cy={430} rx={7} ry={24} transform="rotate(14 507 430)" fill={f} stroke={s} strokeWidth={2} />
      <ellipse cx={448} cy={494} rx={52} ry={31} fill={f} stroke={s} strokeWidth={2} />
      <ellipse cx={422} cy={516} rx={24} ry={10} fill={f} stroke={s} strokeWidth={2} />
      <ellipse cx={480} cy={516} rx={7} ry={12} fill={f} stroke={s} strokeWidth={2} />
      <circle cx={498} cy={466} r={21} fill={f} stroke={s} strokeWidth={2} />
      <circle cx={506} cy={461} r={3.6} fill={albinos ? "#d9566b" : "#1b1712"} />
    </g>
  );
}

/* ───── cecha: roślina na zasolonej glebie ───── */
const SOL: [number, number][] = [
  [350, 528],
  [372, 536],
  [396, 526],
  [418, 538],
  [436, 529],
  [470, 537],
  [492, 527],
  [515, 536],
  [538, 528],
  [558, 537],
];
function Roslina({ odporna }: { odporna: boolean }) {
  const zielen = odporna ? "#6fbf5f" : "#a3a55c";
  const bx = 453;
  const by = 520;
  return (
    <g pointerEvents="none">
      <rect x={332} y={404} width={242} height={142} rx={10} fill="#232a35" />
      <rect x={332} y={518} width={242} height={28} rx={8} fill="#4a3f36" />
      {SOL.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={5} height={5} fill="#e9e6df" opacity={0.85} transform={`rotate(45 ${x + 2.5} ${y + 2.5})`} />
      ))}
      {odporna ? (
        <>
          <path d={`M${bx},${by} C${bx - 4},${by - 40} ${bx + 4},${by - 70} ${bx},${by - 100}`} fill="none" stroke={zielen} strokeWidth={5} strokeLinecap="round" />
          <ellipse cx={bx - 24} cy={by - 44} rx={24} ry={9} transform={`rotate(28 ${bx - 24} ${by - 44})`} fill={zielen} />
          <ellipse cx={bx + 24} cy={by - 60} rx={24} ry={9} transform={`rotate(-28 ${bx + 24} ${by - 60})`} fill={zielen} />
          <ellipse cx={bx - 20} cy={by - 82} rx={20} ry={8} transform={`rotate(30 ${bx - 20} ${by - 82})`} fill={zielen} />
          <ellipse cx={bx + 14} cy={by - 102} rx={16} ry={7} transform={`rotate(-40 ${bx + 14} ${by - 102})`} fill={zielen} />
        </>
      ) : (
        <>
          <path d={`M${bx},${by} C${bx - 2},${by - 24} ${bx + 10},${by - 40} ${bx + 24},${by - 44}`} fill="none" stroke={zielen} strokeWidth={4} strokeLinecap="round" />
          <ellipse cx={bx - 14} cy={by - 14} rx={15} ry={5.5} transform={`rotate(-38 ${bx - 14} ${by - 14})`} fill={zielen} />
          <ellipse cx={bx + 20} cy={by - 22} rx={15} ry={5.5} transform={`rotate(50 ${bx + 20} ${by - 22})`} fill={zielen} />
          <ellipse cx={bx + 34} cy={by - 34} rx={12} ry={5} transform={`rotate(62 ${bx + 34} ${by - 34})`} fill={zielen} />
        </>
      )}
    </g>
  );
}

export default function DnaIMutacje() {
  const scene = useScene();
  const widok = clamp(Math.round(Number(useSceneValue<number>("widok", 3))), 1, 3);
  const mutRaw = String(useSceneValue("mutacja", "brak"));
  const mutacja: "brak" | "poza" | "gen" = mutRaw === "poza" || mutRaw === "gen" ? mutRaw : "brak";
  const przyklad = String(useSceneValue("przyklad", "barwnik")) === "sol" ? "sol" : "barwnik";

  // pozycja kliknięta przez ucznia; obowiązuje, dopóki zgadza się z wybranym rodzajem mutacji
  const [klik, setKlik] = useState<number | null>(null);
  const pos = mutacja === "brak" ? null : klik !== null && wGenie(klik) === (mutacja === "gen") ? klik : DOMYSLNA[mutacja];
  const litery = widok >= 2;
  const klikanie = !!useSceneValue("klikanie", true) && litery;
  const zmienione = mutacja === "gen";

  const gora = SEKW.map((l, i) => (i === pos ? ZAMIANA[l]! : l));
  const dol = gora.map((l) => PARA[l]!);

  const kliknij = (i: number) => {
    if (pos === i) {
      scene.setValue("mutacja", "brak");
      return;
    }
    setKlik(i);
    const nowa = wGenie(i) ? "gen" : "poza";
    if (nowa !== mutacja) scene.setValue("mutacja", nowa);
  };

  const cechaTxt =
    przyklad === "barwnik" ? (zmienione ? "biała sierść" : "brązowa sierść") : zmienione ? "w soli dobrze rośnie" : "w soli więdnie";
  const bialkoTxt = przyklad === "barwnik" ? (zmienione ? "nie wytwarza barwnika" : "wytwarza barwnik") : zmienione ? "działa inaczej" : "zwykła wersja";
  const werdykt =
    mutacja === "brak"
      ? { t: "bez mutacji", c: B.muted }
      : mutacja === "poza"
        ? { t: "mutacja neutralna", c: B.text }
        : przyklad === "barwnik"
          ? { t: "mutacja szkodliwa", c: MUT }
          : { t: "mutacja korzystna", c: B.accent };

  const gx0 = px(GEN_OD) - 22;
  const gx1 = px(GEN_DO) + 22;
  const opis = `Chromosom i fragment DNA: ${gora.join("")} w parze z ${dol.join("")}.${widok >= 3 ? ` ${werdykt.t}; cecha: ${cechaTxt}.` : ""}`;

  return (
    <SvgStage viewBox={`0 0 ${VB_W} ${VB_H}`} role="img" aria-label={opis}>
      {/* ───── chromosom i „lupa” ───── */}
      <SvgPart id="chromosom" anchor={[34, 34]}>
        <g transform="translate(84 82)">
          {[-17, 17].map((a) => (
            <rect key={a} x={-13} y={-62} width={26} height={124} rx={13} transform={`rotate(${a})`} fill={B.violet} fillOpacity={0.5} stroke={B.violet} strokeWidth={2} />
          ))}
          <circle r={9} fill="#16151f" stroke={B.violet} strokeWidth={2} />
          <rect x={10} y={22} width={18} height={14} fill="none" stroke={B.text} strokeWidth={2} />
        </g>
        <Txt x={150} y={46} anchor="start" color={B.text}>
          chromosom
        </Txt>
        <line x1={94} y1={118} x2={30} y2={Y_TOP - 6} stroke={B.dim} strokeWidth={1.5} strokeDasharray="5 5" />
        <line x1={112} y1={118} x2={570} y2={Y_TOP - 6} stroke={B.dim} strokeWidth={1.5} strokeDasharray="5 5" />
      </SvgPart>

      {/* ───── gen: tło i klamra ───── */}
      {widok >= 3 && (
        <SvgPart id="gen" anchor={[gx1 + 4, Y_BOT + 30]}>
          <rect x={gx0} y={Y_TOP - 8} width={gx1 - gx0} height={Y_BOT - Y_TOP + 16} rx={10} fill={B.accent} fillOpacity={0.07} />
          <path d={`M${gx0},${Y_BOT + 10} v8 H${gx1} v-8`} fill="none" stroke={B.accent} strokeWidth={2.5} />
          <Txt x={(gx0 + gx1) / 2 + 40} y={Y_BOT + 42} color={B.accent} weight={700} size={24}>
            gen
          </Txt>
          {/* strzałka: gen → białko */}
          <path d={`M200,${Y_BOT + 20} V${Y_BOT + 62} m-8,-10 l8,10 l8,-10`} fill="none" stroke={B.muted} strokeWidth={2.5} />
        </SvgPart>
      )}

      {/* ───── dwie nici ───── */}
      <SvgPart id="nici" anchor={[18, Y_BOT + 4]}>
        <line x1={30} y1={Y_TOP} x2={570} y2={Y_TOP} stroke="#8d8aa8" strokeWidth={6} strokeLinecap="round" />
        <line x1={30} y1={Y_BOT} x2={570} y2={Y_BOT} stroke="#8d8aa8" strokeWidth={6} strokeLinecap="round" />
      </SvgPart>

      {/* ───── pary liter ───── */}
      <SvgPart id="pary-zasad" anchor={[px(11) + 6, Y_TOP + 52]}>
        {gora.map((l, i) => (
          <g
            key={i}
            role={klikanie ? "button" : undefined}
            tabIndex={klikanie ? 0 : undefined}
            aria-label={klikanie ? `Zamień literę ${i + 1}: ${l}` : undefined}
            style={klikanie ? { cursor: "pointer" } : undefined}
            onClick={
              klikanie
                ? (e) => {
                    e.stopPropagation();
                    kliknij(i);
                  }
                : undefined
            }
            onKeyDown={
              klikanie
                ? (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      kliknij(i);
                    }
                  }
                : undefined
            }
          >
            <rect x={px(i) - 22} y={Y_TOP} width={44} height={Y_BOT - Y_TOP} fill="transparent" />
            <line x1={px(i)} y1={Y_TOP + 44} x2={px(i)} y2={Y_TOP + 60} stroke="#8d8aa8" strokeWidth={3} strokeDasharray="3 3" />
            <Kafel x={px(i)} y={Y_TOP + 8} litera={l} pokaz={litery} mut={i === pos} />
            <Kafel x={px(i)} y={Y_TOP + 58} litera={dol[i]!} pokaz={litery} mut={i === pos} />
          </g>
        ))}
        {litery && (
          <g pointerEvents="none">
            <Txt x={430} y={36} size={22}>
              litery łączą się w pary
            </Txt>
            {[
              ["A", "T", 330],
              ["G", "C", 452],
            ].map(([a, b, x]) => (
              <g key={a as string}>
                <Kafel x={(x as number) + 18} y={52} litera={a as string} pokaz />
                <line x1={(x as number) + 38} y1={71} x2={(x as number) + 58} y2={71} stroke="#8d8aa8" strokeWidth={3} strokeDasharray="3 3" />
                <Kafel x={(x as number) + 78} y={52} litera={b as string} pokaz />
              </g>
            ))}
          </g>
        )}
      </SvgPart>

      {/* ───── mutacja ───── */}
      {pos !== null && litery && (
        <SvgPart id="mutacja" anchor={[px(pos), Y_TOP - 26]}>
          <rect x={px(pos) - 23} y={Y_TOP - 10} width={46} height={Y_BOT - Y_TOP + 20} rx={10} fill="none" stroke={MUT} strokeWidth={2.5} strokeDasharray="7 5" pointerEvents="none" />
        </SvgPart>
      )}

      {/* ───── gen → białko → cecha ───── */}
      {widok >= 3 && (
        <>
          <SvgPart id="bialko" anchor={[36, 386]}>
            <rect x={14} y={362} width={268} height={258} rx={14} fill={B.panel} stroke={B.line} strokeWidth={1.5} />
            <Txt x={148} y={393} color={B.text} weight={600}>
              białko
            </Txt>
            <Bialko cx={148} cy={470} zmienione={zmienione} />
            <Txt x={148} y={570} size={22} color={zmienione ? MUT : B.text}>
              {bialkoTxt}
            </Txt>
          </SvgPart>
          <path d="M286,490 H312 m-10,-8 l10,8 l-10,8" fill="none" stroke={B.muted} strokeWidth={2.5} />
          <SvgPart id="cecha" anchor={[340, 386]}>
            <rect x={318} y={362} width={270} height={258} rx={14} fill={B.panel} stroke={B.line} strokeWidth={1.5} />
            <Txt x={453} y={393} color={B.text} weight={600}>
              cecha
            </Txt>
            {przyklad === "barwnik" ? <Zajac albinos={zmienione} /> : <Roslina odporna={zmienione} />}
            <Txt x={453} y={573} size={22} color={B.text}>
              {cechaTxt}
            </Txt>
            <Txt x={453} y={604} size={23} color={werdykt.c} weight={700}>
              {werdykt.t}
            </Txt>
          </SvgPart>
        </>
      )}
    </SvgStage>
  );
}
