/**
 * Wiązanie kowalencyjne, polaryzacja i dipol (2D, SVG) – pięć widoków jednej sceny (`tryb`):
 *
 * 1. "lewis" – wzory elektronowe: wybrana cząsteczka (`czasteczka`: H2, O2, N2, H2O, CO2, CH4) w trzech etapach
 *    (`etap`): "atomy" – osobne atomy z kropkami elektronów walencyjnych; "kropkowy" – atomy zbliżone, elektrony
 *    niesparowane zbiegają się we wspólne pary między atomami, reszta zostaje jako wolne pary; "kreskowy" – każda para
 *    zamieniona na kreskę. `oktet` dopisuje przy każdym atomie rachunek elektronów (własne + wspólne): 2 albo 8.
 *    Układ atomów jak we wzorach w lekcji (wzór elektronowy nie pokazuje kształtu – H–O–H rysujemy w linii).
 * 2. "polaryzacja" – dwa atomy i wspólna para: suwak `de` (ΔE w skali Paulinga) przesuwa chmurę elektronową ku atomowi
 *    bardziej elektroujemnemu, rosną δ⁺/δ⁻; progi jak w lekcji: ΔE ≤ 0,4 niespolaryzowane, 0,4 < ΔE < 1,7
 *    spolaryzowane, ΔE ≥ 1,7 jonowe (para przechodzi w całości, powstają jony). `para` wybiera wiązanie z tabeli
 *    w lekcji (HH, CH, CO, HCl, OH, NaCl) i ustawia suwak na jego ΔE; przy innej wartości suwaka atomy to „A” i „B”.
 * 3. "dipol" – polarność całej cząsteczki: `czasteczka` H2O (kątowa, 104,5°) albo CO2 (liniowa, 180°); `wektory`
 *    rysuje przesunięcia ładunku w wiązaniach (od δ⁺ do δ⁻, długość ∝ ΔE), `suma` – ich sumę wektorową. Suwak `kat`
 *    pozwala myślowo „wyprostować” wodę albo „zgiąć” CO₂: suma = 2·ΔE·cos(kąt/2) znika dokładnie przy 180°.
 * 4. "strumien" – doświadczenie z lekcji: cienka strużka z kranu i naelektryzowana (ujemnie) pałeczka; suwak
 *    `zblizenie` zbliża pałeczkę, strużka wody odchyla się ku niej, a ciecz niepolarna (`ciecz`: "olej") leci prosto.
 *    `lupa` pokazuje drobiny: dipole wody obracają się biegunem δ⁺ (wodorami) do pałeczki. Odchylenie jest umowne.
 * 5. "jony" – reguła oktetu i stopień utlenienia (`WidokJony` w pliku wspólnym): `para` NaCl / MgO / LiF, `przekaz`
 *    przenosi elektrony walencyjne metalu do niemetalu, `stopnie` i `role` dopisują stopnie utlenienia i role redoks.
 *
 * Elementy (id → YAML `parts`):
 *   lewis:       "atom", "wspolna-para", "wolna-para", "rachunek"
 *   polaryzacja: "atom-slabszy", "atom-silniejszy", "chmura", "ladunki", "skala"
 *   dipol:       "atom-centralny", "wolne-pary", "wektory-wiazan", "wypadkowa", "kat-wiazan"
 *   strumien:    "kran", "strumien", "paleczka", "lupa"
 *   jony:        "metal", "niemetal", "jadro", "elektron-walencyjny", "powloka-walencyjna", "stopien-utlenienia"
 * Stan (`controls` / `state` / `params`):
 *   tryb ("lewis"), czasteczka ("H2" / w trybie dipol "H2O"), etap ("atomy"), oktet (false),
 *   para ("OH" / w trybie jony "NaCl"), de (1.2), kat (104.5), wektory (true), suma (true),
 *   zblizenie (0, 0–100), ciecz ("woda"), lupa (false), przekaz (false), stopnie (false), role (false).
 */
import { useEffect, useRef } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { useTween } from "../matematyka/wspolne-2d";
import { Atom, C, Wiazanie, Wzor, clamp, fmt, lerp } from "./svg-wspolne";
import { Delta, E_PAULING, Elektron, FS, Napis, Strzalka, VB, WidokJony, Woda, kier, rodzajWiazania } from "./wiazanie-kowalencyjne-i-dipol-wspolne";

type Pt = [number, number];

export default function WiazanieKowalencyjneIDipol() {
  const tryb = String(useSceneValue("tryb", "lewis"));
  if (tryb === "jony") return <WidokJony />;
  if (tryb === "polaryzacja") return <Polaryzacja />;
  if (tryb === "dipol") return <Dipol />;
  if (tryb === "strumien") return <Strumien />;
  return <Lewis />;
}

/* ═══════════════════════════ 1. wzory elektronowe ═══════════════════════════ */

type AtomDef = { el: string; p: Pt; wolne: number[] };
type Mol = { wzor: string; nazwa: string; atomy: AtomDef[]; wiazania: [number, number, 1 | 2 | 3][]; sep: number };
const WALENCYJNE: Record<string, number> = { H: 1, C: 4, N: 5, O: 6 };
const NAZWA_EL: Record<string, string> = { H: "H", C: "C", N: "N", O: "O" };

