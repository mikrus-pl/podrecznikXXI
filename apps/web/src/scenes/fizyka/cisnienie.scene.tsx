/**
 * Ciśnienie (SVG, bez three.js) – fizyka kl. VIII, lekcje t-3-p1-3, t-3-p1-4, t-3-p1-5.
 * Wszystko liczone z modelu (g = 10 N/kg, gęstość wody 1000 kg/m³), nie wpisane na sztywno.
 *
 * Tryby (`tryb`):
 *   "snieg"     – p = F : S. Ta sama osoba (masa `masa`) stoi na świeżym śniegu w butach (2 × 200 cm²), na nartach
 *                 (2 × 1800 cm²) albo na jednej nodze (200 cm²) – pola z zadania 2 lekcji t-3-p1-3, masa domyślnie
 *                 60 kg (600 N jak w tekście lekcji, nie 72 kg z zadania – żeby nie zdradzać wyniku). Przekrój z boku: zagłębienie w śniegu rośnie z ciśnieniem (umownie: 2,2 cm na każdy
 *                 kPa, najwyżej 45 cm). Pod spodem widok z góry: ślady z siatką kwadratów 10 cm × 10 cm i siła
 *                 przypadająca na jeden kwadrat (100 cm²) – to jest „gęstość nacisku”.
 *   "glebokosc" – ciśnienie hydrostatyczne: zbiornik 10 m przy tamie, czujnik na głębokości `glebokosc` (można go
 *                 przeciągać), strzałki ciśnienia z ośmiu kierunków (w danym punkcie jednakowe), słup wody nad
 *                 czujnikiem, parcie na ścianę tamy (rośnie z głębokością) i wykres p(h): p = ρ · g · h,
 *                 10 kPa na każdy metr, 100 kPa na 10 m (tyle, co ciśnienie atmosferyczne). Liczymy samo ciśnienie
 *                 wody (bez powietrza nad nią) – tak jak lekcja.
 *   "prasa"     – podnośnik hydrauliczny: mały tłok S₁ = 10 cm², duży S₂ = 200 cm² (20 razy większy jak w ramce lekcji
 *                 t-3-p1-4; średnica √20 ≈ 4,5 raza), auto o ciężarze 14 000 N (inne liczby niż w zadaniu rachunkowym
 *                 lekcji, żeby scena nie zdradzała odpowiedzi). Siła `sila` na małym tłoku → p = F₁ : S₁,
 *                 to samo ciśnienie w całym oleju (strzałki jednakowej długości przy każdej ściance) → F₂ = p · S₂.
 *                 Przycisk „naciśnij” (pauza / dalej): mały tłok schodzi o 20 cm, auto podnosi się o 1 cm
 *                 (ta sama objętość oleju: 10 cm² · 20 cm = 200 cm² · 1 cm). Przy F₂ < ciężaru auta tłoki stoją.
 *   "szklanka"  – odwrócona szklanka pełna wody (10 cm) przykryta kartką. Strzałki ciśnienia powietrza z każdej strony;
 *                 paski u góry w skali: powietrze od dołu ok. 100 kPa, ciężar wody ok. 1 kPa. `uchyl`: róg kartki się
 *                 unosi, pęcherz powietrza wpływa na górę, powietrze naciska też od środka – kartka i woda spadają
 *                 (przebieg z przyciskiem pauza / dalej).
 *   "slomka"    – picie przez słomkę: `ssanie` = o ile obniżamy ciśnienie w ustach (kPa). Napój wznosi się w słomce
 *                 na wysokość h = Δp : (ρ · g) = 10 cm na każdy 1 kPa; do ust (15 cm nad powierzchnią) dociera przy
 *                 1,5 kPa. `atmosfera = false` – Księżyc: nic nie wpycha napoju. Strzałka w słomce jest skrócona
 *                 bardziej, niż wynika z liczb (naprawdę różnica to 1–2 %) – trzeba to powiedzieć w opisie sceny.
 *   "wysokosc"  – ciśnienie atmosferyczne maleje z wysokością `wysokosc` (m): atmosfera wzorcowa
 *                 p = 1013,25 hPa · (1 − 2,256·10⁻⁵ · h)^5,256 (ok. 12 hPa na pierwsze 100 m, 915 hPa w Zakopanem,
 *                 747 hPa na Rysach, 264 hPa na 10 km). Kropki powietrza rzadsze wyżej (gęstość z tego samego modelu),
 *                 barometr z prawej. Podpisy miejsc są przyciskami (ustawiają wysokość).
 *
 * Elementy (id → YAML `parts`):
 *   snieg:     "osoba", "ciezar", "podparcie", "snieg", "slad", "rachunek"
 *   glebokosc: "woda", "czujnik", "slup", "tama", "wykres", "rachunek"
 *   prasa:     "maly-tlok", "duzy-tlok", "olej", "auto", "cisnienie-oleju", "rachunek"
 *   szklanka:  "szklanka", "woda", "kartka", "powietrze", "porownanie"
 *   slomka:    "szklanka", "slomka", "usta", "powietrze", "rachunek"
 *   wysokosc:  "atmosfera", "slup", "barometr", "miejsca", "rachunek"
 *
 * Stan (`params` / `state` / `controls`):
 *   tryb ("snieg");
 *   snieg:     masa (60) kg 40–90, podparcie ("buty" | "narty" | "jeden-but"), but (200) cm², narta (1800) cm²;
 *   glebokosc: glebokosc (3) m 0–10;
 *   prasa:     sila (700) N, s1 (10) cm², s2 (200) cm², auto (14000) N, pompuj (false) – przebieg rusza sam po wejściu w krok;
 *   szklanka:  uchyl (false);
 *   slomka:    ssanie (0) kPa 0–2, atmosfera (true);
 *   wysokosc:  wysokosc (0) m 0–10 000.
 */
import { useRef, type RefObject } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, lerp, svgPoint, useElementSize, viewWidth } from "./svg-wspolne";
import { Btn, G, K, Napis, Strzalka, pl, runLabel, smoothstep, useFollow, useRun } from "./cisnienie-wspolne";

const H = 460;

const num = (v: unknown, d: number) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : d;
};

/** Jednolita strzałka ciśnienia (akcent). */
function Cis({ x1, y1, x2, y2, op = 1, w = 3 }: { x1: number; y1: number; x2: number; y2: number; op?: number; w?: number }) {
  return <Strzalka x1={x1} y1={y1} x2={x2} y2={y2} c={K.cisnienie} w={w} head={9} op={op} />;
}

/* ═════════════════════════ tryb „śnieg”: p = F : S ═════════════════════════ */

