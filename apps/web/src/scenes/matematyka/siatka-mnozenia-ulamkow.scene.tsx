/**
 * Siatka mnożenia ułamków (SVG): podwójnie zakratkowany prostokąt, ułamek liczby i potęgi ułamka.
 *
 * Tryb „iloczyn”: kwadrat 1 × 1 (albo kilka kwadratów, gdy ułamek jest większy od 1). Najpierw tniemy go PIONOWO
 * na b pasków i zamalowujemy a z nich (a/b – błękit), potem POZIOMO na d pasów i bierzemy c z nich (c/d – fiolet).
 * Podwójnie zamalowane kratki (akcent) to iloczyn: kratek wybranych jest a·c, a w całym kwadracie b·d.
 * `pulapka`: przy liczbach mieszanych zaznacza dwa boczne paski, które gubi „osobne mnożenie całości i ułamków”.
 * Tryb „liczby”: ten sam prostokąt z b pionowymi paskami, a w nim n elementów (np. 120 zł) – a/b z n.
 * Tryb „potega”: kwadrat 1 × 1 i (a/b)^k – na zmianę tniemy pionowo i poziomo; przerywane ramki pokazują
 * poprzednie potęgi, więc widać, że potęga ułamka właściwego maleje: (1/2)² = 1/4, (1/2)³ = 1/8.
 *
 * Elementy (id → YAML `parts`): "calosc", "kolumny", "wiersze", "iloczyn", "zapis", "pulapka" (iloczyn),
 * "elementy", "czesc" (liczby), "potega", "poprzednia" (potega); "calosc" i "zapis" we wszystkich trybach.
 * Stan / kontrolki: tryb ("iloczyn" | "liczby" | "potega"), a, b, c, d, etap (0–3: paski → cięcia → drugi ułamek →
 * liczenie), pierwszy ("poziom" – zapis c/d · a/b jak w lekcji, "pion" – a/b · c/d), pulapka,
 * n i jednostka (tryb liczby), k (wykładnik w trybie potega; podstawą jest a/b).
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, sup, useElementSize, viewWidth } from "./plansza";
import { SIATKA_CSS, Siatka, Wzor, clampInt, fontScale, kratek, mieszana, odm, type Fr, type Tok } from "./wspolny-mianownik-wspolne";

const H = 460;

/** Wynik iloczynu: l/m, a jeśli da się prościej – „= postać nieskracalna / liczba mieszana”. */
function wynik(l: number, m: number, color = P.accent): Tok[] {
  const out: Tok[] = [{ l, m, color }];
  const s = mieszana(l, m);
  if (s.m !== m || s.c) out.push("=", { ...s, color } as Fr);
  return out;
}

type St = Record<string, unknown>;
/** Wartość ze stanu sceny (zwykła funkcja – tryby rysujemy funkcjami, nie komponentami). */
const get = <T,>(st: St, key: string, fallback: T): T => (st[key] ?? fallback) as T;

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

