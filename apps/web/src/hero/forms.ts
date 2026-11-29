/**
 * Kształty, które książka „wyświetla” nad sobą w scenie otwarcia. Każdy to rysunek z prawdziwej lekcji
 * (podpis prowadzi do niej), zbudowany z punktów w układzie o promieniu ok. 1,3.
 * Fakty mają się zgadzać: helisa DNA jest prawoskrętna, pola E i B fali drgają w zgodnej fazie
 * i prostopadle do siebie, ostrosłup zajmuje 1/3 graniastosłupa, linie pola biegną od N do S.
 */
import { CloudBuilder, line, scatter, sphere, tube, roundBox, type Cloud, type Part } from "./cloud";
import { add, apply3, basis, cross, gauss, lerp, mul3, norm, onSphere, rotX, rotY, rotZ, scale, sub, TAU, type M3, type Rng, type V3 } from "./math";

export interface HeroForm {
  id: string;
  title: string;
  note: string;
  subjectId: string;
  subject: string;
  grade: string;
  href: string;
  build(n: number, r: Rng): Cloud;
  /** Ustawienie i ruch kształtu w czasie (sekundy). */
  rot(t: number): M3;
}

/* ───────────────────────── atom ───────────────────────── */

function atom(n: number, r: Rng): Cloud {
  const b = new CloudBuilder();
  // jądro: 13 nukleonów (środek + wierzchołki dwudziestościanu), protony limonkowe
  const phi = (1 + Math.sqrt(5)) / 2;
  const k = 0.118 / Math.hypot(1, phi);
  const ico: V3[] = [
    [0, 1, phi],
    [0, -1, phi],
    [0, 1, -phi],
    [0, -1, -phi],
    [1, phi, 0],
    [-1, phi, 0],
    [1, -phi, 0],
    [-1, -phi, 0],
    [phi, 0, 1],
    [-phi, 0, 1],
    [phi, 0, -1],
    [-phi, 0, -1],
  ];
  const parts: Part[] = [{ solid: sphere([0, 0, 0], 0.074), tone: 0.9, size: 1 }];
  ico.forEach((v, i) => parts.push({ solid: sphere(scale(v, k), 0.074), tone: i % 2 === 0 ? 0.9 : 0, size: 1 }));
  scatter(b, parts, Math.round(n * 0.16), r);

  // trzy orbity – uproszczony model; po każdej biegnie jeden elektron (impuls)
  const R = 1.14;
  for (let o = 0; o < 3; o++) {
    const rot = mul3(rotY((o * TAU) / 3 + 0.4), rotX(1.12));
    const m = Math.round(n * 0.13);
    for (let i = 0; i < m; i++) {
      const a = r() * TAU;
      const rr = R + gauss(r) * 0.009;
      b.add(apply3(rot, [rr * Math.cos(a), gauss(r) * 0.009, rr * Math.sin(a)]), {
        u: a / TAU + o / 3,
        flow: 1.3 + o * 0.04,
        tone: 0.1,
        size: 0.78,
      });
    }
  }

  // chmura elektronowa – rzadka mgiełka wokół jądra (bliższa prawdy niż orbity)
  while (b.length < n) {
    const rad = Math.abs(0.56 + gauss(r) * 0.3);
    if (rad < 0.22 || rad > 1.08) continue;
    b.add(scale(onSphere(r), rad), { tone: 0, size: 0.5 });
  }
  return b.build(n, r);
}

/* ───────────────────────── DNA ───────────────────────── */

