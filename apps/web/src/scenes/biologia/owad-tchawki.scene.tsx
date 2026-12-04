/**
 * Tchawki owada (2D, SVG) – pszczoła z góry „na prześwietleniu” (ten sam rysunek co w `stawonogi-plan-budowy`,
 * bez skrzydeł i odnóży). Na bokach tułowia i odwłoka widać przetchlinki; od każdej biegnie w głąb ciała tchawka,
 * która rozgałęzia się na coraz cieńsze rurki. Najgęściej dochodzą do mięśni skrzydeł w tułowiu.
 * Przycisk „Wpuść powietrze” (start / pauza / dalej / jeszcze raz) pokazuje jeden przebieg: kropki tlenu wchodzą
 * przetchlinkami i wędrują tchawkami aż do końców rurek; mięśnie, do których dotarł tlen, jaśnieją.
 * Lupa u dołu: koniec tchawki dotyka komórek mięśnia – tlen przechodzi wprost do komórek, bez udziału krwi.
 * Schemat: prawdziwych rozgałęzień jest wielokrotnie więcej, kropka „tlen” to umowny znak (cząsteczek nie widać),
 * liczba przetchlinek uproszczona (po 8 z każdej strony). Przy ograniczeniu ruchu – od razu stan końcowy.
 *
 * Elementy (id → YAML `parts`): "przetchlinki", "tchawki", "miesnie" (mięśnie skrzydeł w tułowiu),
 *   "komorki" (lupa: koniec tchawki przy komórkach mięśnia).
 * Stan (`controls` / `state` / `params`):
 *   koniec (false) – stan końcowy bez animacji (tlen już u celu) – dla kroków przewodnika,
 *   postep (0)     – dowolny moment przebiegu bez animacji, 0…1 (np. 0.3: tlen w połowie drogi); nadaje się na suwak.
 *
 * zespół: B6b (scena dodatkowa do lekcji `stawonogi-owady-mistrzowie-przystosowan`)
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, partLook, seeded, smooth, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, lerp } from "./svg-wspolne";
import { Guzik, K as TK, napisGuzika, usePlay } from "./kosc-laboratorium-wspolne";
import { HL, LINIA, PSZ_PRZETCHLINKI, ST, ZWIERZETA, gladka, type Pt } from "./stawonogi-plan-budowy-wspolne";

/** czas jednego przebiegu (s) */
const T = 6;
const S = 2.1;
const OX = 338;
const OY = 188;
const TLEN = "#eaf7ff";
const MIESIEN = TK.miesien;

interface Trasa {
  pts: Pt[];
  /** opóźnienie startu kropki (ułamek przebiegu) */
  start: number;
  /** czy trasa kończy się w mięśniach tułowia */
  miesien: boolean;
}

/** Układ tchawek jednej strony ciała (górnej, y < 0): rurki do narysowania i trasy kropek tlenu. */
function budujTchawki() {
  const los = seeded(61);
  const grube: Pt[][] = [];
  const srednie: Pt[][] = [];
  const cienkie: Pt[][] = [];
  const trasy: Trasa[] = [];
  const wezly: Pt[] = [];
  PSZ_PRZETCHLINKI.forEach(([x, y], i) => {
    const tulow = i < 2;
    const zewn: Pt = [x - 1, y - 11];
    const wezel: Pt = [x + 3, y * 0.58];
    wezly.push(wezel);
    grube.push([[x, y], wezel]);
    const n = tulow ? 4 : 3;
    for (let b = 0; b < n; b++) {
      const rozrzut = (b - (n - 1) / 2) * (tulow ? 8.5 : 6.5);
      const srodek: Pt = [x + 3 + rozrzut * 0.7 + (los() - 0.5) * 3, y * 0.36 + (los() - 0.5) * 2];
      const koniec: Pt = tulow ? [clamp(x + 3 + rozrzut + (los() - 0.5) * 4, -71, -34), -5 - los() * 10] : [x + 3 + rozrzut * 1.25 + (los() - 0.5) * 3, y * 0.08 - los() * 3];
      srednie.push([wezel, srodek]);
      cienkie.push([srodek, koniec]);
      trasy.push({ pts: [zewn, [x, y], wezel, srodek, koniec], start: los() * 0.3, miesien: tulow });
    }
  });
  // gałąź do głowy od pierwszej przetchlinki tułowia
  const w0 = wezly[0]!;
  const glowa: Pt[] = [w0, [-90, -9], [-103, -8]];
  srednie.push([w0, glowa[1]!]);
  cienkie.push([glowa[1]!, glowa[2]!], [glowa[1]!, [-98, -15]]);
  trasy.push({ pts: [[PSZ_PRZETCHLINKI[0]![0] - 1, PSZ_PRZETCHLINKI[0]![1] - 11], PSZ_PRZETCHLINKI[0]!, ...glowa], start: 0.12, miesien: false });
  return { grube, srednie, cienkie, trasy, pien: wezly };
}
const TCH = budujTchawki();
const lustro = (pts: Pt[]): Pt[] => pts.map(([x, y]) => [x, -y]);
const linia = (pts: Pt[]) => "M" + pts.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" L");

