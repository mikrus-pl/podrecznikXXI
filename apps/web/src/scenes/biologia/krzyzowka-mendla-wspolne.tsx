/**
 * Pomocnik sceny `biologia/krzyzowka-mendla` (bez three.js): model krzyżówki jednogenowej.
 *
 * - `rodzic(tryb, kto, wartosc)` – genotyp rodzica jako dwa allele (żetony),
 * - `krzyzuj(ojciec, matka)` – cztery pola szachownicy Punnetta (allel z gamety ojca + allel z gamety matki),
 * - `opisPola(tryb, pole)` – fenotyp pola (podpis, kolor, klasa do liczenia),
 * - `licznik(tryb, pola)` – wiersze licznika: stosunek genotypów i fenotypów / prawdopodobieństwa,
 * - `useJedenPrzebieg` – krótka (< 2 s) animacja po zmianie stanu: czas od zera, sama staje.
 *
 * Kolory niosą znaczenie: allel prawidłowy – błękitny, allel z mutacją – różowy, chromosom Y – fioletowy;
 * w grochu allel ma barwę nasion, które daje (A – żółty, a – zielony).
 */
import { useEffect, useState } from "react";
import { B } from "./svg-wspolne";

/** "ab0" i "rh" (grupy krwi: allele Iᴬ, Iᴮ, i oraz D, d) dopisał zespół b78 – dawne tryby działają bez zmian. */
export type Tryb = "gen" | "plec" | "muko" | "hemo" | "ab0" | "rh";

export interface Allel {
  /** litera podstawowa: A, a, X, Y */
  base: string;
  /** indeks górny (H, h) – tylko hemofilia */
  sup?: string;
  /** kolejność zapisu w genotypie: dominujący/prawidłowy (0) → recesywny (1) → Y (2) */
  rank: number;
  color: string;
}

export const KOL = {
  zolty: "#e6c84f",
  zielony: "#7fc46b",
  prawidlowy: B.cyan,
  mutacja: B.pink,
  y: B.violet,
} as const;

const AL = {
  A_gen: { base: "A", rank: 0, color: KOL.zolty },
  a_gen: { base: "a", rank: 1, color: KOL.zielony },
  A_muko: { base: "A", rank: 0, color: KOL.prawidlowy },
  a_muko: { base: "a", rank: 1, color: KOL.mutacja },
  X: { base: "X", rank: 0, color: KOL.prawidlowy },
  Y: { base: "Y", rank: 2, color: KOL.y },
  XH: { base: "X", sup: "H", rank: 0, color: KOL.prawidlowy },
  Xh: { base: "X", sup: "h", rank: 1, color: KOL.mutacja },
  // grupy krwi – kolory jak antygeny w scenie `grupy-krwi` (A żółty, B błękitny, D fioletowy)
  IA: { base: "I", sup: "A", rank: 0, color: KOL.zolty },
  IB: { base: "I", sup: "B", rank: 1, color: KOL.prawidlowy },
  i0: { base: "i", rank: 2, color: B.muted },
  D: { base: "D", rank: 0, color: KOL.y },
  d: { base: "d", rank: 1, color: B.muted },
} satisfies Record<string, Allel>;

/** Kolory grup krwi w polach szachownicy. */
const GRUPA_KOL = { A: KOL.zolty, B: KOL.prawidlowy, AB: "#aaca9a", "0": B.muted } as const;

/** Allel grupy krwi z litery zapisu rodzica: „A” → Iᴬ, „B” → Iᴮ, „O” / „0” → i. */
const allelAB0 = (c: string): Allel => (c === "A" ? AL.IA : c === "B" ? AL.IB : AL.i0);

/** Genotyp rodzica. `kto`: "ojciec" (gamety u góry) albo "matka" (gamety z boku). */
export function rodzic(tryb: Tryb, kto: "ojciec" | "matka", v: string): [Allel, Allel] {
  if (tryb === "ab0") {
    // zapis: "AA", "AO", "BB", "BO", "AB", "OO" (O = allel i); inny zapis – Iᴬi
    const s = v.toUpperCase().replace(/0/g, "O");
    if (!/^[ABO]{2}$/.test(s)) return [AL.IA, AL.i0];
    return uporzadkuj(allelAB0(s[0]!), allelAB0(s[1]!));
  }
  if (tryb === "rh") {
    // zapis: "DD", "Dd", "dd" (także "AA", "Aa", "aa" – liczy się, ile jest wielkich liter)
    const wielkie = [...v].filter((c) => c !== c.toLowerCase()).length;
    return wielkie >= 2 ? [AL.D, AL.D] : wielkie === 1 ? [AL.D, AL.d] : [AL.d, AL.d];
  }
  if (tryb === "plec") return kto === "matka" ? [AL.X, AL.X] : [AL.X, AL.Y];
  if (tryb === "hemo") {
    if (kto === "matka") return v === "HH" ? [AL.XH, AL.XH] : v === "hh" ? [AL.Xh, AL.Xh] : [AL.XH, AL.Xh];
    return v === "hY" ? [AL.Xh, AL.Y] : [AL.XH, AL.Y];
  }
  const D = tryb === "muko" ? AL.A_muko : AL.A_gen;
  const R = tryb === "muko" ? AL.a_muko : AL.a_gen;
  return v === "AA" ? [D, D] : v === "aa" ? [R, R] : [D, R];
}

