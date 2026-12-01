/**
 * Energia w ruchu drgającym i rezonans mechaniczny (SVG, bez three.js) – fizyka LO kl. I. zespół: flo1
 *
 * Tryb "energia" (domyślny): widok z boku – ściana, pozioma sprężyna (k = 10 N/m) i klocek m = 1 kg na gładkim
 *   torze. Okres T = 2π√(m/k) ≈ 1,99 s (tempo rzeczywiste). x(t) liczone wzorem (drgania harmoniczne; z tłumieniem –
 *   drgania tłumione: amplituda maleje jak e^(−t/7 s)). Energia potencjalna sprężystości Eₚ = ½kx², kinetyczna
 *   Eₖ = ½mv², rozproszona (ciepło) Q = E₀ − Eₖ − Eₚ, suma Eₖ + Eₚ + Q = E₀ = ½kA² – zawsze stała.
 *   A = 20 cm → E₀ = 0,20 J, vmax = A·√(k/m) ≈ 0,63 m/s; A = 10 cm → 0,05 J, 0,32 m/s.
 *   Słupki w jednej, stałej skali (0,2 J = pełna wysokość), więc mniejsza amplituda daje wyraźnie mniej energii
 *   (E ∝ A²). Wartości w J z 2 miejscami po przecinku (z 3, gdy E₀ < 0,1 J). Odczyty: x (cm) i v (m/s, kierunek).
 *   Przebieg trwa 16 s i staje; przycisk „puść klocek” / pauza / dalej / od nowa. Gdy `chwila` jest pusta, ruch
 *   rusza sam po wejściu w krok (od prawego skraju, v = 0). Gdy `chwila` jest ustawiona, scena stoi w tej klatce:
 *     "skraj"      – x = +A, v = 0 (Eₚ = E, Eₖ = 0),
 *     "rownowaga"  – x = 0, v = vmax w lewo (Eₖ = E, Eₚ = 0),
 *     "polowa"     – x = A/2 w drodze do równowagi (Eₚ = ¼E, Eₖ = ¾E),
 *   a przycisk puszcza ruch od tej klatki.
 *   Elementy: "klocek", "sprezyna", "rownowaga", "skraj" (kreski ±A), "slupki" (Eₖ i Eₚ), "suma", "predkosc"
 *   (gdy `predkosc`), "cieplo" (słupek energii rozproszonej – tylko gdy `tlumienie`), "sila" (gdy `sila`).
 *
 * Tryb "rezonans": wahadła Bartona. Poziomy sznurek między dwoma statywami; z lewej ciężkie wahadło wymuszające
 *   (kula w kolorze akcentu) o długości L_d, obok pięć lekkich wahadeł (papierowe stożki) o długościach 40, 55, 70,
 *   85 i 100 cm. g = 9,81 m/s². Wymuszające: θ_d = Θ·cos(ω_d t), Θ = 10°, ω_d = √(g/L_d) (ciężkie – nie traci
 *   amplitudy). Sznurek przenosi drgania: punkt zawieszenia lekkich wahadeł przesuwa się o s = κ·L_d·sin θ_d
 *   (κ = 0,06), a każde lekkie wahadło spełnia θ'' = −(g/L)·sin θ − γθ' − s''·cos θ / L; całkowanie numeryczne
 *   (krok 1/600 s, start z θ = 0 – deterministycznie). Tłumienie γ: "slabe" 0,15 1/s, "silne" 0,6 1/s.
 *   Wyniki po 36 s (słabe tłumienie, L_d = 70 cm): wahadło 70 cm ok. 13°, sąsiednie (55 i 85 cm) ok. 3–4°,
 *   dalsze 1–2°; przy silnym – rezonansowe ok. 4°, sąsiednie ok. 2–3° (szerszy, niski pik).
 *   Czas modelu biegnie 2× szybciej niż rzeczywisty (napis „ruch przyspieszony 2×”): 36 s modelu = 18 s oglądania,
 *   potem stop; przycisk „rozkołysz” / pauza / dalej / od nowa; zmiana długości lub tłumienia – od nowa.
 *   Umowność: w prawdziwym pokazie wahadła kołyszą się w stronę patrzącego (prostopadle do sznurka), tu –
 *   dla czytelności – w płaszczyźnie rysunku.
 *   Pod wahadłami słupki amplitud: największe wychylenie z ostatniego okresu wymuszania każdego wahadła
 *   (obwiednia), przerywana linia – amplituda wymuszającego (10°). Słupek wahadła o tej samej długości co
 *   wymuszające – w kolorze akcentu, gdy jest najwyższy. Wniosek u góry dopiero po zakończeniu przebiegu.
 *   Elementy: "wahadlo-wymuszajace", "wahadla", "sznurek", "amplitudy", "rezonans" (lekkie wahadło o tej samej
 *   długości co wymuszające – gdy `dlugosc` to 40, 55, 70, 85 albo 100).
 *
 * Stan (`params` / `controls` / `state`):
 *   tryb        "energia" | "rezonans"                                                     ("energia")
 *   amplituda   (energia) amplituda w cm, 5–20                                             (20)
 *   tlumienie   (energia) opory ruchu: true / false                                         (false)
 *               (rezonans) "slabe" | "silne"                                                ("slabe")
 *   predkosc    (energia) strzałka prędkości nad klockiem                                   (true)
 *   sila        (energia) strzałka siły sprężystości (żółta, zawsze ku równowadze)          (false)
 *   chwila      (energia) "" | "skraj" | "rownowaga" | "polowa" – nieruchoma klatka         ("")
 *   dlugosc     (rezonans) długość wahadła wymuszającego w cm, 40–100                       (70)
 *   autostart   (rezonans) czy ruch rusza sam po wejściu w krok (false – czeka na przycisk)  (true)
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, fmt, useElementSize, viewWidth } from "./svg-wspolne";
import { useNaEkranie, usePlayer, useStanKroku, type Player } from "./rozpad-jadra-wspolne";
import { Btn, Lines, Strzalka, type Linia } from "./dzialo-newtona-wspolne";
import { Ind } from "./laboratorium-obwodow-wspolne";

const H = 460;
const KOL = { ep: F.violet, ek: F.cold, roz: F.hot, suma: F.accent } as const;

/** Napis przycisku odtwarzacza: w trakcie „pauza”, zatrzymany „dalej”, po końcu „od nowa”, przed startem – akcja. */
function etykieta(g: Player, czeka: boolean, dur: number, akcja: string): { label: string; icon: "play" | "pause" } {
  if (czeka) return { label: akcja, icon: "play" };
  if (g.running) return { label: "pauza", icon: "pause" };
  if (g.paused) return { label: "dalej", icon: "play" };
  if (g.t >= dur) return { label: "od nowa", icon: "play" };
  return { label: akcja, icon: "play" };
}

