/**
 * Pierścienice: budowa i ruch (2D, SVG) – dwa widoki (`zwierze`):
 *
 * 1. "dzdzownica" – dżdżownica ziemna z boku w tunelu w glebie (przód po lewej): ciało z pierścieni (segmentów),
 *    zaostrzony przód, siodełko, szczecinki po stronie brzusznej. Przycisk „Pełzaj” (start / pauza / dalej / jeszcze raz)
 *    puszcza falę skurczów od przodu ku tyłowi: segment, w którym kurczą się mięśnie okrężne, jest cienki i długi
 *    (objętość płynu się nie zmienia) i przesuwa się naprzód; segment, w którym kurczą się mięśnie podłużne, jest gruby
 *    i krótki – wypełnia tunel, a jego szczecinki (limonka) wbijają się w ścianę i trzymają ciało. Położenie każdego
 *    segmentu liczy się z modelu: segment najkrótszy stoi w miejscu, im dłuższy, tym szybciej sunie. Pod tunelem –
 *    dwa zbliżenia segmentu (mięśnie okrężne / mięśnie podłużne).
 * 2. "pijawka" – pijawka lekarska: u góry widok z góry (spłaszczone ciało z drobnych pierścieni, bez szczecinek, mała
 *    przednia przyssawka z otworem gębowym – po stronie brzusznej, więc rysowana przerywaną kreską – i duża tylna),
 *    u dołu widok z boku: przycisk „Krocz” pokazuje ruch na dwóch przyssawkach – tylna trzyma, ciało się wyciąga,
 *    przednia się przysysa, ciało kurczy się w pętlę i tylna staje tuż za przednią. Przyssana przyssawka – limonka.
 *
 * Rysunki schematyczne: dżdżownica ma naprawdę ok. 150 segmentów (na rysunku 32), pijawka – ok. 100 drobnych
 * pierścieni; tempo ruchu umowne. Przy ograniczeniu ruchu – od razu stan końcowy.
 *
 * Elementy (id → YAML `parts`):
 *   dżdżownica: "segmenty", "przod", "siodelko", "szczecinki", "miesnie-okrezne", "miesnie-podluzne"
 *   pijawka:    "cialo-pijawki", "przyssawka-przednia", "przyssawka-tylna"
 *   Wybranie elementu drugiego zwierzęcia (tryb „Odkrywaj”) samo przełącza rysunek.
 * Stan (`controls` / `state` / `params`):
 *   zwierze ("dzdzownica") – "dzdzownica" | "pijawka",
 *   chwila  (0)            – od której chwili fali zaczyna się rysunek dżdżownicy: 0 = tył zakotwiczony, przód
 *                            cienki; 0.5 = przód zakotwiczony, tył się podciąga (ułamek jednej fali),
 *   koniec  (false)        – stan końcowy ruchu bez animacji (dla kroków przewodnika).
 * Rysunki są drobne – osadzaj z `markers: false`.
 *
 * zespół: B6a
 */
import { useId, useMemo, type ReactElement } from "react";
import { SvgPart, SvgStage, seeded, smooth, useScene, useSceneValue } from "../kit";
import { B, FONT, clamp, lerp } from "./svg-wspolne";
import { Guzik, napisGuzika, usePlay } from "./kosc-laboratorium-wspolne";
import { Podpis, Txt, Z, dlugosc, gladka, lamana, wstega, type Pt } from "./plazince-i-nicienie-budowa-wspolne";

const C = {
  dzdzownica: "#b98a86", // jak w kluczu do oznaczania zwierząt
  dzdzownicaCien: "#7c5754",
  siodelko: "#d9aaa2",
  pijawka: "#6f7a52",
  pijawkaBrzeg: "#a9a36a",
  pijawkaPasy: "#c98a54",
  tunel: "#131119",
  woda: "rgba(111,205,230,0.07)",
} as const;

/* ═══════════════════════════ 1. dżdżownica ═══════════════════════════ */

