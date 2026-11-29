/**
 * Aktywność metali wobec rozcieńczonego HCl i szereg elektrochemiczny (2D, SVG).
 *
 * Dwa widoki jednej sceny (`widok`):
 * 1. "probowki" – trzy probówki z lekcji: 1 – Mg, 2 – Zn, 3 – Cu. Przycisk „Dolej kwasu” (start / pauza / dalej):
 *    do probówek trafia rozcieńczony HCl, potem metal (kolejność jak w instrukcji z lekcji), a dalej obserwacje:
 *    Mg – burzliwe bąbelki H₂, metal znika, probówka gorąca; Zn – spokojny strumień bąbelków, metal powoli ubywa,
 *    probówka ciepła; Cu – brak objawów. Animacja kończy się sama (9 s).
 * 2. "lupa" – jedna probówka (`metal`) i „lupa” z modelem drobinowym: dwa kationy H⁺ podpływają do atomu metalu,
 *    dwa elektrony przechodzą z atomu na jony, powstaje cząsteczka H₂, a metal odchodzi do roztworu jako kation M²⁺.
 *    Mg – dwa takie zdarzenia w czasie, w którym Zn zdąży jedno (umowny obraz szybkości); Cu – jony H⁺ odbijają się,
 *    elektrony zostają w metalu. Jony Cl⁻ to obserwatorzy. Skala drobin i tempo są umowne.
 * Pasek na dole (`szereg`) – szereg elektrochemiczny z lekcji: K Na Mg Al Zn Fe Pb (H) Cu Ag Au
 * (bez potencjałów – lekcja ich nie podaje).
 *
 * Elementy (id → YAML `parts`): "probowka-mg", "probowka-zn", "probowka-cu", "lupa", "rownanie", "szereg".
 * Stan (`controls` / `state` / `params`):
 *   widok  ("probowki") – "probowki" | "lupa",
 *   metal  ("Mg")       – "Mg" | "Zn" | "Cu" (widok „lupa”; w widoku probówek wyróżnia metal na szeregu),
 *   kwas   (false)      – true: stan po doświadczeniu (bez animacji), zanim uczeń kliknie przycisk,
 *   szereg (true)       – czy widać pasek szeregu,
 *   opisy  (true)       – czy widać obserwacje słowne pod probówkami i równania pod lupą (false – zagadka w powtórce).
 */
import { useId } from "react";
import { SvgPart, SvgStage, smooth, useScene, useSceneValue } from "../kit";
import { Guzik, napisGuzika, usePlay } from "../biologia/kosc-laboratorium-wspolne";
import { Atom, C, FONT, Wiazanie, ciemnyTekst, clamp, kolorPierwiastka, lerp, losowe } from "./svg-wspolne";
import { Babelek, Elektron, FS, Napis, Rown } from "./ogniwo-volty-i-daniella-wspolne";

const VB = "0 0 600 600";
const DUR = 9;
const T_KWAS = 1.2; // koniec dolewania kwasu
const T_METAL = 2.0; // metal na dnie – start reakcji
const REAKCJA = DUR - T_METAL;

type Sym = "Mg" | "Zn" | "Cu";
interface Metal {
  el: Sym;
  nr: number;
  nazwa: string;
  babelki: number;
  tempo: number;
  /** po ilu sekundach reakcji metal znika (Infinity – zostaje) */
  znika: number;
  /** jaka część metalu zostaje na końcu filmu */
  zostaje: number;
  obs: string;
  cieplo: string;
  kolorCiepla: string;
}
const METALE: Record<Sym, Metal> = {
  Mg: { el: "Mg", nr: 1, nazwa: "magnez", babelki: 16, tempo: 0.95, znika: 5.2, zostaje: 0, obs: "burzliwe bąbelki", cieplo: "probówka gorąca", kolorCiepla: C.hot },
  Zn: { el: "Zn", nr: 2, nazwa: "cynk", babelki: 10, tempo: 0.42, znika: Infinity, zostaje: 0.7, obs: "spokojne bąbelki", cieplo: "probówka ciepła", kolorCiepla: C.light },
  Cu: { el: "Cu", nr: 3, nazwa: "miedź", babelki: 0, tempo: 0, znika: Infinity, zostaje: 1, obs: "brak bąbelków", cieplo: "bez zmian", kolorCiepla: C.muted },
};
const KOLEJNOSC: Sym[] = ["Mg", "Zn", "Cu"];
/** szereg dokładnie jak w lekcji */
const SZEREG = ["K", "Na", "Mg", "Al", "Zn", "Fe", "Pb", "H", "Cu", "Ag", "Au"];

