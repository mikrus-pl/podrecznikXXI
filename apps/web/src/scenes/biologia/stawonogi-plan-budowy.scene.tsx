/**
 * Plan budowy stawonoga (2D, SVG) – trzy zwierzęta widziane z góry, głowa po lewej: rak szlachetny (skorupiak),
 * krzyżak ogrodowy (pajęczak) i pszczoła miodna (owad). Pod rysunkiem – podpisane odcinki ciała i cztery liczniki:
 * części ciała, pary odnóży krocznych, pary czułków, pary skrzydeł. Liczby są liczone z tych samych list, z których
 * powstaje rysunek (`stawonogi-plan-budowy-wspolne.tsx`), więc uczeń może je policzyć na rysunku co do sztuki:
 *   rak:     2 części (głowotułów + odwłok), 5 par odnóży (1. para to szczypce), 2 pary czułków, 0 skrzydeł,
 *   pająk:   2 części (głowotułów + odwłok), 4 pary odnóży, 0 czułków (z przodu nogogłaszczki i szczękoczułki), 0 skrzydeł,
 *   owad:    3 części (głowa + tułów + odwłok), 3 pary odnóży na tułowiu, 1 para czułków, 2 pary skrzydeł.
 * Kliknięcie elementu albo licznika wyróżnia ten element limonką i numeruje pary na rysunku.
 * Narządy oddechowe są narysowane „jak na prześwietleniu” (przerywany kontur w obrysie ciała).
 * Uproszczenia: krótkie czułki raka są w rzeczywistości rozwidlone; odnóża odwłokowe raka i narządy gębowe
 * pszczoły (od spodu) nie są pokazane; płucotchawki pająka leżą po brzusznej stronie odwłoka.
 *
 * Elementy (id → YAML `parts`):
 *   wspólne: "cialo" (odcinki ciała), "odnoza" (odnóża kroczne), "czulki", "skrzydla", "oddychanie"
 *            (rak – skrzela, pająk – płucotchawki, owad – przetchlinki z początkiem tchawek),
 *   rak:     "pletwa-ogonowa",
 *   pająk:   "nogoglaszczki", "szczekoczulki", "kadziolki",
 *   owad:    "oczy" (oczy złożone).
 *   Wybranie elementu, który ma tylko jedno zwierzę, samo przełącza rysunek na to zwierzę.
 * Stan (`controls` / `state` / `params`):
 *   zwierze ("rak") – "rak" | "pajak" | "owad",
 *   liczby  (true)  – false: liczniki pokazują „?”, znikają numery par, podpisy odcinków ciała i nazwa gromady (pytanie w powtórce);
 *                     w osadzeniu warto dać przełącznik `{ id: liczby, type: toggle }` – uczeń sam odsłania liczby.
 *
 * zespół: B6b
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, partLook, useScene, useSceneValue } from "../kit";
import { B, FONT } from "./svg-wspolne";
import { HL, ZWIERZETA, type Pt, type ZwierzeId } from "./stawonogi-plan-budowy-wspolne";

const W = 600;
/** pole rysunku zwierzęcia */
const POLE = { x0: 12, x1: 588, y0: 46, y1: 402 };
const LINIJKA_Y = 422;
const KAFEL_Y = 468;
const KAFEL_H = 124;

/** element, który ma tylko jedno zwierzę → to zwierzę */
const TYLKO: Record<string, ZwierzeId> = {
  "pletwa-ogonowa": "rak",
  nogoglaszczki: "pajak",
  szczekoczulki: "pajak",
  kadziolki: "pajak",
  oczy: "owad",
  skrzydla: "owad",
};

function Tekst({
  x,
  y,
  children,
  size = 23,
  color = B.text,
  weight = 400,
  anchor = "start",
}: {
  x: number;
  y: number;
  children: ReactNode;
  size?: number;
  color?: string;
  weight?: number;
  anchor?: "start" | "middle" | "end";
}) {
  return (
    <text x={x} y={y} fontSize={size} fill={color} fontWeight={weight} textAnchor={anchor} fontFamily={FONT} pointerEvents="none">
      {children}
    </text>
  );
}

/** Numer pary przy końcu odnóża, czułka albo skrzydła. */
function Numer({ p, n }: { p: Pt; n: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={p[0]} cy={p[1]} r={14} fill="#12111c" stroke={HL} strokeWidth={1.6} />
      <text x={p[0]} y={p[1] + 7.5} fontSize={21} fontWeight={700} fill={HL} textAnchor="middle" fontFamily={FONT}>
        {n}
      </text>
    </g>
  );
}