function Snieg({ W }: { W: number }) {
  const scene = useScene();
  const motion = scene.motion > 0;
  const masa = clamp(num(useSceneValue("masa", 60), 60), 20, 120);
  const podparcie = String(useSceneValue("podparcie", "buty"));
  const but = clamp(num(useSceneValue("but", 200), 200), 50, 400);
  const narta = clamp(num(useSceneValue("narta", 1800), 1800), 500, 3000);

  const F_N = masa * G;
  const narty = podparcie === "narty";
  const jeden = podparcie === "jeden-but";
  const nSlad = jeden ? 1 : 2;
  const sJeden = narty ? narta : but;
  const S = nSlad * sJeden; // cm²
  const Sm = S / 10000;
  const p = F_N / Sm; // Pa
  const kPa = p / 1000;
  const naKwadrat = (F_N / S) * 100; // N na 100 cm²

  // zapadanie się: umownie 2,2 cm na 1 kPa, najwyżej 45 cm; po zmianie podparcia – świeży śnieg, osoba „staje” od nowa
  const dCel = Math.min(45, 2.2 * kPa);
  const run = useRun(`${podparcie}|${scene.step}`, 0.9, motion);
  const dF = useFollow(dCel, 4, motion).v;
  const d = dF * smoothstep(run.t / 0.9);

  // ── przekrój z boku: k px = 1 cm ──
  const k = 1.2;
  const ys = 300; // powierzchnia śniegu
  const sD = 50 * k; // grubość warstwy śniegu (50 cm)
  const gY = ys + sD;
  const nartaL = narta / 10; // długość narty [cm] przy szerokości 10 cm
  const butL = but / 10; // długość buta [cm] przy szerokości 10 cm (200 cm² → 20 cm)
  const px = Math.round(clamp(W * 0.6, (nartaL * k) / 2 + 16, W - (nartaL * k) / 2 - 20)); // oś osoby
  const fy = ys + d * k; // podeszwy
  const bl = butL * k;
  // zasięg śladu w przekroju
  const xA = narty ? px - (nartaL * k) / 2 + 4 : px - bl / 2 - 4;
  const xB = narty ? px + (nartaL * k) / 2 + 4 : px + bl / 2 + 8;

  // ── widok z góry: siatka 10 cm ──
  const kt = Math.min(1.8, (W - 40) / (nartaL || 180));
  const sq = 10 * kt;
  const tvY = 384;
  const rowH = sq;
  const tvLen = narty ? nartaL * kt : butL * kt;
  const tvX = W / 2 - tvLen / 2;

  // ── rachunek ──
  const l1 = `F = ${pl(masa, 0)} kg · 10 N/kg = ${pl(F_N, 0)} N`;
  const l2 = `S = ${nSlad === 2 ? `2 · ${pl(sJeden, 0)} cm^2 = ` : ""}${pl(S, 0)} cm^2 = ${pl(Sm, 4)} m^2`;
  const l3 = `p = F : S = ${pl(p, 0)} Pa = ${pl(kPa, 1)} kPa`;

  const pathSnieg = `M0,${ys} L${xA},${ys} L${xA},${fy} L${xB},${fy} L${xB},${ys} L${W},${ys} L${W},${gY} L0,${gY} Z`;

  // ── osoba (z boku, twarzą w prawo); wymiary w cm × k ──
  const skin = "#3b3a56";
  const skinTyl = "#2c2b42";
  const edge = F.muted;
  const hip = fy - 88 * k;
  const sh = fy - 138 * k;
  const legW = 8.5 * k;
  const butH = 8 * k;
  const nogaTyl = jeden ? (
    <path d={`M${px - 3},${hip} L${px + 13 * k},${hip + 30 * k} L${px - 3 * k},${hip + 50 * k}`} fill="none" stroke={skinTyl} strokeWidth={legW} strokeLinecap="round" strokeLinejoin="round" />
  ) : (
    <line x1={px - 4} y1={hip} x2={px - 6 * k} y2={fy - butH} stroke={skinTyl} strokeWidth={legW} strokeLinecap="round" />
  );
  const butTylX = jeden ? px - 10 * k : px - 6 * k - bl / 2 + 3;
  const butTylY = jeden ? hip + 46 * k : fy - butH;
  const strzX = px + 34 * k;

  return (
    <>
      <SvgPart id="rachunek" anchor={[W - 30, 22]}>
        <rect x={6} y={4} width={W - 12} height={78} fill="transparent" />
        <Napis x={14} y={24} s={l1} c={K.ciezar} w={600} />
        <Napis x={14} y={48} s={l2} c={F.text} w={600} />
        <Napis x={14} y={72} s={l3} c={K.cisnienie} w={700} />
      </SvgPart>

      {/* ziemia pod śniegiem */}
      <rect x={0} y={gY} width={W} height={12} fill="#2a2535" />
      <line x1={0} y1={gY} x2={W} y2={gY} stroke="#5a5068" strokeWidth={1.5} />

      {/* osoba */}
      <SvgPart id="osoba" anchor={[px - 34 * k, sh + 10]}>
        {nogaTyl}
        <rect x={butTylX} y={butTylY} width={bl} height={butH} rx={3.5} fill="#46435e" stroke={edge} strokeWidth={1} />
        <line x1={px + 4} y1={hip} x2={px + 4} y2={fy - butH} stroke={skin} strokeWidth={legW} strokeLinecap="round" />
        <rect x={px + 4 - bl / 2 + 4} y={fy - butH} width={bl} height={butH} rx={3.5} fill="#56536f" stroke={edge} strokeWidth={1} />
        <rect x={px - 12 * k} y={sh - 4} width={24 * k} height={hip - sh + 12} rx={10} fill={skin} stroke={edge} strokeWidth={1.4} />
        <line x1={px + 3} y1={sh + 6} x2={px + 14 * k} y2={hip - 4} stroke={skin} strokeWidth={7 * k} strokeLinecap="round" />
        <line x1={px + 3} y1={sh + 6} x2={px + 14 * k} y2={hip - 4} stroke={edge} strokeWidth={1} strokeOpacity={0.5} />
        <circle cx={px + 2} cy={sh - 17 * k} r={11 * k} fill={skin} stroke={edge} strokeWidth={1.4} />
        <rect x={px - 9 * k} y={sh - 31 * k} width={22 * k} height={9 * k} rx={4.5 * k} fill={F.plus} fillOpacity={0.55} />
        <rect x={px - 30} y={sh - 40 * k} width={60} height={fy - sh + 44 * k} fill="transparent" />
      </SvgPart>

      {/* ciężar osoby */}
      <SvgPart id="ciezar" anchor={[strzX + 22, hip - 50 * k]}>
        <Strzalka x1={strzX} y1={hip - 40 * k} x2={strzX} y2={hip - 40 * k + F_N * 0.1} c={K.ciezar} w={4} />
        <Napis x={strzX + 10} y={hip - 40 * k + F_N * 0.05 + 6} s={`F = ${pl(F_N, 0)} N`} c={K.ciezar} w={700} halo />
      </SvgPart>

      {/* narty / buty – podparcie */}
      <SvgPart id="podparcie" anchor={[narty ? xB - 14 : xB + 18, fy + 14]}>
        {narty ? (
          <path d={`M${xA},${fy - 2} L${xB - 12},${fy - 2} Q${xB},${fy - 2} ${xB + 4},${fy - 13}`} fill="none" stroke={F.cold} strokeWidth={4} strokeLinecap="round" />
        ) : (
          <rect x={xA} y={fy - butH - 2} width={xB - xA} height={butH + 4} fill="transparent" stroke={F.cold} strokeWidth={1.2} strokeDasharray="3 3" rx={3} />
        )}
      </SvgPart>

      {/* śnieg (z wgłębieniem pod podparciem) */}
      <SvgPart id="snieg" anchor={[26, ys + sD / 2]}>
        <path d={pathSnieg} fill="#dfe6f5" fillOpacity={0.2} />
        <path d={`M0,${ys} L${xA},${ys} L${xA},${fy} L${xB},${fy} L${xB},${ys} L${W},${ys}`} fill="none" stroke="#e8eef9" strokeWidth={2} strokeLinejoin="round" />
        {/* ubity śnieg pod podeszwą (umownie) */}
        {d > 1 && <rect x={xA} y={fy} width={xB - xA} height={Math.min(gY - fy, 4 + d * 0.3 * k)} fill="#e8eef9" fillOpacity={0.28} />}
        <Napis x={14} y={gY - 10} s={`zapada się: ${pl(d, 0)} cm`} c="#e8eef9" fs={16} w={600} halo />
      </SvgPart>

      {/* widok z góry */}
      <SvgPart id="slad" anchor={[tvX - 18 < 20 ? 20 : tvX - 18, tvY + rowH]}>
        <Napis x={14} y={tvY - 7} s="ślad z góry:" c={F.muted} fs={16} />
        {Array.from({ length: nSlad }, (_, r) => {
          const y = tvY + r * (rowH + 6);
          const n = Math.round(tvLen / sq);
          return (
            <g key={r}>
              <rect x={tvX} y={y} width={tvLen} height={rowH} rx={3} fill={F.cold} fillOpacity={0.16} stroke={F.cold} strokeWidth={1.4} />
              {Array.from({ length: n - 1 }, (_, i) => (
                <line key={i} x1={tvX + (i + 1) * sq} y1={y} x2={tvX + (i + 1) * sq} y2={y + rowH} stroke={F.cold} strokeOpacity={0.55} strokeWidth={1} />
              ))}
            </g>
          );
        })}
        <Napis x={W / 2} y={tvY + 2 * (rowH + 6) + 14} a="middle" s={`na każde 100 cm^2 przypada ${pl(naKwadrat, 0)} N`} c={K.cisnienie} w={600} />
      </SvgPart>
    </>
  );
}

