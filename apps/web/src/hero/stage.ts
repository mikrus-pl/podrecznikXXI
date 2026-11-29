/**
 * Stała część sceny otwarcia: mały świat, na którym stoją dziecko i robot, a między nimi leży otwarta
 * książka – to z niej wychodzi snop światła, który układa się w kolejne rysunki z lekcji.
 * Układ: środek planety w (0, −R, 0), jej „biegun” w początku układu, +Z w stronę widza.
 */
import { capsule, CloudBuilder, ellipsoid, roundBox, scatter, sphere, type Cloud, type Part } from "./cloud";
import { add, apply3, dot, gauss, ID3, mul3, norm, onSphere, rotBetween, rotY, rotZ, scale, sub, TAU, transpose3, type M3, type Rng, type V3 } from "./math";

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

/* ───────────────────────── szkielet ───────────────────────── */

/** Kość: od stawu `a` do punktu `b` w pozie podstawowej; `parent` – kość, do której jest przypięta. */
interface Bone {
  parent?: string;
  a: V3;
  b: V3;
}
/** Poza: dokąd mają wskazywać wybrane kości (kierunki w układzie postaci). Kość bez wpisu trzyma się rodzica. */
type Aims = Record<string, V3>;
type BoneXf = (p: V3, isNormal: boolean) => V3;
/** Część ciała przypięta do kości. */
type Limb = Part & { bone: string };

/**
 * Przekształcenia kości dla danej pozy. Kości w `bones` muszą być wpisane od rodziców do dzieci.
 * Pusta poza = poza podstawowa (nic się nie zmienia).
 */
function rig(bones: Record<string, Bone>, aims: Aims): Record<string, BoneXf> {
  const world: Record<string, { R: M3; at: V3 }> = {};
  const out: Record<string, BoneXf> = {};
  for (const [name, bone] of Object.entries(bones)) {
    const parent = bone.parent ? world[bone.parent]! : null;
    const Rp = parent ? parent.R : ID3;
    const aim = aims[name];
    const R = aim ? mul3(Rp, rotBetween(norm(sub(bone.b, bone.a)), apply3(transpose3(Rp), norm(aim)))) : Rp;
    const at = parent ? add(parent.at, apply3(Rp, sub(bone.a, bones[bone.parent!]!.a))) : bone.a;
    world[name] = { R, at };
    out[name] = (q, isNormal) => (isNormal ? apply3(R, q) : add(at, apply3(R, sub(q, bone.a))));
  }
  return out;
}

/** Poza postaci: `stoi` – ta, w której stoi przy książce; `gest` – szczyt animacji po kliknięciu. */
export type FigurePose = "stoi" | "gest";

/* ───────────────────────── dziecko ───────────────────────── */

// Stawy w pozie podstawowej. Lokalnie: +X przód (w stronę książki), +Y góra, +Z prawa strona postaci (bliżej widza).
// Proporcje dziecka: wzrost 0,64 = ok. 4,7 wysokości głowy, ręka (bark–czubek palca) ok. 43% wzrostu.
const K = {
  barkL: [0.006, 0.468, -0.082] as V3,
  lokiecL: [0.0757, 0.5454, -0.0945] as V3,
  nadgarstekL: [0.1189, 0.6266, -0.0908] as V3,
  barkP: [0.006, 0.468, 0.082] as V3,
  lokiecP: [-0.0092, 0.3666, 0.1044] as V3,
  nadgarstekP: [0.0453, 0.4296, 0.0654] as V3,
  biodroP: [0, 0.315, 0.046] as V3,
  kolanoP: [0.012, 0.178, 0.05] as V3,
  kostkaP: [-0.012, 0.045, 0.054] as V3,
  biodroL: [0, 0.315, -0.046] as V3,
  kolanoL: [0.03, 0.182, -0.05] as V3,
  kostkaL: [0.035, 0.045, -0.054] as V3,
  szyja: [0.006, 0.494, 0] as V3,
  glowa: [-0.004, 0.572, 0] as V3,
};
const KID_BONES: Record<string, Bone> = {
  tulow: { a: [0, 0.315, 0], b: [0.004, 0.49, 0] },
  glowa: { parent: "tulow", a: K.szyja, b: K.glowa },
  ramieL: { parent: "tulow", a: K.barkL, b: K.lokiecL },
  przedramieL: { parent: "ramieL", a: K.lokiecL, b: K.nadgarstekL },
  ramieP: { parent: "tulow", a: K.barkP, b: K.lokiecP },
  przedramieP: { parent: "ramieP", a: K.lokiecP, b: K.nadgarstekP },
  udoP: { parent: "tulow", a: K.biodroP, b: K.kolanoP },
  lydkaP: { parent: "udoP", a: K.kolanoP, b: K.kostkaP },
  udoL: { parent: "tulow", a: K.biodroL, b: K.kolanoL },
  lydkaL: { parent: "udoL", a: K.kolanoL, b: K.kostkaL },
};
/** Podskok z radości: obie ręce w górę, nogi podkurczone, głowa jeszcze trochę do tyłu. */
const KID_GEST: Aims = {
  glowa: [-0.24, 0.97, 0],
  // ręce w literę V na boki postaci – z ukosa widać wtedy obie, po dwóch stronach głowy
  ramieL: [0.12, 0.84, -0.52],
  przedramieL: [0.06, 0.92, -0.38],
  ramieP: [0.12, 0.84, 0.52],
  przedramieP: [0.06, 0.92, 0.38],
  udoP: [-0.05, -0.95, 0.3],
  lydkaP: [-0.5, -0.82, 0.28],
  udoL: [0.22, -0.93, -0.3],
  lydkaL: [-0.3, -0.9, -0.32],
};