export default function SiatkaMnozeniaUlamkow() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "iloczyn"));
  const st = scene.state;
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const sel = scene.active ?? scene.focus;

  const f = fontScale(size, W, H);
  const wide = W >= 680;
  const fs = f(wide ? 26 : 24);
  const capFs = f(14);
  const textH = fs * 1.9 + 3 * capFs * 1.45 + 6;
  const fig: Box = wide ? { x: 16, y: 20, w: W * 0.56 - 16, h: H - 40 } : { x: 14, y: 16, w: W - 28, h: H - 16 - textH - 8 };
  const txt: Box = wide ? { x: W * 0.58, y: 60, w: W * 0.42 - 16, h: H - 120 } : { x: 14, y: H - textH, w: W - 28, h: textH - 6 };

  let body: { fig: ReactNode; lines: Tok[][]; captions: { t: string; color?: string }[] };
  if (tryb === "liczby") body = Liczby({ fig, sel, st, f });
  else if (tryb === "potega") body = Potega({ fig, sel, st, f });
  else body = Iloczyn({ fig, sel, st, f });

  // wzór: na szerokim płótnie linie jedna pod drugą, na wąskim – w jednym wierszu (zmniejszony, gdy trzeba)
  const lines = wide ? body.lines : [body.lines.flat()];
  const lineH = fs * 2.3;
  const y0 = wide ? txt.y + fs * 1.2 : txt.y + fs * 1.05;
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Siatka mnożenia ułamków">
      <style>{SIATKA_CSS}</style>
      {body.fig}
      <SvgPart id="zapis" anchor={[txt.x + 8, txt.y - 4]}>
        <rect x={txt.x} y={txt.y - 10} width={txt.w} height={txt.h} fill="transparent" />
        {lines.map((l, i) => (
          <Wzor key={i} x={wide ? txt.x : W / 2} anchor={wide ? "start" : "middle"} y={y0 + i * lineH} tokens={l} fs={fs} maxW={txt.w} />
        ))}
        {body.captions.map((c, i) => (
          <text
            key={i}
            x={wide ? txt.x : W / 2}
            y={y0 + (lines.length - 1) * lineH + fs * 1.6 + i * capFs * 1.45}
            textAnchor={wide ? "start" : "middle"}
            fontSize={capFs}
            fill={c.color ?? P.muted}
            fontFamily={FONT}
          >
            {c.t}
          </text>
        ))}
      </SvgPart>
    </SvgStage>
  );
}

/* ───────────────────────── wspólne: kwadraty jednostkowe ───────────────────────── */

/** Grube linie między kwadratami 1 × 1 (gdy ułamek jest większy od 1). */
function Jednostki({ x, y, U, nx, ny }: { x: number; y: number; U: number; nx: number; ny: number }) {
  const out: ReactNode[] = [];
  for (let i = 1; i < nx; i++) out.push(<line key={`x${i}`} x1={x + i * U} x2={x + i * U} y1={y} y2={y + ny * U} />);
  for (let j = 1; j < ny; j++) out.push(<line key={`y${j}`} x1={x} x2={x + nx * U} y1={y + j * U} y2={y + j * U} />);
  return (
    <g stroke={P.text} strokeOpacity={0.9} strokeWidth={4} pointerEvents="none">
      {out}
    </g>
  );
}

/** Klamra z ułamkiem nad górną krawędzią (poziomo) albo przy lewej (pionowo). */
function Klamra({ x, y, len, vertical, fr, color, fs }: { x: number; y: number; len: number; vertical?: boolean; fr: Fr; color: string; fs: number }) {
  if (len <= 0) return null;
  const t = 7;
  const d = vertical ? `M${x + t},${y} L${x},${y} L${x},${y + len} L${x + t},${y + len}` : `M${x},${y + t} L${x},${y} L${x + len},${y} L${x + len},${y + t}`;
  return (
    <g pointerEvents="none">
      <path d={d} fill="none" stroke={color} strokeWidth={2.5} />
      {vertical ? <Wzor x={x - 8} y={y + len / 2 + fs * 0.32} anchor="end" tokens={[{ ...fr, color }]} fs={fs} /> : <Wzor x={x + len / 2} y={y - fs * 0.55} tokens={[{ ...fr, color }]} fs={fs} />}
    </g>
  );
}

/* ───────────────────────── iloczyn ───────────────────────── */

