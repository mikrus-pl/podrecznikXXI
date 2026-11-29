/**
 * Chmury punktów sceny otwarcia. Każda cząstka to 8 liczb:
 *   pozycja x, y, z · parametr krzywej u (dla wędrujących impulsów)
 *   przepływ · ton · rozmiar · normalna (spakowana)
 *
 *  - przepływ: 0 = brak; część całkowita = liczba impulsów na krzywej, część ułamkowa = tempo (obiegów/s);
 *    znak = kierunek. Impuls to jasna „głowa” z gasnącym ogonem, która biegnie wzdłuż u.
 *  - ton: −1 ciepłe światło (człowiek) · 0 chłodna biel gwiazd · +1 limonka (AI, energia).
 *  - normalna: dla brył (cieniowanie światłem sceny); −1 = punkt świeci sam.
 */
import { add, apply3, basis, cross, dot, len, norm, scale, sub, TAU, type M3, type Rng, type V3 } from "./math";

export interface PointOpts {
  u?: number;
  flow?: number;
  tone?: number;
  size?: number;
  n?: V3 | null;
}

export interface Cloud {
  count: number;
  /** przeplecione: 4 liczby pozycji + 4 liczby opisu na cząstkę */
  data: Float32Array;
}

/** Normalna w rzucie ośmiościennym, 2 × 8 bitów w jednej liczbie (0…65535). */
export function packNormal(n: V3): number {
  const s = Math.abs(n[0]) + Math.abs(n[1]) + Math.abs(n[2]) || 1;
  let x = n[0] / s;
  let y = n[1] / s;
  if (n[2] < 0) {
    const ox = (1 - Math.abs(y)) * (x >= 0 ? 1 : -1);
    const oy = (1 - Math.abs(x)) * (y >= 0 ? 1 : -1);
    x = ox;
    y = oy;
  }
  return Math.round((x * 0.5 + 0.5) * 255) * 256 + Math.round((y * 0.5 + 0.5) * 255);
}

export class CloudBuilder {
  private d: number[] = [];

  add(p: V3, o: PointOpts = {}) {
    this.d.push(p[0], p[1], p[2], o.u ?? 0, o.flow ?? 0, o.tone ?? 0, o.size ?? 1, o.n ? packNormal(o.n) : -1);
  }

  get length() {
    return this.d.length / 8;
  }

  /**
   * Dokładnie `count` cząstek w losowej kolejności. Losowa kolejność ma dwa cele: początek bufora jest
   * równomierną próbką całości (słabszy sprzęt rysuje po prostu mniej), a przy przemianie kształtów cząstki
   * mieszają się, zamiast przesuwać się blokami.
   */
  build(count: number, r: Rng): Cloud {
    const n = this.length;
    const idx = new Uint32Array(n);
    for (let i = 0; i < n; i++) idx[i] = i;
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const t = idx[i]!;
      idx[i] = idx[j]!;
      idx[j] = t;
    }
    const data = new Float32Array(count * 8);
    for (let i = 0; i < count; i++) {
      const j = idx[i % n]! * 8;
      for (let k = 0; k < 8; k++) data[i * 8 + k] = this.d[j + k]!;
    }
    return { count, data };
  }
}

/* ───────────────────────── bryły: próbkowanie powierzchni ───────────────────────── */

export interface Solid {
  area: number;
  sample(r: Rng): { p: V3; n: V3 };
  inside(p: V3): boolean;
}

export function sphere(c: V3, rad: number): Solid {
  return {
    area: 4 * Math.PI * rad * rad,
    sample(r) {
      const y = 2 * r() - 1;
      const a = TAU * r();
      const s = Math.sqrt(Math.max(0, 1 - y * y));
      const n: V3 = [s * Math.cos(a), y, s * Math.sin(a)];
      return { p: add(c, scale(n, rad)), n };
    },
    inside: (p) => len(sub(p, c)) < rad - 1e-4,
  };
}