/* ═════════════════════════ tryb „głębokość”: ciśnienie hydrostatyczne ═════════════════════════ */

function Glebokosc({ W, svgRef }: { W: number; svgRef: RefObject<SVGSVGElement | null> }) {
  const scene = useScene();
  const h = clamp(num(useSceneValue("glebokosc", 3), 3), 0, 10);
  const surf = 118;
  const kM = 28; // px na 1 m
  const bottom = surf + 10.6 * kM; // dno trochę poniżej 10 m – czujnik nie leży na dnie
  const tL = 16;
  const tR = Math.round(W * 0.47);
  const damTop = 10;
  const damBot = 46;
  const gx0 = tR + damBot + 22;
  const gx1 = W - 24;
  const xs = Math.round(tL + 34 + (tR - tL - 34) * 0.5);
  const yS = surf + h * kM;
  const pKpa = (1000 * G * h) / 1000;
  const kA = 0.32; // px na 1 kPa
  const drag = useRef(false);

  const setFromY = (clientX: number, clientY: number) => {
    const pt = svgPoint(svgRef.current, clientX, clientY);
    if (!pt) return;
    const v = Math.round(clamp((pt.y - surf) / kM, 0, 10) * 2) / 2;
    if (v !== h) scene.setValue("glebokosc", v);
  };

  const l1 = `głębokość h = ${pl(h, 1)} m`;
  const l2 = `p = ρ · g · h = ${pl(pKpa * 1000, 0)} Pa = ${pl(pKpa, 0)} kPa`;
  const l3 = h >= 9.99 ? "10 m wody: 100 kPa – tyle, co atmosfera" : "każdy metr głębiej: o 10 kPa więcej";
  const gxOf = (kpa: number) => gx0 + ((gx1 - gx0) * kpa) / 100;

  const len = pKpa * kA;
  const dirs = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4);

  return (
    <>
      <SvgPart id="rachunek" anchor={[W - 30, 22]}>
        <rect x={6} y={4} width={W - 12} height={80} fill="transparent" />
        <Napis x={14} y={24} s={l1} c={F.text} w={600} />
        <Napis x={14} y={48} s={l2} c={K.cisnienie} w={700} />
        <Napis x={14} y={72} s={l3} c={F.muted} w={500} />
      </SvgPart>

      {/* woda */}
      <SvgPart id="woda" anchor={[tL + 54, bottom - 20]}>
        <rect x={tL} y={surf} width={tR - tL} height={bottom - surf} fill={K.ciecz} fillOpacity={0.14 + 0.0} />
        {/* woda ciemnieje w głąb – im głębiej, tym więcej wody nad nami */}
        <rect x={tL} y={surf} width={tR - tL} height={bottom - surf} fill="url(#cis-glebia)" />
        <line x1={tL} y1={surf} x2={tR} y2={surf} stroke={K.ciecz} strokeWidth={2.2} />
        <line x1={tL - 2} y1={bottom} x2={tR + damBot} y2={bottom} stroke={F.dim} strokeWidth={2} />
        {/* podziałka głębokości */}
        {Array.from({ length: 11 }, (_, i) => (
          <g key={i}>
            <line x1={tL} y1={surf + i * kM} x2={tL + (i % 2 === 0 ? 12 : 7)} y2={surf + i * kM} stroke={F.muted} strokeWidth={1.2} />
            {i % 2 === 0 && i > 0 && (
              <text x={tL + 16} y={surf + i * kM + 5} fontSize={15} fill={F.muted} fontFamily={FONT}>
                {`${i} m`}
              </text>
            )}
          </g>
        ))}
      </SvgPart>
      <defs>
        <linearGradient id="cis-glebia" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={K.ciecz} stopOpacity={0} />
          <stop offset="1" stopColor={K.ciecz} stopOpacity={0.28} />
        </linearGradient>
      </defs>

      {/* tama */}
      <SvgPart id="tama" anchor={[tR + damBot / 2 + 4, surf + 4 * kM]}>
        <path d={`M${tR},${surf - 16} L${tR + damTop},${surf - 16} L${tR + damBot},${bottom} L${tR},${bottom} Z`} fill="#3a3850" stroke={F.metal} strokeWidth={1.4} />
        {Array.from({ length: 10 }, (_, i) => {
          const dd = i + 1;
          const y = surf + dd * kM - kM / 2;
          const l = 10 * (dd - 0.5) * kA;
          return <Cis key={i} x1={tR - 3 - l} y1={y} x2={tR - 2} y2={y} op={0.6} w={2.2} />;
        })}
      </SvgPart>

      {/* słup wody nad czujnikiem */}
      {h > 0.2 && (
        <SvgPart id="slup" anchor={[xs + 34, surf + (yS - surf) / 2]}>
          <rect x={xs - 16} y={surf} width={32} height={yS - surf} fill={F.cold} fillOpacity={0.14} stroke={F.cold} strokeOpacity={0.6} strokeDasharray="4 4" />
        </SvgPart>
      )}

      {/* czujnik + strzałki z każdej strony */}
      <clipPath id="cis-woda-clip">
        <rect x={tL} y={surf} width={tR - tL} height={bottom - surf} />
      </clipPath>
      <SvgPart id="czujnik" anchor={[xs - 34, yS]}>
        <g clipPath="url(#cis-woda-clip)">
        {len > 1 &&
          dirs.map((a, i) => {
            const ux = Math.cos(a);
            const uy = Math.sin(a);
            const r0 = 9;
            return <Cis key={i} x1={xs + ux * (r0 + len)} y1={yS + uy * (r0 + len)} x2={xs + ux * r0} y2={yS + uy * r0} w={2.6} />;
          })}
        </g>
        <circle cx={xs} cy={yS} r={7} fill={F.ink} stroke={F.text} strokeWidth={2} />
        <circle
          cx={xs}
          cy={yS}
          r={24}
          fill="transparent"
          style={{ cursor: "ns-resize", touchAction: "none" }}
          onPointerDown={(e) => {
            e.stopPropagation();
            drag.current = true;
            (e.target as Element).setPointerCapture?.(e.pointerId);
          }}
          onPointerMove={(e) => drag.current && setFromY(e.clientX, e.clientY)}
          onPointerUp={() => (drag.current = false)}
          onPointerCancel={() => (drag.current = false)}
        />
      </SvgPart>

      {/* wykres p(h) */}
      <SvgPart id="wykres" anchor={[gx1 - 6, surf - 18]}>
        <line x1={gx0} y1={surf} x2={gx0} y2={bottom} stroke={F.muted} strokeWidth={1.4} />
        <line x1={gx0} y1={surf} x2={gx1} y2={surf} stroke={F.muted} strokeWidth={1.4} />
        {[0, 50, 100].map((v) => (
          <g key={v}>
            <line x1={gxOf(v)} y1={surf} x2={gxOf(v)} y2={surf - 5} stroke={F.muted} />
            <line x1={gxOf(v)} y1={surf} x2={gxOf(v)} y2={bottom} stroke={F.line} strokeDasharray="2 5" />
            {/* na wąskim wykresie bez podpisu „50” (nachodziłby na „100 kPa”) */}
            {(v !== 50 || gx1 - gx0 > 150) && <text x={gxOf(v)} y={surf - 9} textAnchor={v === 0 ? "start" : v === 100 ? "end" : "middle"} fontSize={15} fill={F.muted} fontFamily={FONT}>
              {v === 100 ? "100 kPa" : String(v)}
            </text>}
          </g>
        ))}
        <line x1={gxOf(0)} y1={surf} x2={gxOf(100)} y2={surf + 10 * kM} stroke={K.cisnienie} strokeWidth={2.4} />
        <line x1={xs + 26} y1={yS} x2={gxOf(pKpa)} y2={yS} stroke={F.text} strokeOpacity={0.35} strokeDasharray="4 5" />
        <circle cx={gxOf(pKpa)} cy={yS} r={5.5} fill={K.cisnienie} stroke={F.ink} strokeWidth={1.5} />
        <Napis x={gxOf(pKpa) + (pKpa > 60 ? -10 : 10)} y={yS - 10} a={pKpa > 60 ? "end" : "start"} s={`${pl(pKpa, 0)} kPa`} c={K.cisnienie} w={700} halo />
        <rect x={gx0 - 4} y={surf - 26} width={gx1 - gx0 + 8} height={bottom - surf + 30} fill="transparent" />
      </SvgPart>
    </>
  );
}

