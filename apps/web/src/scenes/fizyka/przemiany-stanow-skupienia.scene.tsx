/**
 * Mapa sześciu przemian stanów skupienia (SVG, bez three.js). zespół: F7 – fizyka kl. VII SP, lekcje „Parowanie,
 * wrzenie, skraplanie, sublimacja i resublimacja” oraz „Powtórka: zjawiska cieplne”.
 *
 * Co widać: trzy okna z cząsteczkami tej samej substancji – ciało stałe (cząsteczki w sieci, drgają w miejscu),
 * ciecz (blisko siebie, bez porządku) i gaz (daleko od siebie, szybki lot). Między oknami sześć strzałek:
 *   górą, w prawo – ku większej swobodzie cząsteczek: topnienie, parowanie i wrzenie, sublimacja (substancja POBIERA ciepło),
 *   dołem, w lewo – z powrotem ku porządkowi: skraplanie, krzepnięcie, resublimacja (substancja ODDAJE ciepło).
 * Wybraną przemianę (`przemiana` albo kliknięta strzałka) scena pogrubia, podpisuje i puszcza po niej trzy cząsteczki.
 * `cieplo: false` – strzałki bez barw i bez podpisów o cieple; `nazwy: false` – strzałki bez nazw (obie opcje do
 * pytań „przypomnij → sprawdź”; nazwa wybranej przemiany jest widoczna zawsze).
 *
 * Elementy (id → YAML `parts`): "stale", "ciecz", "gaz", "topnienie", "krzepniecie", "parowanie", "skraplanie",
 *   "sublimacja", "resublimacja".
 * Stan (`params` / `state` / `controls`): przemiana ("" | id jednej z sześciu przemian), cieplo (bool, domyślnie true),
 *   nazwy (bool, domyślnie true).
 * Ruch: krótko (4 s) po każdej zmianie, potem rysunek stoi.
 */
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT } from "./svg-wspolne";
import { Napis } from "./cisnienie-wspolne";
import { reflect, useAnimTime, useBurst } from "./krzywa-grzania-wspolne";
import { Czast, usePlansza } from "./konwekcja-prady-wspolne";

const PRZEMIANY = [
  { id: "topnienie", nazwa: "topnienie", z: 0, na: 1, pobiera: true },
  { id: "parowanie", nazwa: "parowanie i wrzenie", z: 1, na: 2, pobiera: true },
  { id: "sublimacja", nazwa: "sublimacja", z: 0, na: 2, pobiera: true },
  { id: "krzepniecie", nazwa: "krzepnięcie", z: 1, na: 0, pobiera: false },
  { id: "skraplanie", nazwa: "skraplanie", z: 2, na: 1, pobiera: false },
  { id: "resublimacja", nazwa: "resublimacja", z: 2, na: 0, pobiera: false },
] as const;
const STANY = [
  { id: "stale", nazwa: "ciało stałe" },
  { id: "ciecz", nazwa: "ciecz" },
  { id: "gaz", nazwa: "gaz" },
] as const;

/** ułożenie cząsteczek w oknie (współrzędne 0…1) */
const SIEC = [0, 1, 2].flatMap((j) => [0, 1, 2].map((i) => ({ x: 0.26 + i * 0.24, y: 0.2 + j * 0.3 })));
const CIECZ = [
  { x: 0.2, y: 0.52 },
  { x: 0.41, y: 0.44 },
  { x: 0.63, y: 0.5 },
  { x: 0.83, y: 0.43 },
  { x: 0.14, y: 0.8 },
  { x: 0.34, y: 0.76 },
  { x: 0.55, y: 0.82 },
  { x: 0.76, y: 0.74 },
];
const GAZ = [
  { x: 0.2, y: 0.25, vx: 0.9, vy: 0.5 },
  { x: 0.7, y: 0.55, vx: -0.6, vy: 0.8 },
  { x: 0.4, y: 0.85, vx: 0.7, vy: -0.7 },
];

