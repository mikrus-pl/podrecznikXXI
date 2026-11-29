/**
 * Pomocnik sceny `chemia/bilans-i-masa-reakcji` (SVG, bez three.js): modele cząsteczek z lekcji o reakcjach
 * chemicznych (kl. VIII), lista reakcji ze współczynnikami, rozmieszczanie cząsteczek w kolumnach, przycisk.
 *
 * Modele są płaskie i umowne (jak w lekcji „Modele reakcji chemicznych”): kulka = atom w kolorze pierwiastka,
 * kreska = wiązanie (podwójne w O₂ i CO₂, potrójne w N₂). Związki jonowe (MgO, Al₂O₃, FeCl₃, HgO) rysujemy
 * tak samo – jako najmniejszy zestaw atomów ze wzoru.
 */
import { Atom, C, FONT, Wiazanie, promien } from "./svg-wspolne";

/** Masy atomowe zaokrąglone jak w lekcjach (u). */
export const MASA: Record<string, number> = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Al: 27, S: 32, Cl: 35.5, Ca: 40, Fe: 56, Cu: 64, Hg: 201 };

export interface Mol {
  wzor: string;
  /** nazwa w mianowniku („woda”) i dopełniaczu („wody”) – do schematu słownego i odczytywania równań */
  nazwa: string;
  dop: string;
  drobina: "atom" | "cząsteczka";
  /** atomy: symbol i położenie w jednostkach długości wiązania */
  atoms: [string, number, number][];
  bonds: [number, number, 1 | 2 | 3][];
}

export const MOLE: Record<string, Mol> = {
  H2: { wzor: "H2", nazwa: "wodór", dop: "wodoru", drobina: "cząsteczka", atoms: [["H", -0.45, 0], ["H", 0.45, 0]], bonds: [[0, 1, 1]] },
  O2: { wzor: "O2", nazwa: "tlen", dop: "tlenu", drobina: "cząsteczka", atoms: [["O", -0.5, 0], ["O", 0.5, 0]], bonds: [[0, 1, 2]] },
  N2: { wzor: "N2", nazwa: "azot", dop: "azotu", drobina: "cząsteczka", atoms: [["N", -0.5, 0], ["N", 0.5, 0]], bonds: [[0, 1, 3]] },
  Cl2: { wzor: "Cl2", nazwa: "chlor", dop: "chloru", drobina: "cząsteczka", atoms: [["Cl", -0.6, 0], ["Cl", 0.6, 0]], bonds: [[0, 1, 1]] },
  H2O: { wzor: "H2O", nazwa: "woda", dop: "wody", drobina: "cząsteczka", atoms: [["O", 0, -0.25], ["H", -0.72, 0.38], ["H", 0.72, 0.38]], bonds: [[0, 1, 1], [0, 2, 1]] },
  NH3: { wzor: "NH3", nazwa: "amoniak", dop: "amoniaku", drobina: "cząsteczka", atoms: [["N", 0, -0.3], ["H", -0.85, 0.3], ["H", 0, 0.72], ["H", 0.85, 0.3]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] },
  HCl: { wzor: "HCl", nazwa: "chlorowodór", dop: "chlorowodoru", drobina: "cząsteczka", atoms: [["H", -0.5, 0], ["Cl", 0.45, 0]], bonds: [[0, 1, 1]] },
  CH4: { wzor: "CH4", nazwa: "metan", dop: "metanu", drobina: "cząsteczka", atoms: [["C", 0, 0], ["H", -0.95, 0], ["H", 0.95, 0], ["H", 0, -0.95], ["H", 0, 0.95]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]] },
  CO2: { wzor: "CO2", nazwa: "tlenek węgla(IV)", dop: "tlenku węgla(IV)", drobina: "cząsteczka", atoms: [["O", -1, 0], ["C", 0, 0], ["O", 1, 0]], bonds: [[0, 1, 2], [1, 2, 2]] },
  H2O2: { wzor: "H2O2", nazwa: "nadtlenek wodoru", dop: "nadtlenku wodoru", drobina: "cząsteczka", atoms: [["H", -1.2, 0.45], ["O", -0.5, 0], ["O", 0.5, 0], ["H", 1.2, -0.45]], bonds: [[0, 1, 1], [1, 2, 1], [2, 3, 1]] },
  C: { wzor: "C", nazwa: "węgiel", dop: "węgla", drobina: "atom", atoms: [["C", 0, 0]], bonds: [] },
  Mg: { wzor: "Mg", nazwa: "magnez", dop: "magnezu", drobina: "atom", atoms: [["Mg", 0, 0]], bonds: [] },
  Al: { wzor: "Al", nazwa: "glin", dop: "glinu", drobina: "atom", atoms: [["Al", 0, 0]], bonds: [] },
  Fe: { wzor: "Fe", nazwa: "żelazo", dop: "żelaza", drobina: "atom", atoms: [["Fe", 0, 0]], bonds: [] },
  Hg: { wzor: "Hg", nazwa: "rtęć", dop: "rtęci", drobina: "atom", atoms: [["Hg", 0, 0]], bonds: [] },
  MgO: { wzor: "MgO", nazwa: "tlenek magnezu", dop: "tlenku magnezu", drobina: "cząsteczka", atoms: [["Mg", -0.55, 0], ["O", 0.55, 0]], bonds: [[0, 1, 2]] },
  CuO: { wzor: "CuO", nazwa: "tlenek miedzi(II)", dop: "tlenku miedzi(II)", drobina: "cząsteczka", atoms: [["Cu", -0.55, 0], ["O", 0.55, 0]], bonds: [[0, 1, 2]] },
  FeS: { wzor: "FeS", nazwa: "siarczek żelaza(II)", dop: "siarczku żelaza(II)", drobina: "cząsteczka", atoms: [["Fe", -0.6, 0], ["S", 0.6, 0]], bonds: [[0, 1, 2]] },
  HgO: { wzor: "HgO", nazwa: "tlenek rtęci(II)", dop: "tlenku rtęci(II)", drobina: "cząsteczka", atoms: [["Hg", -0.55, 0], ["O", 0.55, 0]], bonds: [[0, 1, 2]] },
  Al2O3: {
    wzor: "Al2O3",
    nazwa: "tlenek glinu",
    dop: "tlenku glinu",
    drobina: "cząsteczka",
    atoms: [["O", -1.7, 0.35], ["Al", -0.85, -0.3], ["O", 0, 0.35], ["Al", 0.85, -0.3], ["O", 1.7, 0.35]],
    bonds: [[0, 1, 2], [1, 2, 1], [2, 3, 1], [3, 4, 2]],
  },
  FeCl3: { wzor: "FeCl3", nazwa: "chlorek żelaza(III)", dop: "chlorku żelaza(III)", drobina: "cząsteczka", atoms: [["Fe", 0, 0.1], ["Cl", -1.05, 0.5], ["Cl", 1.05, 0.5], ["Cl", 0, -1]], bonds: [[0, 1, 1], [0, 2, 1], [0, 3, 1]] },
};