/** Zapis tekstowy allelu / genotypu (indeksy górne jako znaki Unicode). */
export const napisAllelu = (a: Allel) =>
  a.base + (a.sup === "H" ? "ᴴ" : a.sup === "h" ? "ʰ" : a.sup === "A" ? "ᴬ" : a.sup === "B" ? "ᴮ" : "");
export const napisGenotypu = (g: Allel[]) => g.map(napisAllelu).join("");

/** Para alleli w kolejności zapisu: wielka litera pierwsza, X przed Y. */
export const uporzadkuj = (a: Allel, b: Allel): [Allel, Allel] => (a.rank <= b.rank ? [a, b] : [b, a]);

export interface Pole {
  /** kolumna (gameta ojca 0/1) i wiersz (gameta matki 0/1) */
  kol: number;
  wiersz: number;
  genotyp: [Allel, Allel];
}

export function krzyzuj(ojciec: [Allel, Allel], matka: [Allel, Allel]): Pole[] {
  const pola: Pole[] = [];
  for (let w = 0; w < 2; w++) for (let k = 0; k < 2; k++) pola.push({ kol: k, wiersz: w, genotyp: uporzadkuj(ojciec[k]!, matka[w]!) });
  return pola;
}

export interface Opis {
  /** klasa fenotypu – do liczenia */
  klasa: string;
  /** podpis w polu (1–2 wiersze) */
  wiersze: string[];
  color: string;
}

/** Grupa krwi układu AB0 z genotypu: Iᴬ i Iᴮ są kodominujące, i – recesywny. */
export function grupaAB0(g: Allel[]): "A" | "B" | "AB" | "0" {
  const a = g.some((x) => x.sup === "A");
  const b = g.some((x) => x.sup === "B");
  return a && b ? "AB" : a ? "A" : b ? "B" : "0";
}

export function opisPola(tryb: Tryb, g: [Allel, Allel]): Opis {
  if (tryb === "ab0") {
    const gr = grupaAB0(g);
    return { klasa: gr, wiersze: [`grupa ${gr}`], color: GRUPA_KOL[gr] };
  }
  if (tryb === "rh") {
    const plus = g.some((x) => x.base === "D");
    return plus ? { klasa: "rh+", wiersze: ["Rh+"], color: KOL.y } : { klasa: "rh-", wiersze: ["Rh−"], color: B.muted };
  }
  const rec = g.filter((a) => a.rank === 1).length;
  const maY = g.some((a) => a.base === "Y");
  if (tryb === "plec") return maY ? { klasa: "chlopiec", wiersze: ["chłopiec"], color: KOL.y } : { klasa: "dziewczynka", wiersze: ["dziewczynka"], color: KOL.prawidlowy };
  if (tryb === "muko") {
    if (rec === 2) return { klasa: "chore", wiersze: ["z mukowiscydozą"], color: KOL.mutacja };
    if (rec === 1) return { klasa: "nosiciel", wiersze: ["zdrowe,", "nosiciel"], color: "#a9a4d0" };
    return { klasa: "zdrowe", wiersze: ["zdrowe"], color: KOL.prawidlowy };
  }
  if (tryb === "hemo") {
    if (maY) return rec === 1 ? { klasa: "syn-chory", wiersze: ["syn z hemofilią"], color: KOL.mutacja } : { klasa: "syn-zdrowy", wiersze: ["zdrowy syn"], color: KOL.prawidlowy };
    if (rec === 2) return { klasa: "corka-chora", wiersze: ["córka", "z hemofilią"], color: KOL.mutacja };
    if (rec === 1) return { klasa: "corka-nosicielka", wiersze: ["zdrowa córka,", "nosicielka"], color: "#a9a4d0" };
    return { klasa: "corka-zdrowa", wiersze: ["zdrowa córka"], color: KOL.prawidlowy };
  }
  return rec === 2 ? { klasa: "zielone", wiersze: ["zielone"], color: KOL.zielony } : { klasa: "zolte", wiersze: ["żółte"], color: KOL.zolty };
}

const nwd = (a: number, b: number): number => (b ? nwd(b, a % b) : a);
const pct = (n: number, z: number) => `${Math.round((100 * n) / z)}%`;

