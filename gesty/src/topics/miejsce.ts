/** Punkt na ekranie, w pikselach, i ile wolnego miejsca ma zostać dookoła niego. */
export interface Dot { x: number; y: number; r: number }
/** Możliwe miejsce tabliczki (lewy górny róg) i jego koszt: im dalej od opisanej rzeczy, tym drożej. */
export interface Try { x: number; y: number; cost: number }

/** O ile pikseli prostokąt `w`×`h` w tym miejscu wchodzi na punkt, licząc z zapasem dookoła niego; 0, gdy go nie zasłania. */
export const over = (d: Dot, x: number, y: number, w: number, h: number) => Math.max(0, Math.min(d.x + d.r - x, x + w + d.r - d.x, d.y + d.r - y, y + h + d.r - d.y));

/** Jak bardzo tabliczka w tym miejscu zasłania to, co ma być widać; 0 to nic. */
export const hides = (keep: Dot[], x: number, y: number, w: number, h: number) => keep.reduce((n, d) => n + over(d, x, y, w, h), 0);

/** Miejsca w obu kolumnach: `own` to strona, po której stoi podpis. Najtaniej jest po niej i na wysokości opisanej rzeczy. */
export function columns(own: { x: number; top: number; bottom: number }, other: { x: number; top: number; bottom: number }, level: number, height: number): Try[] {
  const out: Try[] = [];
  for (const [side, extra] of [[own, 0], [other, 70]] as const) {
    const at = Math.max(side.top, Math.min(side.bottom, level)), cost = (y: number) => (Math.abs(y - at) / height) * 110 + extra;
    for (let y = at; y >= side.top; y -= 6) out.push({ x: side.x, y, cost: cost(y) });
    for (let y = at + 6; y <= side.bottom; y += 6) out.push({ x: side.x, y, cost: cost(y) });
  }
  return out;
}

/** Najlepsze miejsce: takie, z którego widać wszystko z `keep`, w miarę możności także `others`, i jak najbliższe. */
export function best(tries: Try[], w: number, h: number, keep: Dot[], others: Dot[]): Try {
  let found = tries[0], least = Infinity;
  for (const t of tries) {
    const off = hides(keep, t.x, t.y, w, h), cost = t.cost + (off && 1000 + 10 * off) + 25 * others.filter((d) => over(d, t.x, t.y, w, h)).length;
    if (cost < least) { least = cost; found = t; }
  }
  return found;
}
