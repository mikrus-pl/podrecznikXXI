import { CloudBuilder, type Cloud, type PointOpts } from "../../hero/cloud";
import type { HeroShape } from "../../hero/forms";
import { apply3, gauss, mul3, onSphere, rotX, rotY, rotZ, scale, TAU, type Rng, type V3 } from "../../hero/math";
import { ParticleFigure } from "../../hero/ParticleFigure";
import { useScene, useSceneValue } from "../kit";

/**
 * Trzy kształty galaktyk: spiralna (jak Droga Mleczna), eliptyczna i nieregularna.
 * Rysunek z cząstek (ten sam styl co scena otwarcia strony głównej) – do oglądania, nie do ustawiania.
 * Krok przewodnika wybiera ujęcie wartością `ksztalt`: `spiralna` | `eliptyczna` | `nieregularna`.
 *
 * Co jest prawdziwe, a co umowne:
 *  - spiralna ma proporcje Drogi Mlecznej: dysk o promieniu 50 tys. lat świetlnych, cienki (ok. 1/50 średnicy),
 *    zgrubienie z poprzeczką w środku, ramiona nachylone pod kątem ok. 13°; żółtozielony znacznik leży
 *    26 tys. lat świetlnych od środka, między ramionami – tam jest Słońce;
 *  - cieplejszy odcień = starsze gwiazdy (zgrubienie, galaktyka eliptyczna), chłodna biel = młodsze (ramiona);
 *  - jedna cząstka to nie jedna gwiazda: w prawdziwej galaktyce są ich setki miliardów.
 */

const R = 1.36; // promień dysku galaktyki spiralnej (przed powiększeniem `ZOOM`)
const ZOOM = 1.12; // dysk oglądamy z ukosa, więc w kadrze mieści się nieco większy
const SUN = 0.52; // odległość Słońca od środka jako część promienia dysku (26 z 50 tys. lat świetlnych)

/** Punkt dysku: kąt rośnie przeciwnie do ruchu wskazówek zegara, gdy patrzymy na dysk „z góry” (od strony +Y). */
const at = (rad: number, a: number, y = 0): V3 => [rad * Math.cos(a), y, -rad * Math.sin(a)];

function spiral(n: number, r: Rng): Cloud {
  const cloud = new CloudBuilder();
  const b = { add: (p: V3, o: PointOpts) => cloud.add(scale(p, ZOOM), o), get length() { return cloud.length; } };
  const pitch = 0.23; // tangens kąta nachylenia ramion
  const r0 = 0.2; // tu kończy się poprzeczka i zaczynają ramiona
  const arms = 4; // dwa ramiona główne (wychodzą z końców poprzeczki) i dwa słabsze
  const barA = 0.5;
  const armAngle = (rad: number, k: number) => Math.log(rad / r0) / pitch + (k * TAU) / arms + barA;

  // zgrubienie centralne z poprzeczką – stare gwiazdy
  const u = at(1, barA);
  const v = at(1, barA + TAU / 4);
  for (let i = Math.round(n * 0.17); i > 0; i--) {
    const along = gauss(r) * 0.15;
    const across = gauss(r) * 0.082;
    b.add([u[0] * along + v[0] * across, gauss(r) * 0.062, u[2] * along + v[2] * across], { tone: -0.62, size: 0.46 + r() * 0.22 });
  }
  // kuliste halo: rzadkie stare gwiazdy i gromady wokół dysku
  for (let i = Math.round(n * 0.025); i > 0; i--) b.add(scale(onSphere(r), 0.25 + r() * 1.05), { tone: -0.4, size: 0.4 });

  // znacznik Słońca: punkt i cienkie kółko w płaszczyźnie dysku. Poprzeczka jest odchylona o ok. 27°
  // od linii Słońce–środek Galaktyki; Słońce leży w przerwie między ramionami.
  const sun = at(SUN * R, barA + 0.47);
  for (let i = Math.round(n * 0.006); i > 0; i--) b.add([sun[0] + gauss(r) * 0.012, gauss(r) * 0.012, sun[2] + gauss(r) * 0.012], { tone: 1, size: 1.05 });
  for (let i = Math.round(n * 0.012); i > 0; i--) {
    const a = r() * TAU;
    b.add([sun[0] + 0.085 * Math.cos(a), gauss(r) * 0.004, sun[2] + 0.085 * Math.sin(a)], { tone: 0.95, size: 0.62 });
  }

  // dysk: gęstość maleje od środka, gwiazdy skupiają się w ramionach (spirale logarytmiczne)
  while (b.length < n) {
    const rad = r0 * 0.8 + -Math.log(1 - r() * 0.985) * 0.37;
    if (rad > R) continue;
    const edge = Math.min(1, (R - rad) / 0.22);
    if (r() < 0.7) {
      const k = Math.floor(r() * arms);
      if (k % 2 === 1 && r() < 0.5) continue;
      const a = armAngle(Math.max(rad, r0), k) + (gauss(r) * (0.03 + 0.055 * rad)) / rad;
      const young = r() < 0.05;
      b.add(at(rad, a, gauss(r) * 0.02), { tone: young ? 0.1 : 0, size: (young ? 1.0 : 0.52 + r() * 0.2) * (0.6 + 0.4 * edge) });
    } else {
      b.add(at(rad, r() * TAU, gauss(r) * 0.028), { tone: -0.25, size: 0.42 * (0.6 + 0.4 * edge) });
    }
  }
  return cloud.build(n, r);
}