/** Stosunek genotypów, np. „1 AA : 2 Aa : 1 aa” albo „wszystkie Aa”. */
export function stosunekGenotypow(pola: Pole[]): string {
  const m = new Map<string, { n: number; rank: number }>();
  for (const p of pola) {
    const k = napisGenotypu(p.genotyp);
    const r = p.genotyp[0].rank * 10 + p.genotyp[1].rank;
    m.set(k, { n: (m.get(k)?.n ?? 0) + 1, rank: r });
  }
  const lista = [...m.entries()].sort((a, b) => a[1].rank - b[1].rank);
  if (lista.length === 1) return `wszystkie ${lista[0]![0]}`;
  const d = lista.map(([, v]) => v.n).reduce(nwd);
  return lista.map(([k, v]) => `${v.n / d} ${k}`).join(" : ");
}

/** Wiersze licznika pod szachownicą: [etykieta, treść]. Wszystko liczone z czterech pól. */
export function licznik(tryb: Tryb, pola: Pole[]): [string, string][] {
  const ile = (klasa: string) => pola.filter((p) => opisPola(tryb, p.genotyp).klasa === klasa).length;
  const out: [string, string][] = [["Genotypy:", stosunekGenotypow(pola)]];
  if (tryb === "ab0") {
    const grupy = (["A", "B", "AB", "0"] as const).filter((k) => ile(k) > 0);
    out.push(["Grupy krwi:", grupy.map((k) => `${k} – ${pct(ile(k), 4)}`).join(", ")]);
    return out;
  }
  if (tryb === "rh") {
    const p = ile("rh+");
    out.push(["Czynnik Rh:", !p ? "wszystkie Rh− (100%)" : p === 4 ? "wszystkie Rh+ (100%)" : `Rh+ – ${pct(p, 4)}, Rh− – ${pct(4 - p, 4)}`]);
    return out;
  }
  if (tryb === "gen") {
    const z = ile("zolte");
    const g = ile("zielone");
    if (!g) out.push(["Fenotypy:", "wszystkie żółte (100%)"]);
    else if (!z) out.push(["Fenotypy:", "wszystkie zielone (100%)"]);
    else {
      const d = nwd(z, g);
      out.push(["Fenotypy:", `${z / d} żółte : ${g / d} zielone`]);
      out.push(["czyli", `${pct(z, 4)} żółtych i ${pct(g, 4)} zielonych`]);
    }
  } else if (tryb === "plec") {
    out.push(["Płeć:", `dziewczynka ${pct(ile("dziewczynka"), 4)}, chłopiec ${pct(ile("chlopiec"), 4)}`]);
    out.push(["czyli", "stosunek 1 : 1 przy każdej ciąży"]);
  } else if (tryb === "muko") {
    const ch = ile("chore");
    const no = ile("nosiciel");
    out.push(["Zdrowe:", `${pct(4 - ch, 4)}${no ? ` (w tym nosiciele: ${pct(no, 4)})` : ""}`]);
    out.push(["Z mukowiscydozą:", pct(ch, 4)]);
  } else {
    const corki = ile("corka-zdrowa") + ile("corka-nosicielka") + ile("corka-chora");
    const synowie = 4 - corki;
    const czesci = (lista: [string, string][], z: number) =>
      lista
        .filter(([k]) => ile(k) > 0)
        .map(([k, nazwa]) => `${pct(ile(k), z)} ${nazwa}`)
        .join(", ");
    const chore = ile("corka-chora");
    const nos = ile("corka-nosicielka");
    out.push([
      "Córki:",
      chore === 0
        ? nos === corki
          ? "100% zdrowe nosicielki"
          : `100% zdrowe${nos ? ` (${pct(nos, corki)} to nosicielki)` : ""}`
        : czesci(
            [
              ["corka-zdrowa", "zdrowe"],
              ["corka-nosicielka", "nosicielki"],
              ["corka-chora", "z hemofilią"],
            ],
            corki,
          ),
    ]);
    out.push([
      "Synowie:",
      czesci(
        [
          ["syn-zdrowy", "zdrowi"],
          ["syn-chory", "z hemofilią"],
        ],
        synowie,
      ),
    ]);
  }
  return out;
}

/**
 * Krótka animacja po zmianie stanu: przy każdej zmianie `key` czas biegnie od 0 do 1 przez `seconds` i staje.
 * `enabled = false` (ograniczenie ruchu) – od razu stan końcowy.
 */
export function useJedenPrzebieg(key: string, seconds: number, enabled: boolean): number {
  const [st, setSt] = useState({ key, t: 1 });
  useEffect(() => {
    if (!enabled) {
      setSt({ key, t: 1 });
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    setSt({ key, t: 0 });
    const tick = (now: number) => {
      const t = Math.max(0, now - t0) / 1000 / seconds;
      if (t >= 1) {
        setSt({ key, t: 1 });
        return;
      }
      setSt({ key, t });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [key, seconds, enabled]);
  return st.key === key ? st.t : 0;
}