/* ═════════════════════════ tryb „prasa”: podnośnik hydrauliczny ═════════════════════════ */

function Auto({ x, y }: { x: number; y: number }) {
  // auto z boku, koła na wysokości y (spód kół)
  return (
    <g>
      <path d={`M${x - 58},${y - 14} L${x - 58},${y - 30} Q${x - 56},${y - 34} ${x - 48},${y - 35} L${x - 28},${y - 36} L${x - 14},${y - 52} L${x + 22},${y - 52} L${x + 38},${y - 36} L${x + 54},${y - 33} Q${x + 60},${y - 30} ${x + 60},${y - 22} L${x + 60},${y - 14} Z`} fill="#3b3a56" stroke={F.metal} strokeWidth={1.6} />
      <path d={`M${x - 10},${y - 47} L${x + 2},${y - 47} L${x + 2},${y - 37} L${x - 22},${y - 37} Z M${x + 7},${y - 47} L${x + 20},${y - 47} L${x + 31},${y - 37} L${x + 7},${y - 37} Z`} fill={F.cold} fillOpacity={0.35} />
      <circle cx={x - 34} cy={y - 10} r={10} fill={F.ink} stroke={F.metal} strokeWidth={2} />
      <circle cx={x + 36} cy={y - 10} r={10} fill={F.ink} stroke={F.metal} strokeWidth={2} />
    </g>
  );
}

