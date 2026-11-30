/**
 * Geometria do sceny `cis-tluszcze-i-micele-mydla` (czyste funkcje, bez Reacta i bez three.js) – zespół: C3.
 *
 * Łańcuch kwasu tłuszczowego o 18 atomach węgla rysujemy „żółwiem”: wiązania długości `L`, kąt między kolejnymi
 * wiązaniami 120° (zygzak ±30° wokół osi łańcucha). W łańcuchu nasyconym zygzak biegnie prosto. Przy wiązaniu
 * podwójnym C9=C10 w konfiguracji cis oba dalsze odcinki łańcucha leżą po tej samej stronie wiązania, więc następne
 * wiązanie skręca w tę samą stronę co poprzednie i oś łańcucha zgina się o 60° – to „kolanko”. Parametr `c`
 * (0 – nasycony, 1 – cis) pozwala płynnie przejść między kształtami (uwodornienie prostuje łańcuch).
 *
 * `upakuj` układa cząsteczki po kolei, każdą najwyżej, jak się da, bez zbliżania się do już ułożonych na mniej niż `D`
 * (grubość łańcucha z atomami wodoru – umowna). `styki` liczy atomy węgla, które mają w zasięgu sąsiednią cząsteczkę.
 */

export type Pkt = [number, number];
export interface Poza {
  x: number;
  y: number;
  rot: number;
}
export interface Spec {
  x: number;
  rot: number;
  z: 1 | -1;
}

export const L = 17;
export const N_C = 18;
const rad = (d: number) => (d * Math.PI) / 180;

/** 18 atomów węgla (C1 – przy grupie karboksylowej) w układzie własnym, wyśrodkowane; `z` – w którą stronę kolanko. */
export function lancuch(c: number, z: 1 | -1): Pkt[] {
  const pts: Pkt[] = [[0, 0]];
  for (let k = 1; k < N_C; k++) {
    let kat: number;
    if (k <= 9) kat = (k % 2 === 1 ? 30 : -30) * z;
    else kat = (k % 2 === 0 ? -30 + 120 * c : 30) * z;
    const [px, py] = pts[k - 1]!;
    pts.push([px + L * Math.cos(rad(kat)), py + L * Math.sin(rad(kat))]);
  }
  const sx = pts.reduce((s, p) => s + p[0], 0) / N_C;
  const sy = pts.reduce((s, p) => s + p[1], 0) / N_C;
  return pts.map(([x, y]) => [x - sx, y - sy]);
}

/** Atomy węgla cząsteczki w układzie sceny. */
export function wSwiecie(lok: Pkt[], p: Poza): Pkt[] {
  const co = Math.cos(rad(p.rot));
  const si = Math.sin(rad(p.rot));
  return lok.map(([x, y]) => [p.x + x * co - y * si, p.y + x * si + y * co]);
}

/** Atomy i środki wiązań – gęstsze punkty do sprawdzania odległości. */
function gesto(pts: Pkt[]): Pkt[] {
  const out: Pkt[] = [];
  pts.forEach((p, i) => {
    out.push(p);
    const q = pts[i + 1];
    if (q) out.push([(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]);
  });
  return out;
}

const minOdl = (a: Pkt[], b: Pkt[]) => {
  let m = Infinity;
  for (const p of a) for (const q of b) m = Math.min(m, Math.hypot(p[0] - q[0], p[1] - q[1]));
  return m;
};

/** Układa cząsteczki od góry (`y0`) – każdą najwyżej, jak się da, w odległości co najmniej `D` od poprzednich. */
export function upakuj(c: number, spec: Spec[], D: number, y0: number): Poza[] {
  const ulozone: Pkt[][] = [];
  return spec.map((s) => {
    const lok = lancuch(c, s.z);
    const gora = Math.min(...wSwiecie(lok, { x: 0, y: 0, rot: s.rot }).map((p) => p[1]));
    let y = y0 - gora;
    for (let i = 0; i < 400; i++, y += 2) {
      const g = gesto(wSwiecie(lok, { x: s.x, y, rot: s.rot }));
      if (ulozone.every((u) => minOdl(g, u) >= D)) {
        ulozone.push(g);
        break;
      }
    }
    return { x: s.x, y, rot: s.rot };
  });
}

/** Ile atomów węgla ma w zasięgu `R` inną cząsteczkę (miara powierzchni styku w modelu). */
export function styki(czasteczki: Pkt[][], R: number): number {
  const g = czasteczki.map(gesto);
  let n = 0;
  czasteczki.forEach((m, i) => {
    for (const p of m) {
      if (g.some((u, j) => j !== i && u.some((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) <= R))) n++;
    }
  });
  return n;
}

/**
 * Układy pięciu cząsteczek. Ciało stałe: cząsteczki ułożone najciaśniej. Ciecz: ruch cieplny przekrzywia je i rozsuwa
 * (większy odstęp `D_CIECZ`). Łańcuchy z kolankiem leżą w różnych kierunkach – jak połamane zapałki w pudełku
 * (układ wybrany tak, żeby mieścił się w kadrze; liczba styków wynika z geometrii, nie jest wpisana ręcznie).
 * `uwod…` – te same cząsteczki po uwodornieniu: proste, więc znów układają się równolegle.
 */
const CIS: Spec[] = [
  { x: 399, rot: 175, z: -1 },
  { x: 432, rot: 171, z: -1 },
  { x: 152, rot: 168, z: 1 },
  { x: 471, rot: -9, z: -1 },
  { x: 186, rot: 202, z: -1 },
];
const PROSTE: Spec[] = [0, 1, 2, 3, 4].map(() => ({ x: 300, rot: 0, z: 1 }));
const UWOD: Spec[] = CIS.map((q) => ({ x: 300, rot: q.rot < 90 ? 0 : 180, z: q.z }));
const drgnij = (spec: Spec[], dx: number[], dr: number[]): Spec[] => spec.map((q, i) => ({ x: q.x + dx[i]!, rot: q.rot + dr[i]!, z: q.z }));
const DX = [-12, 10, -5, 12, -8];
const DR = [-2.5, 2, 3, -3, 1.5];

export const SPEC = {
  prosteStale: PROSTE,
  prosteCiecz: drgnij(PROSTE, DX, DR),
  cisStale: CIS,
  cisCiecz: drgnij(CIS, [-8, 10, -6, 8, -10], [6, -7, 5, -6, 7]),
  uwodStale: UWOD,
  uwodCiecz: drgnij(UWOD, DX, DR),
};
/** najmniejszy odstęp osi łańcuchów w ciele stałym i w cieczy; zasięg, w którym liczymy styk */
export const D_STALE = 25;
export const D_CIECZ = 29;
export const R_STYK = 34;
