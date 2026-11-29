/**
 * Stała część sceny otwarcia: mały świat, na którym stoją dziecko i robot, a między nimi leży otwarta
 * książka – to z niej wychodzi snop światła, który układa się w kolejne rysunki z lekcji.
 * Układ: środek planety w (0, −R, 0), jej „biegun” w początku układu, +Z w stronę widza.
 */
import { capsule, CloudBuilder, ellipsoid, roundBox, scatter, sphere, type Cloud, type Part } from "./cloud";
import { add, apply3, gauss, norm, onSphere, rotY, rotZ, scale, TAU, type M3, type Rng, type V3 } from "./math";

export const WORLD = {
  planetR: 11,
  /** środek kształtu nad książką */
  form: [0, 2.52, 0] as V3,
  kidX: -0.84,
  robotX: 0.84,
} as const;

const R = WORLD.planetR;
/** Wysokość gruntu nad punktem (x, z) – powierzchnia kuli. */
export const groundY = (x: number, z: number) => Math.sqrt(Math.max(0, R * R - x * x - z * z)) - R;

/** Postaci są modelowane w „metrach” (ok. 0,6 wysokości) i powiększane przy ustawianiu na planecie. */
const FIGURE = 1.36;

function place(x: number, yaw: M3) {
  const base: V3 = [x, groundY(x, 0), 0];
  return (p: V3, isNormal: boolean): V3 => (isNormal ? apply3(yaw, p) : add(base, scale(apply3(yaw, p), FIGURE)));
}

/* ───────────────────────── dziecko ───────────────────────── */

/** Uczeń z plecakiem: patrzy w górę i wyciąga rękę w stronę rysunku. Lokalnie: +X przód, +Y góra. */
export function kid(n: number, r: Rng): Cloud {
  const b = new CloudBuilder();
  const tilt = 0.74; // głowa odchylona do tyłu
  const head: V3 = [0.018, 0.548, 0];
  const face: V3 = [Math.cos(tilt), Math.sin(tilt), 0];
  const skin = { tone: -1, size: 0.82 };
  const cloth = { tone: -0.78, size: 0.8 };
  const parts: Part[] = [
    // nogi i buty
    { solid: capsule([-0.004, 0.25, 0.044], [-0.052, 0.04, 0.056], 0.033), ...cloth },
    { solid: capsule([0.004, 0.25, -0.044], [0.06, 0.04, -0.056], 0.033), ...cloth },
    { solid: ellipsoid([-0.024, 0.024, 0.058], 0.06, 0.025, 0.035), ...cloth },
    { solid: ellipsoid([0.088, 0.024, -0.058], 0.06, 0.025, 0.035), ...cloth },
    // tułów w bluzie, barki
    { solid: ellipsoid([0, 0.335, 0], 0.066, 0.102, 0.083), ...cloth },
    { solid: ellipsoid([0.002, 0.402, 0], 0.063, 0.056, 0.092), ...cloth },
    // plecak
    { solid: roundBox([-0.09, 0.362, 0], [0.036, 0.074, 0.064], 0.022), tone: -0.45, size: 0.8 },
    // szyja, głowa, nos
    { solid: capsule([0.004, 0.44, 0], [0.012, 0.478, 0], 0.026), ...skin },
    { solid: sphere(head, 0.084), ...skin, dens: 1.25 },
    { solid: sphere(add(head, scale(face, 0.086)), 0.014), ...skin },
    // prawa ręka uniesiona do rysunku
    { solid: capsule([0, 0.42, 0.09], [0.1, 0.53, 0.116], 0.024), ...cloth },
    { solid: capsule([0.1, 0.53, 0.116], [0.2, 0.682, 0.112], 0.021), ...cloth },
    { solid: sphere([0.212, 0.7, 0.111], 0.027), ...skin },
    // lewa ręka swobodnie
    { solid: capsule([0, 0.42, -0.09], [-0.008, 0.335, -0.11], 0.024), ...cloth },
    { solid: capsule([-0.008, 0.335, -0.11], [0.028, 0.268, -0.102], 0.021), ...cloth },
    { solid: sphere([0.033, 0.258, -0.101], 0.025), ...skin },
  ];
  const xf = place(WORLD.kidX, rotY(-0.52));
  scatter(b, parts, Math.round(n * 0.86), r, xf);

  // włosy: czapa na górze i z tyłu głowy (obrócona razem z głową) + kilka kosmyków
  const hairAxis = apply3(rotZ(tilt), norm([-0.62, 0.78, 0]));
  let made = 0;
  while (made < n * 0.14) {
    const d = onSphere(r);
    const k = d[0] * hairAxis[0] + d[1] * hairAxis[1] + d[2] * hairAxis[2];
    if (k < 0.02) continue;
    const tuft = k > 0.82 ? 0.012 * r() : 0;
    b.add(xf(add(head, scale(d, 0.09 + tuft + r() * 0.006)), false), { tone: -0.6, size: 0.9, n: xf(d, true) });
    made++;
  }
  return b.build(n, r);
}