function Iloczyn({ fig, sel, st, f }: { fig: Box; sel: string | null; st: St; f: (px: number) => number }) {
  const b = clampInt(get(st, "b", 4), 1, 12);
  const a = clampInt(get(st, "a", 3), 0, 3 * b);
  const d = clampInt(get(st, "d", 3), 1, 12);
  const c = clampInt(get(st, "c", 2), 0, 2 * d);
  const etap = clampInt(get(st, "etap", 3), 0, 3);
  const pierwszy = String(get(st, "pierwszy", "poziom"));
  const pulapka = !!get(st, "pulapka", false);

  const nx = Math.max(1, Math.ceil(a / b));
  const ny = Math.max(1, Math.ceil(c / d));
  const kfs = f(18);
  const mL = kfs * 2.2 + 14; // miejsce na klamrę z lewej
  const mT = kfs * 2.5 + 8; // i u góry
  const U = Math.min((fig.w - mL - 8) / nx, (fig.h - mT - 8) / ny);
  const gw = nx * U;
  const gh = ny * U;
  const gx = fig.x + mL + (fig.w - mL - 8 - gw) / 2;
  const gy = fig.y + mT + (fig.h - mT - 8 - gh) / 2;
  const cols = nx * b;
  const rows = etap >= 1 ? ny * d : ny;
  const cw = gw / cols;
  const rhgt = gh / (ny * d);
  const drugi = etap >= 2;
  const ile = a * c;

  const fill = (ci: number, ri: number) => {
    const inC = ci < a;
    const inR = drugi && ri < c;
    if (inC && inR) return P.accent;
    if (inC) return P.x;
    if (inR) return P.y;
    return null;
  };
  const op = (ci: number, ri: number) => (ci < a && drugi && ri < c ? 0.88 : ci < a ? 0.55 : 0.4);

  /* zapis */
  const A: Fr = { l: a, m: b, color: P.x };
  const C: Fr = { l: c, m: d, color: P.y };
  const para: Tok[] = pierwszy === "pion" ? [A, "·", C] : [C, "·", A];
  const srodek: Fr = pierwszy === "pion" ? { l: `${a}·${c}`, m: `${b}·${d}` } : { l: `${c}·${a}`, m: `${d}·${b}` };
  let lines: Tok[][];
  let captions: { t: string; color?: string }[];
  const kratekCalosc = b * d;
  if (etap === 0) {
    lines = [[A]];
    captions = [{ t: `${b} ${odm(b, "pionowy pasek", "pionowe paski", "pionowych pasków")}, zamalowane: ${a}` }];
  } else if (etap === 1) {
    lines = [[A]];
    captions = [{ t: `poziome cięcia: ${d} ${odm(d, "pas", "pasy", "pasów")} w każdej całości` }, { t: `jedna całość = ${b} · ${d} = ${kratek(kratekCalosc)}` }];
  } else if (etap === 2) {
    lines = [[...para, "=", "?"]];
    captions = [{ t: `bierzemy ${c} z ${d} pasów – tylko w zamalowanej części` }];
  } else {
    lines = [
      [...para, "="],
      [srodek, "=", ...wynik(ile, kratekCalosc)],
    ];
    captions = [
      { t: `podwójnie zamalowane: ${a} · ${c} = ${kratek(ile)}`, color: P.accent },
      { t: `jedna całość: ${b} · ${d} = ${kratek(kratekCalosc)}` },
    ];
  }

  // pułapka: dwa boczne paski między „całość · całość” i „ułamek · ułamek”
  const wC = Math.floor(a / b);
  const hC = Math.floor(c / d);
  const showPul = pulapka && etap >= 2 && a % b && c % d && wC > 0 && hC > 0;
  if (showPul) captions = [...captions, { t: "osobne mnożenie gubi dwa boczne paski!", color: P.warn }];

  const figure = (
    <g>
      <SvgPart id="calosc" anchor={[gx + gw - 6, gy + gh - 6]}>
        <Siatka
          x={gx}
          y={gy}
          w={gw}
          h={gh}
          cols={cols}
          rows={rows}
          rowStep={etap >= 1 ? 999 : 1}
          animKey={rows}
          fill={fill}
          fillOpacity={op}
          numer={etap >= 3 && ile <= 48 ? (ci, ri) => (ci < a && ri < c ? ri * a + ci + 1 : null) : undefined}
        />
        <Jednostki x={gx} y={gy} U={U} nx={nx} ny={ny} />
      </SvgPart>
      <SvgPart id="kolumny" anchor={[gx + (a * cw) / 2, gy - mT + 8]}>
        <rect x={gx} y={gy - mT + 4} width={a * cw} height={mT - 8} fill="transparent" />
        <Klamra x={gx} y={gy - 10} len={a * cw} fr={{ l: a, m: b }} color={P.x} fs={kfs} />
      </SvgPart>
      <SvgPart id="wiersze" anchor={[gx - mL + 14, gy - 4]}>
        {drugi && (
          <>
            <rect x={gx - mL + 4} y={gy} width={mL - 8} height={c * rhgt} fill="transparent" />
            <Klamra x={gx - 10} y={gy} len={c * rhgt} vertical fr={{ l: c, m: d }} color={P.y} fs={kfs} />
          </>
        )}
      </SvgPart>
      <SvgPart id="iloczyn" anchor={[gx + a * cw - 4, gy + c * rhgt - 4]}>
        {drugi && <rect x={gx} y={gy} width={a * cw} height={c * rhgt} fill="transparent" stroke={etap >= 3 || sel === "iloczyn" ? P.accent : "none"} strokeWidth={3.5} />}
      </SvgPart>
      <SvgPart id="pulapka" anchor={[gx + wC * U + 6, gy + 6]}>
        {showPul ? (
          <g>
            <rect x={gx + wC * U} y={gy} width={a * cw - wC * U} height={hC * U} fill={P.warn} fillOpacity={0.32} stroke={P.warn} strokeWidth={2.5} strokeDasharray="6 4" />
            <rect x={gx} y={gy + hC * U} width={wC * U} height={c * rhgt - hC * U} fill={P.warn} fillOpacity={0.32} stroke={P.warn} strokeWidth={2.5} strokeDasharray="6 4" />
          </g>
        ) : null}
      </SvgPart>
    </g>
  );
  return { fig: figure, lines, captions };
}

