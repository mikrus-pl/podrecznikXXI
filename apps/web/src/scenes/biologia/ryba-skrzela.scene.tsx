/**
 * Skrzela w wodzie i na powietrzu (2D, SVG) – zagadka z lekcji `ryby-kostnoszkieletowe`: dlaczego ryba dusi się na
 * powietrzu, choć jest w nim ok. 30 razy więcej tlenu niż w wodzie.
 *
 * U góry głowa okonia: przez pokrywę skrzelową widać łuki skrzelowe („jak na prześwietleniu”). Pompa z lekcji:
 * pysk otwarty – woda wpływa; pysk zamknięty i pokrywa uchylona – woda przepływa przez skrzela i wypływa spod pokrywy
 * (`faza` w kroku albo przycisk „Pompuj” – trzy cykle, potem staje).
 * U dołu zbliżenie jednego łuku skrzelowego z listkami skrzelowymi (schemat: 13 listków zamiast setek):
 *   w wodzie      – listki rozłożone, woda opływa każdy z obu stron, tlen (białe kropki) dociera do całej powierzchni,
 *   na powietrzu  – listki bez podparcia wody zapadają się i sklejają w zbitą wiązkę; tlenu wokół jest 30 razy więcej
 *                   (30 razy więcej kropek), ale styka się z nim tylko zewnętrzna powierzchnia wiązki.
 * Wskaźnik „powierzchnia wymiany gazowej” liczy się z rysunku: jaka część boków listków nie przylega do sąsiada
 * (bok liczy się w pięciu miejscach wzdłuż listka; odstęp ≥ 5 j. = wolny). Liczba jest umowna – pokazuje skalę straty.
 *
 * Elementy (id → YAML `parts`): "pysk", "pokrywa-skrzelowa", "skrzela", "luk-skrzelowy", "listki-skrzelowe", "tlen",
 *   "powierzchnia".
 * Stan (`controls` / `state` / `params`):
 *   srodowisko ("woda") – "woda" | "powietrze",
 *   faza       (0)      – pompa na rysunku głowy: 0 – spoczynek, 1 – pysk otwarty (woda wpływa), 2 – pokrywa uchylona
 *                         (woda wypływa przez skrzela); przycisk „Pompuj” pokazuje to samo w ruchu.
 * Zespół: B6c.
 */
import { useMemo, type ReactNode } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { B, clamp, lerp } from "./svg-wspolne";
import { useTween } from "./blona-plynna-mozaika-i-plazmoliza-wspolne";
import { Guzik, napisGuzika, usePlay } from "./kosc-laboratorium-wspolne";
import { Okon, R, T, type OkonId, type P } from "./ryba-przystosowania-wspolne";

const W = 600;
const H = 600;
/** kadr z głową: skala i przesunięcie rysunku okonia */
const SK = 1.6;
const KADR = { x: 14, y: 40, w: 404, h: 222 };
const gx = (x: number) => KADR.x + SK * x;
const gy = (y: number) => KADR.y + SK * (y - 58);
/** zbliżenie */
const LUPA = { x: 14, y: 278, w: 572, h: 238 };

const N = 13; // listki na rysunku
const CYKL = 1.6; // sekundy jednego cyklu pompy
const CYKLE = 3;

interface Listek {
  /** oś listka (10 punktów) */
  os: P[];
  /** grubość w punktach osi */
  gr: number[];
}

/** Listki skrzelowe dla stopnia sklejenia `s` (0 – w wodzie, 1 – na powietrzu). */
function listki(s: number): Listek[] {
  const out: Listek[] = [];
  for (let i = 0; i < N; i++) {
    const t = (i + 0.5) / N;
    const xb = 76 - 20 * 4 * t * (1 - t);
    const yb = 314 + t * 168;
    const L = 350 + 40 * Math.sin(Math.PI * t);
    // w wodzie: lekki wachlarz; na powietrzu: wszystkie listki schodzą się w jedną opadającą wiązkę
    const yTipWoda = yb + L * Math.sin(((t - 0.5) * 7 * Math.PI) / 180);
    const yTipPow = 448 + (i - (N - 1) / 2) * 2.6;
    const ySrWoda = (yb + yTipWoda) / 2;
    const ySrPow = 420 + (i - (N - 1) / 2) * 2.8;
    const p0: P = [xb, yb];
    const p1: P = [xb + L * 0.38, lerp(ySrWoda, ySrPow, s)];
    const p2: P = [xb + L * (1 - 0.06 * s), lerp(yTipWoda, yTipPow, s)];
    const os: P[] = [];
    const gr: number[] = [];
    for (let k = 0; k <= 10; k++) {
      const u = k / 10;
      os.push([(1 - u) * (1 - u) * p0[0] + 2 * u * (1 - u) * p1[0] + u * u * p2[0], (1 - u) * (1 - u) * p0[1] + 2 * u * (1 - u) * p1[1] + u * u * p2[1]]);
      gr.push(lerp(9, 3.6, u));
    }
    out.push({ os, gr });
  }
  return out;
}