const MOLE: Record<string, Mol> = {
  H2: { wzor: "H2", nazwa: "wodór", sep: 1.8, atomy: [{ el: "H", p: [-0.5, 0], wolne: [] }, { el: "H", p: [0.5, 0], wolne: [] }], wiazania: [[0, 1, 1]] },
  O2: { wzor: "O2", nazwa: "tlen", sep: 1.8, atomy: [{ el: "O", p: [-0.5, 0], wolne: [90, 270] }, { el: "O", p: [0.5, 0], wolne: [90, 270] }], wiazania: [[0, 1, 2]] },
  N2: { wzor: "N2", nazwa: "azot", sep: 1.8, atomy: [{ el: "N", p: [-0.5, 0], wolne: [180] }, { el: "N", p: [0.5, 0], wolne: [0] }], wiazania: [[0, 1, 3]] },
  H2O: {
    wzor: "H2O",
    nazwa: "woda",
    sep: 1.55,
    atomy: [{ el: "O", p: [0, 0], wolne: [90, 270] }, { el: "H", p: [-1, 0], wolne: [] }, { el: "H", p: [1, 0], wolne: [] }],
    wiazania: [[1, 0, 1], [0, 2, 1]],
  },
  CO2: {
    wzor: "CO2",
    nazwa: "dwutlenek węgla",
    sep: 1.55,
    atomy: [{ el: "C", p: [0, 0], wolne: [] }, { el: "O", p: [-1, 0], wolne: [90, 270] }, { el: "O", p: [1, 0], wolne: [90, 270] }],
    wiazania: [[1, 0, 2], [0, 2, 2]],
  },
  CH4: {
    wzor: "CH4",
    nazwa: "metan",
    sep: 1.5,
    atomy: [
      { el: "C", p: [0, 0], wolne: [] },
      { el: "H", p: [-1, 0], wolne: [] },
      { el: "H", p: [1, 0], wolne: [] },
      { el: "H", p: [0, -1], wolne: [] },
      { el: "H", p: [0, 1], wolne: [] },
    ],
    wiazania: [[1, 0, 1], [0, 2, 1], [3, 0, 1], [0, 4, 1]],
  },
};
const L = 122; // długość wiązania na rysunku
const CEN: Pt = [300, 262];
const rAt = (el: string) => (el === "H" ? 17 : 22);
const KROTNOSC = ["", "pojedyncze", "podwójne", "potrójne"];

function liczebnik(n: number, formy: [string, string, string]) {
  if (n === 1) return `1 ${formy[0]}`;
  const d = n % 10;
  const s = n % 100;
  return `${n} ${d >= 2 && d <= 4 && (s < 12 || s > 14) ? formy[1] : formy[2]}`;
}

