/**
 * Siatka 10 × 10 procentów (SVG, kl. V).
 *
 * Kwadrat to całość: 100 jednakowych kratek, jedna kratka = 1%. Suwak procentu zamalowuje kratki, a obok
 * ten sam obszar zapisany na trzy sposoby: 25% = 25/100 = 1/4 = 0,25. Gdy włączone są „części”, kratki
 * zamalowują się całymi częściami ułamka skróconego (50% – dwie połowy po 5 wierszy, 25% – ćwiartka 5 × 5,
 * 10% – jeden wiersz, 5% – pół wiersza), a grube linie dzielą całość na tyle równych części, ile ma mianownik.
 * Kliknięcie kratki ustawia procent (kratki liczone wierszami od lewego górnego rogu).
 *
 * Elementy (id → YAML `parts`): siatka, zamalowane, kratka, czesci, zapis.
 * Stan: p (procent 0–100, liczba całkowita), czesci (true – zamalowanie i linie według ułamka skróconego;
 *   false – kratka po kratce, wierszami).
 */
import { useEffect, useRef } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";

const H = 440;
const nwd = (a: number, b: number): number => (b ? nwd(b, a % b) : Math.abs(a));

/** kształt jednej części całości podzielonej na b równych części: [wysokość, szerokość] w kratkach */
const KSZTALT: Record<number, [number, number]> = {
  1: [10, 10],
  2: [5, 10],
  4: [5, 5],
  5: [2, 10],
  10: [1, 10],
  20: [1, 5],
  25: [2, 2],
  50: [1, 2],
  100: [1, 1],
};

/** Kolejność kratek: najpierw cała pierwsza część, potem druga… (części ułożone wierszami). */
function kolejnosc(b: number): number[] {
  const [ph, pw] = KSZTALT[b] ?? [1, 1];
  const out: number[] = [];
  for (let R = 0; R < 10; R += ph)
    for (let C = 0; C < 10; C += pw)
      for (let r = R; r < R + ph; r++) for (let c = C; c < C + pw; c++) out.push(r * 10 + c);
  return out;
}

/** 1 kratka, 2–4 kratki, 5 kratek (12–14 kratek). */
export function kratek(n: number) {
  if (n === 1) return "kratka";
  const d = n % 10;
  const dd = n % 100;
  return d >= 2 && d <= 4 && !(dd >= 12 && dd <= 14) ? "kratki" : "kratek";
}

type Tok = { s: string; c?: string } | { n: string; d: string; c?: string };

/** Zapis w jednej linii z ułamkami piętrowymi; `y` = wysokość kreski ułamkowej. */
function Zapis({ toks, cx, y, fs: fs0, maxW }: { toks: Tok[]; cx: number; y: number; fs: number; maxW: number }) {
  const width = (t: Tok, fs: number) => ("n" in t ? Math.max(t.n.length, t.d.length) * fs * 0.6 + fs * 0.55 : t.s.length * fs * 0.64 + fs * 0.4);
  let fs = fs0;
  const total0 = toks.reduce((a, t) => a + width(t, fs), 0);
  if (total0 > maxW) fs = (fs * maxW) / total0;
  const total = toks.reduce((a, t) => a + width(t, fs), 0);
  let x = cx - total / 2;
  return (
    <g fontFamily={FONT} fontWeight={700}>
      {toks.map((t, i) => {
        const w = width(t, fs);
        const mid = x + w / 2;
        x += w;
        if ("n" in t) {
          const ff = fs * 0.86;
          const lw = Math.max(t.n.length, t.d.length) * ff * 0.62 + 6;
          return (
            <g key={i} fill={t.c ?? P.text}>
              <text x={mid} y={y - ff * 0.22} textAnchor="middle" fontSize={ff}>
                {t.n}
              </text>
              <line x1={mid - lw / 2} x2={mid + lw / 2} y1={y} y2={y} stroke={t.c ?? P.text} strokeWidth={2.2} />
              <text x={mid} y={y + ff * 0.98} textAnchor="middle" fontSize={ff}>
                {t.d}
              </text>
            </g>
          );
        }
        return (
          <text key={i} x={mid} y={y + fs * 0.36} textAnchor="middle" fontSize={fs} fill={t.c ?? P.text}>
            {t.s}
          </text>
        );
      })}
    </g>
  );
}

