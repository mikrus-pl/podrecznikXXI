/**
 * Dwa rodzaje przeobrażenia owadów (2D, SVG) – dwie osie czasu jedna pod drugą, etapy w tych samych kolumnach:
 *   przeobrażenie zupełne (bielinek kapustnik):  jajo → larwa (gąsienica) → poczwarka → owad dorosły – 4 etapy,
 *   przeobrażenie niezupełne (pasikonik):        jajo → larwa (rośnie i linieje, coraz bardziej podobna
 *                                                do dorosłego) → owad dorosły – 3 etapy; w kolumnie poczwarki
 *                                                jest puste, przerywane pole „brak poczwarki”.
 * Przycisk „Odtwórz rozwój” (start / pauza / dalej / jeszcze raz) odsłania etapy po kolei; znacznik przesuwa się
 * po obu osiach czasu jednocześnie. Rysunki schematyczne: jaja i młode larwy powiększone (skala umowna),
 * czas trwania etapów nie jest w skali. Liczba odnóży gąsienicy widocznych z boku: 3 odnóża tułowiowe i 5 posuwek.
 *
 * Elementy (id → YAML `parts`): "jajo", "larwa", "poczwarka", "dorosly" – etap w obu rzędach naraz
 *   (poczwarka: w dolnym rzędzie puste pole).
 * Stan (`controls` / `state` / `params`):
 *   rzad ("oba") – "oba" | "zupelne" | "niezupelne" (drugi rząd przygasa),
 *   etap (-1)    – -1: widać wszystkie etapy; 0…3: rozwój doszedł do tego etapu (0 jajo, 1 larwa, 2 poczwarka albo
 *                  starsza larwa, 3 owad dorosły) – dalsze etapy są jeszcze zakryte.
 *
 * zespół: B6b
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, partLook, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, lerp } from "./svg-wspolne";
import { Guzik, napisGuzika, usePlay } from "./kosc-laboratorium-wspolne";
import { Czlony, HL, LINIA, gladka, type Pt } from "./stawonogi-plan-budowy-wspolne";

/** czas jednego przebiegu (s) */
const T = 7;
const KOL = [75, 225, 375, 525] as const;
const RZ = { zupelne: { tytul: 46, y: 128, podpis: 218, os: 236 }, niezupelne: { tytul: 284, y: 366, podpis: 456, os: 474 } } as const;
const C = {
  lisc: "#5c8a58",
  jajo: "#e2c95a",
  gasienica: "#a4ad68",
  gasienicaCiemny: "#3f3a30",
  poczwarka: "#98a078",
  motyl: "#e6e4dc",
  motylCiemny: "#3a3640",
  pasikonik: "#7c9a5a",
  pasikonikSkrzydlo: "#6a8a52",
  gleba: "#6b5a48",
  jajoPasikonika: "#e8dfc0",
} as const;

const obrys = (kolor: string, w = 1.4) => ({ fill: kolor, stroke: LINIA, strokeWidth: w, strokeLinejoin: "round" as const });

function Tekst({ x, y, children, size = 23, color = B.muted, weight = 400, anchor = "middle" }: { x: number; y: number; children: ReactNode; size?: number; color?: string; weight?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} textAnchor={anchor} fontFamily={FONT} pointerEvents="none">
      {children}
    </text>
  );
}

/* ───────────── bielinek kapustnik ───────────── */

/** Złoże jaj na liściu kapusty. */
function JajaMotyla() {
  return (
    <g>
      <path d="M-56,6 C-50,-22 -20,-34 14,-30 C40,-28 58,-12 56,10 C50,28 22,36 -8,34 C-34,32 -54,24 -56,6 Z" {...obrys(C.lisc, 1.2)} fillOpacity={0.9} />
      <path d="M-50,8 C-20,-2 20,-4 52,6 M-20,0 l-10,-16 M8,-3 l6,-18 M-12,2 l-6,20 M18,0 l10,18" fill="none" stroke="rgba(20,40,20,0.5)" strokeWidth={1.2} />
      {(
        [
          [-16, -4],
          [-7, -7],
          [2, -5],
          [11, -8],
          [-12, 8],
          [-3, 6],
          [6, 9],
          [15, 5],
        ] as Pt[]
      ).map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={3.3} ry={6.4} fill={C.jajo} stroke="rgba(60,50,10,0.6)" strokeWidth={0.9} />
      ))}
    </g>
  );
}