function rozmiar(m: Metal, tau: number): number {
  if (tau <= 0) return 1;
  if (Number.isFinite(m.znika)) return 1 - clamp(tau / m.znika, 0, 1);
  return 1 - (1 - m.zostaje) * clamp(tau / REAKCJA, 0, 1);
}

function Probowka({ m, cx, top, h, t }: { m: Metal; cx: number; top: number; h: number; t: number }) {
  const w = 64;
  const r = w / 2;
  const bottom = top + h;
  const lev = clamp(t / T_KWAS, 0, 1) * 0.6;
  const ly = bottom - h * lev;
  const tau = t - T_METAL;
  const size = rozmiar(m, tau);
  const dno = bottom - r * 0.55 - 9;
  const q = clamp((t - T_KWAS) / (T_METAL - T_KWAS), 0, 1);
  const my = lerp(top - 30, dno, q * q);
  const rnd = losowe(m.nr * 97 + 5);
  const babelki = [];
  if (tau > 0) {
    for (let i = 0; i < m.babelki; i++) {
      const phi = rnd();
      const xo = (rnd() * 2 - 1) * (w * 0.3);
      const br = 3 + rnd() * 3.5;
      const s = m.tempo * (0.75 + rnd() * 0.5);
      const u = tau * s + phi;
      const k = Math.floor(u);
      const f = u - k;
      const born = (k - phi) / s;
      if (born < 0 || born > m.znika) continue;
      babelki.push(<Babelek key={i} x={cx + xo * (0.4 + 0.6 * f)} y={lerp(dno - 6, ly + 4, f)} r={br} opacity={f > 0.85 ? (1 - f) / 0.15 : 1} />);
    }
  }
  const mw = 34 * Math.sqrt(size);
  const mh = 18 * Math.sqrt(size);
  return (
    <g>
      {lev > 0 && (
        <path
          d={`M${cx - r + 2},${ly} L${cx - r + 2},${bottom - r} A${r - 2},${r - 2} 0 0 0 ${cx + r - 2},${bottom - r} L${cx + r - 2},${ly} Z`}
          fill={C.woda}
          stroke="none"
        />
      )}
      {lev > 0 && <line x1={cx - r + 2} y1={ly} x2={cx + r - 2} y2={ly} stroke={C.wodaBrzeg} strokeWidth={2} />}
      {t > 0 && t < T_KWAS && <line x1={cx - 14} y1={top - 44} x2={cx - 14} y2={ly} stroke={C.wodaBrzeg} strokeWidth={5} strokeLinecap="round" />}
      {babelki}
      {size > 0.02 && <rect x={cx - mw / 2} y={my - mh / 2} width={mw} height={mh} rx={4} fill={kolorPierwiastka(m.el)} stroke="rgba(255,255,255,0.5)" strokeWidth={1.4} />}
      <path d={`M${cx - r - 5},${top} L${cx - r},${top + 5} L${cx - r},${bottom - r} A${r},${r} 0 0 0 ${cx + r},${bottom - r} L${cx + r},${top + 5} L${cx + r + 5},${top}`} fill="none" stroke={C.szklo} strokeWidth={2.4} strokeLinejoin="round" />
      {/* niewidoczne pole kliknięcia */}
      <rect x={cx - r - 8} y={top - 40} width={w + 16} height={h + 44} fill="transparent" />
    </g>
  );
}

function Obserwacje({ m, cx, y, tau }: { m: Metal; cx: number; y: number; tau: number }) {
  if (tau < 0.6) return null;
  const znikl = m.zostaje === 0 && tau >= m.znika;
  return (
    <g>
      <Napis x={cx} y={y} anchor="middle" color={C.text} weight={700}>
        {znikl ? "metal zniknął" : m.obs}
      </Napis>
      <Napis x={cx} y={y + 28} anchor="middle" color={m.kolorCiepla}>
        {m.cieplo}
      </Napis>
    </g>
  );
}