function elliptical(n: number, r: Rng): Cloud {
  const b = new CloudBuilder();
  const a = 0.33;
  while (b.length < n) {
    // gęstość rośnie stromo ku środkowi i gładko gaśnie na zewnątrz (profil Hernquista), bez dysku i ramion
    const s = Math.sqrt(r() * 0.66);
    const rad = (a * s) / (1 - s);
    const d = onSphere(r);
    b.add([d[0] * rad, d[1] * rad * 0.68, d[2] * rad * 0.84], { tone: -0.7 + r() * 0.25, size: 0.4 + 0.3 * Math.min(1, rad) });
  }
  return b.build(n, r);
}

function irregular(n: number, r: Rng): Cloud {
  const b = new CloudBuilder();
  // Nieforemny korpus z kilku nachodzących na siebie obłoków, jasna poprzeczka przesunięta względem środka,
  // pasmo wyciągnięte łukiem w bok i kilka skupisk młodych gwiazd różnej wielkości – głównie po jednej stronie.
  const blobs: { c: V3; s: V3; w: number; tone: number; size: number; turn?: number }[] = [
    { c: [0.02, 0, 0.02], s: [0.4, 0.13, 0.3], w: 0.27, tone: -0.3, size: 0.5 },
    { c: [0.4, 0.06, -0.2], s: [0.3, 0.12, 0.24], w: 0.17, tone: -0.2, size: 0.48 },
    { c: [-0.38, -0.05, 0.24], s: [0.28, 0.1, 0.2], w: 0.12, tone: -0.2, size: 0.46 },
    { c: [-0.1, 0.01, 0.06], s: [0.34, 0.05, 0.085], w: 0.17, tone: -0.5, size: 0.56, turn: 0.6 },
    { c: [0.52, 0.08, 0.2], s: [0.085, 0.06, 0.08], w: 0.04, tone: 0.05, size: 0.62 },
    { c: [0.74, 0.12, -0.12], s: [0.05, 0.04, 0.05], w: 0.018, tone: 0.05, size: 0.62 },
    { c: [0.3, -0.03, -0.44], s: [0.065, 0.045, 0.06], w: 0.026, tone: 0.05, size: 0.62 },
    { c: [-0.2, 0.03, -0.32], s: [0.04, 0.03, 0.04], w: 0.012, tone: 0.05, size: 0.6 },
    { c: [-0.62, -0.08, 0.36], s: [0.055, 0.04, 0.05], w: 0.02, tone: 0.05, size: 0.62 },
  ];
  const total = blobs.reduce((x, k) => x + k.w, 0) + 0.13;
  for (const k of blobs) {
    const m = k.turn ? rotY(k.turn) : null;
    for (let i = Math.round((n * k.w) / total); i > 0; i--) {
      let p: V3 = [gauss(r) * k.s[0], gauss(r) * k.s[1], gauss(r) * k.s[2]];
      if (m) p = apply3(m, p);
      b.add([k.c[0] + p[0], k.c[1] + p[1], k.c[2] + p[2]], { tone: k.tone, size: k.size * (0.8 + r() * 0.4) });
    }
  }
  // pasmo gwiazd wyciągnięte łukiem – ślad po spotkaniu z większą sąsiadką
  while (b.length < n) {
    const t = r();
    const a = 2.5 + t * 1.5;
    const rad = 0.62 + t * 0.52;
    const w = 0.05 + t * 0.09;
    b.add([rad * Math.cos(a) + gauss(r) * w, -0.04 - t * 0.14 + gauss(r) * 0.05, -rad * Math.sin(a) + gauss(r) * w], { tone: -0.1, size: 0.44 * (1 - t * 0.35) });
  }
  return b.build(n, r);
}

const SHAPES: Record<string, HeroShape> = {
  // patrzymy od strony północnego bieguna Galaktyki: obrót zgodny z ruchem wskazówek zegara, ramiona „wloką się”
  // za obrotem (zewnętrzne końce zostają z tyłu)
  spiralna: { build: spiral, rot: (t) => mul3(rotX(0.74), rotY(-t * 0.045)) },
  eliptyczna: { build: elliptical, rot: (t) => mul3(rotZ(0.3), rotY(t * 0.05)) },
  nieregularna: { build: irregular, rot: (t) => mul3(rotX(0.62), rotY(0.6 * Math.sin(t * 0.13) + 0.3)) },
};
const FIGURES = Object.keys(SHAPES);

export default function GalaktykiZCzastek() {
  const k = String(useSceneValue("ksztalt", "spiralna"));
  const { motion } = useScene();
  return <ParticleFigure figures={FIGURES} shapes={SHAPES} current={k} still={motion === 0} label="Galaktyka zbudowana z punktów światła: spiralna, eliptyczna albo nieregularna" />;
}