/** Gąsienica na brzegu liścia: głowa po lewej, 3 odnóża tułowiowe, 4 posuwki brzuszne i 1 końcowa. */
function Gasienica() {
  // prettier-ignore
  const grzbiet: Pt[] = [[-50, -8], [-30, -14], [0, -15], [30, -13], [52, -8]];
  return (
    <g>
      <path d="M-66,6 C-40,0 40,0 66,6 C40,24 -20,26 -44,20 C-40,12 -52,10 -56,16 C-62,14 -66,10 -66,6 Z" {...obrys(C.lisc, 1.2)} fillOpacity={0.9} />
      {/* odnóża tułowiowe (ostre) i posuwki (tępe) */}
      <path d="M-40,-4 l-3,9 M-33,-4 l-2,9 M-26,-4 l-1,9" stroke={C.gasienicaCiemny} strokeWidth={2.6} strokeLinecap="round" fill="none" />
      {[-4, 8, 20, 32, 50].map((x) => (
        <rect key={x} x={x - 3.4} y={-5} width={6.8} height={10} rx={2.6} {...obrys(C.gasienica, 1)} />
      ))}
      <path d={gladka(grzbiet)} fill="none" stroke={LINIA} strokeWidth={19.5} strokeLinecap="round" />
      <path d={gladka(grzbiet)} fill="none" stroke={C.gasienica} strokeWidth={17} strokeLinecap="round" />
      <path d={gladka(grzbiet.map(([x, y]) => [x, y - 4] as Pt))} fill="none" stroke="#d9cf7a" strokeWidth={2} strokeOpacity={0.7} />
      {Array.from({ length: 11 }, (_, i) => {
        const x = -40 + i * 8.6;
        return <path key={i} d={`M${x},-20 Q${x + 2},-10 ${x},-2`} stroke="rgba(30,34,10,0.4)" strokeWidth={1} fill="none" />;
      })}
      {Array.from({ length: 10 }, (_, i) => (
        <circle key={i} cx={-36 + i * 8.6} cy={-9 - (i % 2) * 3} r={1.3} fill={C.gasienicaCiemny} />
      ))}
      <circle cx={-53} cy={-7} r={7.6} {...obrys(C.gasienicaCiemny, 1.2)} />
    </g>
  );
}

/** Poczwarka przyczepiona do łodygi: końcem ciała i przędzonym paskiem w połowie. */
function Poczwarka() {
  return (
    <g>
      <path d="M20,-62 C16,-30 22,20 18,62" fill="none" stroke={C.lisc} strokeWidth={6} strokeLinecap="round" />
      <path d="M-13,-6 C-4,-12 12,-12 20,-4" fill="none" stroke={LINIA} strokeWidth={1.2} />
      <path d="M-1,-48 L3,-38 C11,-32 13,-18 13,-4 C13,16 10,36 16,50 C6,44 -8,24 -11,2 C-13,-14 -9,-30 -4,-38 Z" {...obrys(C.poczwarka)} />
      <path d="M-9,-14 C-2,-10 6,-10 12,-14 M-10,2 C-2,6 6,6 13,2 M-7,18 C0,21 6,21 12,18 M-2,-36 C-6,-20 -6,0 -2,14" fill="none" stroke="rgba(30,34,10,0.45)" strokeWidth={1} />
      {(
        [
          [2, -24],
          [-4, -6],
          [6, 8],
          [2, 28],
        ] as Pt[]
      ).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.3} fill={C.gasienicaCiemny} />
      ))}
    </g>
  );
}