function Lewis() {
  const scene = useScene();
  const id = String(useSceneValue("czasteczka", "H2"));
  const mol = MOLE[id] ?? MOLE.H2!;
  const etap = String(useSceneValue("etap", "atomy"));
  const oktet = !!useSceneValue("oktet", false);
  const [u, v] = useTween([etap === "atomy" ? 0 : 1, etap === "kreskowy" ? 1 : 0], 4, scene.motion !== 0) as [number, number];
  const razem = u > 0.96;

  const pos = (i: number, t: number): Pt => {
    const a = mol.atomy[i]!;
    const k = L * lerp(mol.sep, 1, t);
    return [CEN[0] + a.p[0] * k, CEN[1] + a.p[1] * k];
  };
  const P = mol.atomy.map((_, i) => pos(i, u));
  const P0 = mol.atomy.map((_, i) => pos(i, 0));
  const P1 = mol.atomy.map((_, i) => pos(i, 1));

  // wolne pary: dwie kropki obok siebie (albo kreska) przy atomie
  const wolnePary = mol.atomy.flatMap((a, i) =>
    a.wolne.map((kat) => {
      const [dx, dy] = kier(kat);
      const c: Pt = [P[i]![0] + dx * (rAt(a.el) + 12), P[i]![1] + dy * (rAt(a.el) + 12)];
      return { c, n: [-dy, dx] as Pt };
    }),
  );
  // pary wiążące: po jednym elektronie od każdego atomu
  const wiazace = mol.wiazania.flatMap(([a, b, k], bi) => {
    const d0: Pt = [P1[b]![0] - P1[a]![0], P1[b]![1] - P1[a]![1]];
    const len = Math.hypot(d0[0], d0[1]);
    const d: Pt = [d0[0] / len, d0[1] / len];
    const n: Pt = [-d[1], d[0]];
    const M: Pt = [(P1[a]![0] + P1[b]![0]) / 2, (P1[a]![1] + P1[b]![1]) / 2];
    return Array.from({ length: k }, (_, i) => {
      const off = (i - (k - 1) / 2) * 14;
      const ra = rAt(mol.atomy[a]!.el) + 12;
      const rb = rAt(mol.atomy[b]!.el) + 12;
      const sa: Pt = [P0[a]![0] + d[0] * ra + n[0] * off, P0[a]![1] + d[1] * ra + n[1] * off];
      const sb: Pt = [P0[b]![0] - d[0] * rb + n[0] * off, P0[b]![1] - d[1] * rb + n[1] * off];
      const ea: Pt = [M[0] + d[0] * off + n[0] * 6.5, M[1] + d[1] * off + n[1] * 6.5];
      const eb: Pt = [M[0] + d[0] * off - n[0] * 6.5, M[1] + d[1] * off - n[1] * 6.5];
      return { bi, M, d, k, a: [lerp(sa[0], ea[0], u), lerp(sa[1], ea[1], u)] as Pt, b: [lerp(sb[0], eb[0], u), lerp(sb[1], eb[1], u)] as Pt };
    });
  });

  // rachunki
  const wal = mol.atomy.map((a) => WALENCYJNE[a.el]!);
  const suma = wal.reduce((s, x) => s + x, 0);
  const grupy: { el: string; n: number }[] = [];
  mol.atomy.forEach((a) => {
    const g = grupy.find((x) => x.el === a.el);
    if (g) g.n++;
    else grupy.push({ el: a.el, n: 1 });
  });
  const rachunekWal = grupy.map((g) => (g.n > 1 ? `${g.n}·${WALENCYJNE[g.el]}` : `${WALENCYJNE[g.el]}`)).join(" + ");
  const wokol = mol.atomy.map((a, i) => 2 * a.wolne.length + 2 * mol.wiazania.filter(([x, y]) => x === i || y === i).reduce((s, w) => s + w[2], 0));
  const nWolnych = mol.atomy.reduce((s, a) => s + a.wolne.length, 0);
  const krot = mol.wiazania[0]![2];
  const opisWiazan = `${mol.wiazania.length} × wiązanie ${KROTNOSC[krot]}`;
  const braki = grupy.map((g) => `${NAZWA_EL[g.el]}: ${(g.el === "H" ? 2 : 8) - WALENCYJNE[g.el]!} e⁻`).join(", ");

  // gdzie postawić rachunek elektronów przy atomie
  const rachunekPos = (i: number): { x: number; y: number; anchor: "start" | "middle" | "end" } => {
    const a = mol.atomy[i]!;
    const [x, y] = P[i]!;
    const r = rAt(a.el);
    if (a.p[0] === 0 && a.p[1] === 0) return { x: x + r + 6, y: y - r - 16, anchor: "start" };
    if (Math.abs(a.p[1]) > Math.abs(a.p[0])) return { x: x + r + 10, y: y + (a.p[1] < 0 ? -4 : 16), anchor: "start" };
    if (a.wolne.includes(a.p[0] < 0 ? 180 : 0) || mol.atomy.length === 2) return { x, y: y + r + (a.wolne.includes(270) ? 62 : 34), anchor: "middle" };
    return { x, y: y + r + (a.wolne.includes(270) ? 62 : 34), anchor: "middle" };
  };

  // mała cząsteczka – większy rysunek (plansza ma stały rozmiar)
  const skala = mol.atomy.length === 2 ? 1.6 : mol.atomy.length === 3 ? 1.3 : 1.15;
  const nazwaEtapu = etap === "atomy" ? "osobne atomy" : etap === "kreskowy" ? "wzór kreskowy" : "wzór kropkowy";
  return (
    <SvgStage viewBox={VB}>
      <Wzor x={28} y={50} s={mol.wzor} size={36} color={C.text} />
      <Napis x={572} y={46} anchor="end" size={FS.small}>
        {mol.nazwa} – {nazwaEtapu}
      </Napis>

      <g transform={`translate(${CEN[0]} ${CEN[1]}) scale(${skala}) translate(${-CEN[0]} ${-CEN[1]})`}>
      {/* kreski wiązań (wzór kreskowy) */}
      {v > 0.02 && (
        <g opacity={v} pointerEvents="none">
          {mol.wiazania.map(([a, b, k], i) => {
            const d0: Pt = [P[b]![0] - P[a]![0], P[b]![1] - P[a]![1]];
            const len = Math.hypot(d0[0], d0[1]);
            const d: Pt = [d0[0] / len, d0[1] / len];
            const ra = rAt(mol.atomy[a]!.el) + 5;
            const rb = rAt(mol.atomy[b]!.el) + 5;
            return <Wiazanie key={i} x1={P[a]![0] + d[0] * ra} y1={P[a]![1] + d[1] * ra} x2={P[b]![0] - d[0] * rb} y2={P[b]![1] - d[1] * rb} krotnosc={k} color={C.accent} width={3.4} />;
          })}
        </g>
      )}

      <SvgPart id="atom" anchor={[P[0]![0] - 30, P[0]![1] - 34]}>
        {mol.atomy.map((a, i) => (
          <Atom key={i} x={P[i]![0]} y={P[i]![1]} el={a.el} r={rAt(a.el)} />
        ))}
      </SvgPart>

      <SvgPart id="wolna-para" anchor={wolnePary[0] ? [wolnePary[0].c[0] + 26, wolnePary[0].c[1] - 6] : undefined}>
        {wolnePary.map((w, i) => (
          <g key={i}>
            <circle cx={w.c[0]} cy={w.c[1]} r={14} fill="transparent" />
            <Elektron x={w.c[0] + w.n[0] * 6.5} y={w.c[1] + w.n[1] * 6.5} r={4.6} opacity={1 - v} />
            <Elektron x={w.c[0] - w.n[0] * 6.5} y={w.c[1] - w.n[1] * 6.5} r={4.6} opacity={1 - v} />
            {v > 0.02 && <line x1={w.c[0] + w.n[0] * 12} y1={w.c[1] + w.n[1] * 12} x2={w.c[0] - w.n[0] * 12} y2={w.c[1] - w.n[1] * 12} stroke={C.elektron} strokeWidth={3.4} strokeLinecap="round" opacity={v} />}
          </g>
        ))}
      </SvgPart>

      <SvgPart id="wspolna-para" anchor={[wiazace[0]!.M[0], wiazace[0]!.M[1] - (mol.wiazania[0]![2] > 1 ? 34 : 30)]}>
        {wiazace.map((e, i) => (
          <g key={i}>
            <Elektron x={e.a[0]} y={e.a[1]} r={4.6} opacity={1 - v} />
            <Elektron x={e.b[0]} y={e.b[1]} r={4.6} opacity={1 - v} />
          </g>
        ))}
        {/* obwódka wspólnych par: to one są wiązaniem */}
        {razem &&
          mol.wiazania.map(([a, b, k], i) => {
            const M: Pt = [(P1[a]![0] + P1[b]![0]) / 2, (P1[a]![1] + P1[b]![1]) / 2];
            const poziome = Math.abs(P1[b]![0] - P1[a]![0]) > Math.abs(P1[b]![1] - P1[a]![1]);
            const wzdluz = 9 + k * 7;
            return <ellipse key={i} cx={M[0]} cy={M[1]} rx={poziome ? wzdluz : 15} ry={poziome ? 15 : wzdluz} fill="none" stroke={C.accent} strokeWidth={1.8} opacity={(1 - v) * 0.9} />;
          })}
      </SvgPart>

      {oktet && razem && (
        <SvgPart id="rachunek">
          {mol.atomy.map((a, i) => {
            const r = rachunekPos(i);
            return (
              <Napis key={i} x={r.x} y={r.y} anchor={r.anchor} color={C.accent} size={FS.small} weight={700}>
                {wokol[i]} e⁻
              </Napis>
            );
          })}
        </SvgPart>
      )}

      </g>

      <g pointerEvents="none">
        <Napis x={300} y={506} anchor="middle" color={C.text} size={FS.small}>
          elektrony walencyjne: {rachunekWal} = {suma} ({liczebnik(suma / 2, ["para", "pary", "par"])})
        </Napis>
        {!razem ? (
          <Napis x={300} y={540} anchor="middle" size={FS.small}>
            do dubletu lub oktetu brakuje – {braki}
          </Napis>
        ) : (
          <Napis x={300} y={540} anchor="middle" size={FS.small}>
            {opisWiazan}, wolne pary: {nWolnych}
          </Napis>
        )}
        {oktet && razem && (
          <Napis x={300} y={574} anchor="middle" color={C.accent} size={FS.small}>
            {grupy.map((g) => `${g.el}: ${g.el === "H" ? "dublet (2 e⁻)" : "oktet (8 e⁻)"}`).join(", ")}
          </Napis>
        )}
      </g>
    </SvgStage>
  );
}