/** liczba segmentów na rysunku i długość segmentu w spoczynku */
const N = 32;
const L0 = 9.8;
/** o ile segment wydłuża się i skraca (ułamek długości) */
const A = 0.38;
/** średnica segmentu w spoczynku; tunel ma średnicę segmentu najbardziej skróconego */
const D0 = 40;
const R_TUNEL = D0 / 2 / Math.sqrt(1 - A) + 0.8;
const K_FALI = (2 * Math.PI) / N; // jedna fala na długości ciała
const OS_Y = 182; // oś tunelu
const X_START = 260; // położenie przodu ciała na początku
/** czas jednej fali (s), liczba fal w jednym odtworzeniu */
const T_FALI = 3.4;
const FALE = 2;
const T_DZD = T_FALI * FALE;
/** faza początkowa: tył gruby (zakotwiczony), przód cienki */
const U0 = Math.PI / 2;
/** segmenty siodełka (od 0) */
const SIOD_OD = 8;
const SIOD_DO = 11;

/** zwężenie ciała ku końcom: mnożnik średnicy segmentu i */
function profil(i: number): number {
  const przod = [0.6, 0.8, 0.93, 0.98];
  const tyl = [0.74, 0.86, 0.94, 0.98];
  if (i < przod.length) return przod[i]!;
  if (i >= N - tyl.length) return tyl[N - 1 - i]!;
  return 1;
}

/** położenie granicy j (0…N) względem przodu ciała w fazie u – z warunku, że najkrótszy segment stoi w miejscu */
const granica = (j: number, u: number) => L0 * j + ((L0 * A) / K_FALI) * (Math.sin(K_FALI * j - u) - u);

interface Segment {
  x0: number;
  x1: number;
  /** promień, środek w pionie */
  r: number;
  cy: number;
  /** 0…1: jak mocno wysunięte są szczecinki (1 = segment najkrótszy) */
  trzyma: number;
}

function segmenty(u: number): Segment[] {
  const x00 = X_START - granica(0, U0);
  return Array.from({ length: N }, (_, i) => {
    const x0 = x00 + granica(i, u);
    const x1 = x00 + granica(i + 1, u);
    const rel = (x1 - x0) / L0;
    const r = ((D0 / 2) * profil(i)) / Math.sqrt(rel);
    return { x0, x1, r, cy: OS_Y + (R_TUNEL - r) * 0.86, trzyma: smooth((1 - rel) / A - 0.25) };
  });
}