export interface Reakcja {
  sub: string[];
  prod: string[];
  /** poprawne (najmniejsze całkowite) współczynniki: najpierw substraty, potem produkty */
  wsp: number[];
  /** warunek albo katalizator nad strzałką: wzór („MnO2”) lub napis („T”) */
  nad?: string;
  /** zjawisko fizyczne – drobiny zostają te same (dla porównania z reakcją) */
  fizyczne?: boolean;
  /** własne nazwy do schematu słownego (zamiast nazw substancji) */
  nazwySub?: string[];
  nazwyProd?: string[];
}

export const REAKCJE: Record<string, Reakcja> = {
  woda: { sub: ["H2", "O2"], prod: ["H2O"], wsp: [2, 1, 2] },
  amoniak: { sub: ["N2", "H2"], prod: ["NH3"], wsp: [1, 3, 2] },
  magnez: { sub: ["Mg", "O2"], prod: ["MgO"], wsp: [2, 1, 2] },
  glin: { sub: ["Al", "O2"], prod: ["Al2O3"], wsp: [4, 3, 2] },
  zelazo: { sub: ["Fe", "Cl2"], prod: ["FeCl3"], wsp: [2, 3, 2] },
  metan: { sub: ["CH4", "O2"], prod: ["CO2", "H2O"], wsp: [1, 2, 1, 2] },
  chlorowodor: { sub: ["H2", "Cl2"], prod: ["HCl"], wsp: [1, 1, 2] },
  wegiel: { sub: ["C", "O2"], prod: ["CO2"], wsp: [1, 1, 1] },
  nadtlenek: { sub: ["H2O2"], prod: ["H2O", "O2"], wsp: [2, 2, 1], nad: "MnO2" },
  rtec: { sub: ["HgO"], prod: ["Hg", "O2"], wsp: [2, 2, 1], nad: "T" },
  topnienie: { sub: ["H2O"], prod: ["H2O"], wsp: [3, 3], fizyczne: true, nad: "ogrzewanie", nazwySub: ["lód"], nazwyProd: ["woda (ciecz)"] },
};