/* ═══════════════════════════ 2. polaryzacja wiązania ═══════════════════════════ */

type ParaDef = { a: string; b: string; ea: number; eb: number; cyfry: number };
const PARY: Record<string, ParaDef> = {
  HH: { a: "H", b: "H", ea: E_PAULING.H!, eb: E_PAULING.H!, cyfry: 1 },
  CH: { a: "H", b: "C", ea: E_PAULING.H!, eb: E_PAULING.C!, cyfry: 1 },
  CO: { a: "C", b: "O", ea: E_PAULING.C!, eb: E_PAULING.O!, cyfry: 1 },
  HCl: { a: "H", b: "Cl", ea: E_PAULING.H!, eb: E_PAULING.Cl!, cyfry: 1 },
  OH: { a: "H", b: "O", ea: E_PAULING.H!, eb: E_PAULING.O!, cyfry: 1 },
  // wartości dla NaCl jak w następnej lekcji: 3,16 − 0,93 = 2,23
  NaCl: { a: "Na", b: "Cl", ea: 0.93, eb: 3.16, cyfry: 2 },
};
const DE_MAX = 3.3;

/** Gdy uczeń (albo krok) zmieni `klucz`, ustaw `cel` na wartość dla nowego wyboru – tylko przy zmianie klucza. */
function useSprzezenie(klucz: string, cel: string, wartosc: number | undefined) {
  const scene = useScene();
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  const stan = useRef(scene.state);
  stan.current = scene.state;
  const poprzedni = useRef(klucz);
  useEffect(() => {
    if (poprzedni.current === klucz) return;
    poprzedni.current = klucz;
    if (wartosc !== undefined && stan.current[cel] !== wartosc) setValue.current(cel, wartosc);
  }, [klucz, cel, wartosc]);
}