/**
 * Uczeń z plecakiem: patrzy w górę na rysunek i pokazuje go palcem; drugą ręką trzyma szelkę plecaka.
 * Obie pozy zużywają te same liczby losowe, więc przejście między nimi to ruch tych samych cząstek.
 */
export function kid(n: number, r: Rng, pose: FigurePose = "stoi"): Cloud {
  const b = new CloudBuilder();
  const bone = rig(KID_BONES, pose === "gest" ? KID_GEST : {});
  const tilt = 0.6; // głowa odchylona do tyłu
  const head = K.glowa;
  const face: V3 = [Math.cos(tilt), Math.sin(tilt), 0];
  // wszystko w ciepłym świetle (człowiek); części różnią się odcieniem, żeby dało się je odróżnić
  const skin = { tone: -1, size: 0.9 };
  const hoodie = { tone: -0.84, size: 0.84 };
  const pants = { tone: -0.66, size: 0.8 };
  const shoe = { tone: -0.45, size: 0.88 };
  const pack = { tone: -0.5, size: 0.84 };
  const strap = { tone: -0.3, size: 0.78 };
  // ręka wskazująca: dłoń i palec leżą na przedłużeniu przedramienia
  const point = norm(sub(K.nadgarstekL, K.lokiecL));
  const handL = add(K.nadgarstekL, scale(point, 0.02));
  const handP = add(K.nadgarstekP, scale(norm(sub(K.nadgarstekP, K.lokiecP)), 0.014));
  const limbs: Limb[] = [
    // nogi (lewa wysunięta o pół kroku) i buty
    { bone: "udoP", solid: capsule(K.biodroP, K.kolanoP, 0.037), ...pants },
    { bone: "lydkaP", solid: capsule(K.kolanoP, K.kostkaP, 0.03), ...pants },
    { bone: "lydkaP", solid: ellipsoid([K.kostkaP[0] + 0.03, 0.022, K.kostkaP[2]], 0.052, 0.022, 0.03), ...shoe },
    { bone: "udoL", solid: capsule(K.biodroL, K.kolanoL, 0.037), ...pants },
    { bone: "lydkaL", solid: capsule(K.kolanoL, K.kostkaL, 0.03), ...pants },
    { bone: "lydkaL", solid: ellipsoid([K.kostkaL[0] + 0.03, 0.022, K.kostkaL[2]], 0.052, 0.022, 0.03), ...shoe },
    // biodra, bluza (dół szerszy od klatki piersiowej), barki, kaptur na karku
    { bone: "tulow", solid: ellipsoid([0, 0.305, 0], 0.05, 0.038, 0.07), ...pants },
    { bone: "tulow", solid: ellipsoid([0.004, 0.352, 0], 0.056, 0.06, 0.075), ...hoodie },
    { bone: "tulow", solid: ellipsoid([0.002, 0.418, 0], 0.054, 0.076, 0.083), ...hoodie },
    { bone: "tulow", solid: sphere(K.barkL, 0.031), ...hoodie },
    { bone: "tulow", solid: sphere(K.barkP, 0.031), ...hoodie },
    { bone: "tulow", solid: ellipsoid([-0.048, 0.48, 0], 0.034, 0.03, 0.056), ...hoodie },
    // plecak z kieszenią i szelkami
    { bone: "tulow", solid: roundBox([-0.094, 0.4, 0], [0.034, 0.078, 0.06], 0.024), ...pack },
    { bone: "tulow", solid: roundBox([-0.132, 0.372, 0], [0.012, 0.036, 0.04], 0.01), ...pack },
    ...[-1, 1].flatMap((z): Limb[] => [
      { bone: "tulow", solid: capsule([-0.06, 0.482, z * 0.052], [0.022, 0.488, z * 0.056], 0.011), ...strap, dens: 1.4 },
      { bone: "tulow", solid: capsule([0.022, 0.488, z * 0.056], [0.054, 0.42, z * 0.06], 0.011), ...strap, dens: 1.4 },
    ]),
    // szyja, głowa, nos, uszy
    { bone: "tulow", solid: capsule([0.004, 0.47, 0], [0.006, 0.508, 0], 0.024), ...skin },
    { bone: "glowa", solid: sphere(head, 0.068), ...skin, dens: 1.3 },
    { bone: "glowa", solid: sphere(add(head, scale(face, 0.07)), 0.012), ...skin, dens: 1.5 },
    { bone: "glowa", solid: ellipsoid([head[0] - 0.008, head[1] - 0.004, 0.066], 0.012, 0.016, 0.008), ...skin },
    { bone: "glowa", solid: ellipsoid([head[0] - 0.008, head[1] - 0.004, -0.066], 0.012, 0.016, 0.008), ...skin },
    // lewa ręka (dalsza od widza) pokazuje rysunek palcem wskazującym
    { bone: "ramieL", solid: capsule(K.barkL, K.lokiecL, 0.024), ...hoodie },
    { bone: "przedramieL", solid: capsule(K.lokiecL, K.nadgarstekL, 0.021), ...hoodie },
    { bone: "przedramieL", solid: sphere(handL, 0.021), ...skin, dens: 1.5 },
    { bone: "przedramieL", solid: capsule(add(handL, scale(point, 0.014)), add(handL, scale(point, 0.056)), 0.0078), ...skin, dens: 2.6 },
    // prawa ręka trzyma szelkę plecaka
    { bone: "ramieP", solid: capsule(K.barkP, K.lokiecP, 0.024), ...hoodie },
    { bone: "przedramieP", solid: capsule(K.lokiecP, K.nadgarstekP, 0.021), ...hoodie },
    { bone: "przedramieP", solid: sphere(handP, 0.021), ...skin, dens: 1.5 },
  ];
  const xf = place(WORLD.kidX, rotY(-0.52));
  scatter(
    b,
    limbs.map((l) => ({ ...l, xf: bone[l.bone]! })),
    Math.round(n * 0.88),
    r,
    xf,
  );

  // włosy: jaśniejsza od twarzy czupryna na czubku i z tyłu głowy, z grzywką nad czołem i sterczącymi kosmykami
  const hairAxis = norm([-Math.sin(tilt) * 0.85 - face[0] * 0.36, Math.cos(tilt) * 0.85 - face[1] * 0.36, 0]);
  const onHead = bone.glowa!;
  let made = 0;
  while (made < n * 0.12) {
    const d = onSphere(r);
    const k = dot(d, hairAxis);
    if (k < 0.1) continue;
    const tuft = (k > 0.72 ? 0.022 : 0.008) * r() * r();
    b.add(xf(onHead(add(head, scale(d, 0.072 + 0.008 * k + tuft)), false), false), { tone: -0.3, size: 0.74, n: xf(onHead(d, true), true) });
    made++;
  }
  return b.build(n, r);
}

