/**
 * Charakterystyki prądowo-napięciowe I(U) (SVG, bez three.js): opornik 20 Ω, żarówka 6 V z żarnikiem wolframowym,
 * dioda LED czerwona i niebieska.
 *
 * Co pokazuje: u góry układ pomiarowy z lekcji – regulowany zasilacz, amperomierz szeregowo, woltomierz równolegle
 * do badanego elementu (przy diodzie także opornik ochronny 220 Ω albo jego brak). Pod spodem wykres I(U) we
 * wszystkich czterech ćwiartkach: suwak napięcia zasilacza przesuwa punkt pomiarowy, a za nim rysuje się
 * charakterystyka (ślad zostaje; ślady innych elementów o tej samej skali zostają jako fioletowe linie porównania).
 * Zamiana biegunów („zaporowo”) daje ujemne napięcie i prąd – tak jak minus na ekranie miernika.
 *
 * Model (liczby z lekcji `pp2026-sp-8-fizyka/t-4-p1-1`):
 *   opornik  I = U : 20 Ω (stała temperatura),
 *   żarówka  krzywa przez punkty z tabeli lekcji (0; 0), (1 V; 0,12 A), (2 V; 0,18 A), (4 V; 0,26 A), (6 V; 0,32 A)
 *            – interpolacja monotoniczna (PCHIP), symetryczna przy zamianie biegunów; opór zimnego żarnika ok. 6,7 Ω,
 *   LED      model diody: I = Is·(e^(Uj/m) − 1), U = Uj + I·Rs (m = 0,045 V, Rs = 5 Ω); 20 mA przy 2,0 V (czerwona)
 *            i 3,0 V (niebieska); w kierunku zaporowym prąd praktycznie zerowy. Z opornikiem ochronnym 220 Ω
 *            zasilacz 6 V daje ok. 18 mA (czerwona) i 14 mA (niebieska); bez niego powyżej 20 mA scena ostrzega
 *            (punkt i ślad różowe, komunikat „dioda się spali”) – to tylko pokaz na ekranie.
 *   Okienko „od środka” (opornik i żarówka): różowe jony drgają, niebieskie elektrony dryfują. Amplituda drgań jest
 *   umowna i rośnie z oporem żarnika (w oporniku stała); ruch trwa 12 s po każdej zmianie, potem scena staje.
 *
 * Elementy (id → YAML `parts`): "zasilacz", "amperomierz", "woltomierz", "element", "opornik-ochronny" (tylko LED),
 * "wykres", "lupa" (opornik i żarówka), "odczyt", "prog" i "granica" (tylko LED).
 *
 * Stan (`params` / `state` / `controls`):
 *   element    "opornik" | "zarowka" | "led-czerwona" | "led-niebieska"            (domyślnie "opornik")
 *   kierunek   "przewodzenie" | "zaporowo" – zaporowo = bieguny zasilacza zamienione  ("przewodzenie")
 *   napiecie   napięcie zasilacza 0–6 V                                               (0)
 *   ochronny   opornik ochronny 220 Ω przed diodą (tylko LED)                         (true)
 *   lupa       okienko „od środka” dla opornika i żarówki                             (true)
 *   ruch       ruch w okienku; scena sama go włącza po każdej zmianie i wyłącza po 12 s (true)
 *   slad       ślad narysowany już przy wejściu w krok – do tego napięcia na elemencie (V), kierunek przewodzenia (0)
 *   sladZ      to samo po zamianie biegunów (wartość dodatnia, w woltach)                (0)
 *   porownaj   "" | id elementu – cała charakterystyka innego elementu jako linia porównania ("")
 * Ślady narysowane suwakiem są lokalne: wracają do ustawień kroku przy zmianie kroku.
 */
import { useEffect, useId, useRef, useState } from "react";
import { SvgPart, SvgStage, seeded, useScene, useSceneValue } from "../kit";
import { F, FONT, clamp, fmt, useElementSize, viewWidth } from "./svg-wspolne";
import { KOL, usePetla, useWidoczny } from "./laboratorium-obwodow-wspolne";

const H = 440;
const FS = 16.5;
const FS_MALY = 16;

/* ───────────────────────── model ───────────────────────── */

type ElId = "opornik" | "zarowka" | "led-czerwona" | "led-niebieska";
const ELEMENTY: ElId[] = ["opornik", "zarowka", "led-czerwona", "led-niebieska"];
type LedId = "led-czerwona" | "led-niebieska";
const czyLed = (e: ElId): e is LedId => e === "led-czerwona" || e === "led-niebieska";

const U_MAX = 6; // zakres suwaka i osi [V]
const R_OPORNIKA = 20; // [Ω]
const R_OCHRONNY = 220; // [Ω]
const I_BEZPIECZNY = 0.02; // [A]
const SZYBKOSC = 4; // z taką szybkością punkt pomiarowy „dojeżdża” do ustawienia suwaka [V/s]
const CZAS_RUCHU = 12; // tyle sekund po zmianie drgają jony w okienku

// żarówka: punkty z tabeli lekcji
const ZAR_U = [0, 1, 2, 4, 6];
const ZAR_I = [0, 0.12, 0.18, 0.26, 0.32];
const P_NOMINALNA = 6 * 0.32; // moc żarówki przy 6 V [W]

/** Nachylenia monotonicznej interpolacji Hermite'a (Fritsch–Carlson, jak PCHIP). */
function nachylenia(xs: number[], ys: number[]): number[] {
  const n = xs.length;
  const h: number[] = [];
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    h.push(xs[i + 1]! - xs[i]!);
    d.push((ys[i + 1]! - ys[i]!) / h[i]!);
  }
  const m = new Array<number>(n).fill(0);
  for (let i = 1; i < n - 1; i++) {
    const a = d[i - 1]!;
    const b = d[i]!;
    if (a * b <= 0) continue;
    const w1 = 2 * h[i]! + h[i - 1]!;
    const w2 = h[i]! + 2 * h[i - 1]!;
    m[i] = (w1 + w2) / (w1 / a + w2 / b);
  }
  const brzeg = (h0: number, h1: number, d0: number, d1: number) => {
    let v = ((2 * h0 + h1) * d0 - h0 * d1) / (h0 + h1);
    if (Math.sign(v) !== Math.sign(d0)) v = 0;
    else if (Math.sign(d0) !== Math.sign(d1) && Math.abs(v) > Math.abs(3 * d0)) v = 3 * d0;
    return v;
  };
  m[0] = brzeg(h[0]!, h[1]!, d[0]!, d[1]!);
  m[n - 1] = brzeg(h[n - 2]!, h[n - 3]!, d[n - 2]!, d[n - 3]!);
  return m;
}
const ZAR_M = nachylenia(ZAR_U, ZAR_I);

