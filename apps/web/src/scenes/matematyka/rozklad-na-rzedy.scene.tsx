/**
 * Rozkład na rzędy – obliczenia pośrednie (SVG, kl. IV).
 *
 * Tryby (`tryb`):
 * - `dodawanie` (domyślny): obie liczby (np. 148 + 175) rozpadają się na setki, dziesiątki i jedności – żetony
 *   w kolorach rzędów (setki różowe, dziesiątki niebieskie, jedności żółte). Części tego samego rzędu dodajemy
 *   w kolumnie (100 + 100, 40 + 70, 8 + 5), a wyniki cząstkowe składamy w wynik. Obok rośnie zapis w zeszycie.
 *   Kroki (`krok`): 0 – liczby, 1 – rozkład, 2 – sumy w rzędach, 3 – wynik.
 * - `odejmowanie`: rozkład przy odejmowaniu (np. 524 − 168). `sposob`:
 *   `oba` – rozkładamy obie liczby i odejmujemy w rzędach: 20 − 60 i 4 − 8 się nie da, kusi odwrócenie
 *   (60 − 20, 8 − 4) i wychodzi błędne 444 (kroki 0–5);
 *   `odjemnik` – złota zasada: rozkładamy tylko odjemnik i odejmujemy jego części po kolei (kroki 0–4).
 * - `waga`: znak równości jako waga. Zapis (`zapis`): `zly` – łańcuszek 148 + 100 = 248 + 70 = 318 + 5 = 323,
 *   `linijki` – każdy krok w osobnej linijce, `ciag` – poprawny ciąg 148 + 175 = 248 + 75 = 318 + 5 = 323.
 *   Klik w znak „=” kładzie obie jego strony na szalkach: równe – waga stoi prosto, różne – przechyla się.
 *
 * Elementy (id → YAML `parts`): "liczby", "setki", "dziesiatki", "jednosci", "wyniki", "wynik", "zeszyt",
 *   "przyciski" (dodawanie, odejmowanie); "zapis", "lewa", "prawa", "belka", "werdykt" (waga).
 * Stan / params: tryb, a, b (liczby trzycyfrowe, domyślnie 148 i 175), krok (przycisk „Dalej” w scenie
 *   przestawia tę wartość), sposob ("oba" | "odjemnik"), zapis ("zly" | "linijki" | "ciag"), znak (który znak „=”
 *   ważymy, od 0), dzialanie ("+" | "-", tryb waga).
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { RZEDY, useTween } from "./wspolne-2d";

const H = 460;
const M = 16;
const MV = "rr-mv";

/** Kolumny rzędów od lewej: setki, dziesiątki, jedności (kolory z kodu klasy IV). */
const KOL = [
  { id: "setki", nazwa: "setki", kolor: RZEDY[2].kolor, mn: 100 },
  { id: "dziesiatki", nazwa: "dziesiątki", kolor: RZEDY[1].kolor, mn: 10 },
  { id: "jednosci", nazwa: "jedności", kolor: RZEDY[0].kolor, mn: 1 },
] as const;

const czesci = (n: number) => [Math.floor(n / 100) * 100, Math.floor((n % 100) / 10) * 10, n % 10];
const fitFs = (text: string, maxW: number, fs: number, min = 13) => Math.max(min, Math.min(fs, maxW / (text.length * 0.6)));

type Tok = { t: string; c?: string };
interface Btn {
  key: string;
  label: string;
  on: () => void;
  tone: "accent" | "muted";
}

const STYLE = `
  .${MV} { transition: transform .6s cubic-bezier(.3,.7,.2,1), opacity .45s; }
  .rr-btn { cursor: pointer; }
  .rr-btn:hover rect { fill-opacity: .26; }
  @media (prefers-reduced-motion: reduce) { .${MV} { transition: none; } }
`;