/** Liczba atomów każdego pierwiastka dla listy (cząsteczka, ile sztuk). */
export function policzAtomy(mols: string[], ile: number[]): Record<string, number> {
  const out: Record<string, number> = {};
  mols.forEach((m, i) => {
    for (const [el] of MOLE[m]!.atoms) out[el] = (out[el] ?? 0) + (ile[i] ?? 0);
  });
  return out;
}

export function masaCzasteczki(m: string): number {
  return MOLE[m]!.atoms.reduce((s, [el]) => s + (MASA[el] ?? 0), 0);
}

export function nwd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y) [x, y] = [y, x % y];
  return x || 1;
}

/** Liczba po polsku bez zbędnych zer: 4 → „4”, 0.3 → „0,3”, 11.111 → „11,1”. */
export function licz(v: number, maxDigits = 2): string {
  const r = Math.round(v * 10 ** maxDigits) / 10 ** maxDigits;
  return r.toLocaleString("pl-PL", { maximumFractionDigits: maxDigits });
}

/** „1 cząsteczka”, „2 cząsteczki”, „5 cząsteczek”; „1 atom”, „2 atomy”, „5 atomów”. */
export function odmiana(n: number, drobina: "atom" | "cząsteczka"): string {
  const kilka = n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14);
  if (drobina === "atom") return n === 1 ? "atom" : kilka ? "atomy" : "atomów";
  return n === 1 ? "cząsteczka" : kilka ? "cząsteczki" : "cząsteczek";
}