export default function PrzemianyStanowSkupienia() {
  const scene = useScene();
  const { ref, W, H, fsS, waski } = usePlansza(430, 640);
  const zeStanu = String(useSceneValue("przemiana", ""));
  const cieplo = useSceneValue<unknown>("cieplo", true) !== false;
  const nazwy = useSceneValue<unknown>("nazwy", true) !== false;
  const kliknieta = PRZEMIANY.find((p) => p.id === scene.active)?.id;
  const wyb = kliknieta ?? (PRZEMIANY.some((p) => p.id === zeStanu) ? zeStanu : "");
  const ruch = scene.motion > 0;
  const burst = useBurst(`${wyb}|${cieplo}|${scene.step}`, 4, ruch);
  const t = useAnimTime(burst && ruch);

  /* ── geometria ── */
  const odstep = waski ? 24 : 40;
  const bw = Math.min(150, (W - 28 - 2 * odstep) / 3);
  const x0 = (W - 3 * bw - 2 * odstep) / 2;
  const bx = [0, 1, 2].map((i) => x0 + i * (bw + odstep));
  const cx = bx.map((x) => x + bw / 2);
  const yT = 176;
  const bh = 110;
  const yD = yT + bh;
  const hOkna = bh - fsS - 14;

  const luk = (p: (typeof PRZEMIANY)[number]) => {
    const daleka = Math.abs(p.z - p.na) === 2;
    const wys = daleka ? 132 : 32;
    const dx = bw * (daleka ? -0.22 : 0.22);
    const kier = p.pobiera ? 1 : -1; // górą w prawo, dołem w lewo
    const y = p.pobiera ? yT - 4 : yD + 4;
    const A = { x: cx[p.z]! + kier * dx, y };
    const B = { x: cx[p.na]! - kier * dx, y };
    const C = { x: (A.x + B.x) / 2, y: y - (p.pobiera ? 1 : -1) * 2 * wys };
    const naLuku = (u: number) => ({ x: (1 - u) ** 2 * A.x + 2 * u * (1 - u) * C.x + u * u * B.x, y: (1 - u) ** 2 * A.y + 2 * u * (1 - u) * C.y + u * u * B.y });
    const szczyt = y - (p.pobiera ? 1 : -1) * wys;
    return { A, B, C, naLuku, szczyt, daleka };
  };

  const okno = (i: number) => {
    const x = bx[i]! + 8;
    const y = yT + 8;
    const w = bw - 16;
    const h = hOkna - 8;
    const r = Math.min(7.5, w * 0.075);
    if (i === 0) {
      const P = SIEC.map((s, k) => ({ x: x + s.x * w + 1.3 * Math.sin(9 * t + k), y: y + s.y * h + 1.3 * Math.cos(8 * t + 2 * k) }));
      return (
        <g pointerEvents="none">
          {P.map((p, k) => (
            <g key={k}>
              {k % 3 < 2 && <line x1={p.x} y1={p.y} x2={P[k + 1]!.x} y2={P[k + 1]!.y} stroke={F.muted} strokeWidth={1.6} />}
              {k < 6 && <line x1={p.x} y1={p.y} x2={P[k + 3]!.x} y2={P[k + 3]!.y} stroke={F.muted} strokeWidth={1.6} />}
            </g>
          ))}
          {P.map((p, k) => (
            <Czast key={k} x={p.x} y={p.y} r={r} />
          ))}
        </g>
      );
    }
    if (i === 1)
      return (
        <g pointerEvents="none">
          {CIECZ.map((s, k) => (
            <Czast key={k} x={x + s.x * w + 3.2 * Math.sin(2.1 * t + k * 1.7)} y={y + s.y * h + 2.6 * Math.cos(1.7 * t + k * 2.3)} r={r} />
          ))}
        </g>
      );
    return (
      <g pointerEvents="none">
        {GAZ.map((s, k) => {
          const X = (tt: number) => reflect(x + r + s.x * (w - 2 * r), s.vx * 46, tt, x + r, x + w - r);
          const Y = (tt: number) => reflect(y + r + s.y * (h - 2 * r), s.vy * 46, tt, y + r, y + h - r);
          return (
            <g key={k}>
              <line x1={X(t - 0.28)} y1={Y(t - 0.28)} x2={X(t)} y2={Y(t)} stroke={F.minus} strokeOpacity={0.5} strokeWidth={2.4} strokeLinecap="round" />
              <Czast x={X(t)} y={Y(t)} r={r} />
            </g>
          );
        })}
      </g>
    );
  };

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Mapa sześciu przemian stanów skupienia: topnienie, krzepnięcie, parowanie i wrzenie, skraplanie, sublimacja, resublimacja">
      <g fontFamily={FONT}>
        {cieplo && (
          <g>
            <Napis x={14} y={24} s="→ w prawo: substancja pobiera ciepło" fs={fsS} c={F.hot} w={600} />
            <Napis x={W - 14} y={H - 10} s="← w lewo: substancja oddaje ciepło" fs={fsS} c={F.cold} w={600} a="end" />
          </g>
        )}

        {STANY.map((s, i) => {
          const udzial = PRZEMIANY.some((p) => p.id === wyb && (p.z === i || p.na === i));
          return (
            <SvgPart key={s.id} id={s.id} anchor={[bx[i]! + bw / 2, yT + bh / 2]}>
              <rect x={bx[i]} y={yT} width={bw} height={bh} rx={12} fill={F.panel} stroke={udzial ? F.accent : F.line} strokeWidth={udzial ? 2.2 : 1.2} />
              {okno(i)}
              <Napis x={cx[i]!} y={yD - 10} s={s.nazwa} fs={fsS} w={600} a="middle" />
            </SvgPart>
          );
        })}

        {PRZEMIANY.map((p) => {
          const g = luk(p);
          const on = wyb === p.id;
          const kol = cieplo ? (p.pobiera ? F.hot : F.cold) : F.metal;
          const d = `M${g.A.x.toFixed(1)},${g.A.y.toFixed(1)} Q${g.C.x.toFixed(1)},${g.C.y.toFixed(1)} ${g.B.x.toFixed(1)},${g.B.y.toFixed(1)}`;
          const tx = g.B.x - g.C.x;
          const ty = g.B.y - g.C.y;
          const tl = Math.hypot(tx, ty) || 1;
          const ux = tx / tl;
          const uy = ty / tl;
          const s = on ? 1.35 : 1;
          const grot = `M${g.B.x + ux * 2},${g.B.y + uy * 2} L${g.B.x - ux * 13 * s - uy * 7 * s},${g.B.y - uy * 13 * s + ux * 7 * s} L${g.B.x - ux * 13 * s + uy * 7 * s},${g.B.y - uy * 13 * s - ux * 7 * s} Z`;
          // podpis: nad łukiem (u góry) albo pod nim (u dołu); łuki sublimacji i resublimacji mają podpis w środku
          const gora = p.pobiera;
          const dwa = on && cieplo;
          let y1: number;
          // na wąskiej planszy długa nazwa nad krótkim łukiem nachodziłaby na sąsiednią – dzielimy ją na dwa wiersze
          const linie = waski && p.id === "parowanie" ? ["parowanie", "i wrzenie"] : [p.nazwa];
          // (dolny łuk resublimacji wznosi się ku końcom – dwa wiersze muszą stać wyżej, żeby nie wejść na łuk)
          if (g.daleka) y1 = gora ? g.szczyt + 24 : g.szczyt - (dwa ? 16 + fsS * 2.15 : 14);
          // nad krótkim łukiem ostatni wiersz (nazwa albo „pobiera ciepło”) stoi tuż nad łukiem, reszta wyżej
          else y1 = gora ? g.szczyt - 9 - (linie.length - (dwa ? 0 : 1)) * fsS * 1.15 : g.szczyt + 21;
          const xm = (g.A.x + g.B.x) / 2;
          return (
            <SvgPart key={p.id} id={p.id}>
              <path d={d} fill="none" stroke={F.ink} strokeOpacity={0} strokeWidth={24} pointerEvents="stroke" />
              <path d={d} fill="none" stroke={kol} strokeOpacity={on || !wyb ? 1 : 0.55} strokeWidth={on ? 5.5 : 3} strokeLinecap="round" pointerEvents="none" />
              <path d={grot} fill={kol} fillOpacity={on || !wyb ? 1 : 0.55} pointerEvents="none" />
              {on && [0.2, 0.5, 0.8].map((f) => {
                const q = g.naLuku((f + t * 0.3) % 1);
                return <Czast key={f} x={q.x} y={q.y} r={5.5} />;
              })}
              {(nazwy || on) &&
                linie.map((l, k) => <Napis key={l} x={xm} y={y1 + k * fsS * 1.15} s={l} fs={fsS} c={on ? F.accent : F.text} w={on ? 700 : 500} a="middle" halo />)}
              {dwa && <Napis x={xm} y={y1 + linie.length * fsS * 1.15} s={p.pobiera ? "pobiera ciepło" : "oddaje ciepło"} fs={fsS - 1} c={kol} w={600} a="middle" halo />}
            </SvgPart>
          );
        })}
      </g>
    </SvgStage>
  );
}