function dna(n: number, r: Rng): Cloud {
  const b = new CloudBuilder();
  const turns = 2.3;
  const H = 2.66;
  const R = 0.47;
  const groove = TAU * 0.38; // nierówne bruzdy: nici nie leżą dokładnie naprzeciw siebie
  // helisa prawoskrętna (jak w DNA typu B)
  const helix = (t: number, ph: number): V3 => {
    const a = t * turns * TAU + ph;
    return [R * Math.cos(a), (t - 0.5) * H, -R * Math.sin(a)];
  };
  const steps = 220;
  [0, groove].forEach((ph, s) => {
    const pts: V3[] = [];
    for (let i = 0; i <= steps; i++) pts.push(helix(i / steps, ph));
    tube(b, pts, () => 0.05, Math.round(n * 0.265), r, (t) => ({ u: t + s * 0.5, flow: 2.2, tone: 0.08, size: 0.9 }));
  });

  // pary zasad: dwie połówki szczebla (dłuższa i krótsza), w środku przerwa – wiązania wodorowe
  const pairs = 24;
  const per = Math.floor((n * 0.42) / pairs);
  for (let k = 0; k < pairs; k++) {
    const t = (k + 0.5) / pairs;
    const A = helix(t, 0);
    const B = helix(t, groove);
    const flip = r() < 0.5;
    const split = flip ? 0.42 : 0.58;
    for (let i = 0; i < per; i++) {
      const s = 0.07 + r() * 0.86;
      if (Math.abs(s - split) < 0.03) continue;
      const p = lerp(A, B, s);
      b.add([p[0] + gauss(r) * 0.013, p[1] + gauss(r) * 0.013, p[2] + gauss(r) * 0.013], {
        tone: s < split !== flip ? 0.78 : 0,
        size: 0.82,
      });
    }
  }

  // mgiełka wokół – cząsteczka „w roztworze”
  while (b.length < n) {
    const a = r() * TAU;
    const rad = 0.3 + Math.abs(gauss(r)) * 0.42;
    b.add([rad * Math.cos(a), (r() - 0.5) * H * 1.05, rad * Math.sin(a)], { tone: 0, size: 0.42 });
  }
  return b.build(n, r);
}

/* ───────────────────────── ułamek 3/4 ───────────────────────── */

function fraction(n: number, r: Rng): Cloud {
  const b = new CloudBuilder();
  const R = 1.14;
  const h = 0.36;
  const parts = 4;
  const taken = 3;
  for (let k = 0; k < parts; k++) {
    const a0 = (k * TAU) / parts + 0.02;
    const a1 = ((k + 1) * TAU) / parts - 0.02;
    const mid = (a0 + a1) / 2;
    const on = k < taken;
    // każdy klin odsunięty odrobinę od środka (szczelina); „wyjęta” ćwiartka wyraźnie dalej i wyżej
    const out = on ? 0.035 : 0.46;
    const lift = on ? 0 : 0.14;
    const off: V3 = [Math.cos(mid) * out, lift, Math.sin(mid) * out];
    const tone = on ? 0.66 : 0;
    const total = Math.round(n * (on ? 0.275 : 0.165));
    const put = (p: V3, nrm: V3 | null, size: number, t = tone) => b.add(add(p, off), { tone: t, size, n: nrm });
    const ang = () => a0 + r() * (a1 - a0);
    const count = (share: number) => Math.round(total * share);

    for (let i = count(0.3); i > 0; i--) {
      const rad = R * Math.sqrt(r());
      const a = ang();
      put([rad * Math.cos(a), h / 2, rad * Math.sin(a)], [0, 1, 0], 0.66);
    }
    for (let i = count(0.07); i > 0; i--) {
      const rad = R * Math.sqrt(r());
      const a = ang();
      put([rad * Math.cos(a), -h / 2, rad * Math.sin(a)], [0, -1, 0], 0.55);
    }
    for (let i = count(0.17); i > 0; i--) {
      const a = ang();
      put([R * Math.cos(a), (r() - 0.5) * h, R * Math.sin(a)], [Math.cos(a), 0, Math.sin(a)], 0.66);
    }
    for (const [a, sgn] of [
      [a0, 1],
      [a1, -1],
    ] as const) {
      const nrm: V3 = [Math.sin(a) * sgn, 0, -Math.cos(a) * sgn];
      for (let i = count(0.1); i > 0; i--) {
        const rad = R * r();
        put([rad * Math.cos(a), (r() - 0.5) * h, rad * Math.sin(a)], nrm, 0.62);
      }
    }
    // krawędzie – dzięki nim klin jest czytelny także w małym rozmiarze
    const edge = on ? Math.min(1, tone + 0.25) : 0.1;
    const j = () => gauss(r) * 0.005;
    for (const y of [h / 2, -h / 2]) {
      const m = count(y > 0 ? 0.07 : 0.035);
      for (let i = m; i > 0; i--) {
        const a = ang();
        put([R * Math.cos(a) + j(), y + j(), R * Math.sin(a) + j()], null, 1, edge);
      }
      for (const a of [a0, a1])
        for (let i = count(y > 0 ? 0.045 : 0.02); i > 0; i--) {
          const rad = R * r();
          put([rad * Math.cos(a) + j(), y + j(), rad * Math.sin(a) + j()], null, 1, edge);
        }
    }
    for (const [rad, a] of [
      [0, mid],
      [R, a0],
      [R, a1],
    ] as const)
      for (let i = count(0.014); i > 0; i--) put([rad * Math.cos(a) + j(), (r() - 0.5) * h, rad * Math.sin(a) + j()], null, 1, edge);
  }
  return b.build(n, r);
}