function Przyciski({ buttons, cx, y, fs }: { buttons: Btn[]; cx: number; y: number; fs: number }) {
  if (!buttons.length) return null;
  const ws = buttons.map((b) => b.label.length * fs * 0.56 + 30);
  const gap = 12;
  const total = ws.reduce((a, b) => a + b, 0) + gap * (buttons.length - 1);
  let x = cx - total / 2;
  return (
    <SvgPart id="przyciski" anchor={[x + total + 22, y + 21]}>
      {buttons.map((b, i) => {
        const w = ws[i]!;
        const bx = x;
        x += w + gap;
        const col = b.tone === "accent" ? P.accent : P.muted;
        return (
          <g
            key={b.key}
            className="rr-btn"
            role="button"
            aria-label={b.label}
            onClick={(e) => {
              e.stopPropagation();
              b.on();
            }}
          >
            <rect x={bx} y={y} width={w} height={42} rx={21} fill={col} fillOpacity={0.13} stroke={col} strokeWidth={1.6} />
            <text x={bx + w / 2} y={y + 27} textAnchor="middle" fontSize={fs} fontWeight={600} fill={col} fontFamily={FONT}>
              {b.label}
            </text>
          </g>
        );
      })}
    </SvgPart>
  );
}

/** Liczba z cyframi w kolorach rzędów. */
function Kolorowa({ n, x, y, fs, anchor = "end" }: { n: number; x: number; y: number; fs: number; anchor?: "end" | "start" | "middle" }) {
  const s = String(n);
  return (
    <text x={x} y={y} textAnchor={anchor} fontSize={fs} fontWeight={800} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
      {s.split("").map((ch, i) => {
        const place = s.length - 1 - i;
        return (
          <tspan key={i} fill={place <= 2 ? KOL[2 - place]!.kolor : P.text}>
            {ch}
          </tspan>
        );
      })}
    </text>
  );
}