/** Obrys cząsteczki w jednostkach wiązania (z zapasem na promień kulek). */
export function obrys(mol: Mol) {
  const xs = mol.atoms.map((a) => a[1]);
  const ys = mol.atoms.map((a) => a[2]);
  const x0 = Math.min(...xs);
  const x1 = Math.max(...xs);
  const y0 = Math.min(...ys);
  const y1 = Math.max(...ys);
  return { w: x1 - x0 + 1.05, h: y1 - y0 + 1.05, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
}

export interface Miejsce {
  /** środek obrysu cząsteczki */
  x: number;
  y: number;
}

/**
 * Rozmieszcza cząsteczki w kolumnach (jedna kolumna na substancję) w prostokącie x0…x0+w. `dol` – cząsteczki
 * układane od dołu (szalka wagi) zamiast wokół środka `y`. Zwraca wspólną skalę `u` (długość wiązania w px)
 * i miejsca dla każdej cząsteczki.
 */
export function rozmiesc(gatunki: { mol: Mol; n: number }[], x0: number, w: number, y: number, h: number, uMax: number, dol = false) {
  const cw = w / Math.max(1, gatunki.length);
  const wybor = gatunki.map(({ mol, n }) => {
    const o = obrys(mol);
    let best = { c: 1, u: 0 };
    for (let c = 1; c <= 3; c++) {
      const rows = Math.ceil(Math.max(1, n) / c);
      const u = Math.min(cw / (c * (o.w + 0.3)), h / (rows * (o.h + 0.3)));
      if (u > best.u + 1e-6) best = { c, u };
    }
    return best;
  });
  const u = Math.min(uMax, ...wybor.map((b) => b.u));
  const miejsca: Miejsce[][] = gatunki.map(({ mol, n }, gi) => {
    const o = obrys(mol);
    const c = Math.min(wybor[gi]!.c, Math.max(1, n));
    const rows = Math.ceil(Math.max(1, n) / c);
    const cellW = Math.min(cw / c, (o.w + 0.5) * u);
    const cellH = (o.h + 0.3) * u;
    const gx = x0 + cw * (gi + 0.5) - (c * cellW) / 2;
    const out: Miejsce[] = [];
    for (let i = 0; i < n; i++) {
      const col = i % c;
      const row = Math.floor(i / c);
      const inRow = row === rows - 1 ? n - row * c : c;
      const shift = ((c - inRow) * cellW) / 2;
      out.push({
        x: gx + shift + (col + 0.5) * cellW,
        y: dol ? y - (row + 0.5) * cellH : y - (rows * cellH) / 2 + (row + 0.5) * cellH,
      });
    }
    return out;
  });
  return { u, miejsca, cw };
}

/** Położenie atomu `i` cząsteczki ustawionej środkiem obrysu w (x, y). */
export function pozycjaAtomu(mol: Mol, i: number, x: number, y: number, u: number): [number, number] {
  const o = obrys(mol);
  const a = mol.atoms[i]!;
  return [x + (a[1] - o.cx) * u, y + (a[2] - o.cy) * u];
}

/** Promień kulki przy skali `u`. */
export const rAtomu = (el: string, u: number) => promien(el, 0.42 * u);

/** Cały model cząsteczki (wiązania + kulki). */
export function Czasteczka({ mol, x, y, u, opacity = 1 }: { mol: Mol; x: number; y: number; u: number; opacity?: number }) {
  const pos = mol.atoms.map((_, i) => pozycjaAtomu(mol, i, x, y, u));
  return (
    <g opacity={opacity}>
      {mol.bonds.map(([a, b, k], i) => (
        <Wiazanie key={`b${i}`} x1={pos[a]![0]} y1={pos[a]![1]} x2={pos[b]![0]} y2={pos[b]![1]} krotnosc={k} width={Math.max(1.6, u * 0.1)} />
      ))}
      {mol.atoms.map(([el], i) => (
        <Atom key={i} x={pos[i]![0]} y={pos[i]![1]} el={el} r={rAtomu(el, u)} />
      ))}
    </g>
  );
}

/** Przycisk w scenie (min. 40 px wysokości). */
export function Przycisk({
  x,
  y,
  w,
  h = 40,
  label,
  onClick,
  tone = "accent",
  fs = 17,
  disabled = false,
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  label: string;
  onClick: () => void;
  tone?: "accent" | "muted";
  fs?: number;
  disabled?: boolean;
}) {
  const col = tone === "accent" ? C.accent : C.muted;
  return (
    <g
      className="bm-btn"
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-disabled={disabled}
      opacity={disabled ? 0.35 : 1}
      style={{ cursor: disabled ? "default" : "pointer" }}
      onClick={(e) => {
        e.stopPropagation();
        if (!disabled) onClick();
      }}
      onKeyDown={(e) => {
        if (!disabled && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={h} rx={Math.min(20, h / 2)} fill={col} fillOpacity={0.14} stroke={col} strokeWidth={1.6} />
      <text x={x + w / 2} y={y + h / 2 + fs * 0.35} textAnchor="middle" fontSize={fs} fontWeight={600} fill={col} fontFamily={FONT}>
        {label}
      </text>
    </g>
  );
}

/** Związki do prawa stałości składu: pierwiastek A i B oraz liczby atomów we wzorze. */
export const ZWIAZKI: Record<string, { mol: string; A: string; B: string; nA: number; nB: number; dopA: string; dopB: string }> = {
  MgO: { mol: "MgO", A: "Mg", B: "O", nA: 1, nB: 1, dopA: "magnezu", dopB: "tlenu" },
  H2O: { mol: "H2O", A: "H", B: "O", nA: 2, nB: 1, dopA: "wodoru", dopB: "tlenu" },
  CuO: { mol: "CuO", A: "Cu", B: "O", nA: 1, nB: 1, dopA: "miedzi", dopB: "tlenu" },
  FeS: { mol: "FeS", A: "Fe", B: "S", nA: 1, nB: 1, dopA: "żelaza", dopB: "siarki" },
  CO2: { mol: "CO2", A: "C", B: "O", nA: 1, nB: 2, dopA: "węgla", dopB: "tlenu" },
};

/** Stosunek masowy A : B z mas atomowych, skrócony (np. MgO → 3 : 2). */
export function stosunekMasowy(z: keyof typeof ZWIAZKI | string) {
  const d = ZWIAZKI[z] ?? ZWIAZKI.MgO!;
  const a = d.nA * (MASA[d.A] ?? 1);
  const b = d.nB * (MASA[d.B] ?? 1);
  const g = nwd(a, b);
  return { a, b, pa: a / g, pb: b / g };
}
