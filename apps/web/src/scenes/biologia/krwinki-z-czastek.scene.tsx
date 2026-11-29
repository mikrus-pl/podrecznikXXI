import { capsule, CloudBuilder, ellipsoid, scatter, type Cloud, type Part } from "../../hero/cloud";
import type { HeroShape } from "../../hero/forms";
import { add, apply3, dot, gauss, ID3, mul3, norm, onSphere, rotX, rotY, rotZ, scale, TAU, type M3, type Rng, type V3 } from "../../hero/math";
import { ParticleFigure } from "../../hero/ParticleFigure";
import { useScene, useSceneValue } from "../kit";

/**
 * Elementy morfotyczne krwi w trzech wymiarach: krwinka czerwona (cała i w przekroju), krwinka biała
 * i wszystkie trzy rodzaje obok siebie.
 * Rysunek z cząstek (ten sam styl co scena otwarcia strony głównej) – do oglądania, nie do ustawiania.
 * Krok przewodnika wybiera ujęcie wartością `ksztalt`: `krwinka-czerwona` | `krwinka-przekroj` | `krwinka-biala` | `krew-w-skali`.
 *
 * Co jest prawdziwe, a co umowne:
 *  - krwinka czerwona ma zmierzony kształt dwuwklęsłego krążka (profil Evansa i Funga, 1972: średnica ok. 7,8 µm,
 *    grubość ok. 2,4 µm przy brzegu i ok. 0,8 µm w środku) i nie ma jądra;
 *  - krwinka biała to granulocyt obojętnochłonny – najczęstszy rodzaj: jądro podzielone na płaty połączone
 *    cienkimi mostkami;
 *  - w ujęciu „w skali” rozmiary są prawdziwe (krwinka biała ok. 13 µm, czerwona ok. 7,8 µm, płytka ok. 2,5 µm),
 *    liczby – nie: na jedną białą krwinkę przypada w krwi kilkaset czerwonych;
 *  - barwy są umowne: ciepły odcień = krwinki czerwone, limonka = jądro komórkowe.
 */

/* ───────────────────────── krwinka czerwona ───────────────────────── */

/** Połowa grubości krążka w odległości x (0…1) od osi, w jednostkach promienia. */
const halfThick = (x: number) => 0.5 * Math.sqrt(Math.max(0, 1 - x * x)) * (0.207161 + 2.002558 * x * x - 1.122762 * x ** 4);

/** Przekrój krążka pocięty na odcinki; wagi = pola pasów powierzchni, które te odcinki zakreślają przy obrocie. */
const PROFILE = (() => {
  const steps = 240;
  const rs: number[] = [];
  const zs: number[] = [];
  const cum: number[] = [];
  for (let i = 0; i <= steps; i++) {
    const x = Math.sin((Math.PI / 2) * (i / steps));
    rs.push(x);
    zs.push(halfThick(x));
  }
  let total = 0;
  for (let i = 0; i < steps; i++) {
    total += ((rs[i]! + rs[i + 1]!) / 2) * Math.hypot(rs[i + 1]! - rs[i]!, zs[i + 1]! - zs[i]!);
    cum.push(total);
  }
  return { rs, zs, cum, total };
})();

/**
 * Powierzchnia krwinki czerwonej. `cut` = przekrój: przednia połowa krążka znika, a jej cząstki wypełniają płaszczyznę
 * cięcia (te same cząstki w obu ujęciach – przejście jest płynne).
 */
