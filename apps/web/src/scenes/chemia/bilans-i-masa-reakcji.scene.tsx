/**
 * Bilans i masa reakcji chemicznej (SVG) – pięć widoków jednej opowieści: „atomy nie znikają, tylko zmieniają
 * połączenia, więc masa też nie znika”.
 *
 * widok "bilans"      – równanie ze współczynnikami (+/− dodają całe cząsteczki), waga szalkowa z modelami drobin
 *                       (lewa szalka: substraty, prawa: produkty; waży masę atomów w u), licznik atomów każdego
 *                       pierwiastka. Waga staje poziomo, gdy atomy się zgadzają; nagroda – równanie w kolorze akcentu.
 * widok "model"       – przebudowa „klocków”: te same kulki przechodzą od substratów przez luźne atomy do produktów
 *                       (etap 0 → 1 → 2); opcjonalnie schemat słowny (napisy: "slowa") i odczytanie równania (czytaj).
 * widok "masa"        – ocet + soda w kolbie na wadze elektronicznej: układ otwarty (CO₂ ucieka, wskazanie maleje)
 *                       i zamknięty balonikiem (wskazanie bez zmian). Masy jak w lekcji; ubytek liczony z równania.
 * widok "sklad"       – prawo stałości składu i obliczenia: tryb "proba" (masa pierwiastka A → ile B, stosunek stały),
 *                       "nadmiar" (dwie masy → produkt i nieprzereagowana reszta), "procent" (części masowe, %, masy).
 * widok "katalizator" – rozkład H₂O₂ bez MnO₂ i z MnO₂ (zapis nad strzałką; katalizator zostaje niezmieniony).
 *
 * Elementy (id → YAML `parts`): "rownanie", "wspolczynnik", "substraty", "produkty", "waga", "licznik", "strzalka",
 * "odczyt", "kolba", "soda", "balonik", "gaz", "wyswietlacz", "zwiazek", "stosunek", "pierwiastek-a",
 * "pierwiastek-b", "produkt", "nadmiar", "probowka", "katalizator", "tlen", "drobiny".
 *
 * Stan (`params` / `controls` / `state`):
 *   widok ("bilans" | "model" | "masa" | "sklad" | "katalizator"),
 *   reakcja ("woda" | "amoniak" | "magnez" | "glin" | "zelazo" | "metan" | "chlorowodor" | "wegiel" | "nadtlenek" |
 *            "rtec" | "topnienie"), k1…k4 (współczynniki startowe w widoku „bilans”, 1–6),
 *   etap (model: 0 substraty, 1 luźne atomy, 2 produkty; masa: 0 przed, 1 po), napisy ("wzory" | "slowa"),
 *   czytaj (bool – odczytanie równania i stosunek liczbowy drobin), licznik (bool, domyślnie true),
 *   uklad ("otwarty" | "zamkniety"),
 *   zwiazek ("MgO" | "H2O" | "CuO" | "FeS" | "CO2"), tryb ("proba" | "nadmiar" | "procent"), mA, mB (g), skala (g na
 *   całą szerokość słupka), pokaz (0–3: ile kroków rachunku nadmiaru widać), procenty (bool), mProbki (g; 0 = ukryj),
 *   katalizator (bool).
 * Ruchy z przycisków sceny są lokalne i wracają do ustawień kroku przy zmianie kroku.
 */
import { useEffect, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { napisGuzika, usePlay } from "../biologia/kosc-laboratorium-wspolne";
import { useTween } from "../matematyka/wspolne-2d";
import { Atom, C, FONT, MONO, Wiazanie, Wzor, clamp, fmt, kolorPierwiastka, lerp, losowe, useElementSize, viewWidth } from "./svg-wspolne";
import {
  Czasteczka,
  MOLE,
  Przycisk,
  REAKCJE,
  ZWIAZKI,
  licz,
  masaCzasteczki,
  nwd,
  odmiana,
  policzAtomy,
  pozycjaAtomu,
  rAtomu,
  rozmiesc,
  stosunekMasowy,
  type Mol,
} from "./bilans-i-masa-reakcji-wspolne";

const H = 460;

interface V {
  W: number;
  narrow: boolean;
  fs: number;
}

const DOLNE = "₀₁₂₃₄₅₆₇₈₉";
/** Wzór zwykłym tekstem z indeksami dolnymi (do zdań): "H2O" → „H₂O”. */
const uni = (wzor: string) => wzor.replace(/([A-Za-z)])(\d+)/g, (_, a: string, d: string) => a + [...d].map((c) => DOLNE[Number(c)]).join(""));

function Tekst({ x, y, children, size, color = C.text, weight = 500, anchor = "middle" }: { x: number; y: number; children: ReactNode; size: number; color?: string; weight?: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={size} fontWeight={weight} fill={color} fontFamily={FONT}>
      {children}
    </text>
  );
}

/** Nazwa substancji – w razie potrzeby w dwóch wierszach. */
function Nazwa({ x, y, text, maxW, size, color = C.text }: { x: number; y: number; text: string; maxW: number; size: number; color?: string }) {
  const szer = (s: string) => s.length * size * 0.56;
  const sp = text.indexOf(" ");
  if (szer(text) <= maxW || sp < 0) return <Tekst x={x} y={y} size={size} color={color} weight={600}>{text}</Tekst>;
  return (
    <>
      <Tekst x={x} y={y - size * 0.55} size={size} color={color} weight={600}>{text.slice(0, sp)}</Tekst>
      <Tekst x={x} y={y + size * 0.6} size={size} color={color} weight={600}>{text.slice(sp + 1)}</Tekst>
    </>
  );
}

/** Strzałka reakcji z warunkiem albo katalizatorem nad nią. */
function Strzalka({ x, y, w, nad, wyroznij = false }: { x: number; y: number; w: number; nad?: string; wyroznij?: boolean }) {
  const wzor = !!nad && /^[A-Z][A-Za-z0-9]+$/.test(nad) && nad.length > 1;
  return (
    <g>
      <rect x={x} y={y - 26} width={w} height={40} fill="transparent" />
      <line x1={x + 4} y1={y} x2={x + w - 8} y2={y} stroke={C.text} strokeWidth={2.4} strokeLinecap="round" />
      <path d={`M${x + w - 14},${y - 6} L${x + w - 4},${y} L${x + w - 14},${y + 6}`} fill="none" stroke={C.text} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
      {nad &&
        (wzor ? (
          <Wzor x={x + w / 2 - 2} y={y - 9} s={nad} size={15} anchor="middle" color={wyroznij ? C.accent : C.text} />
        ) : (
          <text x={x + w / 2 - 2} y={y - 8} textAnchor="middle" fontSize={nad.length > 2 ? 13 : 16} fontStyle={nad.length > 2 ? "normal" : "italic"} fontWeight={600} fill={wyroznij ? C.accent : C.text} fontFamily={FONT}>
            {nad}
          </text>
        ))}
    </g>
  );
}