function Prasa({ W }: { W: number }) {
  const scene = useScene();
  const motion = scene.motion > 0;
  const F1 = clamp(num(useSceneValue("sila", 700), 700), 0, 2000);
  const s1 = clamp(num(useSceneValue("s1", 10), 10), 1, 100);
  const s2 = clamp(num(useSceneValue("s2", 200), 200), 10, 2000);
  const Fa = clamp(num(useSceneValue("auto", 14000), 14000), 1000, 50000);
  const pompuj = !!useSceneValue("pompuj", false);

  const p = F1 / (s1 / 10000); // Pa
  const pKpa = p / 1000;
  const F2 = p * (s2 / 10000);
  const ratio = s2 / s1;
  const unosi = F2 >= Fa - 1e-6;

  // przebieg: mały tłok w dół o 20 cm (4 px/cm), duży w górę o 20 · S₁ : S₂ cm
  const dur = 2.6;
  const run = useRun(`${scene.step}|${unosi}`, dur, motion, pompuj && unosi);
  const prog = unosi ? smoothstep(run.t / dur) : 0;
  const drogaMaly = 20; // cm
  const drogaDuzy = (drogaMaly * s1) / s2;
  const kCm = 4;

  // ── geometria ──
  const xs = Math.round(clamp(W * 0.2, 70, 140));
  const xl = Math.round(clamp(W * 0.64, xs + 150, W - 80));
  const ws = 8; // pół szerokości małego cylindra
  const wl = ws * Math.sqrt(ratio); // średnica rośnie jak pierwiastek z pola
  const cylTop = 214;
  const pipeY = 384;
  const pipeH = 20;
  const yS0 = 248; // spoczynkowe położenie małego tłoka
  const yp1 = yS0 + prog * drogaMaly * kCm; // spód małego tłoka (dotyka oleju)
  const yp2 = 304 - prog * drogaDuzy * kCm; // spód dużego tłoka
  const tl = 12; // grubość tłoka

  const l1 = `F_1 = ${pl(F1, 0)} N na S_1 = ${pl(s1, 0)} cm^2`;
  const l2 = `p = F_1 : S_1 = ${pl(p, 0)} Pa = ${pl(pKpa, 0)} kPa`;
  const l3 = `F_2 = p · S_2 = ${pl(F2, 0)} N (${pl(ratio, 0)} × F_1)`;
  const werdykt = F1 <= 0 ? "nikt nie naciska" : Math.abs(F2 - Fa) < 0.5 ? "F_2 = ciężar auta" : unosi ? "F_2 > ciężar auta" : "F_2 < ciężar – auto stoi";
  const btn = runLabel(run, dur, "naciśnij");

  const pLen = clamp(pKpa * 0.035, 0, 30);
  const oil = K.ciecz;

  return (
    <>
      <SvgPart id="rachunek" anchor={[W - 30, 22]}>
        <rect x={6} y={4} width={W - 12} height={78} fill="transparent" />
        <Napis x={14} y={24} s={l1} c={F.text} w={600} />
        <Napis x={14} y={48} s={l2} c={K.cisnienie} w={700} />
        <Napis x={14} y={72} s={l3} c={F.text} w={600} />
      </SvgPart>

      {/* olej */}
      <SvgPart id="olej" anchor={[(xs + xl) / 2, pipeY + pipeH / 2]}>
        <path
          d={`M${xs - ws},${yp1} L${xs + ws},${yp1} L${xs + ws},${pipeY} L${xl - wl},${pipeY} L${xl - wl},${yp2} L${xl + wl},${yp2} L${xl + wl},${pipeY + pipeH} L${xs - ws},${pipeY + pipeH} Z`}
          fill={oil}
          fillOpacity={0.3}
        />
        {/* ścianki */}
        <path
          d={`M${xs - ws - 3},${cylTop} L${xs - ws - 3},${pipeY + pipeH + 3} L${xl + wl + 3},${pipeY + pipeH + 3} L${xl + wl + 3},${cylTop - 40} M${xs + ws + 3},${cylTop} L${xs + ws + 3},${pipeY - 3} L${xl - wl - 3},${pipeY - 3} L${xl - wl - 3},${cylTop - 40}`}
          fill="none"
          stroke={F.metal}
          strokeWidth={2.4}
          strokeLinejoin="round"
        />
      </SvgPart>

      {/* strzałki ciśnienia: jednakowe w całym oleju */}
      {pLen > 2 && (
        <SvgPart id="cisnienie-oleju" anchor={[xl + wl + 30, pipeY - 20]}>
          {/* na małym tłoku (w górę) */}
          <Cis x1={xs} y1={yp1 + pLen + 3} x2={xs} y2={yp1 + 2} w={2.4} />
          {/* na ściankach małego cylindra */}
          {[0.45, 0.8].map((f, i) => {
            const y = lerp(yp1 + 30, pipeY - 6, f);
            return (
              <g key={i}>
                <Cis x1={xs - ws + pLen * 0.1} y1={y} x2={xs - ws - 1} y2={y} w={2} />
              </g>
            );
          })}
          {/* na dnie przewodu */}
          {[0.3, 0.55, 0.8].map((f, i) => {
            const x = lerp(xs + 20, xl - wl - 14, f);
            return <Cis key={i} x1={x} y1={pipeY + pipeH - 2 - Math.min(pLen, pipeH - 4)} x2={x} y2={pipeY + pipeH} w={2} />;
          })}
          {/* pod dużym tłokiem (w górę) */}
          {Array.from({ length: 5 }, (_, i) => {
            const x = xl - wl + (wl * 2 * (i + 0.5)) / 5;
            return <Cis key={i} x1={x} y1={yp2 + pLen + 3} x2={x} y2={yp2 + 2} w={2.4} />;
          })}
          {/* na ściankach dużego cylindra */}
          {[0.5, 0.85].map((f, i) => {
            const y = lerp(yp2 + 40, pipeY - 6, f);
            return (
              <g key={i}>
                <Cis x1={xl - wl + pLen + 2} y1={y} x2={xl - wl - 1} y2={y} w={2} />
                <Cis x1={xl + wl - pLen - 2} y1={y} x2={xl + wl + 1} y2={y} w={2} />
              </g>
            );
          })}
          <Napis x={xl} y={yp2 + pLen + 26} a="middle" s={`F_2 = ${pl(F2, 0)} N`} c={K.cisnienie} w={700} halo />
        </SvgPart>
      )}

      {/* mały tłok + tłoczysko + siła F1 */}
      <SvgPart id="maly-tlok" anchor={[xs - 34, yp1 - 30]}>
        <rect x={xs - ws} y={yp1 - tl} width={ws * 2} height={tl} rx={2} fill="#56536f" stroke={F.metal} strokeWidth={1.4} />
        <line x1={xs} y1={yp1 - tl} x2={xs} y2={yp1 - 56} stroke={F.metal} strokeWidth={4} />
        <rect x={xs - 18} y={yp1 - 62} width={36} height={8} rx={3} fill="#56536f" stroke={F.metal} strokeWidth={1.2} />
        {F1 > 0 && <Strzalka x1={xs} y1={yp1 - 108} x2={xs} y2={yp1 - 64} c={K.sila} w={4} />}
        {F1 > 0 && <Napis x={xs + 12} y={yp1 - 86} s={`F_1 = ${pl(F1, 0)} N`} c={K.sila} w={700} halo />}
        {prog > 0.02 && (
          <g>
            <line x1={xs - ws - 16} y1={yS0} x2={xs - ws - 16} y2={yp1} stroke={F.text} strokeWidth={1.4} />
            <line x1={xs - ws - 21} y1={yS0} x2={xs - ws - 11} y2={yS0} stroke={F.text} strokeWidth={1.4} />
            <line x1={xs - ws - 21} y1={yp1} x2={xs - ws - 11} y2={yp1} stroke={F.text} strokeWidth={1.4} />
            <Napis x={xs - ws - 22} y={(yS0 + yp1) / 2 + 5} a="end" s={`${pl(drogaMaly * prog, 0)} cm`} c={F.text} w={600} fs={16} halo />
          </g>
        )}
        <rect x={xs - 30} y={yp1 - 112} width={60} height={112} fill="transparent" />
      </SvgPart>

      {/* duży tłok + auto */}
      <SvgPart id="duzy-tlok" anchor={[xl - wl - 26, yp2 - 4]}>
        <rect x={xl - wl} y={yp2 - tl} width={wl * 2} height={tl} rx={3} fill="#56536f" stroke={F.metal} strokeWidth={1.4} />
        <rect x={xl - 6} y={yp2 - tl - 22} width={12} height={22} fill="#56536f" stroke={F.metal} strokeWidth={1.2} />
        <rect x={xl - 66} y={yp2 - tl - 30} width={132} height={8} rx={3} fill="#56536f" stroke={F.metal} strokeWidth={1.2} />
      </SvgPart>
      <SvgPart id="auto" anchor={[xl - 70, yp2 - tl - 70]}>
        <Auto x={xl} y={yp2 - tl - 30} />
        <Strzalka x1={xl + 70} y1={yp2 - tl - 62} x2={xl + 70} y2={yp2 - tl - 22} c={K.ciezar} w={4} />
        <Napis x={xl + 62} y={yp2 - tl - 68} s={`${pl(Fa, 0)} N`} c={K.ciezar} w={700} halo />
        <Napis x={xl - 4} y={yp2 - tl - 98} a="middle" s={prog > 0.98 ? `auto w górę o ${pl(drogaDuzy, 1)} cm` : werdykt} c={unosi ? K.cisnienie : F.muted} w={600} fs={16} halo />
      </SvgPart>

      {unosi && <Btn x={Math.round((xs + xl) / 2 - 70)} y={H - 48} w={140} label={btn.label} icon={btn.icon} on={run.toggle} />}
    </>
  );
}

/* ═════════════════════════ tryb „szklanka”: kartka trzyma wodę ═════════════════════════ */