function erythrocyte(b: CloudBuilder, count: number, r: Rng, c: V3, radius: number, m: M3, size: number, cut = false, dim = 0.48) {
  const { rs, zs, cum, total } = PROFILE;
  const front = apply3(m, [0, 0, 1]);
  for (let k = 0; k < count; k++) {
    const pick = r() * total;
    let lo = 0;
    let hi = cum.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cum[mid]! < pick) lo = mid + 1;
      else hi = mid;
    }
    const t = r();
    const dr = rs[lo + 1]! - rs[lo]!;
    const dz = zs[lo + 1]! - zs[lo]!;
    const rr = rs[lo]! + dr * t;
    const zz = zs[lo]! + dz * t;
    const l = Math.hypot(dr, dz) || 1;
    const a = r() * TAU;
    const side = r() < 0.5 ? -1 : 1;
    const p: V3 = [rr * Math.cos(a), side * zz, rr * Math.sin(a)];
    if (cut && p[2] > 0) {
      // płaszczyzna cięcia: obrys przekroju (jaśniejszy) i jego wypełnienie
      const f = (a * 977.13) % 1;
      const edge = f < 0.3;
      const y = side * halfThick(Math.abs(p[0])) * (edge ? 1 : (f - 0.3) / 0.7);
      b.add(add(c, scale(apply3(m, [p[0], y, 0]), radius)), { tone: edge ? -0.55 : -0.95, size: size * (edge ? 0.95 : 0.62), n: front });
      continue;
    }
    // wgłębienie dostaje mniej światła niż wypukły brzeg – dzięki temu widać, że krążek jest wklęsły
    const shade = dim + (1 - dim) * Math.min(1, Math.max(0, (rr - 0.1) / 0.6));
    const nrm: V3 = [(-dz / l) * Math.cos(a), (side * dr) / l, (-dz / l) * Math.sin(a)];
    b.add(add(c, scale(apply3(m, p), radius)), { tone: -0.9, size: size * shade, n: apply3(m, nrm) });
  }
}

function redCell(n: number, r: Rng, cut = false): Cloud {
  const b = new CloudBuilder();
  const R = 1.14;
  // duża gładka powierzchnia potrzebuje większych cząstek – inaczej wygląda jak rzadka siatka kropek
  erythrocyte(b, Math.round(n * 0.94), r, [0, 0, 0], R, ID3, 1.9, cut);
  // wnętrze bez jądra, wypełnione hemoglobiną – rzadka mgiełka
  while (b.length < n) {
    const rr = Math.sqrt(r());
    const a = r() * TAU;
    const z = rr * Math.sin(a) * R;
    b.add([rr * Math.cos(a) * R, (2 * r() - 1) * halfThick(rr) * 0.8 * R, cut ? -Math.abs(z) : z], { tone: -0.8, size: 0.34 });
  }
  return b.build(n, r);
}

/* ───────────────────────── krwinka biała ───────────────────────── */

const BUMPS: { d: V3; a: number; w: number }[] = [
  { d: norm([0.8, 0.5, 0.3]), a: 0.1, w: 0.2 },
  { d: norm([-0.6, -0.6, 0.5]), a: 0.07, w: 0.3 },
  { d: norm([-0.3, 0.9, -0.3]), a: 0.06, w: 0.2 },
  { d: norm([0.4, -0.7, -0.6]), a: 0.09, w: 0.24 },
  { d: norm([-0.9, 0.1, -0.4]), a: -0.05, w: 0.3 },
];
/** Promień błony w kierunku `d`: kula z kilkoma łagodnymi wypukłościami (ta komórka potrafi zmieniać kształt). */
const membrane = (d: V3) => BUMPS.reduce((k, q) => k + q.a * Math.exp(-(1 - dot(d, q.d)) / q.w), 1);

const LOBES = [ellipsoid([-0.36, 0.22, 0.06], 0.3, 0.26, 0.25), ellipsoid([0.2, 0.36, -0.12], 0.26, 0.24, 0.24), ellipsoid([0.3, -0.26, 0.12], 0.3, 0.25, 0.26)];

function leukocyte(b: CloudBuilder, count: number, r: Rng, c: V3, radius: number, m: M3) {
  const place = (p: V3) => add(c, scale(apply3(m, p), radius));
  // błona komórkowa – przezroczysta, żeby było widać wnętrze
  for (let i = Math.round(count * 0.34); i > 0; i--) {
    const d = onSphere(r);
    b.add(place(scale(d, membrane(d))), { tone: 0, size: 0.66 });
  }
  // jądro: trzy płaty połączone cienkimi mostkami
  const parts: Part[] = [
    ...LOBES.map((solid): Part => ({ solid, tone: 0.74, size: 1.4 })),
    { solid: capsule([-0.2, 0.26, 0.02], [0.08, 0.34, -0.08], 0.05), tone: 0.74, size: 1.2, dens: 1.6 },
    { solid: capsule([0.22, 0.2, -0.06], [0.28, -0.1, 0.06], 0.05), tone: 0.74, size: 1.2, dens: 1.6 },
  ];
  scatter(b, parts, Math.round(count * 0.5), r, (p, isNormal) => (isNormal ? apply3(m, p) : place(p)));
  // ziarnistości w cytoplazmie
  let left = Math.round(count * 0.16);
  let guard = left * 20;
  while (left > 0 && guard-- > 0) {
    const d = onSphere(r);
    const p = scale(d, membrane(d) * 0.92 * Math.cbrt(r()));
    if (LOBES.some((l) => l.inside(p))) continue;
    b.add(place(p), { tone: -0.15, size: 0.46 });
    left--;
  }
}