/** Licznik atomów: dla każdego pierwiastka „po lewej = / ≠ po prawej”. */
function Licznik({ W, y, els, aL, aR }: { W: number; y: number; els: string[]; aL: Record<string, number>; aR: Record<string, number> }) {
  const n = Math.max(1, els.length);
  const gap = 8;
  const cw = Math.min(170, (W - 24 - (n - 1) * gap) / n);
  const total = n * cw + (n - 1) * gap;
  const x0 = (W - total) / 2;
  return (
    <SvgPart id="licznik" anchor={[x0 + total - 6, y - 6]}>
      {els.map((el, i) => {
        const l = aL[el] ?? 0;
        const r = aR[el] ?? 0;
        const ok = l === r;
        const x = x0 + i * (cw + gap);
        return (
          <g key={el}>
            <rect x={x} y={y} width={cw} height={40} rx={12} fill={C.panel} stroke={ok ? "rgba(200,242,87,0.45)" : C.line} strokeWidth={1.4} />
            <Atom x={x + 23} y={y + 20} el={el} r={13} />
            <text x={x + (cw + 40) / 2} y={y + 27} textAnchor="middle" fontSize={20} fontWeight={700} fill={ok ? C.accent : C.plus} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
              {l} {ok ? "=" : "≠"} {r}
            </text>
          </g>
        );
      })}
    </SvgPart>
  );
}

const calk = (v: unknown, def: number, lo: number, hi: number) => clamp(Math.round(Number(v) || def), lo, hi);

/* ───────────────────────── widok: bilans ───────────────────────── */

function Bilans({ W, narrow, fs }: V) {
  const scene = useScene();
  const id = String(useSceneValue("reakcja", "woda"));
  const r = REAKCJE[id] ?? REAKCJE.woda!;
  const all = [...r.sub, ...r.prod];
  const kIn = [useSceneValue("k1", 1), useSceneValue("k2", 1), useSceneValue("k3", 1), useSceneValue("k4", 1)].map((v) => calk(v, 1, 1, 6));
  const [k, setK] = useState<number[]>(kIn);
  const resetKey = `${id}|${kIn.join(",")}|${scene.step}`;
  useEffect(() => {
    setK(kIn);
  }, [resetKey]); // eslint-disable-line react-hooks/exhaustive-deps

  const ks = all.map((_, i) => k[i] ?? 1);
  const nS = r.sub.length;
  const kL = ks.slice(0, nS);
  const kR = ks.slice(nS);
  const aL = policzAtomy(r.sub, kL);
  const aR = policzAtomy(r.prod, kR);
  const els = [...new Set([...Object.keys(aL), ...Object.keys(aR)])];
  const mL = r.sub.reduce((s, m, i) => s + kL[i]! * masaCzasteczki(m), 0);
  const mR = r.prod.reduce((s, m, i) => s + kR[i]! * masaCzasteczki(m), 0);
  const atomyOK = els.every((e) => (aL[e] ?? 0) === (aR[e] ?? 0));
  const g = ks.reduce((p, q) => nwd(p, q));
  const gotowe = atomyOK && g === 1;

  /* równanie z przyciskami */
  const n = all.length;
  const arrowW = 40;
  const plusW = 16;
  const bw = Math.min(132, (W - 20 - arrowW - plusW * (n - 2)) / n);
  const total = n * bw + arrowW + plusW * (n - 2);
  let x = (W - total) / 2;
  const bloki: { x: number; i: number }[] = [];
  const plusy: number[] = [];
  let arrowX = 0;
  all.forEach((_, i) => {
    bloki.push({ x, i });
    x += bw;
    if (i === nS - 1) {
      arrowX = x;
      x += arrowW;
    } else if (i < n - 1) {
      plusy.push(x + plusW / 2);
      x += plusW;
    }
  });
  const fsW = bw < 100 ? 21 : 25;
  const zmien = (i: number, d: number) => setK(ks.map((v, j) => (j === i ? clamp(v + d, 1, 6) : v)));

  /* waga */
  const cx = W / 2;
  const pivotY = 134;
  const HB = Math.min(230, W / 4);
  const PW = Math.min(250, W / 2 - 26);
  const SL = 146;
  const diff = mR - mL;
  const kat = diff === 0 ? 0 : Math.sign(diff) * clamp((Math.abs(diff) / (mL + mR)) * 60, 3, 10);
  const theta = (kat * Math.PI) / 180;
  const [th] = useTween([theta], 5, scene.motion > 0);
  const lx = cx - HB * Math.cos(th!);
  const ly = pivotY - HB * Math.sin(th!);
  const rx = cx + HB * Math.cos(th!);
  const ry = pivotY + HB * Math.sin(th!);
  const layL = rozmiesc(r.sub.map((m, i) => ({ mol: MOLE[m]!, n: kL[i]! })), -PW / 2 + 10, PW - 20, -3, 104, 20, true);
  const layR = rozmiesc(r.prod.map((m, i) => ({ mol: MOLE[m]!, n: kR[i]! })), -PW / 2 + 10, PW - 20, -3, 104, 20, true);
  const u = Math.min(layL.u, layR.u);

  const szalka = (px: number, py: number, mols: string[], lay: typeof layL, masa: number, partId: "substraty" | "produkty") => (
    <SvgPart id={partId} anchor={[px + (partId === "substraty" ? -PW / 2 + 12 : PW / 2 - 12), py + 30]}>
      <path d={`M${px},${py - SL} L${px - PW / 2 + 8},${py} M${px},${py - SL} L${px + PW / 2 - 8},${py}`} stroke={C.dim} strokeWidth={1.5} fill="none" />
      <rect x={px - PW / 2} y={py - 108} width={PW} height={124} fill="transparent" />
      <g transform={`translate(${px},${py})`}>
        {mols.map((m, gi) => lay.miejsca[gi]!.map((p, mi) => <Czasteczka key={`${gi}-${mi}`} mol={MOLE[m]!} x={p.x} y={p.y} u={u} />))}
        <path d={`M${-PW / 2},0 L${PW / 2},0 L${PW / 2 - 16},13 L${-PW / 2 + 16},13 Z`} fill="rgba(242,241,248,0.14)" stroke="rgba(255,255,255,0.4)" strokeWidth={2} strokeLinejoin="round" />
        <text x={0} y={36} textAnchor="middle" fontSize={fs} fontWeight={600} fill={C.muted} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {licz(masa, 1)} u
        </text>
      </g>
    </SvgPart>
  );

  /* komunikat */
  let l1 = "";
  let l2 = "";
  let col: string = C.text;
  if (gotowe) {
    l1 = "✓ Równanie zbilansowane";
    l2 = `te same atomy po obu stronach, ta sama masa: ${licz(mL, 1)} u`;
    col = C.accent;
  } else if (atomyOK) {
    l1 = "Atomy się zgadzają…";
    l2 = `ale współczynniki da się skrócić przez ${g}`;
    col = C.light;
  } else if (diff === 0) {
    l1 = "Masa wyszła równa, ale atomy nie";
    l2 = "sprawdź licznik atomów każdego pierwiastka";
    col = C.plus;
  } else {
    const e = els.find((el) => (aL[el] ?? 0) !== (aR[el] ?? 0)) ?? els[0]!;
    l1 = `${e}: ${aL[e] ?? 0} po lewej, ${aR[e] ?? 0} po prawej`;
    l2 = "dodawaj całe cząsteczki przyciskami + i −";
    col = C.plus;
  }

  return (
    <>
      <SvgPart id="rownanie" anchor={[Math.min(W - 16, (W + total) / 2 + 4), 26]}>
        {bloki.map(({ x: bx, i }) => (
          <g key={i}>
            <rect x={bx} y={8} width={bw} height={38} fill="transparent" />
            <Wzor x={bx + bw / 2} y={36} s={`${gotowe && ks[i] === 1 ? "" : `${ks[i]} `}${MOLE[all[i]!]!.wzor}`} size={fsW} anchor="middle" color={gotowe ? C.accent : C.text} weight={700} />
          </g>
        ))}
        {plusy.map((px, i) => (
          <Tekst key={i} x={px} y={35} size={20} color={C.muted}>+</Tekst>
        ))}
        <Strzalka x={arrowX} y={28} w={arrowW} nad={r.nad} />
      </SvgPart>
      <SvgPart id="wspolczynnik" anchor={[bloki[0]!.x + bw / 2 - 50, 70]}>
        {bloki.map(({ x: bx, i }) => (
          <g key={i}>
            <Przycisk x={bx + bw / 2 - 42} y={50} w={40} label="−" fs={22} tone="muted" disabled={ks[i]! <= 1} onClick={() => zmien(i, -1)} />
            <Przycisk x={bx + bw / 2 + 2} y={50} w={40} label="+" fs={22} disabled={ks[i]! >= 6} onClick={() => zmien(i, 1)} />
          </g>
        ))}
      </SvgPart>

      {/* statyw */}
      <path d={`M${cx},${pivotY} L${cx},306`} stroke="rgba(255,255,255,0.4)" strokeWidth={5} strokeLinecap="round" />
      <path d={`M${cx - 30},312 Q${cx},298 ${cx + 30},312 Z`} fill="rgba(242,241,248,0.16)" stroke="rgba(255,255,255,0.4)" strokeWidth={2} />

      {szalka(lx, ly + SL, r.sub, layL, mL, "substraty")}
      {szalka(rx, ry + SL, r.prod, layR, mR, "produkty")}

      <SvgPart id="waga" anchor={[cx + 30, pivotY - 20]}>
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="transparent" strokeWidth={24} />
        <line x1={cx} y1={pivotY} x2={cx - 44 * Math.sin(th!)} y2={pivotY + 44 * Math.cos(th!)} stroke={diff === 0 ? C.accent : C.plus} strokeWidth={3} strokeLinecap="round" />
        <circle cx={cx} cy={pivotY} r={7} fill={C.ink} stroke={C.text} strokeWidth={3} />
      </SvgPart>

      <Licznik W={W} y={narrow ? 352 : 350} els={els} aL={aL} aR={aR} />

      <Tekst x={W / 2} y={418} size={narrow ? 19 : 18} color={col} weight={700}>{l1}</Tekst>
      <Tekst x={W / 2} y={442} size={narrow ? 16 : 15} color={C.muted}>{l2}</Tekst>
    </>
  );
}