/** Jedno zdarzenie w lupie: 2 H⁺ podpływają → 2 e⁻ przechodzą → H₂ odpływa, kation metalu odchodzi do roztworu. */
function Zdarzenie({ el, ax, ay, h1, h2, rest, p, reaguje }: { el: Sym; ax: number; ay: number; h1: [number, number]; h2: [number, number]; rest: [number, number]; p: number; reaguje: boolean }) {
  const t1: [number, number] = [ax - 20, ay - 42];
  const t2: [number, number] = [ax + 20, ay - 42];
  if (!reaguje) {
    // Cu: jony H⁺ podpływają i odpływają bez zmian
    const q = p < 0.4 ? smooth(p / 0.4) : p < 0.6 ? 1 : 1 - smooth((p - 0.6) / 0.4);
    return (
      <g>
        <Atom x={lerp(h1[0], t1[0], q)} y={lerp(h1[1], t1[1], q)} el="H" r={12} ladunek={1} />
        <Atom x={lerp(h2[0], t2[0], q)} y={lerp(h2[1], t2[1], q)} el="H" r={12} ladunek={1} />
      </g>
    );
  }
  if (p < 0.3) {
    const q = smooth(p / 0.3);
    return (
      <g>
        <Atom x={lerp(h1[0], t1[0], q)} y={lerp(h1[1], t1[1], q)} el="H" r={12} ladunek={1} />
        <Atom x={lerp(h2[0], t2[0], q)} y={lerp(h2[1], t2[1], q)} el="H" r={12} ladunek={1} />
      </g>
    );
  }
  if (p < 0.5) {
    const q = smooth((p - 0.3) / 0.2);
    return (
      <g>
        <Atom x={t1[0]} y={t1[1]} el="H" r={12} ladunek={1} />
        <Atom x={t2[0]} y={t2[1]} el="H" r={12} ladunek={1} />
        <Elektron x={lerp(ax - 8, t1[0], q)} y={lerp(ay - 8, t1[1] + 4, q)} />
        <Elektron x={lerp(ax + 8, t2[0], q)} y={lerp(ay - 8, t2[1] + 4, q)} />
      </g>
    );
  }
  const q = smooth((p - 0.5) / 0.5);
  const zl = clamp(q / 0.25, 0, 1); // złączenie atomów H
  const hy = lerp(ay - 42, -170, q);
  const dx = lerp(20, 11, zl);
  const op = 1 - clamp((q - 0.75) / 0.25, 0, 1);
  return (
    <g>
      <g opacity={op}>
        <Wiazanie x1={ax - dx} y1={hy} x2={ax + dx} y2={hy} width={3} />
        <Atom x={ax - dx} y={hy} el="H" r={12} />
        <Atom x={ax + dx} y={hy} el="H" r={12} />
        {zl >= 1 && <Rown x={ax + dx + 18} y={hy + 7} s="H_{2}" anchor="start" color={C.muted} />}
      </g>
      <Atom x={lerp(ax, rest[0], q)} y={lerp(ay, rest[1], q)} el={el} r={20} ladunek={2} />
    </g>
  );
}

const LX = 420;
const LY = 196;
const LR = 136;
const RZAD1 = [-115, -69, -23, 23, 69, 115];
const RZAD2 = [-138, -92, -46, 0, 46, 92, 138];