/* ───────────────────────── robot ───────────────────────── */

// Lokalnie: +X przód (w stronę książki), +Y góra, −Z strona bliższa widza.
const ROBOT_HEAD: V3 = [0.014, 0.474, 0];
const ROBOT_BONES: Record<string, Bone> = {
  korpus: { a: [0, 0.2, 0], b: [0, 0.36, 0] },
  glowa: { parent: "korpus", a: [0.006, 0.398, 0], b: ROBOT_HEAD },
  ramieA: { parent: "korpus", a: [0, 0.335, -0.118], b: [0.19, 0.4, -0.142] },
  przedramieA: { parent: "ramieA", a: [0.19, 0.4, -0.142], b: [0.37, 0.494, -0.14] },
  ramieB: { parent: "korpus", a: [0, 0.335, 0.118], b: [0.014, 0.24, 0.128] },
};
/** „Ta-dam”: ręka, która pokazywała rysunek, idzie wysoko w górę, druga odchyla się w bok. */
const ROBOT_GEST: Aims = {
  ramieA: [0.4, 0.86, -0.3],
  przedramieA: [0.12, 0.985, -0.1],
  ramieB: [0.3, -0.72, 0.62],
};

/** Życzliwy robot: patrzy w górę razem z dzieckiem, pokazuje rysunek ręką. */
export function robot(n: number, r: Rng, pose: FigurePose = "stoi"): Cloud {
  const b = new CloudBuilder();
  const bone = rig(ROBOT_BONES, pose === "gest" ? ROBOT_GEST : {});
  const tilt = rotZ(0.62);
  const headC = ROBOT_HEAD;
  const onHead = (p: V3): V3 => add(headC, apply3(tilt, p));
  const metal = { tone: 0.02, size: 0.8 };
  const limbs: Limb[] = [
    // stopy i nogi
    { bone: "korpus", solid: roundBox([0.022, 0.024, 0.056], [0.056, 0.022, 0.036], 0.012), ...metal },
    { bone: "korpus", solid: roundBox([0.022, 0.024, -0.056], [0.056, 0.022, 0.036], 0.012), ...metal },
    { bone: "korpus", solid: capsule([0, 0.05, 0.056], [0, 0.155, 0.056], 0.026), ...metal },
    { bone: "korpus", solid: capsule([0, 0.05, -0.056], [0, 0.155, -0.056], 0.026), ...metal },
    // korpus, szyja
    { bone: "korpus", solid: roundBox([0, 0.258, 0], [0.09, 0.106, 0.108], 0.032), ...metal },
    { bone: "korpus", solid: capsule([0, 0.36, 0], [0.006, 0.398, 0], 0.03), ...metal },
    // głowa odchylona do tyłu, „uszy”
    { bone: "glowa", solid: roundBox(headC, [0.102, 0.074, 0.112], 0.032, tilt), ...metal, dens: 1.2 },
    { bone: "glowa", solid: capsule(onHead([0, 0, 0.112]), onHead([0, 0, 0.136]), 0.03), ...metal },
    { bone: "glowa", solid: capsule(onHead([0, 0, -0.112]), onHead([0, 0, -0.136]), 0.03), ...metal },
    // ręka od strony widza pokazuje rysunek
    { bone: "ramieA", solid: capsule([0, 0.335, -0.118], [0.19, 0.4, -0.142], 0.022), ...metal },
    { bone: "przedramieA", solid: capsule([0.19, 0.4, -0.142], [0.37, 0.494, -0.14], 0.02), ...metal },
    { bone: "przedramieA", solid: sphere([0.386, 0.504, -0.14], 0.029), ...metal },
    // druga ręka opuszczona
    { bone: "ramieB", solid: capsule([0, 0.335, 0.118], [0.014, 0.24, 0.128], 0.022), ...metal },
    { bone: "ramieB", solid: sphere([0.016, 0.224, 0.128], 0.027), ...metal },
  ];
  const xf = place(WORLD.robotX, rotY(-2.62));
  scatter(
    b,
    limbs.map((l) => ({ ...l, xf: bone[l.bone]! })),
    Math.round(n * 0.8),
    r,
    xf,
  );

  const glow = { tone: 1, size: 1.15 };
  const head = (p: V3) => xf(bone.glowa!(onHead(p), false), false);
  // oczy: dwa świecące krążki na przodzie głowy (łagodnie pulsują)
  for (const z of [0.05, -0.05])
    for (let i = Math.round(n * 0.04); i > 0; i--) {
      const a = r() * TAU;
      const rad = 0.027 * Math.sqrt(r());
      b.add(head([0.104, 0.006 + rad * Math.cos(a), z + rad * Math.sin(a)]), { ...glow, u: 0, flow: 1.28 });
    }
  // antena z lampką
  for (let i = Math.round(n * 0.02); i > 0; i--) b.add(head([-0.02 + gauss(r) * 0.003, 0.074 + r() * 0.09, gauss(r) * 0.003]), { tone: 0.1, size: 0.7 });
  for (let i = Math.round(n * 0.04); i > 0; i--) {
    const d = scale(onSphere(r), 0.02);
    b.add(head([-0.02 + d[0], 0.176 + d[1], d[2]]), { ...glow, u: 0.5, flow: 1.28 });
  }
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