/** Liczba ze znakiem minus (−) po polsku. */
function zeZnakiem(v: number, d: number) {
  const s = fmt(Math.abs(v), d);
  return v < 0 && Number(s.replace(",", ".")) !== 0 ? `−${s}` : s;
}

/* ───────────────────────── tryb „energia” ───────────────────────── */

const M = 1; // kg
const K = 10; // N/m
const W0 = Math.sqrt(K / M);
const TAU = 7; // s – stała czasu zaniku amplitudy przy tłumieniu
const DUR_E = 16;

function SprezynaPozioma({ x1, x2, y, n = 14, h = 10 }: { x1: number; x2: number; y: number; n?: number; h?: number }) {
  const lead = 8;
  const a = x1 + lead;
  const b = x2 - lead;
  let d = `M${x1},${y} L${a},${y}`;
  for (let i = 0; i < n; i++) {
    const x = a + ((b - a) * (i + 1)) / n;
    const side = i === n - 1 ? 0 : i % 2 === 0 ? -1 : 1;
    d += ` L${x.toFixed(1)},${(y + side * h).toFixed(1)}`;
  }
  d += ` L${x2},${y}`;
  return <path d={d} fill="none" stroke={F.metal} strokeWidth={2} strokeLinejoin="round" />;
}

function TrybEnergia({ W, motion, naEkranie }: { W: number; motion: boolean; naEkranie: boolean }) {
  const scene = useScene();
  const aIn = Number(useSceneValue("amplituda", 20));
  const tlIn = useSceneValue<unknown>("tlumienie", false);
  const pokazV = !!useSceneValue("predkosc", true);
  const pokazF = !!useSceneValue("sila", false);
  const chwilaIn = String(useSceneValue("chwila", "") ?? "");

  const A = clamp(Number.isFinite(aIn) ? aIn : 20, 5, 20); // cm
  const tlum = tlIn === true || tlIn === 1 || tlIn === "true" || tlIn === "tak";
  const chwila = chwilaIn === "skraj" || chwilaIn === "rownowaga" || chwilaIn === "polowa" ? chwilaIn : "";
  const narrow = W < 600;
  const fs = narrow ? 16 : 15;

  const klucz = `${scene.step}|${A}|${tlum}|${chwila}`;
  const [nr, setNr] = useStanKroku(klucz, () => 0);
  const czeka = chwila !== "" && nr === 0;
  const gracz = usePlayer(`${klucz}|${nr}`, DUR_E, motion && !czeka, naEkranie);
  const t = !motion || czeka ? 0 : gracz.t;

  // ── fizyka: drgania (tłumione) z warunków początkowych ──
  const Am = A / 100;
  const fi = chwila === "rownowaga" ? Math.PI / 2 : chwila === "polowa" ? Math.PI / 3 : 0;
  const x0 = Am * Math.cos(fi);
  const v0 = -Am * W0 * Math.sin(fi);
  const beta = tlum ? 1 / TAU : 0;
  const wd = Math.sqrt(W0 * W0 - beta * beta);
  const C1 = x0;
  const C2 = (v0 + beta * x0) / wd;
  const e = Math.exp(-beta * t);
  const c = Math.cos(wd * t);
  const s = Math.sin(wd * t);
  const x = e * (C1 * c + C2 * s); // m
  const v = e * ((wd * C2 - beta * C1) * c + (-wd * C1 - beta * C2) * s); // m/s
  const E0 = 0.5 * K * Am * Am;
  const Ep = 0.5 * K * x * x;
  const Ek = 0.5 * M * v * v;
  const Q = Math.max(0, E0 - Ep - Ek);
  const dE = E0 >= 0.1 - 1e-9 ? 2 : 3;

  // ── układ ──
  const p = Math.min(9, (W - 152) / 40); // px na 1 cm
  const XE = (W + 60) / 2; // położenie równowagi (środek klocka)
  const WALL = 44;
  const YT = 200; // wierzch toru
  const BH = 46;
  const BW = 52;
  const yMid = YT - BH / 2;
  const bx = XE + x * 100 * p; // środek klocka
  const xL = XE - A * p;
  const xR = XE + A * p;

  const SKALA_V = 110; // px na 1 m/s
  const SKALA_F = 30; // px na 1 N
  const lenV = v * SKALA_V;
  const Fsp = -K * x; // N, ze znakiem

  const btn = etykieta(gracz, czeka, DUR_E, "puść klocek");

  // słupki
  const B0 = 410; // podstawa
  const BMAX = 128; // wysokość dla 0,20 J
  const hE = (val: number) => (val / 0.2) * BMAX;
  // podpis: symbol (z indeksem) i pod nim słowo
  const slupki: { id: string; sym: string; i: string; slowo: string; val: number; col: string }[] = [
    { id: "ek", sym: "E", i: "k", slowo: "kinetyczna", val: Ek, col: KOL.ek },
    { id: "ep", sym: "E", i: "p", slowo: "potencjalna", val: Ep, col: KOL.ep },
    ...(tlum ? [{ id: "q", sym: "Q", i: "", slowo: "ciepło", val: Q, col: KOL.roz }] : []),
    { id: "suma", sym: "suma", i: "", slowo: "", val: Ek + Ep + Q, col: KOL.suma },
  ];
  const nb = slupki.length;
  const bw = narrow ? 50 : 60;
  const krok = Math.min(narrow ? 100 : 130, (W - 40) / nb);
  const sx0 = W / 2 - (krok * (nb - 1)) / 2;

  const linie: Linia[] = [
    { t: `x = ${zeZnakiem(x * 100, 1)} cm`, b: true },
    { t: `v = ${fmt(Math.abs(v), 2)} m/s${Math.abs(v) >= 0.005 ? (v < 0 ? " ←" : " →") : ""}`, c: KOL.ek, b: true },
  ];
  if (tlum) linie.push({ t: "opory ruchu: amplituda maleje", c: F.hot });

  const slupek = (sl: (typeof slupki)[number], i: number) => {
    const cx = sx0 + i * krok;
    const h = Math.max(0, hE(sl.val));
    return (
      <g key={sl.id}>
        <rect x={cx - bw / 2} y={B0 - BMAX} width={bw} height={BMAX} rx={6} fill={F.panel} />
        <rect x={cx - bw / 2} y={B0 - h} width={bw} height={h} rx={h > 8 ? 6 : 2} fill={sl.col} fillOpacity={sl.id === "suma" ? 0.9 : 0.85} />
        <text x={cx} y={B0 - h - 9} textAnchor="middle" fontSize={fs} fontWeight={700} fill={sl.col} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {`${fmt(sl.val, dE)} J`}
        </text>
        <text x={cx} y={B0 + 20} textAnchor="middle" fontSize={fs} fontWeight={700} fill={sl.col} fontFamily={FONT}>
          {sl.i ? <Ind s={sl.sym} i={sl.i} fs={fs} /> : sl.sym}
        </text>
        {sl.slowo && (
          <text x={cx} y={B0 + 39} textAnchor="middle" fontSize={narrow ? 15 : 14} fill={F.muted} fontFamily={FONT}>
            {sl.slowo}
          </text>
        )}
      </g>
    );
  };

  return (
    <>
      <Lines x={16} y={30} lines={linie} size={fs} gap={Math.round(fs * 1.4)} />
      {motion && <Btn x={W - 16 - 156} y={10} w={156} label={btn.label} icon={btn.icon} on={() => (czeka ? setNr(nr + 1) : gracz.running || gracz.paused ? gracz.toggle() : gracz.t >= DUR_E ? setNr(nr + 1) : gracz.toggle())} />}

      {/* tor i ściana */}
      <g pointerEvents="none">
        <rect x={WALL} y={YT} width={W - 16 - WALL} height={10} rx={2} fill="#2a2940" stroke={F.dim} strokeWidth={1.2} />
        <rect x={WALL - 16} y={YT - 96} width={16} height={106} fill="#2a2940" stroke={F.dim} strokeWidth={1.2} />
        {Array.from({ length: 8 }, (_, i) => (
          <line key={i} x1={WALL - 16} y1={YT - 90 + i * 13} x2={WALL - 4} y2={YT - 98 + i * 13} stroke={F.dim} strokeWidth={1} />
        ))}
      </g>

      <SvgPart id="rownowaga" anchor={[XE + 32, YT + 30]}>
        <line x1={XE} y1={YT - BH - 24} x2={XE} y2={YT + 26} stroke={F.muted} strokeWidth={1.4} strokeDasharray="5 5" />
        <line x1={XE} y1={YT - BH - 24} x2={XE} y2={YT + 26} stroke="transparent" strokeWidth={12} />
        <text x={XE} y={YT + 42} textAnchor="middle" fontSize={fs} fill={F.muted} fontFamily={FONT}>
          x = 0
        </text>
      </SvgPart>
      <SvgPart id="skraj" anchor={[Math.min(W - 22, xR + 26), YT + 30]}>
        {[xL, xR].map((xx, i) => (
          <g key={i}>
            <line x1={xx} y1={YT + 12} x2={xx} y2={YT + 26} stroke={F.text} strokeWidth={1.6} />
            <text x={xx} y={YT + 42} textAnchor="middle" fontSize={fs} fontWeight={600} fill={F.text} fontFamily={FONT}>
              {i === 0 ? "−A" : "+A"}
            </text>
          </g>
        ))}
      </SvgPart>

      <SvgPart id="sprezyna" anchor={[(WALL + bx - BW / 2) / 2, yMid - 30]}>
        <rect x={WALL} y={yMid - 14} width={Math.max(4, bx - BW / 2 - WALL)} height={28} fill="transparent" />
        <SprezynaPozioma x1={WALL} x2={bx - BW / 2} y={yMid} />
      </SvgPart>

      <SvgPart id="klocek" anchor={[bx + BW / 2 + 6, YT - BH - 8]}>
        <rect x={bx - BW / 2} y={YT - BH} width={BW} height={BH} rx={6} fill="#5b607e" stroke={F.metal} strokeWidth={1.6} />
        <text x={bx} y={yMid + 6} textAnchor="middle" fontSize={fs} fontWeight={700} fill={F.text} fontFamily={FONT}>
          1 kg
        </text>
      </SvgPart>

      {pokazV && (
        <SvgPart id="predkosc" anchor={[bx, YT - BH - 56]}>
          {Math.abs(lenV) >= 6 ? (
            <>
              <Strzalka from={{ x: bx, y: YT - BH - 22 }} to={{ x: bx + lenV, y: YT - BH - 22 }} color={KOL.ek} width={3.5} />
              <text x={bx + lenV + (lenV > 0 ? 8 : -8)} y={YT - BH - 17} textAnchor={lenV > 0 ? "start" : "end"} fontSize={fs} fontWeight={700} fill={KOL.ek} fontFamily={FONT}>
                v
              </text>
            </>
          ) : (
            <>
              <circle cx={bx} cy={YT - BH - 22} r={3.5} fill={KOL.ek} />
              <text x={bx + 9} y={YT - BH - 17} fontSize={fs} fontWeight={700} fill={KOL.ek} fontFamily={FONT}>
                v = 0
              </text>
            </>
          )}
        </SvgPart>
      )}
      {pokazF && (
        <SvgPart id="sila" anchor={[bx - 30, YT - BH + 4]}>
          {Math.abs(Fsp * SKALA_F) >= 6 ? (
            <>
              <Strzalka from={{ x: bx, y: YT - BH + 12 }} to={{ x: bx + Fsp * SKALA_F, y: YT - BH + 12 }} color={F.light} width={3.5} />
              <text x={bx + Fsp * SKALA_F + (Fsp > 0 ? 8 : -8)} y={YT - BH + 17} textAnchor={Fsp > 0 ? "start" : "end"} fontSize={fs} fontWeight={700} fill={F.light} fontFamily={FONT}>
                F
              </text>
            </>
          ) : (
            <text x={bx + BW / 2 + 6} y={YT - BH + 17} fontSize={fs} fontWeight={700} fill={F.light} fontFamily={FONT}>
              F = 0
            </text>
          )}
        </SvgPart>
      )}

      {/* słupki energii */}
      <SvgPart id="slupki" anchor={[sx0 + krok * 0.5, B0 - BMAX + 12]}>
        {slupki.slice(0, 2).map((sl, i) => slupek(sl, i))}
      </SvgPart>
      {tlum && (
        <SvgPart id="cieplo" anchor={[sx0 + 2 * krok + bw / 2 + 4, B0 - BMAX - 12]}>
          {slupek(slupki[2]!, 2)}
        </SvgPart>
      )}
      <SvgPart id="suma" anchor={[sx0 + (nb - 1) * krok + bw / 2 + 4, B0 - BMAX - 12]}>
        {slupek(slupki[nb - 1]!, nb - 1)}
      </SvgPart>
    </>
  );
}