function Szklanka({ W }: { W: number }) {
  const scene = useScene();
  const motion = scene.motion > 0;
  const uchyl = !!useSceneValue("uchyl", false);
  const dur = 2.6;
  const run = useRun(`${uchyl}|${scene.step}`, dur, motion, uchyl);
  const t = uchyl ? run.t : 0;
  const btn = runLabel(run, dur, "jeszcze raz");

  const cx = Math.round(W / 2);
  const gTop = 166; // dno szklanki (teraz na górze)
  const gH = 148; // 10 cm wody
  const mouth = gTop + gH; // wylot (na dole) – tu leży kartka
  const wTop = 44; // pół szerokości przy dnie
  const wBot = 54; // pół szerokości przy wylocie
  const tray = H - 36;

  // etapy: 0–0,4 s uchylenie; 0,3–1,2 s pęcherz w górę; 1,2–2,2 s kartka i woda spadają
  const tilt = smoothstep(t / 0.4);
  const bub = smoothstep((t - 0.3) / 0.9);
  const fall = smoothstep((t - 1.2) / 1.0);
  const powietrzeWsrodku = t > 0.9;
  const airH = powietrzeWsrodku ? 10 + 6 * smoothstep((t - 0.9) / 0.3) : 0; // warstwa powietrza u góry
  const waterGone = fall > 0;
  const dropY = fall * (tray - mouth - 7);

  const halfAt = (y: number) => wTop + ((wBot - wTop) * (y - gTop)) / gH;
  const glassPath = `M${cx - wBot},${mouth} L${cx - wTop},${gTop} L${cx + wTop},${gTop} L${cx + wBot},${mouth}`;
  const waterTop = gTop + 3 + airH;
  const waterPoly = (dy: number, top: number) => `M${cx - halfAt(top) + 2},${top + dy} L${cx + halfAt(top) - 2},${top + dy} L${cx + wBot - 2},${mouth + dy} L${cx - wBot + 2},${mouth + dy} Z`;

  const lenA = 34; // 100 kPa
  const barW = Math.min(W - 40, 360);

  return (
    <>
      <SvgPart id="porownanie" anchor={[W - 30, 22]}>
        <rect x={6} y={4} width={W - 12} height={120} fill="transparent" />
        <Napis x={14} y={24} s={`powietrze od dołu: ok. 100 kPa`} c={K.cisnienie} w={700} />
        <rect x={14} y={32} width={barW} height={7} rx={3} fill={K.cisnienie} />
        <Napis x={14} y={62} s={`ciężar wody (10 cm): ok. 1 kPa`} c={F.cold} w={700} />
        <rect x={14} y={70} width={Math.max(2, barW / 100)} height={7} rx={1} fill={F.cold} />
        <Napis
          x={14}
          y={104}
          s={!uchyl || t < 0.9 ? "w górę 100 razy mocniej – kartka trzyma" : "powietrze także od środka – woda spada"}
          c={!uchyl || t < 0.9 ? F.text : F.plus}
          w={600}
        />
      </SvgPart>

      {/* tacka/zlew */}
      <path d={`M${cx - 130},${tray - 14} L${cx - 120},${tray} L${cx + 120},${tray} L${cx + 130},${tray - 14}`} fill="none" stroke={F.dim} strokeWidth={2} />
      {waterGone && (
        <ellipse cx={cx} cy={tray - 4} rx={30 + 80 * fall} ry={3 + 2 * fall} fill={K.ciecz} fillOpacity={0.45 * fall} />
      )}

      {/* woda */}
      <SvgPart id="woda" anchor={[cx - wBot - 22, (gTop + mouth) / 2]}>
        {(!waterGone || fall < 0.98) && (
          <path d={waterPoly(dropY, waterTop)} fill={K.ciecz} fillOpacity={0.5 * (1 - fall * 0.8)} />
        )}
      </SvgPart>

      {/* pęcherz powietrza */}
      {uchyl && t > 0.3 && t < 1.05 && (
        <circle cx={cx + wBot - 12 - 6 * bub} cy={lerp(mouth - 8, gTop + 12, bub)} r={7} fill="none" stroke={F.text} strokeWidth={1.6} />
      )}

      {/* szklanka */}
      <SvgPart id="szklanka" anchor={[cx + wBot + 22, gTop + 20]}>
        <path d={glassPath} fill="none" stroke={K.szklo} strokeWidth={3} strokeLinejoin="round" />
        <line x1={cx - wTop - 2} y1={gTop - 2} x2={cx + wTop + 2} y2={gTop - 2} stroke={K.szklo} strokeWidth={6} />
        {!powietrzeWsrodku && (
          <g>
            <line x1={cx + wTop - 10} y1={gTop + 9} x2={cx + wTop + 22} y2={gTop + 9} stroke={F.muted} strokeWidth={1.2} />
            <Napis x={Math.min(cx + wTop + 26, W - 124)} y={gTop + 14} s="bez powietrza" c={F.muted} fs={16} halo />
          </g>
        )}
        <rect x={cx - wBot - 6} y={gTop - 8} width={wBot * 2 + 12} height={gH + 10} fill="transparent" />
      </SvgPart>

      {/* kartka */}
      <SvgPart id="kartka" anchor={[cx - wBot - 30, mouth + 4]}>
        <g transform={`translate(0 ${dropY}) rotate(${tilt * 7 * (1 - fall)} ${cx - wBot - 8} ${mouth + 2})`}>
          <rect x={cx - wBot - 8} y={mouth} width={wBot * 2 + 16} height={4} rx={1.5} fill="#ece7d6" />
        </g>
      </SvgPart>

      {/* powietrze z każdej strony */}
      <SvgPart id="powietrze" anchor={[cx - wBot - 64, mouth + 26]}>
        {fall < 0.05 &&
          [-0.6, 0, 0.6].map((f, i) => {
            const x = cx + f * wBot;
            return <Cis key={`d${i}`} x1={x} y1={mouth + 8 + lenA} x2={x} y2={mouth + 7} />;
          })}
        {[0.3, 0.75].map((f, i) => {
          const y = lerp(gTop, mouth, f);
          const hw = halfAt(y);
          return (
            <g key={`b${i}`}>
              <Cis x1={cx - hw - 4 - lenA} y1={y} x2={cx - hw - 4} y2={y} />
              <Cis x1={cx + hw + 4 + lenA} y1={y} x2={cx + hw + 4} y2={y} />
            </g>
          );
        })}
        {[-0.5, 0.5].map((f, i) => {
          const x = cx + f * wTop;
          return <Cis key={`g${i}`} x1={x} y1={gTop - 8 - lenA} x2={x} y2={gTop - 7} />;
        })}
        {/* po uchyleniu – powietrze także w środku, nad wodą */}
        {powietrzeWsrodku &&
          [-0.4, 0.4].map((f, i) => {
            const x = cx + f * wTop;
            return <Cis key={`w${i}`} x1={x} y1={gTop + 3} x2={x} y2={gTop + 3 + Math.min(lenA, 14 + 60 * fall)} op={0.9} />;
          })}
      </SvgPart>

      {uchyl && motion && <Btn x={W - 14 - 150} y={H - 96} w={150} label={btn.label} icon={btn.icon} on={run.toggle} />}
    </>
  );
}

/* ═════════════════════════ tryb „słomka” ═════════════════════════ */