function naTrasie(pts: Pt[], u: number): Pt {
  const dl = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i]![0], p[1] - pts[i]![1]));
  const calosc = dl.reduce((s, v) => s + v, 0);
  let s = clamp(u, 0, 1) * calosc;
  for (let i = 0; i < dl.length; i++) {
    if (s <= dl[i]! || i === dl.length - 1) {
      const t = dl[i]! > 0 ? Math.min(1, s / dl[i]!) : 0;
      return [lerp(pts[i]![0], pts[i + 1]![0], t), lerp(pts[i]![1], pts[i + 1]![1], t)];
    }
    s -= dl[i]!;
  }
  return pts[pts.length - 1]!;
}

function Tekst({ x, y, children, size = 21, color = B.muted, weight = 400, anchor = "start" }: { x: number; y: number; children: ReactNode; size?: number; color?: string; weight?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} textAnchor={anchor} fontFamily={FONT} pointerEvents="none">
      {children}
    </text>
  );
}

/** tor w lupie: tchawka wchodzi z lewej u góry i rozgałęzia się na trzy końce przy komórkach */
const LUPA: Pt = [114, 474];
const LUPA_R = 100;
// prettier-ignore
const LUPA_TORY: Pt[][] = [
  [[-96, -66], [-44, -44], [-16, -30], [14, -24]],
  [[-96, -66], [-44, -44], [-24, -12], [-4, 4]],
  [[-96, -66], [-44, -44], [-40, 0], [-22, 34]],
];