/* ───────────────────────── fala elektromagnetyczna ───────────────────────── */

function wave(n: number, r: Rng): Cloud {
  const b = new CloudBuilder();
  const L = 3.0;
  const lam = 1.2;
  const A = 0.6;
  const kx = TAU / lam;
  const s = (x: number) => Math.sin(kx * (x + L / 2));
  const flow = 3.5;
  const j = () => gauss(r) * 0.007;

  // oś – kierunek biegu fali, z grotem
  line(b, [-L / 2 - 0.08, 0, 0], [L / 2 + 0.16, 0, 0], Math.round(n * 0.05), r, { tone: 0, size: 0.8, jitter: 0.005 });
  for (let i = Math.round(n * 0.012); i > 0; i--) {
    const t = r();
    const a = r() * TAU;
    b.add([L / 2 + 0.16 + t * 0.12, Math.cos(a) * 0.045 * (1 - t), Math.sin(a) * 0.045 * (1 - t)], { tone: 0, size: 0.8 });
  }

  // pole elektryczne (pion, limonka) i magnetyczne (poziom) – w zgodnej fazie, prostopadłe do siebie
  for (const el of [true, false]) {
    const tone = el ? 0.85 : 0;
    for (let i = Math.round(n * 0.16); i > 0; i--) {
      const x = (r() - 0.5) * L;
      const v = A * s(x);
      b.add(el ? [x + j(), v + j(), j()] : [x + j(), j(), v + j()], { u: x / L + 0.5, flow, tone, size: el ? 0.95 : 0.8 });
    }
    // strzałki pola: prążki od osi do krzywej
    const stripes = 40;
    for (let i = Math.round(n * 0.3); i > 0; i--) {
      const x = ((Math.floor(r() * stripes) + 0.5) / stripes - 0.5) * L;
      const v = A * s(x) * Math.sqrt(r());
      b.add(el ? [x + j() * 0.6, v, j() * 0.6] : [x + j() * 0.6, j() * 0.6, v], { u: x / L + 0.5, flow, tone: tone * 0.7, size: el ? 0.6 : 0.46 });
    }
  }
  while (b.length < n) {
    const x = (r() - 0.5) * L;
    const a = r() * TAU;
    const rad = A * (0.6 + r() * 0.75);
    b.add([x, rad * Math.cos(a), rad * Math.sin(a)], { tone: 0, size: 0.38 });
  }
  return b.build(n, r);
}

/* ───────────────────────── neuron ───────────────────────── */