/* ───────────────────────── ułamek liczby ───────────────────────── */

function Liczby({ fig, st, f }: { fig: Box; sel: string | null; st: St; f: (px: number) => number }) {
  const b = clampInt(get(st, "b", 3), 1, 12);
  const a = clampInt(get(st, "a", 2), 0, b);
  const n = clampInt(get(st, "n", 12), 1, 180);
  const jedn = String(get(st, "jednostka", "") ?? "");
  const etap = clampInt(get(st, "etap", 3), 0, 3);
  const dzieli = n % b === 0;
  const g = Math.floor(n / b);
  const res = a * g;
  const u = jedn ? ` ${jedn}` : "";

  const gw = fig.w - 12;
  const lf = f(16);
  const gh = Math.min(fig.h - lf * 2.7, gw * 0.72);
  const gx = fig.x + (fig.w - gw) / 2;
  const gy = fig.y + 6;
  const colW = gw / b;
  // elementy w każdej kolumnie: siatka sc × sr
  const per = dzieli ? g : Math.ceil(n / b);
  const sc = Math.max(1, Math.round(Math.sqrt((per * colW) / gh)));
  const sr = Math.ceil(per / sc);
  const cell = Math.min(colW / sc, gh / sr);
  const r = Math.max(2.5, cell * 0.36);
  const dots: ReactNode[] = [];
  let k = 0;
  for (let col = 0; col < b; col++) {
    const ox = gx + col * colW + (colW - sc * cell) / 2;
    const oy = gy + (gh - sr * cell) / 2;
    for (let i = 0; i < per && k < n; i++, k++) {
      const on = etap >= 2 && col < a;
      dots.push(
        <circle
          key={k}
          cx={ox + ((i % sc) + 0.5) * cell}
          cy={oy + (Math.floor(i / sc) + 0.5) * cell}
          r={r}
          fill={on ? P.accent : etap >= 1 ? P.muted : P.dim}
          fillOpacity={on ? 1 : 0.85}
          stroke="#0b0a17"
          strokeWidth={Math.min(2, r * 0.25)}
        />,
      );
    }
  }

  let lines: Tok[][];
  let captions: { t: string; color?: string }[];
  if (!dzieli && etap >= 1) {
    lines = [[{ l: a, m: b, color: P.x }, "z", n]];
    captions = [{ t: `${n} nie dzieli się przez ${b} na równe części`, color: P.warn }];
  } else if (etap === 0) {
    lines = [[`${n}${u}`]];
    captions = [{ t: "to jest całość" }];
  } else if (etap === 1) {
    lines = [[{ l: 1, m: b, color: P.x }, "z", n, "=", `${n} : ${b}`, "=", `${g}${u}`]];
    captions = [{ t: `dzielimy całość na ${b} ${odm(b, "część", "równe części", "równych części")}` }];
  } else if (etap === 2) {
    lines = [[{ l: a, m: b, color: P.x }, "z", n, "=", `${a} · ${g}`, "=", { t: `${res}${u}`, color: P.accent }]];
    captions = [{ t: `bierzemy ${a} ${odm(a, "taką część", "takie części", "takich części")}` }];
  } else {
    lines = [
      [{ l: a, m: b, color: P.x }, "·", n, "="],
      [{ l: `${a}·${n}`, m: b }, "=", { t: `${res}${u}`, color: P.accent }],
    ];
    captions = [{ t: "„z” zamieniamy na mnożenie", color: P.accent }];
  }

  const figure = (
    <g>
      <SvgPart id="calosc" anchor={[gx + gw - 6, gy + gh - 6]}>
        <Siatka x={gx} y={gy} w={gw} h={gh} cols={etap >= 1 ? b : 1} rows={1} colStep={999} animKey={etap >= 1 ? 1 : 0} newColor={P.line} fill={(c) => (etap >= 2 && c < a ? P.x : null)} fillOpacity={() => 0.3} />
      </SvgPart>
      <SvgPart id="elementy" anchor={[gx + 8, gy + 8]}>
        <g pointerEvents="none">{dots}</g>
      </SvgPart>
      <SvgPart id="czesc" anchor={[gx + colW / 2, gy + gh + 4]}>
        {etap >= 1 && dzieli && (
          <g>
            <rect x={gx} y={gy + gh + 4} width={colW} height={lf * 1.6} fill="transparent" />
            <Wzor x={gx + colW / 2} y={gy + gh + lf * 1.3} tokens={[`${g}`]} fs={lf} color={P.x} />
          </g>
        )}
      </SvgPart>
    </g>
  );
  return { fig: figure, lines, captions };
}