/** Dorosły bielinek z rozłożonymi skrzydłami, widziany z góry. */
function Motyl() {
  const polowa = (
    <g>
      <path d="M4,-2 C24,2 46,6 54,22 C50,42 32,50 16,44 C8,34 4,16 4,6 Z" {...obrys(C.motyl, 1.3)} fillOpacity={0.82} />
      <path d="M4,-12 C20,-44 50,-58 66,-50 C70,-30 60,-8 40,2 C26,4 12,0 4,-4 Z" {...obrys(C.motyl, 1.3)} fillOpacity={0.95} />
      <path d="M46,-55 C54,-58 61,-56 66,-50 C68,-42 66,-33 62,-26 C59,-38 54,-48 46,-55 Z" fill={C.motylCiemny} />
      <circle cx={40} cy={-27} r={4.6} fill={C.motylCiemny} />
      <circle cx={33} cy={-11} r={4} fill={C.motylCiemny} />
      <path d="M2,-28 C6,-40 10,-48 15,-54" fill="none" stroke={LINIA} strokeWidth={1.6} strokeLinecap="round" />
      <ellipse cx={16} cy={-56} rx={2.4} ry={4.4} transform="rotate(32 16 -56)" fill={LINIA} />
    </g>
  );
  return (
    <g>
      {polowa}
      <g transform="scale(-1 1)">{polowa}</g>
      <path d="M0,-30 C5,-28 6,-18 5,-8 C6,8 4,24 0,32 C-4,24 -6,8 -5,-8 C-6,-18 -5,-28 0,-30 Z" {...obrys(C.motylCiemny, 1.2)} />
    </g>
  );
}

/* ───────────── pasikonik ───────────── */

/** Jaja złożone w ziemi. */
function JajaPasikonika() {
  return (
    <g>
      <path d="M-56,-2 H56 V30 C56,40 48,44 40,44 H-40 C-48,44 -56,40 -56,30 Z" fill={C.gleba} fillOpacity={0.75} stroke={LINIA} strokeWidth={1.2} strokeOpacity={0.5} />
      <path d="M-40,-2 C-42,-14 -38,-24 -34,-30 M-30,-2 C-28,-12 -24,-18 -18,-22 M34,-2 C36,-14 32,-22 28,-28 M42,-2 C44,-10 48,-16 52,-18" fill="none" stroke={C.lisc} strokeWidth={3} strokeLinecap="round" />
      {(
        [
          [-22, 14, -24],
          [-2, 24, -12],
          [18, 14, -28],
          [26, 30, -8],
          [-26, 32, -14],
        ] as [number, number, number][]
      ).map(([x, y, kat], i) => (
        <ellipse key={i} cx={x} cy={y} rx={10} ry={3.6} transform={`rotate(${kat} ${x} ${y})`} fill={C.jajoPasikonika} stroke="rgba(50,40,20,0.6)" strokeWidth={0.9} />
      ))}
    </g>
  );
}

/**
 * Pasikonik z boku, głowa po lewej; (0,0) = podłoże pod środkiem ciała, długość ciała 100 j.
 * `skrzydla`: 0 – brak (młoda larwa), 1 – zawiązki (starsza larwa), 2 – w pełni rozwinięte (owad dorosły).
 */