/** Linijka zeszytu z kolorowymi kawałkami. */
const Linijka = ({ toks, x, y, fs, anchor = "start" }: { toks: Tok[]; x: number; y: number; fs: number; anchor?: "start" | "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fontSize={fs} fontWeight={600} fill={P.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
    {toks.map((t, i) => (
      <tspan key={i} fill={t.c ?? P.text}>
        {t.t}
      </tspan>
    ))}
  </text>
);
const dl = (toks: Tok[]) => toks.reduce((a, t) => a + t.t.length, 0);

/* ───────────────────────── dodawanie i odejmowanie ───────────────────────── */

function Kolumny({ tryb }: { tryb: "dodawanie" | "odejmowanie" }) {
  const scene = useScene();
  const odj = tryb === "odejmowanie";
  const a = Math.max(100, Math.min(999, Math.round(Number(useSceneValue("a", odj ? 524 : 148))) || 148));
  const bRaw = Math.max(100, Math.min(999, Math.round(Number(useSceneValue("b", odj ? 168 : 175))) || 175));
  const b = odj ? Math.min(bRaw, a) : bRaw;
  const sposob = String(useSceneValue("sposob", "oba")) === "odjemnik" ? "odjemnik" : "oba";
  const maxK = !odj ? 3 : sposob === "oba" ? 5 : 4;
  const k = Math.max(0, Math.min(maxK, Math.round(Number(useSceneValue("krok", 0)) || 0)));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 960);
  const narrow = W < 640;
  const anim = scene.motion > 0 ? MV : "";
  // przygaszanie elementów poza fokusem robi sam SvgPart (klasa is-dimmed) – tu bez drugiego przyciemnienia
  const dim = (_id: string) => 1;
  const op = odj ? "−" : "+";

  const A = czesci(a);
  const B = czesci(b);

  /* geometria */
  const LW = narrow ? W : Math.round(W * 0.56);
  const NL = narrow ? 70 : 92;
  const cw = (LW - NL - 2 * M) / 3;
  const colX = (c: number) => M + NL + c * cw;
  const chipW = cw - 10;
  const g = narrow
    ? { head: 22, yA: 34, yB: 88, ch: 44, line: 142, yR: 152, yF: 206, chF: 44 }
    : { head: 28, yA: 44, yB: 104, ch: 48, line: 162, yR: 174, yF: 250, chF: 52 };
  const fsChip = narrow ? 20 : 22;
  const fsNum = narrow ? 24 : 28;

  /* stan rzędów */
  const rozloz = k >= 1;
  const rzadGotowy = (c: number) => (!odj ? k >= 2 : sposob === "oba" ? k >= 2 + c : false);
  const wynikGotowy = !odj ? k >= 3 : sposob === "oba" ? k >= 5 : k >= 4;
  // odejmowanie po kawałku: ile części odjemnika już odjęto
  const zabrane = odj && sposob === "odjemnik" ? Math.max(0, k - 1) : 0;
  const aTeraz = a - B.slice(0, zabrane).reduce((s, x) => s + x, 0);

  type Cz = { v: string; col: string; warn?: boolean };
  const czastkowe: Cz[] = KOL.map((K, c) => {
    if (!odj) return { v: String(A[c]! + B[c]!), col: K.kolor };
    const d = A[c]! - B[c]!;
    if (d >= 0) return { v: String(d), col: K.kolor };
    return { v: `${B[c]! - A[c]!}?`, col: P.warn, warn: true };
  });
  const bledny = odj ? KOL.reduce((s, _, c) => s + Math.abs(A[c]! - B[c]!), 0) : 0;
  const maPulapke = odj && KOL.some((_, c) => A[c]! < B[c]!);
  const wynik = odj ? (sposob === "oba" && maPulapke ? bledny : a - b) : a + b;
  const wynikZly = odj && sposob === "oba" && maPulapke;

  /* zeszyt */
  const lines: Tok[][] = [];
  const kol = (c: number) => KOL[c]!.kolor;
  const rozkladLinia = (n: number, P3: number[]): Tok[] => [
    { t: `${n} = ` },
    ...P3.flatMap((v, c) => (v === 0 && c > 0 ? [] : [{ t: `${c > 0 ? " + " : ""}` }, { t: `${v}`, c: kol(c) }])),
  ];
  if (k === 0) lines.push([{ t: `${a} ${op} ${b} = ?`, c: P.muted }]);
  if (!odj) {
    if (k >= 1) lines.push(rozkladLinia(a, A), rozkladLinia(b, B));
    if (k >= 2) KOL.forEach((_, c) => lines.push([{ t: `${A[c]} + ${B[c]} = `, c: kol(c) }, { t: `${A[c]! + B[c]!}`, c: kol(c) }]));
    if (k >= 3)
      lines.push([
        ...czastkowe.flatMap((z, c) => [{ t: c ? " + " : "" }, { t: z.v, c: kol(c) }]),
        { t: " = " },
        { t: `${wynik}`, c: P.accent },
      ]);
  } else if (sposob === "oba") {
    if (k >= 1) lines.push(rozkladLinia(a, A), rozkladLinia(b, B));
    KOL.forEach((_, c) => {
      if (k < 2 + c) return;
      if (A[c]! >= B[c]!) lines.push([{ t: `${A[c]} − ${B[c]} = ${A[c]! - B[c]!}`, c: kol(c) }]);
      else lines.push([{ t: `${A[c]} − ${B[c]} = ?`, c: kol(c) }, { t: `  kusi: ${B[c]} − ${A[c]}`, c: P.warn }]);
    });
    if (k >= 5) {
      lines.push([{ t: `${czastkowe.map((z) => z.v.replace("?", "")).join(" + ")} = ${wynik}`, c: wynikZly ? P.warn : P.accent }, { t: wynikZly ? "  ✗" : "", c: P.warn }]);
      if (wynikZly) lines.push([{ t: `sprawdzenie: ${wynik} + ${b} = ${wynik + b} ≠ ${a}`, c: P.warn }]);
    }
  } else {
    if (k >= 1) lines.push(rozkladLinia(b, B));
    let cur = a;
    for (let c = 0; c < zabrane; c++) {
      if (B[c] === 0) continue;
      lines.push([{ t: `${cur} − ` }, { t: `${B[c]}`, c: kol(c) }, { t: ` = ${cur - B[c]!}` }]);
      cur -= B[c]!;
    }
    if (k >= 4) lines.push([{ t: `${a} − ${b} = ` }, { t: `${a - b}`, c: P.accent }]);
  }
  // w zeszycie mieści się ok. 7 linijek – starsze odpadają z góry
  const maxL = narrow ? 6 : 8;
  const shown = lines.slice(-maxL);

  /* przyciski */
  const buttons: Btn[] = [];
  if (k < maxK) buttons.push({ key: "dalej", label: "Dalej ▸", tone: "accent", on: () => scene.setValue("krok", k + 1) });
  if (k > 0) buttons.push({ key: "reset", label: "↺ od początku", tone: "muted", on: () => scene.setValue("krok", 0) });

  /* zeszyt – położenie */
  const Z = narrow
    ? { x: M, y: 262, w: W - 2 * M, h: H - 262 - 58, lh: 21, fs: 16, pad: 14, off: 8 }
    : { x: LW + 8, y: 18, w: W - LW - 8 - M, h: H - 18 - 72, lh: 36, fs: 19, pad: 18, off: 22 };
  // każda linijka ma własny rozmiar: długie (sprawdzenie) zmniejszają się same, krótkie zostają duże
  const zFs = (l: Tok[]) => fitFs("x".repeat(dl(l)), Z.w - 2 * Z.pad, Z.fs, 12);

  const chip = (key: string, x: number, y: number, w: number, h: number, v: string, col: string, opts: { op?: number; ty?: number; dash?: boolean; fs?: number } = {}) => (
    <g key={key} className={anim} style={{ transform: `translate(${x}px, ${y + (opts.ty ?? 0)}px)`, opacity: opts.op ?? 1 }}>
      <rect x={0} y={0} width={w} height={h} rx={9} fill={col} fillOpacity={0.22} stroke={col} strokeWidth={1.8} strokeDasharray={opts.dash ? "6 4" : undefined} />
      <text x={w / 2} y={h / 2 + (opts.fs ?? fsChip) * 0.36} textAnchor="middle" fontSize={opts.fs ?? fsChip} fontWeight={700} fill={P.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
        {v}
      </text>
    </g>
  );

  const rows: ReactNode[] = [];
  KOL.forEach((K, c) => {
    const x = colX(c) + 5;
    const out: ReactNode[] = [];
    // żetony liczby a (w odejmowaniu po kawałku liczba a się nie rozkłada)
    if (!(odj && sposob === "odjemnik"))
      out.push(chip(`a${c}`, rozloz ? x : M + NL * 0.3, g.yA, chipW, g.ch, String(A[c]), K.kolor, { op: rozloz ? (rzadGotowy(c) ? 0.5 : 1) : 0 }));
    // żetony liczby b
    const taken = odj && sposob === "odjemnik" && c < zabrane;
    out.push(
      chip(`b${c}`, rozloz ? x : M + NL * 0.3, taken ? g.yA : g.yB, chipW, g.ch, String(B[c]), K.kolor, {
        op: !rozloz ? 0 : taken ? 0 : rzadGotowy(c) ? 0.5 : 1,
      }),
    );
    // wynik w rzędzie
    if (!(odj && sposob === "odjemnik")) {
      const z = czastkowe[c]!;
      out.push(chip(`r${c}`, x, g.yR, chipW, g.ch, z.v, z.col, { op: rzadGotowy(c) ? 1 : 0, ty: rzadGotowy(c) ? 0 : -24, dash: z.warn }));
    }
    rows.push(
      <SvgPart key={K.id} id={K.id} anchor={[colX(c) + cw - 14, g.head - 6]}>
        <g opacity={dim(K.id)}>
          <text x={colX(c) + cw / 2} y={g.head} textAnchor="middle" fontSize={narrow ? 13 : 15} fontWeight={600} fill={K.kolor} fontFamily={FONT}>
            {K.nazwa}
          </text>
          <rect x={colX(c) + 2} y={g.head + 6} width={cw - 4} height={g.yR + g.ch - g.head} rx={10} fill={K.kolor} fillOpacity={0.035} />
          {out}
        </g>
      </SvgPart>,
    );
  });

  const lineShow = !odj ? k >= 2 : sposob === "oba" ? k >= 2 : false;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${a} ${op} ${b} – obliczenia pośrednie`}>
      <style>{STYLE}</style>

      {/* liczby po lewej */}
      <SvgPart id="liczby" anchor={[M + 10, g.yA - 4]}>
        <g opacity={dim("liczby")}>
          {odj && sposob === "odjemnik" ? (
            <>
              <Kolorowa n={a} x={M + NL - 10} y={g.yA + g.ch / 2 + fsNum * 0.36} fs={fsNum} />
              {chip("acala", colX(0) + 5, g.yA, 3 * cw - 10, g.ch, zabrane ? `${aTeraz}` : `${a}`, k >= 4 ? P.accent : P.x, { op: 1, fs: fsChip + 2 })}
            </>
          ) : (
            <Kolorowa n={a} x={M + NL - 10} y={g.yA + g.ch / 2 + fsNum * 0.36} fs={fsNum} />
          )}
          <text x={M} y={g.yB + g.ch / 2 + fsNum * 0.36} fontSize={fsNum} fontWeight={700} fill={P.muted} fontFamily={FONT}>
            {op}
          </text>
          <Kolorowa n={b} x={M + NL - 10} y={g.yB + g.ch / 2 + fsNum * 0.36} fs={fsNum} />
        </g>
      </SvgPart>

      {rows}

      {/* kreska i wyniki cząstkowe */}
      <SvgPart id="wyniki" anchor={[M + NL - 12, g.yR + g.ch / 2]}>
        <g opacity={lineShow ? dim("wyniki") : 0} className={anim}>
          <line x1={colX(0) + 4} x2={colX(2) + cw - 4} y1={g.line} y2={g.line} stroke={P.line} strokeWidth={2} />
          <text x={M + NL - 10} y={g.yR + g.ch / 2 + 8} textAnchor="end" fontSize={narrow ? 15 : 17} fill={P.muted} fontFamily={FONT}>
            w rzędach
          </text>
        </g>
      </SvgPart>

      {/* wynik */}
      <SvgPart id="wynik" anchor={[colX(2) + cw - 12, g.yF - 6]}>
        <g opacity={wynikGotowy && !(odj && sposob === "odjemnik") ? dim("wynik") : 0} className={anim}>
          <text x={M + NL - 10} y={g.yF + g.chF / 2 + 9} textAnchor="end" fontSize={fsNum} fontWeight={700} fill={P.muted} fontFamily={FONT}>
            =
          </text>
          {(() => {
            const txt = `${czastkowe.map((z) => z.v.replace("?", "")).join(" + ")} = ${wynik}`;
            const col = wynikZly ? P.warn : P.accent;
            const w = 3 * cw - 10;
            return chip("fin", colX(0) + 5, g.yF, w, g.chF, txt, col, { fs: fitFs(txt, w - 16, narrow ? 19 : 22, 13), dash: wynikZly });
          })()}
          {wynikZly && !narrow && (
            <text x={colX(0) + 5 + (3 * cw - 10) / 2} y={g.yF + g.chF + 22} textAnchor="middle" fontSize={narrow ? 14 : 16} fontWeight={600} fill={P.warn} fontFamily={FONT}>
              {`a naprawdę ${a} − ${b} = ${a - b}`}
            </text>
          )}
        </g>
      </SvgPart>

      {/* zeszyt */}
      <SvgPart id="zeszyt" anchor={[Z.x + Z.w - 14, Z.y + 14]}>
        <g opacity={dim("zeszyt")}>
          <rect x={Z.x} y={Z.y} width={Z.w} height={Z.h} rx={12} fill={P.text} fillOpacity={0.04} stroke={P.faint} strokeWidth={1.2} />
          {Array.from({ length: Math.floor((Z.h - Z.off - 8) / Z.lh) }, (_, i) => (
            <line key={i} x1={Z.x + 10} x2={Z.x + Z.w - 10} y1={Z.y + Z.off + (i + 1) * Z.lh + 6} y2={Z.y + Z.off + (i + 1) * Z.lh + 6} stroke={P.grid} strokeWidth={1} />
          ))}
          {!narrow && (
            <text x={Z.x + Z.pad} y={Z.y + 20} fontSize={13} fill={P.muted} fontFamily={FONT}>
              zeszyt
            </text>
          )}
          {shown.map((l, i) => (
            <g key={`${lines.length - shown.length + i}`} opacity={i === shown.length - 1 ? 1 : 0.88}>
              <Linijka toks={l} x={Z.x + Z.pad} y={Z.y + Z.off + (i + 1) * Z.lh} fs={zFs(l)} />
            </g>
          ))}
        </g>
      </SvgPart>

      <Przyciski buttons={buttons} cx={narrow ? W / 2 : LW / 2} y={H - 50} fs={narrow ? 17 : 16} />
    </SvgStage>
  );
}

/* ───────────────────────── waga ───────────────────────── */

interface Rownosc {
  L: string;
  Lv: number;
  R: string;
  Rv: number;
}

function Waga() {
  const scene = useScene();
  const a = Math.max(100, Math.min(999, Math.round(Number(useSceneValue("a", 148))) || 148));
  const b = Math.max(100, Math.min(999, Math.round(Number(useSceneValue("b", 175))) || 175));
  const minus = String(useSceneValue("dzialanie", "+")) === "-";
  const zapis = String(useSceneValue("zapis", "zly"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 360, 900);
  const narrow = W < 620;
  const op = minus ? "−" : "+";
  const f = (x: number, y: number) => (minus ? x - y : x + y);

  const parts = czesci(b).filter((x) => x > 0);
  const v: number[] = [a];
  parts.forEach((p) => v.push(f(v[v.length - 1]!, p)));
  const end = v[v.length - 1]!;
  const rest = (i: number) => parts.slice(i).reduce((s, x) => s + x, 0); // ile jeszcze zostało dodać od części i

  // wyrażenia w łańcuszku albo linijki
  const eqs: Rownosc[] = [];
  let chain: { t: string }[] | null = null;
  if (zapis === "linijki") {
    parts.forEach((p, i) => eqs.push({ L: `${v[i]} ${op} ${p}`, Lv: v[i + 1]!, R: `${v[i + 1]}`, Rv: v[i + 1]! }));
  } else {
    const ex: { t: string; val: number }[] =
      zapis === "ciag"
        ? [...parts.map((_, i) => ({ t: `${v[i]} ${op} ${rest(i)}`, val: end })), { t: `${end}`, val: end }]
        : [...parts.map((p, i) => ({ t: `${v[i]} ${op} ${p}`, val: v[i + 1]! })), { t: `${end}`, val: end }];
    for (let i = 0; i + 1 < ex.length; i++) eqs.push({ L: ex[i]!.t, Lv: ex[i]!.val, R: ex[i + 1]!.t, Rv: ex[i + 1]!.val });
    chain = ex;
  }
  const znak = Math.max(0, Math.min(eqs.length - 1, Math.round(Number(useSceneValue("znak", 0)) || 0)));
  const e = eqs[znak]!;
  const rowne = e.Lv === e.Rv;

  /* zapis u góry: tokeny z klikalnymi znakami „=” */
  const fs = narrow ? 21 : 26;
  const cwc = fs * 0.6;
  const btnW = 40;
  type Item = { kind: "ex"; t: string; w: number } | { kind: "eq"; i: number; w: number };
  const linie: Item[][] = [];
  if (chain) {
    const items: Item[] = [];
    chain.forEach((c, i) => {
      items.push({ kind: "ex", t: c.t, w: c.t.length * cwc });
      if (i < chain!.length - 1) items.push({ kind: "eq", i, w: btnW });
    });
    let cur: Item[] = [];
    let wcur = 0;
    const maxW = W - 2 * M;
    const gap = 8;
    items.forEach((it) => {
      if (cur.length && wcur + gap + it.w > maxW && it.kind === "ex") {
        linie.push(cur);
        cur = [];
        wcur = 0;
      }
      wcur += (cur.length ? gap : 0) + it.w;
      cur.push(it);
    });
    if (cur.length) linie.push(cur);
  } else {
    eqs.forEach((q, i) => linie.push([{ kind: "ex", t: q.L, w: q.L.length * cwc }, { kind: "eq", i, w: btnW }, { kind: "ex", t: q.R, w: q.R.length * cwc }]));
  }
  const lh = 48;
  const top = 18;
  const zapisH = linie.length * lh;

  const eqBtn = (i: number, x: number, y: number) => {
    const q = eqs[i]!;
    const on = i === znak;
    const ok = q.Lv === q.Rv;
    const col = on ? (ok ? P.accent : P.warn) : P.text;
    return (
      <g
        key={`eq${i}`}
        className="rr-btn"
        role="button"
        aria-label={`zważ znak równości numer ${i + 1}`}
        onClick={(ev) => {
          ev.stopPropagation();
          if (i !== znak) scene.setValue("znak", i);
        }}
      >
        <rect x={x} y={y} width={btnW} height={42} rx={10} fill={on ? col : P.text} fillOpacity={on ? 0.18 : 0.06} stroke={on ? col : P.faint} strokeWidth={on ? 2 : 1.2} />
        <text x={x + btnW / 2} y={y + 30} textAnchor="middle" fontSize={fs + 2} fontWeight={800} fill={col} fontFamily={FONT}>
          =
        </text>
      </g>
    );
  };

  /* waga */
  const cx = W / 2;
  const pivotY = top + zapisH + 40;
  const PW = narrow ? 150 : 170;
  const HB = Math.min(220, W / 2 - PW / 2 - 14);
  const SL = 88;
  const theta = rowne ? 0 : (e.Rv > e.Lv ? 1 : -1) * 9 * (Math.PI / 180);
  const [th = 0] = useTween([theta], 5, scene.motion > 0);
  const lx = cx - HB * Math.cos(th);
  const ly = pivotY - HB * Math.sin(th);
  const rx = cx + HB * Math.cos(th);
  const ry = pivotY + HB * Math.sin(th);
  const baseY = pivotY + SL + 70;

  const pan = (px: number, py: number, label: string, val: number, id: "lewa" | "prawa") => {
    const tfs = fitFs(label, PW - 12, narrow ? 21 : 23, 15);
    return (
      <SvgPart id={id} anchor={[id === "lewa" ? px - PW / 2 + 10 : px + PW / 2 - 10, py + 28]}>
        <path d={`M${px},${py - SL} L${px - PW / 2 + 10},${py} M${px},${py - SL} L${px + PW / 2 - 10},${py}`} stroke={P.faint} strokeWidth={1.6} fill="none" />
        <g>
          <rect x={px - PW / 2 + 8} y={py - 50} width={PW - 16} height={44} rx={9} fill={P.y} fillOpacity={0.2} stroke={P.y} strokeWidth={1.8} />
          <text x={px} y={py - 21} textAnchor="middle" fontSize={tfs} fontWeight={700} fill={P.text} fontFamily={FONT}>
            {label}
          </text>
          <path d={`M${px - PW / 2},${py} L${px + PW / 2},${py} L${px + PW / 2 - 14},${py + 12} L${px - PW / 2 + 14},${py + 12} Z`} fill="rgba(242,241,248,0.14)" stroke={P.line} strokeWidth={2} strokeLinejoin="round" />
          <text x={px} y={py + 36} textAnchor="middle" fontSize={narrow ? 17 : 18} fontWeight={700} fill={P.muted} fontFamily={FONT}>
            {`to ${val}`}
          </text>
        </g>
      </SvgPart>
    );
  };

  const werdykt = rowne ? `${e.Lv} = ${e.Rv} – ten znak mówi prawdę` : `${e.Lv} ≠ ${e.Rv} – ten znak kłamie!`;
  const tytul = zapis === "linijki" ? "każdy krok w osobnej linijce" : zapis === "ciag" ? "ciąg równości" : "łańcuszek Kacpra";

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Waga: ${e.L} i ${e.R}`}>
      <style>{STYLE}</style>
      <SvgPart id="zapis" anchor={[W - M - 10, top + 6]}>
        <g>
          <text x={M} y={top + 2} fontSize={13} fill={P.muted} fontFamily={FONT}>
            {tytul}
          </text>
          {linie.map((ln, r) => {
            const gap = 8;
            const tot = ln.reduce((s, it) => s + it.w, 0) + gap * (ln.length - 1);
            let x = (W - tot) / 2;
            const y = top + 10 + r * lh;
            return (
              <g key={r}>
                {ln.map((it, j) => {
                  const x0 = x;
                  x += it.w + gap;
                  if (it.kind === "eq") return eqBtn(it.i, x0, y);
                  return (
                    <text key={j} x={x0 + it.w / 2} y={y + 30} textAnchor="middle" fontSize={fs} fontWeight={700} fill={P.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
                      {it.t}
                    </text>
                  );
                })}
              </g>
            );
          })}
        </g>
      </SvgPart>

      {/* statyw */}
      <path d={`M${cx},${pivotY} L${cx},${baseY}`} stroke={P.line} strokeWidth={6} strokeLinecap="round" />
      <path d={`M${cx - 50},${baseY + 6} Q${cx},${baseY - 14} ${cx + 50},${baseY + 6} Z`} fill="rgba(242,241,248,0.16)" stroke={P.line} strokeWidth={2} />

      {pan(lx, ly + SL, e.L, e.Lv, "lewa")}
      {pan(rx, ry + SL, e.R, e.Rv, "prawa")}

      <SvgPart id="belka" anchor={[cx + 34, pivotY - 24]}>
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={P.text} strokeWidth={7} strokeLinecap="round" />
        <line x1={cx} y1={pivotY} x2={cx - 46 * Math.sin(th)} y2={pivotY + 46 * Math.cos(th)} stroke={rowne ? P.accent : P.warn} strokeWidth={3} strokeLinecap="round" />
        <circle cx={cx} cy={pivotY} r={8} fill="#0b0a1c" stroke={P.text} strokeWidth={3} />
      </SvgPart>

      <SvgPart id="werdykt" anchor={[W - M - 10, H - 40]}>
        <text x={W / 2} y={H - 34} textAnchor="middle" fontSize={fitFs(werdykt, W - 2 * M, narrow ? 19 : 22, 14)} fontWeight={700} fill={rowne ? P.accent : P.warn} fontFamily={FONT}>
          {werdykt}
        </text>
        <text x={W / 2} y={H - 10} textAnchor="middle" fontSize={15} fill={P.muted} fontFamily={FONT}>
          kliknij znak =, żeby go zważyć
        </text>
      </SvgPart>
    </SvgStage>
  );
}

export default function RozkladNaRzedy() {
  const tryb = String(useSceneValue("tryb", "dodawanie"));
  if (tryb === "waga") return <Waga />;
  return <Kolumny tryb={tryb === "odejmowanie" ? "odejmowanie" : "dodawanie"} />;
}