function iZarowki(u: number): number {
  const a = Math.abs(u);
  const s = Math.sign(u);
  const n = ZAR_U.length;
  if (a >= ZAR_U[n - 1]!) return s * (ZAR_I[n - 1]! + ZAR_M[n - 1]! * (a - ZAR_U[n - 1]!));
  let i = 0;
  while (i < n - 2 && a > ZAR_U[i + 1]!) i++;
  const x0 = ZAR_U[i]!;
  const h = ZAR_U[i + 1]! - x0;
  const t = (a - x0) / h;
  const t2 = t * t;
  const t3 = t2 * t;
  const v = (2 * t3 - 3 * t2 + 1) * ZAR_I[i]! + (t3 - 2 * t2 + t) * h * ZAR_M[i]! + (-2 * t3 + 3 * t2) * ZAR_I[i + 1]! + (t3 - t2) * h * ZAR_M[i + 1]!;
  return s * v;
}
/** opór zimnego żarnika (nachylenie krzywej w zerze) */
const R_ZIMNY = 1 / ZAR_M[0]!;

const LED_M = 0.045; // [V] – „m·kT/e” diody
const LED_RS = 5; // opór wewnętrzny diody [Ω]
const LED: Record<LedId, { U20: number; prog: [number, number]; swiatlo: string; nazwa: string; krotko: string }> = {
  "led-czerwona": { U20: 2.0, prog: [1.8, 2.0], swiatlo: "#ff6b5e", nazwa: "LED czerwona", krotko: "czerwona" },
  "led-niebieska": { U20: 3.0, prog: [2.8, 3.2], swiatlo: "#6d9cff", nazwa: "LED niebieska", krotko: "niebieska" },
};
const ledIs = (U20: number) => I_BEZPIECZNY / (Math.exp((U20 - I_BEZPIECZNY * LED_RS) / LED_M) - 1);
/** napięcie na diodzie przy prądzie I (jawnie) */
const uLed = (I: number, Is: number) => LED_M * Math.log(I / Is + 1) + I * LED_RS;

/**
 * Prąd diody, gdy na diodzie i oporze `Rdod` połączonym z nią szeregowo jest razem napięcie u (u ≤ 0: praktycznie
 * zero). Bisekcja po napięciu złącza Uj – prąd liczy się z niego jawnie, więc wynik jest dokładny także dla prądów
 * rzędu 10⁻²⁰ A. Zwraca [prąd, napięcie na samej diodzie].
 */
function diodaZOporem(u: number, U20: number, Rdod: number): [number, number] {
  if (u <= 0) return [0, u];
  const Is = ledIs(U20);
  let lo = 0;
  let hi = u;
  for (let k = 0; k < 60; k++) {
    const uj = (lo + hi) / 2;
    const I = Is * (Math.exp(uj / LED_M) - 1);
    if (uj + I * (LED_RS + Rdod) > u) hi = uj;
    else lo = uj;
  }
  const I = Is * (Math.exp(lo / LED_M) - 1);
  return [I, lo + I * LED_RS];
}
const iLed = (u: number, U20: number) => diodaZOporem(u, U20, 0)[0];

/** charakterystyka: prąd przy napięciu u NA ELEMENCIE (ze znakiem) */
function prad(el: ElId, u: number): number {
  if (el === "opornik") return u / R_OPORNIKA;
  if (el === "zarowka") return iZarowki(u);
  return iLed(u, LED[el].U20);
}

interface Punkt {
  /** napięcie na elemencie (ze znakiem) */
  U: number;
  /** natężenie prądu (ze znakiem) */
  I: number;
}

/** punkt pracy dla napięcia zasilacza `us` (ze znakiem: ujemne = bieguny zamienione) */
function punktPracy(el: ElId, us: number, ochronny: boolean): Punkt {
  if (!czyLed(el) || us <= 0 || !ochronny) return { U: us, I: prad(el, us) };
  // dioda z opornikiem ochronnym: us = U_D + I·R
  const [I, Ud] = diodaZOporem(us, LED[el].U20, R_OCHRONNY);
  return { U: Ud, I };
}

/* ───────────────────────── zapis liczb ───────────────────────── */

const minus = (s: string) => s.replace("-", "−");
const znak = (v: number, d: number) => (Math.abs(Math.round(v * 10 ** d) / 10 ** d - v) < 1e-7 * Math.max(1, Math.abs(v)) ? "=" : "≈");
/** amperomierz: ampery (2 miejsca, gdy wartość jest „okrągła”, inaczej 3) albo miliampery przy diodzie */
function odczytI(I: number, led: boolean): string {
  if (led) return minus(`${fmt(Math.abs(I) < 5e-5 ? 0 : I * 1000, 1)} mA`);
  const d = Math.abs(I * 100 - Math.round(I * 100)) < 1e-6 ? 2 : 3;
  return minus(`${fmt(Math.abs(I) < 5e-6 ? 0 : I, d)} A`);
}
const odczytU = (U: number) => minus(`${fmt(Math.abs(U) < 0.005 ? 0 : U, 2)} V`);
function opor(R: number): string {
  if (R >= 1000) return `${znak(R / 1000, 1)} ${fmt(R / 1000, 1)} kΩ`;
  if (R >= 100) return `${znak(R, 0)} ${fmt(R, 0)} Ω`;
  if (Math.abs(R - Math.round(R)) < 1e-6) return `= ${fmt(Math.round(R), 0)} Ω`;
  return `${znak(R, 1)} ${fmt(R, 1)} Ω`;
}