export function ellipsoid(c: V3, rx: number, ry: number, rz: number): Solid {
  // przybliżenie Knuda Thomsena pola powierzchni
  const q = 1.6075;
  const area = 4 * Math.PI * (((rx * ry) ** q + (rx * rz) ** q + (ry * rz) ** q) / 3) ** (1 / q);
  return {
    area,
    sample(r) {
      const y = 2 * r() - 1;
      const a = TAU * r();
      const s = Math.sqrt(Math.max(0, 1 - y * y));
      const d: V3 = [s * Math.cos(a), y, s * Math.sin(a)];
      return { p: [c[0] + d[0] * rx, c[1] + d[1] * ry, c[2] + d[2] * rz], n: norm([d[0] / rx, d[1] / ry, d[2] / rz]) };
    },
    inside(p) {
      const x = (p[0] - c[0]) / rx;
      const y = (p[1] - c[1]) / ry;
      const z = (p[2] - c[2]) / rz;
      return x * x + y * y + z * z < 0.985;
    },
  };
}

/** Walec z półkulami na końcach. */
export function capsule(a: V3, b: V3, rad: number): Solid {
  const ab = sub(b, a);
  const L = len(ab);
  const d = norm(ab);
  const [u, v] = basis(d);
  const side = TAU * rad * L;
  const caps = 4 * Math.PI * rad * rad;
  return {
    area: side + caps,
    sample(r) {
      if (r() * (side + caps) < side) {
        const t = r() * L;
        const f = TAU * r();
        const n = add(scale(u, Math.cos(f)), scale(v, Math.sin(f)));
        return { p: add(add(a, scale(d, t)), scale(n, rad)), n };
      }
      const y = 2 * r() - 1;
      const f = TAU * r();
      const s = Math.sqrt(Math.max(0, 1 - y * y));
      const n: V3 = [s * Math.cos(f), y, s * Math.sin(f)];
      return { p: add(dot(n, d) > 0 ? b : a, scale(n, rad)), n };
    },
    inside(p) {
      const t = Math.max(0, Math.min(L, dot(sub(p, a), d)));
      return len(sub(p, add(a, scale(d, t)))) < rad - 1e-4;
    },
  };
}

/** Prostopadłościan o zaokrąglonych krawędziach; `rot` obraca go wokół środka. */
export function roundBox(c: V3, h: V3, rad: number, rot?: M3): Solid {
  const inner: V3 = [h[0] - rad, h[1] - rad, h[2] - rad];
  const areas = [h[1] * h[2], h[0] * h[2], h[0] * h[1]];
  const total = areas[0]! + areas[1]! + areas[2]!;
  // odwrotność obrotu = transpozycja
  const inv: M3 | undefined = rot && [rot[0], rot[3], rot[6], rot[1], rot[4], rot[7], rot[2], rot[5], rot[8]];
  return {
    area: 8 * total,
    sample(r) {
      const pick = r() * total;
      const axis = pick < areas[0]! ? 0 : pick < areas[0]! + areas[1]! ? 1 : 2;
      const q: V3 = [(2 * r() - 1) * h[0], (2 * r() - 1) * h[1], (2 * r() - 1) * h[2]];
      q[axis] = r() < 0.5 ? -h[axis]! : h[axis]!;
      // najbliższy punkt „rdzenia” i wypchnięcie o promień – zaokrągla krawędzie i narożniki
      const core: V3 = [
        Math.max(-inner[0], Math.min(inner[0], q[0])),
        Math.max(-inner[1], Math.min(inner[1], q[1])),
        Math.max(-inner[2], Math.min(inner[2], q[2])),
      ];
      let n = sub(q, core);
      if (len(n) < 1e-6) {
        n = [0, 0, 0];
        n[axis] = q[axis]! > 0 ? 1 : -1;
      }
      n = norm(n);
      const local = add(core, scale(n, rad));
      return rot ? { p: add(c, apply3(rot, local)), n: apply3(rot, n) } : { p: add(c, local), n };
    },
    inside(p) {
      let q = sub(p, c);
      if (inv) q = apply3(inv, q);
      const dx = Math.abs(q[0]) - inner[0];
      const dy = Math.abs(q[1]) - inner[1];
      const dz = Math.abs(q[2]) - inner[2];
      const out = Math.hypot(Math.max(dx, 0), Math.max(dy, 0), Math.max(dz, 0));
      return out + Math.min(Math.max(dx, dy, dz), 0) < rad - 1e-4;
    },
  };
}

