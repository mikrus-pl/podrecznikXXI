/**
 * Prawa działań na potęgach (SVG) – potęga jako rząd jednakowych czynników („klocków”).
 *
 * Klocek = jeden czynnik. Klocki NAD kreską (limonkowe) – mnożymy przez podstawę, POD kreską (fioletowe) – dzielimy.
 * Tryby (`tryb`):
 * - `potega`: aⁿ jako rząd n klocków; podstawa ujemna – minusy łączą się w pary (para = plus, minus bez pary
 *   zostaje); bez nawiasu (−2²) minus stoi przed rzędem; wykładnik ujemny – klocki pod kreską (1/(a·a·a)),
 *   „odwróć” – klocki wskakują nad kreskę jako odwrotność podstawy (½ · ½ · ½); wykładnik 0 – zostaje 1.
 * - `dzialanie`: iloczyn i iloraz potęg o tej samej podstawie, także z wykładnikami ujemnymi i podstawami z tej samej
 *   rodziny (4 = 2², 8 = 2³). Etapy: 0 rozpisz (każda potęga osobno, z podpisem), 1 sklej (wykładniki się
 *   dodają), 2 skróć (pary góra–dół dają 1, wykładniki się odejmują), 3 wynik.
 * - `suma`: pułapka aᵐ + aⁿ ≠ aᵐ⁺ⁿ (rzędy się nie sklejają, wartości się dodają) i wyjątek: kilka jednakowych
 *   potęg (2³ + 2³ = 2 · 2³ = 2⁴).
 * - `potega-potegi`: (aᵐ)ⁿ – n jednakowych rzędów po m klocków, razem m · n; porównanie z aᵐ · aⁿ.
 * - `ten-sam-wykladnik`: aⁿ · bⁿ (albo aⁿ : bⁿ) – klocki łączą się w n par a·b, więc (a·b)ⁿ.
 * - `porownanie`: aᵐⁿ kontra bᵖⁿ – oba rzędy pakujemy w n jednakowych paczek (wspólny wykładnik) i porównujemy paczki.
 * - `notacja`: notacja wykładnicza – przecinek skacze po cyfrach (przeciąganie albo przyciski), wykładnik zmienia się
 *   o tyle samo miejsc w drugą stronę („waga”: a maleje, 10ᵏ rośnie), aż 1 ≤ a < 10.
 *
 * Elementy (id → YAML `parts`):
 *   wspólne: "zapis", "wynik";
 *   potega: "czynniki", "pary", "minus", "kreska";
 *   dzialanie: "licznik", "mianownik", "pary";
 *   suma: "skladniki", "sklejone", "sztuki";
 *   potega-potegi: "paczka", "kopie", "prostokat", "porownanie";
 *   ten-sam-wykladnik: "gorny", "dolny", "pary";
 *   porownanie: "lewa", "prawa", "paczki";
 *   notacja: "liczba", "przecinek", "skoki", "waga", "warunek".
 * Stan (`params` / `state` / `controls`):
 *   potega: a (podstawa: 2, −2, "2/3", "1/4"…), n (wykładnik, też ujemny i 0), nawias (bool, domyślnie true),
 *     pary (bool – pokaż pary minusów), odwroc (bool – wykładnik ujemny: odwróć podstawę);
 *   dzialanie: wyr („2^3 * 2^4”, „2^6 / 2^2”, „2^3 / 2^-2”, „4^5 * 8^-2 / 2^3”, „7 * 7^4”; „/” – wszystko dalej idzie
 *     do mianownika, „:” – dzieli tylko następny czynnik), etap (0–3), rozbij (bool – 4 jako 2 · 2; domyślnie true),
 *     a (podstawa wspólna – domyślnie najmniejsza z rodziny pierwszej potęgi);
 *   suma: wyr („2^3 + 2^4”, „2^3 + 2^3”, „3^5 + 3^5 + 3^5”), sklej (bool – błędne sklejenie), zlicz (bool – policz sztuki);
 *   potega-potegi: a, m, n, etap (0 jedna paczka, 1 n kopii, 2 prostokąt m × n), porownaj (bool – obok aᵐ · aⁿ),
 *     wartosc (bool – na paczkach także wartość, np. 2³ = 8);
 *   ten-sam-wykladnik: a, b (liczby albo „x”), n, dzialanie ("·" | ":"), etap (0 dwa rzędy, 1 pary, 2 połączone);
 *   porownanie: a, m, b, p, n (aᵐⁿ kontra bᵖⁿ), etap (0 same czynniki, 1 paczki, 2 porównanie);
 *   notacja: obiekt (gotowa liczba: "480000", "slonce", "ludnosc", "budzet", "komorka", "krwinka", "atom",
 *     "35e4", "04e-3", "250e-5", "12e9", "05e3", "47mln", "058e-3", "32e5") albo liczba + k0 (+ nazwa, jednostka),
 *     skok (o ile miejsc przecinek przeskoczył w lewo; ujemny – w prawo). Ruchy przecinka z przycisków i przeciągania
 *     są lokalne i wracają do ustawień kroku przy zmianie kroku albo liczby.
 */
import { useState, type PointerEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, svgPoint, useElementSize, viewWidth } from "./plansza";
import { fmt } from "./wspolne-2d";
import {
  Klocek,
  STYL,
  Wzor,
  czynnik,
  fmtQ,
  forma,
  ile,
  ladnie,
  mieszana,
  parseQ,
  q,
  qdiv,
  qinv,
  qmul,
  qpow,
  szerokosc,
  wNawiasie,
  wyk,
  wykN,
  zostalo,
  type Ton,
} from "./prawa-dzialan-na-potegach-wspolne";

const H = 440;
type Wym = { W: number; narrow: boolean };
const DARK = "#0b0a17";

/** Dolne wiersze: rachunek (akcent) i komentarz (przygaszony). */
function Dol({ W, narrow, l1, l2, l1Color = P.accent }: Wym & { l1?: string; l2?: string; l1Color?: string }) {
  return (
    <SvgPart id="wynik" anchor={[W - 26, H - 92]}>
      <rect x={10} y={H - 100} width={W - 20} height={92} fill="transparent" />
      {l1 && <Wzor s={l1} x={W / 2} y={H - 64} fs={narrow ? 24 : 27} fill={l1Color} maxW={W - 28} />}
      {l2 && <Wzor s={l2} x={W / 2} y={H - 26} fs={narrow ? 18 : 19} fill={P.muted} weight={500} maxW={W - 24} />}
    </SvgPart>
  );
}

/** Wzór na górze sceny – w linii albo jako ułamek (licznik nad kreską). */
function Zapis({ W, narrow, s, licznik, mianownik }: Wym & { s?: string; licznik?: string; mianownik?: string }) {
  const fs = narrow ? 26 : 30;
  if (licznik !== undefined && mianownik !== undefined) {
    const w = Math.max(szerokosc(licznik, fs), szerokosc(mianownik, fs)) + 18;
    return (
      <SvgPart id="zapis" anchor={[W / 2 + w / 2 + 16, 30]}>
        <Wzor s={licznik} x={W / 2} y={42} fs={fs} />
        <line x1={W / 2 - w / 2} x2={W / 2 + w / 2} y1={53} y2={53} stroke={P.text} strokeWidth={2.4} strokeLinecap="round" />
        <Wzor s={mianownik} x={W / 2} y={84} fs={fs} />
      </SvgPart>
    );
  }
  const w = szerokosc(s ?? "", fs);
  return (
    <SvgPart id="zapis" anchor={[Math.min(W - 20, W / 2 + w / 2 + 18), 30]}>
      <Wzor s={s ?? ""} x={W / 2} y={58} fs={fs} maxW={W - 30} />
    </SvgPart>
  );
}

/* ═════════════════════════ tryb: potega ═════════════════════════ */

function minusyOpis(N: number): string {
  const pary = Math.floor(N / 2);
  const m = `${N} ${forma(N, ["minus", "minusy", "minusów"])}`;
  const p = `${pary} ${forma(pary, ["para", "pary", "par"])}`;
  if (N === 1) return "jeden minus bez pary → wynik ujemny";
  if (N % 2 === 0) return `${m} → ${p} → wynik dodatni`;
  return `${m}: ${p} i jeden bez pary → wynik ujemny`;
}

