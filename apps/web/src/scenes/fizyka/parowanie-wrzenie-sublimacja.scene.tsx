/**
 * Parowanie, wrzenie i skraplanie w skali cząsteczek (SVG, bez three.js). zespół: F7 – fizyka kl. VII SP, lekcja
 * „Parowanie, wrzenie, skraplanie, sublimacja i resublimacja” (mapę sześciu przemian pokazuje osobna scena
 * `fizyka/przemiany-stanow-skupienia`).
 *
 * Co widać: zlewka z wodą w ogromnym powiększeniu – 44 cząsteczki (kółka) z ogonkami; długość ogonka rośnie
 * z szybkością cząsteczki. Cząsteczki o największej energii kinetycznej są pomarańczowe: tylko one, i tylko przy
 * powierzchni, pokonują przyciąganie sąsiadów i odrywają się od cieczy (parowanie). Pasek pod zlewką pokazuje średnią
 * energię kinetyczną cząsteczek, które zostały w wodzie; kreska – wartość z początku.
 *   otoczenie "spokoj"   – para zbiera się nad powierzchnią, co druga cząsteczka wraca do wody,
 *   otoczenie "wiatr"    – wiatr zabiera parę, nic nie wraca (średnia energia spada najbardziej),
 *   otoczenie "pokrywka" – zimna płytka nad zlewką: cząsteczki pary oddają jej energię i zbierają się w krople (skraplanie),
 *   temperatura 100 °C   – wrzenie: płyta grzewcza włączona, pęcherzyki pary powstają w całej objętości, rosną i unoszą
 *                          się; średnia energia (temperatura) stoi, bo płyta na bieżąco dostarcza energię.
 *
 * Model (umowny, deterministyczny): energie cząsteczek w 20 °C to kwantyle rozkładu wykładniczego o średniej 1
 * (tak rozkłada się energia kinetyczna w ruchu cieplnym), skalowane przez T/293,15 K. Z cieczy odrywa się
 * n = 2 + 6·(t − 20 °C)/80 °C (zaokrąglone; przy wrzeniu 9) najszybszych cząsteczek, jedna po drugiej w ciągu 7 s.
 * Średnia energia liczona naprawdę z cząsteczek pozostałych w cieczy. Przy tak małej liczbie cząsteczek spadek średniej
 * jest mocno przesadzony – dlatego scena nie przelicza go na stopnie. Liczba odrywających się cząsteczek też jest
 * umowna (naprawdę między 20 °C a 100 °C rośnie kilkadziesiąt razy).
 *
 * Elementy (id → YAML `parts`): "woda", "szybkie", "powierzchnia", "para", "pecherzyki", "plyta", "pokrywka",
 *   "krople", "wiatr", "srednia", "termometr".
 * Stan (`params` / `state` / `controls`): temperatura (20…100 °C), otoczenie ("spokoj" | "wiatr" | "pokrywka").
 * Przebieg trwa 10 s: rusza po każdej zmianie, potem scena stoi; przycisk w scenie: pauza / dalej / od nowa.
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, seeded, smooth, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, lerp } from "./svg-wspolne";
import { Btn, Napis, Strzalka, runLabel, useRun } from "./cisnienie-wspolne";
import { ArrowLine, fm } from "./krzywa-grzania-wspolne";
import { Pasek, Termometr, Zlewka, usePlansza } from "./konwekcja-prady-wspolne";

const COLS = 11;
const ROWS = 4;
const N = COLS * ROWS;
const DUR = 10;
/** miejsca (rząd, kolumna) najszybszych cząsteczek – w kolejności odrywania się od cieczy */
const SZYBKIE: [number, number][] = [
  [0, 5],
  [0, 2],
  [0, 8],
  [1, 4],
  [0, 10],
  [0, 0],
  [1, 7],
  [0, 6],
  [1, 1],
];

interface Mol {
  r: number;
  c: number;
  /** energia kinetyczna w 20 °C (średnia w cieczy = ok. 1) */
  E0: number;
  /** miejsce w kolejności od najszybszej (0) */
  rank: number;
  ph: number;
  ph2: number;
  jx: number;
  jy: number;
  hx: number;
  hy: number;
}

