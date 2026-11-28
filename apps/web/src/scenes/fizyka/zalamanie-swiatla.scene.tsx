/**
 * Załamanie światła na granicy dwóch ośrodków (SVG, bez three.js).
 *
 * Tryby (`tryb`):
 *   "promien"  – granica powietrza i wody/szkła, normalna, promień padający i załamany, kąty α i β.
 *                Kąt załamania liczony z prawa Snelliusa (n: woda 1,33, szkło 1,5), ale napisy mówią tylko
 *                jakościowo: „zwalnia → ku normalnej”, „przyspiesza → od normalnej”. Przycisk „Błysk” puszcza
 *                kropkę światła, która w wolniejszym ośrodku jedzie wolniej (prędkości 300 / 225 / 200 tys. km/s).
 *                Woda → powietrze przy α > 48,8°: promień nie wychodzi, cały się odbija (uczciwie, bez wzoru).
 *   "wozek"    – analogia: wózek z dwoma kołami na jednej osi wjeżdża ukośnie z asfaltu na piasek (albo wyjeżdża).
 *                Ruch liczony jak napęd różnicowy: każde koło toczy się z prędkością swojej nawierzchni, różnica
 *                prędkości obraca oś. Daje to dokładnie ten sam kąt co prawo Snelliusa (piasek: 0,75 prędkości
 *                asfaltu – umownie jak woda dla światła).
 *   "moneta"   – moneta na dnie nieprzezroczystego kubka, oko za krawędzią; suwak `woda` dolewa wody. Promień od
 *                monety załamuje się na powierzchni od normalnej i omija krawędź; przerywane przedłużenie
 *                pokazuje pozorne położenie (wyżej).
 *   "basen"    – dno basenu 2 m, kafelki i ich pozorne położenia (pozorne dno); suwak `oko` odsuwa oko w bok.
 *   "lyzeczka" – prosta łyżeczka w szklance, oglądana z ukosa przez powierzchnię wody: zanurzona część wydaje się
 *                uniesiona, więc łyżeczka wygląda na złamaną.
 *   Obraz pozorny (moneta, basen, łyżeczka): punkt, w którym przedłużenie promienia wpadającego do oka przecina
 *   pion nad przedmiotem (tak widzą dwoje oczu obok siebie; przy patrzeniu z góry głębokość pozorna = h : 1,33).
 *
 * Elementy (id → YAML `parts`):
 *   promien:  "osrodek-gorny", "osrodek-dolny", "granica", "normalna", "padajacy", "zalamany", "kat-padania",
 *             "kat-zalamania", "odbity", "prosto"
 *   wozek:    "asfalt", "piasek", "wozek", "kolo-prawe", "kolo-lewe", "tor", "normalna", "kat-padania", "kat-zalamania"
 *   moneta / basen / lyzeczka: "kubek", "moneta", "dno", "lyzeczka", "powierzchnia", "promien", "przedluzenie",
 *             "obraz", "oko"
 * Klucze stanu (`controls` / `state` / `params`):
 *   tryb ("promien" | "wozek" | "moneta" | "basen" | "lyzeczka"), domyślnie "promien"
 *   para ("powietrze-woda" | "woda-powietrze" | "powietrze-szklo"), domyślnie "powietrze-woda"
 *   alfa – kąt padania 0–80°, domyślnie 40
 *   jazda ("wjazd" | "wyjazd") – tryb wózka, domyślnie "wjazd"
 *   katy (bool, domyślnie true) – miary kątów w stopniach (bez nich tylko litery α, β)
 *   prosto (bool, domyślnie false) – przerywane „gdyby promień biegł prosto”
 *   odbicie (bool, domyślnie false) – słaby promień odbity (część światła zawsze się odbija)
 *   woda – poziom wody w kubku/szklance 0–100 %, domyślnie 100 (moneta), 60 (łyżeczka)
 *   oko – położenie oka nad basenem 0–100, domyślnie 70
 *   pozorny (bool, domyślnie true) – przedłużenia promieni i obraz pozorny
 *   prawda (bool, domyślnie true) – w trybie łyżeczki: prawdziwe położenie zanurzonej części (przerywane)
 */
import { useEffect, useMemo, useState } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, deg, fmt, rad, useElementSize, viewWidth } from "./svg-wspolne";

const H = 460;

type Pt = { x: number; y: number };

const N_WODA = 1.33;
const N_SZKLO = 1.5;

interface Para {
  gora: { nazwa: string; v: string; n: number };
  dol: { nazwa: string; v: string; n: number };
  /** światło przychodzi z dołu (woda → powietrze) */
  zDolu: boolean;
}

const POWIETRZE = { nazwa: "powietrze", v: "ok. 300 000 km/s", n: 1 };
const WODA = { nazwa: "woda", v: "ok. 225 000 km/s", n: N_WODA };
const SZKLO = { nazwa: "szkło", v: "ok. 200 000 km/s", n: N_SZKLO };

const PARY: Record<string, Para> = {
  "powietrze-woda": { gora: POWIETRZE, dol: WODA, zDolu: false },
  "woda-powietrze": { gora: POWIETRZE, dol: WODA, zDolu: true },
  "powietrze-szklo": { gora: POWIETRZE, dol: SZKLO, zDolu: false },
};

const C_WODA = F.minus;
const C_SZKLO = F.metal;
const C_ASFALT = "#5a5870";
const C_PIASEK = "#c9a86a";

/* ───────────────────────── pomocniki geometrii ───────────────────────── */

const add = (a: Pt, b: Pt, k = 1): Pt => ({ x: a.x + b.x * k, y: a.y + b.y * k });
const ang = (d: Pt) => Math.atan2(d.y, d.x);

/** Łuk kąta o środku P między kierunkami u1 i u2 (krótszy łuk) + miejsce na podpis. */
function arc(P: Pt, r: number, u1: Pt, u2: Pt) {
  const a1 = ang(u1);
  let d = ang(u2) - a1;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d <= -Math.PI) d += 2 * Math.PI;
  const p1 = { x: P.x + r * Math.cos(a1), y: P.y + r * Math.sin(a1) };
  const p2 = { x: P.x + r * Math.cos(a1 + d), y: P.y + r * Math.sin(a1 + d) };
  const mid = a1 + d / 2;
  return {
    d: `M${p1.x},${p1.y} A${r},${r} 0 0 ${d > 0 ? 1 : 0} ${p2.x},${p2.y}`,
    label: { x: P.x + (r + 17) * Math.cos(mid), y: P.y + (r + 17) * Math.sin(mid) },
  };
}

