/**
 * Skalowanie brył podobnych: długość × k, pole × k², objętość × k³ (SVG, własny rzut 3D – bez three.js).
 * zespół: M4 – lekcja LO kl. IV „Skala k, k² i k³” (i powtórka maturalna z geometrii).
 *
 * Tryb „kostki” (domyślny): po lewej kostka cukru 1 cm × 1 cm × 1 cm (oryginał), po prawej sześcian w skali k.
 *   Dla całkowitego k (1–4) duży sześcian jest zbudowany z k³ kostek: na każdej ścianie widać k × k kwadracików
 *   (6k² na całej powierzchni). `rozsun` odsuwa kostki od siebie – widać też te ze środka. Dla k niecałkowitego
 *   (np. 1,2 albo 0,1) sześcian jest gładki, a liczby w panelu dalej wynikają z k, k², k³.
 *   `pokaz` wyróżnia jeden wymiar naraz: "krawedz" (1D, błękit, kreski co 1 cm), "sciany" (2D, fiolet – zewnętrzne
 *   kwadraciki), "kostki" (3D, akcent), "wszystko" (domyślnie – bez wyróżnienia).
 *   Panel: długość 1 → k cm, pole 6 → 6k² cm², objętość 1 → k³ cm³ i mnożniki × k, × k², × k³ (ułamek, gdy k = p/q),
 *   `procent: true` – zmiana w procentach (+20%, +44%, +72,8%), `stosunek: true` – powierzchnia : objętość = 6/k.
 * Tryb „przekroj”: ostrosłup prawidłowy czworokątny przecięty płaszczyzną równoległą do podstawy; odcięty u góry
 *   mały ostrosłup ma wysokość k · H (k = h : H) i jest podobny do całego. Przekrój (fiolet) ma pole k² · P_p,
 *   mały ostrosłup (akcent) – objętość k³ · V, reszta (ostrosłup ścięty) – (1 − k³) · V. `rozsun` podnosi
 *   odcięty ostrosłup. `bryla: kieliszek` – stożek czubkiem w dół, sok nalany do wysokości k · H:
 *   V soku = k³ · V (z `pojemnosc` w ml – także liczba mililitrów).
 *
 * Elementy (id → YAML `parts`):
 *   kostki: "oryginal", "powiekszenie", "krawedz", "obliczenia" (ściany i kostki wyróżnia `pokaz`, nie fokus);
 *   przekroj: "maly", "reszta", "przekroj", "wysokosc", "obliczenia".
 * Stan (`params` / `state` / `controls`):
 *   tryb ("kostki" | "przekroj"), k (kostki 0,1–4; przekroj 0,05–1), pokaz, rozsun (0–100), procent, stosunek,
 *   wynik (false – w panelu „?” zamiast wyników: pytanie w powtórce), bryla ("ostroslup" | "kieliszek"),
 *   pojemnosc (ml, kieliszek), obrot (stopnie, domyślnie 35), pochyl (stopnie, domyślnie 24).
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";
import {
  RAD,
  Tekst,
  analiza,
  cien,
  dodaj,
  graniastoslupK,
  kierunekWidza,
  ostroslupK,
  rzut,
  skalarny,
  swiatlo,
  szer,
  type Kamera,
  type Kawalek,
  type P2,
  type V3,
} from "./przekroje-graniastoslupa-i-ostroslupa-wspolne";

const C_1D = P.x;
const C_2D = P.y;
const C_3D = P.accent;
const C_KOSTKA = "#e6e3f2";
const C_SOK = "#e8a65a";

const num = (v: unknown, d: number) => {
  const x = typeof v === "number" ? v : Number(v);
  return Number.isFinite(x) ? x : d;
};
const bool = (v: unknown, d: boolean) => (v === undefined || v === null ? d : v === true || v === "true" || v === 1);
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));
const pts2 = (ps: P2[]) => ps.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
const nwd = (a: number, b: number): number => (b ? nwd(b, a % b) : Math.abs(a));

/** k jako ułamek p/q (q ≤ 20), jeśli się da. */
function ulamek(x: number): [number, number] | null {
  for (let q = 1; q <= 20; q++) {
    const p = Math.round(x * q);
    if (p > 0 && Math.abs(p / q - x) < 1e-6) {
      const g = nwd(p, q);
      return [p / g, q / g];
    }
  }
  return null;
}