export default function StawonogiPlanBudowy() {
  const scene = useScene();
  const raw = String(useSceneValue<string>("zwierze", "rak"));
  const liczby = useSceneValue<boolean>("liczby", true) !== false;

  const wybrany = scene.active ?? scene.focus;
  let id: ZwierzeId = raw === "pajak" || raw === "owad" ? raw : "rak";
  if (wybrany && TYLKO[wybrany]) id = TYLKO[wybrany]!;
  const M = ZWIERZETA[id];

  const on = (cz: string) => partLook(scene, cz).active;

  // skala i położenie rysunku w polu
  const [rx0, ry0, rx1, ry1] = M.ramka;
  const s = Math.min((POLE.x1 - POLE.x0) / (rx1 - rx0), (POLE.y1 - POLE.y0) / (ry1 - ry0));
  const ox = (POLE.x0 + POLE.x1) / 2 - (s * (rx0 + rx1)) / 2;
  const oy = (POLE.y0 + POLE.y1) / 2 - (s * (ry0 + ry1)) / 2;
  const naPlansze = (p: Pt): Pt => [ox + s * p[0], oy + s * p[1]];

  const liczniki = [
    { id: "cialo", n: M.czesci.length, linie: ["części", "ciała"] as const },
    { id: "odnoza", n: M.odnoza.length, linie: ["pary", "odnóży"] as const },
    { id: "czulki", n: M.czulki.length, linie: ["pary", "czułków"] as const },
    { id: "skrzydla", n: M.skrzydla.length, linie: ["pary", "skrzydeł"] as const },
  ];

  const numery: { p: Pt; n: number }[] = [];
  if (liczby) {
    for (const klucz of ["odnoza", "czulki", "skrzydla"] as const) {
      if (on(klucz)) M.numery[klucz].forEach((p, i) => numery.push({ p: naPlansze(p), n: i + 1 }));
    }
  }

  const cialoOn = on("cialo");
  const granice = M.czesci.slice(1).map((c) => ox + s * c.x0);
  const lewy = ox + s * M.czesci[0]!.x0;
  const prawy = ox + s * M.czesci[M.czesci.length - 1]!.x1;
  const kolLinijki = cialoOn ? HL : B.dim;

  const opis =
    `${M.nazwa}${liczby ? ` (${M.grupa})` : ""} z góry. ` +
    (liczby
      ? `Części ciała: ${M.czesci.length} (${M.czesci.map((c) => c.nazwa).join(", ")}). Pary odnóży krocznych: ${M.odnoza.length}. Pary czułków: ${M.czulki.length}. Pary skrzydeł: ${M.skrzydla.length}.`
      : "Policz części ciała, pary odnóży, pary czułków i pary skrzydeł.");

  const Rys = M.Rys;

  return (
    <SvgStage viewBox={`0 0 ${W} 600`} role="img" aria-label={opis}>
      <Tekst x={16} y={32} size={27} weight={700}>
        {M.nazwa}
        {/* nazwa gromady zdradzałaby odpowiedź, gdy liczby są zakryte */}
        {liczby && <tspan fill={B.muted} fontWeight={400}>{` · ${M.grupa}`}</tspan>}
      </Tekst>

      <g transform={`translate(${ox} ${oy}) scale(${s})`}>
        <Rys on={on} k={1 / s} czesc={(cz, dzieci) => <SvgPart key={cz} id={cz}>{dzieci}</SvgPart>} />
      </g>

      {numery.map((nr, i) => (
        <Numer key={i} p={nr.p} n={nr.n} />
      ))}

      {/* odcinki ciała: linijka pod rysunkiem, granice odcinków przedłużone na rysunek */}
      {liczby && (
        <SvgPart id="cialo">
          <rect x={lewy - 6} y={LINIJKA_Y - 12} width={prawy - lewy + 12} height={46} fill="#000" fillOpacity={0} />
          <path
            d={`M${lewy},${LINIJKA_Y - 7} V${LINIJKA_Y} H${prawy} V${LINIJKA_Y - 7} ` + granice.map((g) => `M${g},${LINIJKA_Y - 7} V${LINIJKA_Y + 7}`).join(" ")}
            fill="none"
            stroke={kolLinijki}
            strokeWidth={cialoOn ? 2.4 : 1.6}
            strokeLinecap="round"
          />
          {cialoOn && granice.map((g, i) => <path key={i} d={`M${g},${LINIJKA_Y - 10} V${oy - 62}`} stroke={HL} strokeWidth={1.6} strokeDasharray="5 5" fill="none" />)}
          {M.czesci.map((c, i) => {
            const a = ox + s * c.x0;
            const b = ox + s * c.x1;
            const ost = i === M.czesci.length - 1;
            // skrajne podpisy przylegają do granicy (krótki odcinek nie pomieści nazwy), środkowe – na środku
            const x = i === 0 ? b - 9 : ost ? a + 9 : (a + b) / 2;
            return (
              <Tekst key={c.nazwa} x={x} y={LINIJKA_Y + 30} size={26} weight={cialoOn ? 700 : 500} color={cialoOn ? HL : B.muted} anchor={i === 0 ? "end" : ost ? "start" : "middle"}>
                {c.nazwa}
              </Tekst>
            );
          })}
        </SvgPart>
      )}

      {/* liczniki – każdy jest przyciskiem: wyróżnia swój element na rysunku */}
      {liczniki.map((l, i) => {
        const w = 139;
        const x = 9 + i * (w + 9);
        const a = on(l.id);
        const puste = liczby && l.n === 0;
        const kol = a ? HL : puste ? B.dim : B.text;
        return (
          <g
            key={l.id}
            role="button"
            tabIndex={0}
            aria-label={`${l.linie.join(" ")}: ${liczby ? l.n : "policz na rysunku"}`}
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              scene.setActive(scene.active === l.id ? null : l.id);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                scene.setActive(scene.active === l.id ? null : l.id);
              }
            }}
          >
            <rect x={x} y={KAFEL_Y} width={w} height={KAFEL_H} rx={14} fill={a ? HL : "#ffffff"} fillOpacity={a ? 0.1 : 0.045} stroke={a ? HL : B.line} strokeWidth={a ? 2.2 : 1.4} />
            <text x={x + w / 2} y={KAFEL_Y + 50} fontSize={48} fontWeight={700} fill={kol} textAnchor="middle" fontFamily={FONT} pointerEvents="none">
              {liczby ? l.n : "?"}
            </text>
            <Tekst x={x + w / 2} y={KAFEL_Y + 82} size={25} color={a ? HL : B.muted} anchor="middle">
              {l.linie[0]}
            </Tekst>
            <Tekst x={x + w / 2} y={KAFEL_Y + 110} size={25} color={a ? HL : B.muted} anchor="middle">
              {l.linie[1]}
            </Tekst>
          </g>
        );
      })}
    </SvgStage>
  );
}
