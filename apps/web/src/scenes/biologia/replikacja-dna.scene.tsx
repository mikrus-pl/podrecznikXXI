// zespół: b78
/**
 * Replikacja DNA (2D, SVG) – biologia kl. VIII, lekcja „Replikacja DNA – jak komórka kopiuje instrukcję”.
 * Fragment DNA rozprostowany jak drabina (10 par liter, jak w `dna-i-mutacje`: A–T, G–C, te same kolory liter).
 * Postęp kopiowania przesuwa „widełki” od lewej do prawej: wiązania między literami pękają, stare nici rozchodzą się
 * (jedna w górę, druga w dół), a do każdej starej nici dobudowują się wolne nukleotydy – zawsze komplementarne
 * (naprzeciw A staje T, naprzeciw G – C). Na końcu są dwie jednakowe cząsteczki; każda ma jedną nić starą (biała)
 * i jedną nową (limonka). Przełącznik `blad` wstawia w jednej pozycji nowej nici niewłaściwą literę (różowa
 * obwódka): kopie różnią się wtedy jedną parą – nienaprawiony błąd kopiowania to mutacja.
 * Uproszczenia (nazwane w lekcji): helisa jest rozprostowana, enzymy pominięte, obie nowe nici rosną w tę samą
 * stronę, a prawdziwa cząsteczka ma miliony par.
 *
 * Elementy (id → YAML `parts`): "stara-nic", "nowa-nic", "pary", "nukleotydy", "widelki", "kopie", "blad".
 * Wybranie nowej nici albo kopii przed kopiowaniem ustawia postęp na 100, a wybranie błędu – włącza błąd.
 * Stan (`state` / `controls` / `params`):
 *   postep (0)     – 0…100: ile cząsteczki już skopiowano (slider); przycisk „Kopiuj DNA” odtwarza całość
 *                    (start / pauza / dalej / od nowa, ok. 6 s),
 *   blad   (false) – błąd kopiowania w jednej pozycji nowej nici,
 *   litery (true)  – czy pokazywać litery na niciach.
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { useSyncOnSelect } from "./bariery-ochronne-wspolne";
import { Guzik, Napis, napisGuzika, usePlay } from "./kosc-laboratorium-wspolne";
import { B, clamp, lerp } from "./svg-wspolne";

const W = 600;
const H = 600;
const FT = 23;
const KOLOR: Record<string, string> = { A: "#e6c84f", T: B.violet, G: B.mint, C: B.cyan };
const PARA: Record<string, string> = { A: "T", T: "A", G: "C", C: "G" };
const C_OLD = "#e9e7f2";
const C_NEW = B.accent;

const GORNA = "ATGCCAGTCA".split("");
const DOLNA = GORNA.map((l) => PARA[l]!);
const N = GORNA.length;
const BLAD_I = 6; // pozycja błędu w nowej nici kopii dolnej
const BLAD_LITERA = "A"; // zamiast G naprzeciw C

const X0 = 78;
const DX = 50;
const xOf = (i: number) => X0 + i * DX;

/* wysokości nici: rodzic (przed kopiowaniem) i dwie kopie */
const P_TOP = 214;
const P_BOT = 286;
const K1_OLD = 112; // kopia 1: stara nić górna
const K1_NEW = 184; // kopia 1: nowa nić
const K2_NEW = 316; // kopia 2: nowa nić
const K2_OLD = 388; // kopia 2: stara nić dolna
const HALF = 36; // długość połówki szczebla (od nici do środka pary)

const T_PLAY = 6;

/** Połówka szczebla: nukleotyd przyczepiony do nici na wysokości `y`, skierowany w dół (dir = 1) albo w górę (-1). */
function Nukleotyd({ x, y, dir, litera, nowy, zly, litery, opacity = 1 }: { x: number; y: number; dir: 1 | -1; litera: string; nowy: boolean; zly?: boolean; litery: boolean; opacity?: number }) {
  const c = KOLOR[litera]!;
  const y0 = dir === 1 ? y : y - HALF;
  return (
    <g opacity={opacity}>
      <rect x={x - 13} y={y0} width={26} height={HALF} rx={7} fill={c} fillOpacity={nowy ? 0.35 : 0.22} stroke={zly ? B.pink : c} strokeWidth={zly ? 3.5 : 2} />
      {litery && (
        <text x={x} y={y0 + HALF / 2 + 8} textAnchor="middle" fontSize={FT} fontWeight={700} fill={c} fontFamily="Inter Variable, Inter, system-ui, sans-serif" pointerEvents="none">
          {litera}
        </text>
      )}
    </g>
  );
}

