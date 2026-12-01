// zespół: c7
/**
 * Ozon w stratosferze (SVG, bez three.js) – chemia kl. VII, lekcja `ozon-i-dziura-ozonowa`.
 *
 * Dwa widoki (`widok`):
 *  "tarcza" – przekrój atmosfery: Słońce, trzy rodzaje promieniowania nadfioletowego, warstwa ozonowa (ok. 15–35 km),
 *             troposfera i powierzchnia Ziemi. UV-C zatrzymuje się w stratosferze, UV-A dochodzi prawie w całości,
 *             UV-B zależy od ilości ozonu. Suwak `ozon` (30–100% normy) zmienia gęstość warstwy (liczba cząsteczek O₃
 *             na rysunku) i szerokość strzałki UV-B przy ziemi. Model umowny (jak w lekcji): ilość UV-B przy
 *             powierzchni rośnie jak (ozon / 100%)^(−1,1) – połowa ozonu ≈ 2,1 razy więcej UV-B, 30% ≈ 3,8 razy.
 *  "chlor"  – cykl niszczenia ozonu: promieniowanie UV odrywa atom chloru od cząsteczki freonu CCl₂F₂, potem trzy
 *             obroty cyklu: Cl + O₃ → ClO + O₂, ClO + O → Cl + O₂ (atom chloru wraca). Licznik zniszczonych cząsteczek O₃.
 *             Przycisk „Pokaż cykl” (start / pauza / dalej / od nowa). Bez animacji `etap` ustawia chwilę cyklu:
 *             "freon" | "chlor" | "ozon" | "tlen" | "koniec".
 * Kulki nie zachowują proporcji, odległości i czasy są umowne.
 *
 * Elementy (id → YAML `parts`):
 *   tarcza: "slonce", "uv-c", "uv-b", "uv-a", "warstwa-ozonowa", "ziemia", "odczyt";
 *   chlor:  "freon", "chlor", "ozon", "tlen-atomowy", "licznik", "rownania".
 * Stan (`params` / `controls` / `state`): widok ("tarcza"), ozon (100), etap ("freon").
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { Guzik, napisGuzika, usePlay } from "../biologia/kosc-laboratorium-wspolne";
import { Atom, C, FONT, clamp, fmt, lerp } from "./svg-wspolne";

const W = 600;
const H = 560;
const FS = { big: 26, txt: 23, small: 21 } as const;
const UV = C.violet;

/** Falista strzałka z góry na dół: od y1 do y2 przy x, grubość `w`. */
function Promien({ x, y1, y2, w, grot = true, opacity = 1 }: { x: number; y1: number; y2: number; w: number; grot?: boolean; opacity?: number }) {
  const n = Math.max(1, Math.round((y2 - y1) / 34));
  const dl = (y2 - y1 - (grot ? 14 : 0)) / n;
  let d = `M${x},${y1}`;
  for (let i = 0; i < n; i++) d += ` q-9,${dl / 4} 0,${dl / 2} q9,${dl / 4} 0,${dl / 2}`;
  return (
    <g opacity={opacity}>
      <path d={d} fill="none" stroke={UV} strokeWidth={w} strokeLinecap="round" />
      {grot && <path d={`M${x},${y2} l${-6 - w / 2},-16 l${12 + w},0 Z`} fill={UV} />}
    </g>
  );
}

/** Cząsteczka ozonu (trzy atomy O, zgięta) – mały symbol do warstwy. */
function O3({ x, y, r = 6, opacity = 1 }: { x: number; y: number; r?: number; opacity?: number }) {
  return (
    <g opacity={opacity}>
      <circle cx={x - r * 1.5} cy={y + r * 0.6} r={r} fill="#f0645a" />
      <circle cx={x} cy={y - r * 0.4} r={r} fill="#f0645a" />
      <circle cx={x + r * 1.5} cy={y + r * 0.6} r={r} fill="#f0645a" />
    </g>
  );
}

/* ───────────────────────── widok: tarcza ───────────────────────── */

const B_GORA = 228;
const B_DOL = 322;
const ZIEMIA = 444;