function Dzdzownica({ u, on }: { u: number; on: (id: string) => boolean }) {
  const seg = segmenty(u);
  // brzegi ciała w granicach segmentów
  const gora: Pt[] = [];
  const dol: Pt[] = [];
  for (let j = 0; j <= N; j++) {
    const a = seg[Math.max(0, j - 1)]!;
    const b = seg[Math.min(N - 1, j)]!;
    const x = j === N ? a.x1 : b.x0;
    gora.push([x, (a.cy - a.r + b.cy - b.r) / 2]);
    dol.push([x, (a.cy + a.r + b.cy + b.r) / 2]);
  }
  const s0 = seg[0]!;
  const sN = seg[N - 1]!;
  // zaostrzony przód i tępy, lekko spłaszczony tył
  gora[0] = [s0.x0 + 1, s0.cy - s0.r * 0.42];
  dol[0] = [s0.x0 + 1, s0.cy + s0.r * 0.62];
  const czubek: Pt = [s0.x0 - 5, s0.cy + s0.r * 0.2];
  const koniec: Pt = [sN.x1 + 5, sN.cy];
  gora[N] = [sN.x1, sN.cy - sN.r * 0.7];
  dol[N] = [sN.x1, sN.cy + sN.r * 0.7];
  const kontur = gladka([czubek, ...gora, koniec, ...[...dol].reverse()], true, 0.9);
  const hlSeg = on("segmenty");
  const hlSzcz = on("szczecinki");

  // siodełko: gładkie, lekko zgrubiałe pasmo obejmujące kilka segmentów
  // (zgrubienie największe w środku i schodzące do zera na końcach – inaczej pasmo wygląda jak doklejony klocek)
  const wyb = (k: number) => Math.sin((Math.PI * k) / (SIOD_DO - SIOD_OD));
  const siodGora = gora.slice(SIOD_OD, SIOD_DO + 1).map(([x, y], k) => [x, y - 0.3 - 2.4 * wyb(k)] as Pt);
  const siodDol = dol.slice(SIOD_OD, SIOD_DO + 1).map(([x, y], k) => [x, y + 0.2 + 1.8 * wyb(k)] as Pt);
  const siodelko = gladka([...siodGora, ...[...siodDol].reverse()], true, 0.9);

  return (
    <>
      {/* szczecinki: po stronie brzusznej i niżej na boku; wysunięte, gdy segment jest gruby i krótki */}
      <SvgPart id="szczecinki">
        {seg.map((s, i) => {
          if (i < 2 || i > N - 2) return null;
          const x = (s.x0 + s.x1) / 2;
          const yd = s.cy + s.r;
          const len = lerp(2.2, 8.5, s.trzyma);
          const kolor = s.trzyma > 0.5 || hlSzcz ? B.accent : "#e6dccb";
          return (
            <g key={i} stroke={kolor} strokeWidth={lerp(1.2, 2.2, s.trzyma)} strokeLinecap="round" opacity={lerp(0.55, 1, s.trzyma)}>
              <line x1={x - 1.5} y1={yd - 1} x2={x - 1.5 + len * 0.45} y2={yd - 1 + len} />
              <line x1={x + 2} y1={yd - 1} x2={x + 2 + len * 0.45} y2={yd - 1 + len} />
            </g>
          );
        })}
      </SvgPart>

      <SvgPart id="segmenty">
        <path d={kontur} fill={C.dzdzownica} stroke={hlSeg ? B.accent : "#e2c9c4"} strokeWidth={hlSeg ? 3 : 1.8} strokeLinejoin="round" />
        {/* połysk walca */}
        <path d={gladka(seg.map((s) => [(s.x0 + s.x1) / 2, s.cy - s.r * 0.52] as Pt))} fill="none" stroke="#f3dcd6" strokeWidth={3} strokeLinecap="round" opacity={0.28} />
        {/* granice pierścieni */}
        {gora.slice(1, -1).map((g, k) => {
          const j = k + 1;
          if (j > SIOD_OD && j < SIOD_DO) return null;
          const d = dol[j]!;
          return <path key={j} d={`M${g[0].toFixed(1)},${(g[1] + 0.8).toFixed(1)} Q${(g[0] - 2.6).toFixed(1)},${((g[1] + d[1]) / 2).toFixed(1)} ${d[0].toFixed(1)},${(d[1] - 0.8).toFixed(1)}`} fill="none" stroke={hlSeg ? "#2f3a12" : C.dzdzownicaCien} strokeWidth={1.5} opacity={0.9} />;
        })}
      </SvgPart>

      {/* szczecinki boczne – drobne kreski na boku ciała */}
      <g pointerEvents="none">
        {seg.map((s, i) => {
          if (i < 2 || i > N - 2 || (i >= SIOD_OD && i < SIOD_DO)) return null;
          const x = (s.x0 + s.x1) / 2;
          const y = s.cy + s.r * 0.5;
          const len = lerp(1.6, 4.6, s.trzyma);
          return <line key={i} x1={x} y1={y} x2={x + len * 0.5} y2={y + len} stroke={s.trzyma > 0.5 || hlSzcz ? B.accent : "#f0e2dc"} strokeWidth={1.3} strokeLinecap="round" opacity={lerp(0.5, 1, s.trzyma)} />;
        })}
      </g>

      <SvgPart id="siodelko">
        <path d={siodelko} fill={C.siodelko} stroke={on("siodelko") ? B.accent : C.siodelko} strokeWidth={on("siodelko") ? 3.4 : 2.6} strokeLinejoin="round" />
      </SvgPart>

      <SvgPart id="przod">
        <rect x={s0.x0 - 10} y={s0.cy - 24} width={seg[3]!.x1 - s0.x0 + 12} height={48} fill="transparent" />
        {on("przod") && <path d={gladka([gora[3]!, gora[2]!, gora[1]!, gora[0]!, czubek, dol[0]!, dol[1]!, dol[2]!, dol[3]!])} fill="none" stroke={B.accent} strokeWidth={3.4} strokeLinecap="round" />}
        {/* otwór gębowy – pod pierwszym segmentem */}
        <path d={`M${(s0.x0 + 3).toFixed(1)},${(s0.cy + s0.r * 0.5).toFixed(1)} q3,2.4 6.5,0.6`} fill="none" stroke={C.dzdzownicaCien} strokeWidth={1.6} strokeLinecap="round" />
      </SvgPart>
    </>
  );
}