function Polaryzacja() {
  const scene = useScene();
  const klucz = String(useSceneValue("para", "OH"));
  const def = PARY[klucz];
  const deNat = def ? Math.round(Math.abs(def.eb - def.ea) * 10) / 10 : undefined;
  const deCel = clamp(Number(useSceneValue("de", 1.2)) || 0, 0, DE_MAX);
  useSprzezenie(klucz, "de", deNat);
  const zgodna = def !== undefined && Math.abs(deCel - Math.abs(def.eb - def.ea)) < 0.06;
  const deDokl = zgodna ? Math.abs(def.eb - def.ea) : deCel;
  const [de] = useTween([deDokl], 5, scene.motion !== 0) as [number];
  const rodzaj = rodzajWiazania(deDokl);
  const jon = rodzaj === "jonowe";
  const elA = zgodna ? def.a : "A";
  const elB = zgodna ? def.b : "B";

  const ax = 185;
  const bx = 415;
  const cy = 215;
  const R = 46;
  const g = rodzajWiazania(de) === "jonowe" ? 1 : (0.72 * de) / 1.7;
  const f = clamp(de / 1.7, 0, 1);
  const cx = 300 + 115 * g;
  const rx = lerp(150, 66, g);
  const ry = lerp(74, 66, g);
  const sx = (d: number) => 60 + (480 * d) / DE_MAX;
  const NAZWY = { niespolaryzowane: "kowalencyjne niespolaryzowane", spolaryzowane: "kowalencyjne spolaryzowane", jonowe: "jonowe" } as const;
  const delty = rodzaj === "spolaryzowane";
  const cyfry = zgodna ? def.cyfry : 1;

  return (
    <SvgStage viewBox={VB}>
      <Napis x={300} y={44} anchor="middle" size={FS.small}>
        wspólna para elektronów – kto ciągnie ją mocniej?
      </Napis>
      <SvgPart id="chmura" anchor={[cx, cy - ry - 4]}>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={C.elektron} fillOpacity={0.2} stroke={C.elektron} strokeOpacity={0.7} strokeWidth={1.6} />
      </SvgPart>
      <SvgPart id="atom-slabszy" anchor={[ax - 40, cy + 52]}>
        <Atom x={ax} y={cy} el={elA} r={R} ladunek={jon ? 1 : undefined} />
      </SvgPart>
      <SvgPart id="atom-silniejszy" anchor={[bx + 40, cy + 52]}>
        <Atom x={bx} y={cy} el={elB} r={R} ladunek={jon ? -1 : undefined} />
      </SvgPart>
      <g pointerEvents="none">
        <Elektron x={jon ? bx - R - 2 : cx} y={cy - 9} r={6} />
        <Elektron x={jon ? bx - R - 2 : cx} y={cy + 9} r={6} />
      </g>
      <SvgPart id="ladunki">
        <rect x={ax - 40} y={96} width={80} height={52} fill="transparent" />
        <rect x={bx - 40} y={96} width={80} height={52} fill="transparent" />
        {delty && (
          <>
            <Delta x={ax} y={140} znak={1} size={lerp(24, 44, f)} />
            <Delta x={bx} y={140} znak={-1} size={lerp(24, 44, f)} />
          </>
        )}
        {jon && (
          <>
            <Napis x={ax} y={138} anchor="middle" color={C.plus} size={FS.txt} weight={700}>
              kation
            </Napis>
            <Napis x={bx} y={138} anchor="middle" color={C.minus} size={FS.txt} weight={700}>
              anion
            </Napis>
          </>
        )}
        {rodzaj === "niespolaryzowane" && (
          <Napis x={300} y={138} anchor="middle" size={FS.small}>
            {deDokl === 0 ? "para dokładnie pośrodku" : "przesunięcie znikome"}
          </Napis>
        )}
      </SvgPart>
      {zgodna && (
        <g>
          <Napis x={ax} y={cy + R + 38} anchor="middle" color={C.text} size={FS.txt}>
            E = {fmt(def.ea, cyfry)}
          </Napis>
          <Napis x={bx} y={cy + R + 38} anchor="middle" color={C.text} size={FS.txt}>
            E = {fmt(def.eb, cyfry)}
          </Napis>
        </g>
      )}
      <Napis x={300} y={358} anchor="middle" color={C.text} size={FS.big} weight={700}>
        {zgodna ? `ΔE = ${fmt(Math.max(def.ea, def.eb), cyfry)} − ${fmt(Math.min(def.ea, def.eb), cyfry)} = ${fmt(deDokl, cyfry)}` : `ΔE = ${fmt(deDokl, 1)}`}
      </Napis>

      <SvgPart id="skala" anchor={[sx(DE_MAX) - 6, 404]}>
        <rect x={sx(0)} y={424} width={sx(0.4) - sx(0)} height={18} fill="rgba(255,255,255,0.10)" />
        <rect x={sx(0.4)} y={424} width={sx(1.7) - sx(0.4)} height={18} fill="rgba(255,255,255,0.22)" />
        <rect x={sx(1.7)} y={424} width={sx(DE_MAX) - sx(1.7)} height={18} fill="rgba(255,255,255,0.36)" />
        {[0, 0.4, 1.7].map((d) => (
          <g key={d}>
            <line x1={sx(d)} y1={418} x2={sx(d)} y2={448} stroke={C.text} strokeWidth={2} />
            <Napis x={sx(d)} y={474} anchor="middle" color={C.text} size={FS.small}>
              {fmt(d, 1)}
            </Napis>
          </g>
        ))}
        <path d={`M${sx(de)},422 l-10,-17 l20,0 Z`} fill={C.accent} />
        <Napis x={sx(DE_MAX)} y={474} anchor="end" size={FS.small}>
          ΔE
        </Napis>
      </SvgPart>
      <Napis x={300} y={528} anchor="middle" color={C.accent} size={FS.big} weight={700}>
        wiązanie {NAZWY[rodzaj]}
      </Napis>
      <Napis x={300} y={566} anchor="middle" size={FS.small}>
        {rodzaj === "niespolaryzowane" ? "ΔE ≤ 0,4" : rodzaj === "spolaryzowane" ? "0,4 < ΔE < 1,7 – ładunki cząstkowe δ⁺ i δ⁻" : "ΔE ≥ 1,7 – elektrony przechodzą w całości"}
      </Napis>
    </SvgStage>
  );
}