function Slomka({ W }: { W: number }) {
  const scene = useScene();
  const motion = scene.motion > 0;
  const ssanie = clamp(num(useSceneValue("ssanie", 0), 0), 0, 5);
  const atm = (useSceneValue("atmosfera", true) as unknown) !== false;
  const pZew = atm ? 100 : 0;
  const dp = atm ? ssanie : 0;
  const hCel = dp * 10; // cm: h = Δp : (ρ g), 1 kPa → 10 cm
  const kCm = 10; // px na 1 cm

  const cx = Math.round(clamp(W / 2 - 40, 130, W - 200));
  const gBot = 430;
  const gTop = 310;
  const gW = 46; // pół szerokości szklanki
  const level = 340; // powierzchnia napoju
  const sx = cx + 12; // słomka
  const sw = 5; // pół szerokości słomki
  const sTop = 190; // tu słomka wchodzi do ust
  const doUst = (level - sTop) / kCm; // 15 cm
  const hF = useFollow(Math.min(hCel, doUst), 3, motion).v;
  const colTop = level - hF * kCm;
  const pije = hCel >= doUst - 1e-6;

  const lenA = 34;
  // w słomce: strzałka skrócona bardziej niż wynika z liczb (umownie, żeby różnicę było widać)
  const lenIn = atm ? lenA * (1 - Math.min(dp, 2) / 2.6) : 0;

  const l1 = atm ? `na zewnątrz: ${pl(pZew, 0)} kPa` : "na zewnątrz: próżnia, 0 kPa";
  const l2 = atm ? `w słomce i w ustach: ${pl(pZew - dp, 1)} kPa` : "w ustach nie da się mniej niż 0 kPa";
  const l3 = !atm ? "nic nie wpycha napoju – nie da się pić" : dp <= 0 ? "ciśnienia równe – poziomy równe" : pije ? `różnica ${pl(dp, 1)} kPa: napój dociera do ust` : `różnica ${pl(dp, 1)} kPa wpycha napój o ${pl(hCel, 0)} cm`;

  // głowa (profil, twarzą w lewo – usta na słomce)
  const hx = sx + 40;
  const hy = sTop - 24;

  return (
    <>
      <SvgPart id="rachunek" anchor={[W - 30, 22]}>
        <rect x={6} y={4} width={W - 12} height={80} fill="transparent" />
        <Napis x={14} y={24} s={l1} c={atm ? K.cisnienie : F.muted} w={700} />
        <Napis x={14} y={48} s={l2} c={F.text} w={600} />
        <Napis x={14} y={72} s={l3} c={atm && dp > 0 ? F.cold : F.muted} w={600} />
      </SvgPart>

      {/* stół */}
      <line x1={0} y1={gBot + 2} x2={W} y2={gBot + 2} stroke={F.line} strokeWidth={2} />

      {/* szklanka z napojem */}
      <SvgPart id="szklanka" anchor={[cx - gW - 22, (gTop + gBot) / 2]}>
        <path d={`M${cx - gW},${level} L${cx + gW},${level} L${cx + gW - 4},${gBot - 2} L${cx - gW + 4},${gBot - 2} Z`} fill={K.ciecz} fillOpacity={0.35} />
        <path d={`M${cx - gW},${gTop} L${cx - gW + 4},${gBot} L${cx + gW - 4},${gBot} L${cx + gW},${gTop}`} fill="none" stroke={K.szklo} strokeWidth={2.4} strokeLinejoin="round" />
        <line x1={cx - gW} y1={level} x2={cx + gW} y2={level} stroke={K.ciecz} strokeWidth={2} />
      </SvgPart>

      {/* słomka */}
      <SvgPart id="slomka" anchor={[sx - 26, sTop + 60]}>
        {hF > 0.05 && <rect x={sx - sw + 1} y={colTop} width={sw * 2 - 2} height={level - colTop} fill={K.ciecz} fillOpacity={0.75} />}
        <rect x={sx - sw + 1} y={level} width={sw * 2 - 2} height={gBot - 10 - level} fill={K.ciecz} fillOpacity={0.75} />
        <rect x={sx - sw} y={sTop} width={sw * 2} height={gBot - 10 - sTop} rx={2} fill="none" stroke={F.text} strokeWidth={1.6} strokeOpacity={0.8} />
        {hF > 0.3 && <line x1={sx + 12} y1={level} x2={sx + 12} y2={colTop} stroke={F.cold} strokeWidth={1.4} />}
        {hF > 1.5 && <Napis x={sx + 18} y={(level + colTop) / 2 + 6} s={`${pl(hF, 0)} cm`} c={F.cold} w={700} fs={16} halo />}
        <rect x={sx - 16} y={sTop} width={32} height={gBot - sTop} fill="transparent" />
      </SvgPart>

      {/* usta / głowa */}
      <SvgPart id="usta" anchor={[hx + 52, hy - 10]}>
        {/* głowa z profilu, twarzą w lewo: czoło, nos, usta na słomce, broda, szyja */}
        <path
          d={`M${hx + 30},${hy + 44} L${hx + 30},${hy + 24} Q${hx + 46},${hy + 8} ${hx + 44},${hy - 22} Q${hx + 40},${hy - 58} ${hx + 2},${hy - 60} Q${sx + 8},${hy - 58} ${sx + 6},${hy - 30} L${sx - 4},${hy - 14} L${sx + 6},${hy - 10} L${sx + 6},${sTop - 6} L${sx + 6},${sTop + 6} Q${sx + 8},${sTop + 20} ${sx + 24},${sTop + 20} L${hx + 6},${hy + 44} Z`}
          fill="#3b3a56"
          stroke={F.muted}
          strokeWidth={1.4}
          strokeLinejoin="round"
        />
        <circle cx={sx + 24} cy={hy - 34} r={2.6} fill={F.text} />
        <path d={`M${sx + 4},${sTop - 6} Q${sx + 10},${sTop - 9} ${sx + 12},${sTop - 4} M${sx + 4},${sTop + 6} Q${sx + 10},${sTop + 9} ${sx + 12},${sTop + 4}`} fill="none" stroke={F.plus} strokeWidth={2.4} strokeLinecap="round" opacity={0.8} />
        {pije && atm && <circle cx={sx + 4} cy={sTop - 1} r={3} fill={K.ciecz} />}
      </SvgPart>

      {/* ciśnienie powietrza */}
      {atm && (
        <SvgPart id="powietrze" anchor={[cx - gW + 4, level - lenA - 22]}>
          {[-0.78, -0.48, -0.18].map((f, i) => {
            const x = cx + f * gW;
            return <Cis key={i} x1={x} y1={level - 4 - lenA} x2={x} y2={level - 3} />;
          })}
          {/* w słomce, nad słupkiem napoju: mniejsze ciśnienie */}
          {!pije && lenIn > 2 && <Cis x1={sx} y1={colTop - 4 - lenIn} x2={sx} y2={colTop - 3} w={2.2} op={0.55} />}
          {dp > 0 && !pije && hF > 2 && <Strzalka x1={sx} y1={level + 30} x2={sx} y2={level + 6} c={F.cold} w={3} head={9} />}
        </SvgPart>
      )}
    </>
  );
}

/* ═════════════════════════ tryb „wysokość”: ciśnienie maleje z wysokością ═════════════════════════ */

/** Atmosfera wzorcowa (troposfera): ciśnienie [hPa] i gęstość względna. */
const pAtm = (h: number) => 1013.25 * Math.pow(1 - 2.25577e-5 * h, 5.25588);
const rhoWzgl = (h: number) => Math.pow(1 - 2.25577e-5 * h, 4.25588);

const MIEJSCA = [
  { h: 0, nazwa: "Bałtyk", opis: "0 m" },
  { h: 850, nazwa: "Zakopane", opis: "850 m" },
  { h: 2499, nazwa: "Rysy", opis: "2499 m" },
  { h: 10000, nazwa: "samolot", opis: "10 000 m" },
];