function neuron(n: number, r: Rng): Cloud {
  const b = new CloudBuilder();
  const soma: V3 = [-0.74, 0.4, 0];
  const end: V3 = [0.86, -0.46, 0.08];
  const axis = norm(sub(end, soma));

  scatter(b, [{ solid: sphere(soma, 0.23), tone: 0.05, size: 0.85 }], Math.round(n * 0.13), r);
  // jądro komórki
  for (let i = Math.round(n * 0.03); i > 0; i--) b.add(add(soma, scale(onSphere(r), 0.07 * Math.cbrt(r()))), { tone: 0.8, size: 0.9 });

  // dendryty: rozgałęzione wypustki; impuls biegnie nimi DO ciała komórki
  // gęstość punktów na jednostkę powierzchni wypustek – dobrana tak, żeby dendryty wzięły ok. 1/3 cząstek
  const density = (n * 0.34) / 0.86;
  const grow = (start: V3, dir: V3, length: number, rad0: number, depth: number, phase: number) => {
    const pts: V3[] = [start];
    let d = dir;
    let p = start;
    const step = 0.045;
    const steps = Math.max(3, Math.round(length / step));
    for (let i = 0; i < steps; i++) {
      d = norm(add(d, scale(onSphere(r), 0.3)));
      p = add(p, scale(d, step));
      pts.push(p);
      if (depth > 0 && (i === Math.round(steps * 0.4) || i === Math.round(steps * 0.72))) {
        const [u, v] = basis(d);
        const a = r() * TAU;
        const side = add(scale(u, Math.cos(a)), scale(v, Math.sin(a)));
        grow(p, norm(add(scale(d, 0.6), scale(side, 0.8))), length * 0.55, rad0 * (1 - (i / steps) * 0.7) * 0.75, depth - 1, phase + 0.13);
      }
    }
    const cnt = Math.round(TAU * rad0 * 0.65 * length * density);
    tube(b, pts, (t) => rad0 * (1 - t * 0.72), cnt, r, (t) => ({ u: t * 0.6 + phase, flow: -1.42, tone: 0.05, size: 0.72 }));
  };
  const dendrites = 7;
  for (let k = 0; k < dendrites; k++) {
    let d: V3;
    do d = onSphere(r);
    while (d[0] * axis[0] + d[1] * axis[1] + d[2] * axis[2] > 0.15 || Math.abs(d[2]) > 0.75);
    grow(add(soma, scale(d, 0.17)), d, 0.36 + r() * 0.22, 0.042, 2, k / dendrites);
  }

  // akson z osłonką mielinową (zgrubienia) – impuls biegnie OD ciała komórki do zakończeń
  const c1: V3 = [-0.25, 0.3, 0.12];
  const c2: V3 = [0.3, -0.52, -0.1];
  const bez = (t: number): V3 => {
    const a = lerp(lerp(soma, c1, t), lerp(c1, c2, t), t);
    const c = lerp(lerp(c1, c2, t), lerp(c2, end, t), t);
    return lerp(a, c, t);
  };
  const axon: V3[] = [];
  for (let i = 5; i <= 100; i++) axon.push(bez(i / 100));
  const sheaths = 5;
  const axonRad = (t: number) => {
    const s = (t * sheaths) % 1;
    return s > 0.1 && s < 0.9 ? 0.064 : 0.024;
  };
  tube(b, axon, axonRad, Math.round(n * 0.3), r, (t) => ({ u: t * 0.78, flow: 1.34, tone: axonRad(t) > 0.03 ? 0.12 : 0.6, size: 0.85 }));

  // zakończenia aksonu z kolbkami
  const tips = 5;
  for (let k = 0; k < tips; k++) {
    const a = (k / (tips - 1) - 0.5) * 1.9;
    const d = norm(add(axis, [Math.sin(a) * 0.2, Math.sin(a) * 0.95, Math.cos(a * 2.1) * 0.5]));
    const tip = add(end, scale(d, 0.24 + r() * 0.06));
    tube(b, [end, lerp(end, tip, 0.5), tip], () => 0.012, Math.round(n * 0.012), r, (t) => ({ u: 0.78 + t * 0.2, flow: 1.34, tone: 0.2, size: 0.7 }));
    for (let i = Math.round(n * 0.01); i > 0; i--) b.add(add(tip, scale(onSphere(r), 0.036)), { u: 0.99, flow: 1.34, tone: 0.75, size: 0.85 });
  }
  while (b.length < n) {
    const t = r();
    const p = bez(t);
    b.add(add(p, scale(onSphere(r), 0.12 + r() * 0.3)), { tone: 0, size: 0.36 });
  }
  return b.build(n, r);
}

/* ───────────────────────── ostrosłup w graniastosłupie ───────────────────────── */