/** Mnożnik k^e: „8”, „27/8 = 3,375”, „1,728”. */
function mnoznik(k: number, e: number): string {
  const v = k ** e;
  const f = ulamek(k);
  if (f && f[1] > 1) {
    const p = f[0] ** e;
    const q = f[1] ** e;
    if (q <= 1000) return Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-6 ? `${p}/${q} = ${liczba(v, 3)}` : `${p}/${q} ≈ ${liczba(v, 3)}`;
  }
  return Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-6 ? liczba(v, 3) : `≈ ${liczba(v, 3)}`;
}

/** Część całości k^e (do trybu przekroju): „1/8”, „0,343”. */
function czesc(k: number, e: number, reszta = false): string {
  const f = ulamek(k);
  if (f) {
    const p = f[0] ** e;
    const q = f[1] ** e;
    if (q <= 1000) {
      const licz = reszta ? q - p : p;
      if (q === 1) return reszta ? "0" : "1";
      const g = nwd(licz, q);
      return `${licz / g}/${q / g}`;
    }
  }
  const v = reszta ? 1 - k ** e : k ** e;
  return liczba(v, 3);
}

/** Odmiana: 1 kostka, 2–4 kostki (ale 12–14 kostek), 5+ kostek. */
function forma(n: number, f: readonly [string, string, string]): string {
  if (n === 1) return f[0];
  const j = n % 10;
  const dz = Math.floor(n / 10) % 10;
  return j >= 2 && j <= 4 && dz !== 1 ? f[1] : f[2];
}

const procentZmiany = (m: number) => {
  const d = (m - 1) * 100;
  return `${d >= 0 ? "+" : "−"}${liczba(Math.abs(d), 1)}%`;
};

/** Rzut dopasowany do prostokąta (skala z bieżących punktów). */
function dopasujRzut(pts: V3[], cam: Kamera, x: number, y: number, w: number, h: number, m = 16) {
  let x0 = Infinity;
  let x1 = -Infinity;
  let y0 = Infinity;
  let y1 = -Infinity;
  for (const p of pts) {
    const q = rzut(p, cam);
    x0 = Math.min(x0, q[0]);
    x1 = Math.max(x1, q[0]);
    y0 = Math.min(y0, q[1]);
    y1 = Math.max(y1, q[1]);
  }
  const s = Math.min((w - 2 * m) / Math.max(1e-6, x1 - x0), (h - 2 * m) / Math.max(1e-6, y1 - y0));
  const cx = x + w / 2 - (s * (x0 + x1)) / 2;
  const cy = y + h / 2 - (s * (y0 + y1)) / 2;
  return { s, rz: (p: V3): P2 => { const q = rzut(p, cam); return [cx + s * q[0], cy + s * q[1]]; } };
}

/** Kostka [x, y, z] – [x + e, y + e, z + e]: ściany zwrócone do widza (rysowane od tyłu). */
interface Sciana {
  pts: V3[];
  nrm: V3;
  zewn: boolean;
}
function sciany(o: V3, e: number, d: V3, zewn: (os: number, znak: number) => boolean): Sciana[] {
  const out: Sciana[] = [];
  for (let os = 0; os < 3; os++) {
    const znak = d[os]! >= 0 ? 1 : -1;
    const j = (os + 1) % 3;
    const k = (os + 2) % 3;
    const rog = (u: number, v: number): V3 => {
      const p: V3 = [o[0], o[1], o[2]];
      p[os] = o[os]! + (znak > 0 ? e : 0);
      p[j] = o[j]! + u * e;
      p[k] = o[k]! + v * e;
      return p;
    };
    const nrm: V3 = [0, 0, 0];
    nrm[os] = znak;
    out.push({ pts: [rog(0, 0), rog(1, 0), rog(1, 1), rog(0, 1)], nrm, zewn: zewn(os, znak) });
  }
  return out;
}