/** gleba z tunelem; ziarna i kamyki są nieruchome – widać po nich, jak daleko przesunęło się ciało */
function Gleba() {
  const ziarna = useMemo(() => {
    const rnd = seeded(23);
    return Array.from({ length: 90 }, () => {
      const x = 8 + rnd() * 584;
      let y = 66 + rnd() * 232;
      if (Math.abs(y - OS_Y) < R_TUNEL + 5) y += y < OS_Y ? -(R_TUNEL + 8) : R_TUNEL + 8;
      return { x, y: clamp(y, 68, 296), r: 1.2 + rnd() * 2.6, jasne: rnd() > 0.5 };
    });
  }, []);
  return (
    <g pointerEvents="none">
      <rect x={0} y={60} width={600} height={244} fill={Z.gleba} />
      {ziarna.map((z, i) => (
        <ellipse key={i} cx={z.x} cy={z.y} rx={z.r * 1.3} ry={z.r} fill={z.jasne ? Z.glebaJasna : "#3a312a"} opacity={0.8} />
      ))}
      {/* tunel */}
      <rect x={0} y={OS_Y - R_TUNEL} width={600} height={R_TUNEL * 2} fill={C.tunel} />
      <line x1={0} y1={OS_Y - R_TUNEL} x2={600} y2={OS_Y - R_TUNEL} stroke="#7a6a5a" strokeWidth={1.6} />
      <line x1={0} y1={OS_Y + R_TUNEL} x2={600} y2={OS_Y + R_TUNEL} stroke="#7a6a5a" strokeWidth={1.6} />
      {/* kamyki – punkty odniesienia */}
      <path d="M92,116 q14,-12 30,-4 q10,10 -2,20 q-20,6 -28,-16 Z" fill="#8d8478" opacity={0.75} />
      <path d="M402,250 q18,-10 34,0 q6,12 -8,18 q-22,4 -26,-18 Z" fill="#8d8478" opacity={0.75} />
      {/* skąd ruszył przód ciała */}
      <line x1={X_START - 5} y1={OS_Y - R_TUNEL - 26} x2={X_START - 5} y2={OS_Y - R_TUNEL - 2} stroke={B.muted} strokeWidth={2} strokeDasharray="5 4" />
      <Txt x={X_START + 4} y={OS_Y - R_TUNEL - 12} anchor="start" size={21} color={B.muted}>
        start
      </Txt>
    </g>
  );
}

/** zbliżenie jednego segmentu w tunelu: które mięśnie się kurczą i co z tego wynika */
function KartaSegmentu({ x, rodzaj, on }: { x: number; rodzaj: "okrezne" | "podluzne"; on: boolean }) {
  const clip = useId();
  const cienki = rodzaj === "okrezne";
  const w = cienki ? 112 : 62;
  const h = cienki ? 40 : 76;
  const cx = x + 142;
  const cy = 362;
  const st = on ? B.accent : B.text;
  const strzalka = (x1: number, y1: number, x2: number, y2: number) => {
    const a = Math.atan2(y2 - y1, x2 - x1);
    const g = 7.5;
    return (
      <g stroke={st} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <line x1={x1} y1={y1} x2={x2} y2={y2} />
        <path d={`M${x2 - g * Math.cos(a - 0.55)},${y2 - g * Math.sin(a - 0.55)} L${x2},${y2} L${x2 - g * Math.cos(a + 0.55)},${y2 - g * Math.sin(a + 0.55)}`} />
      </g>
    );
  };
  return (
    <>
      <rect x={x} y={316} width={284} height={158} rx={14} fill={B.panel} stroke={on ? B.accent : B.line} strokeWidth={on ? 2.4 : 1} />
      <clipPath id={clip}>
        <rect x={x + 10} y={318} width={264} height={92} rx={8} />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        {/* ściany tunelu */}
        <rect x={x} y={cy - 42} width={284} height={84} fill={C.tunel} />
        <line x1={x} y1={cy - 42} x2={x + 284} y2={cy - 42} stroke="#7a6a5a" strokeWidth={2} />
        <line x1={x} y1={cy + 42} x2={x + 284} y2={cy + 42} stroke="#7a6a5a" strokeWidth={2} />
        {/* segment z sąsiadami */}
        {[-2, -1, 1, 2, 0].map((k) => (
          <rect key={k} x={cx - w / 2 + k * (w + 1)} y={cy - h / 2} width={w} height={h} rx={cienki ? 12 : 16} fill={C.dzdzownica} stroke="#e2c9c4" strokeWidth={1.6} opacity={k === 0 ? 1 : 0.4} />
        ))}
        {/* szczecinki: schowane albo wbite w ścianę tunelu */}
        {[-11, 7].map((dx) =>
          cienki ? (
            <line key={dx} x1={cx + dx} y1={cy + h / 2 - 1} x2={cx + dx + 1.6} y2={cy + h / 2 + 3} stroke="#e6dccb" strokeWidth={2} strokeLinecap="round" />
          ) : (
            <line key={dx} x1={cx + dx} y1={cy + h / 2 - 4} x2={cx + dx + 6} y2={cy + h / 2 + 9} stroke={B.accent} strokeWidth={3.2} strokeLinecap="round" />
          ),
        )}
      </g>
      {cienki ? (
        <>
          {strzalka(cx - 26, cy - 40, cx - 26, cy - 23)}
          {strzalka(cx + 26, cy - 40, cx + 26, cy - 23)}
          {strzalka(cx - 26, cy + 40, cx - 26, cy + 23)}
          {strzalka(cx + 26, cy + 40, cx + 26, cy + 23)}
        </>
      ) : (
        <>
          {strzalka(cx - 92, cy, cx - 40, cy)}
          {strzalka(cx + 92, cy, cx + 40, cy)}
        </>
      )}
      <Txt x={x + 142} y={436} size={22} color={on ? B.accent : B.text} weight={600}>
        {cienki ? "mięśnie okrężne" : "mięśnie podłużne"}
      </Txt>
      <Txt x={x + 142} y={463} size={21} color={B.muted}>
        {cienki ? "cienki i długi: sunie" : "gruby i krótki: trzyma"}
      </Txt>
    </>
  );
}