function pyramid(n: number, r: Rng): Cloud {
  const b = new CloudBuilder();
  const a = 0.84;
  const h = 1.68;
  const y0 = -h / 2;
  const base: V3[] = [
    [-a, y0, -a],
    [a, y0, -a],
    [a, y0, a],
    [-a, y0, a],
  ];
  const top = base.map((p): V3 => [p[0], y0 + h, p[2]]);
  const apex: V3 = [0, y0 + h, 0];
  const share = (s: number) => Math.round(n * s);

  // graniastosłup o tej samej podstawie i wysokości – sam szkielet
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    line(b, top[i]!, top[j]!, share(0.024), r, { tone: 0, size: 0.72 });
    line(b, base[i]!, top[i]!, share(0.024), r, { tone: 0, size: 0.72 });
  }
  // ostrosłup: krawędzie (impulsy biegną do wierzchołka), ściany, podstawa
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4;
    line(b, base[i]!, base[j]!, share(0.04), r, { tone: 0.85, size: 1, flow: 1.22 }, [i / 4, (i + 1) / 4]);
    line(b, base[i]!, apex, share(0.046), r, { tone: 0.85, size: 1, flow: 1.3 }, [i / 4, i / 4 + 1]);
    const nrm = norm(cross(sub(base[j]!, base[i]!), sub(apex, base[i]!)));
    for (let k = share(0.085); k > 0; k--) {
      let s = r();
      let t = r();
      if (s + t > 1) {
        s = 1 - s;
        t = 1 - t;
      }
      b.add(add(base[i]!, add(scale(sub(base[j]!, base[i]!), s), scale(sub(apex, base[i]!), t))), { tone: 0.42, size: 0.6, n: nrm });
    }
  }
  for (let k = share(0.07); k > 0; k--) b.add([(r() * 2 - 1) * a, y0, (r() * 2 - 1) * a], { tone: 0.3, size: 0.55, n: [0, -1, 0] });
  // wysokość (linia przerywana) i przekątne podstawy
  line(b, [0, y0, 0], apex, share(0.03), r, { tone: 0, size: 0.8, dash: 17 });
  line(b, base[0]!, base[2]!, share(0.014), r, { tone: 0, size: 0.6, dash: 21 });
  line(b, base[1]!, base[3]!, share(0.014), r, { tone: 0, size: 0.6, dash: 21 });
  // reszta graniastosłupa – „pozostałe dwie trzecie”: rzadki pył poza ostrosłupem
  while (b.length < n) {
    const p: V3 = [(r() * 2 - 1) * a, y0 + r() * h, (r() * 2 - 1) * a];
    const lim = a * (1 - (p[1] - y0) / h);
    if (Math.abs(p[0]) < lim && Math.abs(p[2]) < lim) continue;
    b.add(p, { tone: 0, size: 0.4 });
  }
  return b.build(n, r);
}

/* ───────────────────────── pole magnesu ───────────────────────── */

function magnet(n: number, r: Rng): Cloud {
  const b = new CloudBuilder();
  const hx = 0.5;
  const hy = 0.15;
  const bar = roundBox([0, 0, 0], [hx, hy, hy], 0.035);
  // sztabka: biegun N limonkowy, S jasny
  const m = Math.round(n * 0.3);
  for (let i = 0; i < m; i++) {
    const s = bar.sample(r);
    b.add(s.p, { tone: s.p[0] > 0 ? 0.9 : 0, size: 0.85, n: s.n });
  }
  // linie pola (kształt jak dla dipola: r = L·sin²θ) w ośmiu płaszczyznach wokół osi magnesu;
  // impulsy biegną po nich od N do S
  const Ls = [0.78, 1.08, 1.5, 2.3, 4.4];
  const planes = 8;
  const lim = 1.4;
  while (b.length < n * 0.97) {
    const li = Math.floor(r() * Ls.length);
    const L = Ls[li]!;
    const th = 0.04 + r() * (Math.PI - 0.08);
    const rad = L * Math.sin(th) ** 2;
    if (rad > lim) continue;
    const x = rad * Math.cos(th);
    const rho = rad * Math.sin(th);
    if (Math.abs(x) < hx + 0.02 && rho < hy + 0.02) continue;
    const phi = ((Math.floor(r() * planes) + (li % 2) * 0.5) / planes) * TAU;
    const fade = Math.min(1, (lim - rad) / 0.35);
    b.add([x + gauss(r) * 0.005, rho * Math.cos(phi) + gauss(r) * 0.005, rho * Math.sin(phi) + gauss(r) * 0.005], {
      u: th / Math.PI + li * 0.37,
      flow: 1.14,
      tone: 0.04,
      size: 0.3 + 0.34 * fade,
    });
  }
  while (b.length < n) {
    const sgn = r() < 0.5 ? -1 : 1;
    b.add(add([sgn * hx, 0, 0], scale(onSphere(r), 0.12 + r() * 0.2)), { tone: sgn > 0 ? 0.5 : 0, size: 0.36 });
  }
  return b.build(n, r);
}