/* ───────────────────────── stan lokalny: ślady ───────────────────────── */

interface Zakres {
  /** do jakiego napięcia na elemencie narysowano ślad w kierunku przewodzenia */
  f: number;
  /** … i po zamianie biegunów (wartość dodatnia) */
  r: number;
}
type Slady = Partial<Record<ElId, Zakres>>;

/** ślady przy wejściu w krok: bieżący element z `slad`/`sladZ`, element porównania – cała charakterystyka */
function poczatek(el: ElId, f: number, r: number, porownaj: ElId | null): Slady {
  const sl: Slady = { [el]: { f, r } };
  if (porownaj && porownaj !== el) sl[porownaj] = { f: U_MAX, r: U_MAX };
  return sl;
}

function parseEl(v: unknown): ElId {
  return (ELEMENTY as string[]).includes(String(v)) ? (v as ElId) : "opornik";
}

/* ───────────────────────── rysunki ───────────────────────── */

function Halo({ id, kolor }: { id: string; kolor: string }) {
  return (
    <radialGradient id={id}>
      <stop offset="0%" stopColor={kolor} stopOpacity={0.85} />
      <stop offset="45%" stopColor={kolor} stopOpacity={0.28} />
      <stop offset="100%" stopColor={kolor} stopOpacity={0} />
    </radialGradient>
  );
}