function TrybPotega({ W, narrow }: Wym) {
  const aRaw = useSceneValue<unknown>("a", 2);
  const n = Math.round(Number(useSceneValue("n", 3))) || 0;
  const nawias = !!useSceneValue("nawias", true);
  const pary = !!useSceneValue("pary", false);
  const odwroc = !!useSceneValue("odwroc", false);
  const a = parseQ(aRaw) ?? q(2);
  const labA = ladnie(aRaw);
  const ujemna = a.n < 0;
  const bezNawiasu = ujemna && !nawias;
  const absA = q(Math.abs(a.n), a.d);
  const N = Math.abs(n);
  const pod = n < 0 && !odwroc;
  const odwr = n < 0 && odwroc;
  const podstawa = bezNawiasu ? absA : a;
  const lab = odwr ? fmtQ(qinv(podstawa)) : bezNawiasu ? fmtQ(absA) : labA;
  const v0 = qpow(podstawa, n);
  const v = bezNawiasu ? q(-v0.n, v0.d) : v0;

  const left = bezNawiasu ? 58 : 0;
  const pitch = Math.min(narrow ? 66 : 78, (W - 2 * (narrow ? 26 : 60) - left) / Math.max(1, N));
  const s = pitch * 0.84;
  const h = Math.min(s * 1.15, 74);
  const cx = W / 2 + left / 2;
  const yRow = pod ? 246 : 196;
  const xs = (i: number) => cx - (N * pitch) / 2 + pitch / 2 + i * pitch;
  const barY = yRow - h / 2 - 18;
  const ton: Ton = pod ? "dziel" : "razy";
  const pokazPary = pary && ujemna && !bezNawiasu && N > 0;

  // zapis potęgi: (−2)³, −2², (2/3)²
  const baseZ = bezNawiasu ? `−${fmtQ(absA)}` : ujemna || labA.includes("/") || labA.includes(",") ? `(${labA})` : labA;
  const zapis = `${baseZ}^{${wyk(n)}}`;

  const fac = Array(N).fill(wNawiasie(lab)).join(N <= 3 || (!narrow && N <= 6) ? " · " : "·");
  const wynik = `${fmtQ(v)}${mieszana(v) ? ` = ${mieszana(v)}` : ""}`;
  let l1: string;
  if (n === 0) l1 = `${zapis} = 1`;
  else if (pod) l1 = `${bezNawiasu ? "−" : ""}1/${N > 1 ? `(${fac})` : wNawiasie(lab)} = ${wynik}`;
  else l1 = `${bezNawiasu ? `−(${fac})` : fac} = ${wynik}`;

  let l2: string;
  if (n === 0) l2 = "każda liczba różna od zera do potęgi 0 daje 1";
  else if (bezNawiasu) l2 = `wykładnik działa tylko na ${fmtQ(absA)} – minus czeka z przodu`;
  else if (ujemna && pokazPary) l2 = minusyOpis(N);
  else if (pod) l2 = "minus w wykładniku: czynniki idą pod kreskę ułamkową";
  else if (odwr) l2 = `minus w wykładniku odwraca podstawę: ${lab} zamiast ${labA}`;
  else l2 = `${czynnik(N)} równych ${labA}`;

  return (
    <g>
      <Zapis W={W} narrow={narrow} s={zapis} />

      {/* kreska ułamkowa i jedynka nad nią (wykładnik ujemny) */}
      <SvgPart id="kreska" anchor={[cx + (N * pitch) / 2 + 18, barY - 10]}>
        <g className="pd-a" style={{ opacity: pod ? 1 : 0 }}>
          <text x={cx} y={barY - 14} textAnchor="middle" fontSize={narrow ? 34 : 38} fontWeight={700} fill={P.text} fontFamily={FONT}>
            1
          </text>
          <line x1={cx - (N * pitch) / 2 - 4} x2={cx + (N * pitch) / 2 + 4} y1={barY} y2={barY} stroke={P.text} strokeWidth={3} strokeLinecap="round" />
        </g>
      </SvgPart>

      {/* minus przed nawiasem: −2² = −(2 · 2) */}
      <SvgPart id="minus" anchor={[xs(0) - pitch / 2 - 40, yRow - h / 2 - 14]}>
        {bezNawiasu && N > 0 && (
          <g fill={P.x} fontFamily={FONT} fontWeight={700}>
            <text x={xs(0) - pitch / 2 - 30} y={(pod ? barY : yRow) + 13} textAnchor="middle" fontSize={46}>
              −
            </text>
            {!pod && (
              <g>
            <text x={xs(0) - pitch / 2 - 4} y={yRow + h * 0.32} textAnchor="middle" fontSize={h * 1.05} fontWeight={300} fill={P.muted}>
              (
            </text>
            <text x={xs(N - 1) + pitch / 2 + 4} y={yRow + h * 0.32} textAnchor="middle" fontSize={h * 1.05} fontWeight={300} fill={P.muted}>
              )
            </text>
              </g>
            )}
          </g>
        )}
      </SvgPart>

      {/* czynniki */}
      <SvgPart id="czynniki" anchor={[xs(Math.max(0, N - 1)) + pitch / 2 + 6, yRow - h / 2 - 8]}>
        <rect x={xs(0) - pitch / 2} y={yRow - h / 2 - 6} width={Math.max(pitch, N * pitch)} height={h + 12} fill="transparent" />
        {Array.from({ length: N }, (_, i) => (
          <Klocek
            key={i}
            x={xs(i)}
            y={yRow}
            w={s}
            h={h}
            lab={lab}
            ton={ton}
            ramka={pokazPary && N % 2 === 1 && i === N - 1 ? P.x : undefined}
          />
        ))}
        {n === 0 && (
          <g>
            <rect x={W / 2 - 42} y={yRow - 40} width={84} height={80} rx={12} fill="none" stroke={P.faint} strokeWidth={2} strokeDasharray="6 5" />
            <text x={W / 2} y={yRow + 18} textAnchor="middle" fontSize={52} fontWeight={700} fill={P.accent} fontFamily={FONT}>
              1
            </text>
          </g>
        )}
      </SvgPart>

      {/* pary minusów: (−)·(−) = + */}
      <SvgPart id="pary" anchor={[xs(0) - pitch / 2 - 4, pod ? yRow + h / 2 + 44 : yRow - h / 2 - 44]}>
        {pokazPary ? (
          <g fill="none" stroke={P.x} strokeWidth={2.4} fontFamily={FONT}>
            {Array.from({ length: Math.floor(N / 2) }, (_, i) => {
              const x1 = xs(2 * i);
              const x2 = xs(2 * i + 1);
              const sgn = pod ? 1 : -1;
              const y0 = yRow + sgn * (h / 2 + 6);
              const yc = y0 + sgn * 30;
              return (
                <g key={i}>
                  <path d={`M${x1},${y0} Q${(x1 + x2) / 2},${yc} ${x2},${y0}`} />
                  <text x={(x1 + x2) / 2} y={y0 + sgn * 20 + (pod ? 12 : 0)} textAnchor="middle" fontSize={22} fontWeight={700} fill={P.x} stroke="none">
                    +
                  </text>
                </g>
              );
            })}
            {N % 2 === 1 && (
              <text x={xs(N - 1)} y={pod ? yRow + h / 2 + 30 : yRow - h / 2 - 12} textAnchor="middle" fontSize={24} fontWeight={700} fill={P.x} stroke="none">
                −
              </text>
            )}
          </g>
        ) : (
          <g />
        )}
      </SvgPart>

      <Dol W={W} narrow={narrow} l1={l1} l2={l2} />
    </g>
  );
}

/* ═════════════════════════ tryb: dzialanie ═════════════════════════ */

type Skl = { b: number; e: number; jawny: boolean; dol: boolean; op: "" | "·" | ":" | "/"; p: number; x: number; c: number };

/** Najmniejsza podstawa, której potęgą jest b (8 → 2, 27 → 3, 7 → 7). */
function korzen(b: number): number {
  for (let r = 2; r <= b; r++) {
    let t = b;
    while (t % r === 0 && t > 1) t /= r;
    if (t === 1) return r;
  }
  return b;
}
function logInt(b: number, a: number): number {
  let p = 0;
  let t = b;
  while (t > 1 && t % a === 0) {
    t /= a;
    p++;
  }
  return t === 1 && b > 1 ? p : 1;
}

function parseWyr(s: string, aParam: number | null): { a: number; terms: Skl[] } {
  const re = /([*·:/])?\s*(\d+)(?:\s*\^\s*\(?\s*([-−]?\d+)\s*\)?)?/g;
  const terms: Skl[] = [];
  let poKresce = false;
  let m: RegExpExecArray | null;
  while ((m = re.exec(s))) {
    const opRaw = m[1] ?? "";
    const op = (opRaw === "*" ? "·" : opRaw) as Skl["op"];
    if (op === "/") poKresce = true;
    const b = Number(m[2]);
    const jawny = m[3] !== undefined;
    const e = jawny ? Number(m[3]!.replace("−", "-")) : 1;
    terms.push({ b, e, jawny, dol: poKresce || op === ":", op: terms.length ? op : "", p: 1, x: 0, c: 0 });
  }
  const a = aParam && aParam > 1 ? aParam : korzen(terms[0]?.b ?? 2);
  for (const t of terms) {
    t.p = logInt(t.b, a);
    t.x = t.p * t.e;
    t.c = t.dol ? -t.x : t.x;
  }
  return { a, terms };
}

