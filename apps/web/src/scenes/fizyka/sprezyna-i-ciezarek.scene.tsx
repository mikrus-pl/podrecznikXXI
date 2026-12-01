/**
 * Sprężyna i ciężarek (SVG, bez three.js) – fizyka LO kl. I: siła sprężystości, prawo Hooke'a i okres drgań
 * ciężarka na sprężynie a jego masa. zespół: flo1
 *
 * Model: g = 10 N/kg, ciężarki (krążki) po 50 g, czyli po 0,5 N. Sprężyna idealna o współczynniku sprężystości k
 * (domyślnie 10 N/m): siła sprężystości F = k · x (x – wydłużenie). Masa sprężyny pominięta.
 *
 * Tryb "hooke" (domyślny): statyw, pionowa sprężyna, wskaźnik na jej końcu i pionowa linijka w cm (0 przy końcu
 *   nieobciążonej sprężyny, kreski co 1 cm, liczby co 5 cm). Na haczyku wisi n krążków: F = n · 0,5 N, x = F : k
 *   (k = 10 N/m – 5 cm na krążek, k = 25 N/m – 2 cm na krążek). Przyciski „+ ciężarek” / „− ciężarek” w scenie.
 *   Po zmianie ciężarki chwilę drgają (tłumione drgania, ok. 1 s) i stają; w trakcie strzałka siły sprężystości
 *   ma długość k · x(t), a ciężkości – stałą, więc równe są dopiero w spoczynku. Z prawej (wykres) – F(x):
 *   każde ustawienie liczby ciężarków, które uczeń zobaczy, dokłada punkt (po uspokojeniu); od 2 punktów – prosta
 *   przez (0, 0) i punkty, jej nachylenie to k. Odczyty: F, x i iloraz F : x (w N/m).
 *   Elementy: "statyw", "sprezyna", "ciezarki", "linijka", "wskaznik", "sila-sprezystosci", "sila-ciezkosci",
 *   "wykres" (gdy `wykres`), "odczyt".
 *
 * Tryb "okres": ta sama sprężyna z ciężarkiem o masie m (krążki po 50 g) i obok – półprzezroczysty wzorzec 100 g.
 *   Okres T = 2π√(m / k): przy k = 10 N/m – 50 g: 0,44 s; 100 g: 0,63 s; 200 g: 0,89 s; 300 g: 1,09 s;
 *   400 g: 1,26 s. Wydłużenie w równowadze x = m·g / k (100 g → 10 cm) – w skali rysunku. Amplituda drgań na
 *   rysunku 3 cm (umowna – okres od niej nie zależy). Przycisk „zmierz 10 drgań”: oba ciężarki ruszają z dolnego
 *   położenia skrajnego, stoper biegnie, licznik pełnych drgań badanego ciężarka 1…10; po 10 drganiach stoper
 *   staje (t₁₀ z dokładnością 0,01 s), ciężarki w 0,8 s uspokajają się, a wynik (m, t₁₀, T = t₁₀ : 10) trafia do
 *   tabeli (najwyżej 8 wierszy, posortowane według masy; ponowny pomiar tej samej masy – ten sam wiersz).
 *   Zmiana masy w trakcie pomiaru przerywa pomiar. Bez ruchu (ograniczenie ruchu) kliknięcie od razu wpisuje wynik.
 *   Elementy: "statyw", "sprezyna", "ciezarek", "wzorzec" (gdy `wzorzec`), "stoper", "tabela".
 *
 * Stan (`params` / `controls` / `state`):
 *   tryb      "hooke" | "okres"                                                           ("hooke")
 *   k         współczynnik sprężystości w N/m, 5–50                                       (10)
 *   ciezarki  liczba krążków 50 g w trybie "hooke", 0–6                                    (0)
 *   sily      strzałki sił na ciężarkach (ciężkości – fioletowa, sprężystości – żółta)    (true)
 *   wykres    wykres F(x) obok                                                             (true)
 *   prosta    prosta przez (0, 0) i punkty, gdy są co najmniej 2                           (true)
 *   punkty    napis z listą liczb krążków, np. "1,2,3,4" – punkty wykresu od razu w kroku   ("")
 *   masa      masa ciężarka w gramach w trybie "okres", 50–400                              (100)
 *   wzorzec   wzorzec 100 g obok badanej sprężyny                                          (true)
 *   tabela    napis z listą mas, np. "50,100,200,400" – gotowe wiersze tabeli w kroku      ("")
 * Punkty wykresu i wiersze tabeli to stan lokalny: wracają do ustawień kroku przy zmianie kroku albo k.
 */