/** Grot strzałki w punkcie M, skierowany wzdłuż jednostkowego d. */
function head(M: Pt, d: Pt, s = 1) {
  const px = -d.y;
  const py = d.x;
  const a = add(M, d, 8 * s);
  const b = { x: M.x - d.x * 6 * s + px * 6 * s, y: M.y - d.y * 6 * s + py * 6 * s };
  const c = { x: M.x - d.x * 6 * s - px * 6 * s, y: M.y - d.y * 6 * s - py * 6 * s };
  return `M${a.x},${a.y} L${b.x},${b.y} L${c.x},${c.y} Z`;
}

/** Punkt na poziomej powierzchni wody (y = ys), przez który promień od O (w wodzie) trafia do oka E (w powietrzu). */
function surfacePoint(O: Pt, E: Pt, ys: number, n: number): Pt {
  let a = Math.min(O.x, E.x);
  let b = Math.max(O.x, E.x);
  const g = (x: number) => n * ((x - O.x) / Math.hypot(x - O.x, ys - O.y)) - (E.x - x) / Math.hypot(E.x - x, E.y - ys);
  for (let i = 0; i < 50; i++) {
    const m = (a + b) / 2;
    if (g(m) > 0) b = m;
    else a = m;
  }
  return { x: (a + b) / 2, y: ys };
}

/** Obraz pozorny punktu O (w wodzie) widzianego z E: przedłużenie promienia od oka przecina pion nad O. */
function apparent(O: Pt, E: Pt, ys: number, n: number): { P: Pt; I: Pt } {
  const P = surfacePoint(O, E, ys, n);
  if (Math.abs(E.x - O.x) < 2) return { P, I: { x: O.x, y: ys + (O.y - ys) / n } };
  const t = (O.x - E.x) / (P.x - E.x);
  return { P, I: { x: O.x, y: E.y + t * (P.y - E.y) } };
}

/* ───────────────────────── odtwarzanie: start, pauza, dalej ───────────────────────── */

interface Run {
  /** czas animacji w sekundach (0 … dur) */
  t: number;
  playing: boolean;
  /** przycisk w scenie: w trakcie – pauza, po pauzie – dalej, po końcu – od początku */
  toggle: () => void;
}

/**
 * Jeden przebieg animacji. Rusza sam przy zmianie `key` (np. wejście w krok, nowy kąt), potem stoi.
 * Przycisk może go zatrzymać w dowolnej chwili i wznowić od tego miejsca.
 */
function useRun(key: string, dur: number, enabled: boolean): Run {
  const [st, setSt] = useState({ key, t: enabled ? 0 : dur, playing: enabled, id: 0 });
  // nowy klucz – nowy przebieg od zera (stan wyliczany w trakcie renderu, bez klatki ze starym czasem)
  if (st.key !== key) setSt({ key, t: enabled ? 0 : dur, playing: enabled, id: st.id + 1 });
  const from = st.t;
  useEffect(() => {
    if (!enabled) {
      setSt((s) => (s.t === dur && !s.playing ? s : { ...s, t: dur, playing: false }));
      return;
    }
    if (!st.playing) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const e = from + Math.max(0, now - t0) / 1000;
      if (e >= dur) {
        setSt((s) => ({ ...s, t: dur, playing: false }));
        return;
      }
      setSt((s) => ({ ...s, t: e }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // `from` czytamy tylko przy starcie przebiegu albo wznowieniu (zmiana id / playing)
  }, [st.id, st.playing, enabled, dur]); // eslint-disable-line react-hooks/exhaustive-deps
  const toggle = () =>
    setSt((s) => {
      if (s.playing) return { ...s, playing: false };
      if (s.t >= dur) return { ...s, t: 0, playing: true, id: s.id + 1 };
      return { ...s, playing: true, id: s.id + 1 };
    });
  return { t: Math.min(Math.max(0, st.t), dur), playing: st.playing, toggle };
}

/** Napis przycisku odtwarzania: w trakcie „pauza”, zatrzymany w połowie „dalej”, na końcu – nazwa akcji. */
function runLabel(run: Run, dur: number, akcja: string): { label: string; icon: "play" | "pause" } {
  if (run.playing) return { label: "pauza", icon: "pause" };
  if (run.t > 0 && run.t < dur) return { label: "dalej", icon: "play" };
  return { label: akcja, icon: "play" };
}

/* ───────────────────────── wspólne kawałki rysunku ───────────────────────── */

function Btn({ x, y, w, label, on, icon }: { x: number; y: number; w: number; label: string; on: () => void; icon?: "play" | "pause" }) {
  const ix = x + 22;
  const iy = y + 20;
  return (
    <g
      className="zs-btn"
      role="button"
      aria-label={label}
      tabIndex={0}
      onClick={(e) => {
        e.stopPropagation();
        on();
      }}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          on();
        }
      }}
    >
      <rect x={x} y={y} width={w} height={40} rx={20} fill={F.accent} fillOpacity={0.12} stroke={F.accent} strokeWidth={1.6} />
      {icon === "play" && <path d={`M${ix - 5},${iy - 7} L${ix + 7},${iy} L${ix - 5},${iy + 7} Z`} fill={F.accent} />}
      {icon === "pause" && (
        <>
          <rect x={ix - 6} y={iy - 7} width={4.5} height={14} rx={1} fill={F.accent} />
          <rect x={ix + 1.5} y={iy - 7} width={4.5} height={14} rx={1} fill={F.accent} />
        </>
      )}
      <text x={icon ? x + w / 2 + 9 : x + w / 2} y={y + 26} textAnchor="middle" fontSize={16} fontWeight={600} fill={F.accent} fontFamily={FONT}>
        {label}
      </text>
    </g>
  );
}

function Lines({ x, y, lines, anchor = "start" }: { x: number; y: number; lines: { t: string; c?: string; b?: boolean }[]; anchor?: "start" | "end" }) {
  return (
    <>
      {lines.map((l, i) => (
        <text key={i} x={x} y={y + i * 23} textAnchor={anchor} fontSize={16} fontWeight={l.b ? 700 : 500} fill={l.c ?? F.text} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {l.t}
        </text>
      ))}
    </>
  );
}

function Eye({ E, look }: { E: Pt; look: Pt }) {
  const a = deg(Math.atan2(look.y - E.y, look.x - E.x));
  return (
    <g transform={`translate(${E.x} ${E.y}) rotate(${a})`}>
      <path d="M-4,0 Q10,-13 24,0 Q10,13 -4,0 Z" fill={F.ink} stroke={F.text} strokeWidth={2} />
      <circle cx={13} cy={0} r={5.5} fill={F.text} />
      <circle cx={14.5} cy={0} r={2.4} fill={F.ink} />
    </g>
  );
}