export default function SetkaProcentow() {
  const scene = useScene();
  const p = Math.round(Math.min(100, Math.max(0, Number(useSceneValue("p", 25)) || 0)));
  const czesci = !!useSceneValue("czesci", true);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 460, 940);
  const wide = W >= 780;
  const sel = scene.active ?? scene.focus;

  const g = p > 0 ? nwd(p, 100) : 100;
  const a = p / g;
  const b = 100 / g;
  const order = czesci && p > 0 ? kolejnosc(b) : kolejnosc(100);
  const rank = new Map<number, number>();
  order.forEach((cell, i) => rank.set(cell, i));

  // opóźnienie zamalowywania: nowe kratki wskakują po kolei od poprzedniego stanu
  const prev = useRef(p);
  const prevP = prev.current;
  useEffect(() => {
    prev.current = p;
  }, [p]);

  /* ── układ ── */
  const S = wide ? H - 60 : Math.min(W - 40, H - 140);
  const gx = wide ? 34 : (W - S) / 2;
  const gy = wide ? 30 : 16;
  const cs = S / 10;
  const panelCx = wide ? (gx + S + W) / 2 : W / 2;
  const panelW = wide ? W - (gx + S) - 50 : W - 30;

  /* ── zapis ── */
  const toks: Tok[] = [{ s: `${p}%`, c: P.accent }, { s: "=" }, { n: String(p), d: "100" }];
  if (p === 0) toks.push({ s: "=" }, { s: "0" });
  else if (b === 1) toks.push({ s: "=" }, { s: "1" });
  else {
    if (g > 1) toks.push({ s: "=" }, { n: String(a), d: String(b), c: P.x });
    toks.push({ s: "=" }, { s: liczba(p / 100, 2), c: P.y });
  }
  const opis1 = `${p} ${kratek(p)} ze 100`;
  const opis2 = czesci && b > 1 && b < 100 && p > 0 ? `${a} z ${b} równych części` : p === 100 ? "cały kwadrat" : "";

  const opisN = opis2 ? `${opis1} · ${opis2}` : opis1;
  const lastCell = p > 0 ? order[p - 1]! : 0;
  const showKratka = sel === "kratka" || p === 1;
  const [ph, pw] = KSZTALT[b] ?? [1, 1];

  const setP = (cell: number) => scene.setValue("p", cell + 1);

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Siatka 10 na 10: zamalowano ${p} kratek ze 100, czyli ${p}%`}>
      <style>{`
        .sp-cell { transition: fill-opacity .22s ease; }
        @media (prefers-reduced-motion: reduce) { .sp-cell { transition: none; } }
      `}</style>

      {/* całość: 100 kratek */}
      <SvgPart id="siatka" anchor={[gx + S - 4, gy - 2]}>
        <rect x={gx} y={gy} width={S} height={S} rx={6} fill="rgba(242,241,248,0.04)" stroke={P.line} strokeWidth={2.5} />
        {Array.from({ length: 9 }, (_, i) => (
          <g key={i} stroke={P.faint} strokeWidth={1}>
            <line x1={gx + (i + 1) * cs} x2={gx + (i + 1) * cs} y1={gy} y2={gy + S} />
            <line x1={gx} x2={gx + S} y1={gy + (i + 1) * cs} y2={gy + (i + 1) * cs} />
          </g>
        ))}
      </SvgPart>

      {/* zamalowane kratki (klik = ustaw procent) */}
      <SvgPart id="zamalowane" anchor={[gx + 6, gy + 6]}>
        {Array.from({ length: 100 }, (_, cell) => {
          const r = Math.floor(cell / 10);
          const c = cell % 10;
          const i = rank.get(cell) ?? cell;
          const on = i < p;
          const delay = scene.motion > 0 ? (on ? Math.max(0, i - prevP) : Math.max(0, prevP - 1 - i)) * 6 : 0;
          return (
            <rect
              key={cell}
              className="sp-cell"
              x={gx + c * cs + 1.5}
              y={gy + r * cs + 1.5}
              width={cs - 3}
              height={cs - 3}
              rx={2.5}
              fill={P.accent}
              style={{ fillOpacity: on ? 0.82 : 0.0001, transitionDelay: `${Math.min(delay, 500)}ms`, cursor: "pointer" }}
              onClick={(e) => {
                e.stopPropagation();
                setP(cell);
              }}
            />
          );
        })}
      </SvgPart>

      {/* podział na równe części ułamka skróconego */}
      <SvgPart id="czesci" anchor={[gx - 4, gy + S / 2]}>
        {czesci && b > 1 && b < 100 && p > 0 && (
          <g stroke={P.text} strokeWidth={3} strokeLinecap="round" pointerEvents="none">
            {Array.from({ length: 10 / ph - 1 }, (_, i) => (
              <line key={`h${i}`} x1={gx} x2={gx + S} y1={gy + (i + 1) * ph * cs} y2={gy + (i + 1) * ph * cs} />
            ))}
            {Array.from({ length: 10 / pw - 1 }, (_, i) => (
              <line key={`v${i}`} x1={gx + (i + 1) * pw * cs} x2={gx + (i + 1) * pw * cs} y1={gy} y2={gy + S} />
            ))}
          </g>
        )}
      </SvgPart>

      {/* jedna kratka = 1% */}
      <SvgPart id="kratka" anchor={[gx + (lastCell % 10) * cs + cs / 2, gy + Math.floor(lastCell / 10) * cs - 14]}>
        {showKratka && (
          <rect
            x={gx + (lastCell % 10) * cs - 2}
            y={gy + Math.floor(lastCell / 10) * cs - 2}
            width={cs + 4}
            height={cs + 4}
            rx={4}
            fill="none"
            stroke={P.y}
            strokeWidth={3.5}
            pointerEvents="none"
          />
        )}
      </SvgPart>

      {/* trzy zapisy tej samej części */}
      <SvgPart id="zapis" anchor={[panelCx + Math.min(panelW / 2, 150), wide ? 120 : gy + S + 22]}>
        {wide ? (
          <g>
            <text x={panelCx} y={140} textAnchor="middle" fontSize={56} fontWeight={700} fill={P.accent} fontFamily={FONT}>
              {p}%
            </text>
            <Zapis toks={toks.slice(1)} cx={panelCx} y={214} fs={30} maxW={panelW} />
            <text x={panelCx} y={300} textAnchor="middle" fontSize={20} fill={P.text} fontFamily={FONT}>
              {opis1}
            </text>
            {opis2 && (
              <text x={panelCx} y={330} textAnchor="middle" fontSize={19} fill={P.muted} fontFamily={FONT}>
                {opis2}
              </text>
            )}
          </g>
        ) : (
          <g>
            <Zapis toks={toks} cx={panelCx} y={gy + S + 42} fs={27} maxW={panelW} />
            <text x={panelCx} y={H - 12} textAnchor="middle" fontSize={Math.min(18, (W - 24) / (opisN.length * 0.53))} fill={P.muted} fontFamily={FONT}>
              {opisN}
            </text>
          </g>
        )}
      </SvgPart>
    </SvgStage>
  );
}
