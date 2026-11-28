/**
 * Wspólny mianownik – dwa prostokąty i wspólne kratki (SVG).
 *
 * Tryb „porownaj”: dwa jednakowe prostokąty. Pierwszy ułamek (l1/m1) tniemy PIONOWO na m1 pasków (błękit),
 * drugi (l2/m2) POZIOMO na m2 pasów (fiolet). Kawałki mają różną wielkość, więc nie da się ich policzyć razem.
 * Dokładamy cięcia (przerywane linie): w pierwszym każdy pasek tniemy poziomo na k1 części, w drugim każdy pas
 * pionowo na k2 części – i oba prostokąty mają tyle samo równych kratek (wspólny mianownik N = m1·k1 = m2·k2).
 * `ciecia` = 1: najmniejszy wspólny mianownik (NWW), `ciecia` = 2: wszystkie cięcia drugiego (N = m1·m2, kratki
 * w obu prostokątach są identyczne). Teraz kratki da się porównać (paski pod spodem), dodać albo odjąć (prostokąt wyniku).
 *
 * Tryb „rozszerz”: jeden ułamek l1/m1 (pionowe paski) i mnożnik k – każdą część tniemy poziomo na k kawałków
 * (rozszerzanie), a zmniejszając k, zdejmujemy cięcia (skracanie). Zamalowana część się nie zmienia.
 *
 * Elementy (id → YAML `parts`): "pierwszy", "drugi", "kratka", "znak", "wynik" (tryb porownaj),
 * "ulamek", "nowe-ciecia", "zapis" (tryb rozszerz).
 * Stan / kontrolki: tryb ("porownaj" | "rozszerz"), l1, m1, l2, m2, ciecia (0 | 1 | 2),
 * dzialanie ("porownaj" | "dodaj" | "odejmij"), k (mnożnik w trybie rozszerz).
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { SIATKA_CSS, Siatka, Wzor, clampInt, fontScale, kratek, mieszana, nww, odm, type Tok } from "./wspolny-mianownik-wspolne";

const H = 460;
const PAD = 16;

/** Wynik do podpisu: ułamek o mianowniku N, a jeśli da się prościej – „= postać nieskracalna / liczba mieszana”. */
function wynikTok(l: number, N: number, color: string): Tok[] {
  const out: Tok[] = [{ l, m: N, color }];
  const s = mieszana(l, N);
  if (s.m !== N || s.c) out.push("=", { ...s, color });
  return out;
}

export default function WspolnyMianownik() {
  const scene = useScene();
  const tryb = String(useSceneValue("tryb", "porownaj"));
  const m1 = clampInt(useSceneValue("m1", 3), 1, 12);
  const l1 = clampInt(useSceneValue("l1", 2), 0, m1);
  const m2 = clampInt(useSceneValue("m2", 4), 1, 12);
  const l2 = clampInt(useSceneValue("l2", 3), 0, m2);
  const ciecia = clampInt(useSceneValue("ciecia", 0), 0, 2);
  const dzialanie = String(useSceneValue("dzialanie", "porownaj"));
  const k = clampInt(useSceneValue("k", 2), 1, 8);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 400, 900);
  const sel = scene.active ?? scene.focus;
  const f = fontScale(size, W, H);

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={tryb === "rozszerz" ? `Ułamek ${l1}/${m1} rozszerzony przez ${k}` : `Ułamki ${l1}/${m1} i ${l2}/${m2} na wspólnych kratkach`}
    >
      <style>{SIATKA_CSS}</style>
      {tryb === "rozszerz" ? <Rozszerz W={W} l={l1} m={m1} k={k} sel={sel} f={f} /> : <Porownaj {...{ W, l1, m1, l2, m2, ciecia, dzialanie, sel, f }} />}
    </SvgStage>
  );
}

/* ───────────────────────── porównywanie, dodawanie, odejmowanie ───────────────────────── */