function Lupa({ m, tau, opisy }: { m: Metal; tau: number; opisy: boolean }) {
  const clip = useId();
  const reaguje = m.el !== "Cu";
  const t = Math.max(0, tau);
  const pA = m.el === "Mg" ? clamp(t / 3.2, 0, 1) : m.el === "Zn" ? clamp(t / 6.6, 0, 1) : clamp(t / 5, 0, 1);
  const pB = m.el === "Mg" ? clamp((t - 3.2) / 3.2, 0, 1) : 0;
  const ay = 92;
  const brakA = reaguje && pA >= 0.5;
  const brakB = m.el === "Mg" && pB >= 0.5;
  return (
    <g transform={`translate(${LX} ${LY})`}>
      <clipPath id={clip}>
        <circle r={LR - 3} />
      </clipPath>
      <circle r={LR} fill="rgba(13,12,24,0.9)" />
      <circle r={LR} fill={C.woda} />
      <g clipPath={`url(#${clip})`}>
        {RZAD2.map((x) => (
          <Atom key={`b${x}`} x={x} y={ay + 40} el={m.el} r={22} podpis={false} />
        ))}
        {RZAD1.map((x) => {
          if ((x === -23 && brakA) || (x === 69 && brakB)) return null;
          const czeka = (x === -23 && reaguje && pA > 0.2 && pA < 0.5) || (x === 69 && m.el === "Mg" && pB > 0.2 && pB < 0.5);
          return <Atom key={`a${x}`} x={x} y={ay} el={m.el} r={22} wyroznij={czeka} />;
        })}
        {/* jony obserwatorzy */}
        <Atom x={-105} y={-30} el="Cl" r={19} ladunek={-1} opacity={0.6} />
        <Atom x={30} y={-30} el="Cl" r={19} ladunek={-1} opacity={0.6} />
        <Zdarzenie el={m.el} ax={-23} ay={ay} h1={[-80, -75]} h2={[5, -98]} rest={[-70, 8]} p={pA} reaguje={reaguje} />
        {m.el === "Mg" && <Zdarzenie el={m.el} ax={69} ay={ay} h1={[75, -55]} h2={[108, 5]} rest={[98, 2]} p={pB} reaguje />}
        {m.el !== "Mg" && (
          <>
            <Atom x={80} y={-70} el="H" r={12} ladunek={1} />
            <Atom x={100} y={15} el="H" r={12} ladunek={1} />
          </>
        )}
        {!reaguje && opisy && pA >= 0.4 && (
          <Napis x={0} y={-104} anchor="middle" color={C.text} weight={700}>
            brak reakcji
          </Napis>
        )}
      </g>
      <circle r={LR} fill="none" stroke={C.szklo} strokeWidth={5} />
    </g>
  );
}

function Szereg({ wybrany }: { wybrany: Sym | null }) {
  const x = (i: number) => 44 + i * 51.2;
  const cy = 476;
  return (
    <g>
      <Napis x={300} y={437} anchor="middle" color={C.muted}>
        rośnie aktywność metalu
      </Napis>
      <line x1={560} y1={447} x2={44} y2={447} stroke={C.muted} strokeWidth={2} />
      <path d="M32,447 L48,440 L48,454 Z" fill={C.muted} />
      {SZEREG.map((s, i) => {
        const badany = s === "Mg" || s === "Zn" || s === "Cu";
        const fill = kolorPierwiastka(s);
        if (s === "H") {
          return (
            <g key={s}>
              <circle cx={x(i)} cy={cy} r={19} fill="none" stroke={C.text} strokeWidth={2} strokeDasharray="5 4" />
              <text x={x(i)} y={cy + 7} textAnchor="middle" fontSize={19} fontWeight={700} fill={C.text} fontFamily={FONT}>
                (H)
              </text>
            </g>
          );
        }
        return (
          <g key={s}>
            <circle cx={x(i)} cy={cy} r={19} fill={badany ? fill : "none"} stroke={s === wybrany ? C.accent : badany ? "rgba(255,255,255,0.5)" : C.dim} strokeWidth={s === wybrany ? 4 : 1.6} />
            <text x={x(i)} y={cy + 7} textAnchor="middle" fontSize={19} fontWeight={700} fill={badany ? (ciemnyTekst(fill) ? C.ink : C.text) : C.muted} fontFamily={FONT}>
              {s}
            </text>
          </g>
        );
      })}
      <line x1={x(0) - 18} y1={502} x2={x(6) + 18} y2={502} stroke={C.dim} strokeWidth={2} />
      <line x1={x(8) - 18} y1={502} x2={x(10) + 18} y2={502} stroke={C.dim} strokeWidth={2} />
      <Rown x={(x(0) + x(6)) / 2} y={525} s="wypierają H_{2} z HCl" color={C.muted} weight={500} />
      <Rown x={x(9)} y={525} s="nie wypierają" color={C.muted} weight={500} />
    </g>
  );
}