/* ═══════════════════════════ 2. pijawka ═══════════════════════════ */

const GRUNT = 438;
const D_MIN = 66;
const D_MAX = 246;
const KROK = D_MAX - D_MIN;
const L_MIN = 150;
const L_MAX = 258;
const T_KROKU = 3.2;
const KROKI = 2;
const T_PIJ = T_KROKU * KROKI;
/** położenie tylnej przyssawki na początku */
const XR0 = 500;

function bezier(p0: Pt, c1: Pt, c2: Pt, p3: Pt, n: number): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const a = (1 - t) ** 3;
    const b = 3 * (1 - t) ** 2 * t;
    const c = 3 * (1 - t) * t * t;
    const d = t ** 3;
    return [a * p0[0] + b * c1[0] + c * c2[0] + d * p3[0], a * p0[1] + b * c1[1] + c * c2[1] + d * p3[1]] as Pt;
  });
}

/** oś ciała pijawki od tylnej przyssawki do przedniej: łuk o zadanej długości */
function osPijawki(pr: Pt, pf: Pt, dl: number): Pt[] {
  const d = Math.hypot(pf[0] - pr[0], pf[1] - pr[1]);
  const luk = (h: number) => bezier(pr, [pr[0] - d * 0.08, pr[1] - h], [pf[0] + d * 0.08, pf[1] - h], pf, 40);
  let lo = 2;
  let hi = 260;
  for (let i = 0; i < 22; i++) {
    const mid = (lo + hi) / 2;
    if (dlugosc(luk(mid)) < dl) lo = mid;
    else hi = mid;
  }
  return luk((lo + hi) / 2);
}

/** stan kroczenia w chwili t: położenia przyssawek, które trzymają, długość ciała */
function kroczenie(t: number) {
  const n = Math.min(KROKI - 1e-9, Math.max(0, t / T_KROKU));
  const k = Math.floor(n);
  const p = t >= T_PIJ ? 1 : n - k;
  const xr0 = XR0 - k * KROK;
  // 0–0,46: przód się wyciąga; 0,46–0,54: obie trzymają; 0,54–0,96: tył się podciąga; potem obie trzymają
  const a = smooth(p / 0.46);
  const b = smooth((p - 0.54) / 0.42);
  const xf = xr0 - D_MIN - KROK * a;
  const xr = xr0 - KROK * b;
  const przodWolny = p > 0.02 && p < 0.46;
  const tylWolny = p > 0.54 && p < 0.96;
  const yf = GRUNT - 4 - (przodWolny ? 30 * Math.sin(Math.PI * (p / 0.46)) : 0);
  const yr = GRUNT - 5 - (tylWolny ? 14 * Math.sin(Math.PI * ((p - 0.54) / 0.42)) : 0);
  const d = xr - xf;
  const dl = lerp(L_MIN, L_MAX, (d - D_MIN) / KROK);
  return { pf: [xf, yf] as Pt, pr: [xr, yr] as Pt, przodTrzyma: !przodWolny, tylTrzyma: !tylWolny, dl, etap: p < 0.5 ? 0 : 1 };
}