function Porownaj({
  W,
  l1,
  m1,
  l2,
  m2,
  ciecia,
  dzialanie,
  sel,
  f,
}: {
  f: (px: number) => number;
  W: number;
  l1: number;
  m1: number;
  l2: number;
  m2: number;
  ciecia: number;
  dzialanie: string;
  sel: string | null;
}) {
  const N = ciecia === 0 ? 0 : ciecia === 1 ? nww(m1, m2) : m1 * m2;
  const k1 = N ? N / m1 : 1; // na ile kawałków tniemy każdy pionowy pasek pierwszego
  const k2 = N ? N / m2 : 1; // na ile kawałków tniemy każdy poziomy pas drugiego
  const a = l1 * k1; // zamalowane kratki pierwszego
  const b = l2 * k2; // zamalowane kratki drugiego
  const rw = Math.min((W - 3 * PAD) / 2, 290);
  const rh = Math.min(rw * 0.66, 150);
  const y0 = 22;
  const xA = W / 2 - PAD / 2 - rw;
  const xB = W / 2 + PAD / 2;
  const fs = f(23);
  const capFs = f(14);
  const yl = y0 + rh + fs * 1.75;
  const yc = yl + fs * 0.6 + capFs * 1.15;

  const labA: Tok[] = N ? [{ l: l1, m: m1, color: P.x }, "=", { l: a, m: N, color: P.x }] : [{ l: l1, m: m1, color: P.x }];
  const labB: Tok[] = N ? [{ l: l2, m: m2, color: P.y }, "=", { l: b, m: N, color: P.y }] : [{ l: l2, m: m2, color: P.y }];
  const znak = !N ? "?" : a < b ? "<" : a > b ? ">" : "=";
  const longCap = capFs * 0.55 * 24 < rw; // czy zmieści się dłuższy podpis
  const capA = N
    ? k1 > 1 && longCap
      ? `każdy pasek na ${k1} → ${kratek(N)}`
      : kratek(N)
    : `${m1} ${longCap ? odm(m1, "pionowy pasek", "pionowe paski", "pionowych pasków") : odm(m1, "pasek", "paski", "pasków")}`;
  const capB = N
    ? k2 > 1 && longCap
      ? `każdy pas na ${k2} → ${kratek(N)}`
      : kratek(N)
    : `${m2} ${longCap ? odm(m2, "poziomy pas", "poziome pasy", "poziomych pasów") : odm(m2, "pas", "pasy", "pasów")}`;

  // „kratka”: jedna wspólna kratka w obu prostokątach (ta sama wielkość)
  const cellA = { w: rw / m1, h: rh / k1 };
  const cellB = { w: rw / k2, h: rh / m2 };
  const showCell = N > 0 && sel === "kratka";

  /* ── rząd wyniku ── */
  const y2 = yc + capFs * 0.9;
  const tfs = f(15);
  let wynik: ReactNode = null;
  if (!N) {
    wynik = (
      <text x={W / 2} y={y2 + 50} textAnchor="middle" fontSize={tfs} fill={P.warn} fontFamily={FONT}>
        <tspan x={W / 2}>Kawałki mają różną wielkość –</tspan>
        <tspan x={W / 2} dy={tfs * 1.35}>
          najpierw dołóż cięcia,
        </tspan>
        <tspan x={W / 2} dy={tfs * 1.35}>
          żeby kratki były równe.
        </tspan>
      </text>
    );
  } else if (dzialanie === "porownaj") {
    // dwa paski po N równych kratek: od razu widać, gdzie zamalowanych jest więcej
    const sw = Math.min(W - 2 * PAD - f(34), 2 * rw + PAD);
    const sx = (W - sw) / 2 - f(17);
    const sh = Math.max(26, f(22));
    const rows = [
      { n: a, col: P.x },
      { n: b, col: P.y },
    ];
    wynik = (
      <g>
        {rows.map((r, i) => (
          <g key={i}>
            <Siatka x={sx} y={y2 + 14 + i * (sh + 12)} w={sw} h={sh} cols={N} rows={1} rx={4} fill={(c) => (c < r.n ? r.col : null)} fillOpacity={() => 0.75} outline={P.faint} outlineWidth={1.5} />
            <text x={sx + sw + 12} y={y2 + 14 + i * (sh + 12) + sh * 0.72} fontSize={f(17)} fontWeight={700} fill={r.col} fontFamily={FONT}>
              {r.n}
            </text>
          </g>
        ))}
        <text x={W / 2} y={y2 + 14 + 2 * (sh + 12) + tfs * 1.6} textAnchor="middle" fontSize={tfs} fill={P.muted} fontFamily={FONT}>
          {a === b ? `tyle samo kratek: ${a} = ${b}` : `${kratek(Math.max(a, b))} to więcej niż ${Math.min(a, b)}`}
        </text>
      </g>
    );
  } else {
    const suma = dzialanie === "dodaj";
    const total = suma ? a + b : a;
    const nRect = Math.max(1, Math.ceil(total / N));
    const lab: Tok[] = suma
      ? [{ l: a, m: N, color: P.x }, "+", { l: b, m: N, color: P.y }, "=", ...wynikTok(a + b, N, P.accent)]
      : a >= b
        ? [{ l: a, m: N, color: P.x }, "−", { l: b, m: N, color: P.y }, "=", ...wynikTok(a - b, N, P.accent)]
        : [];
    const yLab = H - 22;
    const h2 = Math.min(rh * 0.8, yLab - fs * 1.7 - y2 - 8);
    const w2 = Math.min((h2 * rw) / rh, (W - 2 * PAD - (nRect - 1) * PAD) / nRect);
    const x2 = (W - nRect * w2 - (nRect - 1) * PAD) / 2;
    const idx = (c: number, r: number) => c * k1 + r; // kolejność: kolumnami, z góry na dół
    wynik = (
      <g>
        {Array.from({ length: nRect }, (_, j) => (
          <Siatka
            key={j}
            x={x2 + j * (w2 + PAD)}
            y={y2 + 8}
            w={w2}
            h={h2}
            cols={m1}
            rows={k1}
            rowStep={k1}
            newColor={P.faint}
            fill={(c, r) => {
              const i = idx(c, r) + j * N;
              if (i < a) return suma || i < a - b ? P.x : P.y;
              if (suma && i < a + b) return P.y;
              return null;
            }}
            fillOpacity={(c, r) => {
              const i = idx(c, r) + j * N;
              return !suma && i >= a - b && i < a ? 0.16 : 0.7;
            }}
          />
        ))}
        {!suma &&
          a >= b &&
          Array.from({ length: b }, (_, q) => {
            const i = a - b + q;
            const j = Math.floor(i / N);
            const li = i - j * N;
            const cx = x2 + j * (w2 + PAD) + Math.floor(li / k1) * (w2 / m1);
            const cy = y2 + 8 + (li % k1) * (h2 / k1);
            const ins = Math.min(w2 / m1, h2 / k1) * 0.18;
            return <line key={`x${q}`} x1={cx + ins} y1={cy + h2 / k1 - ins} x2={cx + w2 / m1 - ins} y2={cy + ins} stroke={P.y} strokeWidth={2.5} strokeLinecap="round" />;
          })}
        {lab.length ? (
          <Wzor x={W / 2} y={yLab} tokens={lab} fs={fs} maxW={W - 2 * PAD} />
        ) : (
          <text x={W / 2} y={yLab - 10} textAnchor="middle" fontSize={tfs} fill={P.warn} fontFamily={FONT}>
            Pierwszy ułamek jest mniejszy – zamień kolejność.
          </text>
        )}
      </g>
    );
  }

  return (
    <g>
      <SvgPart id="pierwszy" anchor={[xA + 4, y0 + 4]}>
        <Siatka
          x={xA}
          y={y0}
          w={rw}
          h={rh}
          cols={m1}
          rows={k1}
          rowStep={k1}
          animKey={`${k1}`}
          fill={(c) => (c < l1 ? P.x : null)}
        />
        <Wzor x={xA + rw / 2} y={yl} tokens={labA} fs={fs} maxW={rw} />
        <text x={xA + rw / 2} y={yc} textAnchor="middle" fontSize={capFs} fill={P.muted} fontFamily={FONT}>
          {capA}
        </text>
      </SvgPart>

      <SvgPart id="drugi" anchor={[xB + rw - 4, y0 + 4]}>
        <Siatka
          x={xB}
          y={y0}
          w={rw}
          h={rh}
          cols={k2}
          rows={m2}
          colStep={k2}
          animKey={`${k2}`}
          fill={(_, r) => (r < l2 ? P.y : null)}
        />
        <Wzor x={xB + rw / 2} y={yl} tokens={labB} fs={fs} maxW={rw} />
        <text x={xB + rw / 2} y={yc} textAnchor="middle" fontSize={capFs} fill={P.muted} fontFamily={FONT}>
          {capB}
        </text>
      </SvgPart>

      <SvgPart id="kratka" anchor={[xA + Math.min(cellA.w, 40) / 2, y0 + rh + 14]}>
        <rect x={xA} y={y0} width={N ? cellA.w : 0} height={N ? cellA.h : 0} fill="transparent" />
        {showCell && (
          <g fill="none" stroke={P.accent} strokeWidth={3.5}>
            <rect x={xA} y={y0} width={cellA.w} height={cellA.h} />
            <rect x={xB} y={y0} width={cellB.w} height={cellB.h} />
          </g>
        )}
      </SvgPart>

      <SvgPart id="znak" anchor={[W / 2, yl - 46]}>
        <text x={W / 2} y={yl - 2} textAnchor="middle" fontSize={dzialanie === "porownaj" || !N ? f(28) : 0} fontWeight={700} fill={N ? P.accent : P.dim} fontFamily={FONT}>
          {znak}
        </text>
      </SvgPart>

      <SvgPart id="wynik" anchor={[PAD + 10, y2 + 14]}>
        <rect x={0} y={y2} width={W} height={H - y2} fill="transparent" />
        {wynik}
      </SvgPart>
    </g>
  );
}

