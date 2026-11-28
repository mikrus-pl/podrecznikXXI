/**
 * Nalewanie kubków – dzielenie przez ułamek jako mieszczenie (SVG).
 *
 * Z dzbanków (każdy mieści 1 litr) rozlewamy sok do kubków o pojemności kl/km litra, kubek po kubku.
 * Licznik pokazuje, ile kubków napełniono – to wynik dzielenia, np. 2 : 1/3 = 6, 2 : 2/3 = 3.
 * `porcje`: sok w dzbankach podzielony na części po 1/km litra (ponumerowane). Widać, że w 2 litrach jest 2 · 3 = 6
 * trzecich, a kubek po 2/3 zabiera po dwie – więc kubków jest 6 : 2 = 3, czyli 2 · 3/2. Dzielenie przez ułamek
 * = mnożenie przez odwrotność. `odwrotnosc`: ile kubków mieści się w 1 litrze – to odwrotność pojemności kubka,
 * a iloczyn obu liczb to 1.
 * Pojemność na rysunku = pole (kubek 1/3 l ma trzy razy mniejsze pole niż wnętrze dzbanka).
 *
 * Elementy (id → YAML `parts`): "dzbanek", "kubki", "porcje", "licznik", "zapis", "wyjasnienie", "odwrotnosc".
 * Stan / kontrolki: dzbanek (ile litrów soku: "2", "1", "3/4"…), kubek (pojemność: "1/3", "2/3", "1/4"…),
 * nalane (ile kubków nalać – scena nalewa po kolei; przyciski „Nalej” i „Od nowa” zmieniają tę wartość),
 * porcje (pokaż części po 1/km litra), odwrotnosc (pokaż parę liczb odwrotnych).
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { Wzor, clampInt, fontScale, mieszana, parseFr, skroc, useLinear, type Fr, type Tok } from "./wspolny-mianownik-wspolne";

const H = 460;
const PAD = 16;
const SOK = P.accent;
const NAZWY: Record<number, string> = { 2: "połówek", 3: "trzecich", 4: "czwartych", 5: "piątych", 6: "szóstych", 8: "ósmych" };

function kubkow(n: number) {
  if (n === 1) return "kubek";
  const d = n % 10;
  const dd = n % 100;
  return d >= 2 && d <= 4 && !(dd >= 12 && dd <= 14) ? "kubki" : "kubków";
}

/** Liczba jako element wzoru: całkowita → napis, inaczej ułamek (z całościami). */
function liczbaTok(l: number, m: number, color?: string): Tok {
  const s = mieszana(l, m);
  if (s.l === 0) return color ? { t: String(s.c ?? 0), color } : String(s.c ?? 0);
  return { ...s, c: s.c || undefined, color } as Fr;
}