/* ───────────────────────── widok: model ───────────────────────── */

function Model({ W, narrow }: V) {
  const scene = useScene();
  const id = String(useSceneValue("reakcja", "woda"));
  const r = REAKCJE[id] ?? REAKCJE.woda!;
  const etapIn = calk(useSceneValue("etap", 0), 0, 0, 2);
  const slowa = String(useSceneValue("napisy", "wzory")) === "slowa";
  const czytaj = !!useSceneValue("czytaj", false);
  const licznik = !!useSceneValue("licznik", true);
  const [etap, setEtap] = useState(etapIn);
  const resetKey = `${id}|${etapIn}|${scene.step}`;
  useEffect(() => {
    setEtap(etapIn);
  }, [resetKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const anim = scene.motion > 0;

  const nS = r.sub.length;
  const arrowW = narrow ? 56 : 96;
  const sideW = (W - 24 - arrowW) / 2;
  const Lx0 = 12;
  const Rx0 = 12 + sideW + arrowW;
  const cy = 196;
  const areaH = 206;
  const gatL = r.sub.map((m, i) => ({ mol: MOLE[m]!, n: r.wsp[i]! }));
  const gatR = r.prod.map((m, i) => ({ mol: MOLE[m]!, n: r.wsp[nS + i]! }));
  const u0 = Math.min(rozmiesc(gatL, Lx0, sideW, cy, areaH, narrow ? 36 : 40).u, rozmiesc(gatR, Rx0, sideW, cy, areaH, narrow ? 36 : 40).u);
  const layL = rozmiesc(gatL, Lx0, sideW, cy, areaH, u0);
  const layR = rozmiesc(gatR, Rx0, sideW, cy, areaH, u0);
  const u = u0;

  type A = { el: string; x: number; y: number };
  const rozloz = (gat: { mol: Mol; n: number }[], lay: typeof layL) => {
    const atoms: A[] = [];
    const bonds: { x1: number; y1: number; x2: number; y2: number; k: 1 | 2 | 3 }[] = [];
    gat.forEach(({ mol }, gi) =>
      lay.miejsca[gi]!.forEach((p) => {
        const pos = mol.atoms.map((_, i) => pozycjaAtomu(mol, i, p.x, p.y, u));
        mol.atoms.forEach(([el], i) => atoms.push({ el, x: pos[i]![0], y: pos[i]![1] }));
        mol.bonds.forEach(([a, b, k]) => bonds.push({ x1: pos[a]![0], y1: pos[a]![1], x2: pos[b]![0], y2: pos[b]![1], k }));
      }),
    );
    return { atoms, bonds };
  };
  const S = rozloz(gatL, layL);
  const P = rozloz(gatR, layR);
  const els = [...new Set(S.atoms.map((a) => a.el))];
  // te same kulki: atom substratu → wolne miejsce tego samego pierwiastka w produktach
  const wolne: Record<string, A[]> = {};
  P.atoms.forEach((a) => (wolne[a.el] ??= []).push(a));
  const kulki = S.atoms.map((a) => ({ el: a.el, s: a, p: wolne[a.el]?.shift() ?? a }));
  // luźne atomy: rządki na środku, pierwiastek obok pierwiastka
  const kolej = kulki.map((_, i) => i).sort((a, b) => els.indexOf(kulki[a]!.el) - els.indexOf(kulki[b]!.el) || a - b);
  const N = kulki.length;
  const cols = Math.min(N, narrow ? 5 : 6);
  const rows = Math.ceil(N / cols);
  const cell = Math.min(u * 1.12, (narrow ? W - 60 : W * 0.5) / cols);
  const luz: [number, number][] = [];
  kolej.forEach((idx, j) => {
    const row = Math.floor(j / cols);
    const inRow = row === rows - 1 ? N - row * cols : cols;
    luz[idx] = [W / 2 + ((j % cols) - (inRow - 1) / 2) * cell, cy + (row - (rows - 1) / 2) * cell];
  });

  const aL = policzAtomy(r.sub, r.wsp.slice(0, nS));
  const aR = policzAtomy(r.prod, r.wsp.slice(nS));
  const fsN = narrow ? 17 : 18;

  const naglowek = (gat: typeof gatL, mols: string[], nazwy: string[] | undefined, x0: number, lay: typeof layL) =>
    gat.map(({ mol, n }, gi) => {
      const xc = x0 + lay.cw * (gi + 0.5);
      return (
        <g key={gi}>
          {gi > 0 && <Tekst x={x0 + lay.cw * gi} y={slowa ? 54 : 52} size={19} color={C.muted}>+</Tekst>}
          {slowa ? (
            <Nazwa x={xc} y={54} text={nazwy?.[gi] ?? mol.nazwa} maxW={lay.cw - 18} size={fsN} />
          ) : (
            <Wzor x={xc} y={54} s={`${n > 1 ? `${n} ` : ""}${mol.wzor}`} size={narrow ? 22 : 24} anchor="middle" weight={700} />
          )}
          {czytaj && !r.fizyczne && (
            <>
              <Tekst x={xc} y={336} size={narrow ? 15 : 15} color={C.text} weight={600}>
                {n} {odmiana(n, mol.drobina)}
              </Tekst>
              <Tekst x={xc} y={355} size={narrow ? 15 : 15} color={C.muted}>{MOLE[mols[gi]!]!.dop}</Tekst>
            </>
          )}
        </g>
      );
    });

  const klasa = anim ? "bm-mv" : undefined;
  let przycisk: { label: string; on: () => void; tone: "accent" | "muted" };
  let n1 = "";
  let n2 = "";
  if (r.fizyczne) {
    if (etap < 2) {
      przycisk = { label: "ogrzej", on: () => setEtap(2), tone: "accent" };
      n1 = "lód: cząsteczki wody";
      n2 = "ułożone ciasno i równo";
    } else {
      przycisk = { label: "↺ od nowa", on: () => setEtap(0), tone: "muted" };
      n1 = "te same cząsteczki –";
      n2 = "to zjawisko fizyczne";
    }
  } else if (etap === 0) {
    przycisk = { label: "rozłącz wiązania", on: () => setEtap(1), tone: "accent" };
    n1 = "substraty:";
    n2 = "atomy połączone wiązaniami";
  } else if (etap === 1) {
    przycisk = { label: "złóż produkty", on: () => setEtap(2), tone: "accent" };
    n1 = "wiązania pękły –";
    n2 = "żaden atom nie zniknął";
  } else {
    przycisk = { label: "↺ od nowa", on: () => setEtap(0), tone: "muted" };
    n1 = "te same atomy,";
    n2 = "nowe cząsteczki";
  }
  const bwid = narrow ? 170 : 200;
  const bx = narrow ? 14 : W / 2 - bwid - 12;

  return (
    <>
      <SvgPart id="substraty" anchor={[Lx0 + 14, 92]}>
        <rect x={Lx0} y={6} width={sideW} height={310} rx={14} fill="transparent" stroke={C.line} strokeWidth={1} strokeDasharray="4 6" />
        <Tekst x={Lx0 + sideW / 2} y={24} size={13} color={C.dim} weight={700}>{r.fizyczne ? "PRZED" : "SUBSTRATY"}</Tekst>
        {naglowek(gatL, r.sub, r.nazwySub, Lx0, layL)}
      </SvgPart>
      <SvgPart id="produkty" anchor={[Rx0 + sideW - 14, 92]}>
        <rect x={Rx0} y={6} width={sideW} height={310} rx={14} fill="transparent" stroke={C.line} strokeWidth={1} strokeDasharray="4 6" />
        <Tekst x={Rx0 + sideW / 2} y={24} size={13} color={C.dim} weight={700}>{r.fizyczne ? "PO" : "PRODUKTY"}</Tekst>
        {naglowek(gatR, r.prod, r.nazwyProd, Rx0, layR)}
      </SvgPart>
      <SvgPart id="strzalka" anchor={[W / 2, 78]}>
        <Strzalka x={Lx0 + sideW + 3} y={48} w={arrowW - 6} nad={r.nad} wyroznij={r.nad === "MnO2"} />
      </SvgPart>

      <g style={{ pointerEvents: "none" }}>
        {r.fizyczne ? (
          layL.miejsca[0]!.map((s, i) => {
            const p = layR.miejsca[0]![i] ?? s;
            const po = etap === 2;
            const kat = [-28, 36, 158, -70][i % 4]!;
            const dx = po ? ((i % 2) - 0.5) * u * 0.9 : 0;
            return (
              <g key={i} className={klasa} style={{ transform: `translate(${(po ? p.x : s.x) + dx}px, ${po ? p.y : s.y}px) rotate(${po ? kat : 0}deg)` }}>
                <Czasteczka mol={gatL[0]!.mol} x={0} y={0} u={u} />
              </g>
            );
          })
        ) : (
          <>
            <g className={anim ? "bm-fade" : undefined} style={{ opacity: etap === 0 ? 1 : 0 }}>
              {S.bonds.map((b, i) => (
                <Wiazanie key={i} x1={b.x1} y1={b.y1} x2={b.x2} y2={b.y2} krotnosc={b.k} width={Math.max(1.8, u * 0.1)} />
              ))}
            </g>
            <g className={anim ? "bm-fade" : undefined} style={{ opacity: etap === 2 ? 1 : 0, transitionDelay: etap === 2 && anim ? "0.7s" : "0s" }}>
              {P.bonds.map((b, i) => (
                <Wiazanie key={i} x1={b.x1} y1={b.y1} x2={b.x2} y2={b.y2} krotnosc={b.k} width={Math.max(1.8, u * 0.1)} />
              ))}
            </g>
            {kulki.map((a, i) => {
              const [x, y] = etap === 0 ? [a.s.x, a.s.y] : etap === 1 ? luz[i]! : [a.p.x, a.p.y];
              return (
                <g key={i} className={klasa} style={{ transform: `translate(${x}px, ${y}px)` }}>
                  <Atom x={0} y={0} el={a.el} r={rAtomu(a.el, u)} />
                </g>
              );
            })}
          </>
        )}
      </g>

      {czytaj && !r.fizyczne && (
        <SvgPart id="odczyt" anchor={[W - 20, 382]}>
          <rect x={12} y={322} width={W - 24} height={76} fill="transparent" />
          <text x={W / 2} y={388} textAnchor="middle" fontSize={narrow ? 17 : 17} fontFamily={FONT} fill={C.muted}>
            stosunek liczbowy drobin:{" "}
            <tspan fill={C.accent} fontWeight={700} fontSize={20}>
              {r.wsp.join(" : ")}
            </tspan>
          </text>
        </SvgPart>
      )}
      {!czytaj && licznik && !r.fizyczne && <Licznik W={W} y={narrow ? 340 : 342} els={els} aL={aL} aR={aR} />}

      <Przycisk x={bx} y={408} w={bwid} label={przycisk.label} onClick={przycisk.on} tone={przycisk.tone} fs={narrow ? 18 : 17} />
      <Tekst x={bx + bwid + 12} y={424} size={narrow ? 16 : 15} color={etap === 2 ? C.accent : C.text} weight={600} anchor="start">{n1}</Tekst>
      <Tekst x={bx + bwid + 12} y={444} size={narrow ? 16 : 15} color={C.muted} anchor="start">{n2}</Tekst>
    </>
  );
}

/* ───────────────────────── widok: masa ───────────────────────── */

const M_KOLBA = 86;
const M_OCET = 50;
const M_SODA = 4;
const M_BALONIK = 2.5;
/** NaHCO₃ (84 u) → CO₂ (44 u): z 4,0 g sody powstaje ok. 2,1 g gazu. */
const M_CO2 = Math.round(((M_SODA * masaCzasteczki("CO2")) / (23 + 1 + 12 + 3 * 16)) * 10) / 10;

function Masa({ W, narrow }: V) {
  const scene = useScene();
  const zamk = String(useSceneValue("uklad", "otwarty")) === "zamkniety";
  const etapIn = calk(useSceneValue("etap", 0), 0, 0, 1);
  const [etap, setEtap] = useState(etapIn);
  const resetKey = `${zamk}|${etapIn}|${scene.step}`;
  useEffect(() => {
    setEtap(etapIn);
  }, [resetKey]); // eslint-disable-line react-hooks/exhaustive-deps
  const [pp] = useTween([etap], 3, scene.motion > 0);
  const p = clamp(pp!, 0, 1);

  const m0 = M_KOLBA + M_OCET + M_SODA + (zamk ? M_BALONIK : 0);
  const m = m0 - (zamk ? 0 : M_CO2 * p);
  const koniec = etap === 1 && p > 0.985;

  const xS = narrow ? W / 2 : W * 0.29;
  const yP = narrow ? 236 : 316;
  const yT = yP - 128;
  const yN = yT + 34; // koniec szyjki
  const hw = (y: number) => 16 + (42 * (y - yN)) / (yP - 8 - yN);
  const yL = yP - 46;
  const co2 = MOLE.CO2!;
  const los = losowe(11);
  const babelki = Array.from({ length: 9 }, () => [los(), los(), los()] as const);

  // balonik: oklapnięty obok szyjki → nadmuchany nad kolbą
  const bcx = lerp(xS + 32, xS, p);
  const bcy = lerp(yT + 6, yT - 52, p);
  const brx = lerp(22, 42, p);
  const bry = lerp(11, 48, p);
  const brot = lerp(24, 0, p);

  const skl: [string, number][] = [
    ["kolba", M_KOLBA],
    ["ocet", M_OCET],
    ["soda", M_SODA],
  ];
  if (zamk) skl.push(["balonik", M_BALONIK]);
  const w1 = skl
    .slice(0, 2)
    .map(([nz, v]) => `${nz} ${fmt(v, 1)} g`)
    .join(" + ");
  const w2 = skl
    .slice(2)
    .map(([nz, v]) => `+ ${nz} ${fmt(v, 1)} g`)
    .join(" ");
  const roznica = zamk ? "0,0 g różnicy: cały CO₂ został w baloniku" : `−${fmt(M_CO2, 1)} g: tyle CO₂ uciekło do powietrza`;
  const xT = narrow ? W / 2 : W * 0.56;
  const an = narrow ? "middle" : "start";
  const yy = narrow ? { a: 312, b: 331, c: 360, d: 386, btn: 404 } : { a: 108, b: 132, c: 186, d: 262, btn: 300 };
  const bwid = 190;

  return (
    <>
      {/* waga elektroniczna */}
      <SvgPart id="wyswietlacz" anchor={[xS + 70, yP + 30]}>
        <rect x={xS - 96} y={yP} width={192} height={8} rx={3} fill={C.metal} opacity={0.8} />
        <rect x={xS - 82} y={yP + 8} width={164} height={44} rx={10} fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.35)" strokeWidth={1.5} />
        <rect x={xS - 56} y={yP + 15} width={112} height={30} rx={6} fill={C.ink} stroke={C.line} />
        <text x={xS} y={yP + 37} textAnchor="middle" fontSize={21} fontWeight={700} fill={C.accent} fontFamily={MONO} style={{ fontVariantNumeric: "tabular-nums" }}>
          {fmt(m, 1)} g
        </text>
      </SvgPart>

      {/* kolba z octem */}
      <SvgPart id="kolba" anchor={[xS - 52, yP - 30]}>
        <path d={`M${xS - hw(yL)},${yL} L${xS - 58},${yP - 8} Q${xS - 58},${yP} ${xS - 50},${yP} L${xS + 50},${yP} Q${xS + 58},${yP} ${xS + 58},${yP - 8} L${xS + hw(yL)},${yL} Z`} fill={C.woda} />
        <line x1={xS - hw(yL)} y1={yL} x2={xS + hw(yL)} y2={yL} stroke={C.wodaBrzeg} strokeWidth={2} />
        {etap === 1 &&
          babelki.map(([a, b, c], i) => (
            <circle key={i} cx={xS + (a - 0.5) * 80} cy={yL + 6 + b * 30 - (koniec ? 0 : ((p * 60 + c * 30) % 30))} r={2.5 + c * 2.5} fill="none" stroke={C.szklo} strokeWidth={1.2} opacity={koniec ? 0.35 : 0.9} />
          ))}
        <path
          d={`M${xS - 16},${yT} L${xS - 16},${yN} L${xS - 58},${yP - 8} Q${xS - 58},${yP} ${xS - 50},${yP} L${xS + 50},${yP} Q${xS + 58},${yP} ${xS + 58},${yP - 8} L${xS + 16},${yN} L${xS + 16},${yT}`}
          fill="none"
          stroke={C.szklo}
          strokeWidth={2.4}
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <Tekst x={xS} y={yP - 16} size={narrow ? 15 : 14} color={C.muted}>ocet</Tekst>
      </SvgPart>

      {/* soda: na papierku obok kolby (układ otwarty) albo w baloniku (zamknięty) */}
      {!zamk && (
        <SvgPart id="soda" anchor={[xS + 80, yP - 22]}>
          <line x1={xS + 62} y1={yP - 1.5} x2={xS + 96} y2={yP - 1.5} stroke={C.text} strokeWidth={2} />
          <path d={`M${xS + 66},${yP - 3} Q${xS + 79},${yP - 22} ${xS + 92},${yP - 3} Z`} fill={C.osad} opacity={1 - p} />
          <rect x={xS + 60} y={yP - 26} width={38} height={26} fill="transparent" />
        </SvgPart>
      )}
      {zamk && (
        <SvgPart id="balonik" anchor={[bcx + brx * 0.7, bcy - bry * 0.7]}>
          <g transform={`rotate(${brot} ${xS} ${yT})`}>
            <ellipse cx={bcx} cy={bcy} rx={brx} ry={bry} fill={C.violet} fillOpacity={0.22} stroke={C.violet} strokeWidth={2} />
          </g>
          <rect x={xS - 19} y={yT - 3} width={38} height={9} rx={3} fill={C.violet} opacity={0.85} />
        </SvgPart>
      )}
      {zamk && (
        <SvgPart id="soda" anchor={[xS + 52, yT + 30]}>
          <g transform={`rotate(${brot} ${xS} ${yT})`} opacity={1 - p}>
            {[-9, -2, 5, 11, 1].map((dx, i) => (
              <circle key={i} cx={bcx + dx} cy={bcy + (i % 2 ? 2 : -2)} r={3.2} fill={C.osad} />
            ))}
          </g>
        </SvgPart>
      )}

      {/* gaz: CO₂ ucieka albo zostaje w baloniku */}
      {etap === 1 && (
        <SvgPart id="gaz" anchor={zamk ? [xS - 30, yT - 70] : [xS + 62, yT - 50]}>
          {(zamk
            ? ([
                [-14, -66],
                [14, -46],
                [-6, -30],
              ] as const)
            : ([
                [-44, -44],
                [8, -70],
                [56, -34],
              ] as const)
          ).map(([dx, dy], i) => (
            <Czasteczka key={i} mol={co2} x={xS + dx * p} y={yT + dy * p} u={zamk ? 9 : 11} opacity={p} />
          ))}
          {!zamk && koniec && (
            <Tekst x={xS} y={Math.max(18, yT - 92)} size={narrow ? 16 : 15} color={C.plus} weight={600}>CO₂ ucieka ↑</Tekst>
          )}
        </SvgPart>
      )}

      {/* rachunek mas */}
      <Tekst x={xT} y={yy.a} size={narrow ? 15 : 16} color={C.muted} anchor={an}>{w1}</Tekst>
      <Tekst x={xT} y={yy.b} size={narrow ? 15 : 16} color={C.muted} anchor={an}>{w2}</Tekst>
      {narrow ? (
        <text x={xT} y={yy.c} textAnchor="middle" fontSize={19} fontWeight={700} fontFamily={FONT} fill={C.text} style={{ fontVariantNumeric: "tabular-nums" }}>
          przed: {fmt(m0, 1)} g
          {etap === 1 && (
            <tspan fill={koniec ? C.accent : C.muted}>
              {"   "}po: {fmt(m, 1)} g
            </tspan>
          )}
        </text>
      ) : (
        <>
          <Tekst x={xT} y={yy.c} size={21} weight={700} anchor="start">przed reakcją: {fmt(m0, 1)} g</Tekst>
          {etap === 1 && (
            <Tekst x={xT} y={yy.c + 36} size={21} weight={700} anchor="start" color={koniec ? C.accent : C.muted}>
              po reakcji: {fmt(m, 1)} g
            </Tekst>
          )}
        </>
      )}
      {koniec && (
        <Tekst x={xT} y={yy.d} size={narrow ? 16 : 16} color={zamk ? C.accent : C.plus} weight={600} anchor={an}>{roznica}</Tekst>
      )}
      <Przycisk
        x={narrow ? W / 2 - bwid / 2 : xT}
        y={yy.btn}
        w={bwid}
        label={etap === 0 ? "wsyp sodę do octu" : "↺ od nowa"}
        tone={etap === 0 ? "accent" : "muted"}
        onClick={() => setEtap(etap === 0 ? 1 : 0)}
        fs={narrow ? 18 : 17}
      />
    </>
  );
}

/* ───────────────────────── widok: skład ───────────────────────── */

function Sklad({ W, narrow, fs }: V) {
  const zw = String(useSceneValue("zwiazek", "MgO"));
  const d = ZWIAZKI[zw] ?? ZWIAZKI.MgO!;
  const { a, b, pa, pb } = stosunekMasowy(zw in ZWIAZKI ? zw : "MgO");
  const tryb = String(useSceneValue("tryb", "proba"));
  const mA = Math.max(0, Number(useSceneValue("mA", 0.3)) || 0);
  const mBin = Math.max(0, Number(useSceneValue("mB", 0)) || 0);
  const skalaIn = Number(useSceneValue("skala", 2)) || 2;
  const pokaz = calk(useSceneValue("pokaz", 3), 3, 0, 3);
  const procenty = !!useSceneValue("procenty", true);
  const mProbki = Math.max(0, Number(useSceneValue("mProbki", 0)) || 0);
  const mol = MOLE[d.mol]!;
  const kA = kolorPierwiastka(d.A);
  const kB = kolorPierwiastka(d.B);
  const obw = "rgba(255,255,255,0.4)";

  const gora = (
    <>
      <SvgPart id="zwiazek" anchor={[W / 2 + 62, 30]}>
        <rect x={W / 2 - 60} y={8} width={120} height={66} fill="transparent" />
        <Czasteczka mol={mol} x={W / 2} y={40} u={26} />
      </SvgPart>
      <Tekst x={W / 2} y={94} size={fs} color={C.muted}>
        {d.nA} {odmiana(d.nA, "atom")} {d.A} = {a} u{"   ·   "}
        {d.nB} {odmiana(d.nB, "atom")} {d.B} = {b} u
      </Tekst>
      <SvgPart id="stosunek" anchor={[Math.min(W - 18, W / 2 + 170), 112]}>
        <rect x={W / 2 - 170} y={102} width={340} height={28} fill="transparent" />
        <text x={W / 2} y={123} textAnchor="middle" fontSize={narrow ? 19 : 19} fontWeight={600} fontFamily={FONT} fill={C.text}>
          masa {d.A} : masa {d.B} = {a} : {b}
          {a !== pa && " = "}
          {a !== pa && (
            <tspan fill={C.accent} fontWeight={700}>
              {pa} : {pb}
            </tspan>
          )}
        </text>
      </SvgPart>
    </>
  );

  if (tryb === "procent") {
    const n = pa + pb;
    const x0 = 24;
    const bw = W - 48;
    const cw = bw / n;
    const y0 = 176;
    const srA = x0 + (pa * cw) / 2;
    const srB = x0 + pa * cw + (pb * cw) / 2;
    const czesci = (k: number) => `${k} ${k === 1 ? "część" : "części"}`;
    const podpis = (xc: number, k: number, anchor: "start" | "middle" | "end") => (
      <>
        <Tekst x={xc} y={y0 + 70} size={fs} color={C.text} weight={600} anchor={anchor}>{czesci(k)}</Tekst>
        {procenty && (
          <Tekst x={xc} y={y0 + 96} size={narrow ? 21 : 20} color={C.accent} weight={700} anchor={anchor}>
            {licz((100 * k) / n, 1)}%
          </Tekst>
        )}
        {mProbki > 0 && (
          <Tekst x={xc} y={y0 + 122} size={fs} color={C.text} anchor={anchor}>
            {k} · {licz(mProbki / n)} g = {licz((mProbki * k) / n)} g
          </Tekst>
        )}
      </>
    );
    const waskiA = pa * cw < 110;
    return (
      <>
        {gora}
        <SvgPart id="pierwiastek-a" anchor={[srA, y0 - 30]}>
          <Atom x={srA} y={y0 - 20} el={d.A} r={13} />
          {Array.from({ length: pa }, (_, i) => (
            <rect key={i} x={x0 + i * cw} y={y0} width={cw} height={44} fill={kA} stroke={C.ink} strokeWidth={2} />
          ))}
          <rect x={x0} y={y0} width={pa * cw} height={44} fill="none" stroke={obw} strokeWidth={1.2} />
          {podpis(waskiA ? x0 : srA, pa, waskiA ? "start" : "middle")}
        </SvgPart>
        <SvgPart id="pierwiastek-b" anchor={[srB, y0 - 30]}>
          <Atom x={srB} y={y0 - 20} el={d.B} r={13} />
          {Array.from({ length: pb }, (_, i) => (
            <rect key={i} x={x0 + (pa + i) * cw} y={y0} width={cw} height={44} fill={kB} stroke={C.ink} strokeWidth={2} />
          ))}
          <rect x={x0 + pa * cw} y={y0} width={pb * cw} height={44} fill="none" stroke={obw} strokeWidth={1.2} />
          {podpis(pb * cw < 110 ? x0 + bw : srB, pb, pb * cw < 110 ? "end" : "middle")}
        </SvgPart>
        <Tekst x={W / 2} y={y0 + 162} size={fs} color={C.muted}>
          całość: {pa} + {pb} = {n} równych części masowych
        </Tekst>
        {mProbki > 0 && (
          <Tekst x={W / 2} y={y0 + 190} size={narrow ? 18 : 17} color={C.text} weight={600}>
            próbka {licz(mProbki)} g → jedna część: {licz(mProbki)} g : {n} = {licz(mProbki / n)} g
          </Tekst>
        )}
      </>
    );
  }

  /* próbka albo nadmiar: słupki mas */
  const nad = tryb === "nadmiar";
  const potrzebaB = (mA * pb) / pa;
  let uzyteA = mA;
  let uzyteB = potrzebaB;
  let resztaA = 0;
  let resztaB = 0;
  if (nad) {
    if (mBin >= potrzebaB - 1e-9) resztaB = mBin - potrzebaB;
    else {
      uzyteB = mBin;
      uzyteA = (mBin * pa) / pb;
      resztaA = mA - uzyteA;
    }
  }
  const mB = nad ? mBin : potrzebaB;
  const produkt = uzyteA + uzyteB;
  const x0 = narrow ? 62 : 96;
  const bwid = W - x0 - (narrow ? 92 : 130);
  const k = bwid / Math.max(skalaIn, produkt, mA, mB, 1e-6);
  const split = !nad || pokaz >= 1;
  const hB = 30;
  const wiersz = (id: "pierwiastek-a" | "pierwiastek-b", y: number, el: string, kol: string, calosc: number, uzyte: number, reszta: number) => (
    <SvgPart id={id} anchor={[x0 - 40, y - 20]}>
      <rect x={8} y={y - 18} width={W - 16} height={36} fill="transparent" />
      <Atom x={x0 - 26} y={y} el={el} r={14} />
      <rect x={x0} y={y - hB / 2} width={(split ? uzyte : calosc) * k} height={hB} rx={4} fill={kol} stroke={obw} strokeWidth={1.2} />
      {split && reszta > 1e-9 && (
        <rect x={x0 + uzyte * k} y={y - hB / 2} width={reszta * k} height={hB} rx={4} fill={kol} fillOpacity={0.18} stroke={C.plus} strokeWidth={1.6} strokeDasharray="5 4" />
      )}
      <Tekst x={x0 + calosc * k + 8} y={y + 6} size={narrow ? 17 : 16} weight={600} anchor="start">{licz(calosc)} g</Tekst>
    </SvgPart>
  );
  const widacProdukt = !nad || pokaz >= 3;
  const exEl = resztaB > 1e-9 ? d.dopB : resztaA > 1e-9 ? d.dopA : "";
  const ex = Math.max(resztaA, resztaB);

  return (
    <>
      {gora}
      {wiersz("pierwiastek-a", 166, d.A, kA, mA, uzyteA, resztaA)}
      {wiersz("pierwiastek-b", 210, d.B, kB, mB, uzyteB, resztaB)}
      {nad && split && ex > 1e-9 && (
        <SvgPart id="nadmiar" anchor={[x0 + (resztaB > 0 ? uzyteB + resztaB / 2 : uzyteA + resztaA / 2) * k, (resztaB > 0 ? 210 : 166) - 22]}>
          <rect x={x0 + (resztaB > 0 ? uzyteB : uzyteA) * k} y={(resztaB > 0 ? 210 : 166) - hB / 2} width={ex * k} height={hB} fill="transparent" />
        </SvgPart>
      )}
      {widacProdukt && (
        <SvgPart id="produkt" anchor={[x0 - 40, 244]}>
          <rect x={8} y={246} width={W - 16} height={36} fill="transparent" />
          <Wzor x={x0 - 8} y={270} s={mol.wzor} size={narrow ? 16 : 18} anchor="end" weight={700} />
          <rect x={x0} y={264 - hB / 2} width={uzyteA * k} height={hB} fill={kA} stroke={obw} strokeWidth={1.2} />
          <rect x={x0 + uzyteA * k} y={264 - hB / 2} width={uzyteB * k} height={hB} fill={kB} stroke={obw} strokeWidth={1.2} />
          <Tekst x={x0 + produkt * k + 8} y={270} size={narrow ? 17 : 16} weight={700} color={C.accent} anchor="start">{licz(produkt)} g</Tekst>
        </SvgPart>
      )}
      {!nad && (
        <>
          <text x={W / 2} y={326} textAnchor="middle" fontSize={narrow ? 21 : 21} fontWeight={700} fontFamily={FONT} fill={C.text} style={{ fontVariantNumeric: "tabular-nums" }}>
            {licz(mA)} g : {licz(mB)} g ={" "}
            <tspan fill={C.accent}>
              {pa} : {pb}
            </tspan>
          </text>
          <Tekst x={W / 2} y={354} size={fs} color={C.muted}>
            masa {d.dopA} : masa {d.dopB} – w każdej próbce {uni(mol.wzor)} tak samo
          </Tekst>
        </>
      )}
      {nad && pokaz >= 1 && (
        <Tekst x={W / 2} y={320} size={fs} color={C.text}>
          {resztaA > 1e-9 ? `na ${licz(mB)} g ${d.dopB} potrzeba ${licz(uzyteA)} g ${d.dopA}` : `na ${licz(mA)} g ${d.dopA} potrzeba ${licz(potrzebaB)} g ${d.dopB}`}
        </Tekst>
      )}
      {nad && pokaz >= 2 && (
        <Tekst x={W / 2} y={348} size={fs} color={ex > 1e-9 ? C.plus : C.muted} weight={600}>
          {ex > 1e-9 ? `nadmiar: ${licz(ex)} g ${exEl} – nie przereaguje` : "bez nadmiaru – oba substraty zużyją się w całości"}
        </Tekst>
      )}
      {nad && pokaz >= 3 && (
        <Tekst x={W / 2} y={378} size={narrow ? 19 : 18} color={C.accent} weight={700}>
          {licz(uzyteA)} g + {licz(uzyteB)} g = {licz(produkt)} g {uni(mol.wzor)}
        </Tekst>
      )}
    </>
  );
}

/* ───────────────────────── widok: katalizator ───────────────────────── */

const T_KAT = 4;

function Katalizator({ W, narrow, fs }: V) {
  const scene = useScene();
  const kat = !!useSceneValue("katalizator", false);
  const play = usePlay(`${kat}|${scene.step}`, T_KAT, scene.motion > 0);
  const p = (kat ? 1 : 0.03) * (play.t / T_KAT);
  const pary = Math.floor(p * 2 + 1e-9);
  const biegnie = play.faza === "run" || play.faza === "pause";
  const koniec = play.faza === "done";

  const px = narrow ? 70 : W * 0.2;
  const yT = 82;
  const yB = 300;
  const yL = 168;
  const los = losowe(7);
  const ziarna = Array.from({ length: 12 }, () => [los(), los()] as const);
  const babelki = Array.from({ length: kat ? 16 : 1 }, () => [los(), los(), los()] as const);
  const xr0 = narrow ? 138 : W * 0.38;
  const pw = W - 16 - xr0;
  const u = narrow ? 21 : 26;
  const h2o2 = MOLE.H2O2!;
  const h2o = MOLE.H2O!;
  const o2 = MOLE.O2!;
  const yR = [146, 226];

  let s1 = "";
  let s2 = "";
  if (koniec) {
    s1 = kat ? "wszystkie cząsteczki H₂O₂ się rozłożyły" : "prawie bez zmian";
    s2 = kat ? "MnO₂ zostało tyle samo – można użyć go ponownie" : "bez katalizatora rozkład trwa bardzo długo";
  } else if (!biegnie) {
    s1 = kat ? "do probówki wsypano szczyptę MnO₂" : "sam roztwór H₂O₂, bez katalizatora";
  }

  return (
    <>
      <SvgPart id="rownanie" anchor={[W / 2 + 150 > W - 16 ? W - 16 : W / 2 + 150, 22]}>
        <rect x={W / 2 - 150} y={12} width={300} height={40} fill="transparent" />
        <Wzor x={W / 2 - 34} y={44} s="2 H2O2" size={narrow ? 23 : 24} anchor="end" weight={700} />
        <Wzor x={W / 2 + 34} y={44} s="2 H2O + O2" size={narrow ? 23 : 24} anchor="start" weight={700} />
        <Strzalka x={W / 2 - 28} y={37} w={56} />
      </SvgPart>

      <SvgPart id="probowka" anchor={[px - 34, 120]}>
        <path d={`M${px - 30},${yL} L${px - 30},${yB} A30,30 0 0 0 ${px + 30},${yB} L${px + 30},${yL} Z`} fill={C.woda} />
        <line x1={px - 30} y1={yL} x2={px + 30} y2={yL} stroke={C.wodaBrzeg} strokeWidth={2} />
        <path d={`M${px - 35},${yT} L${px - 30},${yT + 5} L${px - 30},${yB} A30,30 0 0 0 ${px + 30},${yB} L${px + 30},${yT + 5} L${px + 35},${yT}`} fill="none" stroke={C.szklo} strokeWidth={2.4} strokeLinejoin="round" strokeLinecap="round" />
        <Wzor x={px} y={yL + 30} s="H2O2" size={narrow ? 16 : 15} anchor="middle" color={C.muted} />
      </SvgPart>
      {kat && (
        <SvgPart id="katalizator" anchor={[px + 36, yB + 22]}>
          <rect x={W / 2 - 28} y={8} width={56} height={22} fill="transparent" />
          <Wzor x={W / 2 - 2} y={27} s="MnO2" size={16} anchor="middle" color={C.accent} weight={700} />
          {ziarna.map(([a, b], i) => (
            <circle key={i} cx={px + (a - 0.5) * 40} cy={yB + 8 + b * 18 - Math.abs(a - 0.5) * 14} r={3.4} fill="#2b2d3a" stroke="rgba(255,255,255,0.55)" strokeWidth={1} />
          ))}
        </SvgPart>
      )}
      <SvgPart id="tlen" anchor={[xr0 + pw - 8, 296]}>
        {biegnie &&
          babelki.map(([a, b, c], i) => {
            const span = yB - yL - 4;
            const y = yB + 10 - ((play.t * (kat ? 110 : 16) + b * span) % span);
            return <circle key={i} cx={px + (a - 0.5) * 46} cy={y} r={2.6 + c * 2.6} fill="none" stroke={C.szklo} strokeWidth={1.3} />;
          })}
        {kat && biegnie && (
          <Tekst x={px} y={yT - 12} size={narrow ? 16 : 15} color={C.text} weight={600}>O₂ ↑</Tekst>
        )}
        <Tekst x={xr0} y={300} size={fs} color={C.muted} anchor="start">wydzielony tlen</Tekst>
        <rect x={xr0} y={308} width={pw} height={14} rx={7} fill={C.panel} stroke={C.line} />
        <rect x={xr0} y={308} width={Math.max(0, pw * Math.min(1, p))} height={14} rx={7} fill={C.accent} />
      </SvgPart>

      <SvgPart id="drobiny" anchor={[xr0 + 8, 96]}>
        <rect x={xr0} y={84} width={pw} height={190} rx={14} fill={C.panel} stroke={C.line} />
        <Tekst x={xr0 + pw / 2} y={104} size={narrow ? 15 : 14} color={C.dim} weight={600}>drobiny w roztworze (model)</Tekst>
        {yR.map((y, i) =>
          i < pary ? (
            <g key={i}>
              <Czasteczka mol={h2o} x={xr0 + pw * 0.2} y={y} u={u} />
              <Czasteczka mol={h2o} x={xr0 + pw * 0.52} y={y} u={u} />
              <Czasteczka mol={o2} x={xr0 + pw * 0.83} y={y - 6} u={u} />
            </g>
          ) : (
            <g key={i}>
              <Czasteczka mol={h2o2} x={xr0 + pw * 0.27} y={y} u={u} />
              <Czasteczka mol={h2o2} x={xr0 + pw * 0.73} y={y} u={u} />
            </g>
          ),
        )}
      </SvgPart>

      <Tekst x={W / 2} y={354} size={fs} color={koniec ? (kat ? C.accent : C.plus) : C.text} weight={600}>{s1}</Tekst>
      <Tekst x={W / 2} y={378} size={fs} color={C.muted}>{s2}</Tekst>
      <Przycisk x={W / 2 - 95} y={404} w={190} label={napisGuzika(play.faza, "start", "↺ jeszcze raz")} onClick={play.toggle} fs={narrow ? 18 : 17} />
    </>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function BilansIMasaReakcji() {
  const widok = String(useSceneValue("widok", "bilans"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const narrow = W < 620;
  const v: V = { W, narrow, fs: narrow ? 17 : 15 };
  const opis: Record<string, string> = {
    bilans: "Waga z modelami cząsteczek: bilansowanie równania reakcji",
    model: "Model reakcji: te same atomy w nowych cząsteczkach",
    masa: "Ocet i soda na wadze: prawo zachowania masy",
    sklad: "Stosunek masowy pierwiastków w związku chemicznym",
    katalizator: "Rozkład nadtlenku wodoru z katalizatorem i bez niego",
  };
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis[widok] ?? opis.bilans!}>
      <style>{`
        .bm-mv { transition: transform .9s cubic-bezier(.3,.7,.2,1); }
        .bm-fade { transition: opacity .45s; }
        .bm-btn:hover rect { fill-opacity: .28; }
        @media (prefers-reduced-motion: reduce) { .bm-mv, .bm-fade { transition: none; } }
      `}</style>
      {widok === "model" ? <Model {...v} /> : widok === "masa" ? <Masa {...v} /> : widok === "sklad" ? <Sklad {...v} /> : widok === "katalizator" ? <Katalizator {...v} /> : <Bilans {...v} />}
    </SvgStage>
  );
}