export default function OwadTchawki() {
  const scene = useScene();
  const koniec = !!useSceneValue("koniec", false);
  const postep = clamp(Number(useSceneValue<number>("postep", 0)) || 0, 0, 1);
  const play = usePlay(`${scene.step}|${koniec}|${postep}`, T, scene.motion > 0);
  const t = play.faza === "idle" ? (koniec ? T : postep * T) : play.t;
  const a = t / T;

  const on = (id: string) => partLook(scene, id).active;
  const kolRur = on("tchawki") ? HL : ST.oddech;
  // tlen wędruje przez 70% przebiegu, potem mięśnie jaśnieją
  const dotarlo = smooth(clamp((a - 0.62) / 0.3, 0, 1));
  const kropka = (tr: Trasa, fala: number): Pt | null => {
    const u = (a - tr.start * 0.5 - fala * 0.12) / 0.56;
    if (u <= 0) return null;
    return naTrasie(tr.pts, smooth(clamp(u, 0, 1)));
  };

  const Rys = ZWIERZETA.owad.Rys;
  const rurki = (strona: (p: Pt[]) => Pt[]) => (
    <>
      <path d={gladka(strona(TCH.pien))} fill="none" stroke={kolRur} strokeWidth={1.25} strokeLinecap="round" />
      <path d={TCH.grube.map((p) => linia(strona(p))).join(" ")} fill="none" stroke={kolRur} strokeWidth={1.25} strokeLinecap="round" />
      <path d={TCH.srednie.map((p) => linia(strona(p))).join(" ")} fill="none" stroke={kolRur} strokeWidth={0.8} strokeLinecap="round" />
      <path d={TCH.cienkie.map((p) => linia(strona(p))).join(" ")} fill="none" stroke={kolRur} strokeWidth={0.45} strokeLinecap="round" />
    </>
  );
  const tlen = (strona: (p: Pt[]) => Pt[]) =>
    TCH.trasy.flatMap((tr, i) =>
      [0, 1, 2].map((fala) => {
        const p = kropka({ ...tr, pts: strona(tr.pts) }, fala);
        return p ? <circle key={`${i}-${fala}`} cx={p[0]} cy={p[1]} r={1.15} fill={TLEN} /> : null;
      }),
    );
  const bez = (p: Pt[]) => p;

  // lupa: te same fazy – tlen dochodzi do końców rurek i przechodzi do komórek
  const wLupie = clamp((a - 0.3) / 0.4, 0, 1);

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label="Pszczoła z góry na prześwietleniu: przetchlinki na bokach tułowia i odwłoka, od nich tchawki rozgałęziają się do wszystkich narządów, najgęściej do mięśni skrzydeł. W lupie koniec tchawki dotyka komórek mięśnia.">
      <Tekst x={16} y={32} size={26} color={B.text} weight={700}>
        pszczoła miodna
        <tspan fill={B.muted} fontWeight={400}>
          {" · tchawki"}
        </tspan>
      </Tekst>

      <g transform={`translate(${OX} ${OY}) scale(${S})`}>
        {/* ciało jako tło – przygaszone, żeby było widać wnętrze */}
        <g opacity={0.5} pointerEvents="none">
          <Rys on={() => false} k={1 / S} czesc={(id, dzieci) => (id === "skrzydla" || id === "odnoza" || id === "oddychanie" ? <g key={id} /> : <g key={id}>{dzieci}</g>)} />
        </g>
        <SvgPart id="miesnie">
          {[1, -1].map((s) => (
            <g key={s} transform={`scale(1 ${s})`}>
              <path d="M-76,-4 C-76,-16 -68,-21 -56,-22 C-44,-22 -34,-20 -30,-12 L-29,-4 Z" fill={MIESIEN} fillOpacity={0.3 + 0.5 * dotarlo} stroke={on("miesnie") ? HL : MIESIEN} strokeWidth={(on("miesnie") ? 2.6 : 1.4) / S} strokeLinejoin="round" />
              <path d="M-70,-5 L-70,-15 M-63,-5 L-63,-19 M-56,-5 L-56,-21 M-49,-5 L-49,-21 M-42,-5 L-42,-19 M-35,-5 L-35,-14" stroke="rgba(60,20,30,0.55)" strokeWidth={0.5} fill="none" />
            </g>
          ))}
        </SvgPart>
        <SvgPart id="tchawki">
          {rurki(bez)}
          {rurki(lustro)}
        </SvgPart>
        <g pointerEvents="none">
          {tlen(bez)}
          {tlen(lustro)}
        </g>
        <SvgPart id="przetchlinki">
          {[...PSZ_PRZETCHLINKI, ...lustro(PSZ_PRZETCHLINKI)].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={5} fill="#000" fillOpacity={0} />
              <circle cx={x} cy={y} r={2.1} fill="#0c0a12" stroke={on("przetchlinki") ? HL : ST.oddech} strokeWidth={1.1} />
            </g>
          ))}
        </SvgPart>
      </g>

      {/* lupa: koniec tchawki przy komórkach mięśnia */}
      <path d={`M${LUPA[0] + 44},${LUPA[1] - 90} L${OX - 59 * S},${OY + 17 * S}`} stroke={LINIA} strokeWidth={1.3} strokeOpacity={0.5} strokeDasharray="4 5" fill="none" pointerEvents="none" />
      <circle cx={OX - 58 * S} cy={OY + 13 * S} r={9} fill="none" stroke={LINIA} strokeWidth={1.4} strokeOpacity={0.7} pointerEvents="none" />
      <SvgPart id="komorki">
        <defs>
          <clipPath id="b6b-tch-lupa">
            <circle cx={LUPA[0]} cy={LUPA[1]} r={LUPA_R} />
          </clipPath>
        </defs>
        <circle cx={LUPA[0]} cy={LUPA[1]} r={LUPA_R} fill="#0d0c18" stroke={on("komorki") ? HL : LINIA} strokeWidth={on("komorki") ? 2.6 : 1.6} />
        <g clipPath="url(#b6b-tch-lupa)">
          <g transform={`translate(${LUPA[0]} ${LUPA[1]})`}>
            {/* trzy komórki mięśnia: wydłużone, prążkowane */}
            {[-26, 6, 38].map((y, i) => (
              <g key={i}>
                <rect x={-30 + i * 6} y={y} width={150} height={27} rx={13} fill={MIESIEN} fillOpacity={0.3 + 0.5 * dotarlo} stroke={MIESIEN} strokeWidth={1.3} />
                <path d={Array.from({ length: 9 }, (_, j) => `M${-10 + i * 6 + j * 13},${y + 4} v19`).join(" ")} stroke="rgba(60,20,30,0.5)" strokeWidth={1.2} fill="none" />
              </g>
            ))}
            {LUPA_TORY.map((tor, i) => (
              <g key={i}>
                <path d={gladka(tor)} fill="none" stroke={on("tchawki") ? HL : ST.oddech} strokeWidth={i === 0 ? 6 : 5} strokeLinecap="round" />
                <path d={gladka(tor)} fill="none" stroke="#0d0c18" strokeWidth={i === 0 ? 2.6 : 2} strokeLinecap="round" />
              </g>
            ))}
            {LUPA_TORY.flatMap((tor, i) =>
              [0, 1, 2].map((f) => {
                const u = wLupie * 1.5 - i * 0.08 - f * 0.22;
                if (u <= 0) return null;
                const [x, y] = naTrasie(tor, smooth(clamp(u, 0, 1)));
                // u celu tlen przechodzi do komórki: kropka przesuwa się w głąb komórki
                const wglab = clamp((u - 1) / 0.3, 0, 1);
                return <circle key={`${i}-${f}`} cx={x + wglab * (10 + f * 9)} cy={y + wglab * 5} r={3.2} fill={TLEN} />;
              }),
            )}
          </g>
        </g>
      </SvgPart>
      <Tekst x={232} y={410} size={25} color={on("tchawki") ? HL : ST.oddech} weight={600}>
        koniec tchawki
      </Tekst>
      <Tekst x={232} y={442} size={25} color={MIESIEN} weight={600}>
        komórki mięśnia
      </Tekst>
      <g pointerEvents="none">
        <circle cx={240} cy={466} r={4.6} fill={TLEN} />
        <Tekst x={254} y={474} size={25} color={B.text}>
          tlen
        </Tekst>
      </g>
      <Guzik x={232} y={500} w={356} h={70} label={napisGuzika(play.faza, "Wpuść powietrze", "Jeszcze raz")} onClick={play.toggle} fs={26} />
    </SvgStage>
  );
}