import { useEffect, useRef, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, MONO, clamp, fmt, liczba, useElementSize, viewWidth } from "./svg-wspolne";
import { Guzik, STYL_GUZIKA, faza, useNaEkranie, usePlayer, useStanKroku } from "./rozpad-jadra-wspolne";
import { Lines, type Linia } from "./dzialo-newtona-wspolne";
import { Ind } from "./laboratorium-obwodow-wspolne";

const H = 460;
const G = 10; // N/kg
const M1 = 0.05; // kg – jeden krążek
const NMAX = 6;
const C_FG = F.violet; // siła ciężkości
const C_FS = F.light; // siła sprężystości

/* ───────────────────────── drobne kształty ───────────────────────── */

/** Sprężyna pionowa: zygzak od y1 do y2. */
function Sprezyna({ x, y1, y2, n = 20, w = 9, opacity = 1 }: { x: number; y1: number; y2: number; n?: number; w?: number; opacity?: number }) {
  const lead = 4;
  const a = y1 + lead;
  const b = y2 - lead;
  let d = `M${x},${y1} L${x},${a}`;
  for (let i = 0; i < n; i++) {
    const y = a + ((b - a) * (i + 1)) / n;
    const side = i === n - 1 ? 0 : i % 2 === 0 ? 1 : -1;
    d += ` L${(x + side * w).toFixed(1)},${y.toFixed(1)}`;
  }
  d += ` L${x},${y2}`;
  return <path d={d} fill="none" stroke={F.metal} strokeWidth={2} strokeLinejoin="round" opacity={opacity} />;
}

const KRAZEK_H = 7;
const KRAZEK_GAP = 1;
const HACZYK = 12;
const wysStosu = (n: number) => HACZYK + n * (KRAZEK_H + KRAZEK_GAP);

/** Haczyk z krążkami; `top` – koniec sprężyny. */
function Krazki({ x, top, n, w = 34, opacity = 1 }: { x: number; top: number; n: number; w?: number; opacity?: number }) {
  return (
    <g opacity={opacity}>
      <line x1={x} y1={top} x2={x} y2={top + HACZYK - 2} stroke={F.metal} strokeWidth={2} />
      <path d={`M${x},${top + HACZYK - 2} q 0,4 -4,4`} fill="none" stroke={F.metal} strokeWidth={2} />
      {Array.from({ length: n }, (_, i) => {
        const y = top + HACZYK + i * (KRAZEK_H + KRAZEK_GAP);
        return <rect key={i} x={x - w / 2} y={y} width={w} height={KRAZEK_H} rx={2.5} fill="#5b607e" stroke={F.metal} strokeWidth={1.3} />;
      })}
    </g>
  );
}

/** Pionowa strzałka siły od (x, y) w górę albo w dół, długość len. */
function StrzalkaPion({ x, y, len, color, up }: { x: number; y: number; len: number; color: string; up?: boolean }) {
  const s = up ? -1 : 1;
  if (len < 2) return <circle cx={x} cy={y} r={3} fill={color} />;
  const head = Math.min(11, len * 0.55);
  const ty = y + s * len;
  const by = ty - s * head;
  return (
    <g>
      <line x1={x} y1={y} x2={x} y2={by} stroke={color} strokeWidth={4} strokeLinecap="round" />
      <path d={`M${x},${ty} L${x - 6.5},${by} L${x + 6.5},${by} Z`} fill={color} />
      <circle cx={x} cy={y} r={3.2} fill={F.ink} stroke={color} strokeWidth={2} />
    </g>
  );
}

function Statyw({ rod, armTo, armY, floor }: { rod: number; armTo: number; armY: number; floor: number }) {
  return (
    <g>
      <rect x={rod - 30} y={floor} width={92} height={10} rx={3} fill="#2a2940" stroke={F.dim} strokeWidth={1.2} />
      <line x1={rod} y1={floor} x2={rod} y2={armY - 10} stroke={F.dim} strokeWidth={5} strokeLinecap="round" />
      <line x1={rod} y1={armY} x2={armTo} y2={armY} stroke={F.dim} strokeWidth={5} strokeLinecap="round" />
      <rect x={rod - 7} y={armY - 7} width={14} height={14} rx={3} fill="#2a2940" stroke={F.dim} strokeWidth={1.4} />
    </g>
  );
}