/* ───────────────────────── robot ───────────────────────── */

/** Życzliwy robot: patrzy w górę razem z dzieckiem, pokazuje rysunek ręką. */
export function robot(n: number, r: Rng): Cloud {
  const b = new CloudBuilder();
  const tilt = rotZ(0.62);
  const headC: V3 = [0.014, 0.474, 0];
  const onHead = (p: V3): V3 => add(headC, apply3(tilt, p));
  const metal = { tone: 0.02, size: 0.8 };
  const parts: Part[] = [
    // stopy i nogi
    { solid: roundBox([0.022, 0.024, 0.056], [0.056, 0.022, 0.036], 0.012), ...metal },
    { solid: roundBox([0.022, 0.024, -0.056], [0.056, 0.022, 0.036], 0.012), ...metal },
    { solid: capsule([0, 0.05, 0.056], [0, 0.155, 0.056], 0.026), ...metal },
    { solid: capsule([0, 0.05, -0.056], [0, 0.155, -0.056], 0.026), ...metal },
    // korpus, szyja
    { solid: roundBox([0, 0.258, 0], [0.09, 0.106, 0.108], 0.032), ...metal },
    { solid: capsule([0, 0.36, 0], [0.006, 0.398, 0], 0.03), ...metal },
    // głowa odchylona do tyłu, „uszy”
    { solid: roundBox(headC, [0.102, 0.074, 0.112], 0.032, tilt), ...metal, dens: 1.2 },
    { solid: capsule(onHead([0, 0, 0.112]), onHead([0, 0, 0.136]), 0.03), ...metal },
    { solid: capsule(onHead([0, 0, -0.112]), onHead([0, 0, -0.136]), 0.03), ...metal },
    // ręka od strony widza pokazuje rysunek
    { solid: capsule([0, 0.335, -0.118], [0.12, 0.43, -0.142], 0.022), ...metal },
    { solid: capsule([0.12, 0.43, -0.142], [0.236, 0.582, -0.14], 0.02), ...metal },
    { solid: sphere([0.248, 0.598, -0.14], 0.028), ...metal },
    // druga ręka opuszczona
    { solid: capsule([0, 0.335, 0.118], [0.014, 0.24, 0.128], 0.022), ...metal },
    { solid: sphere([0.016, 0.224, 0.128], 0.027), ...metal },
  ];
  const xf = place(WORLD.robotX, rotY(-2.62));
  scatter(b, parts, Math.round(n * 0.8), r, xf);

  const glow = { tone: 1, size: 1.15 };
  // oczy: dwa świecące krążki na przodzie głowy (łagodnie pulsują)
  for (const z of [0.05, -0.05])
    for (let i = Math.round(n * 0.04); i > 0; i--) {
      const a = r() * TAU;
      const rad = 0.027 * Math.sqrt(r());
      b.add(xf(onHead([0.104, 0.006 + rad * Math.cos(a), z + rad * Math.sin(a)]), false), { ...glow, u: 0, flow: 1.28 });
    }
  // antena z lampką
  for (let i = Math.round(n * 0.02); i > 0; i--) b.add(xf(onHead([-0.02 + gauss(r) * 0.003, 0.074 + r() * 0.09, gauss(r) * 0.003]), false), { tone: 0.1, size: 0.7 });
  for (let i = Math.round(n * 0.04); i > 0; i--) b.add(xf(add(onHead([-0.02, 0.176, 0]), scale(onSphere(r), 0.02)), false), { ...glow, u: 0.5, flow: 1.28 });
  // lampka na piersi
  for (let i = Math.round(n * 0.04); i > 0; i--) {
    const a = r() * TAU;
    const rad = 0.03 * Math.sqrt(r());
    b.add(xf([0.093, 0.285 + rad * Math.cos(a), rad * Math.sin(a)], false), { ...glow, size: 0.95, u: 0.25, flow: 1.28 });
  }
  return b.build(n, r);
}

/* ───────────────────────── książka ───────────────────────── */

const PAGE_W = 0.34;
const PAGE_D = 0.42;
/** Profil otwartej strony: od grzbietu (s = 0) łukiem do brzegu (s = 1). */
const pageTop = (s: number) => 0.03 + 0.062 * Math.sin(Math.PI * s ** 0.62) * (1 - 0.22 * s);