/** napis z ciemną obwódką – czytelny także na liniach wykresu */
function Napis({ x, y, children, kolor = F.muted, rozmiar = FS_MALY, kotwica = "start", waga = 500 }: { x: number; y: number; children: string; kolor?: string; rozmiar?: number; kotwica?: "start" | "middle" | "end"; waga?: number }) {
  return (
    <text x={x} y={y} textAnchor={kotwica} fontSize={rozmiar} fontWeight={waga} fill={kolor} fontFamily={FONT} stroke={KOL.tlo} strokeWidth={4} strokeLinejoin="round" paintOrder="stroke" pointerEvents="none">
      {children}
    </text>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function CharakterystykiIU() {
  const scene = useScene();
  const st = (scene.stepInfo?.state ?? {}) as Record<string, unknown>;

  // W pierwszym renderze po zmianie kroku kontrolki mają jeszcze stare wartości (widżet poprawia je w efekcie) –
  // wtedy bierzemy wartości wprost ze stanu kroku.
  const [krok, setKrok] = useState(scene.step);
  const swiezyKrok = krok !== scene.step;
  useEffect(() => {
    if (krok !== scene.step) setKrok(scene.step);
  }, [krok, scene.step]);
  const z = <T,>(klucz: string, v: T): unknown => (swiezyKrok && st[klucz] !== undefined ? st[klucz] : v);

  const el = parseEl(z("element", useSceneValue("element", "opornik")));
  const kier = String(z("kierunek", useSceneValue("kierunek", "przewodzenie"))) === "zaporowo" ? -1 : 1;
  const napiecie = clamp(Number(z("napiecie", useSceneValue("napiecie", 0))) || 0, 0, U_MAX);
  const ochronny = !!z("ochronny", useSceneValue("ochronny", true));
  const lupaWl = !!z("lupa", useSceneValue("lupa", true));
  const ruch = !!z("ruch", useSceneValue("ruch", true));
  const sladF = clamp(Number(useSceneValue("slad", 0)) || 0, 0, U_MAX);
  const sladR = clamp(Number(useSceneValue("sladZ", 0)) || 0, 0, U_MAX);
  const porownajRaw = String(useSceneValue("porownaj", ""));
  const porownaj: ElId | null = (ELEMENTY as string[]).includes(porownajRaw) ? (porownajRaw as ElId) : null;
  const led = czyLed(el);
  const cel = kier * napiecie;

  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const widoczny = useWidoczny(svgRef);
  const W = viewWidth(size, H, 420, 720, 480);
  const uid = useId().replace(/[^a-z0-9]/gi, "");
  const ruchomo = scene.motion > 0;

  /* ── punkt pomiarowy dojeżdża do ustawienia suwaka; ślad rośnie razem z nim ── */
  const [anim, setAnim] = useState(() => ({ step: scene.step, el, us: cel }));
  const [slady, setSlady] = useState<Slady>(() => poczatek(el, sladF, sladR, porownaj));
  let a = anim;
  let sl = slady;
  if (a.step !== scene.step) {
    // nowy krok: płynnie tylko wtedy, gdy ten sam element, ten sam kierunek i napięcie rośnie
    const plynnie = ruchomo && widoczny && a.el === el && a.us * cel >= 0 && Math.abs(cel) >= Math.abs(a.us);
    a = { step: scene.step, el, us: plynnie ? a.us : cel };
    sl = poczatek(el, sladF, sladR, porownaj);
  } else if (a.el !== el) {
    a = { ...a, el, us: cel };
  }
  if ((!ruchomo || !widoczny) && a.us !== cel) a = { ...a, us: cel };
  if (a !== anim) setAnim(a);

  const p = punktPracy(el, a.us, ochronny);
  const zak = sl[el] ?? { f: 0, r: 0 };
  if (p.U > zak.f + 1e-9 || -p.U > zak.r + 1e-9) sl = { ...sl, [el]: { f: Math.max(zak.f, p.U), r: Math.max(zak.r, -p.U) } };
  if (sl !== slady) setSlady(sl);

  const celRef = useRef(cel);
  celRef.current = cel;
  usePetla(ruchomo && widoczny && Math.abs(anim.us - cel) > 1e-6, (dt) => {
    setAnim((s) => {
      const d = celRef.current - s.us;
      if (Math.abs(d) < 1e-6) return s;
      const krokU = SZYBKOSC * dt;
      return { ...s, us: Math.abs(d) <= krokU ? celRef.current : s.us + Math.sign(d) * krokU };
    });
  });

  /* ── wielkości do pokazania ── */
  const I = p.I;
  const U = p.U;
  const Imax = led ? 0.04 : 0.4;
  const zaDuzo = led && I > I_BEZPIECZNY + 1e-6;
  const P = Math.abs(U * I);
  const jasnosc = el === "zarowka" ? clamp(P / P_NOMINALNA, 0, 1) : led ? clamp(I / I_BEZPIECZNY, 0, 1.2) : 0;
  const ledInfo = czyLed(el) ? LED[el] : null;

  /* ── geometria ── */
  const sx = (W - 420) / 2; // pasek z układem pomiarowym jest wyśrodkowany
  const BX = sx + 34;
  const AX = sx + 178;
  const PX = sx + 252;
  const EX = sx + 318;
  const VX = sx + 390;
  const TW = 40; // górny przewód
  const BW = 100; // dolny przewód
  const EC = 70; // środek elementu

  const gx0 = 50;
  const gx1 = W - 12;
  const gy0 = 126;
  const gy1 = 400;
  const x0 = (gx0 + gx1) / 2;
  const y0 = (gy0 + gy1) / 2;
  const X = (u: number) => x0 + (u / U_MAX) * ((gx1 - gx0) / 2);
  const Y = (i: number) => y0 - (i / Imax) * ((gy1 - gy0) / 2);

  /** ścieżka charakterystyki od 0 do u (ze znakiem), ucięta trochę nad wykresem */
  const krzywa = (e: ElId, u: number): string => {
    if (Math.abs(u) < 1e-4) return "";
    const n = Math.max(12, Math.round(Math.abs(u) * 30));
    const pts: string[] = [];
    for (let k = 0; k <= n; k++) {
      const uu = (u * k) / n;
      const ii = prad(e, uu);
      pts.push(`${X(uu).toFixed(1)},${Y(clamp(ii, -Imax * 1.08, Imax * 1.08)).toFixed(1)}`);
      if (Math.abs(ii) > Imax * 1.08) break;
    }
    return `M${pts.join(" L")}`;
  };
  /** ta sama ścieżka, ale tylko fragment powyżej bezpiecznego prądu (dioda) */
  const krzywaZaDuzo = (e: ElId, u: number): string => {
    if (!czyLed(e) || u <= 0) return "";
    const pts: string[] = [];
    const n = Math.max(12, Math.round(u * 60));
    for (let k = 0; k <= n; k++) {
      const uu = (u * k) / n;
      const ii = prad(e, uu);
      if (ii < I_BEZPIECZNY) continue;
      pts.push(`${X(uu).toFixed(1)},${Y(Math.min(ii, Imax * 1.08)).toFixed(1)}`);
      if (ii > Imax * 1.08) break;
    }
    return pts.length > 1 ? `M${pts.join(" L")}` : "";
  };

  const tenSamZakres = (e: ElId) => czyLed(e) === led;
  const duchy = ELEMENTY.filter((e) => e !== el && tenSamZakres(e) && sl[e] && (sl[e]!.f > 0.05 || sl[e]!.r > 0.05));

  /* ── okienko „od środka” ── */
  const lupa = lupaWl && !led;
  const lx = gx0 + 6;
  const ly = gy0 + 6;
  const lw = x0 - gx0 - 16;
  const lh = y0 - gy0 - 14;
  const Rteraz = Math.abs(I) > 1e-6 ? Math.abs(U / I) : el === "zarowka" ? R_ZIMNY : R_OPORNIKA;
  const amp = el === "zarowka" ? clamp(2.5 + 0.5 * (Rteraz - R_ZIMNY), 2.5, 9) : 2.5; // umowna amplituda drgań jonów
  const KOLUMNY = 5;
  const RZEDY = 3;
  const jony = useRef<SVGGElement>(null);
  const elektrony = useRef<SVGGElement>(null);
  const los = useRef<{ fx: number; fy: number; px: number; py: number }[]>([]);
  if (los.current.length === 0) {
    const r = seeded(11);
    for (let k = 0; k < KOLUMNY * RZEDY + 6; k++) los.current.push({ fx: 9 + 6 * r(), fy: 9 + 6 * r(), px: 6.28 * r(), py: 6.28 * r() });
  }
  const siatka = (k: number): [number, number] => {
    const dx = (lw - 20) / KOLUMNY;
    return [lx + 10 + dx / 2 + (k % KOLUMNY) * dx, ly + 44 + Math.floor(k / KOLUMNY) * 26];
  };
  const startE = (k: number): [number, number] => [lx + 14 + ((k % 3) + (Math.floor(k / 3) ? 0.5 : 0)) * ((lw - 28) / 3), ly + 57 + Math.floor(k / 3) * 26];
  const dane = useRef({ amp, v: 0, lx, lw });
  dane.current = { amp, v: (55 * I) / 0.32, lx, lw };
  const tLupy = useRef(0);
  const czas = useRef(0);
  const setValue = useRef(scene.setValue);
  setValue.current = scene.setValue;
  const ruchRef = useRef(ruch);
  ruchRef.current = ruch;
  const zmiana = `${el}|${kier}|${Math.round(napiecie * 10)}|${scene.step}`;
  useEffect(() => {
    czas.current = 0;
    if (!ruchRef.current) setValue.current("ruch", true);
  }, [zmiana]);
  useEffect(() => {
    if (ruch && czas.current >= CZAS_RUCHU) czas.current = 0;
  }, [ruch]);
  usePetla(ruchomo && widoczny && lupa && ruch, (dt) => {
    tLupy.current += dt;
    czas.current += dt;
    const t = tLupy.current;
    const { amp: A, v, lx: x, lw: w } = dane.current;
    const gj = jony.current;
    for (let k = 0; k < KOLUMNY * RZEDY; k++) {
      const c = gj?.children[k];
      const l = los.current[k]!;
      const [bx, by] = siatka(k);
      c?.setAttribute("cx", (bx + A * Math.sin(l.fx * t + l.px)).toFixed(2));
      c?.setAttribute("cy", (by + 0.8 * A * Math.sin(l.fy * t + l.py)).toFixed(2));
    }
    const ge = elektrony.current;
    const x1 = x + 8;
    const x2 = x + w - 8;
    for (let k = 0; k < 6; k++) {
      const c = ge?.children[k];
      const l = los.current[KOLUMNY * RZEDY + k]!;
      const [bx, by] = startE(k);
      let xx = bx - v * t;
      xx = x1 + ((((xx - x1) % (x2 - x1)) + (x2 - x1)) % (x2 - x1));
      c?.setAttribute("cx", xx.toFixed(2));
      c?.setAttribute("cy", (by + 0.55 * A * Math.sin(l.fx * 0.7 * t + l.py)).toFixed(2));
    }
    if (czas.current >= CZAS_RUCHU) setValue.current("ruch", false);
  });

  /* ── odczyt oporu i stan elementu ── */
  type Linia = { t: string; k: string; r: number; w: number };
  const linie: Linia[] = [{ t: "opór R = U : I", k: F.muted, r: FS_MALY, w: 500 }];
  const brakPradu = Math.abs(I) < (led ? 1e-5 : 1e-6);
  if (Math.abs(U) < 0.005) linie.push({ t: "– (brak napięcia)", k: F.dim, r: FS, w: 600 });
  else if (brakPradu) linie.push({ t: "bardzo duży", k: F.text, r: 19, w: 700 });
  else linie.push({ t: opor(U / I), k: F.text, r: 20, w: 700 });
  if (el === "opornik") linie.push({ t: "stały: prawo Ohma", k: F.muted, r: FS_MALY, w: 500 });
  else if (el === "zarowka") {
    const slowo = P < 0.03 ? "żarnik zimny" : P < 0.3 ? "żarnik ciepły" : P < 1 ? "żarnik gorący" : P < 1.7 ? "bardzo gorący" : "ponad 2000 °C";
    linie.push({ t: slowo, k: P < 0.03 ? F.muted : F.hot, r: FS_MALY, w: 500 });
  } else if (U < 0) {
    linie.push({ t: "zawór zamknięty", k: F.muted, r: FS_MALY, w: 500 });
    if (-U > 5.001) linie.push({ t: "uwaga: zaporowo", k: KOL.awaria, r: FS_MALY, w: 500 }, { t: "LED znosi ok. 5 V", k: KOL.awaria, r: FS_MALY, w: 500 });
  } else if (zaDuzo) {
    linie.push(
      { t: "Za duży prąd!", k: KOL.awaria, r: 17, w: 700 },
      { t: "bezpieczny: 20 mA", k: KOL.awaria, r: FS_MALY, w: 500 },
      { t: "dioda się spali!", k: KOL.awaria, r: FS_MALY, w: 600 },
    );
  } else if (I < 0.0005) linie.push({ t: "prawie bez prądu", k: F.muted, r: FS_MALY, w: 500 });
  else if (I < 0.005) linie.push({ t: "zaczyna świecić", k: ledInfo!.swiatlo, r: FS_MALY, w: 500 });
  else linie.push({ t: "świeci", k: ledInfo!.swiatlo, r: FS_MALY, w: 600 });
  const bx = x0 + 6;
  const by = y0 + 8;
  const bw = gx1 - 4 - bx;
  const bh = 16 + linie.reduce((s, l) => s + l.r * 1.38, 0);

  /* ── napisy na osiach ── */
  const tickiI = led ? [-0.04, -0.03, -0.02, -0.01, 0.01, 0.02, 0.03, 0.04] : [-0.4, -0.3, -0.2, -0.1, 0.1, 0.2, 0.3, 0.4];
  const etykI = (i: number) => minus(led ? fmt(i * 1000, 0) : fmt(i, 1));
  const tickiU = [-6, -5, -4, -3, -2, -1, 1, 2, 3, 4, 5, 6];

  /* ── punkt pomiarowy ── */
  const poza = Math.abs(I) > Imax;
  const px = X(U);
  const py = Y(clamp(I, -Imax, Imax));
  const kolPunktu = zaDuzo ? KOL.awaria : KOL.energia;

  const nazwa = el === "opornik" ? "opornik 20 Ω" : el === "zarowka" ? "żarówka 6 V" : ledInfo!.nazwa;
  const plus = kier > 0;
  const opis =
    `Wykres I(U): ${nazwa}, zasilacz ${fmt(napiecie, 1)} V${plus ? "" : " (bieguny zamienione)"}. ` +
    `Woltomierz ${odczytU(U)}, amperomierz ${odczytI(I, led)}.` +
    (zaDuzo ? " Za duży prąd – dioda by się spaliła." : "");

  const sladAkt = sl[el] ?? { f: 0, r: 0 };
  const kropki: number[] = [];
  if (!led) {
    for (let k = 1; k <= Math.floor(sladAkt.f + 1e-6); k++) kropki.push(k);
    for (let k = 1; k <= Math.floor(sladAkt.r + 1e-6); k++) kropki.push(-k);
  }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      <defs>
        <Halo id={`ch-zar-${uid}`} kolor={KOL.swiatlo} />
        <Halo id={`ch-led-${uid}`} kolor={ledInfo?.swiatlo ?? KOL.swiatlo} />
        <clipPath id={`ch-clip-${uid}`}>
          <rect x={gx0} y={gy0 - 2} width={gx1 - gx0} height={gy1 - gy0 + 4} />
        </clipPath>
      </defs>

      {/* ───── układ pomiarowy ───── */}
      <g fill="none" stroke={KOL.przewod} strokeWidth={2.6} strokeLinejoin="round" pointerEvents="none">
        <path d={`M${BX} ${EC - 6} L${BX} ${TW} L${EX} ${TW} L${EX} ${EC - 18} M${EX} ${EC + 18} L${EX} ${BW} L${BX} ${BW} L${BX} ${EC + 6}`} />
        <path d={`M${EX} ${TW} L${VX} ${TW} L${VX} ${BW} L${EX} ${BW}`} />
        <circle cx={EX} cy={TW} r={4} fill={KOL.przewod} stroke="none" />
        <circle cx={EX} cy={BW} r={4} fill={KOL.przewod} stroke="none" />
      </g>

      <SvgPart id="zasilacz" anchor={[BX, 20]}>
        <rect x={BX - 26} y={EC - 24} width={110} height={48} fill="transparent" />
        {/* długa kreska = biegun „+”; po zamianie biegunów kreski się zamieniają */}
        <line x1={BX - 15} x2={BX + 15} y1={plus ? EC - 6 : EC + 6} y2={plus ? EC - 6 : EC + 6} stroke={F.text} strokeWidth={2.6} />
        <line x1={BX - 7} x2={BX + 7} y1={plus ? EC + 6 : EC - 6} y2={plus ? EC + 6 : EC - 6} stroke={F.text} strokeWidth={5.5} />
        <line x1={BX - 15} y1={EC + 15} x2={BX + 13} y2={EC - 13} stroke={KOL.napiecie} strokeWidth={1.6} />
        <path d={`M${BX + 16} ${EC - 16} l-9 2.5 l6.5 6.5 z`} fill={KOL.napiecie} />
        <text x={BX - 21} y={EC - 6} dy="0.36em" textAnchor="middle" fontSize={18} fontWeight={800} fill={plus ? F.plus : F.minus} fontFamily={FONT}>
          {plus ? "+" : "−"}
        </text>
        <text x={BX - 21} y={EC + 7} dy="0.36em" textAnchor="middle" fontSize={18} fontWeight={800} fill={plus ? F.minus : F.plus} fontFamily={FONT}>
          {plus ? "−" : "+"}
        </text>
        <text x={BX + 26} y={EC - 5} fontSize={FS_MALY} fill={F.muted} fontFamily={FONT}>
          zasilacz
        </text>
        <text x={BX + 26} y={EC + 18} fontSize={19} fontWeight={700} fill={KOL.napiecie} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {`${fmt(napiecie, 1)} V`}
        </text>
      </SvgPart>

      <SvgPart id="amperomierz" anchor={[AX - 30, 64]}>
        <circle cx={AX} cy={TW} r={15} fill={KOL.tlo} stroke={KOL.prad} strokeWidth={2.4} />
        <text x={AX} y={TW} dy="0.36em" textAnchor="middle" fontSize={16} fontWeight={800} fill={KOL.prad} fontFamily={FONT}>
          A
        </text>
        <text x={AX} y={17} textAnchor="middle" fontSize={FS} fontWeight={700} fill={KOL.prad} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {`I = ${odczytI(I, led)}`}
        </text>
      </SvgPart>

      {led && (
        <SvgPart id="opornik-ochronny" anchor={[PX, 18]}>
          <rect x={PX - 24} y={TW - 14} width={48} height={52} fill="transparent" />
          {ochronny ? (
            <rect x={PX - 17} y={TW - 7} width={34} height={14} rx={2} fill={KOL.tlo} stroke={F.metal} strokeWidth={2} />
          ) : (
            <rect x={PX - 17} y={TW - 7} width={34} height={14} rx={2} fill="none" stroke={KOL.awaria} strokeWidth={1.4} strokeDasharray="4 3" opacity={0.75} />
          )}
          <text x={ochronny ? PX : PX - 10} y={TW + 25} textAnchor="middle" fontSize={FS_MALY} fontWeight={ochronny ? 500 : 650} fill={ochronny ? F.muted : KOL.awaria} fontFamily={FONT}>
            {ochronny ? `${R_OCHRONNY} Ω` : "bez opornika"}
          </text>
        </SvgPart>
      )}

      <SvgPart id="element" anchor={[EX + 26, 52]}>
        <rect x={EX - 22} y={EC - 26} width={44} height={52} fill="transparent" />
        {el !== "opornik" && (
          <path d={`M${EX} ${EC - 19} L${EX} ${led ? EC - 11 : EC - 15} M${EX} ${led ? EC + 10 : EC + 15} L${EX} ${EC + 19}`} stroke={KOL.przewod} strokeWidth={2.6} pointerEvents="none" />
        )}
        {el === "opornik" && <rect x={EX - 8} y={EC - 18} width={16} height={36} rx={2} fill={KOL.tlo} stroke={F.metal} strokeWidth={2.2} />}
        {el === "zarowka" && (
          <g>
            {jasnosc > 0.01 && <circle cx={EX} cy={EC} r={20 + 22 * jasnosc} fill={`url(#ch-zar-${uid})`} opacity={0.25 + 0.7 * jasnosc} pointerEvents="none" />}
            <circle cx={EX} cy={EC} r={16} fill={KOL.szklo} stroke={F.metal} strokeWidth={2} />
            <circle cx={EX} cy={EC} r={14} fill={KOL.swiatlo} opacity={0.85 * Math.sqrt(jasnosc)} />
            <path d={`M${EX - 11} ${EC - 11} L${EX + 11} ${EC + 11} M${EX + 11} ${EC - 11} L${EX - 11} ${EC + 11}`} stroke={jasnosc > 0.03 ? F.hot : F.metal} strokeWidth={2.2} strokeLinecap="round" />
          </g>
        )}
        {led && ledInfo && (
          <g>
            {jasnosc > 0.02 && !zaDuzo && <circle cx={EX} cy={EC} r={18 + 18 * Math.min(1, jasnosc)} fill={`url(#ch-led-${uid})`} opacity={0.2 + 0.7 * Math.min(1, jasnosc)} pointerEvents="none" />}
            <path d={`M${EX - 13} ${EC - 11} L${EX + 13} ${EC - 11} L${EX} ${EC + 9} Z`} fill={jasnosc > 0.02 ? ledInfo.swiatlo : KOL.tlo} fillOpacity={jasnosc > 0.02 ? 0.35 + 0.6 * Math.min(1, jasnosc) : 1} stroke={zaDuzo ? KOL.awaria : ledInfo.swiatlo} strokeWidth={2.2} strokeLinejoin="round" />
            <line x1={EX - 13} x2={EX + 13} y1={EC + 10} y2={EC + 10} stroke={zaDuzo ? KOL.awaria : ledInfo.swiatlo} strokeWidth={2.6} />
            <g stroke={ledInfo.swiatlo} strokeWidth={1.6} fill={ledInfo.swiatlo} opacity={jasnosc > 0.02 ? 1 : 0.45}>
              <path d={`M${EX + 12} ${EC - 2} l9 -9`} />
              <path d={`M${EX + 23} ${EC - 13} l-6 1 l5 5 z`} />
              <path d={`M${EX + 14} ${EC + 6} l9 -9`} />
              <path d={`M${EX + 25} ${EC - 5} l-6 1 l5 5 z`} />
            </g>
          </g>
        )}
        <text x={EX - 26} y={EC + 20} textAnchor="end" fontSize={FS_MALY} fontWeight={600} fill={F.text} fontFamily={FONT}>
          {nazwa}
        </text>
      </SvgPart>

      <SvgPart id="woltomierz" anchor={[VX - 30, 90]}>
        <rect x={VX - 20} y={TW} width={40} height={BW - TW} fill="transparent" />
        <circle cx={VX} cy={EC} r={15} fill={KOL.tlo} stroke={KOL.napiecie} strokeWidth={2.4} />
        <text x={VX} y={EC} dy="0.36em" textAnchor="middle" fontSize={16} fontWeight={800} fill={KOL.napiecie} fontFamily={FONT}>
          V
        </text>
        <text x={sx + 414} y={17} textAnchor="end" fontSize={FS} fontWeight={700} fill={KOL.napiecie} fontFamily={FONT} style={{ fontVariantNumeric: "tabular-nums" }}>
          {`U = ${odczytU(U)}`}
        </text>
      </SvgPart>

      {/* ───── wykres ───── */}
      <rect x={gx0} y={gy0} width={gx1 - gx0} height={gy1 - gy0} rx={8} fill={F.panel} stroke={F.line} pointerEvents="none" />
      <g stroke={F.line} strokeWidth={1} pointerEvents="none">
        {tickiU.map((u) => (
          <line key={`gu${u}`} x1={X(u)} x2={X(u)} y1={gy0} y2={gy1} />
        ))}
        {tickiI.map((i) => (
          <line key={`gi${i}`} x1={gx0} x2={gx1} y1={Y(i)} y2={Y(i)} />
        ))}
      </g>

      {led && ledInfo && (
        <SvgPart id="prog" anchor={[X((ledInfo.prog[0] + ledInfo.prog[1]) / 2) + 22, gy0 + 46]}>
          <rect x={X(ledInfo.prog[0])} y={gy0} width={X(ledInfo.prog[1]) - X(ledInfo.prog[0])} height={y0 - gy0} fill={KOL.napiecie} fillOpacity={0.13} />
          <line x1={X(ledInfo.prog[0])} x2={X(ledInfo.prog[0])} y1={gy0} y2={y0} stroke={KOL.napiecie} strokeOpacity={0.55} strokeDasharray="3 4" />
          <line x1={X(ledInfo.prog[1])} x2={X(ledInfo.prog[1])} y1={gy0} y2={y0} stroke={KOL.napiecie} strokeOpacity={0.55} strokeDasharray="3 4" />
          <Napis x={X(ledInfo.prog[0]) - 6} y={gy0 + 19} kotwica="end" kolor={KOL.napiecie} waga={600}>
            {`próg ${fmt(ledInfo.prog[0], 1)}–${fmt(ledInfo.prog[1], 1)} V`}
          </Napis>
        </SvgPart>
      )}
      {led && (
        <SvgPart id="granica" anchor={[gx0 + 24, Y(I_BEZPIECZNY) + 44]}>
          <line x1={gx0} x2={gx1} y1={Y(I_BEZPIECZNY)} y2={Y(I_BEZPIECZNY)} stroke={KOL.awaria} strokeWidth={1.6} strokeDasharray="7 5" opacity={0.8} />
          <line x1={gx0} x2={x0} y1={Y(I_BEZPIECZNY)} y2={Y(I_BEZPIECZNY)} stroke="transparent" strokeWidth={14} />
          <Napis x={gx0 + 8} y={Y(I_BEZPIECZNY) - 7} kolor={KOL.awaria}>
            bezpieczny prąd
          </Napis>
          <Napis x={gx0 + 8} y={Y(I_BEZPIECZNY) + 18} kolor={KOL.awaria}>
            do 20 mA
          </Napis>
        </SvgPart>
      )}

      <SvgPart id="wykres" anchor={[gx0 + 24, y0 + 26]}>
        {/* osie przez zero */}
        <line x1={gx0} x2={gx1} y1={y0} y2={y0} stroke={F.muted} strokeWidth={1.6} />
        <line x1={x0} x2={x0} y1={gy0} y2={gy1} stroke={F.muted} strokeWidth={1.6} />
        <line x1={gx0} x2={gx1} y1={y0} y2={y0} stroke="transparent" strokeWidth={16} />
        <g fontFamily={FONT} fontSize={FS_MALY} fill={F.muted} pointerEvents="none" style={{ fontVariantNumeric: "tabular-nums" }}>
          {tickiU
            .filter((u) => u % 2 === 0)
            .map((u) => (
              <text key={`lu${u}`} x={X(u)} y={gy1 + 19} textAnchor="middle">
                {minus(String(u))}
              </text>
            ))}
          <text x={x0} y={gy1 + 19} textAnchor="middle">
            0
          </text>
          {tickiI.map((i) => (
            <text key={`li${i}`} x={gx0 - 6} y={Y(i)} dy="0.36em" textAnchor="end">
              {etykI(i)}
            </text>
          ))}
        </g>
        <text x={x0} y={gy0 - 7} textAnchor="middle" fontSize={FS_MALY} fontWeight={700} fill={KOL.prad} fontFamily={FONT} pointerEvents="none">
          {led ? "I [mA]" : "I [A]"}
        </text>
        <Napis x={gx1 - 6} y={y0 - 8} kotwica="end" kolor={KOL.napiecie} waga={700}>
          U [V]
        </Napis>
        <Napis x={gx0 + 8} y={gy1 - 10} kolor={F.dim} rozmiar={15.5}>
          {led ? "← kierunek zaporowy" : "← bieguny zamienione"}
        </Napis>

        <g clipPath={`url(#ch-clip-${uid})`} fill="none" strokeLinejoin="round" strokeLinecap="round">
          {/* linie porównania: inne elementy o tej samej skali */}
          {duchy.map((e) => {
            const zz = sl[e]!;
            return (
              <g key={e} stroke={F.violet} strokeWidth={2.2} strokeDasharray="6 5" opacity={0.85}>
                <path d={krzywa(e, zz.f)} />
                <path d={krzywa(e, -zz.r)} />
              </g>
            );
          })}
          {/* ślad bieżącego elementu */}
          <path d={krzywa(el, sladAkt.f)} stroke={KOL.energia} strokeWidth={3} />
          <path d={krzywa(el, -sladAkt.r)} stroke={KOL.energia} strokeWidth={3} />
          {led && <path d={krzywaZaDuzo(el, sladAkt.f)} stroke={KOL.awaria} strokeWidth={3.2} />}
        </g>
        {duchy.map((e) => {
          const zz = sl[e]!;
          if (czyLed(e)) {
            // podpis przy 10 mA, na lewo od stromej części krzywej (wyżej stoi napis progu)
            if (zz.f < LED[e].U20 - 0.1) return null;
            const Is = ledIs(LED[e].U20);
            return (
              <Napis key={`n${e}`} x={X(uLed(0.01, Is)) - 7} y={Y(0.01) + 5} kotwica="end" kolor={F.violet} waga={600}>
                {LED[e].krotko}
              </Napis>
            );
          }
          // opornik: podpis pod końcem prostej (żarówka zawsze leży nad nią); żarówka: nad krzywą przy 4,4 V
          if (zz.f < 4.4) return null;
          const pod = e === "opornik";
          const uu = pod ? Math.min(zz.f, U_MAX) : 4.4;
          return (
            <Napis key={`n${e}`} x={pod ? X(uu) - 4 : X(uu) - 4} y={Y(prad(e, uu)) + (pod ? 34 : -12)} kotwica="end" kolor={F.violet} waga={600}>
              {pod ? "opornik" : "żarówka"}
            </Napis>
          );
        })}
        {kropki.map((k) => (
          <circle key={`k${k}`} cx={X(k)} cy={Y(prad(el, k))} r={3.6} fill={KOL.energia} pointerEvents="none" />
        ))}

        {/* punkt pomiarowy z rzutami na osie */}
        <g pointerEvents="none">
          {Math.abs(U) > 0.02 && <line x1={px} x2={px} y1={py} y2={y0} stroke={KOL.napiecie} strokeWidth={1.4} strokeDasharray="4 4" opacity={0.85} />}
          {Math.abs(I) > Imax * 0.01 && !poza && <line x1={px} x2={x0} y1={py} y2={py} stroke={KOL.prad} strokeWidth={1.4} strokeDasharray="4 4" opacity={0.85} />}
          {poza ? (
            <g>
              <path d={`M${px} ${gy0 - 1} l-8 13 l16 0 z`} fill={KOL.awaria} />
              <Napis x={px + 80 > gx1 ? px - 12 : px + 12} y={gy0 + 18} kotwica={px + 80 > gx1 ? "end" : "start"} kolor={KOL.awaria} waga={700}>
                {`↑ ${fmt(I * 1000, 0)} mA`}
              </Napis>
            </g>
          ) : (
            <circle cx={px} cy={py} r={6.5} fill={kolPunktu} stroke={KOL.tlo} strokeWidth={2} />
          )}
        </g>
      </SvgPart>

      {lupa && (
        <SvgPart id="lupa" anchor={[lx + lw - 10, ly + 12]}>
          <rect x={lx} y={ly} width={lw} height={lh} rx={10} fill={KOL.tlo} fillOpacity={0.94} stroke={F.line} />
          {el === "zarowka" && <rect x={lx} y={ly} width={lw} height={lh} rx={10} fill={F.hot} fillOpacity={0.22 * jasnosc} pointerEvents="none" />}
          <text x={lx + 10} y={ly + 21} fontSize={FS_MALY} fontWeight={650} fill={F.text} fontFamily={FONT} pointerEvents="none">
            {el === "zarowka" ? "żarnik od środka" : "opornik od środka"}
          </text>
          <g pointerEvents="none">
            {Array.from({ length: KOLUMNY * RZEDY }, (_, k) => {
              const [cx, cy] = siatka(k);
              return <circle key={k} cx={cx} cy={cy} r={6.2 + amp} fill={F.plus} fillOpacity={0.13} />;
            })}
          </g>
          <g ref={jony} pointerEvents="none">
            {Array.from({ length: KOLUMNY * RZEDY }, (_, k) => {
              const [cx, cy] = siatka(k);
              return <circle key={k} cx={cx} cy={cy} r={6.2} fill={F.plus} />;
            })}
          </g>
          <g ref={elektrony} pointerEvents="none">
            {Array.from({ length: 6 }, (_, k) => {
              const [cx, cy] = startE(k);
              return <circle key={k} cx={cx} cy={cy} r={3.4} fill={F.minus} />;
            })}
          </g>
        </SvgPart>
      )}

      <SvgPart id="odczyt" anchor={[bx + bw - 12, by + 12]}>
        <rect x={bx} y={by} width={bw} height={bh} rx={10} fill={KOL.tlo} fillOpacity={0.92} stroke={zaDuzo ? KOL.awaria : F.line} strokeOpacity={zaDuzo ? 0.7 : 1} />
        {(() => {
          let yy = by + 8;
          return linie.map((l, i) => {
            yy += l.r * 1.38;
            return (
              <text key={i} x={bx + 10} y={yy - l.r * 0.32} fontSize={l.r} fontWeight={l.w} fill={l.k} fontFamily={FONT} pointerEvents="none" style={{ fontVariantNumeric: "tabular-nums" }}>
                {l.t}
              </text>
            );
          });
        })()}
      </SvgPart>
    </SvgStage>
  );
}