export default function NalewanieKubkow() {
  const scene = useScene();
  const [dl, dm] = parseFr(useSceneValue("dzbanek", "2"), [2, 1]);
  const [kl, km] = parseFr(useSceneValue("kubek", "1/3"), [1, 3]);
  const porcje = !!useSceneValue("porcje", false);
  const odwr = !!useSceneValue("odwrotnosc", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const f = fontScale(size, W, H);

  const D = dl / dm; // litry soku
  const c = kl / km; // pojemność kubka
  const exact = skroc(dl * km, dm * kl); // D : c
  const nCups = Math.max(1, Math.ceil(D / c - 1e-9));
  const nalane = clampInt(useSceneValue("nalane", 0), 0, nCups);
  const vT = Math.min(nalane * c, D);
  const v = useLinear(vT, Math.max(0.5, c * 1.8), scene.motion > 0);
  const full = Math.floor(v / c + 1e-6);
  const done = v >= D - 1e-6;

  /* ── rozmiary: dzbanki u góry z lewej, kubki w rzędzie niżej ── */
  const nJ = Math.max(1, Math.ceil(D - 1e-9));
  const jh0 = 150;
  const jw0 = 70;
  const cupW0 = jw0 * Math.min(1.25, 1.15 * Math.sqrt(c));
  const cupH0 = (c * jh0 * jw0) / cupW0;
  const gap = 14;
  const availW = W - 2 * PAD;
  const rowMax = Math.min(116, H - 26 - 150 - 34 - 2 * f(16) * 2.05 - 20);
  const pick = (rowsN: number) => {
    const per = Math.ceil(nCups / rowsN);
    const sw = (availW - gap * (per - 1)) / (per * cupW0);
    const sh = (rowMax / rowsN - (rowsN > 1 ? 8 : 0)) / cupH0;
    return { rowsN, per, s: Math.min(1.35, sw, sh) };
  };
  const l1 = pick(1);
  const l2 = pick(2);
  const lay = l2.s > l1.s * 1.25 ? l2 : l1;
  const sJ = Math.min(1, (W * 0.44) / (nJ * (jw0 + 34)));
  const jw = jw0 * sJ;
  const jh = jh0 * sJ;
  const cupW = cupW0 * lay.s;
  const cupH = cupH0 * lay.s;
  const jy = 26 + (jh0 - jh); // górna krawędź wnętrza dzbanka
  const jBottom = jy + jh;
  const jx = (j: number) => PAD + 10 + j * (jw + 34 * sJ);
  const btnY = 166 + f(22) * 0.7; // przyciski pod wzorem, z prawej strony dzbanków
  const cupsTop = Math.max(jBottom + 34, btnY + f(28) + 12);
  const rowH = rowMax / lay.rowsN;
  const cupPos = (i: number) => {
    const row = Math.floor(i / lay.per);
    const inRow = Math.min(lay.per, nCups - row * lay.per);
    const rowW = inRow * cupW + (inRow - 1) * gap;
    const col = i - row * lay.per;
    return { x: (W - rowW) / 2 + col * (cupW + gap), bottom: cupsTop + (row + 1) * rowH - 4 };
  };

  /* ── dzbanki ── */
  const jugs: ReactNode[] = [];
  const portions: ReactNode[] = [];
  const totalPortions = Math.floor(D * km + 1e-9);
  for (let j = 0; j < nJ; j++) {
    const end = Math.min(j + 1, D);
    const content = Math.max(0, end - Math.max(j, v));
    const x = jx(j);
    jugs.push(
      <g key={j}>
        {/* ucho */}
        <path d={`M${x + jw},${jy + jh * 0.2} C${x + jw + 30 * sJ},${jy + jh * 0.2} ${x + jw + 30 * sJ},${jy + jh * 0.7} ${x + jw},${jy + jh * 0.7}`} fill="none" stroke={P.line} strokeWidth={5 * sJ + 1} strokeOpacity={0.6} />
        <rect x={x} y={jy} width={jw} height={jh} rx={10 * sJ} fill="rgba(242,241,248,0.05)" />
        {content > 0 && <rect x={x + 2} y={jBottom - content * jh} width={jw - 4} height={content * jh - 2} rx={6 * sJ} fill={SOK} fillOpacity={0.72} />}
        <rect x={x} y={jy} width={jw} height={jh} rx={10 * sJ} fill="none" stroke={P.line} strokeWidth={2.5} />
        {/* podziałka co 1/km litra */}
        {Array.from({ length: km - 1 }, (_, i) => (
          <line key={i} x1={x} x2={x + jw * 0.28} y1={jBottom - ((i + 1) / km) * jh} y2={jBottom - ((i + 1) / km) * jh} stroke={P.x} strokeWidth={2.5} />
        ))}
        <text x={x + jw / 2} y={jy - 8} textAnchor="middle" fontSize={f(12)} fill={P.muted} fontFamily={FONT}>
          1 l
        </text>
      </g>,
    );
    if (porcje) {
      // części po 1/km litra w tym dzbanku; numerujemy w kolejności nalewania (od góry)
      for (let p = Math.ceil(j * km - 1e-9); p < totalPortions && p / km < end - 1e-9; p++) {
        const t0 = p / km;
        const t1 = (p + 1) / km;
        if (t1 > end + 1e-9 || t0 < v - 1e-6) continue; // już wylane albo niepełne
        const yTop = jBottom - (end - t0) * jh;
        const yBot = jBottom - (end - t1) * jh;
        portions.push(
          <g key={`p${p}`}>
            <line x1={x + 2} x2={x + jw - 2} y1={yBot} y2={yBot} stroke="#0b0a17" strokeOpacity={0.6} strokeWidth={2} />
            {jh / km > 18 && (
              <text x={x + jw / 2} y={(yTop + yBot) / 2 + 6} textAnchor="middle" fontSize={Math.min(18, (jh / km) * 0.55)} fontWeight={700} fill="#0b0a17" fontFamily={FONT}>
                {p + 1}
              </text>
            )}
          </g>,
        );
      }
    }
  }

  /* ── kubki ── */
  const cups: ReactNode[] = [];
  for (let i = 0; i < nCups; i++) {
    const { x, bottom } = cupPos(i);
    const cap = Math.min(c, D - i * c); // ostatni kubek może dostać tylko resztę
    const f = Math.max(0, Math.min(cap, v - i * c)) / c;
    const top = bottom - cupH;
    const isFull = f >= 1 - 1e-6;
    cups.push(
      <g key={i}>
        <path d={`M${x},${top} L${x + cupW * 0.08},${bottom} L${x + cupW * 0.92},${bottom} L${x + cupW},${top} Z`} fill="rgba(242,241,248,0.05)" />
        {f > 0 && (
          <clipPath id={`nk-c${i}`}>
            <path d={`M${x},${top} L${x + cupW * 0.08},${bottom} L${x + cupW * 0.92},${bottom} L${x + cupW},${top} Z`} />
          </clipPath>
        )}
        {f > 0 && <rect x={x} y={bottom - f * cupH} width={cupW} height={f * cupH} fill={SOK} fillOpacity={0.72} clipPath={`url(#nk-c${i})`} />}
        {porcje &&
          kl > 1 &&
          Array.from({ length: kl - 1 }, (_, q) => (
            <line key={q} x1={x + cupW * 0.05} x2={x + cupW * 0.95} y1={bottom - ((q + 1) / kl) * cupH} y2={bottom - ((q + 1) / kl) * cupH} stroke={f * kl > q + 1 ? "#0b0a17" : P.faint} strokeOpacity={0.6} strokeWidth={1.6} />
          ))}
        {porcje &&
          Array.from({ length: kl }, (_, q) => {
            const pn = i * kl + q + 1;
            const filled = f * kl >= q + 1 - 1e-6;
            const hh = cupH / kl;
            return filled && hh > 16 ? (
              <text key={`n${q}`} x={x + cupW / 2} y={bottom - (q + 0.5) * hh + 6} textAnchor="middle" fontSize={Math.min(17, hh * 0.55)} fontWeight={700} fill="#0b0a17" fontFamily={FONT}>
                {pn}
              </text>
            ) : null;
          })}
        <path d={`M${x},${top} L${x + cupW * 0.08},${bottom} L${x + cupW * 0.92},${bottom} L${x + cupW},${top}`} fill="none" stroke={isFull ? P.accent : P.line} strokeWidth={isFull ? 3 : 2.2} strokeLinejoin="round" />
      </g>,
    );
  }

  /* ── licznik, przyciski, wzory ── */
  const rx = jx(nJ - 1) + jw + 44 * sJ + 6;
  const rCx = (rx + W - PAD) / 2;
  const rW = W - PAD - rx;
  const resTok = liczbaTok(exact[0], exact[1], P.accent);
  const Dtok = liczbaTok(dl, dm);
  const Ctok: Fr = { l: kl, m: km };
  const part = done && exact[1] !== 1;
  const licznik = `${full} ${kubkow(full)}`;
  const glowny: Tok[] = done ? [Dtok, ":", Ctok, "=", resTok] : [Dtok, ":", Ctok, "=", "?"];

  const exp: Tok[][] = [];
  if (porcje) {
    const [pl, pm] = skroc(dl * km, dm);
    exp.push([Dtok, "·", km, "=", liczbaTok(pl, pm), { t: ` ${NAZWY[km] ?? `części po 1/${km}`} litra`, color: P.muted, weight: 500 }]);
    if (kl > 1) exp.push([liczbaTok(pl, pm), ":", kl, "=", Dtok, "·", { l: km, m: kl, color: P.x }, "=", resTok]);
    else exp.push([Dtok, ":", Ctok, "=", Dtok, "·", { t: String(km), color: P.x }, "=", resTok]);
  }
  const odw: Tok[] = [{ l: kl, m: km }, "·", { l: km, m: kl, color: P.x }, "=", { t: "1", color: P.accent }, { t: "  – liczby odwrotne", color: P.muted, weight: 500 }];

  const bh = f(28);
  const btn = (label: string, x: number, y: number, w: number, onClick: () => void, on: boolean) => (
    <g role="button" tabIndex={0} style={{ cursor: on ? "pointer" : "default" }} opacity={on ? 1 : 0.4} onClick={(e) => { e.stopPropagation(); if (on) onClick(); }} onKeyDown={(e) => { if ((e.key === "Enter" || e.key === " ") && on) { e.preventDefault(); onClick(); } }}>
      <rect x={x} y={y} width={w} height={bh} rx={bh / 2} fill="rgba(242,241,248,0.06)" stroke={on ? P.accent : P.faint} strokeWidth={1.8} />
      <text x={x + w / 2} y={y + bh / 2 + bfs * 0.36} textAnchor="middle" fontSize={bfs} fontWeight={600} fill={on ? P.text : P.muted} fontFamily={FONT}>
        {label}
      </text>
    </g>
  );
  const bw = Math.min(120, (rW - 10) / 2);
  const bfs = Math.min(f(14), bw / 4.4);
  const expY = cupsTop + rowMax + 34;
  const efs = f(16);
  const LH = efs * 2.05;

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Rozlewanie ${dl}/${dm} l soku do kubków po ${kl}/${km} l: napełniono ${full}`}>
      <SvgPart id="dzbanek" anchor={[jx(0) + 4, jy + 6]}>
        {jugs}
      </SvgPart>
      <SvgPart id="porcje" anchor={[jx(0) + jw * 0.3, jBottom - jh / km]}>
        <rect x={jx(0)} y={jBottom - jh / km - 6} width={jw * 0.3} height={12} fill="transparent" />
        <g pointerEvents="none">{portions}</g>
      </SvgPart>
      <SvgPart id="kubki" anchor={[cupPos(0).x + 6, cupPos(0).bottom - cupH - 4]}>
        {cups}
      </SvgPart>
      <SvgPart id="licznik" anchor={[rx + 4, 40]}>
        <rect x={rx} y={20} width={rW} height={96} fill="transparent" />
        <text x={rCx} y={46} textAnchor="middle" fontSize={f(13)} fill={P.muted} fontFamily={FONT}>
          napełnione:
        </text>
        <text x={rCx} y={46 + f(22) * 1.2} textAnchor="middle" fontSize={Math.min(f(22), rW / 4.6)} fontWeight={700} fill={P.accent} fontFamily={FONT}>
          {licznik}
        </text>
        {part && (
          <text x={rCx} y={46 + f(22) * 1.2 + f(13) * 1.3} textAnchor="middle" fontSize={f(13)} fill={P.accent} fontFamily={FONT}>
            i część kubka
          </text>
        )}
      </SvgPart>
      <SvgPart id="zapis" anchor={[rx + 4, 128]}>
        <rect x={rx} y={118} width={rW} height={56} fill="transparent" />
        <Wzor x={rCx} y={160} tokens={glowny} fs={f(22)} maxW={rW} />
      </SvgPart>
      {btn("Nalej ▸", rCx - bw - 5, btnY, bw, () => scene.setValue("nalane", Math.min(nCups, nalane + 1)), nalane < nCups)}
      {btn("Od nowa", rCx + 5, btnY, bw, () => scene.setValue("nalane", 0), nalane > 0)}
      <SvgPart id="wyjasnienie" anchor={[PAD + 4, expY - 26]}>
        <rect x={PAD} y={expY - 30} width={W - 2 * PAD} height={exp.length * LH} fill="transparent" />
        {exp.map((l, i) => (
          <Wzor key={i} x={W / 2} y={expY + i * LH} tokens={l} fs={efs} maxW={W - 2 * PAD} />
        ))}
      </SvgPart>
      <SvgPart id="odwrotnosc" anchor={[PAD + 4, expY + exp.length * LH - 26]}>
        {odwr && (
          <>
            <rect x={PAD} y={expY + exp.length * LH - 30} width={W - 2 * PAD} height={LH} fill="transparent" />
            <Wzor x={W / 2} y={expY + exp.length * LH} tokens={odw} fs={efs} maxW={W - 2 * PAD} />
          </>
        )}
      </SvgPart>
    </SvgStage>
  );
}