function PijawkaZBoku({ t, on }: { t: number; on: (id: string) => boolean }) {
  const s = kroczenie(t);
  const os = osPijawki(s.pr, s.pf, s.dl);
  const grub = Math.sqrt(L_MAX / s.dl);
  // półgrubość od tyłu (0) do przodu (1): najgrubsza za połową, zwężona ku przodowi
  const pol = (q: number) => 8.6 * grub * (q < 0.3 ? lerp(0.66, 1, smooth(q / 0.3)) : lerp(1, 0.4, smooth((q - 0.3) / 0.7)));
  const w = wstega(os, pol);
  const hl = on("cialo-pijawki");
  const przyssawka = (id: string, p: Pt, R: number, trzyma: boolean) => {
    const a = on(id) || trzyma;
    return (
      <SvgPart id={id}>
        <circle cx={p[0]} cy={p[1]} r={R + 8} fill="transparent" />
        <ellipse cx={p[0]} cy={trzyma ? GRUNT - 3 : p[1]} rx={trzyma ? R : R * 0.78} ry={trzyma ? R * 0.3 : R * 0.42} fill={a ? B.accent : C.pijawka} fillOpacity={a ? 0.9 : 1} stroke={a ? B.accent : C.pijawkaBrzeg} strokeWidth={2} />
      </SvgPart>
    );
  };
  return (
    <>
      {przyssawka("przyssawka-tylna", s.pr, 17, s.tylTrzyma)}
      {przyssawka("przyssawka-przednia", s.pf, 10.5, s.przodTrzyma)}
      <SvgPart id="cialo-pijawki">
        <path d={w.d} fill={C.pijawka} stroke={hl ? B.accent : C.pijawkaBrzeg} strokeWidth={hl ? 3 : 1.8} strokeLinejoin="round" />
        {/* drobne pierścienie – zbliżają się do siebie, gdy ciało się kurczy */}
        {w.gora.map((g, i) => {
          if (i < 2 || i > w.gora.length - 3) return null;
          const d = w.dol[i]!;
          return <line key={i} x1={g[0]} y1={g[1]} x2={d[0]} y2={d[1]} stroke="#2e331f" strokeWidth={1.1} opacity={0.75} />;
        })}
      </SvgPart>
    </>
  );
}

/** pijawka z góry: przód po lewej; oś pozioma w y = 0, długość 440 */
const PIJ_L = 440;
const PIJ_OS: Pt[] = Array.from({ length: 61 }, (_, i) => [(i / 60) * PIJ_L, 0] as Pt);
const pijPol = (q: number) => {
  // q: 0 = przód, 1 = tył
  if (q < 0.03) return lerp(4, 9.5, Math.sqrt(q / 0.03));
  if (q < 0.62) return lerp(9.5, 27, smooth((q - 0.03) / 0.59));
  if (q < 0.94) return lerp(27, 17, smooth((q - 0.62) / 0.32));
  return lerp(17, 9, (q - 0.94) / 0.06);
};
const PIJ = wstega(PIJ_OS, pijPol);