export interface Part extends PointOpts {
  solid: Solid;
  /** mnożnik gęstości tej części (1 = proporcjonalnie do pola powierzchni) */
  dens?: number;
  /**
   * Własne przekształcenie części (np. kość szkieletu w innej pozie), stosowane przed `xf` całej bryły.
   * Punkty ukryte w innych częściach odrzucamy przed nim – w pozie podstawowej – więc każda poza zużywa te same
   * liczby losowe i cząstka nr k jest w każdej pozie tym samym miejscem na ciele.
   */
  xf?: (p: V3, isNormal: boolean) => V3;
}

/**
 * Sypie `count` punktów na powierzchnię sumy brył (punkty wewnątrz innych brył odrzucamy, więc zostaje
 * sama skorupa). `xf` przenosi wynik w miejsce docelowe – tę samą funkcję dostają pozycja i normalna.
 */
export function scatter(b: CloudBuilder, parts: Part[], count: number, r: Rng, xf?: (p: V3, isNormal: boolean) => V3) {
  const w = parts.map((p) => p.solid.area * (p.dens ?? 1));
  const total = w.reduce((a, x) => a + x, 0);
  let made = 0;
  let guard = count * 12;
  while (made < count && guard-- > 0) {
    let pick = r() * total;
    let i = 0;
    while (i < parts.length - 1 && pick > w[i]!) pick -= w[i++]!;
    const part = parts[i]!;
    const s = part.solid.sample(r);
    let hidden = false;
    for (let j = 0; j < parts.length && !hidden; j++) if (j !== i && parts[j]!.solid.inside(s.p)) hidden = true;
    if (hidden) continue;
    const p = part.xf ? part.xf(s.p, false) : s.p;
    const n = part.xf ? part.xf(s.n, true) : s.n;
    b.add(xf ? xf(p, false) : p, { u: part.u, flow: part.flow, tone: part.tone, size: part.size, n: xf ? xf(n, true) : n });
    made++;
  }
}

/* ───────────────────────── krzywe ───────────────────────── */

/**
 * Rurka wokół łamanej: `count` punktów na powierzchni, promień z funkcji `rad(t)` (t = 0…1 wzdłuż długości).
 * `opts(t)` pozwala zmieniać ton, rozmiar i parametr impulsów wzdłuż krzywej.
 */
export function tube(
  b: CloudBuilder,
  pts: V3[],
  rad: (t: number) => number,
  count: number,
  r: Rng,
  opts: (t: number) => PointOpts,
  shaded = true,
) {
  const segLen: number[] = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const l = len(sub(pts[i + 1]!, pts[i]!));
    segLen.push(l);
    total += l;
  }
  if (total <= 0) return;
  for (let k = 0; k < count; k++) {
    let pick = r() * total;
    let i = 0;
    let before = 0;
    while (i < segLen.length - 1 && pick > segLen[i]!) {
      pick -= segLen[i]!;
      before += segLen[i]!;
      i++;
    }
    const a = pts[i]!;
    const d = norm(sub(pts[i + 1]!, a));
    const t = (before + pick) / total;
    const [u, v] = basis(d);
    const f = TAU * r();
    const n = add(scale(u, Math.cos(f)), scale(v, Math.sin(f)));
    const o = opts(t);
    b.add(add(add(a, scale(d, pick)), scale(n, rad(t))), { ...o, n: shaded ? n : null });
  }
}

/** Cienka linia między dwoma punktami (z lekkim rozmyciem), np. krawędź bryły. */
export function line(b: CloudBuilder, a: V3, c: V3, count: number, r: Rng, o: PointOpts & { jitter?: number; dash?: number }, uRange: [number, number] = [0, 1]) {
  const j = o.jitter ?? 0.006;
  for (let k = 0; k < count; k++) {
    const t = r();
    if (o.dash && Math.floor(t * o.dash) % 2 === 1) continue;
    const g = (): number => (r() + r() + r() - 1.5) * j;
    b.add([a[0] + (c[0] - a[0]) * t + g(), a[1] + (c[1] - a[1]) * t + g(), a[2] + (c[2] - a[2]) * t + g()], {
      ...o,
      u: uRange[0] + (uRange[1] - uRange[0]) * t,
    });
  }
}

export { cross };