/* ───────────────────────── tryb „rezonans” ───────────────────────── */

const G = 9.81;
const DLUGOSCI = [0.4, 0.55, 0.7, 0.85, 1.0]; // m
const THETA = (10 * Math.PI) / 180;
const KAPPA = 0.06;
const GAMMA = { slabe: 0.15, silne: 0.6 } as const;
const T_MOD = 36; // s modelu
const PRZYSP = 2; // czas modelu biegnie 2× szybciej
const DUR_R = T_MOD / PRZYSP;
const FPS = 60; // próbki zapisu na sekundę modelu
const H_KROK = 1 / 600;

interface Symulacja {
  wd: number;
  theta: Float32Array[]; // wychylenia lekkich wahadeł (rad) co 1/FPS s
  obw: Float32Array[]; // największe |θ| z ostatniego okresu wymuszania
}

function symuluj(Ld: number, gamma: number): Symulacja {
  const wd = Math.sqrt(G / Ld);
  const ns = T_MOD * FPS + 1;
  const theta = DLUGOSCI.map(() => new Float32Array(ns));
  const th = DLUGOSCI.map(() => 0);
  const om = DLUGOSCI.map(() => 0);
  const naProbke = Math.round(1 / FPS / H_KROK);
  let t = 0;
  for (let j = 1; j < ns; j++) {
    for (let q = 0; q < naProbke; q++) {
      const u = THETA * Math.cos(wd * t);
      const up = -THETA * wd * Math.sin(wd * t);
      const upp = -THETA * wd * wd * Math.cos(wd * t);
      const spp = KAPPA * Ld * (-Math.sin(u) * up * up + Math.cos(u) * upp);
      for (let i = 0; i < DLUGOSCI.length; i++) {
        const L = DLUGOSCI[i]!;
        const a = -(G / L) * Math.sin(th[i]!) - gamma * om[i]! - (spp * Math.cos(th[i]!)) / L;
        om[i] = om[i]! + a * H_KROK;
        th[i] = th[i]! + om[i]! * H_KROK;
      }
      t += H_KROK;
    }
    for (let i = 0; i < DLUGOSCI.length; i++) theta[i]![j] = th[i]!;
  }
  const okno = Math.ceil(((2 * Math.PI) / wd) * FPS);
  const obw = theta.map((arr) => {
    const o = new Float32Array(ns);
    for (let j = 0; j < ns; j++) {
      let m = 0;
      for (let q = Math.max(0, j - okno + 1); q <= j; q++) m = Math.max(m, Math.abs(arr[q]!));
      o[j] = m;
    }
    return o;
  });
  return { wd, theta, obw };
}

