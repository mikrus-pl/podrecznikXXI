/**
 * Model doświadczenia Rutherforda dla sceny `chemia/ewolucja-modeli-atomu` – czyste funkcje, bez Reacta i three.js.
 *
 * Cząstka α (ładunek dodatni) nadlatuje z lewej z parametrem zderzenia `b` (odległość toru od osi przechodzącej
 * przez środek atomu) i jest odpychana siłą kulombowską:
 *   - cel "jadro"   – cały ładunek dodatni w punkcie: a = k / r² (rozpraszanie Rutherforda, tg(θ/2) = d / 2b,
 *                     gdzie d = 2k to najmniejsza odległość przy zderzeniu czołowym),
 *   - cel "thomson" – ten sam ładunek rozłożony równomiernie w kuli o promieniu R: wewnątrz a = k·r / R³,
 *                     na zewnątrz k / r² (elektronów nie liczymy – są ok. 7000 razy lżejsze od cząstki α).
 * Jednostki umowne: długość w pikselach rysunku, prędkość początkowa 1, masa 1.
 *
 * Parametry zderzenia losujemy tak jak w prawdziwej wiązce padającej na atom: równomiernie po polu przekroju
 * (b = R·√u), warstwowo (u = (i + 0,5)/N) – dzięki temu rozkład kątów jest dokładnie taki, jak wynika z modelu,
 * i taki sam przy każdym wczytaniu. Tor rysujemy w płaszczyźnie przechodzącej przez jądro.
 */

export type Cel = "thomson" | "jadro";

export interface Tor {
  /** próbki toru co `KROK_PROBKI` jednostek czasu: x0, y0, x1, y1, … (środek atomu = 0, 0) */
  pts: Float32Array;
  /** liczba próbek */
  n: number;
  /** kąt odchylenia w stopniach (0 = prosto, 180 = dokładnie wstecz) */
  kat: number;
  /** 0 – prawie prosto (< 10°), 1 – odchylona (10–90°), 2 – odbita wstecz (> 90°) */
  klasa: 0 | 1 | 2;
}

export const KROK_PROBKI = 4;

function losowa(seed: number) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** Jeden tor: całkowanie metodą „żabiego skoku”, gęściej w pobliżu środka. */
export function tor(cel: Cel, b: number, R: number, Rs: number, d: number): Tor {
  const k = d / 2;
  let x = -(Rs + 30);
  let y = b;
  let vx = 1;
  let vy = 0;
  const acc = (px: number, py: number): [number, number] => {
    const r2 = px * px + py * py;
    const r = Math.sqrt(r2) || 1e-6;
    const a = cel === "thomson" && r < R ? (k * r) / (R * R * R) : k / r2;
    return [(a * px) / r, (a * py) / r];
  };
  const pts: number[] = [x, y];
  let t = 0;
  let nast = KROK_PROBKI;
  let [ax, ay] = acc(x, y);
  for (let i = 0; i < 60000; i++) {
    const r = Math.hypot(x, y);
    const dt = r < 25 ? 0.05 : 0.5;
    vx += (ax * dt) / 2;
    vy += (ay * dt) / 2;
    x += vx * dt;
    y += vy * dt;
    [ax, ay] = acc(x, y);
    vx += (ax * dt) / 2;
    vy += (ay * dt) / 2;
    t += dt;
    const wyszla = x * x + y * y >= Rs * Rs && x * vx + y * vy > 0;
    if (t >= nast || wyszla) {
      pts.push(x, y);
      nast += KROK_PROBKI;
    }
    if (wyszla) break;
  }
  const kat = Math.abs((Math.atan2(vy, vx) * 180) / Math.PI);
  return { pts: Float32Array.from(pts), n: pts.length / 2, kat, klasa: kat > 90 ? 2 : kat >= 10 ? 1 : 0 };
}

/** Seria N cząstek w kolejności wystrzelenia (przetasowanej, powtarzalnej). */
export function seria(cel: Cel, N: number, R: number, Rs: number, d: number, seed = 7): Tor[] {
  const rnd = losowa(seed);
  const bs: number[] = [];
  for (let i = 0; i < N; i++) bs.push(R * Math.sqrt((i + 0.5) / N) * (rnd() < 0.5 ? -1 : 1));
  for (let i = N - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const tmp = bs[i]!;
    bs[i] = bs[j]!;
    bs[j] = tmp;
  }
  return bs.map((b) => tor(cel, b, R, Rs, d));
}

/** Położenie na torze dla ułamkowego numeru próbki. */
export function naTorze(tr: Tor, idx: number): [number, number] {
  const i = Math.max(0, Math.min(tr.n - 1, idx));
  const i0 = Math.floor(i);
  const i1 = Math.min(tr.n - 1, i0 + 1);
  const f = i - i0;
  return [tr.pts[i0 * 2]! + (tr.pts[i1 * 2]! - tr.pts[i0 * 2]!) * f, tr.pts[i0 * 2 + 1]! + (tr.pts[i1 * 2 + 1]! - tr.pts[i0 * 2 + 1]!) * f];
}