/* ───────────────────────── potęga ułamka ───────────────────────── */

function Potega({ fig, sel, st, f }: { fig: Box; sel: string | null; st: St; f: (px: number) => number }) {
  const b = clampInt(get(st, "b", 2), 1, 6);
  const a = clampInt(get(st, "a", 1), 1, 2 * b);
  const k = clampInt(get(st, "k", 2), 1, 4);
  const reg = (j: number) => {
    const cwj = Math.ceil(j / 2);
    const chj = Math.floor(j / 2);
    return { wl: a ** cwj, wm: b ** cwj, hl: a ** chj, hm: b ** chj };
  };
  const R = reg(k);
  const nx = Math.max(1, Math.ceil(R.wl / R.wm));
  const ny = Math.max(1, Math.ceil(R.hl / R.hm));
  let NX = nx;
  let NY = ny;
  for (let j = 1; j < k; j++) {
    const q = reg(j);
    NX = Math.max(NX, Math.ceil(q.wl / q.wm));
    NY = Math.max(NY, Math.ceil(q.hl / q.hm));
  }
  const U = Math.min((fig.w - 12) / NX, (fig.h - 12) / NY);
  const gx = fig.x + (fig.w - NX * U) / 2;
  const gy = fig.y + (fig.h - NY * U) / 2;
  const cols = NX * R.wm;
  const rows = NY * R.hm;
  const P1 = reg(k - 1);
  const odd = k % 2 === 1;
  const inReg = (q: ReturnType<typeof reg>, ci: number, ri: number) => (ci + 0.5) / cols < q.wl / q.wm / NX && (ri + 0.5) / rows < q.hl / q.hm / NY;

  const val = { l: a ** k, m: b ** k };
  const base: Fr = { l: a, m: b, color: P.x };
  const potTok = (j: number, color = P.text): Tok[] => [{ t: "(", scale: 1.7, color }, { ...base }, { t: ")", scale: 1.7, color }, { t: sup(j), dy: -0.5, scale: 1.25, weight: 700, color }];
  const lines: Tok[][] = [
    [...potTok(k), "="],
    [...Array.from({ length: k }, (_, i) => (i ? ["·", { ...base }] : [{ ...base }])).flat() as Tok[], "=", { ...val, color: P.accent }],
  ];
  const wlasciwy = a < b;
  const captions: { t: string; color?: string }[] = [];
  if (k > 1) {
    const prev = { l: a ** (k - 1), m: b ** (k - 1) };
    captions.push({ t: `${odd ? "pionowo" : "poziomo"}: ${a === 1 ? (b === 2 ? "połowa" : `1/${b}`) : `${a}/${b}`} z ${prev.l}/${prev.m}` });
    captions.push(
      wlasciwy
        ? { t: `${val.l}/${val.m} < ${prev.l}/${prev.m} – potęga maleje`, color: P.accent }
        : a === b
          ? { t: "1 do każdej potęgi to 1" }
          : { t: `${val.l}/${val.m} > ${prev.l}/${prev.m} – potęga rośnie`, color: P.accent },
    );
  } else captions.push({ t: "pierwsze cięcie: pionowo" });

  const outlines: ReactNode[] = [];
  for (let j = 1; j < k; j++) {
    const q = reg(j);
    const w = (q.wl / q.wm) * U;
    const h = (q.hl / q.hm) * U;
    outlines.push(
      <g key={j} opacity={j === k - 1 ? 1 : 0.6}>
        <rect x={gx} y={gy} width={w} height={h} fill="none" stroke={P.x} strokeWidth={j === k - 1 ? 3 : 2} strokeDasharray="7 5" />
        {a < b && <Wzor x={gx + w - 8} y={gy + h - 10} anchor="end" tokens={[{ l: a ** j, m: b ** j, color: P.x }]} fs={Math.max(f(13), Math.min(f(18), Math.min(w, h) * 0.2))} />}
      </g>,
    );
  }
  const cw = (R.wl / R.wm) * U;
  const chh = (R.hl / R.hm) * U;
  const figure = (
    <g>
      <SvgPart id="calosc" anchor={[gx + NX * U - 8, gy + NY * U - 8]}>
        <Siatka
          x={gx}
          y={gy}
          w={NX * U}
          h={NY * U}
          cols={cols}
          rows={rows}
          colStep={odd ? b : 1}
          rowStep={odd ? 1 : b}
          animKey={k}
          fill={(ci, ri) => (inReg(R, ci, ri) ? P.accent : k > 1 && inReg(P1, ci, ri) ? P.x : null)}
          fillOpacity={(ci, ri) => (inReg(R, ci, ri) ? 0.88 : 0.28)}
        />
        <Jednostki x={gx} y={gy} U={U} nx={NX} ny={NY} />
      </SvgPart>
      <SvgPart id="poprzednia" anchor={[gx + (P1.wl / P1.wm) * U - 6, gy + 8]}>
        <g pointerEvents="none">{outlines}</g>
      </SvgPart>
      <SvgPart id="potega" anchor={[gx + cw / 2, gy + chh / 2]}>
        <rect x={gx} y={gy} width={cw} height={chh} fill="transparent" stroke={sel === "potega" ? P.accent : "none"} strokeWidth={3.5} />
        {Math.min(cw, chh) > 46 && <Wzor x={gx + cw / 2} y={gy + chh / 2 + 12} tokens={[{ ...val, color: "#0b0a17" }]} fs={Math.min(30, Math.min(cw, chh) * 0.3)} />}
      </SvgPart>
    </g>
  );
  return { fig: figure, lines, captions };
}