const line = (pts: [number, number][]) => pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

export default function ReplikacjaDNA() {
  const scene = useScene();
  const postepIn = Number(useSceneValue<number>("postep", 0));
  const blad = !!useSceneValue("blad", false);
  const litery = useSceneValue<unknown>("litery", true) !== false;
  const step = scene.step ?? -1;
  const postep = clamp(Number.isFinite(postepIn) ? postepIn : 0, 0, 100) / 100;
  const play = usePlay(`${postep}|${blad}|${step}`, T_PLAY, scene.motion !== 0);
  // wybranie nowej nici albo kopii przy niezaczętym kopiowaniu pokazuje stan końcowy; „błąd” włącza błąd
  useSyncOnSelect((id) => ((id === "nowa-nic" || id === "kopie") && postep === 0 ? { postep: 100 } : id === "blad" && !blad ? { blad: true, postep: 100 } : null));

  const p = play.faza === "idle" ? postep : play.t / T_PLAY;
  // widełki: od lewej krawędzi (p = 0) za prawą (p = 1)
  const forkX = lerp(X0 - 40, xOf(N - 1) + 60, p);
  const q = (i: number) => clamp((forkX - xOf(i)) / 55, 0, 1); // jak daleko rozeszła się para i
  const done = p >= 0.999;
  const any = p > 0.001;

  const yTop = (i: number) => lerp(P_TOP, K1_OLD, q(i));
  const yBot = (i: number) => lerp(P_BOT, K2_OLD, q(i));
  const nowaGotowa = (i: number) => clamp((q(i) - 0.55) / 0.45, 0, 1); // nowy nukleotyd dosuwa się po rozejściu nici

  const nodes: ReactNode[] = [];
  for (let i = 0; i < N; i++) {
    const x = xOf(i);
    const qi = q(i);
    // stare połówki szczebli (zawsze są)
    nodes.push(<Nukleotyd key={`t${i}`} x={x} y={yTop(i)} dir={1} litera={GORNA[i]!} nowy={false} litery={litery} />);
    nodes.push(<Nukleotyd key={`b${i}`} x={x} y={yBot(i)} dir={-1} litera={DOLNA[i]!} nowy={false} litery={litery} />);
    // nowe nukleotydy: kopia 1 dostaje litery dolnej nici, kopia 2 – górnej
    const f = nowaGotowa(i);
    if (f > 0) {
      const zly = blad && i === BLAD_I;
      nodes.push(<Nukleotyd key={`n1${i}`} x={x} y={lerp(K1_NEW + 46, K1_NEW, f)} dir={-1} litera={DOLNA[i]!} nowy litery={litery} opacity={f} />);
      nodes.push(<Nukleotyd key={`n2${i}`} x={x} y={lerp(K2_NEW - 46, K2_NEW, f)} dir={1} litera={zly ? BLAD_LITERA : GORNA[i]!} nowy zly={zly} litery={litery} opacity={f} />);
    }
    // wiązanie w parze rodzica (zanim pęknie)
    if (qi < 0.15) nodes.push(<line key={`w${i}`} x1={x - 8} y1={(P_TOP + P_BOT) / 2} x2={x + 8} y2={(P_TOP + P_BOT) / 2} stroke={B.text} strokeOpacity={0.5 * (1 - qi / 0.15)} strokeWidth={2} />);
  }

  // nici (szkielety): stare – białe, nowe – limonka (tylko tam, gdzie nukleotydy już dołączyły)
  const xs = Array.from({ length: N }, (_, i) => i);
  const end = (i: number) => (i === 0 ? xOf(0) - 28 : i === N - 1 ? xOf(N - 1) + 28 : xOf(i));
  const staraG = line(xs.map((i) => [end(i), yTop(i)]));
  const staraD = line(xs.map((i) => [end(i), yBot(i)]));
  const gotowe = xs.filter((i) => nowaGotowa(i) >= 0.999);
  const nowa1 = gotowe.length ? line(gotowe.map((i) => [end(i), K1_NEW])) : "";
  const nowa2 = gotowe.length ? line(gotowe.map((i) => [end(i), K2_NEW])) : "";

  // wolne nukleotydy czekające przy widełkach (tylko w trakcie kopiowania)
  const wolne: { x: number; y: number; l: string }[] = [];
  if (any && !done) {
    const next = xs.find((i) => nowaGotowa(i) < 0.999) ?? N - 1;
    const kandydaci = [DOLNA[next]!, GORNA[next]!, "G", "T"];
    const pos: [number, number][] = [
      [forkX - 20, 248],
      [forkX - 64, 262],
      [forkX - 108, 244],
      [forkX - 40, 290],
    ];
    pos.forEach(([x, y], k) => {
      if (x > 40) wolne.push({ x, y, l: kandydaci[k]! });
    });
  }

  const status = !any ? "Cząsteczka DNA przed kopiowaniem" : done ? (blad ? "Dwie cząsteczki – różnią się jedną parą" : "Dwie jednakowe cząsteczki DNA") : "Nici się rozchodzą i dostają nowe pary";
  const sel = scene.active ?? scene.focus;

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Replikacja DNA. ${status}. Stara nić: ${GORNA.join("")}, druga stara nić: ${DOLNA.join("")}.`}>
      <Napis x={20} y={40} size={FT + 2} weight={700} color={done && blad ? B.pink : B.text}>
        {status}
      </Napis>
      <Napis x={20} y={70} size={FT - 2} color={B.dim}>
        {done ? "każda cząsteczka: jedna nić stara, jedna nowa" : "naprzeciw A zawsze T, naprzeciw G zawsze C"}
      </Napis>

      {/* ramki kopii po zakończeniu */}
      <SvgPart id="kopie" anchor={[W - 26, (K1_OLD + K1_NEW) / 2]}>
        {(done || sel === "kopie") &&
          [
            [K1_OLD - 12, K1_NEW + 12],
            [K2_NEW - 12, K2_OLD + 12],
          ].map(([a, b], k) => <rect key={k} x={X0 - 44} y={a} width={xOf(N - 1) - X0 + 88} height={b! - a!} rx={16} fill="none" stroke={B.line} strokeWidth={2} strokeDasharray="6 6" />)}
      </SvgPart>

      <SvgPart id="stara-nic" anchor={[X0 - 50, yTop(0)]}>
        <polyline points={staraG} fill="none" stroke={C_OLD} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
        <polyline points={staraD} fill="none" stroke={C_OLD} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
      </SvgPart>

      <SvgPart id="nowa-nic" anchor={[X0 - 50, K2_NEW]}>
        {nowa1 && <polyline points={nowa1} fill="none" stroke={C_NEW} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />}
        {nowa2 && <polyline points={nowa2} fill="none" stroke={C_NEW} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />}
      </SvgPart>

      <SvgPart id="pary" anchor={[xOf(N - 1) + 42, any ? K2_OLD - HALF : P_BOT - HALF]}>
        {nodes}
      </SvgPart>

      <SvgPart id="nukleotydy" anchor={[Math.max(40, forkX - 64), 312]}>
        {wolne.map((n, k) => (
          <g key={k} transform={`rotate(${k % 2 ? -18 : 14} ${n.x} ${n.y})`}>
            <Nukleotyd x={n.x} y={n.y - HALF / 2} dir={1} litera={n.l} nowy litery={litery} opacity={0.8} />
          </g>
        ))}
      </SvgPart>

      <SvgPart id="widelki" anchor={[clamp(forkX + 30, 60, W - 30), P_TOP - 44]}>
        {any && !done && <path d={`M${forkX + 6} ${P_TOP - 18} L${forkX + 6} ${P_BOT + 18}`} stroke={B.sun} strokeWidth={2.5} strokeDasharray="5 5" />}
      </SvgPart>

      <SvgPart id="blad" anchor={[xOf(BLAD_I) - 84, K2_OLD + 38]}>
        {blad && nowaGotowa(BLAD_I) > 0.5 && (
          <Napis x={xOf(BLAD_I) - 58} y={K2_OLD + 46} size={FT - 2} color={B.pink}>
            A naprzeciw C – zła para
          </Napis>
        )}
      </SvgPart>

      {/* legenda i przycisk */}
      <g pointerEvents="none">
        <line x1={24} y1={488} x2={60} y2={488} stroke={C_OLD} strokeWidth={6} strokeLinecap="round" />
        <Napis x={70} y={496} size={FT - 2}>
          stara nić
        </Napis>
        <line x1={24} y1={524} x2={60} y2={524} stroke={C_NEW} strokeWidth={6} strokeLinecap="round" />
        <Napis x={70} y={532} size={FT - 2}>
          nowa nić
        </Napis>
      </g>
      <Guzik x={330} y={478} w={250} h={58} fs={FT} label={napisGuzika(play.faza, "Kopiuj DNA", "Kopiuj od nowa")} onClick={play.toggle} />
    </SvgStage>
  );
}