function whiteCell(n: number, r: Rng): Cloud {
  const b = new CloudBuilder();
  leukocyte(b, n, r, [0, 0, 0], 1.14, ID3);
  return b.build(n, r);
}

/* ───────────────────────── wszystkie trzy w skali ───────────────────────── */

function inScale(n: number, r: Rng): Cloud {
  const b = new CloudBuilder();
  const um = 0.0846; // jednostek rysunku na mikrometr
  leukocyte(b, Math.round(n * 0.24), r, [-0.25, 0.05, 0], 6.5 * um, rotY(0.5));

  // krwinki czerwone: każda inaczej obrócona – widać krążek z boku, z ukosa i z góry
  const reds: [V3, number, number][] = [
    [[0.75, 0.55, 0.1], 0.62, 0.35],
    [[0.98, -0.3, -0.2], 0.3, 1.25],
    [[0.3, -0.84, 0.25], 0.95, -0.5],
    [[-0.75, -0.85, -0.1], 0.55, 0.9],
    [[-1.05, 0.55, 0.2], 0.8, -0.9],
    [[-0.2, 0.98, -0.25], 0.42, 0.15],
    [[0.52, -0.1, 0.62], 1.1, -0.3],
  ];
  for (const [c, ax, az] of reds) erythrocyte(b, Math.round(n * 0.09), r, c, 3.9 * um, mul3(rotZ(az), rotX(ax)), 1.5, false, 0.64);

  // płytki krwi: małe, spłaszczone fragmenty komórek bez jądra
  const plates: V3[] = [
    [0.15, 0.55, 0.45],
    [0.62, -0.55, -0.45],
    [-0.6, -0.35, 0.6],
    [-0.95, -0.15, -0.45],
    [0.1, -1.15, -0.3],
    [1.2, 0.25, 0.3],
    [-0.6, 1.05, 0.25],
    [0.25, 1.1, 0.35],
    [-1.2, -0.4, 0.2],
  ];
  plates.forEach((c, i) => {
    const m = mul3(rotZ(i * 1.9), rotX(i * 1.3 + 0.4));
    const a = 1.25 * um;
    const solid = ellipsoid([0, 0, 0], a, a * 0.4, a * (0.75 + 0.2 * Math.sin(i * 2.3)));
    scatter(b, [{ solid, tone: 0, size: 1.1 }], Math.round(n * 0.0125), r, (p, isNormal) => (isNormal ? apply3(m, p) : add(c, apply3(m, p))));
  });

  // osocze – ledwie widoczna mgiełka, w której to wszystko pływa
  while (b.length < n) b.add(scale(onSphere(r), 0.3 + r() * 1.15), { tone: 0, size: 0.3 });
  return b.build(n, r);
}

const SHAPES: Record<string, HeroShape> = {
  // krążek pochylony tak, żeby było widać wgłębienie; kołysze się, zamiast kręcić (jest symetryczny)
  "krwinka-czerwona": { build: redCell, rot: (t) => mul3(rotX(0.62 + 0.2 * Math.sin(t * 0.33)), rotZ(0.22 * Math.sin(t * 0.21))), family: "krwinka" },
  // przekrój zwrócony do widza: widać kształt „hantla” – grube brzegi, cienki środek
  "krwinka-przekroj": { build: (n, r) => redCell(n, r, true), rot: (t) => mul3(rotX(0.36), rotY(0.3 * Math.sin(t * 0.3))), family: "krwinka" },
  "krwinka-biala": { build: whiteCell, rot: (t) => mul3(rotX(0.15), rotY(t * 0.16)) },
  "krew-w-skali": { build: inScale, rot: (t) => mul3(rotX(0.12), rotY(0.5 * Math.sin(t * 0.17))) },
};
const FIGURES = Object.keys(SHAPES);

export default function KrwinkiZCzastek() {
  const k = String(useSceneValue("ksztalt", "krwinka-czerwona"));
  const { motion } = useScene();
  return <ParticleFigure figures={FIGURES} shapes={SHAPES} current={k} still={motion === 0} label="Krwinki zbudowane z punktów światła: czerwona w kształcie dwuwklęsłego krążka, biała z płatowatym jądrem i małe płytki krwi" />;
}