/** Otwarta książka leży grzbietem do widza – widać jej charakterystyczny profil „dwóch fal”. */
export function book(n: number, r: Rng): Cloud {
  const b = new CloudBuilder();
  for (const sgn of [-1, 1]) {
    // strony – świecą własnym światłem
    for (let i = Math.round(n * 0.25); i > 0; i--) {
      const s = r();
      b.add([sgn * s * PAGE_W, pageTop(s), (r() - 0.5) * PAGE_D], { tone: 0.42, size: 1 });
    }
    // przód i tył bloku: warstwy kartek
    for (const z of [PAGE_D / 2, -PAGE_D / 2])
      for (let i = Math.round(n * 0.09); i > 0; i--) {
        const s = r();
        const layer = Math.floor(r() * 6) / 5;
        b.add([sgn * s * PAGE_W, 0.008 + (pageTop(s) - 0.008) * layer + gauss(r) * 0.0015, z], { tone: layer > 0.9 ? 0.5 : 0.12, size: 0.85 });
      }
    // okładka i brzeg bloku
    for (let i = Math.round(n * 0.045); i > 0; i--) b.add([sgn * r() * PAGE_W * 1.05, 0.004, (r() < 0.5 ? 1 : -1) * (PAGE_D / 2 + 0.008)], { tone: -0.2, size: 0.85 });
    for (let i = Math.round(n * 0.025); i > 0; i--) b.add([sgn * PAGE_W, 0.006 + r() * (pageTop(1) - 0.006), (r() - 0.5) * PAGE_D], { tone: 0.1, size: 0.8 });
  }
  return b.build(n, r);
}

/* ───────────────────────── snop światła ───────────────────────── */

export const BEAM = { y0: 0.07, y1: WORLD.form[1] - 0.2, r0: 0.07, spread: 0.94, power: 1.7 } as const;
/** Promień stożka światła na wysokości h = 0…1 (ten sam wzór ma shader planety). */
export const beamRadius = (h: number) => BEAM.r0 + BEAM.spread * h ** BEAM.power;

/** Drobiny unoszące się w świetle książki (sam stożek światła rysuje shader – jest gładki, bez ziarna). */
export function beam(n: number, r: Rng): Cloud {
  const b = new CloudBuilder();
  for (let i = 0; i < n; i++) {
    const h = r() ** 0.8;
    const a = r() * TAU;
    const rad = beamRadius(h) * Math.sqrt(r()) * 0.94;
    b.add([rad * Math.cos(a), BEAM.y0 + h * (BEAM.y1 - BEAM.y0), rad * Math.sin(a)], {
      u: h + r() * 0.05,
      flow: 4.3,
      tone: 0.7,
      size: 0.34 + 0.4 * (1 - h) ** 0.6 * r(),
    });
  }
  return b.build(n, r);
}

/* ───────────────────────── grunt i pył ───────────────────────── */

/** Drobiny na powierzchni planety: gęściej w kręgu światła wokół książki, rzadziej ku horyzontowi. */
export function ground(n: number, r: Rng): Cloud {
  const b = new CloudBuilder();
  for (let i = 0; i < n; i++) {
    const nearby = r() < 0.55;
    const dist = nearby ? Math.abs(gauss(r)) * 1.15 : Math.sqrt(r()) * 9.5;
    const a = r() * TAU;
    const th = dist / R;
    const d: V3 = [Math.sin(th) * Math.cos(a), Math.cos(th), Math.sin(th) * Math.sin(a)];
    b.add([d[0] * (R + 0.012), d[1] * (R + 0.012) - R, d[2] * (R + 0.012)], { tone: r() < 0.07 ? 0.5 : 0, size: 0.3 + r() ** 2 * 0.6, n: d });
  }
  return b.build(n, r);
}

export const DUST_BOX = { min: [-10, -1.5, -15] as V3, size: [20, 9.5, 23] as V3 };

/** Gwiezdny pył w całej przestrzeni sceny – daje głębię (bliskie drobiny są duże i nieostre). */
export function dust(n: number, r: Rng): Cloud {
  const b = new CloudBuilder();
  for (let i = 0; i < n; i++) {
    const t = r();
    b.add([DUST_BOX.min[0] + r() * DUST_BOX.size[0], DUST_BOX.min[1] + r() * DUST_BOX.size[1], DUST_BOX.min[2] + r() * DUST_BOX.size[2]], {
      tone: t < 0.06 ? 0.55 : t < 0.16 ? -0.5 : 0,
      size: 0.35 + r() ** 3 * 1.5,
    });
  }
  return b.build(n, r);
}