/** Liczby z napisu „1,2,3” (separator: przecinek, średnik albo spacja). */
function listaLiczb(s: string): number[] {
  return s
    .split(/[;,\s]+/)
    .map((x) => Number(x))
    .filter((x) => Number.isFinite(x));
}

/** Tłumione „dojście” wydłużenia do nowej wartości po zmianie obciążenia (ok. 1 s). */
function useDoscie(target: number, enabled: boolean): number {
  const [x, setX] = useState(target);
  const st = useRef({ x: target, v: 0 });
  useEffect(() => {
    if (!enabled) {
      st.current = { x: target, v: 0 };
      setX(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    let last = t0;
    const w = 10; // rad/s
    const z = 0.32;
    const tick = (now: number) => {
      const dt = Math.min(0.033, Math.max(0, now - last) / 1000);
      last = now;
      const s = st.current;
      const a = -w * w * (s.x - target) - 2 * z * w * s.v;
      s.v += a * dt;
      s.x += s.v * dt;
      const done = (Math.abs(s.x - target) < 0.03 && Math.abs(s.v) < 0.12) || now - t0 > 4000;
      if (done) {
        s.x = target;
        s.v = 0;
      }
      setX(s.x);
      if (!done) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, enabled]);
  return enabled ? x : target;
}

/** „Ładny” krok osi: najmniejszy z 1, 2, 5, 10, 20, przy którym mieści się najwyżej 7 kresek. */
function krokOsi(max: number): number {
  for (const s of [1, 2, 5, 10, 20, 50]) if (max / s <= 7) return s;
  return 100;
}

/* ───────────────────────── tryb „hooke” ───────────────────────── */

function TrybHooke({ W, k, motion }: { W: number; k: number; motion: boolean }) {
  const scene = useScene();
  const nIn = Number(useSceneValue("ciezarki", 0));
  const sily = !!useSceneValue("sily", true);
  const wykres = !!useSceneValue("wykres", true);
  const prosta = !!useSceneValue("prosta", true);
  const punktyIn = String(useSceneValue("punkty", "") ?? "");

  const n = clamp(Math.round(Number.isFinite(nIn) ? nIn : 0), 0, NMAX);
  const narrow = W < 600;
  const fs = narrow ? 16 : 15;

  // fizyka
  const Fn = n * M1 * G; // N
  const xcm = (Fn / k) * 100; // cm
  const xAnim = useDoscie(xcm, motion);
  const Fs = (k * xAnim) / 100; // siła sprężystości w tej chwili

  // punkty wykresu (stan lokalny kroku)
  const kluczPkt = `${scene.step}|${k}|${punktyIn}`;
  const [pts, setPts] = useStanKroku<number[]>(kluczPkt, () =>
    [...new Set(listaLiczb(punktyIn).map((v) => clamp(Math.round(v), 0, NMAX)).filter((v) => v > 0))].sort((a, b) => a - b),
  );
  useEffect(() => {
    if (n <= 0 || pts.includes(n)) return;
    const id = window.setTimeout(() => setPts([...pts, n].sort((a, b) => a - b)), motion ? 900 : 0);
    return () => window.clearTimeout(id);
  }, [n, kluczPkt, pts, motion]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── układ: lewa kolumna (statyw, sprężyna, linijka), prawa – przyciski i wykres ──
  const ROD = narrow ? 22 : 30;
  const AX = narrow ? 96 : 120; // oś sprężyny
  const ARM_Y = 92;
  const Y0 = 136; // koniec nieobciążonej sprężyny = 0 cm
  const FLOOR = 446;
  const xMaxCm = Math.max(30, ((NMAX * M1 * G) / k) * 100);
  const rulerMax = Math.max(32, Math.ceil(xMaxCm) + 2);
  const p = 205 / rulerMax; // px na 1 cm
  const RX = AX + 30; // lewa krawędź linijki
  const RW = 22;
  const colW = RX + RW + (narrow ? 34 : 40);
  const yEnd = Y0 + xAnim * p; // koniec sprężyny (wskaźnik)
  const stosH = wysStosu(n);
  const yCenter = yEnd + HACZYK + (stosH - HACZYK) / 2;
  const SKALA_SIL = 24; // px na 1 N
  const xs = AX - 34; // oś strzałek sił (z lewej strony ciężarków)

  // linijka
  const kreski: { y: number; dl: number; nr?: string }[] = [];
  for (let c = 0; c <= rulerMax; c++) {
    const big = c % 5 === 0;
    kreski.push({ y: Y0 + c * p, dl: big ? 11 : 6, nr: big ? String(c) : undefined });
  }

  // odczyty
  const linie: Linia[] = [
    { t: `F = ${fmt(Fn, 1)} N`, c: C_FS, b: true },
    { t: `x = ${liczba(xcm, 1)} cm` },
    n > 0 ? { t: `F : x = ${liczba(Fn / (xcm / 100), 1)} N/m`, c: F.accent, b: true } : { t: "brak obciążenia", c: F.muted },
  ];

  // przyciski
  const bx0 = colW + 4;
  const bw = Math.min(124, (W - 12 - bx0 - 8) / 2);
  const bh = 42;

  // wykres F(x)
  const xDane = ((NMAX * M1 * G) / k) * 100; // największe wydłużenie (6 krążków) – zakres osi x
  const xStep = krokOsi(xDane * 1.05);
  const xAxMax = Math.ceil((xDane * 1.05) / xStep) * xStep;
  const F_AX = 3.2;
  const gx0 = colW + (narrow ? 42 : 50);
  const gx1 = W - 16;
  const gy0 = 94;
  const gy1 = H - 62;
  const X = (c: number) => gx0 + (c / xAxMax) * (gx1 - gx0);
  const Y = (f: number) => gy1 - (f / F_AX) * (gy1 - gy0);
  const xKoniecProstej = Math.min(xAxMax, (F_AX / k) * 100);
  const widacProsta = prosta && pts.length >= 2;
  const jestPunkt = n > 0 && pts.includes(n);

  return (
    <>
      <SvgPart id="odczyt" anchor={[narrow ? 150 : 168, 22]}>
        <Lines x={16} y={28} lines={linie} size={fs} gap={Math.round(fs * 1.38)} />
      </SvgPart>

      <SvgPart id="statyw" anchor={[ROD + 14, 250]}>
        <Statyw rod={ROD} armTo={AX + 14} armY={ARM_Y} floor={FLOOR} />
      </SvgPart>

      <SvgPart id="linijka" anchor={[RX + RW / 2, Y0 + rulerMax * p + 26]}>
        <rect x={RX} y={Y0 - 10} width={RW} height={rulerMax * p + 20} rx={3} fill="#22213a" stroke={F.dim} strokeWidth={1.2} />
        {kreski.map((kr, i) => (
          <g key={i}>
            <line x1={RX} y1={kr.y} x2={RX + kr.dl} y2={kr.y} stroke={F.muted} strokeWidth={kr.nr ? 1.6 : 1} />
            {kr.nr && (
              <text x={RX + RW + 5} y={kr.y + 5} fontSize={narrow ? 15 : 14} fill={F.muted} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
                {kr.nr}
              </text>
            )}
          </g>
        ))}
        <text x={RX + RW / 2} y={Y0 - 16} textAnchor="middle" fontSize={narrow ? 15 : 14} fill={F.muted} fontFamily={FONT}>
          cm
        </text>
      </SvgPart>

      <SvgPart id="sprezyna" anchor={[AX - 22, (ARM_Y + yEnd) / 2]}>
        <rect x={AX - 14} y={ARM_Y} width={28} height={Math.max(8, yEnd - ARM_Y)} fill="transparent" />
        <Sprezyna x={AX} y1={ARM_Y + 6} y2={yEnd} />
      </SvgPart>

      <SvgPart id="wskaznik" anchor={[RX - 12, yEnd - 20]}>
        <line x1={AX} y1={yEnd} x2={RX - 1} y2={yEnd} stroke={F.text} strokeWidth={2} />
        <path d={`M${RX + 6},${yEnd} L${RX - 3},${yEnd - 5} L${RX - 3},${yEnd + 5} Z`} fill={F.text} />
        <line x1={AX} y1={yEnd} x2={RX - 1} y2={yEnd} stroke="transparent" strokeWidth={12} />
      </SvgPart>

      <SvgPart id="ciezarki" anchor={[AX + 30, yEnd + HACZYK + 8]}>
        <rect x={AX - 20} y={yEnd} width={40} height={Math.max(18, stosH)} fill="transparent" />
        <Krazki x={AX} top={yEnd} n={n} />
      </SvgPart>

      {sily && n > 0 && (
        <>
          <SvgPart id="sila-sprezystosci" anchor={[xs - 22, yEnd + HACZYK - Fs * SKALA_SIL - 14]}>
            <StrzalkaPion x={xs} y={yEnd + HACZYK} len={Fs * SKALA_SIL} color={C_FS} up />
            <text x={xs - 9} y={yEnd + HACZYK - Fs * SKALA_SIL * 0.5 + 5} textAnchor="end" fontSize={fs} fontWeight={700} fill={C_FS} fontFamily={FONT}>
              <Ind s="F" i="s" fs={fs} />
            </text>
          </SvgPart>
          <SvgPart id="sila-ciezkosci" anchor={[xs - 22, yCenter + Fn * SKALA_SIL + 12]}>
            <StrzalkaPion x={xs} y={yCenter} len={Fn * SKALA_SIL} color={C_FG} />
            <text x={xs - 9} y={yCenter + Fn * SKALA_SIL * 0.5 + 5} textAnchor="end" fontSize={fs} fontWeight={700} fill={C_FG} fontFamily={FONT}>
              <Ind s="F" i="g" fs={fs} />
            </text>
          </SvgPart>
        </>
      )}

      {/* przyciski */}
      <Guzik x={bx0} y={12} w={bw} h={bh} label="+ ciężarek" opis="dołóż ciężarek 50 g" onClick={() => scene.setValue("ciezarki", Math.min(NMAX, n + 1))} wyl={n >= NMAX} fs={narrow ? 16 : 15} />
      <Guzik x={bx0 + bw + 8} y={12} w={bw} h={bh} label="− ciężarek" opis="zdejmij ciężarek 50 g" onClick={() => scene.setValue("ciezarki", Math.max(0, n - 1))} wyl={n <= 0} kolor={F.muted} fs={narrow ? 16 : 15} />

      {wykres && (
        <SvgPart id="wykres" anchor={[gx1 - 14, gy0 + 16]}>
          <rect x={gx0} y={gy0} width={gx1 - gx0} height={gy1 - gy0} fill={F.panel} />
          {/* oś F */}
          {[0, 0.5, 1, 1.5, 2, 2.5, 3].map((f) => (
            <g key={f}>
              <line x1={gx0} y1={Y(f)} x2={gx1} y2={Y(f)} stroke={F.line} strokeWidth={1} />
              <text x={gx0 - 7} y={Y(f) + 5} textAnchor="end" fontSize={narrow ? 15 : 14} fill={F.muted} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
                {liczba(f, 1)}
              </text>
            </g>
          ))}
          {/* oś x */}
          {Array.from({ length: Math.round(xAxMax / xStep) + 1 }, (_, i) => i * xStep).map((c) => (
            <g key={c}>
              <line x1={X(c)} y1={gy0} x2={X(c)} y2={gy1} stroke={F.line} strokeWidth={1} />
              <text x={X(c)} y={gy1 + 19} textAnchor="middle" fontSize={narrow ? 15 : 14} fill={F.muted} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
                {c}
              </text>
            </g>
          ))}
          <line x1={gx0} y1={gy1} x2={gx1} y2={gy1} stroke={F.dim} strokeWidth={1.6} />
          <line x1={gx0} y1={gy0} x2={gx0} y2={gy1} stroke={F.dim} strokeWidth={1.6} />
          <text x={gx0 - 34} y={gy0 - 12} fontSize={narrow ? 15 : 14} fontWeight={600} fill={C_FS} fontFamily={FONT}>
            {narrow ? "F [N]" : "siła sprężystości F [N]"}
          </text>
          <text x={gx1} y={gy1 + 40} textAnchor="end" fontSize={narrow ? 15 : 14} fontWeight={600} fill={F.muted} fontFamily={FONT}>
            {narrow ? "x [cm]" : "wydłużenie x [cm]"}
          </text>

          {widacProsta && (
            <g>
              <line x1={X(0)} y1={Y(0)} x2={X(xKoniecProstej)} y2={Y((k * xKoniecProstej) / 100)} stroke={F.accent} strokeWidth={2.2} />
              <text
                x={X(xKoniecProstej) - 6}
                y={Y((k * xKoniecProstej) / 100) + (xKoniecProstej < xAxMax ? 22 : -10)}
                textAnchor="end"
                fontSize={narrow ? 15 : 14}
                fontWeight={700}
                fill={F.accent}
                fontFamily={FONT}
              >
                F = k · x
              </text>
            </g>
          )}
          {jestPunkt && (
            <g>
              <line x1={X(xcm)} y1={Y(Fn)} x2={X(xcm)} y2={gy1} stroke={F.muted} strokeWidth={1} strokeDasharray="4 4" />
              <line x1={gx0} y1={Y(Fn)} x2={X(xcm)} y2={Y(Fn)} stroke={F.muted} strokeWidth={1} strokeDasharray="4 4" />
            </g>
          )}
          {pts.map((c) => {
            const f = c * M1 * G;
            const xc = (f / k) * 100;
            return (
              <g key={c}>
                {c === n && <circle cx={X(xc)} cy={Y(f)} r={9} fill="none" stroke={F.accent} strokeWidth={2} />}
                <circle cx={X(xc)} cy={Y(f)} r={5.5} fill={C_FS} stroke={F.ink} strokeWidth={1.5} />
              </g>
            );
          })}
          {pts.length === 0 && (
            <text x={(gx0 + gx1) / 2} y={(gy0 + gy1) / 2} textAnchor="middle" fontSize={narrow ? 15 : 14} fill={F.dim} fontFamily={FONT}>
              dołóż ciężarek
            </text>
          )}
        </SvgPart>
      )}
    </>
  );
}

/* ───────────────────────── tryb „okres” ───────────────────────── */

const A_CM = 3; // amplituda na rysunku (umowna)
const USPOKOJENIE = 0.8; // s – ciężarki po pomiarze wracają do równowagi

const okres = (gramy: number, k: number) => 2 * Math.PI * Math.sqrt(gramy / 1000 / k);
/** Czas 10 drgań zaokrąglony do 0,01 s (jak na stoperze) i okres z niego. */
function wynik(gramy: number, k: number) {
  const t10 = Math.round(okres(gramy, k) * 10 * 100) / 100;
  return { t10, T: Math.round(t10 * 10) / 100 };
}

function TrybOkres({ W, k, motion, naEkranie }: { W: number; k: number; motion: boolean; naEkranie: boolean }) {
  const scene = useScene();
  const masaIn = Number(useSceneValue("masa", 100));
  const wzorzec = !!useSceneValue("wzorzec", true);
  const tabelaIn = String(useSceneValue("tabela", "") ?? "");

  const masa = clamp(Math.round(Number.isFinite(masaIn) ? masaIn : 100), 50, 400);
  const narrow = W < 600;
  const fs = narrow ? 16 : 15;

  const T = okres(masa, k);
  const Tw = okres(100, k);
  const T10 = 10 * T;
  const dur = T10 + USPOKOJENIE;

  const [pomiar, setPomiar] = useStanKroku(`${scene.step}|${k}`, () => ({ nr: 0, masa }));
  const aktywny = pomiar.nr > 0 && pomiar.masa === masa;
  const gracz = usePlayer(`${scene.step}|${k}|${pomiar.nr}`, dur, motion && pomiar.nr > 0, naEkranie);
  const t = aktywny ? gracz.t : 0;
  const running = aktywny && gracz.running;
  const paused = aktywny && gracz.paused;
  const done = aktywny && t >= T10 - 1e-6;
  const stoper = aktywny ? Math.min(t, T10) : 0;
  const liczbaDrgan = aktywny ? Math.min(10, Math.floor(stoper / T + 1e-6)) : 0;
  const env = !aktywny ? 0 : t <= T10 ? 1 : 1 - faza(t, T10, dur) ** 2 * (3 - 2 * faza(t, T10, dur));

  // tabela wyników (stan lokalny kroku)
  const [wiersze, setWiersze] = useStanKroku<number[]>(`${scene.step}|${k}|${tabelaIn}`, () =>
    [...new Set(listaLiczb(tabelaIn).map((v) => clamp(Math.round(v), 50, 400)))].sort((a, b) => a - b).slice(0, 8),
  );
  useEffect(() => {
    if (!done || wiersze.includes(pomiar.masa)) return;
    setWiersze([...wiersze, pomiar.masa].sort((a, b) => a - b).slice(-8));
  }, [done, pomiar.masa, pomiar.nr, wiersze]); // eslint-disable-line react-hooks/exhaustive-deps

  // ── rysunek ──
  const ROD = narrow ? 22 : 30;
  const AX1 = narrow ? 76 : 104;
  const AX2 = narrow ? 144 : 186;
  const ARM_Y = 92;
  const Y0 = 132;
  const FLOOR = 446;
  const maxEq = ((0.4 * G) / k) * 100; // cm – wydłużenie przy 400 g
  const p = Math.min(5, 200 / maxEq);
  const eqT = ((masa / 1000) * G * 100) / k; // cm
  const eqW = ((0.1 * G) * 100) / k;
  const yT = Y0 + (eqT + A_CM * env * Math.cos((2 * Math.PI * t) / T)) * p;
  const yW = Y0 + (eqW + A_CM * env * Math.cos((2 * Math.PI * t) / Tw)) * p;
  const nT = Math.max(1, Math.round(masa / 50));
  const colW = (wzorzec ? AX2 : AX1) + (narrow ? 36 : 48);

  // prawa kolumna
  const x0 = colW + (narrow ? 8 : 20);
  const cw = Math.min(280, W - 12 - x0);
  const bh = 42;
  const etykieta = running ? "pauza" : paused ? "dalej" : "zmierz 10 drgań";
  const klik = () => (running || paused ? gracz.toggle() : setPomiar({ nr: pomiar.nr + 1, masa }));
  const wTeraz = wynik(masa, k);

  const ty0 = 206; // nagłówek tabeli
  const rh = narrow ? 27 : 26;
  const c1 = x0 + 10;
  const c2 = x0 + cw * 0.64;
  const c3 = x0 + cw - 10;

  return (
    <>
      <SvgPart id="statyw" anchor={[ROD + 14, 250]}>
        <Statyw rod={ROD} armTo={(wzorzec ? AX2 : AX1) + 14} armY={ARM_Y} floor={FLOOR} />
      </SvgPart>

      <SvgPart id="sprezyna" anchor={[AX1 - 24, (ARM_Y + yT) / 2]}>
        <rect x={AX1 - 14} y={ARM_Y} width={28} height={Math.max(8, yT - ARM_Y)} fill="transparent" />
        <Sprezyna x={AX1} y1={ARM_Y + 6} y2={yT} />
      </SvgPart>
      <SvgPart id="ciezarek" anchor={[AX1 + 30, yT + HACZYK + 6]}>
        <rect x={AX1 - 20} y={yT} width={40} height={wysStosu(nT)} fill="transparent" />
        <Krazki x={AX1} top={yT} n={nT} />
        <text x={AX1} y={yT + wysStosu(nT) + 20} textAnchor="middle" fontSize={fs} fontWeight={700} fill={F.text} fontFamily={FONT}>
          {`${masa} g`}
        </text>
      </SvgPart>

      {wzorzec && (
        <SvgPart id="wzorzec" anchor={[AX2 + 30, yW + HACZYK + 6]}>
          <rect x={AX2 - 20} y={ARM_Y} width={40} height={yW - ARM_Y + wysStosu(2)} fill="transparent" />
          <Sprezyna x={AX2} y1={ARM_Y + 6} y2={yW} opacity={0.45} />
          <Krazki x={AX2} top={yW} n={2} opacity={0.45} />
          <text x={AX2} y={yW + wysStosu(2) + 20} textAnchor="middle" fontSize={fs} fill={F.muted} fontFamily={FONT}>
            100 g
          </text>
          <text x={AX2} y={yW + wysStosu(2) + 20 + fs * 1.25} textAnchor="middle" fontSize={narrow ? 14 : 13} fill={F.dim} fontFamily={FONT}>
            wzorzec
          </text>
        </SvgPart>
      )}

      {/* stoper */}
      <SvgPart id="stoper" anchor={[x0 + cw - 4, 18]}>
        <rect x={x0} y={12} width={cw} height={96} rx={12} fill={F.panel} stroke={F.line} strokeWidth={1.2} />
        <text x={x0 + 14} y={36} fontSize={narrow ? 15 : 14} fill={F.muted} fontFamily={FONT}>
          stoper
        </text>
        <text x={x0 + 14} y={72} fontSize={narrow ? 30 : 30} fontWeight={700} fill={done ? F.accent : F.text} fontFamily={MONO} style={{ fontVariantNumeric: "tabular-nums" }}>
          {`${fmt(stoper, 2)} s`}
        </text>
        <text x={x0 + 14} y={98} fontSize={narrow ? 15 : 14} fill={F.muted} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {`pełne drgania: ${liczbaDrgan} z 10`}
        </text>
      </SvgPart>

      <Guzik x={x0} y={118} w={cw} h={bh} label={etykieta} opis={etykieta} onClick={klik} fs={narrow ? 17 : 16} />

      {done && (
        <text x={x0 + 2} y={186} fontSize={fs} fontWeight={700} fill={F.accent} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {`T = ${fmt(wTeraz.t10, 2)} s : 10 = ${fmt(wTeraz.T, 2)} s`}
        </text>
      )}

      {/* tabela */}
      <SvgPart id="tabela" anchor={[x0 + cw - 4, ty0 - 4]}>
        <rect x={x0} y={ty0} width={cw} height={rh * (Math.max(1, wiersze.length) + 1) + 8} rx={10} fill={F.panel} stroke={F.line} strokeWidth={1.2} />
        <text x={c1} y={ty0 + 20} fontSize={fs} fontWeight={600} fill={F.muted} fontFamily={FONT}>
          m [g]
        </text>
        <text x={c2} y={ty0 + 20} textAnchor="end" fontSize={fs} fontWeight={600} fill={F.muted} fontFamily={FONT}>
          <Ind s="t" i="10" fs={fs} />
          [s]
        </text>
        <text x={c3} y={ty0 + 20} textAnchor="end" fontSize={fs} fontWeight={600} fill={F.muted} fontFamily={FONT}>
          T [s]
        </text>
        <line x1={x0 + 6} y1={ty0 + rh + 2} x2={x0 + cw - 6} y2={ty0 + rh + 2} stroke={F.line} strokeWidth={1} />
        {wiersze.length === 0 && (
          <text x={c1} y={ty0 + rh + 22} fontSize={narrow ? 15 : 14} fill={F.dim} fontFamily={FONT}>
            tu pojawią się wyniki
          </text>
        )}
        {wiersze.map((g, i) => {
          const w = wynik(g, k);
          const y = ty0 + rh * (i + 1) + 20;
          const teraz = g === masa;
          const kol = teraz ? F.accent : F.text;
          return (
            <g key={g} style={{ fontVariantNumeric: "tabular-nums" }}>
              <text x={c1} y={y} fontSize={fs} fontWeight={teraz ? 700 : 500} fill={kol} fontFamily={FONT}>
                {g}
              </text>
              <text x={c2} y={y} textAnchor="end" fontSize={fs} fontWeight={teraz ? 700 : 500} fill={kol} fontFamily={FONT}>
                {fmt(w.t10, 2)}
              </text>
              <text x={c3} y={y} textAnchor="end" fontSize={fs} fontWeight={teraz ? 700 : 500} fill={kol} fontFamily={FONT}>
                {fmt(w.T, 2)}
              </text>
            </g>
          );
        })}
      </SvgPart>
    </>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function SprezynaICiezarek() {
  const scene = useScene();
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const naEkranie = useNaEkranie(svgRef);
  const motion = scene.motion > 0;
  const tryb = String(useSceneValue("tryb", "hooke")) === "okres" ? "okres" : "hooke";
  const kIn = Number(useSceneValue("k", 10));
  const k = clamp(Number.isFinite(kIn) && kIn > 0 ? kIn : 10, 5, 50);

  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={
        tryb === "hooke"
          ? "Sprężyna na statywie z linijką: im więcej ciężarków, tym większe wydłużenie; obok wykres siły sprężystości od wydłużenia"
          : "Ciężarek drga na sprężynie obok wzorca 100 g; stoper mierzy czas 10 drgań, wyniki trafiają do tabeli"
      }
    >
      <style>{STYL_GUZIKA}</style>
      {tryb === "hooke" ? <TrybHooke W={W} k={k} motion={motion} /> : <TrybOkres W={W} k={k} motion={motion} naEkranie={naEkranie} />}
    </SvgStage>
  );
}