function Pasikonik({ skala, skrzydla }: { skala: number; skrzydla: 0 | 1 | 2 }) {
  const noga = obrys(C.pasikonik, 1.1 / skala);
  const cz = obrys(C.pasikonik, 1.3 / skala);
  return (
    <g transform={`scale(${skala}) translate(-52 0)`}>
      {/* odnóża dalszej strony – ciemniejsze */}
      <g opacity={0.55}>
        <Czlony pts={[[50, -26], [82, -56], [94, -4], [104, -2]]} w={[8, 4, 2.6, 2]} styl={noga} />
      </g>
      {/* długie, cienkie czułki */}
      <path d="M8,-48 C-6,-80 34,-98 96,-86" fill="none" stroke={LINIA} strokeWidth={1.3 / skala} strokeLinecap="round" />
      <path d="M11,-48 C4,-74 40,-88 84,-74" fill="none" stroke={LINIA} strokeWidth={1.3 / skala} strokeLinecap="round" strokeOpacity={0.6} />
      {/* odwłok */}
      <path d="M40,-46 C62,-48 88,-40 101,-28 C88,-19 62,-15 40,-17 Z" {...cz} />
      <path d="M52,-46 L52,-17 M63,-45 L63,-16.5 M74,-42 L74,-18 M85,-37 L85,-21" stroke="rgba(20,34,10,0.4)" strokeWidth={0.9 / skala} fill="none" />
      {/* pokładełko samicy */}
      {skrzydla === 2 && <path d="M98,-27 C110,-27 122,-22 130,-13 C120,-17 108,-20 97,-21 Z" {...obrys(C.pasikonikSkrzydlo, 1.1 / skala)} />}
      {/* odnóża bliższej strony: dwie pary kroczne */}
      <Czlony pts={[[22, -22], [13, -11], [10, -1], [3, -1]]} w={[4.6, 3.4, 2.4, 2]} styl={noga} />
      <Czlony pts={[[32, -20], [36, -10], [31, -1], [24, -1]]} w={[4.6, 3.4, 2.4, 2]} styl={noga} />
      {/* tułów z przedpleczem, głowa */}
      <path d="M18,-46 C26,-50 36,-50 42,-46 L42,-22 C36,-18 26,-18 18,-22 Z" {...cz} />
      <path d="M12,-50 C20,-50 24,-42 23,-32 C22,-24 18,-19 12,-19 C6,-19 2,-24 2,-33 C2,-42 5,-50 12,-50 Z" {...cz} />
      <ellipse cx={9.5} cy={-40} rx={3} ry={4} fill="#2a2230" />
      {/* zawiązki skrzydeł starszej larwy */}
      {skrzydla === 1 && <path d="M40,-48 C47,-52 55,-49 57,-43 C51,-40 45,-41 40,-43 Z" {...obrys(C.pasikonikSkrzydlo, 1 / skala)} />}
      {skrzydla === 2 && (
        <>
          <path d="M38,-50 C64,-58 102,-50 124,-30 C102,-27 66,-29 38,-36 Z" {...obrys(C.pasikonikSkrzydlo, 1.2 / skala)} />
          <path d="M42,-46 C70,-48 100,-42 118,-32 M56,-49 L62,-33 M78,-47 L84,-31" stroke="rgba(20,34,10,0.4)" strokeWidth={0.9 / skala} fill="none" />
        </>
      )}
      {/* odnóże skoczne bliższej strony: grube udo, kolano ponad grzbietem */}
      <Czlony pts={[[44, -24], [78, -56], [88, -2], [99, -1]]} w={[11, 4.8, 2.8, 2]} styl={noga} />
    </g>
  );
}

function Strzalka({ x0, x1, y, kolor = B.dim }: { x0: number; x1: number; y: number; kolor?: string }) {
  return <path d={`M${x0},${y} H${x1} M${x1 - 8},${y - 6} L${x1},${y} L${x1 - 8},${y + 6}`} fill="none" stroke={kolor} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" pointerEvents="none" />;
}