/* ═══════════════════════════ 3. dipol: kształt cząsteczki ═══════════════════════════ */

const DIPOLE: Record<string, { c: string; e: string; kat: number; de: number; wolne: boolean; krotnosc: 1 | 2; nazwa: string }> = {
  H2O: { c: "O", e: "H", kat: 104.5, de: 1.2, wolne: true, krotnosc: 1, nazwa: "woda" },
  CO2: { c: "C", e: "O", kat: 180, de: 0.9, wolne: false, krotnosc: 2, nazwa: "dwutlenek węgla" },
};

function Dipol() {
  const scene = useScene();
  const id = String(useSceneValue("czasteczka", "H2O"));
  const klucz = DIPOLE[id] ? id : "H2O";
  const m = DIPOLE[klucz]!;
  const katCel = clamp(Number(useSceneValue("kat", m.kat)) || m.kat, 90, 180);
  useSprzezenie(klucz, "kat", m.kat);
  const wektory = !!useSceneValue("wektory", true);
  const suma = !!useSceneValue("suma", true);
  const [kat] = useTween([katCel], 5, scene.motion !== 0) as [number];

  const cPos: Pt = [300, lerp(205, 250, (kat - 90) / 90)];
  const Lb = 140;
  const half = (kat / 2) * (Math.PI / 180);
  const e1: Pt = [-Math.sin(half), Math.cos(half)];
  const e2: Pt = [Math.sin(half), Math.cos(half)];
  const ends: Pt[] = [e1, e2].map((e) => [cPos[0] + e[0] * Lb, cPos[1] + e[1] * Lb] as Pt);
  const rC = m.c === "O" ? 34 : 30;
  const rE = m.e === "H" ? 24 : 34;
  // przesunięcie ładunku w wiązaniu: od δ⁺ do δ⁻; środek jest δ⁻, gdy jest bardziej elektroujemny (O w wodzie)
  const doSrodka = E_PAULING[m.c]! > E_PAULING[m.e]!;
  const dl = 62 * (m.de / 1.2);
  const zn = doSrodka ? -1 : 1;
  const wyp = 2 * dl * Math.cos(half); // długość sumy; kierunek: w górę (ku środkowi), gdy doSrodka, inaczej w dół
  const polarna = wyp > 0.04 * dl;
  const naturalny = Math.abs(katCel - m.kat) < 0.26;
  const wypUmowna = 2 * m.de * Math.cos((katCel / 2) * (Math.PI / 180));

  return (
    <SvgStage viewBox={VB}>
      <Wzor x={28} y={50} s={klucz} size={36} color={C.text} />
      <Napis x={572} y={46} anchor="end" size={FS.small}>
        {naturalny ? `${m.nazwa} – kąt ${fmt(m.kat, 1)}°` : `${m.nazwa} – gdyby kąt wynosił ${fmt(katCel, 1)}°`}
      </Napis>

      {ends.map((p, i) => {
        const e = i === 0 ? e1 : e2;
        return <Wiazanie key={i} x1={cPos[0] + e[0] * rC} y1={cPos[1] + e[1] * rC} x2={p[0] - e[0] * rE} y2={p[1] - e[1] * rE} krotnosc={m.krotnosc} width={4} />;
      })}

      <SvgPart id="kat-wiazan" anchor={[cPos[0], cPos[1] + 86]}>
        {kat < 179.5 && (
          <path
            d={`M${cPos[0] + e1[0] * 56},${cPos[1] + e1[1] * 56} A56,56 0 0 0 ${cPos[0] + e2[0] * 56},${cPos[1] + e2[1] * 56}`}
            fill="none"
            stroke={C.muted}
            strokeWidth={2}
            strokeDasharray="4 5"
          />
        )}
        <Napis x={cPos[0]} y={cPos[1] + 92} anchor="middle" color={C.text} size={FS.txt}>
          {fmt(katCel, 1)}°
        </Napis>
      </SvgPart>

      <SvgPart id="atom-centralny" anchor={[cPos[0] - rC - 22, cPos[1] - 4]}>
        <Atom x={cPos[0]} y={cPos[1]} el={m.c} r={rC} />
      </SvgPart>
      {ends.map((p, i) => (
        <Atom key={i} x={p[0]} y={p[1]} el={m.e} r={rE} />
      ))}

      {m.wolne && (
        <SvgPart id="wolne-pary" anchor={[cPos[0] + 62, cPos[1] - 50]}>
          {[52, 128].map((a) => {
            const [dx, dy] = kier(a);
            const c: Pt = [cPos[0] + dx * (rC + 13), cPos[1] + dy * (rC + 13)];
            return (
              <g key={a}>
                <circle cx={c[0]} cy={c[1]} r={15} fill="transparent" />
                <Elektron x={c[0] - dy * 6.5} y={c[1] + dx * 6.5} r={4.8} />
                <Elektron x={c[0] + dy * 6.5} y={c[1] - dx * 6.5} r={4.8} />
              </g>
            );
          })}
        </SvgPart>
      )}

      {/* ładunki cząstkowe przy atomach */}
      <g pointerEvents="none">
        <Delta x={cPos[0] + (doSrodka ? rC + 34 : 0)} y={doSrodka ? cPos[1] + 12 : cPos[1] - rC - 14} znak={doSrodka ? -1 : 1} />
        {ends.map((p, i) => (
          <Delta key={i} x={p[0] + (i === 0 ? -1 : 1) * (kat > 150 ? 0 : rE + 22)} y={kat > 150 ? p[1] - rE - 14 : p[1] + 10} znak={doSrodka ? 1 : -1} />
        ))}
      </g>

      {wektory && (
        <SvgPart id="wektory-wiazan">
          {[e1, e2].map((e, i) => {
            // strzałka wzdłuż wiązania, odsunięta w bok (na zewnątrz kąta)
            const n: Pt = i === 0 ? [-e[1], e[0]] : [e[1], -e[0]];
            const nn: Pt = kat > 179.5 ? [0, 1] : n;
            const off = kat > 179.5 ? 34 : 26;
            const mid: Pt = [cPos[0] + e[0] * (Lb * 0.52) + nn[0] * off, cPos[1] + e[1] * (Lb * 0.52) + nn[1] * off];
            return <Strzalka key={i} x1={mid[0] - (zn * e[0] * dl) / 2} y1={mid[1] - (zn * e[1] * dl) / 2} x2={mid[0] + (zn * e[0] * dl) / 2} y2={mid[1] + (zn * e[1] * dl) / 2} color={C.light} width={4.5} />;
          })}
        </SvgPart>
      )}

      {suma && (
        <SvgPart id="wypadkowa" anchor={[cPos[0] + 30, doSrodka ? cPos[1] - rC - 60 : cPos[1] + rC + 40]}>
          {polarna ? (
            <Strzalka x1={300} y1={doSrodka ? cPos[1] - rC - 8 : cPos[1] + rC + 104} x2={300} y2={doSrodka ? cPos[1] - rC - 8 - wyp : cPos[1] + rC + 104 + wyp} color={C.accent} width={6} />
          ) : (
            <g>
              <circle cx={262} cy={cPos[1] - rC - 70} r={9} fill="none" stroke={C.accent} strokeWidth={3} />
              <Napis x={280} y={cPos[1] - rC - 62} color={C.accent} size={FS.txt} weight={700}>
                suma = 0
              </Napis>
            </g>
          )}
        </SvgPart>
      )}

      <g pointerEvents="none">
        <Napis x={300} y={506} anchor="middle" color={C.text} size={FS.small}>
          wiązania {m.c}–{m.e} spolaryzowane: ΔE = {fmt(m.de, 1)}
        </Napis>
        <Napis x={300} y={540} anchor="middle" size={FS.small}>
          {polarna ? `suma przesunięć: 2 · ${fmt(m.de, 1)} · cos ${fmt(katCel / 2, 1)}° ≈ ${fmt(wypUmowna, 1)}` : "przeciwne przesunięcia ładunku znoszą się"}
        </Napis>
        <Napis x={300} y={576} anchor="middle" color={C.accent} size={FS.txt} weight={700}>
          {polarna ? "cząsteczka polarna – dipol" : "cząsteczka niepolarna"}
        </Napis>
      </g>
    </SvgStage>
  );
}