function PijawkaZGory({ on }: { on: (id: string) => boolean }) {
  const hl = on("cialo-pijawki");
  const tyl = on("przyssawka-tylna");
  const przod = on("przyssawka-przednia");
  const pas = (f: number) => lamana(PIJ_OS.slice(3, -4).map(([x], i) => [x, f * pijPol((i + 3) / 60)] as Pt));
  return (
    <>
      {/* tylna przyssawka – większa; wystaje spod końca ciała */}
      <SvgPart id="przyssawka-tylna">
        <circle cx={PIJ_L + 3} cy={0} r={20} fill={tyl ? B.accent : C.pijawka} fillOpacity={tyl ? 0.85 : 1} stroke={tyl ? B.accent : C.pijawkaBrzeg} strokeWidth={2.2} />
        <circle cx={PIJ_L + 3} cy={0} r={11} fill="none" stroke="#2e331f" strokeWidth={1.4} opacity={0.6} />
        <Podpis x={PIJ_L + 22} y={72} to={[PIJ_L + 8, 21]} anchor="end" color={tyl ? B.accent : B.text}>
          tylna przyssawka
        </Podpis>
      </SvgPart>
      <SvgPart id="cialo-pijawki">
        <path d={gladka([...PIJ.gora, ...[...PIJ.dol].reverse()], true, 0.6)} fill={C.pijawka} stroke={hl ? B.accent : C.pijawkaBrzeg} strokeWidth={hl ? 3.2 : 2.2} strokeLinejoin="round" />
        {/* drobne pierścienie */}
        {Array.from({ length: 86 }, (_, i) => {
          const q = (i + 2) / 90;
          const x = q * PIJ_L;
          const h = pijPol(q) - 1.4;
          return <line key={i} x1={x} y1={-h} x2={x} y2={h} stroke="#2e331f" strokeWidth={1} opacity={0.42} />;
        })}
        {/* podłużne, rdzawe pasy na grzbiecie */}
        {[-0.62, -0.26, 0.26, 0.62].map((f) => (
          <path key={f} d={pas(f)} fill="none" stroke={C.pijawkaPasy} strokeWidth={Math.abs(f) > 0.5 ? 2.4 : 3.2} strokeLinecap="round" opacity={0.7} />
        ))}
      </SvgPart>
      {/* przednia przyssawka z otworem gębowym – po stronie brzusznej, więc „jak na prześwietleniu” */}
      <SvgPart id="przyssawka-przednia">
        <circle cx={11} cy={0} r={16} fill="transparent" />
        <circle cx={11} cy={0} r={8.6} fill="none" stroke={przod ? B.accent : "#f0ead2"} strokeWidth={2.2} strokeDasharray="4 3.2" />
        {/* trzy szczęki wokół otworu gębowego */}
        {[90, 210, 330].map((deg) => (
          <line key={deg} x1={11} y1={0} x2={11 + 4.6 * Math.cos((deg * Math.PI) / 180)} y2={4.6 * Math.sin((deg * Math.PI) / 180)} stroke={przod ? B.accent : "#f0ead2"} strokeWidth={1.6} strokeLinecap="round" />
        ))}
        <Podpis x={-12} y={72} to={[10, 12]} anchor="start" color={przod ? B.accent : B.text}>
          przednia przyssawka
        </Podpis>
      </SvgPart>
    </>
  );
}

function Dno() {
  const kamyki = useMemo(() => {
    const rnd = seeded(5);
    return Array.from({ length: 16 }, () => ({ x: 10 + rnd() * 580, y: GRUNT + 8 + rnd() * 20, r: 2 + rnd() * 4 }));
  }, []);
  return (
    <g pointerEvents="none">
      <rect x={0} y={262} width={600} height={GRUNT - 262} fill={C.woda} />
      <rect x={0} y={GRUNT} width={600} height={40} fill="#3b3a44" />
      <line x1={0} y1={GRUNT} x2={600} y2={GRUNT} stroke="#8a8794" strokeWidth={2} />
      {kamyki.map((k, i) => (
        <ellipse key={i} cx={k.x} cy={k.y} rx={k.r * 1.4} ry={k.r} fill="#5a5863" />
      ))}
      <line x1={XR0 + 22} y1={GRUNT - 30} x2={XR0 + 22} y2={GRUNT - 2} stroke={B.muted} strokeWidth={2} strokeDasharray="5 4" />
      <Txt x={XR0 + 30} y={GRUNT - 14} anchor="start" size={21} color={B.muted}>
        start
      </Txt>
    </g>
  );
}

/* ═══════════════════════════ scena ═══════════════════════════ */

const TYLKO_D = ["segmenty", "przod", "siodelko", "szczecinki", "miesnie-okrezne", "miesnie-podluzne"];
const TYLKO_P = ["cialo-pijawki", "przyssawka-przednia", "przyssawka-tylna"];

function Tytul({ nazwa, reszta }: { nazwa: string; reszta: string }) {
  return (
    <text x={20} y={38} fontSize={23} fontFamily={FONT} fill={B.muted} pointerEvents="none">
      <tspan fill={B.text} fontWeight={700}>
        {nazwa}
      </tspan>
      <tspan fill={B.muted}>{reszta}</tspan>
    </text>
  );
}