const stopnie = (r: number) => (r * 180) / Math.PI;

function TrybRezonans({ W, motion, naEkranie }: { W: number; motion: boolean; naEkranie: boolean }) {
  const scene = useScene();
  const dIn = Number(useSceneValue("dlugosc", 70));
  const tlumIn = String(useSceneValue("tlumienie", "slabe") ?? "");
  const autostart = useSceneValue<unknown>("autostart", true) !== false;

  const Ld = clamp(Number.isFinite(dIn) ? dIn : 70, 40, 100) / 100; // m
  const tlum = tlumIn === "silne" ? "silne" : "slabe";
  const narrow = W < 600;
  const fs = narrow ? 16 : 15;

  const sim = useMemo(() => symuluj(Ld, GAMMA[tlum]), [Ld, tlum]);

  const klucz = `${scene.step}|${Ld}|${tlum}`;
  const [nr, setNr] = useStanKroku(klucz, () => 0);
  const czeka = !autostart && nr === 0;
  const gracz = usePlayer(`${klucz}|${nr}`, DUR_R, motion && !czeka, naEkranie);
  const tReal = !motion ? DUR_R : czeka ? 0 : gracz.t;
  const tm = tReal * PRZYSP;
  const j = clamp(Math.round(tm * FPS), 0, T_MOD * FPS);
  const koniec = tReal >= DUR_R - 1e-6;

  const thD = THETA * Math.cos(sim.wd * tm);
  const iRez = DLUGOSCI.findIndex((L) => Math.abs(L - Ld) < 0.005);
  const amp = sim.obw.map((o) => o[j]!);
  const iMax = amp.reduce((b, a, i) => (a > amp[b]! ? i : b), 0);
  const rezNajwyzszy = iRez >= 0 && iMax === iRez && amp[iRez]! > 0.02;

  // ── układ ──
  const YS = 62; // sznurek
  const PX = 2; // px na 1 cm
  const xs0 = 40;
  const slot = (W - 80) / 6;
  const xPiv = (i: number) => xs0 + (i + 0.5) * slot; // 0 – wymuszające, 1…5 – lekkie
  const sag = (x: number) => YS + 4 * (1 - ((2 * (x - 18)) / (W - 36) - 1) ** 2);

  const btn = etykieta(gracz, czeka, DUR_R, "rozkołysz");

  // słupki amplitud
  const B0 = 410;
  const BMAX = 96; // = 20°
  const hA = (rad: number) => Math.min(BMAX + 6, (stopnie(rad) / 20) * BMAX);
  const bw = narrow ? 24 : 32;

  // napisy u góry
  const lenRez = Math.round(Ld * 100);
  let linie: Linia[];
  if (!koniec) {
    linie = [
      { t: `czas: ${Math.floor(tm)} s`, b: true },
      { t: "ruch przyspieszony 2×", c: F.muted },
    ];
  } else if (tlum === "silne") {
    linie = [
      { t: `Najmocniej: ${Math.round(DLUGOSCI[iMax]! * 100)} cm, ale słabo`, b: true, c: F.accent },
      { t: narrow ? "silne tłumienie – słaby rezonans" : "silne tłumienie spłaszcza rezonans", c: F.muted },
    ];
  } else if (rezNajwyzszy) {
    linie = [
      { t: narrow ? `Rezonans: najmocniej ${lenRez} cm` : `Rezonans: najmocniej drga wahadło ${lenRez} cm`, b: true, c: F.accent },
      { t: "tak samo długie jak wymuszające", c: F.muted },
    ];
  } else {
    linie = [
      { t: `Najmocniej drga wahadło ${Math.round(DLUGOSCI[iMax]! * 100)} cm`, b: true, c: F.accent },
      { t: "inna długość niż wymuszające", c: F.muted },
    ];
  }

  const wahadlo = (i: number) => {
    const L = DLUGOSCI[i]!;
    const th = sim.theta[i]![j]!;
    const x = xPiv(i + 1);
    const y = sag(x);
    const bxp = x + L * 100 * PX * Math.sin(th);
    const byp = y + L * 100 * PX * Math.cos(th);
    const rez = i === iRez;
    return (
      <g key={i}>
        <line x1={x} y1={y} x2={bxp} y2={byp} stroke={F.muted} strokeWidth={1.3} />
        <path
          d={`M${bxp},${byp - 2} L${bxp - 8},${byp + 13} Q${bxp},${byp + 17} ${bxp + 8},${byp + 13} Z`}
          transform={`rotate(${-stopnie(th)} ${bxp} ${byp})`}
          fill={rez ? F.accent : "#7c82ab"}
          fillOpacity={rez ? 0.35 : 0.85}
          stroke={rez ? F.accent : F.metal}
          strokeWidth={1.4}
        />
      </g>
    );
  };

  const xd = xPiv(0);
  const yd = sag(xd);
  const bxD = xd + Ld * 100 * PX * Math.sin(thD);
  const byD = yd + Ld * 100 * PX * Math.cos(thD);

  return (
    <>
      <Lines x={16} y={26} lines={linie} size={fs} gap={Math.round(fs * 1.35)} />
      {motion && <Btn x={W - 16 - 150} y={8} w={150} label={btn.label} icon={btn.icon} on={() => (czeka || koniec ? setNr(nr + 1) : gracz.toggle())} />}

      {/* statywy i sznurek */}
      <g pointerEvents="none">
        {[18, W - 18].map((x) => (
          <g key={x}>
            <line x1={x} y1={YS - 6} x2={x} y2={292} stroke={F.dim} strokeWidth={5} strokeLinecap="round" />
            <rect x={x - 16} y={292} width={32} height={8} rx={3} fill="#2a2940" stroke={F.dim} strokeWidth={1.2} />
          </g>
        ))}
      </g>
      <SvgPart id="sznurek" anchor={[W - 52, YS - 22]}>
        <path d={`M18,${YS} Q${W / 2},${YS + 8} ${W - 18},${YS}`} fill="none" stroke={F.text} strokeWidth={1.8} />
        <path d={`M18,${YS} Q${W / 2},${YS + 8} ${W - 18},${YS}`} fill="none" stroke="transparent" strokeWidth={12} />
      </SvgPart>

      <SvgPart id="wahadlo-wymuszajace" anchor={[xd - 26, yd + 34]}>
        <line x1={xd} y1={yd} x2={bxD} y2={byD} stroke={F.text} strokeWidth={1.8} />
        <circle cx={bxD} cy={byD} r={13} fill={F.accent} stroke={F.ink} strokeWidth={1.5} />
      </SvgPart>

      <SvgPart id="wahadla" anchor={[xPiv(iRez === 4 ? 4 : 5) + 20, sag(xPiv(5)) + 40]}>
        {DLUGOSCI.map((_, i) => (i === iRez ? null : wahadlo(i)))}
      </SvgPart>
      {iRez >= 0 && (
        <SvgPart id="rezonans" anchor={[xPiv(iRez + 1) + 22, sag(xPiv(iRez + 1)) + 22]}>
          {wahadlo(iRez)}
        </SvgPart>
      )}

      {/* słupki amplitud */}
      <SvgPart id="amplitudy" anchor={[W - 30, B0 - BMAX - 8]}>
        <text x={16} y={B0 - BMAX + 30} fontSize={narrow ? 15 : 14} fontWeight={600} fill={F.muted} fontFamily={FONT}>
          amplituda
        </text>
        <line x1={xPiv(0) + slot * 0.5} y1={B0} x2={W - 24} y2={B0} stroke={F.dim} strokeWidth={1.4} />
        {/* poziom wymuszającego: 10° */}
        <line x1={xPiv(0) + slot * 0.5} y1={B0 - hA(THETA)} x2={W - 24} y2={B0 - hA(THETA)} stroke={F.accent} strokeOpacity={0.6} strokeWidth={1.2} strokeDasharray="5 5" />
        <text x={xPiv(0) + slot * 0.5 - 6} y={B0 - hA(THETA) + 5} textAnchor="end" fontSize={narrow ? 14 : 13} fill={F.accent} fontFamily={FONT}>
          10°
        </text>
        {DLUGOSCI.map((L, i) => {
          const x = xPiv(i + 1);
          const h = hA(amp[i]!);
          const wyr = i === iRez && rezNajwyzszy;
          return (
            <g key={i}>
              <rect x={x - bw / 2} y={B0 - h} width={bw} height={Math.max(1, h)} rx={4} fill={wyr ? F.accent : "#7c82ab"} fillOpacity={wyr ? 0.9 : 0.75} />
              <text x={x} y={B0 - h - 7} textAnchor="middle" fontSize={narrow ? 14 : 13} fontWeight={600} fill={wyr ? F.accent : F.muted} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
                {`${Math.round(stopnie(amp[i]!))}°`}
              </text>
              <text x={x} y={B0 + 20} textAnchor="middle" fontSize={narrow ? 15 : 14} fill={i === iRez ? F.accent : F.text} fontFamily={FONT}>
                {`${Math.round(L * 100)} cm`}
              </text>
            </g>
          );
        })}
        <text x={xPiv(0)} y={B0 + 20} textAnchor="middle" fontSize={narrow ? 15 : 14} fontWeight={700} fill={F.accent} fontFamily={FONT}>
          {`${lenRez} cm`}
        </text>
        <text x={xPiv(0)} y={B0 + 38} textAnchor="middle" fontSize={narrow ? 13 : 13} fill={F.muted} fontFamily={FONT}>
          wymuszające
        </text>
      </SvgPart>
    </>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function DrganiaIRezonans() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const naEkranie = useNaEkranie(svgRef);
  const motion = scene.motion > 0;
  const tryb = String(useSceneValue("tryb", "energia")) === "rezonans" ? "rezonans" : "energia";

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        tryb === "energia"
          ? "Klocek na sprężynie drga na gładkim torze; słupki pokazują energię kinetyczną, potencjalną sprężystości i ich stałą sumę"
          : "Wahadła Bartona: ciężkie wahadło wymuszające i pięć lekkich wahadeł o różnych długościach na wspólnym sznurku; słupki pokazują ich amplitudy"
      }
    >
      {tryb === "energia" ? <TrybEnergia W={W} motion={motion} naEkranie={naEkranie} /> : <TrybRezonans W={W} motion={motion} naEkranie={naEkranie} />}
    </SvgStage>
  );
}