/* ───────────────────────── tryb „promień” ───────────────────────── */

function Promien({ W }: { W: number }) {
  const scene = useScene();
  const para = PARY[String(useSceneValue("para", "powietrze-woda"))] ?? PARY["powietrze-woda"]!;
  const alfa = clamp(Number(useSceneValue("alfa", 40)) || 0, 0, 80);
  const katy = !!useSceneValue("katy", true);
  const prosto = !!useSceneValue("prosto", false);
  const odbicie = !!useSceneValue("odbicie", false);
  const motion = scene.motion > 0;

  const by = 250;
  const P = { x: W / 2, y: by };
  const n1 = para.zDolu ? para.dol.n : para.gora.n;
  const n2 = para.zDolu ? para.gora.n : para.dol.n;
  const a = rad(alfa);
  const s = (n1 / n2) * Math.sin(a);
  const calk = s >= 1; // całkowite odbicie (tylko woda → powietrze)
  const b = calk ? 0 : Math.asin(s);
  const sgn = para.zDolu ? -1 : 1; // +1: światło biegnie w dół
  const dIn = { x: Math.sin(a), y: sgn * Math.cos(a) };
  const dOut = { x: Math.sin(b), y: sgn * Math.cos(b) };
  const dRef = { x: Math.sin(a), y: -sgn * Math.cos(a) };

  // długości promieni: nie wchodzą na napisy u góry (y < 120) ani na dół (y > H − 70)
  const lim = (d: Pt) => {
    let r = 230;
    if (d.y < -1e-6) r = Math.min(r, (by - 120) / -d.y);
    if (d.y > 1e-6) r = Math.min(r, (H - 70 - by) / d.y);
    if (Math.abs(d.x) > 1e-6) r = Math.min(r, (W / 2 - 14) / Math.abs(d.x));
    return r;
  };
  const back = { x: -dIn.x, y: -dIn.y };
  const R1 = lim(back);
  const S = add(P, back, R1);
  const R2 = lim(dOut);
  const Eo = add(P, dOut, R2);
  const R3 = lim(dRef);
  const Er = add(P, dRef, R3);
  const Rg = lim(dIn);
  const Eg = add(P, dIn, Rg);

  // błysk: kropka jedzie z prędkością ośrodka (umownie 150 px/s w powietrzu)
  const v1 = 150 / n1;
  const v2 = calk ? v1 : 150 / n2;
  const L2 = calk ? R3 : R2;
  const dur = R1 / v1 + L2 / v2;
  const run = useRun(`${String(useSceneValue("para", ""))}|${scene.step}`, dur, motion);
  const t = run.t;
  const btn = runLabel(run, dur, "błysk");
  const dot = !motion || t >= dur ? null : t < R1 / v1 ? add(S, dIn, t * v1) : add(P, calk ? dRef : dOut, (t - R1 / v1) * v2);

  const nUp = { x: 0, y: -1 };
  const nDn = { x: 0, y: 1 };
  const srcSide = para.zDolu ? nDn : nUp;
  const outSide = para.zDolu ? nUp : nDn;
  const arcA = arc(P, 58, srcSide, back);
  const arcB = arc(P, 74, outSide, dOut);
  const showA = alfa >= 3;
  const showB = !calk && deg(b) >= 3;

  const aTxt = `α = ${Math.round(alfa)}°`;
  const bTxt = calk ? "β: brak" : alfa < 0.5 ? "β = 0°" : `β ≈ ${Math.round(deg(b))}°`;

  const wolniej = n2 > n1;
  const zOsr = para.zDolu ? para.dol.nazwa : para.gora.nazwa;
  const doOsr = para.zDolu ? para.gora.nazwa : para.dol.nazwa;
  let werdykt: { t: string; c?: string; b?: boolean }[];
  if (calk)
    werdykt = [
      { t: "za duży kąt: światło nie wychodzi", c: F.plus, b: true },
      { t: "z wody – całe się odbija" },
    ];
  else if (alfa < 0.5)
    werdykt = [
      { t: "pada prostopadle:", b: true },
      { t: "zmienia prędkość, ale nie skręca" },
    ];
  else
    werdykt = [
      { t: `${zOsr} → ${doOsr}: ${wolniej ? "zwalnia" : "przyspiesza"}`, b: true },
      { t: `skręca ${wolniej ? "ku normalnej (β < α)" : "od normalnej (β > α)"}`, c: F.accent },
    ];

  const dolC = para.dol === SZKLO ? C_SZKLO : C_WODA;

  return (
    <>
      <SvgPart id="osrodek-gorny" anchor={[W - 30, by - 34]}>
        <rect x={0} y={0} width={W} height={by} fill="transparent" />
        <Lines x={16} y={92} lines={[{ t: para.gora.nazwa, b: true }, { t: para.gora.v, c: F.muted }]} />
      </SvgPart>
      <SvgPart id="osrodek-dolny" anchor={[W - 30, by + 34]}>
        <rect x={0} y={by} width={W} height={H - by} fill={dolC} fillOpacity={0.16} />
        <Lines x={16} y={H - 46} lines={[{ t: para.dol.nazwa, b: true, c: para.dol === SZKLO ? F.text : F.cold }, { t: para.dol.v, c: F.muted }]} />
      </SvgPart>
      <SvgPart id="granica" anchor={[W * 0.18, by]}>
        <line x1={0} y1={by} x2={W} y2={by} stroke={para.dol === SZKLO ? C_SZKLO : F.cold} strokeWidth={2.5} />
        <line x1={0} y1={by} x2={W} y2={by} stroke="transparent" strokeWidth={18} />
      </SvgPart>
      <SvgPart id="normalna" anchor={[P.x + 22, by - 150]}>
        <line x1={P.x} y1={by - 168} x2={P.x} y2={by + 168} stroke={F.muted} strokeWidth={1.8} strokeDasharray="7 6" />
        <line x1={P.x} y1={by - 168} x2={P.x} y2={by + 168} stroke="transparent" strokeWidth={16} />
      </SvgPart>

      {prosto && !calk && alfa >= 0.5 && (
        <SvgPart id="prosto" anchor={[add(P, dIn, Rg * 0.8).x + 18, add(P, dIn, Rg * 0.8).y]}>
          <line x1={P.x} y1={P.y} x2={Eg.x} y2={Eg.y} stroke={F.dim} strokeWidth={2} strokeDasharray="5 6" />
          <line x1={P.x} y1={P.y} x2={Eg.x} y2={Eg.y} stroke="transparent" strokeWidth={16} />
        </SvgPart>
      )}

      {(odbicie || calk) && (
        <SvgPart id="odbity" anchor={[add(P, dRef, R3 * 0.75).x + 16, add(P, dRef, R3 * 0.75).y]}>
          <line x1={P.x} y1={P.y} x2={Er.x} y2={Er.y} stroke={F.light} strokeWidth={calk ? 3.2 : 1.6} strokeOpacity={calk ? 1 : 0.45} />
          <path d={head(add(P, dRef, R3 * 0.55), dRef, calk ? 1 : 0.8)} fill={F.light} fillOpacity={calk ? 1 : 0.45} />
          <line x1={P.x} y1={P.y} x2={Er.x} y2={Er.y} stroke="transparent" strokeWidth={16} />
        </SvgPart>
      )}

      <SvgPart id="padajacy" anchor={[add(S, dIn, R1 * 0.3).x - 18, add(S, dIn, R1 * 0.3).y - 14]}>
        <line x1={S.x} y1={S.y} x2={P.x} y2={P.y} stroke={F.light} strokeWidth={3.2} strokeLinecap="round" />
        <path d={head(add(S, dIn, R1 * 0.55), dIn)} fill={F.light} />
        <line x1={S.x} y1={S.y} x2={P.x} y2={P.y} stroke="transparent" strokeWidth={18} />
      </SvgPart>
      {!calk && (
        <SvgPart id="zalamany" anchor={[add(P, dOut, R2 * 0.75).x + 18, add(P, dOut, R2 * 0.75).y]}>
          <line x1={P.x} y1={P.y} x2={Eo.x} y2={Eo.y} stroke={F.light} strokeWidth={3.2} strokeLinecap="round" />
          <path d={head(add(P, dOut, R2 * 0.5), dOut)} fill={F.light} />
          <line x1={P.x} y1={P.y} x2={Eo.x} y2={Eo.y} stroke="transparent" strokeWidth={18} />
        </SvgPart>
      )}

      {showA && (
        <SvgPart id="kat-padania" anchor={[arcA.label.x + (para.zDolu ? -14 : -14), arcA.label.y + (para.zDolu ? 22 : -22)]}>
          <path d={arcA.d} fill="none" stroke={F.light} strokeWidth={2} />
          <text x={arcA.label.x} y={arcA.label.y + 6} textAnchor="middle" fontSize={18} fontWeight={700} fill={F.light} fontFamily={FONT}>
            α
          </text>
        </SvgPart>
      )}
      {showB && (
        <SvgPart id="kat-zalamania" anchor={[arcB.label.x + 22, arcB.label.y + (para.zDolu ? -20 : 20)]}>
          <path d={arcB.d} fill="none" stroke={F.accent} strokeWidth={2} />
          <text x={arcB.label.x} y={arcB.label.y + 6} textAnchor="middle" fontSize={18} fontWeight={700} fill={F.accent} fontFamily={FONT}>
            β
          </text>
        </SvgPart>
      )}

      <circle cx={P.x} cy={P.y} r={4} fill={F.text} />
      {dot && <circle cx={dot.x} cy={dot.y} r={6.5} fill={F.light} stroke={F.ink} strokeWidth={1.5} />}

      <Lines x={16} y={28} lines={werdykt} />
      {katy && <Lines x={W - 16} y={28} anchor="end" lines={[{ t: aTxt, c: F.light, b: true }, { t: bTxt, c: F.accent, b: true }]} />}

      {motion && <Btn x={W - 16 - 112} y={H - 56} w={112} label={btn.label} icon={btn.icon} on={run.toggle} />}
    </>
  );
}