export default function OwadPrzeobrazenie() {
  const scene = useScene();
  const rzadRaw = String(useSceneValue<string>("rzad", "oba"));
  const etapYaml = Math.round(Number(useSceneValue<number>("etap", -1)));
  const rzad = rzadRaw === "zupelne" || rzadRaw === "niezupelne" ? rzadRaw : "oba";

  const play = usePlay(`${scene.step}|${etapYaml}`, T, scene.motion > 0);
  const gra = play.faza === "run" || play.faza === "pause";
  // do którego etapu doszedł rozwój: 0…3; 4 = wszystkie widać i żaden nie jest „bieżący”
  const postep = gra ? clamp(play.t / T, 0, 1) * 4 : -1;
  const etap = gra ? Math.min(3, Math.floor(postep)) : etapYaml >= 0 ? Math.min(3, etapYaml) : 4;
  const biezacy = etap <= 3 ? etap : -1;

  const on = (id: string) => partLook(scene, id).active;
  const widac = (i: number) => (etap >= i ? 1 : 0.1);
  const kolor = (id: string, i: number) => (on(id) || biezacy === i ? HL : B.muted);
  const przygas = (r: "zupelne" | "niezupelne") => (rzad === "oba" || rzad === r ? 1 : 0.28);

  // znacznik czasu na osiach
  const xZnacznik = gra ? lerp(KOL[0], KOL[3], clamp((postep - 0.5) / 3, 0, 1)) : biezacy >= 0 ? KOL[biezacy]! : null;

  const os = (y: number) => (
    <g pointerEvents="none">
      <path d={`M30,${y} H566 M558,${y - 6} L566,${y} L558,${y + 6}`} fill="none" stroke={B.dim} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
      {KOL.map((x) => (
        <circle key={x} cx={x} cy={y} r={3.2} fill={B.dim} />
      ))}
      {xZnacznik !== null && <circle cx={xZnacznik} cy={y} r={7} fill={HL} />}
    </g>
  );

  const A = RZ.zupelne;
  const N = RZ.niezupelne;
  // dolny rząd: młoda larwa pojawia się w etapie 1, starsza – w etapie 2 (w tym czasie motyl jest poczwarką)
  const larwaN = on("larwa") || biezacy === 1 || biezacy === 2;

  return (
    <SvgStage
      viewBox="0 0 600 600"
      role="img"
      aria-label="Dwa rodzaje przeobrażenia. Zupełne, bielinek kapustnik: jajo, larwa czyli gąsienica, poczwarka, owad dorosły – cztery etapy. Niezupełne, pasikonik: jajo, larwa rosnąca przez kolejne linienia, owad dorosły – trzy etapy, bez poczwarki."
    >
      {/* ───── przeobrażenie zupełne ───── */}
      <g opacity={przygas("zupelne")}>
        <Tekst x={16} y={A.tytul} anchor="start" size={25} color={B.text} weight={700}>
          przeobrażenie zupełne
          <tspan fill={B.muted} fontWeight={400}>
            {" · 4 etapy"}
          </tspan>
        </Tekst>
        <Tekst x={16} y={A.tytul + 27} anchor="start" size={22}>
          bielinek kapustnik
        </Tekst>
        {[0, 1, 2].map((i) => (
          <g key={i} opacity={widac(i + 1)}>
            <Strzalka x0={KOL[i]! + 62} x1={KOL[i]! + 88} y={A.y} />
          </g>
        ))}
        <SvgPart id="jajo">
          <g opacity={widac(0)}>
          <rect x={6} y={A.y - 66} width={138} height={166} fill="#000" fillOpacity={0} />
          <g transform={`translate(${KOL[0]} ${A.y})`}>
            <JajaMotyla />
          </g>
          <Tekst x={KOL[0]} y={A.podpis} color={kolor("jajo", 0)}>
            jajo
          </Tekst>
        </g>
        </SvgPart>
        <SvgPart id="larwa">
          <g opacity={widac(1)}>
          <rect x={156} y={A.y - 66} width={138} height={166} fill="#000" fillOpacity={0} />
          <g transform={`translate(${KOL[1] - 2} ${A.y + 8}) scale(0.98)`}>
            <Gasienica />
          </g>
          <Tekst x={KOL[1]} y={A.podpis} color={kolor("larwa", 1)}>
            larwa
          </Tekst>
        </g>
        </SvgPart>
        <SvgPart id="poczwarka">
          <g opacity={widac(2)}>
          <rect x={306} y={A.y - 66} width={138} height={166} fill="#000" fillOpacity={0} />
          <g transform={`translate(${KOL[2] - 4} ${A.y})`}>
            <Poczwarka />
          </g>
          <Tekst x={KOL[2]} y={A.podpis} color={kolor("poczwarka", 2)}>
            poczwarka
          </Tekst>
        </g>
        </SvgPart>
        <SvgPart id="dorosly">
          <g opacity={widac(3)}>
          <rect x={456} y={A.y - 66} width={138} height={166} fill="#000" fillOpacity={0} />
          <g transform={`translate(${KOL[3]} ${A.y + 8}) scale(0.98)`}>
            <Motyl />
          </g>
          <Tekst x={KOL[3] - 6} y={A.podpis} color={kolor("dorosly", 3)}>
            owad dorosły
          </Tekst>
        </g>
        </SvgPart>
        {os(A.os)}
      </g>

      {/* ───── przeobrażenie niezupełne ───── */}
      <g opacity={przygas("niezupelne")}>
        <Tekst x={16} y={N.tytul} anchor="start" size={25} color={B.text} weight={700}>
          przeobrażenie niezupełne
          <tspan fill={B.muted} fontWeight={400}>
            {" · 3 etapy"}
          </tspan>
        </Tekst>
        <Tekst x={16} y={N.tytul + 27} anchor="start" size={22}>
          pasikonik
        </Tekst>
        <g opacity={widac(1)}>
          <Strzalka x0={KOL[0] + 62} x1={KOL[0] + 86} y={N.y} />
        </g>
        <g opacity={widac(3)}>
          <Strzalka x0={KOL[2] + 62} x1={KOL[2] + 86} y={N.y} />
        </g>
        <SvgPart id="jajo">
          <g opacity={widac(0)}>
          <rect x={6} y={N.y - 66} width={138} height={166} fill="#000" fillOpacity={0} />
          <g transform={`translate(${KOL[0]} ${N.y})`}>
            <JajaPasikonika />
          </g>
          <Tekst x={KOL[0]} y={N.podpis} color={kolor("jajo", 0)}>
            jajo
          </Tekst>
        </g>
        </SvgPart>
        <SvgPart id="larwa">
          <g opacity={widac(1)}>
          <rect x={156} y={N.y - 66} width={148} height={166} fill="#000" fillOpacity={0} />
          <g transform={`translate(192 ${N.y + 30})`}>
            <Pasikonik skala={0.44} skrzydla={0} />
          </g>
          <g opacity={etap >= 2 ? 1 : 0.1}>
            <Strzalka x0={219} x1={233} y={N.y + 4} />
            <g transform={`translate(270 ${N.y + 36})`}>
              <Pasikonik skala={0.66} skrzydla={1} />
            </g>
          </g>
          <Tekst x={KOL[1] + 6} y={N.podpis} color={larwaN ? HL : B.muted}>
            larwa
          </Tekst>
        </g>
        </SvgPart>
        {/* w miejscu poczwarki – puste pole */}
        <SvgPart id="poczwarka">
          <rect x={318} y={N.y - 50} width={114} height={104} rx={14} fill="#000" fillOpacity={0} stroke={on("poczwarka") ? HL : B.dim} strokeWidth={on("poczwarka") ? 2.2 : 1.5} strokeDasharray="6 6" />
          <Tekst x={KOL[2]} y={N.y - 4} size={21} color={on("poczwarka") ? HL : B.muted}>
            brak
          </Tekst>
          <Tekst x={KOL[2]} y={N.y + 22} size={21} color={on("poczwarka") ? HL : B.muted}>
            poczwarki
          </Tekst>
        </SvgPart>
        <SvgPart id="dorosly">
          <g opacity={widac(3)}>
          <rect x={456} y={N.y - 66} width={138} height={166} fill="#000" fillOpacity={0} />
          <g transform={`translate(${KOL[3] - 14} ${N.y + 40})`}>
            <Pasikonik skala={0.98} skrzydla={2} />
          </g>
          <Tekst x={KOL[3] - 6} y={N.podpis} color={kolor("dorosly", 3)}>
            owad dorosły
          </Tekst>
        </g>
        </SvgPart>
        {os(N.os)}
      </g>

      <Guzik x={140} y={506} w={320} h={70} label={napisGuzika(play.faza, "Odtwórz rozwój", "Jeszcze raz")} onClick={play.toggle} fs={26} />
    </SvgStage>
  );
}