export default function PierscieniceBudowaIRuch() {
  const scene = useScene();
  const raw = String(useSceneValue("zwierze", "dzdzownica"));
  const chwila = clamp(Number(useSceneValue("chwila", 0)) || 0, 0, 1);
  const koniec = !!useSceneValue("koniec", false);
  const on = (id: string) => scene.active === id || scene.focus === id;

  let pijawka = raw === "pijawka";
  if (scene.active && TYLKO_P.includes(scene.active)) pijawka = true;
  if (scene.active && TYLKO_D.includes(scene.active)) pijawka = false;

  const T = pijawka ? T_PIJ : T_DZD;
  const play = usePlay(`${pijawka}|${chwila}|${scene.step}`, T, scene.motion > 0);
  const t = koniec && play.faza === "idle" ? T : play.t;
  const rusza = play.faza !== "idle" || koniec;
  const gotowe = rusza && t >= T - 1e-6;

  let l1: string;
  let l2: string;
  let rysunek: ReactElement;
  let opis: string;
  if (pijawka) {
    const s = kroczenie(t);
    if (!rusza) {
      l1 = "Naciśnij „Krocz” i sprawdź,";
      l2 = "która przyssawka trzyma dno.";
    } else if (gotowe) {
      l1 = "Pijawka zrobiła dwa kroki:";
      l2 = "przyssawki trzymają na zmianę.";
    } else if (s.etap === 0) {
      l1 = "Tylna przyssawka trzyma,";
      l2 = "ciało wyciąga się do przodu.";
    } else {
      l1 = "Przednia przyssawka trzyma,";
      l2 = "ciało kurczy się w pętlę.";
    }
    opis = `Pijawka lekarska: spłaszczone ciało z drobnych pierścieni, bez szczecinek, przednia i tylna przyssawka. ${l1} ${l2}`;
    rysunek = (
      <>
        <Tytul nazwa="pijawka lekarska" reszta=" · pijawka · 10–15 cm" />
        <Txt x={580} y={82} anchor="end" size={21} color={B.dim}>
          widok z góry
        </Txt>
        <g transform="translate(76 150)">
          <PijawkaZGory on={on} />
        </g>
        <Dno />
        <Txt x={20} y={290} anchor="start" size={21} color={B.dim}>
          widok z boku
        </Txt>
        <PijawkaZBoku t={t} on={on} />
      </>
    );
  } else {
    const u = U0 + 2 * Math.PI * (chwila + t / T_FALI);
    if (!rusza) {
      l1 = "Naciśnij „Pełzaj” i sprawdź,";
      l2 = "które segmenty trzymają tunel.";
    } else if (gotowe) {
      l1 = "Dwie fale skurczów przeszły";
      l2 = "od przodu do tyłu ciała.";
    } else {
      l1 = "Grube segmenty trzymają,";
      l2 = "cienkie suną naprzód.";
    }
    opis = `Dżdżownica ziemna w tunelu: ciało z pierścieni, zaostrzony przód, siodełko, szczecinki. ${l1} ${l2}`;
    rysunek = (
      <>
        <Tytul nazwa="dżdżownica ziemna" reszta=" · skąposzczet · 10–30 cm" />
        <Gleba />
        <Dzdzownica u={u} on={on} />
        <SvgPart id="miesnie-okrezne">
          <KartaSegmentu x={10} rodzaj="okrezne" on={on("miesnie-okrezne")} />
        </SvgPart>
        <SvgPart id="miesnie-podluzne">
          <KartaSegmentu x={306} rodzaj="podluzne" on={on("miesnie-podluzne")} />
        </SvgPart>
      </>
    );
  }

  return (
    <SvgStage viewBox="0 0 600 600" role="img" aria-label={opis}>
      {rysunek}
      <rect x={6} y={488} width={588} height={104} rx={16} fill={B.panel} stroke={B.line} pointerEvents="none" />
      <Guzik x={16} y={510} w={176} h={60} fs={23} label={napisGuzika(play.faza, pijawka ? "Krocz" : "Pełzaj", "Jeszcze raz")} onClick={play.toggle} />
      <Txt x={206} y={534} anchor="start" size={22} color={gotowe ? B.accent : B.text}>
        {l1}
      </Txt>
      <Txt x={206} y={564} anchor="start" size={22} color={gotowe ? B.accent : B.text}>
        {l2}
      </Txt>
    </SvgStage>
  );
}