function Tarcza({ ozon }: { ozon: number }) {
  const ile = ozon / 100;
  const razy = Math.pow(ile, -1.1);
  const czasteczki = useMemo(() => {
    const rnd = seeded(83);
    return Array.from({ length: 30 }, () => ({ x: 30 + rnd() * 300, y: B_GORA + 14 + rnd() * (B_DOL - B_GORA - 26), u: rnd() }));
  }, []);
  const wB = 3 * razy;
  return (
    <>
      <SvgPart id="slonce" anchor={[96, 30]}>
        <circle cx={52} cy={56} r={30} fill={C.light} />
        {Array.from({ length: 8 }, (_, i) => {
          const a = (i * Math.PI) / 4;
          return <line key={i} x1={52 + Math.cos(a) * 38} y1={56 + Math.sin(a) * 38} x2={52 + Math.cos(a) * 48} y2={56 + Math.sin(a) * 48} stroke={C.light} strokeWidth={3} strokeLinecap="round" />;
        })}
      </SvgPart>
      <text x={112} y={44} fontSize={FS.txt} fontWeight={700} fill={C.text} fontFamily={FONT}>
        Promieniowanie UV ze Słońca
      </text>
      <text x={112} y={78} fontSize={FS.small} fontWeight={ozon < 100 ? 600 : 400} fill={ozon < 100 ? C.accent : C.muted} fontFamily={FONT}>
        ozon w stratosferze: {fmt(ozon, 0)}% normy
      </text>

      {/* warstwy */}
      <SvgPart id="warstwa-ozonowa" anchor={[W - 30, B_GORA + 14]}>
        <rect x={14} y={B_GORA} width={W - 28} height={B_DOL - B_GORA} rx={14} fill={UV} fillOpacity={0.05 + 0.1 * ile} stroke={UV} strokeOpacity={0.35} />
        {czasteczki.map((c, i) => (
          <O3 key={i} x={c.x} y={c.y} opacity={c.u < ile ? 0.9 : 0} />
        ))}
        <text x={W - 26} y={B_GORA + 46} textAnchor="end" fontSize={FS.small} fontWeight={600} fill={C.text} fontFamily={FONT}>
          warstwa ozonowa
        </text>
        <text x={W - 26} y={B_GORA + 76} textAnchor="end" fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
          ok. 15–35 km
        </text>
      </SvgPart>
      <text x={W - 26} y={B_GORA - 14} textAnchor="end" fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
        stratosfera
      </text>
      <text x={W - 26} y={392} textAnchor="end" fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
        troposfera
      </text>
      <SvgPart id="ziemia" anchor={[W - 30, ZIEMIA + 14]}>
        <rect x={0} y={ZIEMIA} width={W} height={26} fill="#4f7a55" opacity={0.55} />
        <text x={W - 26} y={ZIEMIA + 52} textAnchor="end" fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
          powierzchnia Ziemi
        </text>
      </SvgPart>

      {/* trzy rodzaje UV */}
      <SvgPart id="uv-c" anchor={[96, 150]}>
        <text x={74} y={124} textAnchor="middle" fontSize={FS.small} fontWeight={700} fill={UV} fontFamily={FONT}>
          UV-C
        </text>
        <Promien x={74} y1={136} y2={B_GORA + 18} w={10} grot={false} />
        <line x1={58} y1={B_GORA + 22} x2={90} y2={B_GORA + 22} stroke={UV} strokeWidth={4} strokeLinecap="round" />
      </SvgPart>
      <SvgPart id="uv-b" anchor={[196, 150]}>
        <text x={174} y={124} textAnchor="middle" fontSize={FS.small} fontWeight={700} fill={UV} fontFamily={FONT}>
          UV-B
        </text>
        <Promien x={174} y1={136} y2={B_GORA + 8} w={10} grot={false} />
        <Promien x={174} y1={B_DOL - 6} y2={ZIEMIA - 2} w={wB} />
      </SvgPart>
      <SvgPart id="uv-a" anchor={[296, 150]}>
        <text x={274} y={124} textAnchor="middle" fontSize={FS.small} fontWeight={700} fill={UV} fontFamily={FONT}>
          UV-A
        </text>
        <Promien x={274} y1={136} y2={ZIEMIA - 2} w={10} />
      </SvgPart>

      <SvgPart id="odczyt" anchor={[W - 30, 512]}>
        <text x={24} y={526} fontSize={FS.txt} fontWeight={600} fill={ozon < 100 ? C.accent : C.text} fontFamily={FONT}>
          UV-B przy ziemi: {ozon >= 100 ? "tyle, ile zwykle" : `${fmt(razy, 1)} razy więcej`}
        </text>
      </SvgPart>
    </>
  );
}