/** Jaka część boku między listkiem i a i+1 jest wolna (0–1) – liczona w pięciu miejscach. */
function wolne(a: Listek, b: Listek): number {
  let suma = 0;
  for (const k of [2, 4, 6, 8, 10]) {
    const odstep = b.os[k]![1] - a.os[k]![1] - (a.gr[k]! + b.gr[k]!) / 2;
    suma += clamp(odstep / 5, 0, 1);
  }
  return suma / 5;
}

function obrys(l: Listek): string {
  const gora: string[] = [];
  const dol: string[] = [];
  l.os.forEach(([x, y], k) => {
    const a = l.os[Math.max(0, k - 1)]!;
    const b = l.os[Math.min(l.os.length - 1, k + 1)]!;
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const d = Math.hypot(dx, dy) || 1;
    const nx = (-dy / d) * (l.gr[k]! / 2);
    const ny = (dx / d) * (l.gr[k]! / 2);
    gora.push(`${(x + nx).toFixed(1)},${(y + ny).toFixed(1)}`);
    dol.unshift(`${(x - nx).toFixed(1)},${(y - ny).toFixed(1)}`);
  });
  return `M${gora.join(" L")} L${dol.join(" L")} Z`;
}
const osD = (l: Listek) => "M" + l.os.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" L");

/** Kropki tlenu: w wodzie 7 (między listkami), w powietrzu 30 razy więcej (wokół wiązki). */
const TLEN_WODA = 7;
const TLEN_POW = TLEN_WODA * 30;