function Wysokosc({ W }: { W: number }) {
  const scene = useScene();
  const hm = clamp(num(useSceneValue("wysokosc", 0), 0), 0, 10000);
  const yOf = (h: number) => 420 - (h / 10000) * 300;
  const p = pAtm(hm);
  const p0 = pAtm(0);
  const axX = 30;
  const baroX = W - 58;
  const baroTop = 134;
  const baroBot = 420;
  const yp = (v: number) => baroBot - ((baroBot - baroTop) * v) / 1100;
  const dotsR = baroX - 34;

  const kropki = useRef<{ key: string; pts: { x: number; y: number }[] }>({ key: "", pts: [] });
  const kk = `${Math.round(W)}`;
  if (kropki.current.key !== kk) {
    const rnd = seeded(7);
    const pts: { x: number; y: number }[] = [];
    const x0 = axX + 22;
    const width = dotsR - x0;
    for (let y = 420; y > 120; y -= 8) {
      const h = ((420 - y) / 300) * 10000;
      const n = Math.round((width / 30) * rhoWzgl(h) * 1.6);
      for (let i = 0; i < n; i++) pts.push({ x: x0 + rnd() * width, y: y - rnd() * 8 });
    }
    kropki.current = { key: kk, pts };
  }

  const yH = yOf(hm);
  // góry (Tatry): profil z wierzchołkiem 2499 m, dolina Zakopanego 850 m
  const gx = (f: number) => lerp(axX + 70, dotsR, f);
  const gora = `M${gx(0.18)},${yOf(0)} L${gx(0.3)},${yOf(850)} L${gx(0.42)},${yOf(900)} L${gx(0.55)},${yOf(1900)} L${gx(0.66)},${yOf(2499)} L${gx(0.76)},${yOf(1700)} L${gx(0.86)},${yOf(2100)} L${gx(1)},${yOf(1200)} L${gx(1)},${yOf(0)} Z`;
  const miejsceX: Record<string, number> = { Bałtyk: gx(0.06), Zakopane: gx(0.34), Rysy: gx(0.66), samolot: gx(0.5) };

  return (
    <>
      <SvgPart id="rachunek" anchor={[W - 30, 22]}>
        <rect x={6} y={4} width={W - 12} height={80} fill="transparent" />
        <Napis x={14} y={24} s={`wysokość: ${pl(hm, 0)} m n.p.m.`} c={F.text} w={600} />
        <Napis x={14} y={48} s={`ciśnienie: ${pl(p, 0)} hPa`} c={K.cisnienie} w={700} />
        <Napis x={14} y={72} s={hm < 1 ? "na poziomie morza: ok. 1013 hPa" : `o ${pl(p0 - p, 0)} hPa mniej niż nad morzem`} c={F.muted} w={500} />
      </SvgPart>

      {/* powietrze: im wyżej, tym rzadsze */}
      <SvgPart id="atmosfera" anchor={[dotsR - 30, 150]}>
        <rect x={axX + 22} y={120} width={dotsR - axX - 22} height={300} fill="transparent" />
        {kropki.current.pts.map((q, i) => (
          <circle key={i} cx={q.x} cy={q.y} r={1.6} fill={F.cold} fillOpacity={0.55} />
        ))}
      </SvgPart>

      {/* słup powietrza nad nami */}
      <SvgPart id="slup" anchor={[gx(0.5) + 30, (yH + 120) / 2]}>
        <rect x={gx(0.5) - 14} y={112} width={28} height={Math.max(0, yH - 112)} fill={K.cisnienie} fillOpacity={0.1} stroke={K.cisnienie} strokeOpacity={0.5} strokeDasharray="4 4" />
      </SvgPart>

      {/* morze i góry */}
      <rect x={axX + 22} y={yOf(0)} width={gx(0.2) - axX - 22} height={6} fill={K.ciecz} fillOpacity={0.6} />
      <path d={gora} fill="#2f2d45" stroke={F.dim} strokeWidth={1.4} strokeLinejoin="round" />
      <line x1={axX} y1={yOf(0)} x2={dotsR} y2={yOf(0)} stroke={F.dim} strokeWidth={1.4} />

      {/* oś wysokości */}
      <line x1={axX} y1={yOf(0)} x2={axX} y2={yOf(10000)} stroke={F.muted} strokeWidth={1.4} />
      {Array.from({ length: 11 }, (_, i) => (
        <g key={i}>
          <line x1={axX} y1={yOf(i * 1000)} x2={axX + (i % 2 === 0 ? 10 : 6)} y2={yOf(i * 1000)} stroke={F.muted} strokeWidth={1.2} />
          {i % 2 === 0 && (
            <text x={axX - 4} y={yOf(i * 1000) + 5} textAnchor="end" fontSize={15} fill={F.muted} fontFamily={FONT}>
              {i}
            </text>
          )}
        </g>
      ))}
      <text x={axX - 4} y={yOf(10000) - 14} textAnchor="end" fontSize={15} fill={F.muted} fontFamily={FONT}>
        km
      </text>

      {/* miejsca – klik ustawia wysokość */}
      <SvgPart id="miejsca" anchor={[gx(0.66) + 26, yOf(2499) - 34]}>
        {MIEJSCA.map((m) => {
          const x = miejsceX[m.nazwa]!;
          const y = yOf(m.h);
          const ty = m.h === 10000 ? y + 26 : y - 12;
          const go = () => scene.setValue("wysokosc", m.h);
          return (
            <g
              key={m.nazwa}
              role="button"
              tabIndex={0}
              aria-label={`${m.nazwa}, ${m.opis}`}
              style={{ cursor: "pointer", outline: "none" }}
              onClick={(e) => {
                e.stopPropagation();
                go();
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  go();
                }
              }}
            >
              {m.h === 10000 ? (
                <path d={`M${x - 16},${y} L${x + 14},${y} L${x + 20},${y - 4} L${x + 16},${y + 1} L${x + 4},${y + 2} L${x - 4},${y + 10} L${x - 8},${y + 10} L${x - 4},${y + 2} L${x - 12},${y + 2} L${x - 16},${y + 6} Z`} fill={F.text} fillOpacity={0.85} />
              ) : (
                <circle cx={x} cy={y} r={4.5} fill={F.text} />
              )}
              <rect x={x - 46} y={ty - 18} width={92} height={26} fill="transparent" />
              <text x={x} y={ty} textAnchor="middle" fontSize={15} fontWeight={600} fill={hm === m.h ? F.accent : F.text} fontFamily={FONT} stroke={F.ink} strokeWidth={4} strokeOpacity={0.8} paintOrder="stroke">
                {m.nazwa}
              </text>
            </g>
          );
        })}
      </SvgPart>

      {/* my – znacznik wysokości */}
      <line x1={axX} y1={yH} x2={baroX - 8} y2={yH} stroke={K.cisnienie} strokeWidth={1.6} strokeDasharray="6 5" />
      <circle cx={gx(0.5)} cy={yH} r={6} fill={K.cisnienie} stroke={F.ink} strokeWidth={1.5} />

      {/* barometr */}
      <SvgPart id="barometr" anchor={[baroX - 22, baroTop + 10]}>
        <rect x={baroX} y={baroTop} width={26} height={baroBot - baroTop} rx={6} fill={F.ink} stroke={F.metal} strokeWidth={1.4} />
        <rect x={baroX + 4} y={yp(p)} width={18} height={baroBot - 4 - yp(p)} rx={3} fill={K.cisnienie} fillOpacity={0.8} />
        <line x1={baroX - 4} y1={yp(1013)} x2={baroX + 30} y2={yp(1013)} stroke={F.text} strokeWidth={1.2} strokeDasharray="3 3" />
        <text x={baroX + 13} y={baroBot + 22} textAnchor="middle" fontSize={15} fill={F.muted} fontFamily={FONT}>
          hPa
        </text>
        <text x={baroX - 6} y={yp(p) + 5} textAnchor="end" fontSize={15} fontWeight={700} fill={K.cisnienie} fontFamily={FONT} stroke={F.ink} strokeWidth={4} strokeOpacity={0.85} paintOrder="stroke">
          {pl(p, 0)}
        </text>
      </SvgPart>
    </>
  );
}

/* ═════════════════════════ scena ═════════════════════════ */

const OPISY: Record<string, string> = {
  snieg: "Osoba na śniegu w butach albo na nartach – ten sam nacisk, różne pole powierzchni",
  glebokosc: "Ciśnienie wody rośnie z głębokością",
  prasa: "Podnośnik hydrauliczny: mały i duży tłok połączone olejem",
  szklanka: "Odwrócona szklanka z wodą przykryta kartką",
  slomka: "Picie przez słomkę: powietrze wpycha napój",
  wysokosc: "Ciśnienie atmosferyczne maleje z wysokością",
};

export default function Cisnienie() {
  const tryb = String(useSceneValue("tryb", "snieg"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={OPISY[tryb] ?? OPISY.snieg}>
      <style>{`
        .cis-btn:hover .cis-btn-bg { fill-opacity: .26; }
      `}</style>
      {tryb === "glebokosc" ? (
        <Glebokosc W={W} svgRef={svgRef} />
      ) : tryb === "prasa" ? (
        <Prasa W={W} />
      ) : tryb === "szklanka" ? (
        <Szklanka W={W} />
      ) : tryb === "slomka" ? (
        <Slomka W={W} />
      ) : tryb === "wysokosc" ? (
        <Wysokosc W={W} />
      ) : (
        <Snieg W={W} />
      )}
    </SvgStage>
  );
}