/* ───────────────────────── widok: cykl chloru ───────────────────────── */

const INTRO = 2.2; // s – rozpad freonu
const CYKL = 4.2; // s – jeden obrót cyklu
const OBROTY = 3;
const RAZEM = INTRO + CYKL * OBROTY;
// chwile cyklu dla kroków przewodnika: tuż po pierwszej i tuż po drugiej reakcji obrotu
const ETAPY: Record<string, number> = { freon: 0, chlor: INTRO, ozon: INTRO + 0.43 * CYKL, tlen: INTRO + 0.84 * CYKL, koniec: RAZEM };

const S = { x: 236, y: 250 }; // tu czeka wolny atom chloru
const P1 = { x: 400, y: 214 }; // cząsteczka ozonu
const P2 = { x: 400, y: 356 }; // wolny atom tlenu
const F0 = { x: 112, y: 214 }; // freon
const R = 17;
// chlor tuż przy lewym atomie O ozonu i przy wolnym atomie O (ClO: Cl, a obok O w odległości 2R)
const CL1 = { x: P1.x - 4 * R + 2, y: P1.y + 8 };
const CL2 = { x: P2.x - 4 * R, y: P2.y };

const ease = (u: number) => u * u * (3 - 2 * u);
const seg = (u: number, a: number, b: number) => ease(clamp((u - a) / (b - a), 0, 1));