/* ═══════════════════════════ 4. strużka wody i naelektryzowana pałeczka ═══════════════════════════ */

function Strumien() {
  const scene = useScene();
  const zblCel = clamp(Number(useSceneValue("zblizenie", 0)) || 0, 0, 100);
  const ciecz = String(useSceneValue("ciecz", "woda"));
  const lupa = !!useSceneValue("lupa", false);
  const [zbl] = useTween([zblCel], 5, scene.motion !== 0) as [number];
  const polarna = ciecz !== "olej";
  const z = zbl / 100;
  const X0 = 330;
  const Y0 = 96;
  const Y1 = 480;
  const YR = 190; // od tej wysokości pałeczka działa na strużkę
  const D = polarna ? 78 * z * z : 0;
  const xs = (y: number) => X0 + (y <= YR ? 0 : D * Math.pow((y - YR) / (Y1 - YR), 1.6));
  const pts: string[] = [];
  for (let y = Y0; y <= Y1; y += 8) pts.push(`${xs(y).toFixed(1)},${y}`);
  const rodX = lerp(560, 442, z);
  const kolor = polarna ? C.minus : "#d9a441";
  const dipole = (() => {
    const rnd = seeded(7);
    return Array.from({ length: 6 }, (_, i) => ({ x: 60 + (i % 3) * 62 + rnd() * 14, y: 300 + Math.floor(i / 3) * 74 + rnd() * 16, phi0: rnd() * 360 }));
  })();

  return (
    <SvgStage viewBox={VB}>
      <SvgPart id="kran" anchor={[X0 - 70, 52]}>
        <path d={`M${X0 - 120},40 L${X0 - 12},40 Q${X0 + 12},40 ${X0 + 12},64 L${X0 + 12},${Y0} L${X0 - 12},${Y0} L${X0 - 12},66 L${X0 - 120},66 Z`} fill={C.metal} fillOpacity={0.75} stroke="rgba(255,255,255,0.4)" strokeWidth={1.5} />
      </SvgPart>
      <line x1={150} y1={Y1 + 8} x2={590} y2={Y1 + 8} stroke={C.line} strokeWidth={3} />
      <SvgPart id="strumien" anchor={[xs(430) - 28, 430]}>
        <polyline points={pts.join(" ")} fill="none" stroke={kolor} strokeOpacity={0.85} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
        <line x1={X0} y1={Y0} x2={X0} y2={Y1} stroke={C.line} strokeWidth={1.5} strokeDasharray="3 8" />
      </SvgPart>
      <SvgPart id="paleczka" anchor={[rodX + 34, 180]}>
        <rect x={rodX - 13} y={200} width={26} height={170} rx={13} fill={C.violet} fillOpacity={0.5} stroke={C.violet} strokeWidth={2} />
        {[226, 262, 298, 334].map((y) => (
          <text key={y} x={rodX} y={y + 8} textAnchor="middle" fontSize={24} fontWeight={700} fill={C.text} pointerEvents="none">
            −
          </text>
        ))}
      </SvgPart>
      <Napis x={rodX} y={188} anchor="middle" size={FS.small}>
        pałeczka (−)
      </Napis>

      {lupa && (
        <SvgPart id="lupa" anchor={[40, 262]}>
          <rect x={22} y={244} width={228} height={226} rx={18} fill={C.panel} stroke={C.line} strokeWidth={1.5} />
          {polarna && (
            <g>
              <circle cx={62} cy={446} r={8} fill="#f0645a" />
              <Delta x={88} y={454} znak={-1} size={FS.txt} />
              <circle cx={160} cy={446} r={6.5} fill="#e9e9f2" />
              <Delta x={184} y={454} znak={1} size={FS.txt} />
            </g>
          )}
          {dipole.map((d, i) =>
            polarna ? (
              // dipol obraca się tlenem (δ⁻) od pałeczki, wodorami (δ⁺) do niej – pałeczka jest po prawej
              <Woda key={i} x={d.x} y={d.y} s={1.7} phi={lerp(d.phi0, 180 + (i % 2 ? 8 : -8), z)} />
            ) : (
              <ellipse key={i} cx={d.x} cy={d.y} rx={24} ry={11} transform={`rotate(${d.phi0} ${d.x} ${d.y})`} fill="#d9a441" fillOpacity={0.7} stroke="rgba(255,255,255,0.35)" />
            ),
          )}
          <Napis x={136} y={232} anchor="middle" size={FS.small}>
            {polarna ? "drobiny wody" : "drobiny niepolarne"}
          </Napis>
        </SvgPart>
      )}

      <g pointerEvents="none">
        <Napis x={300} y={540} anchor="middle" color={C.text} size={FS.small}>
          {!polarna ? "ciecz niepolarna: drobiny bez biegunów – strużka leci prosto" : z < 0.15 ? "pałeczka daleko – strużka wody leci prosto" : "dipole wody zwracają się biegunem δ⁺ do pałeczki"}
        </Napis>
        <Napis x={300} y={576} anchor="middle" color={C.accent} size={FS.txt} weight={700}>
          {polarna && z >= 0.15 ? "strużka odchyla się ku pałeczce" : "brak odchylenia"}
        </Napis>
      </g>
    </SvgStage>
  );
}