const potegaZ = (t: Skl) => (t.jawny ? `${t.b}^{${wyk(t.e)}}` : `${t.b}`);

function TrybDzialanie({ W, narrow }: Wym) {
  const wyr = String(useSceneValue("wyr", "2^3 * 2^4"));
  const etap = Math.max(0, Math.min(3, Math.round(Number(useSceneValue("etap", 0)))));
  const rozbij = !!useSceneValue("rozbij", true);
  const aParam = Number(useSceneValue("a", 0)) || null;
  const { a, terms } = parseWyr(wyr, aParam);

  // ── zapis na górze ──
  const ulamek = terms.some((t) => t.op === "/");
  const zlacz = (ts: Skl[]) => ts.map((t, i) => (i === 0 ? "" : t.op === ":" ? " : " : " · ") + potegaZ(t)).join("");
  const iKreski = terms.findIndex((t) => t.op === "/");
  const zapis = ulamek ? null : zlacz(terms);

  // ── klocki: górny rząd (mnożymy) i dolny (dzielimy) ──
  type Gr = { ti: number; n: number };
  const gora: Gr[] = [];
  const dol: Gr[] = [];
  terms.forEach((t, ti) => {
    if (t.c > 0) gora.push({ ti, n: t.c });
    if (t.c < 0) dol.push({ ti, n: -t.c });
  });
  const U = gora.reduce((s, g) => s + g.n, 0);
  const D = dol.reduce((s, g) => s + g.n, 0);
  const GAP = 0.75;
  const cols0 = (gr: Gr[]) => gr.reduce((s, g) => s + g.n, 0) + GAP * Math.max(0, gr.length - 1);
  const maxCols = Math.max(1, cols0(gora), cols0(dol));
  const pitch = Math.min(narrow ? 52 : 60, (W - 2 * (narrow ? 20 : 44)) / maxCols);
  const s = pitch * 0.84;
  const h = Math.min(s * 1.12, 62);
  const yU = D > 0 ? 184 : 204;
  const yD = yU + h + 36;
  const barY = (yU + yD) / 2;
  const x00 = W / 2 - (maxCols * pitch) / 2 + pitch / 2;
  const L1 = Math.max(U, D, 1);
  const x01 = W / 2 - (L1 * pitch) / 2 + pitch / 2;
  const nPar = etap >= 2 ? Math.min(U, D) : 0;

  type Pos = { key: string; ti: number; j: number; x0: number; x1: number; y: number; idx: number; gora: boolean };
  const pos: Pos[] = [];
  const spany: { ti: number; xa: number; xb: number; y: number; gora: boolean }[] = [];
  for (const [gr, isUp] of [
    [gora, true],
    [dol, false],
  ] as const) {
    let col = 0;
    let idx = 0;
    gr.forEach((g, gi) => {
      if (gi > 0) col += GAP;
      const xa = x00 + col * pitch;
      for (let j = 0; j < g.n; j++) {
        pos.push({ key: `t${g.ti}-${j}`, ti: g.ti, j, x0: x00 + col * pitch, x1: x01 + idx * pitch, y: isUp ? yU : yD, idx, gora: isUp });
        col++;
        idx++;
      }
      spany.push({ ti: g.ti, xa, xb: x00 + (col - 1) * pitch, y: isUp ? yU : yD, gora: isUp });
    });
  }

  const klocki = (isUp: boolean) =>
    pos
      .filter((p) => p.gora === isUp)
      .map((p) => {
        const t = terms[p.ti]!;
        const duzy = etap === 0 && !rozbij && t.p > 1;
        const skr = p.idx < nPar;
        return (
          <Klocek
            key={p.key}
            x={etap === 0 ? p.x0 : p.x1}
            y={p.y}
            w={s}
            h={h}
            lab={String(a)}
            ton={isUp ? "razy" : "dziel"}
            op={duzy ? 0 : skr ? (etap === 3 ? 0.12 : 0.4) : 1}
            skresl={skr}
          />
        );
      });

  // duże klocki (4, 8 jako jeden czynnik) – widoczne tylko na etapie 0 bez rozbijania
  const duze = spany.flatMap((sp) => {
    const t = terms[sp.ti]!;
    if (t.p <= 1) return [];
    const cnt = Math.abs(t.e);
    return Array.from({ length: cnt }, (_, i) => {
      const xa = sp.xa + i * t.p * pitch;
      const xb = xa + (t.p - 1) * pitch;
      return (
        <Klocek
          key={`d${sp.ti}-${i}`}
          x={(xa + xb) / 2}
          y={sp.y}
          w={(t.p - 1) * pitch + s}
          h={h}
          lab={String(t.b)}
          ton={sp.gora ? "razy" : "dziel"}
          op={etap === 0 && !rozbij ? 1 : 0}
        />
      );
    });
  });
  // ramki rodziny: 4 = 2 · 2 (etap 0, po rozbiciu)
  const ramki =
    etap === 0 && rozbij
      ? spany.flatMap((sp) => {
          const t = terms[sp.ti]!;
          if (t.p <= 1) return [];
          return Array.from({ length: Math.abs(t.e) }, (_, i) => {
            const xa = sp.xa + i * t.p * pitch - s / 2 - 3;
            const w = (t.p - 1) * pitch + s + 6;
            return <rect key={`r${sp.ti}-${i}`} x={xa} y={sp.y - h / 2 - 4} width={w} height={h + 8} rx={10} fill="none" stroke={P.muted} strokeOpacity={0.6} strokeWidth={1.6} />;
          });
        })
      : [];

  // podpisy grup (etap 0)
  const fsG = narrow ? 19 : 20;
  const podpisy =
    etap === 0
      ? spany.map((sp) => {
          const t = terms[sp.ti]!;
          const odwrocony = t.dol && t.c > 0;
          const yb = sp.gora ? sp.y - h / 2 - 9 : sp.y + h / 2 + 9;
          const ty = sp.gora ? yb - 10 : yb + 26;
          return (
            <g key={`p${sp.ti}`} pointerEvents="none">
              <path
                d={`M${sp.xa - s / 2},${yb + (sp.gora ? 5 : -5)} V${yb} H${sp.xb + s / 2} V${yb + (sp.gora ? 5 : -5)}`}
                fill="none"
                stroke={P.muted}
                strokeWidth={1.6}
              />
              <Wzor s={`${odwrocony ? ": " : ""}${potegaZ(t)}`} x={(sp.xa + sp.xb) / 2} y={ty} fs={fsG} fill={odwrocony ? P.x : P.text} />
            </g>
          );
        })
      : [];

  // ── rachunek na dole ──
  const k = U - D;
  const expr = terms.map((t, i) => (i === 0 ? wyk(t.x) : `${t.dol ? " − " : " + "}${wykN(t.x)}`)).join("");
  const war = Math.abs(k) <= 24 && a ** Math.abs(k) <= 1e7 ? fmtQ(qpow(q(a), k)) : null;
  let l1 = "";
  if (etap >= 1) l1 = terms.length > 1 ? `${a}^{${expr}}` : `${a}^{${wyk(k)}}`;
  if (etap === 3) l1 += `${terms.length > 1 ? ` = ${a}^{${wyk(k)}}` : ""}${war ? ` = ${war}` : ""}`;
  const naz = (n: number) => ile(n, a);
  let l2: string;
  if (etap === 0) {
    const g = gora.map((x) => x.n).join(" + ");
    const d = dol.map((x) => x.n).join(" + ");
    l2 = [U ? `nad kreską: ${g}` : "", D ? `pod kreską: ${d}` : ""].filter(Boolean).join(", ") || "brak czynników";
  } else if (etap === 1) l2 = [U ? `nad kreską ${naz(U)}` : "", D ? `pod kreską ${naz(D)}` : ""].filter(Boolean).join(", ");
  else if (etap === 2) l2 = nPar ? `skracamy ${nPar} ${forma(nPar, ["parę", "pary", "par"])}: ${a} : ${a} = 1` : "nie ma czego skracać";
  else if (k === 0) l2 = "wszystko się skróciło – zostaje 1";
  else l2 = `${zostalo(Math.abs(k))} ${naz(Math.abs(k))} ${k > 0 ? "nad kreską" : "pod kreską"}`;

  const lewyX = Math.min(...pos.map((p) => (etap === 0 ? p.x0 : p.x1)), W / 2) - s / 2;
  const prawyX = Math.max(...pos.map((p) => (etap === 0 ? p.x0 : p.x1)), W / 2) + s / 2;

  return (
    <g key={wyr}>
      {ulamek ? (
        <Zapis W={W} narrow={narrow} licznik={zlacz(terms.slice(0, iKreski))} mianownik={zlacz(terms.slice(iKreski).map((t, i) => (i === 0 ? { ...t, op: "" as const } : t)))} />
      ) : (
        <Zapis W={W} narrow={narrow} s={zapis ?? ""} />
      )}

      <SvgPart id="licznik" anchor={[prawyX + 14, yU - h / 2 - 6]}>
        <rect x={lewyX} y={yU - h / 2 - 4} width={Math.max(10, prawyX - lewyX)} height={h + 8} fill="transparent" />
        {U === 0 && (
          <text x={W / 2} y={yU + 13} textAnchor="middle" fontSize={38} fontWeight={700} fill={P.text} fontFamily={FONT}>
            1
          </text>
        )}
        {klocki(true)}
        {duze}
        {ramki}
      </SvgPart>

      <SvgPart id="mianownik" anchor={[prawyX + 14, yD + h / 2 + 4]}>
        {D > 0 && (
          <g>
            <rect x={lewyX} y={yD - h / 2 - 4} width={Math.max(10, prawyX - lewyX)} height={h + 8} fill="transparent" />
            <line x1={lewyX - 8} x2={prawyX + 8} y1={barY} y2={barY} stroke={P.text} strokeWidth={3} strokeLinecap="round" />
          </g>
        )}
        {klocki(false)}
      </SvgPart>

      <SvgPart id="pary" anchor={[x01 - pitch / 2 - 14, barY]}>
        <g className="pd-a" style={{ opacity: etap === 2 && nPar > 0 ? 1 : 0 }} pointerEvents="none">
          {Array.from({ length: nPar }, (_, i) => (
            <g key={i}>
              <line x1={x01 + i * pitch} x2={x01 + i * pitch} y1={yU + h / 2 + 2} y2={yD - h / 2 - 2} stroke={P.text} strokeWidth={2} strokeDasharray="3 3" />
              <circle cx={x01 + i * pitch} cy={barY} r={11} fill={DARK} stroke={P.text} strokeWidth={1.6} />
              <text x={x01 + i * pitch} y={barY + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={P.text} fontFamily={FONT}>
                1
              </text>
            </g>
          ))}
        </g>
      </SvgPart>

      {podpisy}
      <Dol W={W} narrow={narrow} l1={l1} l2={l2} />
    </g>
  );
}

/* ═════════════════════════ tryb: suma ═════════════════════════ */

function TrybSuma({ W, narrow }: Wym) {
  const wyr = String(useSceneValue("wyr", "2^3 + 2^4"));
  const sklej = !!useSceneValue("sklej", false);
  const zliczRaw = !!useSceneValue("zlicz", false);
  const terms = [...wyr.matchAll(/(\d+)\s*\^\s*\(?\s*(\d+)/g)].map((m) => ({ b: Number(m[1]), e: Number(m[2]) }));
  const a = terms[0]?.b ?? 2;
  const R = Math.max(1, terms.length);
  const ident = terms.every((t) => t.e === terms[0]!.e && t.b === a);
  const zlicz = zliczRaw && ident && R > 1;
  const m0 = terms[0]?.e ?? 1;
  const sumE = terms.reduce((s, t) => s + t.e, 0);
  const vals = terms.map((t) => t.b ** t.e);
  const suma = vals.reduce((s, v) => s + v, 0);

  const valW = narrow ? 108 : 130;
  const maxB = Math.max(...terms.map((t) => t.e), sklej ? sumE : 0, zlicz ? m0 + 1 : 0, 1);
  const pitch = Math.min(narrow ? 50 : 56, (W - 2 * 30 - valW - 34) / maxB);
  const s = pitch * 0.84;
  const h = Math.min(s * 1.1, 52);
  const rowGap = h + (narrow ? 22 : 26);
  const yTop = 118 + (R === 1 ? 30 : 0);
  const x0 = 30 + 34 + pitch / 2;
  const yRow = (i: number) => yTop + i * rowGap;
  const yGhost = yRow(R) + 14;
  const fs = narrow ? 20 : 22;

  const zapis = terms.map((t) => `${t.b}^{${t.e}}`).join(" + ");
  const l1 = zlicz
    ? `${zapis} = ${R} · ${a}^{${m0}}${R === a ? ` = ${a}^{${m0 + 1}} = ${fmt(a ** (m0 + 1))}` : ` = ${fmt(suma)}`}`
    : `${vals.map((v) => fmt(v)).join(" + ")} = ${fmt(suma)}`;
  const l2 = zlicz
    ? R === a
      ? `${R} jednakowe ${forma(R, ["sztuka", "sztuki", "sztuk"])} to jeszcze jeden czynnik ${a}`
      : `${R} sztuki to czynnik ${R}, a nie ${a} – potęga ${a} z tego nie wyjdzie`
    : sklej
      ? `${a}^{${sumE}} = ${fmt(a ** sumE)} ≠ ${fmt(suma)} – przy dodawaniu wykładników nie dodajemy`
      : "dodajemy wartości – rzędy się nie sklejają";

  return (
    <g key={wyr}>
      <Zapis W={W} narrow={narrow} s={zapis} />

      <SvgPart id="skladniki" anchor={[x0 - pitch / 2 - 8, yTop - h / 2 - 14]}>
        <rect x={x0 - pitch} y={yTop - h / 2 - 6} width={W - x0} height={(R - 1) * rowGap + h + 12} fill="transparent" />
        {terms.map((t, i) => {
          const scal = zlicz && i > 0;
          const y = scal ? yRow(0) : yRow(i);
          const xEnd = x0 + (t.e - 1) * pitch + pitch / 2;
          return (
            <g key={i}>
              {i > 0 && (
                <text className="pd-a" x={x0 - pitch / 2 - 18} y={yRow(i) + 9} textAnchor="middle" fontSize={28} fontWeight={700} fill={P.text} fontFamily={FONT} style={{ opacity: scal ? 0 : 1 }}>
                  +
                </text>
              )}
              {Array.from({ length: t.e }, (_, j) => (
                <Klocek key={j} x={x0 + j * pitch + (zlicz ? pitch : 0)} y={y} w={s} h={h} lab={String(t.b)} ton="razy" op={scal ? 0 : 1} />
              ))}
              <g className="pd-a" style={{ opacity: scal ? 0 : 1 }}>
                <Wzor s={`${t.b}^{${t.e}} = ${fmt(vals[i]!)}`} x={xEnd + (zlicz ? pitch : 0) + 14} y={yRow(i) + 8} fs={fs} anchor="start" weight={600} />
              </g>
            </g>
          );
        })}
      </SvgPart>

      {/* sztuki: dwie jednakowe potęgi = jeszcze jeden czynnik */}
      <SvgPart id="sztuki" anchor={[x0 - 14, yRow(0) - h / 2 - 14]}>
        {ident && R > 1 ? (
          <g className="pd-a" style={{ opacity: zlicz ? 1 : 0 }}>
            <Klocek x={x0} y={yRow(0)} w={s} h={h} lab={String(R)} ton="razy" ramka={P.x} />
            <text x={x0} y={yRow(0) + h / 2 + 22} textAnchor="middle" fontSize={16} fill={P.x} fontFamily={FONT}>
              {`${R} sztuki`}
            </text>
          </g>
        ) : (
          <g />
        )}
      </SvgPart>

      {/* błędne sklejenie: aᵐ⁺ⁿ */}
      <SvgPart id="sklejone" anchor={[x0 - pitch / 2 - 8, yGhost - h / 2 - 14]}>
        <g className="pd-a" style={{ opacity: sklej && !zlicz ? 1 : 0 }}>
          <text x={x0 - pitch / 2 - 18} y={yGhost + 10} textAnchor="middle" fontSize={28} fontWeight={700} fill={P.warn} fontFamily={FONT}>
            ≠
          </text>
          {Array.from({ length: sumE }, (_, j) => (
            <Klocek key={j} x={x0 + j * pitch} y={yGhost} w={s} h={h} lab={String(a)} ton="duch" />
          ))}
          <Wzor s={`${a}^{${sumE}} = ${fmt(a ** sumE)}`} x={x0 + (sumE - 1) * pitch + pitch / 2 + 14} y={yGhost + 8} fs={fs} anchor="start" fill={P.warn} weight={600} />
        </g>
      </SvgPart>

      <Dol W={W} narrow={narrow} l1={l1} l2={l2} />
    </g>
  );
}

/* ═════════════════════════ tryb: potega-potegi ═════════════════════════ */

function TrybPotegaPotegi({ W, narrow }: Wym) {
  const a = Math.round(Number(useSceneValue("a", 2))) || 2;
  const m = Math.round(Number(useSceneValue("m", 3))) || 1;
  const n = Math.round(Number(useSceneValue("n", 4))) || 1;
  const etap = Math.max(0, Math.min(2, Math.round(Number(useSceneValue("etap", 0)))));
  const porownaj = !!useSceneValue("porownaj", false) && m > 0 && n > 0;
  const wartosc = !!useSceneValue("wartosc", false);
  const M = Math.abs(m);
  const N = Math.abs(n);
  const znak = etap === 0 ? Math.sign(m) : Math.sign(m * n);
  const ton: Ton = znak > 0 ? "razy" : "dziel";
  const kreska = znak < 0;

  const labW = narrow ? 66 : 84;
  const gridHmax = porownaj ? 150 : kreska ? 190 : 214;
  const cmpCols = porownaj ? M + N : 0;
  const pitch = Math.min(narrow ? 52 : 58, (W - 2 * 24 - labW - 30) / Math.max(M, cmpCols, 1), gridHmax / N);
  const s = pitch * 0.86;
  const h = pitch * 0.86;
  const gx0 = W / 2 - (M * pitch) / 2 + pitch / 2 + labW / 2;
  const top = kreska ? 150 : 124;
  const yR = (r: number) => top + r * pitch + pitch / 2;
  const gridBottom = yR(N - 1) + h / 2;
  const yCmp = gridBottom + 50;
  const cmpX0 = W / 2 - (cmpCols * pitch) / 2 + pitch / 2 + labW / 2;
  const fsL = narrow ? 18 : 20;

  const pz = `${a}^{${wyk(m)}}`;
  const zapis = `(${pz})^{${wyk(n)}}`;
  const kopie = Array(N).fill(pz).join(" · ");
  let l1: string;
  if (etap === 0) l1 = `${pz} = ${m > 0 ? Array(M).fill(a).join(" · ") : `1/(${Array(M).fill(a).join(" · ")})`}`;
  else if (etap === 1) l1 = `${zapis} = ${n > 0 ? kopie : `1/(${kopie})`}`;
  else {
    const k = m * n;
    const war = Math.abs(k) <= 20 && a ** Math.abs(k) <= 1e7 ? ` = ${fmtQ(qpow(q(a), k))}` : "";
    l1 = `${zapis} = ${a}^{${wykN(m)} · ${wykN(n)}} = ${a}^{${wyk(k)}}${war}`;
  }
  const l2 =
    etap === 0
      ? `jedna paczka: ${ile(M, a)}${m < 0 ? " pod kreską" : ""}`
      : etap === 1
        ? n < 0
          ? `${N} ${forma(N, ["kopia", "kopie", "kopii"])} – minus w wykładniku odwraca każdą`
          : `${N} jednakowe ${forma(N, ["paczka", "paczki", "paczek"])} po ${ile(M, a)}`
        : porownaj
          ? `(${pz})^{${n}}: ${M * N} czynników, a ${pz} · ${a}^{${n}}: tylko ${M + N}`
          : `${N} ${forma(N, ["rząd", "rzędy", "rzędów"])} po ${M} = ${ile(M * N, a)}`;

  return (
    <g key={`${a}|${m}|${n}`}>
      <Zapis W={W} narrow={narrow} s={zapis} />

      {/* kreska: wynik pod kreską ułamkową */}
      <g className="pd-a" style={{ opacity: kreska ? 1 : 0 }} pointerEvents="none">
        <text x={gx0 + ((M - 1) * pitch) / 2} y={top - 26} textAnchor="middle" fontSize={32} fontWeight={700} fill={P.text} fontFamily={FONT}>
          1
        </text>
        <line x1={gx0 - pitch / 2} x2={gx0 + (M - 1) * pitch + pitch / 2} y1={top - 10} y2={top - 10} stroke={P.text} strokeWidth={3} strokeLinecap="round" />
      </g>

      <SvgPart id="paczka" anchor={[gx0 - pitch / 2 - labW + 4, yR(0) - h / 2 - 10]}>
        <rect
          className="pd-a"
          x={gx0 - pitch / 2 - 2}
          y={yR(0) - pitch / 2 + 1}
          width={M * pitch + 4}
          height={pitch - 2}
          rx={10}
          fill="none"
          stroke={P.muted}
          strokeWidth={1.8}
          style={{ opacity: etap <= 1 ? 1 : 0 }}
        />
      </SvgPart>

      <SvgPart id="kopie" anchor={[gx0 + (M - 1) * pitch + pitch / 2 + 12, yR(Math.min(1, N - 1))]}>
        <rect x={gx0 - pitch / 2} y={top} width={M * pitch} height={N * pitch} fill="transparent" />
        {Array.from({ length: N }, (_, r) => (
          <g key={r}>
            {r > 0 && (
              <rect
                className="pd-a"
                x={gx0 - pitch / 2 - 2}
                y={yR(r) - pitch / 2 + 1}
                width={M * pitch + 4}
                height={pitch - 2}
                rx={10}
                fill="none"
                stroke={P.muted}
                strokeWidth={1.8}
                style={{ opacity: etap === 1 ? 1 : 0 }}
              />
            )}
            {Array.from({ length: M }, (_, c) => (
              <Klocek key={c} x={gx0 + c * pitch} y={etap === 0 ? yR(0) : yR(r)} w={s} h={h} lab={pitch >= 34 ? String(a) : ""} ton={ton} op={etap === 0 && r > 0 ? 0 : 1} />
            ))}
            <g className="pd-a" style={{ opacity: etap === 2 || (etap === 0 && r > 0) ? 0 : 1 }} pointerEvents="none">
              <Wzor s={wartosc && m > 0 ? `${pz} = ${a ** m}` : pz} x={gx0 - pitch / 2 - 12} y={yR(r) + 7} fs={fsL} anchor="end" fill={P.muted} weight={600} />
            </g>
          </g>
        ))}
      </SvgPart>

      {/* prostokąt m × n: wymiary */}
      <SvgPart id="prostokat" anchor={[gx0 - pitch / 2 - 30, top - 8]}>
        <g className="pd-a" style={{ opacity: etap === 2 ? 1 : 0 }} fontFamily={FONT} fontWeight={700} pointerEvents="none">
          <path
            d={
              kreska
                ? `M${gx0 - pitch / 2},${gridBottom + 8} v6 H${gx0 + (M - 1) * pitch + pitch / 2} v-6`
                : `M${gx0 - pitch / 2},${top - 10} v-6 H${gx0 + (M - 1) * pitch + pitch / 2} v6`
            }
            fill="none"
            stroke={P.x}
            strokeWidth={2}
          />
          <text x={gx0 + ((M - 1) * pitch) / 2} y={kreska ? gridBottom + 32 : top - 22} textAnchor="middle" fontSize={20} fill={P.x}>
            {`${M} w rzędzie`}
          </text>
          <path d={`M${gx0 - pitch / 2 - 10},${top} h-6 V${gridBottom} h6`} fill="none" stroke={P.x} strokeWidth={2} />
          <text x={gx0 - pitch / 2 - 24} y={(top + gridBottom) / 2 + 7} textAnchor="end" fontSize={20} fill={P.x}>
            {`${N} ${forma(N, ["rząd", "rzędy", "rzędów"])}`}
          </text>
        </g>
      </SvgPart>

      {/* porównanie: aᵐ · aⁿ – rząd tylko m + n */}
      <SvgPart id="porownanie" anchor={[cmpX0 - pitch / 2 - 12, yCmp - h / 2 - 12]}>
        {porownaj ? (
          <g>
            {Array.from({ length: M + N }, (_, j) => (
              <Klocek key={j} x={cmpX0 + j * pitch} y={yCmp} w={s} h={h} lab={pitch >= 34 ? String(a) : ""} ton="b" />
            ))}
            <Wzor s={`${pz} · ${a}^{${n}}`} x={cmpX0 - pitch / 2 - 12} y={yCmp + 7} fs={fsL} anchor="end" fill={P.x} weight={600} />
          </g>
        ) : (
          <g />
        )}
      </SvgPart>

      <Dol W={W} narrow={narrow} l1={l1} l2={l2} />
    </g>
  );
}

/* ═════════════════════════ tryb: ten-sam-wykladnik ═════════════════════════ */

function TrybTenSam({ W, narrow }: Wym) {
  const aRaw = useSceneValue<unknown>("a", 2);
  const bRaw = useSceneValue<unknown>("b", 5);
  const n = Math.max(1, Math.round(Number(useSceneValue("n", 5))) || 1);
  const dziel = String(useSceneValue("dzialanie", "·")) === ":";
  const etap = Math.max(0, Math.min(2, Math.round(Number(useSceneValue("etap", 0)))));
  const la = ladnie(aRaw);
  const lb = ladnie(bRaw);
  const qa = parseQ(aRaw);
  const qb = parseQ(bRaw);
  const qab = qa && qb ? (dziel ? qdiv(qa, qb) : qmul(qa, qb)) : null;
  const lab = qab ? fmtQ(qab) : dziel ? `${la}/${lb}` : `${la}${lb}`;
  const isDec = (s: string) => s.includes(",");
  const labAB = qab && (isDec(la) || isDec(lb)) && qab.d === 1 ? fmtQ(qab) : lab;

  const pitch = Math.min(narrow ? 64 : 76, (W - 2 * 30) / n);
  const s = pitch * 0.82;
  const h = Math.min(s * 1.05, 58);
  const yA = 160;
  const yB = yA + h + (dziel ? 34 : 22);
  const yM = (yA + yB) / 2;
  const xs = (i: number) => W / 2 - (n * pitch) / 2 + pitch / 2 + i * pitch;

  const zapisL = `${la}^{${n}}`;
  const zapisM = `${lb}^{${n}}`;
  const para = narrow && n > 3 ? `(${la}${dziel ? ":" : "·"}${lb})` : dziel ? `(${la} : ${lb})` : `(${la} · ${lb})`;
  let l1: string;
  if (etap === 0) l1 = dziel ? `${zapisL} : ${zapisM}` : `${zapisL} · ${zapisM}`;
  else if (etap === 1) l1 = n <= 5 ? Array(n).fill(para).join(" · ") : `${para} · … · ${para}`;
  else {
    const wv = qab ? qpow(qab, n) : null;
    const wartosc = wv && Math.abs(wv.n) <= 1e9 && wv.d <= 1e6 ? ` = ${fmtQ(wv)}` : "";
    if (!qab && qa) l1 = `${para}^{${n}} = ${la}^{${n}} · ${lb}^{${n}} = ${fmtQ(qpow(qa, n))}${lb}^{${n}}`;
    else l1 = `${para}^{${n}} = ${wNawiasie(labAB)}^{${n}}${wartosc}`;
  }
  const l2 =
    etap === 0
      ? `${czynnik(n)} ${la} i tyle samo ${lb}`
      : etap === 1
        ? `łączymy je w ${n} ${forma(n, ["parę", "pary", "par"])} ${dziel ? `${la} : ${lb}` : `${la} · ${lb}`}`
        : qab
          ? `każda para to ${labAB}, a par jest ${n} – wykładnik zostaje ten sam`
          : `${n} ${forma(n, ["para", "pary", "par"])} – każda to ${lab}`;

  return (
    <g key={`${la}|${lb}|${n}|${dziel}`}>
      <Zapis W={W} narrow={narrow} s={dziel ? undefined : `${zapisL} · ${zapisM}`} licznik={dziel ? zapisL : undefined} mianownik={dziel ? zapisM : undefined} />

      <SvgPart id="gorny" anchor={[xs(n - 1) + pitch / 2 + 10, yA - h / 2 - 8]}>
        <rect x={xs(0) - pitch / 2} y={yA - h / 2} width={n * pitch} height={h} fill="transparent" />
        {Array.from({ length: n }, (_, i) => (
          <Klocek key={i} x={xs(i)} y={etap === 2 ? yM : yA} w={s} h={h} lab={la} ton="razy" op={etap === 2 ? 0 : 1} />
        ))}
      </SvgPart>
      <SvgPart id="dolny" anchor={[xs(n - 1) + pitch / 2 + 10, yB + h / 2 + 8]}>
        <rect x={xs(0) - pitch / 2} y={yB - h / 2} width={n * pitch} height={h} fill="transparent" />
        {dziel && (
          <line
            className="pd-a"
            x1={xs(0) - pitch / 2}
            x2={xs(n - 1) + pitch / 2}
            y1={yM}
            y2={yM}
            stroke={P.text}
            strokeWidth={3}
            strokeLinecap="round"
            style={{ opacity: etap === 2 ? 0 : 1 }}
          />
        )}
        {Array.from({ length: n }, (_, i) => (
          <Klocek key={i} x={xs(i)} y={etap === 2 ? yM : yB} w={s} h={h} lab={lb} ton={dziel ? "dziel" : "b"} op={etap === 2 ? 0 : 1} />
        ))}
      </SvgPart>

      <SvgPart id="pary" anchor={[xs(0) - pitch / 2 - 10, yA - h / 2 - 12]}>
        <g pointerEvents="none">
          {Array.from({ length: n }, (_, i) => (
            <g key={i}>
              <rect
                className="pd-a"
                x={xs(i) - pitch / 2 + 2}
                y={yA - h / 2 - 6}
                width={pitch - 4}
                height={yB - yA + h + 12}
                rx={12}
                fill="none"
                stroke={P.text}
                strokeOpacity={0.7}
                strokeWidth={1.8}
                style={{ opacity: etap === 1 ? 1 : 0 }}
              />
              {!dziel && (
                <text className="pd-a" x={xs(i)} y={yM + 7} textAnchor="middle" fontSize={20} fontWeight={700} fill={P.text} fontFamily={FONT} style={{ opacity: etap === 1 ? 1 : 0 }}>
                  ·
                </text>
              )}
              <Klocek x={xs(i)} y={yM} w={s} h={h} lab={labAB} ton="razy" op={etap === 2 ? 1 : 0} />
            </g>
          ))}
        </g>
      </SvgPart>

      <Dol W={W} narrow={narrow} l1={l1} l2={l2} />
    </g>
  );
}

/* ═════════════════════════ tryb: porownanie ═════════════════════════ */

function TrybPorownanie({ W, narrow }: Wym) {
  const a = Math.round(Number(useSceneValue("a", 2))) || 2;
  const m = Math.max(1, Math.round(Number(useSceneValue("m", 5))) || 1);
  const b = Math.round(Number(useSceneValue("b", 5))) || 5;
  const p = Math.max(1, Math.round(Number(useSceneValue("p", 2))) || 1);
  const n = Math.max(1, Math.round(Number(useSceneValue("n", 10))) || 1);
  const etap = Math.max(0, Math.min(2, Math.round(Number(useSceneValue("etap", 0)))));
  const A = a ** m;
  const B = b ** p;
  const rel = A > B ? ">" : A < B ? "<" : "=";

  const top = 124;
  const gridH = 196;
  const half = W / 2 - 44;
  const pitch = Math.min(30, gridH / n, (half - (narrow ? 64 : 90)) / Math.max(m, p));
  const s = pitch * 0.8;
  const yR = (r: number) => top + r * pitch + pitch / 2;
  const cxL = W * 0.28;
  const cxR = W * 0.72;
  const xL = (c: number) => cxL - (m * pitch) / 2 + pitch / 2 + c * pitch;
  const xR = (c: number) => cxR - (p * pitch) / 2 + pitch / 2 + c * pitch;
  const fsH = narrow ? 22 : 26;
  const fsS = narrow ? 17 : 18;

  const hL = etap === 0 ? `${a}^{${m * n}}` : `(${a}^{${m}})^{${n}} = ${fmt(A)}^{${n}}`;
  const hR = etap === 0 ? `${b}^{${p * n}}` : `(${b}^{${p}})^{${n}} = ${fmt(B)}^{${n}}`;
  const l1 = etap === 0 ? `${a}^{${m * n}}  ?  ${b}^{${p * n}}` : etap === 1 ? `${fmt(A)}^{${n}}  ?  ${fmt(B)}^{${n}}` : `${fmt(A)}^{${n}} ${rel} ${fmt(B)}^{${n}}, więc ${a}^{${m * n}} ${rel} ${b}^{${p * n}}`;
  const l2 =
    etap === 0
      ? `${ile(m * n, a)} kontra ${ile(p * n, b)}`
      : etap === 1
        ? `po obu stronach ${n} jednakowych paczek: ${fmt(A)} i ${fmt(B)}`
        : `${fmt(A)} ${rel} ${fmt(B)} w każdej paczce`;

  const siatka = (cols: number, x: (c: number) => number, base: number, ton: Ton) =>
    Array.from({ length: n }, (_, r) =>
      Array.from({ length: cols }, (_, c) => <Klocek key={`${r}-${c}`} x={x(c)} y={yR(r)} w={s} h={s} lab={s >= 30 ? String(base) : ""} ton={ton} />),
    );
  const ramkiR = (cols: number, x: (c: number) => number) =>
    Array.from({ length: n }, (_, r) => (
      <rect key={r} x={x(0) - pitch / 2 + 1} y={yR(r) - pitch / 2 + 1} width={cols * pitch - 2} height={pitch - 2} rx={6} fill="none" stroke={P.text} strokeOpacity={0.75} strokeWidth={1.5} />
    ));

  return (
    <g key={`${a}|${m}|${b}|${p}|${n}`}>
      <SvgPart id="zapis" anchor={[W / 2, 26]}>
        <Wzor s={hL} x={cxL} y={56} fs={fsH} maxW={half} />
        <Wzor s={hR} x={cxR} y={56} fs={fsH} maxW={half} />
        <text x={cxL} y={88} textAnchor="middle" fontSize={fsS} fill={P.muted} fontFamily={FONT}>
          {ile(m * n, a)}
        </text>
        <text x={cxR} y={88} textAnchor="middle" fontSize={fsS} fill={P.muted} fontFamily={FONT}>
          {ile(p * n, b)}
        </text>
      </SvgPart>

      <SvgPart id="lewa" anchor={[xL(m - 1) + pitch / 2 + 8, top - 8]}>
        <rect x={xL(0) - pitch / 2} y={top} width={m * pitch} height={n * pitch} fill="transparent" />
        {siatka(m, xL, a, "razy")}
      </SvgPart>
      <SvgPart id="prawa" anchor={[xR(p - 1) + pitch / 2 + 8, top - 8]}>
        <rect x={xR(0) - pitch / 2} y={top} width={p * pitch} height={n * pitch} fill="transparent" />
        {siatka(p, xR, b, "b")}
      </SvgPart>

      <SvgPart id="paczki" anchor={[xL(0) - pitch / 2 - 14, yR(0)]}>
        <g className="pd-a" style={{ opacity: etap >= 1 ? 1 : 0 }} pointerEvents="none">
          {ramkiR(m, xL)}
          {ramkiR(p, xR)}
          <text x={xL(m - 1) + pitch / 2 + 8} y={yR(0) + 6} fontSize={fsS} fontWeight={700} fill={P.text} fontFamily={FONT}>
            {fmt(A)}
          </text>
          <text x={xR(p - 1) + pitch / 2 + 8} y={yR(0) + 6} fontSize={fsS} fontWeight={700} fill={P.text} fontFamily={FONT}>
            {fmt(B)}
          </text>
          <text x={xL(0) - pitch / 2 - 8} y={(top + yR(n - 1)) / 2 + 6} textAnchor="end" fontSize={fsS} fill={P.muted} fontFamily={FONT}>
            {`${n} ×`}
          </text>
        </g>
      </SvgPart>

      <g className="pd-a" style={{ opacity: etap === 2 ? 1 : 0 }} pointerEvents="none">
        <text x={W / 2} y={top + (n * pitch) / 2 + 16} textAnchor="middle" fontSize={50} fontWeight={700} fill={P.accent} fontFamily={FONT}>
          {rel}
        </text>
      </g>

      <Dol W={W} narrow={narrow} l1={l1} l2={l2} />
    </g>
  );
}

/* ═════════════════════════ tryb: notacja ═════════════════════════ */

type Liczba = { liczba: string; k0?: number; nazwa?: string; jedn?: string };
const LICZBY: Record<string, Liczba> = {
  "480000": { liczba: "480000", nazwa: "duża liczba" },
  slonce: { liczba: "150000000", nazwa: "odległość Ziemi od Słońca", jedn: "km" },
  ludnosc: { liczba: "8200000000", nazwa: "liczba ludzi na Ziemi" },
  budzet: { liczba: "650000000000", nazwa: "budżet Polski", jedn: "zł" },
  komorka: { liczba: "0,00032", nazwa: "średnica małej komórki", jedn: "m" },
  krwinka: { liczba: "0,0000075", nazwa: "średnica czerwonej krwinki", jedn: "m" },
  atom: { liczba: "0,0000000001", nazwa: "średnica atomu wodoru", jedn: "m" },
  "35e4": { liczba: "35", k0: 4, nazwa: "zapis do poprawienia" },
  "04e-3": { liczba: "0,4", k0: -3, nazwa: "zapis do poprawienia" },
  "250e-5": { liczba: "250", k0: -5, nazwa: "zapis do poprawienia" },
  "12e9": { liczba: "12", k0: 9, nazwa: "wynik mnożenia (4 · 10⁵) · (3 · 10⁴)" },
  "05e3": { liczba: "0,5", k0: 3, nazwa: "czas lotu światła ze Słońca", jedn: "s" },
  "47mln": { liczba: "47000000", nazwa: "duża liczba" },
  "058e-3": { liczba: "0,00058", nazwa: "mała liczba" },
  "32e5": { liczba: "32", k0: 5, nazwa: "zapis do poprawienia" },
};

const miejsc = (n: number) => `${n} ${forma(n, ["miejsce", "miejsca", "miejsc"])}`;

function TrybNotacja({ W, narrow }: Wym) {
  const scene = useScene();
  const obiekt = String(useSceneValue("obiekt", "480000"));
  const lLiczba = String(useSceneValue("liczba", "480000"));
  const lK0 = Number(useSceneValue("k0", 0)) || 0;
  const lNazwa = String(useSceneValue("nazwa", ""));
  const lJedn = String(useSceneValue("jednostka", ""));
  const skokStan = Math.round(Number(useSceneValue("skok", 0))) || 0;
  const pre: Liczba = LICZBY[obiekt] ?? { liczba: lLiczba, k0: lK0, nazwa: lNazwa, jedn: lJedn };
  const stanKroku = scene.stepInfo?.state;
  const innaLiczba = scene.step >= 0 && stanKroku?.obiekt !== undefined && String(stanKroku.obiekt) !== obiekt;
  const skokKrok = innaLiczba ? 0 : skokStan;
  const klucz = `${obiekt}|${pre.liczba}|${skokKrok}|${scene.step}`;
  const [lok, setLok] = useState<{ klucz: string; skok: number } | null>(null);

  const raw = pre.liczba.replace(/\s/g, "");
  const [ip = "0", fp = ""] = raw.split(",");
  let digs = (ip + fp).split("");
  let c0 = ip.length;
  if (digs[0] !== "0") {
    digs = ["0", ...digs];
    c0 += 1;
  }
  const L = digs.length;
  const sMin = c0 - L;
  const sMax = c0 - 1;
  const clampS = (v: number) => Math.max(sMin, Math.min(sMax, v));
  const skok = clampS(lok && lok.klucz === klucz ? lok.skok : skokKrok);
  const ustaw = (v: number) => {
    const c = clampS(v);
    if (c !== skok) setLok({ klucz, skok: c });
  };
  const g = c0 - skok; // przecinek stoi przed cyfrą o indeksie g
  const k0 = pre.k0 ?? 0;
  const k = k0 + skok;

  // a – liczba z przecinkiem w nowym miejscu
  const intP = digs.slice(0, g).join("").replace(/^0+(?=\d)/, "");
  const fracP = digs.slice(g).join("").replace(/0+$/, "");
  const aStr = `${fmt(Number(intP))}${fracP ? `,${fracP}` : ""}`;
  const aVal = Number(`${intP}.${fracP || "0"}`);
  const ok = aVal >= 1 && aVal < 10;
  const origA = `${fmt(Number(ip.replace(/^0+(?=\d)/, "") || "0"))}${fp ? `,${fp}` : ""}`;
  const jedn = pre.jedn ? ` ${pre.jedn}` : "";

  // układ cyfr (odstępy co trzy cyfry części całkowitej, liczone od pierwotnego przecinka)
  const granice = new Set<number>();
  const pierwsza = raw.startsWith("0") ? 0 : 1; // dopisane zero na początku nie tworzy grupy
  for (let b = c0 - 3; b > pierwsza; b -= 3) granice.add(b);
  const gw = 0.32;
  const cw = Math.min(narrow ? 42 : 50, (W - 2 * 22) / (L + granice.size * gw));
  const gapsBefore = (i: number) => [...granice].filter((b) => b <= i).length;
  const totalW = (L + granice.size * gw) * cw;
  const x0 = W / 2 - totalW / 2;
  const cellL = (i: number) => x0 + i * cw + gapsBefore(i) * gw * cw;
  const gapX = (gg: number) => (gg >= L ? cellL(L - 1) + cw + 3 : granice.has(gg) ? cellL(gg) - (gw * cw) / 2 : cellL(gg));
  const rowY = 140;
  const cellH = narrow ? 52 : 58;
  const fsD = Math.min(narrow ? 30 : 34, cw * 0.8);

  const wiodace = digs.findIndex((d) => d !== "0");
  const ostatnia = digs.length - 1 - [...digs].reverse().findIndex((d) => d !== "0");
  const blady = (i: number) => (i < g - 1 && i < wiodace) || (i >= g && i > ostatnia);

  const onPointer = (e: PointerEvent<SVGGElement>) => {
    if (e.type === "pointerdown") (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
    else if (!(e.currentTarget as Element).hasPointerCapture?.(e.pointerId)) return;
    const pt = svgPoint((e.currentTarget as SVGGraphicsElement).ownerSVGElement, e.clientX, e.clientY);
    if (!pt) return;
    let best = 1;
    let bd = Infinity;
    for (let gg = 1; gg <= L; gg++) {
      const d = Math.abs(gapX(gg) - pt.x);
      if (d < bd) {
        bd = d;
        best = gg;
      }
    }
    ustaw(c0 - best);
  };

  // skoki przecinka: łuki od pierwotnego miejsca
  const arcs: { xa: number; xb: number }[] = [];
  for (let gg = c0; gg !== g; gg += g < c0 ? -1 : 1) arcs.push({ xa: gapX(gg), xb: gapX(gg + (g < c0 ? -1 : 1)) });
  const arcY = rowY - cellH / 2 - 6;

  // przyciski
  const bw = narrow ? 140 : 160;
  const bh = 46;
  const by = rowY + cellH / 2 + 22;
  const przyciski = [
    { key: "l", label: "◀ w lewo", x: narrow ? 18 : W / 2 - bw - 14, on: () => ustaw(skok + 1), dis: skok >= sMax },
    { key: "p", label: "w prawo ▶", x: narrow ? W - 18 - bw : W / 2 + 14, on: () => ustaw(skok - 1), dis: skok <= sMin },
  ];

  // waga: a maleje / rośnie tyle razy, ile rośnie / maleje 10ᵏ
  const wy = by + bh + 70;
  const beamW = Math.min(W / 2 - 40, 220);
  const S = Math.abs(skok);
  const lewaW = skok === 0 ? `a = ${aStr}` : `a: 10^{${S}} razy ${skok > 0 ? "mniej" : "więcej"}`;
  const prawaW = skok === 0 ? `10^{${wyk(k)}}` : `10^{${wyk(k)}}: 10^{${S}} razy ${skok > 0 ? "więcej" : "mniej"}`;
  const fsW = narrow ? 18 : 20;

  const zapisL = k0 !== 0 ? `${origA} · 10^{${wyk(k0)}}` : `${origA}${jedn}`;
  const l1 = `${zapisL} = ${aStr} · 10^{${wyk(k)}}${jedn}`;
  const l2 = ok
    ? `1 ≤ ${aStr} < 10 – to jest notacja wykładnicza`
    : aVal >= 10
      ? `${aStr} ≥ 10 – przesuwaj przecinek w lewo`
      : `${aStr} < 1 – przesuwaj przecinek w prawo`;

  return (
    <g key={klucz.split("|").slice(0, 2).join("|")}>
      <text x={W / 2} y={34} textAnchor="middle" fontSize={narrow ? 18 : 20} fill={P.muted} fontFamily={FONT}>
        {pre.nazwa ?? ""}
        {pre.jedn ? ` (${pre.jedn})` : ""}
      </text>

      {/* skoki przecinka */}
      <SvgPart id="skoki" anchor={[Math.min(W - 18, W / 2 + (narrow ? 128 : 150)), arcY - 40]}>
        <g pointerEvents="none">
          {arcs.map((ar, i) => (
            <path key={i} d={`M${ar.xa},${arcY} Q${(ar.xa + ar.xb) / 2},${arcY - 24} ${ar.xb},${arcY}`} fill="none" stroke={P.x} strokeWidth={2.2} />
          ))}
          <text x={W / 2} y={arcY - 34} textAnchor="middle" fontSize={narrow ? 18 : 19} fontWeight={600} fill={P.x} fontFamily={FONT}>
            {skok === 0 ? "przecinek na starcie" : `przecinek: o ${miejsc(S)} w ${skok > 0 ? "lewo" : "prawo"}`}
          </text>
        </g>
      </SvgPart>

      {/* cyfry */}
      <SvgPart id="liczba" anchor={[Math.max(14, cellL(0) - 16), rowY - cellH / 2 - 4]}>
        <g>
          {digs.map((d, i) => (
            <g key={i}>
              <rect x={cellL(i) + 2} y={rowY - cellH / 2} width={cw - 4} height={cellH} rx={8} fill={P.text} fillOpacity={0.05} stroke={P.faint} strokeWidth={1.2} />
              <text
                x={cellL(i) + cw / 2}
                y={rowY + fsD * 0.36}
                textAnchor="middle"
                fontSize={fsD}
                fontWeight={700}
                fill={blady(i) ? P.dim : P.text}
                fillOpacity={blady(i) ? 0.55 : 1}
                fontFamily={FONT}
              >
                {d}
              </text>
            </g>
          ))}
        </g>
      </SvgPart>

      {/* przecinek */}
      <SvgPart id="przecinek" anchor={[gapX(g) + 14, rowY + cellH / 2 + 2]}>
        <g className="pd-a" style={{ transform: `translate(${gapX(g)}px, 0px)` }} pointerEvents="none">
          <text x={0} y={rowY + fsD * 0.4} textAnchor="middle" fontSize={fsD * 1.2} fontWeight={800} fill={P.accent} stroke={DARK} strokeWidth={3} paintOrder="stroke" fontFamily={FONT}>
            ,
          </text>
          <rect x={-13} y={rowY + cellH / 2 + 4} width={26} height={9} rx={4.5} fill={P.accent} />
        </g>
      </SvgPart>

      {/* przeciąganie przecinka: cały rząd cyfr */}
      <g onPointerDown={onPointer} onPointerMove={onPointer} style={{ touchAction: "none", cursor: "ew-resize" }}>
        <rect x={x0 - 12} y={rowY - cellH / 2 - 10} width={totalW + 24} height={cellH + 20} fill="transparent" />
      </g>

      {/* przyciski */}
      <g>
        {przyciski.map((bt) => (
          <g
            key={bt.key}
            role="button"
            aria-label={`Przesuń przecinek ${bt.label.replace(/[◀▶]/g, "").trim()}`}
            style={{ cursor: bt.dis ? "default" : "pointer" }}
            opacity={bt.dis ? 0.35 : 1}
            onClick={(e) => {
              e.stopPropagation();
              if (!bt.dis) bt.on();
            }}
          >
            <rect x={bt.x} y={by} width={bw} height={bh} rx={bh / 2} fill={P.accent} fillOpacity={0.12} stroke={P.accent} strokeWidth={1.6} />
            <text x={bt.x + bw / 2} y={by + bh / 2 + 6} textAnchor="middle" fontSize={narrow ? 17 : 17} fontWeight={600} fill={P.accent} fontFamily={FONT}>
              {bt.label}
            </text>
          </g>
        ))}
      </g>

      {/* waga */}
      <SvgPart id="waga" anchor={[W / 2 + beamW + 8, wy - 40]}>
        <g pointerEvents="none">
          <line x1={W / 2 - beamW} x2={W / 2 + beamW} y1={wy} y2={wy} stroke={P.line} strokeWidth={3} strokeLinecap="round" />
          <path d={`M${W / 2},${wy + 2} l-13,22 h26 Z`} fill={P.faint} stroke={P.line} strokeWidth={1.5} />
          <Wzor s={lewaW} x={W / 2 - beamW / 2 - 6} y={wy - 14} fs={fsW} fill={P.text} weight={600} maxW={beamW + 10} />
          <Wzor s={prawaW} x={W / 2 + beamW / 2 + 6} y={wy - 14} fs={fsW} fill={P.text} weight={600} maxW={beamW + 10} />
        </g>
      </SvgPart>

      <SvgPart id="zapis" anchor={[W - 24, H - 96]}>
        <rect x={10} y={H - 98} width={W - 20} height={46} fill="transparent" />
        <Wzor s={l1} x={W / 2} y={H - 64} fs={narrow ? 24 : 27} fill={ok ? P.accent : P.text} maxW={W - 26} />
      </SvgPart>
      <SvgPart id="warunek" anchor={[W - 24, H - 46]}>
        <rect x={10} y={H - 50} width={W - 20} height={40} fill="transparent" />
        <Wzor s={l2} x={W / 2} y={H - 24} fs={narrow ? 18 : 19} fill={ok ? P.accent : P.muted} weight={500} maxW={W - 24} />
      </SvgPart>
    </g>
  );
}

/* ═════════════════════════ scena ═════════════════════════ */

const NAZWY_TRYBOW: Record<string, string> = {
  potega: "Potęga jako rząd jednakowych czynników",
  dzialanie: "Mnożenie i dzielenie potęg o tej samej podstawie",
  suma: "Dodawanie potęg",
  "potega-potegi": "Potęga potęgi",
  "ten-sam-wykladnik": "Potęgi o tym samym wykładniku",
  porownanie: "Porównywanie potęg przez wspólny wykładnik",
  notacja: "Notacja wykładnicza",
};

export default function PrawaDzialanNaPotegach() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "dzialanie"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 470, 940);
  const wym: Wym = { W, narrow: W < 640 };
  let body;
  if (tryb === "potega") body = <TrybPotega {...wym} />;
  else if (tryb === "suma") body = <TrybSuma {...wym} />;
  else if (tryb === "potega-potegi") body = <TrybPotegaPotegi {...wym} />;
  else if (tryb === "ten-sam-wykladnik") body = <TrybTenSam {...wym} />;
  else if (tryb === "porownanie") body = <TrybPorownanie {...wym} />;
  else if (tryb === "notacja") body = <TrybNotacja {...wym} />;
  else body = <TrybDzialanie {...wym} />;
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} className={scene.motion === 0 ? "pd-still" : undefined} role="img" aria-label={NAZWY_TRYBOW[tryb] ?? NAZWY_TRYBOW.dzialanie}>
      <style>{STYL}</style>
      {body}
    </SvgStage>
  );
}