function Cykl({ T }: { T: number }) {
  const intro = clamp(T / INTRO, 0, 1);
  const poIntro = T >= INTRO;
  const k = poIntro ? Math.min(OBROTY - 1, Math.floor((T - INTRO) / CYKL)) : 0;
  const u = poIntro ? clamp((T - INTRO - k * CYKL) / CYKL, 0, 1) : 0;
  const zniszczone = poIntro ? Math.min(OBROTY, k + (u >= 0.42 ? 1 : 0)) : 0;

  // atom chloru
  let cl = { x: F0.x + 34, y: F0.y + 24 };
  if (!poIntro) {
    const o = seg(intro, 0.5, 1);
    cl = { x: lerp(F0.x + 34, S.x, o), y: lerp(F0.y + 24, S.y, o) };
  } else if (u < 0.3) {
    const o = seg(u, 0.05, 0.3);
    cl = { x: lerp(S.x, CL1.x, o), y: lerp(S.y, CL1.y, o) };
  } else if (u < 0.45) {
    cl = { ...CL1 };
  } else if (u < 0.75) {
    const o = seg(u, 0.45, 0.75);
    cl = { x: lerp(CL1.x, CL2.x, o), y: lerp(CL1.y, CL2.y, o) };
  } else if (u < 0.9) {
    cl = { ...CL2 };
  } else {
    const o = seg(u, 0.9, 1);
    cl = { x: lerp(CL2.x, S.x, o), y: lerp(CL2.y, S.y, o) };
  }
  // ozon: trzeci atom O odchodzi z chlorem (ClO), dwa pozostałe jako O₂ odlatują w górę
  const r1 = poIntro && u >= 0.3;
  const odlotO2a = poIntro ? seg(u, 0.32, 0.6) : 0;
  const oZChlorem = r1 && u < 0.9;
  const r2 = poIntro && u >= 0.75;
  const odlotO2b = poIntro ? seg(u, 0.76, 0.9) : 0;
  const nowyOzon = poIntro ? (u < 0.3 ? 1 : seg(u, 0.88, 1)) : 1;
  const nowyTlen = poIntro ? (u < 0.75 ? 1 : seg(u, 0.92, 1)) : 1;
  const ostatni = k === OBROTY - 1 && u >= 0.9;

  const opis = !poIntro
    ? intro < 0.5
      ? "promieniowanie UV trafia w cząsteczkę freonu"
      : "UV odrywa atom chloru od freonu"
    : u < 0.3
      ? "wolny atom chloru zbliża się do ozonu"
      : u < 0.45
        ? "Cl zabiera ozonowi jeden atom tlenu"
        : u < 0.75
          ? "ClO spotyka wolny atom tlenu"
          : u < 0.9
            ? "powstaje O₂, a chlor znów jest wolny"
            : "chlor wraca – i wszystko od nowa";
  const promien = !poIntro && intro < 0.6;

  return (
    <>
      <text x={24} y={44} fontSize={FS.big} fontWeight={700} fill={C.text} fontFamily={FONT}>
        Jak chlor niszczy ozon
      </text>
      <text x={24} y={80} fontSize={FS.small} fontWeight={600} fill={C.accent} fontFamily={FONT}>
        {opis}
      </text>

      {/* freon: C z dwoma F i jednym (albo dwoma) Cl */}
      <SvgPart id="freon" anchor={[F0.x - 60, F0.y - 50]}>
        <line x1={F0.x} y1={F0.y} x2={F0.x - 34} y2={F0.y - 26} stroke="rgba(255,255,255,0.6)" strokeWidth={3} />
        <line x1={F0.x} y1={F0.y} x2={F0.x + 34} y2={F0.y - 26} stroke="rgba(255,255,255,0.6)" strokeWidth={3} />
        <line x1={F0.x} y1={F0.y} x2={F0.x - 34} y2={F0.y + 24} stroke="rgba(255,255,255,0.6)" strokeWidth={3} />
        {!poIntro && intro < 0.5 && <line x1={F0.x} y1={F0.y} x2={F0.x + 34} y2={F0.y + 24} stroke="rgba(255,255,255,0.6)" strokeWidth={3} />}
        <Atom x={F0.x - 34} y={F0.y - 26} el="F" r={14} />
        <Atom x={F0.x + 34} y={F0.y - 26} el="F" r={14} />
        <Atom x={F0.x - 34} y={F0.y + 24} el="Cl" r={R} />
        <Atom x={F0.x} y={F0.y} el="C" r={16} />
        <text x={F0.x} y={F0.y + 74} textAnchor="middle" fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
          {intro < 0.5 && !poIntro ? "freon CCl₂F₂" : "reszta freonu"}
        </text>
      </SvgPart>
      {promien && <Promien x={F0.x + 70} y1={104} y2={F0.y + 6} w={6} />}

      {/* ozon do zniszczenia (nowy pojawia się na koniec obrotu) */}
      <SvgPart id="ozon" anchor={[P1.x + 70, P1.y - 34]}>
        {(!r1 || u >= 0.88) && !ostatni && (
          <g opacity={nowyOzon}>
            <line x1={P1.x - 2 * R + 2} y1={P1.y + 8} x2={P1.x} y2={P1.y - 6} stroke="rgba(255,255,255,0.6)" strokeWidth={3} />
            <line x1={P1.x} y1={P1.y - 6} x2={P1.x + 2 * R - 2} y2={P1.y + 8} stroke="rgba(255,255,255,0.6)" strokeWidth={3} />
            <Atom x={P1.x - 2 * R + 2} y={P1.y + 8} el="O" r={R} />
            <Atom x={P1.x} y={P1.y - 6} el="O" r={R} />
            <Atom x={P1.x + 2 * R - 2} y={P1.y + 8} el="O" r={R} />
          </g>
        )}
        {r1 && u < 0.88 && (
          // O₂ z ozonu odlatuje w prawo do góry
          <g opacity={1 - odlotO2a * 0.85} transform={`translate(${odlotO2a * 120} ${-odlotO2a * 70})`}>
            <line x1={P1.x} y1={P1.y - 6} x2={P1.x + 2 * R - 2} y2={P1.y + 8} stroke="rgba(255,255,255,0.6)" strokeWidth={3} />
            <Atom x={P1.x} y={P1.y - 6} el="O" r={R} />
            <Atom x={P1.x + 2 * R - 2} y={P1.y + 8} el="O" r={R} />
          </g>
        )}
      </SvgPart>

      {/* wolny atom tlenu */}
      <SvgPart id="tlen-atomowy" anchor={[P2.x + 50, P2.y + 30]}>
        {(!r2 || u >= 0.92) && !ostatni && <Atom x={P2.x} y={P2.y} el="O" r={R} opacity={nowyTlen} />}
        {r2 && u < 0.92 && (
          <g opacity={1 - odlotO2b * 0.85} transform={`translate(${odlotO2b * 120} ${odlotO2b * 40})`}>
            <line x1={P2.x - 2 * R} y1={P2.y} x2={P2.x} y2={P2.y} stroke="rgba(255,255,255,0.6)" strokeWidth={3} />
            <Atom x={P2.x - 2 * R} y={P2.y} el="O" r={R} />
            <Atom x={P2.x} y={P2.y} el="O" r={R} />
          </g>
        )}
      </SvgPart>

      {/* atom chloru (z doczepionym tlenem jako ClO) */}
      <SvgPart id="chlor" anchor={[cl.x - 30, cl.y - 30]}>
        {oZChlorem && !r2 && (
          <>
            <line x1={cl.x} y1={cl.y} x2={cl.x + 2 * R} y2={cl.y} stroke="rgba(255,255,255,0.6)" strokeWidth={3} />
            <Atom x={cl.x + 2 * R} y={cl.y} el="O" r={R} />
          </>
        )}
        <Atom x={cl.x} y={cl.y} el="Cl" r={R} wyroznij />
      </SvgPart>

      <SvgPart id="rownania" anchor={[W - 30, 430]}>
        <text x={24} y={448} fontSize={FS.txt} fontWeight={600} fill={poIntro && u >= 0.25 && u < 0.5 ? C.accent : C.text} fontFamily={FONT}>
          Cl + O₃ → ClO + O₂
        </text>
        <text x={24} y={482} fontSize={FS.txt} fontWeight={600} fill={poIntro && u >= 0.7 && u < 0.95 ? C.accent : C.text} fontFamily={FONT}>
          ClO + O → Cl + O₂
        </text>
      </SvgPart>
      <SvgPart id="licznik" anchor={[W - 30, 500]}>
        <text x={W - 24} y={448} textAnchor="end" fontSize={FS.small} fill={C.muted} fontFamily={FONT}>
          zniszczone O₃
        </text>
        <text x={W - 24} y={492} textAnchor="end" fontSize={40} fontWeight={700} fill={zniszczone > 0 ? C.accent : C.text} fontFamily={FONT}>
          {zniszczone}
        </text>
      </SvgPart>
    </>
  );
}