/* ───────────────────────── rozsypane gwiazdy (stan początkowy) ───────────────────────── */

export function scatterForm(n: number, r: Rng): Cloud {
  const b = new CloudBuilder();
  for (let i = 0; i < n; i++) b.add([(r() - 0.5) * 15, (r() - 0.42) * 6.5, (r() - 0.7) * 11], { tone: r() < 0.08 ? 0.5 : 0, size: 0.45 + r() * 0.5 });
  return b.build(n, r);
}

/* ───────────────────────── lista ───────────────────────── */

export const HERO_FORMS: HeroForm[] = [
  {
    id: "atom",
    title: "Atom",
    note: "jądro i chmura elektronów",
    subjectId: "chemia",
    subject: "chemia",
    grade: "klasa VII",
    href: "/lekcja/pp2026-sp-7-chemia/budowa-atomu-i-czastki",
    build: atom,
    rot: (t) => mul3(rotX(0.22 + 0.1 * Math.sin(t * 0.19)), rotY(t * 0.2)),
  },
  {
    id: "dna",
    title: "DNA",
    note: "podwójna helisa – instrukcja życia",
    subjectId: "biologia",
    subject: "biologia",
    grade: "klasa VIII",
    href: "/lekcja/pp2026-sp-8-biologia/dna-instrukcja-zycia",
    build: dna,
    rot: (t) => mul3(rotZ(-0.3), rotY(t * 0.34)),
  },
  {
    id: "ulamek",
    title: "Ułamek 3/4",
    note: "trzy z czterech równych części",
    subjectId: "matematyka",
    subject: "matematyka",
    grade: "klasa IV",
    href: "/lekcja/pp2026-sp-4-matematyka/ulamek-jako-czesc-calosci",
    build: fraction,
    rot: (t) => mul3(rotX(0.66), rotY(t * 0.26 + 0.5)),
  },
  {
    id: "fala",
    title: "Fala elektromagnetyczna",
    note: "pole elektryczne i magnetyczne drgają razem",
    subjectId: "fizyka",
    subject: "fizyka",
    grade: "klasa VII",
    href: "/lekcja/pp2026-sp-7-fizyka/pole-elektromagnetyczne",
    build: wave,
    rot: (t) => mul3(rotY(-0.52 + 0.16 * Math.sin(t * 0.23)), mul3(rotZ(0.1), rotX(0.3 + t * 0.16))),
  },
  {
    id: "neuron",
    title: "Neuron",
    note: "impuls biegnie wzdłuż aksonu",
    subjectId: "biologia",
    subject: "biologia",
    grade: "klasa VII",
    href: "/lekcja/pp2026-sp-7-biologia/tkanka-nerwowa",
    build: neuron,
    rot: (t) => mul3(rotY(0.5 * Math.sin(t * 0.21)), rotX(0.16 * Math.sin(t * 0.16))),
  },
  {
    id: "ostroslup",
    title: "Ostrosłup",
    note: "jedna trzecia graniastosłupa",
    subjectId: "matematyka",
    subject: "matematyka",
    grade: "klasa VIII",
    href: "/lekcja/pp2026-sp-8-matematyka/objetosc-ostroslupow-skad-jedna-trzecia",
    build: pyramid,
    rot: (t) => mul3(rotX(0.27), rotY(t * 0.24 + 0.5)),
  },
  {
    id: "magnes",
    title: "Pole magnetyczne",
    note: "linie pola biegną od bieguna N do S",
    subjectId: "fizyka",
    subject: "fizyka",
    grade: "klasa VII",
    href: "/lekcja/pp2026-sp-7-fizyka/magnes-kompas-prad",
    build: magnet,
    rot: (t) => mul3(rotZ(0.16), mul3(rotY(0.45 + t * 0.2), rotX(t * 0.09))),
  },
];