/* ───────────────────────── tryb „wózek” ───────────────────────── */

interface Pose {
  x: number;
  y: number;
  th: number;
}

const AXLE = 64; // rozstaw kół
const V_ASF = 85; // px/s na asfalcie
const V_PIA = V_ASF * 0.75; // piasek: o jedną czwartą wolniej (umownie, jak woda dla światła)

function Wozek({ W }: { W: number }) {
  const scene = useScene();
  const alfa = clamp(Number(useSceneValue("alfa", 40)) || 0, 0, 80);
  const wjazd = String(useSceneValue("jazda", "wjazd")) !== "wyjazd";
  const katy = !!useSceneValue("katy", true);
  const motion = scene.motion > 0;
  const by = 250;
  const vTop = wjazd ? V_ASF : V_PIA;
  const vBot = wjazd ? V_PIA : V_ASF;
  const speed = (y: number) => (y < by ? vTop : vBot);

  // symulacja: napęd różnicowy, krok 1/240 s
  const sim = useMemo(() => {
    const a = rad(alfa);
    const D = Math.min(150, (W / 2 - 48) / Math.max(0.2, Math.sin(a)), (by - 140) / Math.max(0.2, Math.cos(a)));
    let p: Pose = { x: W / 2 - D * Math.sin(a), y: by - D * Math.cos(a), th: a };
    const poses: Pose[] = [p];
    const dt = 1 / 240;
    let len = 0;
    let crossT = -1;
    let doneT = -1; // oba koła już w nowej nawierzchni
    const wheels = (q: Pose) => {
      const rx = -Math.cos(q.th);
      const ry = Math.sin(q.th);
      return { R: { x: q.x + (rx * AXLE) / 2, y: q.y + (ry * AXLE) / 2 }, L: { x: q.x - (rx * AXLE) / 2, y: q.y - (ry * AXLE) / 2 } };
    };
    let cross: Pt = { x: W / 2, y: by };
    for (let i = 0; i < 240 * 14; i++) {
      const { R, L } = wheels(p);
      const vR = speed(R.y);
      const vL = speed(L.y);
      const v = (vR + vL) / 2;
      const nx = p.x + Math.sin(p.th) * v * dt;
      const ny = p.y + Math.cos(p.th) * v * dt;
      const th = p.th + ((vR - vL) / AXLE) * dt;
      if (crossT < 0 && p.y < by && ny >= by) {
        crossT = (i + 1) * dt;
        cross = { x: nx, y: by };
      }
      p = { x: nx, y: ny, th };
      poses.push(p);
      len += v * dt;
      const w2 = wheels(p);
      if (doneT < 0 && w2.R.y >= by && w2.L.y >= by) doneT = (i + 1) * dt;
      if (len > D + 160 || p.y > H - 64 || p.y < 70 || p.x > W - 34 || p.x < 34) break;
    }
    return { poses, dt, crossT, doneT, cross, wheels };
  }, [alfa, wjazd, W]); // eslint-disable-line react-hooks/exhaustive-deps

  const dur = (sim.poses.length - 1) * sim.dt;
  const run = useRun(`${alfa}|${wjazd}|${W}|${scene.step}`, dur, motion);
  const t = run.t;
  const btn = runLabel(run, dur, "jedź");
  // czas pierwszej klatki bywa minimalnie wcześniejszy od startu efektu – indeks trzymamy w tablicy
  const idx = Math.max(0, Math.min(sim.poses.length - 1, Math.round(t / sim.dt) || 0));
  const pose = sim.poses[idx]!;
  const { R, L } = sim.wheels(pose);
  const inR = R.y >= by;
  const inL = L.y >= by;
  const finished = idx >= sim.poses.length - 1;
  const zawraca = pose.th > Math.PI / 2;
  const beta = deg(sim.poses[sim.poses.length - 1]!.th);
  const betaKnown = sim.doneT >= 0 && t >= sim.doneT;

  const top = wjazd ? { nazwa: "asfalt", opis: "koła toczą się szybko", c: C_ASFALT, id: "asfalt" } : { nazwa: "piasek", opis: "koła grzęzną – wolniej", c: C_PIASEK, id: "piasek" };
  const bot = wjazd ? { nazwa: "piasek", opis: "koła grzęzną – wolniej", c: C_PIASEK, id: "piasek" } : { nazwa: "asfalt", opis: "koła toczą się szybko", c: C_ASFALT, id: "asfalt" };

  let werdykt: { t: string; c?: string; b?: boolean }[];
  const pierwsze = inR !== inL;
  if (alfa < 0.5 && (inR || inL))
    werdykt = [
      { t: "oba koła zmieniają nawierzchnię naraz", b: true },
      { t: wjazd ? "wózek zwalnia, ale nie skręca" : "wózek przyspiesza, ale nie skręca", c: F.accent },
    ];
  else if (zawraca && finished)
    werdykt = [
      { t: "za ukośnie: wózek zawraca w piasek", b: true, c: F.plus },
      { t: "(światło robi tak samo – poznasz później)" },
    ];
  else if (pierwsze)
    werdykt = [
      { t: `${inR ? "prawe" : "lewe"} koło ${wjazd ? "w piasku – hamuje" : "na asfalcie – przyspiesza"}`, b: true },
      { t: `→ oś się obraca, skręt ${wjazd ? "ku normalnej" : "od normalnej"}`, c: F.accent },
    ];
  else if (inR && inL)
    werdykt = [
      { t: `oba koła ${wjazd ? "w piasku" : "na asfalcie"} – jadą równo`, b: true },
      { t: `prosto, ale ${alfa < 0.5 ? "w tym samym kierunku" : wjazd ? "bliżej normalnej" : "dalej od normalnej"}`, c: F.accent },
    ];
  else
    werdykt = [
      { t: `oba koła na ${wjazd ? "asfalcie" : "piasku"}`, b: true },
      { t: wjazd ? "jadą równo szybko – prosto" : "jadą równo wolno – prosto" },
    ];

  // tor: środek osi
  const trail = sim.poses
    .slice(0, idx + 1)
    .filter((_, i) => i % 6 === 0 || i === idx)
    .map((q, i) => `${i ? "L" : "M"}${q.x.toFixed(1)},${q.y.toFixed(1)}`)
    .join(" ");

  const Pc = sim.cross;
  const a = rad(alfa);
  const back = { x: -Math.sin(a), y: -Math.cos(a) };
  const dOut = { x: Math.sin(rad(beta)), y: Math.cos(rad(beta)) };
  const arcA = arc(Pc, 58, { x: 0, y: -1 }, back);
  const arcB = arc(Pc, 74, { x: 0, y: 1 }, dOut);
  const crossed = sim.crossT >= 0 && t >= sim.crossT;

  const wheel = (c: Pt, inBot: boolean, id: "kolo-prawe" | "kolo-lewe", label: string) => {
    const v = speed(inBot ? by + 1 : by - 1);
    const len = (v / V_ASF) * 40;
    const h = { x: Math.sin(pose.th), y: Math.cos(pose.th) };
    const tip = add(c, h, 12 + len);
    const side = id === "kolo-prawe" ? 1 : -1;
    const lab = add(c, { x: -Math.cos(pose.th), y: Math.sin(pose.th) }, side * 20);
    return (
      <SvgPart id={id} anchor={[lab.x, lab.y - 24]}>
        <line x1={c.x + h.x * 12} y1={c.y + h.y * 12} x2={tip.x} y2={tip.y} stroke={F.text} strokeWidth={2.5} />
        <path d={head(tip, h, 0.8)} fill={F.text} />
        <g transform={`translate(${c.x} ${c.y}) rotate(${-deg(pose.th)})`}>
          <rect x={-6} y={-12} width={12} height={24} rx={4} fill={F.ink} stroke={F.text} strokeWidth={2} />
        </g>
        <text x={lab.x} y={lab.y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={F.text} fontFamily={FONT}>
          {label}
        </text>
      </SvgPart>
    );
  };

  return (
    <>
      <SvgPart id={top.id} anchor={[W - 30, by - 34]}>
        <rect x={0} y={0} width={W} height={by} fill={top.c} fillOpacity={0.22} />
        <Lines x={16} y={92} lines={[{ t: top.nazwa, b: true }, { t: top.opis, c: F.muted }]} />
      </SvgPart>
      <SvgPart id={bot.id} anchor={[W - 30, by + 34]}>
        <rect x={0} y={by} width={W} height={H - by} fill={bot.c} fillOpacity={0.22} />
        <Lines x={16} y={H - 46} lines={[{ t: bot.nazwa, b: true }, { t: bot.opis, c: F.muted }]} />
      </SvgPart>
      <line x1={0} y1={by} x2={W} y2={by} stroke={F.muted} strokeWidth={2} />

      <SvgPart id="tor" anchor={[sim.poses[0]!.x - 20, sim.poses[0]!.y - 20]}>
        <path d={trail} fill="none" stroke={F.light} strokeWidth={2.5} strokeDasharray="2 6" strokeLinecap="round" />
        <path d={trail} fill="none" stroke="transparent" strokeWidth={16} />
      </SvgPart>

      <SvgPart id="wozek" anchor={[pose.x, pose.y]}>
        <line x1={R.x} y1={R.y} x2={L.x} y2={L.y} stroke={F.metal} strokeWidth={4} />
        <g transform={`translate(${pose.x} ${pose.y}) rotate(${-deg(pose.th)})`}>
          <rect x={-20} y={-36} width={40} height={30} rx={6} fill={F.metal} fillOpacity={0.35} stroke={F.metal} strokeWidth={2} />
        </g>
      </SvgPart>
      {wheel(R, inR, "kolo-prawe", "P")}
      {wheel(L, inL, "kolo-lewe", "L")}
      {crossed && (
        <SvgPart id="normalna" anchor={[Pc.x + 22, by - 140]}>
          <line x1={Pc.x} y1={by - 150} x2={Pc.x} y2={by + 150} stroke={F.muted} strokeWidth={1.8} strokeDasharray="7 6" />
          <line x1={Pc.x} y1={by - 150} x2={Pc.x} y2={by + 150} stroke="transparent" strokeWidth={16} />
        </SvgPart>
      )}
      {crossed && alfa >= 3 && (
        <SvgPart id="kat-padania" anchor={[arcA.label.x - 14, arcA.label.y - 22]}>
          <path d={arcA.d} fill="none" stroke={F.light} strokeWidth={2} />
          <text x={arcA.label.x} y={arcA.label.y + 6} textAnchor="middle" fontSize={18} fontWeight={700} fill={F.light} fontFamily={FONT}>
            α
          </text>
        </SvgPart>
      )}
      {betaKnown && !zawraca && beta >= 3 && (
        <SvgPart id="kat-zalamania" anchor={[arcB.label.x + 22, arcB.label.y + 20]}>
          <path d={arcB.d} fill="none" stroke={F.accent} strokeWidth={2} />
          <text x={arcB.label.x} y={arcB.label.y + 6} textAnchor="middle" fontSize={18} fontWeight={700} fill={F.accent} fontFamily={FONT}>
            β
          </text>
        </SvgPart>
      )}


      <Lines x={16} y={28} lines={werdykt} />
      {katy && (
        <Lines
          x={W - 16}
          y={28}
          anchor="end"
          lines={[
            { t: `α = ${Math.round(alfa)}°`, c: F.light, b: true },
            { t: zawraca ? "β: brak" : betaKnown ? (alfa < 0.5 ? "β = 0°" : `β ≈ ${Math.round(beta)}°`) : "β = ?", c: F.accent, b: true },
          ]}
        />
      )}
      {motion && <Btn x={W - 16 - 112} y={66} w={112} label={btn.label} icon={btn.icon} on={run.toggle} />}
    </>
  );
}

/* ───────────────────────── tryby „moneta”, „basen”, „łyżeczka” ───────────────────────── */

function Moneta({ W }: { W: number }) {
  const woda = clamp(Number(useSceneValue("woda", 100)) || 0, 0, 100) / 100;
  const pozorny = !!useSceneValue("pozorny", true);
  const xl = W / 2 - 155;
  const xr = xl + 160;
  const yt = 240;
  const yb = 390;
  const wall = 9;
  const coinL = xl + 12;
  const coinW = 36;
  const Q = { x: coinL, y: yb - 4 };
  const xe = xr + 150;
  const E = { x: xe, y: yt - (xe - xr) * ((Q.y - yt) / (xr - Q.x)) + 8 };
  const C = { x: coinL + coinW / 2, y: yb - 4 };
  const ys = yb - woda * (yb - yt - 12);
  const jest = ys < yb - 10; // woda sięga ponad monetę

  // promień od środka monety do oka
  let P: Pt | null = null;
  let I: Pt | null = null;
  if (jest) ({ P, I } = apparent(C, E, ys, N_WODA));
  const A = P ?? C; // ostatni punkt przed powietrzem
  const tW = (xr - A.x) / (E.x - A.x);
  const yAtWall = A.y + tW * (E.y - A.y);
  const widac = yAtWall < yt;
  const end = widac ? E : { x: xr, y: yAtWall };

  return (
    <>
      {jest && (
        <SvgPart id="powierzchnia" anchor={[xl + 24, ys + 26]}>
          <rect x={xl} y={ys} width={xr - xl} height={yb - ys} fill={C_WODA} fillOpacity={0.2} />
          <line x1={xl} y1={ys} x2={xr} y2={ys} stroke={F.cold} strokeWidth={2.5} />
        </SvgPart>
      )}
      <SvgPart id="kubek" anchor={[xl - wall - 2, yt + 20]}>
        <path d={`M${xl - wall},${yt} L${xl - wall},${yb + wall} L${xr + wall},${yb + wall} L${xr + wall},${yt} L${xr},${yt} L${xr},${yb} L${xl},${yb} L${xl},${yt} Z`} fill={F.metal} fillOpacity={0.55} stroke={F.metal} strokeWidth={1.5} />
      </SvgPart>
      <SvgPart id="moneta" anchor={[C.x, yb + 30]}>
        <rect x={coinL} y={yb - 8} width={coinW} height={8} rx={3} fill={F.copper} />
      </SvgPart>

      {pozorny && jest && widac && P && I && (
        <SvgPart id="przedluzenie" anchor={[(P.x + I.x) / 2 - 18, (P.y + I.y) / 2 - 10]}>
          <line x1={P.x} y1={P.y} x2={I.x} y2={I.y} stroke={F.light} strokeOpacity={0.7} strokeWidth={2} strokeDasharray="5 6" />
        </SvgPart>
      )}
      {pozorny && jest && widac && I && (
        <SvgPart id="obraz" anchor={[I.x - 30, I.y - 16]}>
          <rect x={I.x - coinW / 2} y={I.y - 4} width={coinW} height={8} rx={3} fill="none" stroke={F.copper} strokeWidth={2} strokeDasharray="4 3" />
          <line x1={I.x} y1={I.y + 6} x2={I.x} y2={C.y - 10} stroke={F.dim} strokeWidth={1.4} strokeDasharray="2 4" />
        </SvgPart>
      )}

      <SvgPart id="promien" anchor={[(A.x + end.x) / 2 + 14, (A.y + end.y) / 2 + 18]}>
        {P && <line x1={C.x} y1={C.y} x2={P.x} y2={P.y} stroke={F.light} strokeWidth={3} strokeOpacity={widac ? 1 : 0.5} />}
        <line x1={A.x} y1={A.y} x2={end.x} y2={end.y} stroke={F.light} strokeWidth={3} strokeOpacity={widac ? 1 : 0.5} />
        {!widac && (
          <path d={`M${end.x - 7},${end.y - 7} L${end.x + 7},${end.y + 7} M${end.x + 7},${end.y - 7} L${end.x - 7},${end.y + 7}`} stroke={F.plus} strokeWidth={3} />
        )}
        {widac && <path d={head(add(A, { x: (E.x - A.x) / Math.hypot(E.x - A.x, E.y - A.y), y: (E.y - A.y) / Math.hypot(E.x - A.x, E.y - A.y) }, Math.hypot(E.x - A.x, E.y - A.y) * 0.55), { x: (E.x - A.x) / Math.hypot(E.x - A.x, E.y - A.y), y: (E.y - A.y) / Math.hypot(E.x - A.x, E.y - A.y) })} fill={F.light} />}
      </SvgPart>
      {jest && P && widac && <line x1={P.x} y1={P.y - 40} x2={P.x} y2={P.y + 40} stroke={F.muted} strokeWidth={1.5} strokeDasharray="5 5" />}

      <SvgPart id="oko" anchor={[E.x + 4, E.y - 30]}>
        <Eye E={E} look={widac ? A : { x: xr, y: yt }} />
      </SvgPart>

      <Lines
        x={16}
        y={28}
        lines={[
          widac ? { t: "moneta widoczna!", b: true, c: F.accent } : { t: "moneta zasłonięta przez kubek", b: true },
          { t: jest ? `woda: ${Math.round(woda * 100)}% – promień skręca na powierzchni` : "pusty kubek – promień biegnie prosto", c: F.muted },
        ]}
      />
    </>
  );
}

function Basen({ W }: { W: number }) {
  const oko = clamp(Number(useSceneValue("oko", 70)) || 0, 0, 100) / 100;
  const pozorny = !!useSceneValue("pozorny", true);
  const x0 = 16;
  const x1 = W - 16;
  const ys = 170;
  const yb = 410;
  const pxm = (yb - ys) / 2; // 2 m
  const xt = x0 + 70;
  const E = { x: xt + oko * (x1 - 40 - xt), y: 90 };
  const T = { x: xt, y: yb - 6 };
  const { P, I } = apparent(T, E, ys, N_WODA);
  const glPoz = (I.y - ys) / pxm;
  const kafle = Array.from({ length: 12 }, (_, i) => x0 + 44 + (i * (x1 - x0 - 62)) / 11).filter((x) => Math.abs(x - xt) > 14);
  const poz = [...kafle, xt].sort((p, q) => p - q).map((x) => apparent({ x, y: yb - 6 }, E, ys, N_WODA).I);
  const krzywa = poz.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const dE = { x: (E.x - P.x) / Math.hypot(E.x - P.x, E.y - P.y), y: (E.y - P.y) / Math.hypot(E.x - P.x, E.y - P.y) };

  return (
    <>
      <SvgPart id="powierzchnia" anchor={[x1 - 26, ys + 26]}>
        <rect x={x0} y={ys} width={x1 - x0} height={yb - ys} fill={C_WODA} fillOpacity={0.2} />
        <line x1={x0} y1={ys} x2={x1} y2={ys} stroke={F.cold} strokeWidth={2.5} />
      </SvgPart>
      <SvgPart id="dno" anchor={[x1 - 30, yb + 18]}>
        <line x1={x0} y1={yb} x2={x1} y2={yb} stroke={F.metal} strokeWidth={4} />
        {kafle.map((x, i) => (
          <rect key={i} x={x - 7} y={yb - 12} width={14} height={10} rx={2} fill={F.metal} fillOpacity={0.55} />
        ))}
        {/* kafelek, od którego rysujemy promień */}
        <rect x={T.x - 9} y={yb - 13} width={18} height={12} rx={2} fill={F.text} />
      </SvgPart>
      {pozorny && (
        <SvgPart id="obraz" anchor={[poz[poz.length - 1]!.x - 10, poz[poz.length - 1]!.y - 22]}>
          <path d={krzywa} fill="none" stroke={F.accent} strokeWidth={2} strokeDasharray="6 5" />
          {poz.map((p, i) => (
            <rect key={i} x={p.x - 6} y={p.y - 5} width={12} height={9} rx={2} fill="none" stroke={F.accent} strokeWidth={1.4} />
          ))}
          <rect x={I.x - 9} y={I.y - 6} width={18} height={12} rx={2} fill="none" stroke={F.accent} strokeWidth={2.2} />
        </SvgPart>
      )}
      {pozorny && (
        <SvgPart id="przedluzenie" anchor={[(P.x + I.x) / 2 + 16, (P.y + I.y) / 2]}>
          <line x1={P.x} y1={P.y} x2={I.x} y2={I.y} stroke={F.light} strokeOpacity={0.7} strokeWidth={2} strokeDasharray="5 6" />
        </SvgPart>
      )}
      <SvgPart id="promien" anchor={[(T.x + P.x) / 2 - 18, (T.y + P.y) / 2 + 10]}>
        <line x1={T.x} y1={T.y - 6} x2={P.x} y2={P.y} stroke={F.light} strokeWidth={3} />
        <line x1={P.x} y1={P.y} x2={E.x} y2={E.y} stroke={F.light} strokeWidth={3} />
        <path d={head(add(P, dE, Math.hypot(E.x - P.x, E.y - P.y) * 0.5), dE)} fill={F.light} />
      </SvgPart>
      <line x1={P.x} y1={P.y - 36} x2={P.x} y2={P.y + 36} stroke={F.muted} strokeWidth={1.5} strokeDasharray="5 5" />
      <SvgPart id="oko" anchor={[E.x + 28, E.y - 18]}>
        <Eye E={E} look={P} />
      </SvgPart>

      {/* miarka głębokości przy zaznaczonym kafelku */}
      <line x1={x0 + 22} y1={ys} x2={x0 + 22} y2={yb} stroke={F.text} strokeWidth={1.6} />
      <line x1={x0 + 16} y1={yb} x2={x0 + 28} y2={yb} stroke={F.text} strokeWidth={1.6} />
      <line x1={x0 + 16} y1={ys} x2={x0 + 28} y2={ys} stroke={F.text} strokeWidth={1.6} />
      {pozorny && <line x1={x0 + 22} y1={I.y} x2={T.x - 10} y2={I.y} stroke={F.accent} strokeWidth={1.4} strokeDasharray="3 4" />}

      <Lines
        x={16}
        y={28}
        lines={[
          { t: "prawdziwa głębokość: 2,0 m", b: true },
          pozorny ? { t: `pozorna (biały kafelek): ok. ${fmt(glPoz, 1)} m`, b: true, c: F.accent } : { t: "gdzie oko „widzi” dno?", c: F.muted },
        ]}
      />
    </>
  );
}

function Lyzeczka({ W }: { W: number }) {
  const woda = clamp(Number(useSceneValue("woda", 60)) || 0, 0, 100) / 100;
  const pozorny = !!useSceneValue("pozorny", true);
  const prawda = !!useSceneValue("prawda", true);
  const gx0 = W / 2 - 150;
  const gx1 = gx0 + 200;
  const yt = 200;
  const yb = 410;
  const ys = yb - woda * (yb - yt - 14);
  const E = { x: Math.min(W - 36, gx1 + 120), y: 130 };
  const A = { x: gx0 - 34, y: yt - 56 };
  const T = { x: gx1 - 34, y: yb - 30 };
  const jest = woda > 0.005;
  // punkt przebicia powierzchni
  const tS = jest ? clamp((ys - A.y) / (T.y - A.y), 0, 1) : 1;
  const S = { x: A.x + (T.x - A.x) * tS, y: A.y + (T.y - A.y) * tS };
  const pod = Array.from({ length: 24 }, (_, i) => {
    const u = tS + ((1 - tS) * i) / 23;
    return { x: A.x + (T.x - A.x) * u, y: A.y + (T.y - A.y) * u };
  });
  const obraz = jest && tS < 1 ? pod.map((p) => (p.y <= ys + 0.5 ? p : apparent(p, E, ys, N_WODA).I)) : [];
  const line = (pts: Pt[]) => pts.map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const dir = { x: (T.x - A.x) / Math.hypot(T.x - A.x, T.y - A.y), y: (T.y - A.y) / Math.hypot(T.x - A.x, T.y - A.y) };
  const bowlAng = deg(Math.atan2(dir.y, dir.x));
  const tip = apparent(T, E, ys, N_WODA);
  const tipImg = obraz.length ? obraz[obraz.length - 1]! : T;
  const dirImg = obraz.length > 1 ? { x: tipImg.x - obraz[obraz.length - 2]!.x, y: tipImg.y - obraz[obraz.length - 2]!.y } : dir;
  const bowlImgAng = deg(Math.atan2(dirImg.y, dirImg.x));
  const dE = { x: (E.x - tip.P.x) / Math.hypot(E.x - tip.P.x, E.y - tip.P.y), y: (E.y - tip.P.y) / Math.hypot(E.x - tip.P.x, E.y - tip.P.y) };

  return (
    <>
      {jest && (
        <SvgPart id="powierzchnia" anchor={[gx0 + 24, ys + 26]}>
          <rect x={gx0} y={ys} width={gx1 - gx0} height={yb - ys} fill={C_WODA} fillOpacity={0.2} />
          <line x1={gx0} y1={ys} x2={gx1} y2={ys} stroke={F.cold} strokeWidth={2.5} />
        </SvgPart>
      )}
      <SvgPart id="kubek" anchor={[gx1 + 18, yt + 30]}>
        <path d={`M${gx0},${yt} L${gx0},${yb} L${gx1},${yb} L${gx1},${yt}`} fill="none" stroke={F.metal} strokeOpacity={0.7} strokeWidth={3} />
      </SvgPart>

      <SvgPart id="lyzeczka" anchor={[A.x + 6, A.y - 22]}>
        {/* część nad wodą: tam, gdzie naprawdę jest */}
        <line x1={A.x} y1={A.y} x2={S.x} y2={S.y} stroke={F.metal} strokeWidth={6} strokeLinecap="round" />
        {(!jest || tS >= 1) && (
          <ellipse cx={T.x} cy={T.y} rx={16} ry={8} transform={`rotate(${bowlAng} ${T.x} ${T.y})`} fill={F.metal} />
        )}
        {jest && tS < 1 && prawda && (
          <>
            <path d={line(pod)} fill="none" stroke={F.metal} strokeOpacity={0.45} strokeWidth={3} strokeDasharray="5 6" />
            <ellipse cx={T.x} cy={T.y} rx={16} ry={8} transform={`rotate(${bowlAng} ${T.x} ${T.y})`} fill="none" stroke={F.metal} strokeOpacity={0.45} strokeWidth={2} strokeDasharray="4 4" />
          </>
        )}
        {obraz.length > 0 && (
          <>
            <path d={line(obraz)} fill="none" stroke={F.metal} strokeWidth={6} strokeLinecap="round" />
            <ellipse cx={tipImg.x} cy={tipImg.y} rx={16} ry={8} transform={`rotate(${bowlImgAng} ${tipImg.x} ${tipImg.y})`} fill={F.metal} />
          </>
        )}
      </SvgPart>

      {jest && tS < 1 && (
        <SvgPart id="promien" anchor={[(tip.P.x + E.x) / 2 + 18, (tip.P.y + E.y) / 2 + 10]}>
          <line x1={T.x} y1={T.y} x2={tip.P.x} y2={tip.P.y} stroke={F.light} strokeWidth={2.6} />
          <line x1={tip.P.x} y1={tip.P.y} x2={E.x} y2={E.y} stroke={F.light} strokeWidth={2.6} />
          <path d={head(add(tip.P, dE, Math.hypot(E.x - tip.P.x, E.y - tip.P.y) * 0.5), dE)} fill={F.light} />
        </SvgPart>
      )}
      {jest && tS < 1 && pozorny && (
        <SvgPart id="przedluzenie" anchor={[(tip.P.x + tip.I.x) / 2 - 20, (tip.P.y + tip.I.y) / 2 - 8]}>
          <line x1={tip.P.x} y1={tip.P.y} x2={tip.I.x} y2={tip.I.y} stroke={F.light} strokeOpacity={0.7} strokeWidth={2} strokeDasharray="5 6" />
        </SvgPart>
      )}
      <SvgPart id="oko" anchor={[E.x - 6, E.y - 30]}>
        <Eye E={E} look={jest && tS < 1 ? tip.P : S} />
      </SvgPart>

      <Lines
        x={16}
        y={28}
        lines={
          jest && tS < 1
            ? [
                { t: "łyżeczka wygląda na złamaną", b: true, c: F.accent },
                { t: prawda ? "przerywana: gdzie jest naprawdę" : "część pod wodą – uniesiona", c: F.muted },
              ]
            : [{ t: "bez wody łyżeczka jest prosta", b: true }, { t: "dolej wody", c: F.muted }]
        }
      />
    </>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function ZalamanieSwiatla() {
  const tryb = String(useSceneValue("tryb", "promien"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const opis: Record<string, string> = {
    promien: "Promień światła na granicy dwóch ośrodków",
    wozek: "Wózek wjeżdża ukośnie z asfaltu na piasek",
    moneta: "Moneta w kubku i promień do oka",
    basen: "Dno basenu i jego pozorne położenie",
    lyzeczka: "Łyżeczka w szklance z wodą",
  };
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis[tryb] ?? opis.promien}>
      <style>{`
        .zs-btn { cursor: pointer; }
        .zs-btn:hover rect { fill-opacity: .26; }
      `}</style>
      {tryb === "wozek" ? (
        <Wozek W={W} />
      ) : tryb === "moneta" ? (
        <Moneta W={W} />
      ) : tryb === "basen" ? (
        <Basen W={W} />
      ) : tryb === "lyzeczka" ? (
        <Lyzeczka W={W} />
      ) : (
        <Promien W={W} />
      )}
    </SvgStage>
  );
}