export default function SkalowanieBrylPodobnych() {
  const scene = useScene();
  const tryb = String(useSceneValue<unknown>("tryb", "kostki")) === "przekroj" ? "przekroj" : "kostki";
  const kRaw = num(useSceneValue<unknown>("k", 2), 2);
  const pokaz = String(useSceneValue<unknown>("pokaz", "wszystko"));
  const rozsunT = clamp(num(useSceneValue<unknown>("rozsun", 0), 0), 0, 100);
  const procent = bool(useSceneValue<unknown>("procent", false), false);
  const stosunek = bool(useSceneValue<unknown>("stosunek", false), false);
  const wynik = bool(useSceneValue<unknown>("wynik", true), true);
  const kieliszek = String(useSceneValue<unknown>("bryla", "ostroslup")) === "kieliszek";
  const pojemnosc = num(useSceneValue<unknown>("pojemnosc", 0), 0);
  const obrot = num(useSceneValue<unknown>("obrot", 35), 35);
  const pochyl = clamp(num(useSceneValue<unknown>("pochyl", 24), 24), 5, 80);

  const kT = tryb === "kostki" ? clamp(kRaw, 0.1, 4) : clamp(kRaw, 0.05, 1);
  const calkowite = tryb === "kostki" && Math.abs(kT - Math.round(kT)) < 1e-6;

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const VH = size.w && size.w < 440 ? 400 : 420;
  const W = viewWidth(size, VH, 330, 900);
  const side = W >= 700;
  const narrow = W < 460;
  const fs = narrow ? 14 : 15;

  const tw = useTween([kT, rozsunT, obrot, pochyl], 6, scene.motion > 0);
  const k = tw[0]!;
  const roz = tw[1]! / 100;
  const cam: Kamera = { az: tw[2]! * RAD, el: tw[3]! * RAD };
  const d = kierunekWidza(cam);
  const L = swiatlo(cam);
  const odcien = (kolor: string, nrm: V3) => cien(kolor, 0.55 + 0.45 * Math.max(0, skalarny(nrm, L)));

  /* ── panel ── */
  const lineH = side ? 30 : 23;
  const linie: { t: string; kolor: string; waga?: number }[] = [];
  const q = (s: string) => (wynik ? s : "?");
  if (tryb === "kostki") {
    const f = ulamek(kT);
    linie.push({ t: `skala k = ${f && f[1] > 1 ? `${f[0]}/${f[1]} = ` : ""}${liczba(kT, 3)}`, kolor: P.muted, waga: 600 });
    const wiersz = (nazwa: string, e: number, kolor: string) => {
      const m = kT ** e;
      let ile = "";
      if (calkowite) {
        const nk = Math.round(kT);
        ile =
          e === 1
            ? `1 → ${q(String(nk))} cm`
            : e === 2
              ? `6 → ${q(`${6 * nk * nk} ${forma(6 * nk * nk, ["kwadracik", "kwadraciki", "kwadracików"])}`)}`
              : `1 → ${q(`${nk ** 3} ${forma(nk ** 3, ["kostka", "kostki", "kostek"])}`)}`;
        ile = `   (${ile})`;
      }
      const proc = procent ? `  (${q(procentZmiany(m))})` : "";
      linie.push({ t: `${nazwa} × ${q(mnoznik(kT, e))}${ile}${proc}`, kolor });
    };
    wiersz("długość", 1, C_1D);
    wiersz("pole", 2, C_2D);
    wiersz("objętość", 3, C_3D);
    if (stosunek) {
      linie.push({
        t: `pole : objętość = ${liczba(6 * kT * kT, 3)} : ${liczba(kT ** 3, 3)} = ${q(liczba(6 / kT, 3))}`,
        kolor: P.text,
        waga: 500,
      });
    }
  } else {
    const f = ulamek(kT);
    linie.push({ t: `k = h : H = ${f && f[1] > 1 ? `${f[0]}/${f[1]}` : liczba(kT, 3)}`, kolor: P.muted, waga: 600 });
    if (!kieliszek) linie.push({ t: `P przekroju = k² · P_p = ${q(czesc(kT, 2))} · P_p`, kolor: C_2D });
    linie.push({ t: `${kieliszek ? "V soku" : "V małego"} = k³ · V = ${q(czesc(kT, 3))} · V`, kolor: C_3D });
    if (kieliszek && pojemnosc > 0) linie.push({ t: `V soku = ${q(czesc(kT, 3))} · ${liczba(pojemnosc)} ml ${wynik ? "=" : ""} ${q(`${liczba(kT ** 3 * pojemnosc, 1)} ml`)}`.replace("  ", " "), kolor: C_3D });
    if (!kieliszek)
      linie.push({ t: `V reszty = (1 − k³) · V = ${q(czesc(kT, 3, true))} · V${wynik ? ` ≈ ${liczba((1 - kT ** 3) * 100, 1)}%` : ""}`, kolor: P.text });
  }
  const lfs = side ? 16 : linie.some((l) => szer(l.t, fs) > W - 24) ? 13 : fs;
  const panelH = side ? 0 : linie.length * lineH + 14;
  const reg = side ? { x: 6, y: 6, w: W * 0.58 - 12, h: VH - 12 } : { x: 4, y: 4, w: W - 8, h: VH - panelH - 8 };
  const panelX = side ? W * 0.6 : 14;
  const panelY = side ? VH / 2 - ((linie.length - 1) * lineH) / 2 : VH - panelH + 12;

  const warstwy: ReactNode[] = [];
  let opis = "";

  if (tryb === "kostki") {
    /* ═══════════ oryginał i sześcian w skali k ═══════════ */
    opis = `Kostka 1 cm i sześcian w skali k = ${liczba(kT, 3)}`;
    const gap = 0.7 + 0.25 * Math.max(1, k);
    const n = calkowite ? Math.round(kT) : 1;
    const e = k / n; // krawędź jednej kostki dużego sześcianu (po zakończeniu przejścia: 1 cm)
    const odst = calkowite ? roz * 0.55 : 0;
    const big = k + (n - 1) * odst;
    const x0 = 1 + gap; // lewy brzeg dużego sześcianu
    const z0 = -big / 2;
    const ramka: V3[] = [
      [0, 0, -0.5],
      [1, 1, 0.5],
      [0, 1, 0.5],
      [1, 0, -0.5],
      [x0, 0, z0],
      [x0 + big, big, z0 + big],
      [x0, big, z0 + big],
      [x0 + big, 0, z0],
      [x0 + big, big, z0],
      [x0, 0, z0 + big],
    ];
    const { rz } = dopasujRzut(ramka, cam, reg.x, reg.y + 6, reg.w, reg.h - 46, narrow ? 10 : 18);

    /* kostki dużego sześcianu – od najdalszej do najbliższej */
    const kostki: { o: V3; i: number; j: number; l: number; z: number }[] = [];
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++)
        for (let l = 0; l < n; l++) {
          const o: V3 = [x0 + i * (e + odst), j * (e + odst), z0 + l * (e + odst)];
          kostki.push({ o, i, j, l, z: skalarny(dodaj(o, [e / 2, e / 2, e / 2]), d) });
        }
    kostki.sort((a, b) => a.z - b.z);
    const wyrSciany = pokaz === "sciany";
    const wyrKostki = pokaz === "kostki";
    const kolorKostki = wyrKostki ? C_3D : C_KOSTKA;
    const polyKostki: ReactNode[] = [];
    for (const c of kostki) {
      const zewn = (os: number, znak: number) => {
        const idx = os === 0 ? c.i : os === 1 ? c.j : c.l;
        return znak > 0 ? idx === n - 1 : idx === 0;
      };
      for (const f of sciany(c.o, e, d, zewn)) {
        const kol = wyrSciany && f.zewn ? C_2D : kolorKostki;
        polyKostki.push(
          <polygon
            key={`${c.i}-${c.j}-${c.l}-${f.nrm.join("")}`}
            points={pts2(f.pts.map(rz))}
            fill={odcien(kol, f.nrm)}
            fillOpacity={wyrSciany && !f.zewn ? 0.55 : 0.96}
            stroke="#1a1838"
            strokeWidth={calkowite ? 1.1 : 1.4}
            strokeLinejoin="round"
          />,
        );
      }
    }
    warstwy.push(
      <SvgPart key="powiekszenie" id="powiekszenie" anchor={[rz([x0 + big, big, z0])[0] + 14, rz([x0 + big, big, z0])[1] - 4]}>
        <g>{polyKostki}</g>
      </SvgPart>,
    );

    /* oryginał */
    const oryg = sciany([0, 0, -0.5], 1, d, () => true).map((f, i) => (
      <polygon key={i} points={pts2(f.pts.map(rz))} fill={odcien(wyrSciany ? C_2D : wyrKostki ? C_3D : C_KOSTKA, f.nrm)} stroke="#1a1838" strokeWidth={1.4} strokeLinejoin="round" />
    ));
    const oAnchor = rz([1, 1, -0.5]);
    warstwy.push(
      <SvgPart key="oryginal" id="oryginal" anchor={[oAnchor[0] + 12, oAnchor[1] - 10]}>
        {oryg}
      </SvgPart>,
    );

    /* krawędź: przednia dolna krawędź z kreskami co 1 cm */
    const pokazKr = pokaz === "krawedz";
    const kr = (a: V3, b: V3, ile: number, key: string) => {
      const A = rz(a);
      const B = rz(b);
      const ticks: ReactNode[] = [];
      for (let t = 1; t < ile; t++) {
        const p: P2 = [A[0] + ((B[0] - A[0]) * t) / ile, A[1] + ((B[1] - A[1]) * t) / ile];
        ticks.push(<line key={t} x1={p[0]} y1={p[1] - 6} x2={p[0]} y2={p[1] + 6} stroke={C_1D} strokeWidth={2} />);
      }
      return (
        <g key={key}>
          <line x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} stroke={C_1D} strokeWidth={pokazKr ? 5 : 3} strokeLinecap="round" />
          {pokazKr && ticks}
        </g>
      );
    };
    const zp = d[2] >= 0 ? 1 : 0; // przednia ściana (bliżej widza)
    const kA: V3 = [x0, 0, z0 + big * zp];
    const kB: V3 = [x0 + big, 0, z0 + big * zp];
    const kMid = rz([x0 + big / 2, 0, z0 + big * zp]);
    warstwy.push(
      <SvgPart key="krawedz" id="krawedz" anchor={[kMid[0], kMid[1] + 30]}>
        {kr([0, 0, 0.5 * (zp ? 1 : -1)], [1, 0, 0.5 * (zp ? 1 : -1)], 1, "k1")}
        {kr(kA, kB, calkowite && odst < 0.01 ? n : 1, "kk")}
        <Tekst x={kMid[0]} y={kMid[1] + 16} size={fs} fill={C_1D} weight={700}>
          {`${liczba(kT, 3)} cm`}
        </Tekst>
        <Tekst x={rz([0.5, 0, 0.5 * (zp ? 1 : -1)])[0]} y={rz([0.5, 0, 0.5 * (zp ? 1 : -1)])[1] + 16} size={fs} fill={C_1D} weight={700}>
          1 cm
        </Tekst>
      </SvgPart>,
    );
    /* podpisy */
    const pod = (p: P2, s: string, key: string) => (
      <Tekst key={key} x={p[0]} y={reg.y + reg.h - 8} size={13} fill={P.muted}>
        {s}
      </Tekst>
    );
    warstwy.push(pod(rz([0.5, 0, 0]), "oryginał", "po"), pod(rz([x0 + big / 2, 0, 0]), `skala k = ${liczba(kT, 3)}`, "pb"));
  } else {
    /* ═══════════ przekrój ostrosłupa albo kieliszek ═══════════ */
    const Hb = 1.3;
    const a = 1;
    const rozs = roz * 0.45 * Hb;
    if (!kieliszek) {
      opis = `Ostrosłup przecięty w ${liczba(kT, 2)} wysokości od wierzchołka`;
      const yc = Hb * (1 - k);
      const kw = (y: number, h: number): V3[] => [
        [-h, y, h],
        [h, y, h],
        [h, y, -h],
        [-h, y, -h],
      ];
      const base = kw(0, a / 2);
      const cut = kw(yc, (a / 2) * k);
      const cutUp = kw(yc + rozs, (a / 2) * k);
      const apex: V3 = [0, Hb + rozs, 0];
      const rhoF = (a / 2) * Math.SQRT2 + 0.45;
      const slupek: V3 = [-Math.cos(cam.az) * rhoF, 0, -Math.sin(cam.az) * rhoF];
      const { rz } = dopasujRzut([...base, apex, ...cutUp, slupek, dodaj(slupek, [0, Hb + rozs, 0])], cam, reg.x, reg.y, reg.w, reg.h, narrow ? 22 : 30);
      const fr: Kawalek = graniastoslupK(base, cut);
      const mp: Kawalek = ostroslupK(cutUp, apex);
      const bryla = (kk: Kawalek, kolor: string, op: number, key: string, part: string, anchor: P2) => {
        const an = analiza(kk, d);
        const poly = kk.faces.map((f, i) =>
          an.front[i] ? (
            <polygon key={i} points={pts2(f.map((j) => rz(kk.pts[j]!)))} fill={odcien(kolor, an.normals[i]!)} fillOpacity={op} stroke="none" />
          ) : null,
        );
        const kr = an.edges.map((ed, i) => {
          const p = rz(kk.pts[ed.a]!);
          const r = rz(kk.pts[ed.b]!);
          return (
            <line key={`e${i}`} x1={p[0]} y1={p[1]} x2={r[0]} y2={r[1]} stroke={P.text} strokeOpacity={ed.front ? 0.85 : 0.32} strokeWidth={ed.front ? 1.7 : 1.2} strokeDasharray={ed.front ? undefined : "5 5"} />
          );
        });
        return (
          <SvgPart key={key} id={part} anchor={anchor}>
            {kr.filter((_, i) => !an.edges[i]!.front)}
            {poly}
            {kr.filter((_, i) => an.edges[i]!.front)}
          </SvgPart>
        );
      };
      const frA = rz([a / 2, Hb * 0.25 * (1 - k), a / 2]);
      warstwy.push(bryla(fr, C_KOSTKA, 0.22, "reszta", "reszta", [frA[0] + 18, frA[1]]));
      /* przekrój – kwadrat na wysokości cięcia */
      warstwy.push(
        <SvgPart key="przekroj" id="przekroj" anchor={[rz(cut[1]!)[0] + 16, rz(cut[1]!)[1]]}>
          <polygon points={pts2(cut.map(rz))} fill={C_2D} fillOpacity={0.45} stroke={C_2D} strokeWidth={2} />
        </SvgPart>,
      );
      const mA = rz([0, yc + rozs + Hb * k * 0.45, (a / 2) * k * 0.5]);
      warstwy.push(bryla(mp, C_3D, 0.9, "maly", "maly", [mA[0] + 24, mA[1] - 18]));
      /* wysokości: H całości i h małego */
      // słupki wysokości stoją na płaszczyźnie podstawy z lewej strony bryły (poza jej konturem)
      const rho = (a / 2) * Math.SQRT2 + 0.2;
      const lewo = (r: number): [number, number] => [-Math.cos(cam.az) * r, -Math.sin(cam.az) * r];
      const [hx, hz] = lewo(rho);
      const [gx, gz] = lewo(rho + 0.2);
      const H0 = rz([hx, 0, hz]);
      const H1 = rz([hx, Hb, hz]);
      const h0 = rz([gx, yc + rozs, gz]);
      const h1 = rz([gx, Hb + rozs, gz]);
      warstwy.push(
        <SvgPart key="wysokosc" id="wysokosc" anchor={[H0[0] - 30, (H0[1] + H1[1]) / 2]}>
          <line x1={H0[0]} y1={H0[1]} x2={H1[0]} y2={H1[1]} stroke={C_1D} strokeWidth={2.5} />
          <line x1={H0[0] - 6} y1={H0[1]} x2={H0[0] + 6} y2={H0[1]} stroke={C_1D} strokeWidth={2.5} />
          <line x1={H1[0] - 6} y1={H1[1]} x2={H1[0] + 6} y2={H1[1]} stroke={C_1D} strokeWidth={2.5} />
          <Tekst x={H0[0] + 12} y={(H0[1] + H1[1]) / 2} size={fs} fill={C_1D} weight={700}>
            H
          </Tekst>
          <line x1={h0[0]} y1={h0[1]} x2={h1[0]} y2={h1[1]} stroke={C_3D} strokeWidth={2.5} />
          <line x1={h0[0] - 6} y1={h0[1]} x2={h0[0] + 6} y2={h0[1]} stroke={C_3D} strokeWidth={2.5} />
          <line x1={h1[0] - 6} y1={h1[1]} x2={h1[0] + 6} y2={h1[1]} stroke={C_3D} strokeWidth={2.5} />
          <Tekst x={h0[0] - 16} y={(h0[1] + h1[1]) / 2} size={fs} fill={C_3D} weight={700}>
            h
          </Tekst>
        </SvgPart>,
      );
    } else {
      opis = `Kieliszek w kształcie stożka napełniony do ${liczba(kT, 2)} wysokości`;
      const R = 0.62;
      const okrag = (rho: number, y: number, ile = 48): V3[] => Array.from({ length: ile }, (_, i) => [rho * Math.cos((2 * Math.PI * i) / ile), y, rho * Math.sin((2 * Math.PI * i) / ile)] as V3);
      const apex: V3 = [0, 0, 0];
      const rim = okrag(R, Hb);
      const { rz } = dopasujRzut([apex, ...rim, [0, -0.25, 0]], cam, reg.x, reg.y, reg.w, reg.h, narrow ? 22 : 30);
      const otoczka = (ps: P2[]): P2[] => {
        const s = [...ps].sort((p, r) => p[0] - r[0] || p[1] - r[1]);
        const cross = (o: P2, a2: P2, b2: P2) => (a2[0] - o[0]) * (b2[1] - o[1]) - (a2[1] - o[1]) * (b2[0] - o[0]);
        const lo: P2[] = [];
        for (const p of s) {
          while (lo.length >= 2 && cross(lo[lo.length - 2]!, lo[lo.length - 1]!, p) <= 0) lo.pop();
          lo.push(p);
        }
        const up: P2[] = [];
        for (const p of [...s].reverse()) {
          while (up.length >= 2 && cross(up[up.length - 2]!, up[up.length - 1]!, p) <= 0) up.pop();
          up.push(p);
        }
        return [...lo.slice(0, -1), ...up.slice(0, -1)];
      };
      const a2 = rz(apex);
      const szklo = otoczka([a2, ...rim.map(rz)]);
      const lvl = okrag(R * k, Hb * k);
      const sok = otoczka([a2, ...lvl.map(rz)]);
      /* nóżka kieliszka (umowna) */
      const n1 = rz([0, -0.25, 0]);
      warstwy.push(
        <g key="noga" pointerEvents="none">
          <line x1={a2[0]} y1={a2[1]} x2={n1[0]} y2={n1[1]} stroke={P.text} strokeOpacity={0.6} strokeWidth={2} />
          <polyline points={pts2(okrag(0.34, -0.25, 32).map(rz))} fill="none" stroke={P.text} strokeOpacity={0.5} strokeWidth={1.5} />
        </g>,
      );
      warstwy.push(
        <SvgPart key="reszta" id="reszta" anchor={[rz(rim[0]!)[0] + 14, rz(rim[0]!)[1]]}>
          <polygon points={pts2(szklo)} fill={P.text} fillOpacity={0.06} stroke={P.text} strokeOpacity={0.75} strokeWidth={1.6} strokeLinejoin="round" />
        </SvgPart>,
      );
      warstwy.push(
        <SvgPart key="maly" id="maly" anchor={[rz(lvl[0]!)[0] + 18, rz(lvl[0]!)[1] + 16]}>
          <polygon points={pts2(sok)} fill={C_SOK} fillOpacity={0.75} stroke={C_SOK} strokeWidth={1.4} strokeLinejoin="round" />
          <polygon points={pts2(lvl.map(rz))} fill={cien(C_SOK, 1.12)} fillOpacity={0.95} stroke={C_SOK} strokeWidth={1.2} />
        </SvgPart>,
      );
      warstwy.push(
        <g key="brzeg" pointerEvents="none">
          <polygon points={pts2(rim.map(rz))} fill="none" stroke={P.text} strokeOpacity={0.85} strokeWidth={1.7} />
        </g>,
      );
      /* wysokości */
      const xs = R + 0.18;
      const H0 = rz([xs, 0, 0]);
      const H1 = rz([xs, Hb, 0]);
      const h0 = rz([-xs, 0, 0]);
      const h1 = rz([-xs, Hb * k, 0]);
      warstwy.push(
        <SvgPart key="wysokosc" id="wysokosc" anchor={[H0[0] + 30, (H0[1] + H1[1]) / 2]}>
          <line x1={H0[0]} y1={H0[1]} x2={H1[0]} y2={H1[1]} stroke={C_1D} strokeWidth={2.5} />
          <line x1={H0[0] - 6} y1={H0[1]} x2={H0[0] + 6} y2={H0[1]} stroke={C_1D} strokeWidth={2.5} />
          <line x1={H1[0] - 6} y1={H1[1]} x2={H1[0] + 6} y2={H1[1]} stroke={C_1D} strokeWidth={2.5} />
          <Tekst x={H0[0] + 14} y={(H0[1] + H1[1]) / 2} size={fs} fill={C_1D} weight={700}>
            H
          </Tekst>
          <line x1={h0[0]} y1={h0[1]} x2={h1[0]} y2={h1[1]} stroke={C_3D} strokeWidth={2.5} />
          <line x1={h0[0] - 6} y1={h0[1]} x2={h0[0] + 6} y2={h0[1]} stroke={C_3D} strokeWidth={2.5} />
          <line x1={h1[0] - 6} y1={h1[1]} x2={h1[0] + 6} y2={h1[1]} stroke={C_3D} strokeWidth={2.5} />
          <Tekst x={h0[0] - 14} y={(h0[1] + h1[1]) / 2} size={fs} fill={C_3D} weight={700}>
            h
          </Tekst>
        </SvgPart>,
      );
    }
  }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${VH}`} role="img" aria-label={opis}>
      {warstwy}
      <SvgPart id="obliczenia" anchor={[Math.min(W - 22, panelX + Math.max(...linie.map((l) => szer(l.t, lfs))) + 22), panelY + ((linie.length - 1) * lineH) / 2]}>
        {linie.map((l, i) => (
          <Tekst key={i} x={panelX} y={panelY + i * lineH} size={lfs} anchor="start" fill={l.kolor} weight={l.waga ?? 700} halo={false}>
            {l.t}
          </Tekst>
        ))}
      </SvgPart>
    </SvgStage>
  );
}