/* ───────────────────────── rozszerzanie i skracanie ───────────────────────── */

function Rozszerz({ W, l, m, k, sel, f }: { W: number; l: number; m: number; k: number; sel: string | null; f: (px: number) => number }) {
  const fs = f(26);
  const cf = f(14);
  const rw = Math.min(W - 2 * PAD, 440);
  const rh = Math.min(rw * 0.56, H - 26 - fs * 2.2 - cf * 4.6);
  const x0 = (W - rw) / 2;
  const y0 = 26;
  const yF = y0 + rh + fs * 1.75;
  const tokens: Tok[] =
    k === 1
      ? [{ l, m, color: P.x }]
      : [
          { l, m, color: P.x },
          "=",
          { l: `${l}·${k}`, m: `${m}·${k}`, color: P.text },
          "=",
          { l: l * k, m: m * k, color: P.accent },
        ];
  return (
    <g>
      <SvgPart id="ulamek" anchor={[x0 + 4, y0 + 4]}>
        <Siatka x={x0} y={y0} w={rw} h={rh} cols={m} rows={k} rowStep={k} animKey={k} fill={(c) => (c < l ? P.x : null)} numer={(c, r) => (c < l && l * k <= 48 ? r * l + c + 1 : null)} />
      </SvgPart>
      <SvgPart id="nowe-ciecia" anchor={[x0 + rw - 4, y0 + rh / Math.max(k, 2)]}>
        {Array.from({ length: k - 1 }, (_, i) => (
          <line key={i} x1={x0} x2={x0 + rw} y1={y0 + ((i + 1) * rh) / k} y2={y0 + ((i + 1) * rh) / k} stroke="transparent" strokeWidth={12} />
        ))}
        {sel === "nowe-ciecia" &&
          Array.from({ length: k - 1 }, (_, i) => (
            <line key={`h${i}`} x1={x0} x2={x0 + rw} y1={y0 + ((i + 1) * rh) / k} y2={y0 + ((i + 1) * rh) / k} stroke={P.accent} strokeWidth={3} />
          ))}
      </SvgPart>
      <SvgPart id="zapis" anchor={[W / 2 - 120, yF - 50]}>
        <Wzor x={W / 2} y={yF} tokens={tokens} fs={fs} maxW={W - 2 * PAD} />
        <text x={W / 2} y={yF + fs * 0.6 + cf * 1.3} textAnchor="middle" fontSize={cf} fill={P.muted} fontFamily={FONT}>
          {k === 1 ? `${m} części, zamalowane: ${l}` : `każda z ${m} części pocięta na ${k}`}
        </text>
        {k > 1 && (
          <text x={W / 2} y={yF + fs * 0.6 + cf * 2.7} textAnchor="middle" fontSize={cf} fill={P.muted} fontFamily={FONT}>
            {`razem ${kratek(m * k)}, zamalowane: ${l * k}`}
          </text>
        )}
        <text x={W / 2} y={yF + fs * 0.6 + cf * 4.2} textAnchor="middle" fontSize={cf} fill={P.accent} fontFamily={FONT}>
          {k === 1 ? "dołóż cięcia suwakiem" : "zamalowana część się nie zmieniła"}
        </text>
      </SvgPart>
    </g>
  );
}
