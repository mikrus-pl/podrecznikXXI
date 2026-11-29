import { CloudBuilder, tube, type Cloud } from "../../hero/cloud";
import type { HeroShape } from "../../hero/forms";
import { gauss, mul3, rotX, rotY, type Rng, type V3 } from "../../hero/math";
import { ParticleFigure } from "../../hero/ParticleFigure";
import { useScene, useSceneValue } from "../kit";

/**
 * Para chromosomów płci: XX albo XY. Rysunek z cząstek (ten sam styl co scena otwarcia strony głównej) –
 * do oglądania, nie do ustawiania. Krok przewodnika wybiera ujęcie wartością `ksztalt`:
 * `chromosomy-xx` | `chromosomy-xy`.
 *
 * Co jest prawdziwe, a co umowne:
 *  - chromosomy są pokazane tak, jak wyglądają tuż przed podziałem komórki: każdy jest już skopiowany,
 *    więc ma dwie jednakowe połówki złączone w jednym miejscu (przewężenie);
 *  - chromosom Y ma ok. 37% długości chromosomu X (57 i 156 mln par zasad) i bardzo krótkie górne ramiona;
 *    w chromosomie X górne ramiona to ok. 40% długości;
 *  - prążki są umowne – przypominają tylko, że wzdłuż chromosomu leży wiele genów.
 *
 * Oba ujęcia to jedna rodzina kształtów: prawy chromosom płynnie kurczy się z X do Y (te same cząstki).
 */

const LX = 2.3;
const X = { len: LX, cen: 0.4 };
const Y = { len: LX * 0.37, cen: 0.22 };
/** wysokość przewężeń – wspólna dla obu chromosomów, tak je łatwiej porównać */
const CY = 0.23;

function chromosome(b: CloudBuilder, count: number, r: Rng, cx: number, c: { len: number; cen: number }) {
  const p = c.len * c.cen; // ramiona krótkie (w górę)
  const thin = c.len < LX * 0.6;
  for (const side of [-1, 1]) {
    const pts: V3[] = [];
    const steps = 64;
    for (let i = 0; i <= steps; i++) {
      const v = p - (i / steps) * c.len; // od górnego końca do dolnego; 0 = przewężenie
      const out = 0.06 + (v > 0 ? 0.17 : 0.13) * Math.abs(v) ** 1.2;
      pts.push([cx + side * out, CY + v, side * 0.05 * Math.sin(v * 1.7)]);
    }
    const vOf = (t: number) => p - t * c.len;
    const rad = (t: number) => {
      const v = vOf(t);
      const end = Math.min(t, 1 - t) * c.len;
      return 0.125 * (1 - 0.5 * Math.exp(-((v / 0.085) ** 2))) * Math.sqrt(Math.min(1, end / 0.1 + 0.08));
    };
    tube(b, pts, rad, Math.round(count / 2), r, (t) => {
      const v = vOf(t);
      const band = Math.abs(v) > 0.1 && Math.sin(v * 19 + 1.3) + 0.6 * Math.sin(v * 31 + 0.4) > 0.5;
      return { tone: band ? 0.8 : 0.04, size: thin ? 1.1 : 1.5 };
    });
  }
}

function pair(n: number, r: Rng, second: "x" | "y"): Cloud {
  const b = new CloudBuilder();
  const other = second === "x" ? X : Y;
  chromosome(b, Math.round(n * 0.47), r, -0.52, X);
  chromosome(b, Math.round(n * 0.47), r, 0.52, other);
  // rzadka mgiełka wokół – wnętrze jądra komórkowego
  let i = 0;
  while (b.length < n) {
    const c = i++ % 2 === 0 ? { cx: -0.52, k: X } : { cx: 0.52, k: other };
    const mid = CY + c.k.len * (c.k.cen - 0.5);
    b.add([c.cx + gauss(r) * 0.34, mid + gauss(r) * (0.2 + c.k.len * 0.26), gauss(r) * 0.3], { tone: 0, size: 0.34 });
  }
  return b.build(n, r);
}

const rot = (t: number) => mul3(rotX(0.08), rotY(0.5 * Math.sin(t * 0.2)));
const SHAPES: Record<string, HeroShape> = {
  "chromosomy-xx": { build: (n, r) => pair(n, r, "x"), rot, family: "chromosomy" },
  "chromosomy-xy": { build: (n, r) => pair(n, r, "y"), rot, family: "chromosomy" },
};
const FIGURES = Object.keys(SHAPES);

export default function ChromosomyZCzastek() {
  const k = String(useSceneValue("ksztalt", "chromosomy-xx"));
  const { motion } = useScene();
  return <ParticleFigure figures={FIGURES} shapes={SHAPES} current={k} still={motion === 0} label="Para chromosomów płci: dwa jednakowe chromosomy X albo duży chromosom X i mały chromosom Y" />;
}