function Strzalka({ d, grot, kolor = R.woda, op = 1, gr = 3 }: { d: string; grot: string; kolor?: string; op?: number; gr?: number }) {
  return (
    <g opacity={op} pointerEvents="none">
      <path d={d} fill="none" stroke={kolor} strokeWidth={gr} strokeLinecap="round" />
      <path d={grot} fill="none" stroke={kolor} strokeWidth={gr} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

export default function RybaSkrzela() {
  const scene = useScene();
  const powietrze = useSceneValue<string>("srodowisko", "woda") === "powietrze";
  const fazaIn = Number(useSceneValue<number>("faza", 0)) || 0;
  const ruch = scene.motion > 0;
  const s = useTween(powietrze ? 1 : 0, 1.1, ruch);
  const play = usePlay(`${scene.step}|${powietrze}`, CYKL * CYKLE, ruch);

  // pompa: w ruchu z przycisku, w spoczynku – faza ustawiona w kroku
  let pysk = fazaIn === 1 ? 1 : 0;
  let pokrywa = fazaIn === 2 ? 1 : 0;
  if (play.faza === "run" || play.faza === "pause") {
    const c = (play.t % CYKL) / CYKL;
    pysk = c < 0.5 ? Math.sin((Math.PI * c) / 0.5) : 0;
    pokrywa = c >= 0.5 ? Math.sin((Math.PI * (c - 0.5)) / 0.5) : 0;
  }

  const lst = useMemo(() => listki(s), [s]);
  const boki = lst.slice(0, -1).map((l, i) => wolne(l, lst[i + 1]!));
  const powierzchnia = (2 + 2 * boki.reduce((a, b) => a + b, 0)) / (2 * N);
  const procent = Math.round(powierzchnia * 100);

  const kropki = useMemo(() => {
    const rnd = seeded(41);
    const wod: P[] = [];
    const wodne = listki(0);
    for (let i = 0; i < TLEN_WODA; i++) {
      const g = 1 + Math.floor((i * (N - 2)) / TLEN_WODA + rnd() * 0.9);
      const k = 2 + Math.floor(rnd() * 7);
      const a = wodne[Math.min(N - 2, g)]!.os[k]!;
      const b = wodne[Math.min(N - 1, g + 1)]!.os[k]!;
      wod.push([a[0] + rnd() * 20, (a[1] + b[1]) / 2]);
    }
    // powietrze: równomiernie w całym zbliżeniu, poza wiązką listków i łukiem
    const suche = listki(1);
    const gora = suche[0]!;
    const dol = suche[N - 1]!;
    const pow: P[] = [];
    let proby = 0;
    while (pow.length < TLEN_POW && proby < 6000) {
      proby++;
      const x = LUPA.x + 12 + rnd() * (LUPA.w - 24);
      const y = LUPA.y + 12 + rnd() * (LUPA.h - 24);
      if (x < 100 && y > 296 && y < 500) continue; // łuk skrzelowy
      if (x >= 60 && x <= 470) {
        const k = clamp(Math.round(((x - 70) / 380) * 10), 0, 10);
        if (y > gora.os[k]![1] - 12 && y < dol.os[k]![1] + 12) continue;
      }
      if (x > 462 && y < LUPA.y + 46) continue; // legenda
      pow.push([x, y]);
    }
    return { wod, pow };
  }, []);

  const hl = (id: string) => scene.active === id || scene.focus === id;
  const owin = (id: OkonId, dzieci: ReactNode, glowny: boolean) =>
    id === "pysk" || id === "pokrywa-skrzelowa" || id === "skrzela" ? (
      <SvgPart key={`${id}${glowny ? "" : "-2"}`} id={id}>
        {dzieci}
      </SvgPart>
    ) : (
      <g key={`${id}${glowny ? "" : "-2"}`} pointerEvents="none">
        {dzieci}
      </g>
    );

  const woda = 1 - s;
  const opis = `${powietrze ? "Ryba na powietrzu: listki skrzelowe sklejone" : "Ryba w wodzie: listki skrzelowe rozłożone"}. Powierzchnia wymiany gazowej: ${procent} %.`;
  const wPompie = play.faza === "run" || play.faza === "pause";

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      <defs>
        <clipPath id="b6c-skrzela-kadr">
          <rect x={KADR.x} y={KADR.y} width={KADR.w} height={KADR.h} rx={14} />
        </clipPath>
        <clipPath id="b6c-skrzela-lupa">
          <rect x={LUPA.x} y={LUPA.y} width={LUPA.w} height={LUPA.h} rx={14} />
        </clipPath>
      </defs>

      {/* ── głowa okonia ── */}
      <T x={KADR.x + 4} y={28} size={24} weight={700} color={powietrze ? B.text : R.woda}>
        {powietrze ? "ryba na powietrzu" : "ryba w wodzie"}
      </T>
      <rect x={KADR.x} y={KADR.y} width={KADR.w} height={KADR.h} rx={14} fill={R.woda} fillOpacity={0.1 * woda} stroke={B.line} strokeWidth={1.5} />
      <g clipPath="url(#b6c-skrzela-kadr)">
        <g transform={`translate(${KADR.x} ${KADR.y - SK * 58}) scale(${SK})`}>
          <Okon hl={hl} owin={owin} skrzela pysk={pysk} pokrywa={pokrywa} k={0.8} />
          {/* droga wody: przez pysk do skrzeli i spod pokrywy na zewnątrz (tylko w wodzie) */}
          {woda > 0.5 && (
            <>
              <Strzalka d="M-6,133 L12,133" grot="M5,127 L13,133 L5,139" op={pysk * woda} gr={2.6} />
              <path d="M30,137 C56,134 80,130 100,128" fill="none" stroke={R.woda} strokeWidth={2.2} strokeDasharray="4 4" strokeLinecap="round" opacity={Math.max(pysk, pokrywa) * woda * 0.9} pointerEvents="none" />
              <Strzalka d="M146,108 L170,100" grot="M161,97 L171,100 L165,108" op={pokrywa * woda} gr={2.6} />
              <Strzalka d="M148,138 L172,144" grot="M166,136 L173,144 L163,147" op={pokrywa * woda} gr={2.6} />
            </>
          )}
        </g>
      </g>
      {/* znaczniki elementów głowy – poza powiększonym rysunkiem, żeby miały zwykłą wielkość */}
      <SvgPart id="pysk" anchor={[gx(26), gy(170)]}>
        <g />
      </SvgPart>
      <SvgPart id="pokrywa-skrzelowa" anchor={[gx(122), gy(80)]}>
        <g />
      </SvgPart>
      <SvgPart id="skrzela" anchor={[gx(112), gy(182)]}>
        <g />
      </SvgPart>
      {/* lupa: od pokrywy skrzelowej do zbliżenia */}
      <g pointerEvents="none">
        <circle cx={gx(116)} cy={gy(128)} r={68} fill="none" stroke={B.muted} strokeWidth={2} strokeDasharray="6 5" />
        <line x1={gx(116) - 62} y1={gy(128) + 28} x2={LUPA.x + 4} y2={LUPA.y + 4} stroke={B.muted} strokeWidth={1.5} strokeDasharray="6 5" />
        <line x1={gx(116) + 62} y1={gy(128) + 28} x2={LUPA.x + LUPA.w - 4} y2={LUPA.y + 4} stroke={B.muted} strokeWidth={1.5} strokeDasharray="6 5" />
      </g>
      {/* pompa */}
      <Guzik x={432} y={44} w={154} h={66} label={napisGuzika(play.faza, "Pompuj", "Jeszcze raz")} onClick={play.toggle} />
      <g pointerEvents="none">
        {(wPompie || fazaIn > 0) && (
          <>
            <T x={432} y={146} size={22} color={pysk > 0.3 ? B.text : B.dim} weight={pysk > 0.3 ? 700 : 400}>
              pysk otwarty
            </T>
            <T x={432} y={176} size={22} color={pokrywa > 0.3 ? B.text : B.dim} weight={pokrywa > 0.3 ? 700 : 400}>
              pokrywa
            </T>
            <T x={432} y={202} size={22} color={pokrywa > 0.3 ? B.text : B.dim} weight={pokrywa > 0.3 ? 700 : 400}>
              uchylona
            </T>
          </>
        )}
        {powietrze && (wPompie || fazaIn > 0) && (
          <T x={432} y={248} size={22} color={B.muted}>
            bez wody
          </T>
        )}
      </g>

      {/* ── zbliżenie: łuk skrzelowy z listkami ── */}
      <rect x={LUPA.x} y={LUPA.y} width={LUPA.w} height={LUPA.h} rx={14} fill={R.woda} fillOpacity={0.1 * woda} stroke={B.muted} strokeWidth={2} strokeDasharray="6 5" />
      <g clipPath="url(#b6c-skrzela-lupa)">
        <SvgPart id="tlen" anchor={[560, 334]}>
          <rect x={476} y={LUPA.y + 6} width={104} height={38} fill="#000" fillOpacity={0} />
          <circle cx={494} cy={LUPA.y + 26} r={5} fill="#fff" />
          <T x={508} y={LUPA.y + 34} size={22} color={B.text}>
            tlen
          </T>
          <g opacity={woda} pointerEvents="none">
            {kropki.wod.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={4.2} fill="#fff" />
            ))}
          </g>
          <g opacity={s} pointerEvents="none">
            {kropki.pow.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={3.2} fill="#fff" fillOpacity={0.85} />
            ))}
          </g>
        </SvgPart>
        {/* woda przepływa między listkami (od łuku ku tyłowi) */}
        <g opacity={woda * (wPompie ? 0.35 + 0.65 * pokrywa : 0.9)} pointerEvents="none">
          {[2, 6, 10].map((i) => {
            const a = lst[i]!;
            const b = lst[i + 1]!;
            const y0 = (a.os[1]![1] + b.os[1]![1]) / 2;
            const y1 = (a.os[10]![1] + b.os[10]![1]) / 2;
            const x1 = a.os[10]![0] + 44;
            return (
              <g key={i}>
                <path d={`M${a.os[1]![0] + 12},${y0.toFixed(1)} L${x1},${y1.toFixed(1)}`} fill="none" stroke={R.woda} strokeWidth={3} strokeDasharray="10 8" strokeLinecap="round" />
                <path d={`M${x1 - 12},${(y1 - 8).toFixed(1)} L${x1 + 2},${y1.toFixed(1)} L${x1 - 12},${(y1 + 8).toFixed(1)}`} fill="none" stroke={R.woda} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
              </g>
            );
          })}
        </g>
        <SvgPart id="listki-skrzelowe" anchor={[330, 400]}>
          {lst.map((l, i) => (
            <g key={i}>
              <path d={obrys(l)} fill={R.skrzela} fillOpacity={0.92} stroke={hl("listki-skrzelowe") ? R.hl : "#7c2f3a"} strokeWidth={hl("listki-skrzelowe") ? 1.6 : 0.8} />
              <path d={osD(l)} fill="none" stroke="#8f2f3c" strokeWidth={1.4} strokeOpacity={0.8} pointerEvents="none" />
            </g>
          ))}
        </SvgPart>
        <SvgPart id="luk-skrzelowy" anchor={[40, 300]}>
          <path d="M72,300 C42,350 42,446 72,496" fill="none" stroke={hl("luk-skrzelowy") ? R.hl : "#efe5cf"} strokeWidth={17} strokeLinecap="round" />
          <path d="M72,300 C42,350 42,446 72,496" fill="none" stroke="#a99c7e" strokeWidth={2} strokeOpacity={0.7} pointerEvents="none" />
        </SvgPart>
      </g>

      {/* ── wskaźnik powierzchni ── */}
      <SvgPart id="powierzchnia" anchor={[448, 542]}>
        <rect x={10} y={522} width={580} height={74} fill="#000" fillOpacity={0} />
        <T x={18} y={550} size={23} color={B.muted}>
          powierzchnia wymiany gazowej
        </T>
        <T x={582} y={550} size={25} weight={700} anchor="end" color={procent < 50 ? "#f0a35e" : B.accent}>
          {`${procent} %`}
        </T>
        <rect x={18} y={564} width={564} height={18} rx={9} fill="rgba(255,255,255,0.07)" stroke={B.line} />
        <rect x={18} y={564} width={Math.max(10, 564 * powierzchnia)} height={18} rx={9} fill={procent < 50 ? "#f0a35e" : B.accent} />
      </SvgPart>
    </SvgStage>
  );
}