function WidokChloru({ etap }: { etap: string }) {
  const scene = useScene();
  const play = usePlay(`chlor|${etap}|${scene.step}`, RAZEM, scene.motion > 0);
  const T = play.faza === "idle" ? (ETAPY[etap] ?? 0) : play.t;
  return (
    <>
      <Cykl T={T} />
      <Guzik x={24} y={500} w={250} h={52} fs={FS.small} label={napisGuzika(play.faza, "Pokaż cykl", "Od nowa")} onClick={play.toggle} />
    </>
  );
}

export default function OzonTarcza() {
  const widok = String(useSceneValue("widok", "tarcza")) === "chlor" ? "chlor" : "tarcza";
  const ozonIn = Number(useSceneValue("ozon", 100));
  const etap = String(useSceneValue("etap", "freon"));
  const ozon = clamp(Number.isFinite(ozonIn) ? ozonIn : 100, 30, 100);
  return (
    <SvgStage
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        widok === "chlor"
          ? "Cykl niszczenia ozonu: atom chloru z freonu zabiera atom tlenu cząsteczce ozonu, a potem wraca i niszczy kolejną."
          : `Warstwa ozonowa zatrzymuje UV-C i większość UV-B. Ozon: ${Math.round(ozon)} procent normy.`
      }
    >
      {widok === "chlor" ? <WidokChloru etap={etap} /> : <Tarcza ozon={ozon} />}
    </SvgStage>
  );
}