export default function SzeregMetaliIKwas() {
  const scene = useScene();
  const widok = String(useSceneValue<string>("widok", "probowki")) === "lupa" ? "lupa" : "probowki";
  const metalRaw = String(useSceneValue<string>("metal", "Mg"));
  const sym: Sym = metalRaw === "Zn" || metalRaw === "Cu" ? metalRaw : "Mg";
  const kwas = Boolean(useSceneValue<boolean>("kwas", false));
  const szereg = Boolean(useSceneValue<boolean>("szereg", true));
  const opisy = Boolean(useSceneValue<boolean>("opisy", true));
  const play = usePlay(`${widok}|${sym}|${scene.step}`, DUR, scene.motion > 0);
  const t = play.faza === "idle" ? (kwas ? DUR : 0) : play.t;
  const tau = t - T_METAL;
  const m = METALE[sym];
  const btn = napisGuzika(play.faza, kwas ? "Dolej od nowa" : "Dolej kwasu", "Dolej od nowa");
  const reaguje = sym !== "Cu";

  return (
    <SvgStage viewBox={VB} role="img" aria-label={widok === "lupa" ? `Probówka: ${m.nazwa} i rozcieńczony kwas solny – model drobinowy pod lupą.` : "Trzy probówki z rozcieńczonym kwasem solnym: magnez, cynk i miedź."}>
      {widok === "probowki" ? (
        <>
          {KOLEJNOSC.map((s, i) => {
            const mm = METALE[s];
            const cx = 110 + i * 190;
            return (
              <SvgPart key={s} id={s === "Mg" ? "probowka-mg" : s === "Zn" ? "probowka-zn" : "probowka-cu"} anchor={[cx + 62, 120]}>
                <Rown x={cx} y={32} s={`${mm.nr} · ${s}`} size={FS.big} weight={700} />
                <Probowka m={mm} cx={cx} top={96} h={226} t={t} />
                {opisy && <Obserwacje m={mm} cx={cx} y={352} tau={tau} />}
              </SvgPart>
            );
          })}
        </>
      ) : (
        <>
          {KOLEJNOSC.map((s, i) => {
            const on = s === sym;
            const x = 14 + i * 82;
            return (
              <g
                key={s}
                role="button"
                tabIndex={0}
                aria-label={`Metal: ${METALE[s].nazwa}`}
                style={{ cursor: "pointer" }}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!on) scene.setValue("metal", s);
                }}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && !on) {
                    e.preventDefault();
                    scene.setValue("metal", s);
                  }
                }}
              >
                <rect x={x} y={10} width={74} height={46} rx={23} fill={on ? C.accent : C.panel} fillOpacity={on ? 0.16 : 1} stroke={on ? C.accent : C.line} strokeWidth={2} />
                <text x={x + 37} y={41} textAnchor="middle" fontSize={FS.txt} fontWeight={700} fill={on ? C.accent : C.muted} fontFamily={FONT} pointerEvents="none">
                  {s}
                </text>
              </g>
            );
          })}
          <SvgPart id={sym === "Mg" ? "probowka-mg" : sym === "Zn" ? "probowka-zn" : "probowka-cu"} anchor={[58, 150]}>
            <Probowka m={m} cx={120} top={120} h={205} t={t} />
            {opisy && <Obserwacje m={m} cx={120} y={355} tau={tau} />}
          </SvgPart>
          <line x1={150} y1={300} x2={LX - LR + 14} y2={LY + 60} stroke={C.szklo} strokeWidth={1.6} strokeDasharray="6 6" />
          <SvgPart id="lupa" anchor={[LX + 96, LY - 96]}>
            <Lupa m={m} tau={tau} opisy={opisy} />
          </SvgPart>
          {opisy && (
            <SvgPart id="rownanie" anchor={[262, 376]}>
              {reaguje ? (
                <>
                  <Rown x={LX + 6} y={370} s={`${sym} → ${sym}^{2+} + 2e^{-}  (utlenianie)`} />
                  <Rown x={LX + 6} y={400} s="2H^{+} + 2e^{-} → H_{2}↑  (redukcja)" />
                </>
              ) : (
                <>
                  <Rown x={LX + 6} y={370} s="Cu + H^{+} → brak reakcji" />
                  <Rown x={LX + 6} y={400} s="elektrony zostają w miedzi" color={C.muted} weight={500} />
                </>
              )}
            </SvgPart>
          )}
        </>
      )}
      {szereg && (
        <SvgPart id="szereg" anchor={[572, 432]}>
          <Szereg wybrany={widok === "lupa" ? sym : null} />
        </SvgPart>
      )}
      <Guzik x={14} y={542} w={250} h={52} label={btn} onClick={play.toggle} />
      <Napis x={590} y={562} anchor="end" color={C.muted}>
        okulary i rękawiczki
      </Napis>
      <Rown x={590} y={588} s="HCl drażni, H_{2} jest palny" anchor="end" color={C.muted} weight={500} />
    </SvgStage>
  );
}