function zbudujCzasteczki(): Mol[] {
  const rnd = seeded(41);
  const kwantyle = Array.from({ length: N }, (_, j) => -Math.log(1 - (j + 0.5) / N)); // rosnąco
  const reszta = kwantyle.slice(0, N - SZYBKIE.length);
  for (let i = reszta.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [reszta[i], reszta[j]] = [reszta[j]!, reszta[i]!];
  }
  const out: Mol[] = [];
  let wolne = 0;
  for (let r = 0; r < ROWS; r++)
    for (let c = 0; c < COLS; c++) {
      const k = SZYBKIE.findIndex(([rr, cc]) => rr === r && cc === c);
      const E0 = k >= 0 ? kwantyle[N - 1 - k]! : reszta[wolne++]!;
      out.push({ r, c, E0, rank: -1, ph: rnd() * Math.PI * 2, ph2: rnd() * Math.PI * 2, jx: rnd() - 0.5, jy: rnd() - 0.5, hx: rnd() - 0.5, hy: rnd() });
    }
  [...out].sort((a, b) => b.E0 - a.E0).forEach((m, i) => (m.rank = i));
  return out;
}

type Stan = "ciecz" | "para" | "poza" | "kropla";

export default function ParowanieWrzenie() {
  const scene = useScene();
  const { ref, W, H, fs, fsS } = usePlansza(430, 640);
  const T = clamp(Math.round(Number(useSceneValue("temperatura", 20)) || 20), 20, 100);
  const otIn = String(useSceneValue("otoczenie", "spokoj"));
  const ot = otIn === "wiatr" || otIn === "pokrywka" ? otIn : "spokoj";
  const ruch = scene.motion > 0;
  const run = useRun(`${T}|${ot}|${scene.step}`, DUR, ruch);
  const t = run.t;
  const mol = useMemo(zbudujCzasteczki, []);

  /* ── model ── */
  const wrze = T >= 100;
  const kT = (T + 273.15) / 293.15;
  const nEsc = wrze ? 9 : Math.round(2 + (6 * (T - 20)) / 80);
  const tau = (rank: number) => 0.8 + (rank * 6.2) / nEsc;

  /* ── geometria ── */
  const zw = Math.min(W - 72, 380);
  const zx = (W - zw) / 2;
  const zy = 140;
  const yB = 300;
  const yW = 172;
  const sp = (zw - 54) / COLS;
  const rM = Math.min(8.5, sp * 0.3);
  const site = (m: Mol) => ({ x: zx + 12 + sp * (m.c + 0.5) + m.jx * sp * 0.22 + (m.r % 2 ? sp * 0.18 : -sp * 0.18), y: yW + 17 + m.r * ((yB - yW - 30) / (ROWS - 1)) + m.jy * 5 });
  const yPlyt = 84;
  const nachylenie = -0.03;
  const yPlytki = (x: number) => yPlyt + nachylenie * (x - W / 2);
  const skupiska = [0.24, 0.5, 0.76].map((k) => zx + zw * k);

  /* ── położenia i stany cząsteczek ── */
  const pos = mol.map((m) => {
    const s0 = site(m);
    const E = m.E0 * kT;
    const v = Math.sqrt(E);
    const om = 5.5 * v;
    const amp = 4.2;
    // drgania i przesuwanie się w cieczy
    const lx = s0.x + amp * Math.sin(om * t + m.ph);
    const ly = s0.y + amp * Math.cos(om * 1.13 * t + m.ph2);
    const kier = { x: Math.cos(om * t + m.ph), y: -1.13 * Math.sin(om * 1.13 * t + m.ph2) };
    const kl = Math.hypot(kier.x, kier.y) || 1;
    const ogon = { x: (-kier.x / kl) * (rM + 1 + 9 * v), y: (-kier.y / kl) * (rM + 1 + 9 * v) };
    const szybka = m.rank < nEsc;
    let stan: Stan = "ciecz";
    let x = lx;
    let y = ly;
    if (szybka && t > tau(m.rank)) {
      const u = t - tau(m.rank);
      const S = { x: s0.x, y: yW - 5 };
      // najpierw dojście do powierzchni (cząsteczki z drugiego rzędu), potem oderwanie
      const u1 = u - 0.25 * m.r;
      if (u1 <= 0) {
        const k = smooth(u / (0.25 * m.r));
        x = lerp(lx, S.x, k);
        y = lerp(ly, S.y + 10, k);
      } else if (ot === "pokrywka") {
        const kl2 = m.rank % 3;
        const j = Math.floor(m.rank / 3);
        const cel = { x: skupiska[kl2]! + [0, -11, 11][j]!, y: yPlytki(skupiska[kl2]!) + 13 + [5, 0, 0][j]! };
        const k = smooth(u1 / 1.3);
        x = lerp(S.x, cel.x, k);
        y = lerp(S.y, cel.y, k);
        stan = k >= 1 ? "kropla" : "para";
      } else if (ot === "wiatr") {
        const k = smooth(u1 / 0.5);
        const d = Math.max(0, u1 - 0.3);
        x = S.x + 6 * k + 110 * d ** 1.4;
        y = S.y - 20 * k - 16 * (1 - Math.exp(-d)) - m.hy * 14 * k;
        stan = x > W + 12 ? "poza" : "para";
      } else {
        const Hp = { x: clamp(s0.x + m.hx * 70, zx + 18, zx + zw - 40), y: yW - 34 - m.hy * 76 };
        const wraca = m.rank % 2 === 1;
        if (wraca && u1 > 4.4) {
          stan = "ciecz";
        } else if (wraca && u1 > 3.4) {
          const k = smooth(u1 - 3.4);
          x = lerp(Hp.x, lx, k);
          y = lerp(Hp.y, ly, k);
          stan = "para";
        } else {
          const k = smooth(u1 / 1.2);
          x = lerp(S.x, Hp.x, k) + 6 * k * Math.sin(1.3 * u1 + m.ph);
          y = lerp(S.y, Hp.y, k) + 5 * k * Math.cos(1.7 * u1 + m.ph2);
          stan = "para";
        }
      }
    }
    return { x, y, E, szybka, stan, ogon, m };
  });

  const wCieczy = pos.filter((p) => p.stan === "ciecz");
  const nPara = pos.filter((p) => p.stan === "para" || p.stan === "poza").length;
  const nKrople = pos.filter((p) => p.stan === "kropla").length;
  const srednia0 = (mol.reduce((a, m) => a + m.E0, 0) / N) * kT;
  const srednia = wrze ? srednia0 : wCieczy.reduce((a, p) => a + p.E, 0) / wCieczy.length;
  const spadla = srednia < srednia0 * 0.985;
  const SKALA = 1.45; // pełny pasek = 1,45 średniej energii w 20 °C

  /* ── pęcherzyki pary przy wrzeniu ── */
  const pecherzyki = wrze
    ? [0.08, 0.2, 0.33, 0.47, 0.6, 0.74, 0.86].map((k, i) => {
        const okres = 3.2;
        const u = (t + i * 1.37 + 0.6) % okres;
        const f = clamp(u / 2.5, 0, 1);
        return { x: zx + 16 + (zw - 62) * k + 7 * Math.sin(3 * f + i), y: lerp(yB - 13, yW + 9, f ** 1.25), R: 4 + 11 * f, widac: u < 2.5, i };
      })
    : [];

  const status = wrze ? "wrzenie – temperatura stoi na 100 °C" : spadla ? "średnia spadła – woda się ochładza" : "pomarańczowe cząsteczki są najszybsze";
  const guzik = runLabel(run, DUR, "od nowa");
  const yPas = 352;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Parowanie wody o temperaturze ${T} °C: w wodzie ${wCieczy.length} cząsteczek, w powietrzu ${nPara}${nKrople ? `, w kroplach ${nKrople}` : ""}`}>
      <g fontFamily={FONT}>
        <SvgPart id="termometr" anchor={[zx + zw - 22, zy - 16]}>
          <Napis x={16} y={30} s={`woda: ${fm(T, 0)} °C${wrze ? " – wrze" : ""}`} fs={fs} w={700} />
          <Termometr x={zx + zw - 22} yGora={zy - 34} yDol={yB - 26} frac={T / 110} kolor={F.plus} />
        </SvgPart>

        {/* płyta grzewcza – włączona tylko przy wrzeniu */}
        <SvgPart id="plyta" anchor={[zx + 26, yB + 30]}>
          <rect x={zx - 14} y={yB + 3} width={zw + 28} height={15} rx={5} fill={wrze ? "#3a1c12" : "#1b1d2c"} stroke={wrze ? F.hot : F.dim} strokeWidth={1.6} />
          {wrze && <line x1={zx + 4} y1={yB + 6} x2={zx + zw - 4} y2={yB + 6} stroke={F.hot} strokeWidth={3} strokeLinecap="round" strokeDasharray="14 8" pointerEvents="none" />}
          {wrze && [0.2, 0.5, 0.8].map((k) => <ArrowLine key={k} x1={zx + zw * k} y1={yB - 2} x2={zx + zw * k} y2={yB - 24} w={5} color={F.hot} opacity={0.8} />)}
        </SvgPart>

        <SvgPart id="woda" anchor={[zx + 20, yB - 22]}>
          <Zlewka x={zx} y={zy} w={zw} h={yB - zy} yWody={yW} />
        </SvgPart>
        <SvgPart id="powierzchnia" anchor={[zx - 22, yW]}>
          <line x1={zx + 3} y1={yW} x2={zx + zw - 3} y2={yW} stroke={F.cold} strokeWidth={2.2} strokeOpacity={0.9} />
          <rect x={zx + 3} y={yW - 7} width={zw - 6} height={14} fill={F.ink} fillOpacity={0} />
        </SvgPart>

        {/* cząsteczki zwykłe (w cieczy) */}
        <g pointerEvents="none">
          {pos.map((p, i) =>
            p.stan === "ciecz" && !p.szybka ? (
              <g key={i}>
                <line x1={p.x} y1={p.y} x2={p.x + p.ogon.x} y2={p.y + p.ogon.y} stroke={F.minus} strokeOpacity={0.5} strokeWidth={2.4} strokeLinecap="round" />
                <circle cx={p.x} cy={p.y} r={rM} fill={F.minus} fillOpacity={0.9} stroke={F.ink} strokeWidth={1.5} />
              </g>
            ) : null,
          )}
        </g>

        {/* pęcherzyki pary */}
        <SvgPart id="pecherzyki" anchor={[zx + zw * 0.5, yB - 40]}>
          {pecherzyki.map((b) =>
            b.widac ? (
              <g key={b.i}>
                <circle cx={b.x} cy={b.y} r={b.R} fill="#0b0d1e" fillOpacity={0.96} stroke={F.text} strokeOpacity={0.75} strokeWidth={1.5} />
                <circle cx={b.x - b.R * 0.3} cy={b.y + b.R * 0.15} r={2.6} fill={F.hot} pointerEvents="none" />
                {b.R > 9 && <circle cx={b.x + b.R * 0.35} cy={b.y - b.R * 0.3} r={2.6} fill={F.hot} pointerEvents="none" />}
              </g>
            ) : null,
          )}
        </SvgPart>

        {/* najszybsze cząsteczki: w cieczy i w powietrzu */}
        <SvgPart id="szybkie" anchor={[zx + 12 + sp * 5.5, yW + 40]}>
          {pos.map((p, i) =>
            p.szybka && p.stan === "ciecz" ? (
              <g key={i}>
                <line x1={p.x} y1={p.y} x2={p.x + p.ogon.x} y2={p.y + p.ogon.y} stroke={F.hot} strokeOpacity={0.6} strokeWidth={2.4} strokeLinecap="round" pointerEvents="none" />
                <circle cx={p.x} cy={p.y} r={rM} fill={F.hot} stroke={F.ink} strokeWidth={1.5} />
              </g>
            ) : null,
          )}
        </SvgPart>
        <SvgPart id="para" anchor={[zx + zw * 0.3, yW - 70]}>
          {pos.map((p, i) =>
            p.stan === "para" ? (
              <g key={i}>
                <line x1={p.x} y1={p.y} x2={p.x - (ot === "wiatr" ? 16 : 0)} y2={p.y + (ot === "wiatr" ? 2 : 14)} stroke={F.hot} strokeOpacity={0.5} strokeWidth={2.4} strokeLinecap="round" pointerEvents="none" />
                <circle cx={p.x} cy={p.y} r={rM} fill={F.hot} stroke={F.ink} strokeWidth={1.5} />
              </g>
            ) : null,
          )}
        </SvgPart>

        {ot === "wiatr" && (
          <SvgPart id="wiatr" anchor={[40, zy - 96]}>
            <Napis x={14} y={zy - 84} s="wiatr" fs={fsS} c={F.muted} />
            {[0, 1, 2].map((k) => (
              <Strzalka key={k} x1={14 + (k % 2) * 10} y1={zy - 66 + k * 22} x2={72 + (k % 2) * 10} y2={zy - 66 + k * 22} c={F.metal} w={3} head={10} op={0.85} />
            ))}
          </SvgPart>
        )}

        {ot === "pokrywka" && (
          <>
            <SvgPart id="pokrywka" anchor={[zx + zw + 2, yPlytki(zx + zw) - 24]}>
              <path
                d={`M${zx - 8},${yPlytki(zx - 8) - 5} L${zx + zw + 8},${yPlytki(zx + zw + 8) - 5} L${zx + zw + 8},${yPlytki(zx + zw + 8) + 5} L${zx - 8},${yPlytki(zx - 8) + 5} Z`}
                fill={F.cold}
                fillOpacity={0.22}
                stroke={F.cold}
                strokeWidth={1.8}
                strokeLinejoin="round"
              />
              <Napis x={W - 16} y={30} s="zimna płytka" fs={fsS} c={F.cold} a="end" />
            </SvgPart>
            <SvgPart id="krople" anchor={[skupiska[1]!, yPlyt + 44]}>
              {skupiska.map((sx, k) => {
                const ile = pos.filter((p) => p.stan === "kropla" && p.m.rank % 3 === k).length;
                if (!ile) return null;
                const y0 = yPlytki(sx) + 5;
                const rx = 9 + 6.5 * ile;
                const ry = 9 + 5 * ile;
                return (
                  <g key={k}>
                    <ArrowLine x1={sx} y1={y0 + 3} x2={sx} y2={y0 - 32} w={5} color={F.hot} opacity={0.9} />
                    <path d={`M${sx - rx},${y0} Q${sx - rx},${y0 + ry} ${sx},${y0 + ry} Q${sx + rx},${y0 + ry} ${sx + rx},${y0} Z`} fill={F.minus} fillOpacity={0.3} stroke={F.cold} strokeWidth={1.5} />
                    {k === 1 && <Napis x={sx + 12} y={y0 - 20} s="ciepło" fs={fsS} c={F.hot} />}
                  </g>
                );
              })}
              {pos.map((p, i) => (p.stan === "kropla" ? <circle key={i} cx={p.x} cy={p.y} r={rM * 0.8} fill={F.minus} fillOpacity={0.9} stroke={F.ink} strokeWidth={1.5} pointerEvents="none" /> : null))}
            </SvgPart>
          </>
        )}

        <SvgPart id="srednia" anchor={[W - 34, yPas - 8]}>
          <Napis x={16} y={yPas - 8} s="średnia energia cząsteczek w wodzie" fs={fsS} c={F.muted} />
          <Pasek x={16} y={yPas} w={W - 32} frac={srednia / SKALA} kolor={F.hot} znak={srednia0 / SKALA} />
          <Napis x={16} y={yPas + 14 + fs * 1.35} s={status} fs={fs} c={wrze || spadla ? F.accent : F.text} w={700} />
        </SvgPart>

        <Btn x={16} y={H - 50} w={128} label={guzik.label} on={run.toggle} icon={guzik.icon} />
        <Napis x={158} y={H - 24} s={ot === "pokrywka" ? `w wodzie ${wCieczy.length} · w kroplach ${nKrople}` : `w wodzie ${wCieczy.length} · w powietrzu ${nPara}`} fs={fsS} c={F.muted} />
      </g>
    </SvgStage>
  );
}
