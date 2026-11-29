/**
 * Zegar i podróż – czas, etapy, spotkania i mapa (SVG, kl. VI).
 * Lekcje: „Podróże, postoje, zegar i kalendarz”, „Skala na mapach i planach w obie strony”,
 * „Projekt: plan pomieszczenia w skali”, „Powtórka i sprawdzian: prędkość, czas i skala”.
 *
 * Tryb "godzina" – minuty jako ułamek godziny. Każda pełna godzina to pełna tarcza, rozpoczęta godzina –
 *   wycinek tarczy (15 min = ćwierć tarczy). Pod spodem zapis: 15 min = 15/60 h = 1/4 h = 0,25 h, więc
 *   1 h 15 min = 1,25 h. „Pułapka” pokazuje, co naprawdę znaczy błędny zapis 1,15 h (= 1 h 9 min).
 *   Gdy v > 0, pod tarczami droga: pełna godzina = odcinek v km, wycinek godziny = taki sam ułamek odcinka.
 *   Stan: g (pełne godziny 0–5), m (minuty 0–59), v (km/h, 0 = bez drogi), pulapka (bool), ukryj (bool – wynik „?”).
 *   Elementy: "pelne-godziny", "minuty", "ulamek", "dziesietny", "pulapka", "droga".
 * Tryb "etapy" – podróż z postojem: u góry pasek czasu (etapy jazdy i postoju z godzinami na zegarze),
 *   na dole pasek drogi. Każdy etap łączy z jego drogą jasny pas; postój zwęża się do punktu – czas płynie,
 *   a kilometrów nie przybywa. `etap` odsłania kolejne etapy z rachunkiem t · v.
 *   Stan: start ("9:00"), plan ("90@16; 20@0; 40@15" – minuty@km/h, 0 km/h = postój), etap (0 – nic, n – wszystkie).
 *   Elementy: "os-czasu", "os-drogi", "jazda", "postoj", "rachunek", "przyjazd".
 * Tryb "spotkanie" – dwie osoby wyruszają naprzeciw siebie z końców trasy. Suwak czasu przesuwa obie;
 *   kreski co godzinę. Pas „zbliżanie” tnie trasę na porcje v1 + v2 km (tyle ubywa odstępu w godzinę).
 *   Stan: d (km), v1, v2 (km/h), t (h), start ("10:00"), n1, n2 (imiona), a, b (nazwy końców), zblizanie (bool).
 *   Elementy: "trasa", "pierwszy", "drugi", "odstep", "zblizanie", "spotkanie", "zegar".
 * Tryb "mapa" – skala 1 : k. Odcinek na mapie (planie) z linijką i łańcuch zamiany: 1 cm → k cm → metry
 *   (przecinek o 2 miejsca, odcinamy 2 zera) → kilometry (o 5 miejsc). Trzy kierunki: z mapy w teren (mnożymy),
 *   z terenu na mapę (dzielimy) i szukanie skali. `kartka` rysuje brzeg kartki – widać, czy rysunek się zmieści.
 *   Stan: k (druga liczba skali), cm (długość na mapie), teren (długość w terenie, w metrach),
 *   kierunek ("mapa" | "teren" | "skala"), od, do (podpisy końców), obiekt (np. "szlak"), tlo ("mapa" | "plan"),
 *   kartka (cm, 0 = bez), ukryj (bool – wynik „?”).
 *   Elementy: "odcinek", "linijka", "skala", "zera", "wynik", "kartka".
 */
import type { ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, useElementSize, viewWidth } from "./plansza";
import { useTween } from "./wspolne-2d";

const H = 440;
const DARK = "#0b0a17";

/* ───────────────────────── drobiazgi ───────────────────────── */

const num = (v: unknown, d: number) => {
  const n = typeof v === "string" ? Number(v.replace(",", ".")) : Number(v);
  return Number.isFinite(n) ? n : d;
};
const fit = (s: string, maxW: number, fs: number, min = 13) => Math.max(min, Math.min(fs, maxW / Math.max(1, s.length * 0.56)));
const nwd = (a: number, b: number): number => (b ? nwd(b, a % b) : Math.abs(a));

/** „9:05” → minuty od północy. */
function godz(s: string): number {
  const [h, m] = s.split(/[:.]/).map((x) => Number(x));
  return (Number.isFinite(h) ? h! : 0) * 60 + (Number.isFinite(m) ? m! : 0);
}
/** minuty od północy → „9:05”. */
const zegar = (min: number) => {
  const t = ((Math.round(min) % 1440) + 1440) % 1440;
  return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
};
/** 95 → „1 h 35 min”. */
function hm(min: number) {
  const r = Math.round(min);
  const h = Math.floor(r / 60);
  const m = r % 60;
  if (!h) return `${m} min`;
  return m ? `${h} h ${m} min` : `${h} h`;
}
/** Ułamek a/b jako ułamek dziesiętny z okresem w nawiasie: 5/4 → „1,25”, 4/3 → „1,(3)”. */
function dziesietny(a: number, b: number): string {
  const calk = Math.floor(a / b);
  let r = a % b;
  if (r === 0) return String(calk);
  const cyfry: number[] = [];
  const byly = new Map<number, number>();
  while (r !== 0 && !byly.has(r) && cyfry.length < 12) {
    byly.set(r, cyfry.length);
    r *= 10;
    cyfry.push(Math.floor(r / b));
    r %= b;
  }
  if (r === 0) return `${calk},${cyfry.join("")}`;
  const st = byly.get(r) ?? cyfry.length;
  return `${calk},${cyfry.slice(0, st).join("")}(${cyfry.slice(st).join("")})`;
}
/** Czy a/b ma skończone rozwinięcie dziesiętne. */
const skonczony = (a: number, b: number) => {
  let d = b / nwd(a, b);
  while (d % 2 === 0) d /= 2;
  while (d % 5 === 0) d /= 5;
  return d === 1;
};

function T({
  x,
  y,
  fs = 16,
  c = P.text,
  w = 500,
  a = "start",
  children,
}: {
  x: number;
  y: number;
  fs?: number;
  c?: string;
  w?: number;
  a?: "start" | "middle" | "end";
  children: ReactNode;
}) {
  return (
    <text x={x} y={y} fontSize={fs} fill={c} fontWeight={w} textAnchor={a} fontFamily={FONT}>
      {children}
    </text>
  );
}

type Tok = { s: string; c?: string; dim?: boolean } | { n: string; d: string; c?: string };

/** Zapis w jednej linii z ułamkami piętrowymi; `y` = wysokość kreski ułamkowej. */
function Wzor({ toks, cx, y, fs: fs0, maxW, a = "middle" }: { toks: Tok[]; cx: number; y: number; fs: number; maxW: number; a?: "middle" | "start" }) {
  const width = (t: Tok, fs: number) => ("n" in t ? Math.max(t.n.length, t.d.length) * fs * 0.62 + fs * 0.5 : t.s.length * fs * 0.56 + fs * 0.12);
  let fs = fs0;
  const total0 = toks.reduce((s, t) => s + width(t, fs), 0);
  if (total0 > maxW) fs = Math.max(12, (fs * maxW) / total0);
  const total = toks.reduce((s, t) => s + width(t, fs), 0);
  let x = a === "middle" ? cx - total / 2 : cx;
  return (
    <g fontFamily={FONT} fontWeight={700}>
      {toks.map((t, i) => {
        const w = width(t, fs);
        const mid = x + w / 2;
        x += w;
        if ("n" in t) {
          const ff = fs * 0.84;
          const lw = Math.max(t.n.length, t.d.length) * ff * 0.62 + 6;
          return (
            <g key={i} fill={t.c ?? P.text}>
              <text x={mid} y={y - ff * 0.24} textAnchor="middle" fontSize={ff}>
                {t.n}
              </text>
              <line x1={mid - lw / 2} x2={mid + lw / 2} y1={y} y2={y} stroke={t.c ?? P.text} strokeWidth={2} />
              <text x={mid} y={y + ff * 0.98} textAnchor="middle" fontSize={ff}>
                {t.d}
              </text>
            </g>
          );
        }
        return (
          <g key={i}>
            <text x={mid} y={y + fs * 0.36} textAnchor="middle" fontSize={fs} fill={t.dim ? P.dim : (t.c ?? P.text)}>
              {t.s}
            </text>
            {t.dim && <line x1={mid - w / 2 + 2} x2={mid + w / 2 - 2} y1={y + fs * 0.02} y2={y + fs * 0.02} stroke={P.dim} strokeWidth={1.6} />}
          </g>
        );
      })}
    </g>
  );
}

/** Jedna linia tekstu z kolorowych kawałków; kawałki `dim` – szare i przekreślone (odcinane zera). */
function Lancuch({ toks, cx, y, fs, maxW }: { toks: Tok[]; cx: number; y: number; fs: number; maxW: number }) {
  const len = toks.reduce((a, t) => a + ("s" in t ? t.s.length : 0), 0);
  const f = Math.max(13, Math.min(fs, maxW / Math.max(1, len * 0.58)));
  return (
    <text x={cx} y={y + f * 0.36} textAnchor="middle" fontSize={f} fontWeight={700} fontFamily={FONT}>
      {toks.map((t, i) =>
        "s" in t ? (
          <tspan key={i} fill={t.dim ? P.dim : (t.c ?? P.text)} style={t.dim ? { textDecoration: "line-through" } : undefined}>
            {t.s}
          </tspan>
        ) : null,
      )}
    </text>
  );
}

/** Wycinek koła od godziny 12 zgodnie z ruchem wskazówek, ułamek `f` pełnego obrotu. */
function wycinek(cx: number, cy: number, r: number, f: number) {
  if (f >= 0.9999) return `M${cx - r},${cy} a${r},${r} 0 1,0 ${2 * r},0 a${r},${r} 0 1,0 ${-2 * r},0`;
  const a = f * Math.PI * 2;
  const x = cx + r * Math.sin(a);
  const y = cy - r * Math.cos(a);
  return `M${cx},${cy} L${cx},${cy - r} A${r},${r} 0 ${f > 0.5 ? 1 : 0},1 ${x},${y} Z`;
}

function Tarcza({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  return (
    <g pointerEvents="none">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={P.line} strokeWidth={2} />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i / 12) * Math.PI * 2;
        const q = i % 3 === 0;
        const r1 = r - (q ? 9 : 5);
        return <line key={i} x1={cx + r1 * Math.sin(a)} y1={cy - r1 * Math.cos(a)} x2={cx + r * Math.sin(a)} y2={cy - r * Math.cos(a)} stroke={P.text} strokeOpacity={q ? 0.9 : 0.5} strokeWidth={q ? 2.4 : 1.4} />;
      })}
    </g>
  );
}

/* ───────────────────────── tryb „godzina” ───────────────────────── */

function Godzina({ W }: { W: number }) {
  const scene = useScene();
  const g = Math.max(0, Math.min(5, Math.round(num(useSceneValue("g", 1), 1))));
  const m = Math.max(0, Math.min(59, Math.round(num(useSceneValue("m", 15), 15))));
  const v = Math.max(0, num(useSceneValue("v", 0), 0));
  const pulapka = !!useSceneValue("pulapka", false) && m > 0;
  const ukryj = !!useSceneValue("ukryj", false);
  const sel = scene.active ?? scene.focus;
  const [fm] = useTween([m / 60], 7, scene.motion > 0);
  const f = fm ?? m / 60;

  const ile = Math.max(1, g + (m > 0 ? 1 : 0));
  const zDroga = v > 0;
  const cy = zDroga ? 100 : 132;
  const r = Math.max(30, Math.min(zDroga ? 46 : 62, ((W - 40) / ile - 18) / 2));
  const gap = Math.min(40, (W - 40 - ile * 2 * r) / Math.max(1, ile));
  const rowW = ile * 2 * r + (ile - 1) * gap;
  const cx = (i: number) => (W - rowW) / 2 + r + i * (2 * r + gap);

  const a = m / nwd(m || 60, 60);
  const b = 60 / nwd(m || 60, 60);
  const calosc = 60 * g + m;
  const dzies = dziesietny(calosc, 60);
  const skon = skonczony(calosc, 60);
  const opisCzasu = m && g ? `${g} h ${m} min` : g ? `${g} h` : `${m} min`;
  const blad = g + m / 100; // błędny odczyt „g,mm h”
  const bladMin = Math.round((m / 100) * 60 * 100) / 100;

  /* zapis ułamka */
  const ulamekToks: Tok[] = [{ s: `${m} min` }, { s: "=" }, { n: String(m), d: "60", c: P.muted }, { s: "h" }];
  if (ukryj) ulamekToks.push({ s: "=" }, { s: "?", c: P.accent });
  else if (b < 60) ulamekToks.push({ s: "=" }, { n: String(a), d: String(b), c: P.accent }, { s: "h" });
  const dzToks: Tok[] = ukryj ? [] : [{ s: "=" }, { s: `${dziesietny(m, 60)} h`, c: P.accent }];
  const glowna: Tok[] = [{ s: opisCzasu }, { s: "=" }];
  if (ukryj) glowna.push({ s: "? h", c: P.accent });
  else if (skon || m === 0) glowna.push({ s: `${dzies} h`, c: P.accent });
  else glowna.push(...(g ? [{ s: String(g), c: P.accent }] : []), { n: String(a), d: String(b), c: P.accent }, { s: "h", c: P.accent });

  /* droga */
  const x0 = 26;
  const x1 = W - 26;
  const Lh = (x1 - x0) / (g + 1); // długość odcinka jednej godziny
  const yR = 250;
  const rh = 40;
  const s = v * (g + m / 60);

  const okres = m > 0 && !skonczony(m, 60);
  const yU = zDroga ? 206 : cy + r + 70; // ułamek
  const yDz = zDroga ? yU : yU + 44; // ułamek dziesiętny (z drogą – w tej samej linii)
  const yNote = (zDroga ? yU : yDz) + 36;
  const yPul = zDroga ? 384 : okres ? yNote + 30 : yDz + 40;
  const podpis = 2 * r + gap >= 122 ? "1 h = 60 min" : "60 min";

  return (
    <g>
      <Wzor toks={glowna} cx={W / 2} y={30} fs={27} maxW={W - 30} />

      <SvgPart id="pelne-godziny" anchor={[g > 0 ? cx(0) - r * 0.7 : 30, cy - r * 0.7]}>
        {Array.from({ length: g }, (_, i) => (
          <g key={i}>
            <circle cx={cx(i)} cy={cy} r={r - 1} fill={P.x} fillOpacity={0.45} />
            <Tarcza cx={cx(i)} cy={cy} r={r} />
            <T x={cx(i)} y={cy + r + 24} fs={17} c={P.x} w={700} a="middle">
              {podpis}
            </T>
          </g>
        ))}
        {sel === "pelne-godziny" && g > 0 && <rect x={cx(0) - r - 6} y={cy - r - 6} width={cx(g - 1) - cx(0) + 2 * r + 12} height={2 * r + 12} rx={12} fill="none" stroke={P.text} strokeWidth={2.4} />}
      </SvgPart>

      <SvgPart id="minuty" anchor={[cx(ile - 1) + r * 0.75, cy - r * 0.75]}>
        {(m > 0 || g === 0) && (
          <g>
            <circle cx={cx(g)} cy={cy} r={r - 1} fill="rgba(242,241,248,0.04)" />
            <path d={wycinek(cx(g), cy, r - 1, f)} fill={P.accent} fillOpacity={0.85} />
            <Tarcza cx={cx(g)} cy={cy} r={r} />
            <T x={cx(g)} y={cy + r + 24} fs={17} c={P.accent} w={700} a="middle">
              {m} min
            </T>
          </g>
        )}
        {sel === "minuty" && m > 0 && <circle cx={cx(g)} cy={cy} r={r + 7} fill="none" stroke={P.text} strokeWidth={2.4} />}
      </SvgPart>

      <SvgPart id="pulapka" anchor={[cx(ile - 1) - r * 0.8, cy + r * 0.6]}>
        {pulapka && (
          <g>
            <path d={wycinek(cx(g), cy, r * 0.62, bladMin / 60)} fill={P.warn} fillOpacity={0.5} stroke={P.warn} strokeWidth={2} strokeDasharray="4 3" />
            <T x={W / 2} y={yPul} fs={fit(`${liczba(blad, 2)} h = ${hm(g * 60 + bladMin)}, a nie ${opisCzasu}!`, W - 30, 18)} c={P.warn} w={700} a="middle">
              {liczba(blad, 2)} h = {hm(g * 60 + bladMin)}, a nie {opisCzasu}!
            </T>
          </g>
        )}
      </SvgPart>

      <SvgPart id="ulamek" anchor={[W / 2 - 150, yU - 14]}>
        {m > 0 ? (
          <Wzor toks={zDroga ? [...ulamekToks, ...dzToks] : ulamekToks} cx={W / 2} y={yU} fs={22} maxW={W - 36} />
        ) : (
          <T x={W / 2} y={yU + 8} fs={20} c={g ? P.text : P.muted} a="middle">
            {g ? "pełne godziny – bez ułamka" : "przesuń suwak minut"}
          </T>
        )}
      </SvgPart>
      <SvgPart id="dziesietny" anchor={[W / 2 + 130, yDz - 26]}>
        {m > 0 && !zDroga && !ukryj && <Wzor toks={dzToks} cx={W / 2} y={yDz} fs={22} maxW={W - 40} />}
        {okres && !ukryj && (
          <T x={W / 2} y={yNote} fs={15} c={P.muted} a="middle">
            ułamek okresowy – licz ułamkiem zwykłym {a}/{b} h
          </T>
        )}
      </SvgPart>

      <SvgPart id="droga" anchor={[x0 + 12, yR + rh + 18]}>
        {zDroga && (
          <g>
            <rect x={x0} y={yR} width={x1 - x0} height={rh} rx={7} fill="rgba(242,241,248,0.04)" stroke={P.faint} />
            {Array.from({ length: g }, (_, i) => (
              <g key={i}>
                <rect x={x0 + i * Lh + 1} y={yR + 1} width={Lh - 2} height={rh - 2} rx={5} fill={P.x} fillOpacity={i % 2 ? 0.4 : 0.6} />
                <T x={x0 + i * Lh + Lh / 2} y={yR + rh / 2 + 6} fs={16} w={700} a="middle">
                  1 h → {liczba(v)} km
                </T>
              </g>
            ))}
            <rect x={x0 + g * Lh + 1} y={yR + 1} width={Math.max(0, f * Lh - 2)} height={rh - 2} rx={5} fill={P.accent} fillOpacity={0.85} />
            {m > 0 && f * Lh > 54 && !ukryj && (
              <T x={x0 + g * Lh + (f * Lh) / 2} y={yR + rh / 2 + 6} fs={15} c={DARK} w={700} a="middle">
                {liczba((v * m) / 60, 2)} km
              </T>
            )}
            {pulapka && (
              <g>
                <line x1={x0 + (blad - 0) * Lh} x2={x0 + blad * Lh} y1={yR - 8} y2={yR + rh + 8} stroke={P.warn} strokeWidth={2.5} strokeDasharray="4 3" />
              </g>
            )}
            <T x={W / 2} y={yR + rh + 32} fs={fit(`s = ${dzies} · ${liczba(v)} = ${liczba(s, 2)} km`, W - 30, 20)} c={P.accent} w={700} a="middle">
              {ukryj ? `s = ? · ${liczba(v)} km` : skon ? `s = ${dzies} · ${liczba(v)} = ${liczba(s, 2)} km` : `s = ${g ? `${g} i ` : ""}${a}/${b} · ${liczba(v)} = ${liczba(s, 2)} km`}
            </T>
            {pulapka && (
              <T x={W / 2} y={yR + rh + 60} fs={17} c={P.warn} w={600} a="middle">
                a z błędnym {liczba(blad, 2)} h wyszłoby {liczba(blad * v, 2)} km
              </T>
            )}
          </g>
        )}
      </SvgPart>
    </g>
  );
}

/* ───────────────────────── tryb „etapy” ───────────────────────── */

type Etap = { min: number; v: number };
function parsePlan(s: string): Etap[] {
  return s
    .split(";")
    .map((k) => k.trim().split("@"))
    .filter((f) => f.length === 2)
    .map(([a, b]) => ({ min: Math.max(0, num(a, 0)), v: Math.max(0, num(b, 0)) }))
    .filter((e) => e.min > 0)
    .slice(0, 5);
}

/** Czas w godzinach do rachunku: 90 min → „1,5 h”, 40 min → „2/3 h”. */
function godzinyTxt(min: number) {
  if (skonczony(min, 60)) return `${dziesietny(min, 60)} h`;
  const d = nwd(min, 60);
  const a = min / d;
  const b = 60 / d;
  const c = Math.floor(a / b);
  return c ? `${c} i ${a % b}/${b} h` : `${a}/${b} h`;
}

function Etapy({ W }: { W: number }) {
  const scene = useScene();
  const start = godz(String(useSceneValue("start", "9:00")));
  const plan = parsePlan(String(useSceneValue("plan", "90@16; 20@0; 40@15")));
  const etap = Math.max(0, Math.min(plan.length, Math.round(num(useSceneValue("etap", plan.length), plan.length))));
  const sel = scene.active ?? scene.focus;

  const x0 = 24;
  const x1 = W - 24;
  const L = x1 - x0;
  const totalMin = plan.reduce((s, e) => s + e.min, 0) || 1;
  const km = plan.map((e) => (e.min / 60) * e.v);
  const totalKm = km.reduce((s, v) => s + v, 0) || 1;
  const yT = 54;
  const th = 40;
  const yD = 196;
  const dh = 40;

  let accMin = 0;
  let accKm = 0;
  const seg = plan.map((e, i) => {
    const t0 = accMin;
    const d0 = accKm;
    accMin += e.min;
    accKm += km[i]!;
    return { ...e, i, t0, t1: accMin, d0, d1: accKm, km: km[i]!, widac: i < etap, postoj: e.v === 0 };
  });
  const XT = (t: number) => x0 + (L * t) / totalMin;
  const XD = (d: number) => x0 + (L * d) / totalKm;

  /* godziny na zegarze nad paskiem czasu (co druga niżej, gdy za ciasno) */
  const granice = [{ t: 0, widac: true }, ...seg.map((s) => ({ t: s.t1, widac: s.widac }))];
  let poprz = -1e9;
  let gora = false;
  const zegary = granice.map((gr) => {
    const x = XT(gr.t);
    const ciasno = x - poprz < 50;
    gora = ciasno ? !gora : false;
    poprz = x;
    return { ...gr, x, y: gora ? 24 : 44 };
  });

  const nrJazdy = (i: number) => seg.slice(0, i + 1).filter((s) => !s.postoj).length;
  const linie = seg
    .filter((s) => s.widac)
    .map((s) =>
      s.postoj
        ? { txt: `postój ${zegar(start + s.t0)}–${zegar(start + s.t1)}: ${hm(s.min)}, 0 km`, c: P.muted }
        : { txt: `etap ${nrJazdy(s.i)}: ${hm(s.min)} = ${godzinyTxt(s.min)}; ${godzinyTxt(s.min).replace(" h", "")} · ${liczba(s.v)} = ${liczba(s.km, 2)} km`, c: P.text },
    );
  const koniec = etap >= plan.length && plan.length > 0;
  const fsL = fit(linie.reduce((a, l) => (l.txt.length > a.length ? l.txt : a), ""), W - 40, 18);

  return (
    <g>
      {/* godziny na zegarze */}
      <SvgPart id="os-czasu" anchor={[x0 + 6, yT + th + 14]}>
        <rect x={x0} y={yT} width={L} height={th} rx={7} fill="rgba(242,241,248,0.04)" stroke={P.faint} />
        {zegary.map((z, i) => (
          <g key={i}>
            <line x1={z.x} x2={z.x} y1={z.y + 6} y2={yT} stroke={P.faint} strokeWidth={1.2} />
            <T x={z.x} y={z.y} fs={16} c={z.widac ? P.text : P.dim} w={700} a={i === 0 ? "start" : i === zegary.length - 1 ? "end" : "middle"}>
              {z.widac ? zegar(start + z.t) : "?"}
            </T>
          </g>
        ))}
      </SvgPart>

      {/* łączniki: etap w czasie → jego droga */}
      <g pointerEvents="none">
        {seg
          .filter((s) => s.widac)
          .map((s) => (
            <path
              key={s.i}
              d={`M${XT(s.t0) + 1},${yT + th + 2} L${XT(s.t1) - 1},${yT + th + 2} L${XD(s.d1)},${yD - 2} L${XD(s.d0)},${yD - 2} Z`}
              fill={s.postoj ? P.muted : P.x}
              fillOpacity={s.postoj ? 0.16 : 0.13}
              stroke={s.postoj ? P.muted : P.x}
              strokeOpacity={0.35}
            />
          ))}
      </g>

      <SvgPart id="jazda" anchor={[XT(seg[0]?.t1 ?? 0) - 16, yT - 4]}>
        {seg
          .filter((s) => !s.postoj)
          .map((s) => {
            const w = XT(s.t1) - XT(s.t0);
            return (
              <g key={s.i}>
                <rect x={XT(s.t0) + 1} y={yT + 1} width={Math.max(1, w - 2)} height={th - 2} rx={5} fill={P.x} fillOpacity={s.widac ? (nrJazdy(s.i) % 2 ? 0.7 : 0.45) : 0.12} />
                {w >= 74 && (
                  <T x={XT(s.t0) + w / 2} y={yT + th / 2 + 6} fs={15} c={s.widac ? DARK : P.muted} w={700} a="middle">
                    {hm(s.min)}
                  </T>
                )}
                {s.widac && (
                  <rect x={XD(s.d0) + 1} y={yD + 1} width={Math.max(1, XD(s.d1) - XD(s.d0) - 2)} height={dh - 2} rx={5} fill={P.x} fillOpacity={nrJazdy(s.i) % 2 ? 0.7 : 0.45} />
                )}
                {s.widac && XD(s.d1) - XD(s.d0) >= 54 && (
                  <T x={(XD(s.d0) + XD(s.d1)) / 2} y={yD + dh / 2 + 6} fs={16} c={DARK} w={700} a="middle">
                    {liczba(s.km, 2)} km
                  </T>
                )}
                {sel === "jazda" && s.widac && <rect x={XT(s.t0) - 2} y={yT - 3} width={w + 4} height={th + 6} rx={7} fill="none" stroke={P.text} strokeWidth={2.4} />}
              </g>
            );
          })}
      </SvgPart>

      <SvgPart id="postoj" anchor={[XT(seg.find((s) => s.postoj)?.t0 ?? 0) + 14, yT + th + 30]}>
        {seg
          .filter((s) => s.postoj)
          .map((s) => {
            const w = XT(s.t1) - XT(s.t0);
            return (
              <g key={s.i}>
                <rect x={XT(s.t0) + 1} y={yT + 1} width={Math.max(1, w - 2)} height={th - 2} rx={5} fill={P.muted} fillOpacity={s.widac ? 0.3 : 0.08} stroke={P.muted} strokeDasharray="4 3" />
                {w >= 48 && (
                  <T x={XT(s.t0) + w / 2} y={yT + th / 2 + 6} fs={15} c={s.widac ? P.text : P.muted} w={700} a="middle">
                    {s.min} min
                  </T>
                )}
                {s.widac && (
                  <g>
                    <circle cx={XD(s.d0)} cy={yD - 2} r={5} fill={P.muted} />
                    <T x={XD(s.d0)} y={yD - 14} fs={15} c={P.muted} w={600} a={XD(s.d0) > W - 90 ? "end" : XD(s.d0) < 90 ? "start" : "middle"}>
                      postój: 0 km
                    </T>
                  </g>
                )}
                {sel === "postoj" && <rect x={XT(s.t0) - 2} y={yT - 3} width={w + 4} height={th + 6} rx={7} fill="none" stroke={P.text} strokeWidth={2.4} />}
              </g>
            );
          })}
      </SvgPart>

      <SvgPart id="os-drogi" anchor={[x0 + 6, yD + dh + 16]}>
        <rect x={x0} y={yD} width={L} height={dh} rx={7} fill="none" stroke={P.faint} />
        <T x={x0} y={yD + dh + 22} fs={15} c={P.muted}>
          0 km
        </T>
        {koniec && (
          <T x={x1} y={yD + dh + 22} fs={16} c={P.accent} w={700} a="end">
            {liczba(totalKm, 2)} km
          </T>
        )}
      </SvgPart>

      <SvgPart id="rachunek" anchor={[W - 30, 290]}>
        {linie.map((l, i) => (
          <T key={i} x={x0} y={300 + i * 28} fs={fsL} c={l.c} w={600}>
            {l.txt}
          </T>
        ))}
        {etap === 0 && (
          <T x={W / 2} y={310} fs={17} c={P.muted} a="middle">
            Odsłaniaj kolejne etapy podróży.
          </T>
        )}
      </SvgPart>
      <SvgPart id="przyjazd" anchor={[W - 30, H - 34]}>
        {koniec && (
          <T x={W / 2} y={H - 16} fs={fit(`razem ${liczba(totalKm, 2)} km · przyjazd ${zegar(start + totalMin)} (w drodze ${hm(totalMin)})`, W - 30, 19)} c={P.accent} w={700} a="middle">
            razem {liczba(totalKm, 2)} km · przyjazd {zegar(start + totalMin)} (w drodze {hm(totalMin)})
          </T>
        )}
      </SvgPart>
    </g>
  );
}

/* ───────────────────────── tryb „spotkanie” ───────────────────────── */

function Spotkanie({ W }: { W: number }) {
  const scene = useScene();
  const d = Math.max(1, num(useSceneValue("d", 36), 36));
  const v1 = Math.max(0, num(useSceneValue("v1", 14), 14));
  const v2 = Math.max(0, num(useSceneValue("v2", 10), 10));
  const tIn = Math.max(0, num(useSceneValue("t", 0), 0));
  const start = godz(String(useSceneValue("start", "10:00")));
  const n1 = String(useSceneValue("n1", "Leon"));
  const n2 = String(useSceneValue("n2", "Kaja"));
  const ka = String(useSceneValue("a", "A"));
  const kb = String(useSceneValue("b", "B"));
  const zbl = !!useSceneValue("zblizanie", false);
  const sel = scene.active ?? scene.focus;

  const vz = v1 + v2;
  const tm = vz > 0 ? d / vz : Infinity;
  const [tt0] = useTween([Math.min(tIn, tm)], 5, scene.motion > 0);
  const tt = Math.min(tt0 ?? tIn, tm);
  const spot = tIn >= tm - 1e-9;

  const x0 = 34;
  const x1 = W - 34;
  const L = x1 - x0;
  const X = (km: number) => x0 + (L * km) / d;
  const yR = 112;
  const p1 = v1 * tt;
  const p2 = d - v2 * tt;
  const odst = Math.max(0, p2 - p1);
  const godziny = Math.floor(tt + 1e-6);

  const tTxt = (h: number) => hm(h * 60);
  const yZ = 268;

  return (
    <g>
      <T x={x0 - 10} y={30} fs={17} c={P.x} w={700}>
        {n1}: {liczba(v1)} km/h →
      </T>
      <T x={x1 + 10} y={30} fs={17} c={P.y} w={700} a="end">
        ← {n2}: {liczba(v2)} km/h
      </T>

      <SvgPart id="trasa" anchor={[x0 + 12, yR + 40]}>
        <line x1={x0} x2={x1} y1={yR} y2={yR} stroke={P.faint} strokeWidth={10} strokeLinecap="round" />
        <circle cx={x0} cy={yR} r={7} fill={P.text} />
        <circle cx={x1} cy={yR} r={7} fill={P.text} />
        <T x={x0} y={yR + 36} fs={18} w={700} a="middle">
          {ka}
        </T>
        <T x={x1} y={yR + 36} fs={18} w={700} a="middle">
          {kb}
        </T>
        <T x={W / 2} y={yR + 60} fs={16} c={P.muted} a="middle">
          cała trasa {ka}–{kb}: {liczba(d)} km
        </T>
      </SvgPart>

      <SvgPart id="pierwszy" anchor={[X(p1) - 16, yR - 34]}>
        <line x1={x0} x2={X(p1)} y1={yR} y2={yR} stroke={P.x} strokeWidth={10} strokeLinecap="round" />
        {Array.from({ length: godziny }, (_, i) => (
          <g key={i}>
            <line x1={X(v1 * (i + 1))} x2={X(v1 * (i + 1))} y1={yR - 9} y2={yR + 9} stroke={DARK} strokeWidth={2.5} />
            <T x={X(v1 * (i + 1))} y={yR + 28} fs={14} c={P.x} w={600} a="middle">
              {i + 1} h
            </T>
          </g>
        ))}
        <circle cx={X(p1)} cy={yR} r={11} fill={P.x} stroke={DARK} strokeWidth={2} />
        {!spot && (
          <T x={X(p1)} y={yR - 20} fs={16} c={P.x} w={700} a={X(p1) < x0 + 40 ? "start" : "middle"}>
            {liczba(p1, 2)} km
          </T>
        )}
      </SvgPart>
      <SvgPart id="drugi" anchor={[X(p2) + 16, yR - 34]}>
        <line x1={X(p2)} x2={x1} y1={yR} y2={yR} stroke={P.y} strokeWidth={10} strokeLinecap="round" />
        {Array.from({ length: godziny }, (_, i) => (
          <g key={i}>
            <line x1={X(d - v2 * (i + 1))} x2={X(d - v2 * (i + 1))} y1={yR - 9} y2={yR + 9} stroke={DARK} strokeWidth={2.5} />
            <T x={X(d - v2 * (i + 1))} y={yR + 28} fs={14} c={P.y} w={600} a="middle">
              {i + 1} h
            </T>
          </g>
        ))}
        <circle cx={X(p2)} cy={yR} r={11} fill={P.y} stroke={DARK} strokeWidth={2} />
        {!spot && (
          <T x={X(p2)} y={yR - 20} fs={16} c={P.y} w={700} a={X(p2) > x1 - 40 ? "end" : "middle"}>
            {liczba(d - p2, 2)} km
          </T>
        )}
      </SvgPart>

      <SvgPart id="odstep" anchor={[(X(p1) + X(p2)) / 2, yR - 58]}>
        {odst > 1e-6 && (
          <g>
            <line x1={X(p1) + 14} x2={X(p2) - 14} y1={yR - 44} y2={yR - 44} stroke={P.muted} strokeWidth={1.5} strokeDasharray="4 4" />
            {X(p2) - X(p1) > 110 && (
              <T x={(X(p1) + X(p2)) / 2} y={yR - 52} fs={15} c={P.muted} w={600} a="middle">
                dzieli ich {liczba(odst, 2)} km
              </T>
            )}
          </g>
        )}
      </SvgPart>

      <SvgPart id="spotkanie" anchor={[X(v1 * tm) + 22, yR + 4]}>
        {spot && (
          <g>
            <circle cx={X(v1 * tm)} cy={yR} r={19} fill="none" stroke={P.accent} strokeWidth={3} />
            <T x={X(v1 * tm)} y={yR - 26} fs={17} c={P.accent} w={700} a={X(v1 * tm) < 110 ? "start" : X(v1 * tm) > W - 110 ? "end" : "middle"}>
              spotkanie: {liczba(v1 * tm, 2)} km od {ka}
            </T>
          </g>
        )}
      </SvgPart>

      <SvgPart id="zegar" anchor={[W - 34, 206]}>
        <T x={W / 2} y={212} fs={fit(`czas: ${tTxt(Math.min(tIn, tm))} · godzina ${zegar(start + Math.min(tIn, tm) * 60)}`, W - 30, 20)} w={700} a="middle">
          czas: {tTxt(Math.min(tIn, tm))} · godzina {zegar(start + Math.min(tIn, tm) * 60)}
        </T>
      </SvgPart>

      <SvgPart id="zblizanie" anchor={[x0 + 10, yZ - 20]}>
        {zbl && vz > 0 && (
          <g>
            <T x={x0} y={yZ - 12} fs={fit(`w 1 h odstęp maleje o ${liczba(v1)} + ${liczba(v2)} = ${liczba(vz)} km`, L, 17)} c={P.text} w={600}>
              w 1 h odstęp maleje o <tspan fill={P.x}>{liczba(v1)}</tspan> + <tspan fill={P.y}>{liczba(v2)}</tspan> = {liczba(vz)} km
            </T>
            <rect x={x0} y={yZ} width={L} height={34} rx={6} fill="rgba(242,241,248,0.04)" stroke={P.faint} />
            {Array.from({ length: Math.ceil(d / vz - 1e-9) }, (_, i) => {
              const a0 = i * vz;
              const pelna = Math.min(vz, d - a0);
              const cz1 = Math.min(v1, pelna * (v1 / vz));
              return (
                <g key={i}>
                  <rect x={X(a0) + 1} y={yZ + 1} width={Math.max(0.5, X(a0 + cz1) - X(a0) - 1)} height={32} fill={P.x} fillOpacity={0.6} />
                  <rect x={X(a0 + cz1)} y={yZ + 1} width={Math.max(0.5, X(a0 + pelna) - X(a0 + cz1) - 1.5)} height={32} fill={P.y} fillOpacity={0.6} />
                  <line x1={X(a0)} x2={X(a0)} y1={yZ - 4} y2={yZ + 38} stroke={P.text} strokeWidth={i ? 2.5 : 0} />
                  <T x={X(a0 + pelna / 2)} y={yZ + 56} fs={15} c={P.muted} w={600} a="middle">
                    {pelna < vz - 1e-9 ? `${liczba(pelna, 2)} km = ${liczba(pelna / vz, 2)} h` : "1 h"}
                  </T>
                </g>
              );
            })}
            <T x={W / 2} y={yZ + 92} fs={fit(`czas do spotkania: ${liczba(d)} : ${liczba(vz)} = ${liczba(tm, 2)} h = ${tTxt(tm)}`, W - 30, 19)} c={P.accent} w={700} a="middle">
              czas do spotkania: {liczba(d)} : {liczba(vz)} = {liczba(tm, 2)} h = {tTxt(tm)}
            </T>
          </g>
        )}
        {!zbl && (
          <T x={W / 2} y={yZ + 40} fs={17} c={P.muted} a="middle">
            {spot ? `${n1}: ${liczba(tm, 2)} · ${liczba(v1)} = ${liczba(v1 * tm, 2)} km · ${n2}: ${liczba(tm, 2)} · ${liczba(v2)} = ${liczba(v2 * tm, 2)} km` : "Przesuwaj czas i patrz, ile kilometrów ich dzieli."}
          </T>
        )}
      </SvgPart>
      {spot && zbl && (
        <T x={W / 2} y={H - 14} fs={fit(`${n1}: ${liczba(v1 * tm, 2)} km + ${n2}: ${liczba(v2 * tm, 2)} km = ${liczba(d)} km`, W - 30, 17)} c={P.muted} w={600} a="middle">
          {n1}: {liczba(v1 * tm, 2)} km + {n2}: {liczba(v2 * tm, 2)} km = {liczba(d)} km
        </T>
      )}
    </g>
  );
}

/* ───────────────────────── tryb „mapa” ───────────────────────── */

/** Liczba całkowita `k` z przecinkiem przesuniętym o `o` miejsc w lewo: część znacząca i zera do odcięcia. */
function przesun(k: number, o: number): Tok[] {
  const s = String(Math.round(k)).padStart(o + 1, "0");
  const cal = s.slice(0, s.length - o).replace(/^0+(?=\d)/, "");
  const ul = s.slice(s.length - o);
  const zn = ul.replace(/0+$/, "");
  const zera = ul.slice(zn.length);
  const out: Tok[] = [{ s: cal.length <= 4 && !ul ? cal : cal.replace(/\B(?=(\d{3})+(?!\d))/g, " ") }];
  if (zn) out.push({ s: `,${zn}` });
  if (zera) out.push({ s: zn ? zera : `,${zera}`, dim: true });
  return out;
}

/** Liczba całkowita z odstępami co trzy cyfry (od pięciu cyfr): 50 000, 2 000 000, ale 1000. */
const grp = (v: number) => {
  const s = liczba(Math.round(v), 0);
  return s.length <= 4 ? s : s.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
};

/** Długość w centymetrach po polsku w najwygodniejszej jednostce. */
function dlug(cm: number): string {
  if (cm >= 100000) return `${liczba(cm / 100000, 3)} km`;
  if (cm >= 100) return `${liczba(cm / 100, 3)} m`;
  return `${liczba(cm, 2)} cm`;
}

function Mapa({ W }: { W: number }) {
  const scene = useScene();
  const kIn = Math.max(1, num(useSceneValue("k", 50000), 50000));
  const cmIn = Math.max(0, num(useSceneValue("cm", 12), 12));
  const teren = Math.max(0, num(useSceneValue("teren", 0), 0)); // metry
  const kier = String(useSceneValue("kierunek", "mapa"));
  const od = String(useSceneValue("od", "A"));
  const doo = String(useSceneValue("do", "B"));
  const obiekt = String(useSceneValue("obiekt", ""));
  const tlo = String(useSceneValue("tlo", kIn >= 10000 ? "mapa" : "plan"));
  const kartka = Math.max(0, num(useSceneValue("kartka", 0), 0));
  const ukryj = !!useSceneValue("ukryj", false);
  const sel = scene.active ?? scene.focus;
  const narrow = W < 680;

  const real = kier === "mapa" ? cmIn * kIn : teren * 100; // cm w terenie
  const cm = kier === "teren" ? real / kIn : cmIn; // cm na mapie
  const k = kier === "skala" ? (cm > 0 ? real / cm : 0) : kIn;
  const jedn = k >= 10000 ? "km" : k >= 100 ? "m" : "cm";
  const dz = jedn === "km" ? 100000 : jedn === "m" ? 100 : 1;
  const naCm = k / dz; // ile jednostek terenu na 1 cm mapy
  const realJ = real / dz;
  const fmtJ = (v: number) => `${liczba(v, 3)} ${jedn}`;
  const nie = (s: string) => (ukryj ? "?" : s);
  const gdzie = tlo === "mapa" ? "w terenie" : "naprawdę";

  /* kartka / mapa */
  const px0 = 16;
  const py0 = 14;
  const pw = narrow ? W - 32 : W * 0.56;
  const ph = narrow ? 192 : H - 28;
  const zakres = Math.max(cm, kartka, 1);
  const ppc = Math.min(38, (pw - 56) / (Math.ceil(zakres) + 0.5));
  const ax = px0 + 26;
  const ay = narrow ? py0 + 76 : py0 + ph * 0.44;
  const bx = ax + cm * ppc;
  const ry = ay + 30;
  const rulCm = Math.ceil(zakres + 1e-9);
  const zaDuzo = kartka > 0 && cm > kartka + 1e-9;
  const [bxT] = useTween([bx], 6, scene.motion > 0);
  const bxa = bxT ?? bx;

  /* panel */
  const qx = narrow ? W / 2 : px0 + pw + (W - px0 - pw) / 2;
  const qW = narrow ? W - 30 : W - px0 - pw - 24;
  const qy = narrow ? 238 : 70;
  const lh = narrow ? 34 : 44;

  const skalaTxt = kier === "skala" && ukryj ? "skala 1 : ?" : `skala 1 : ${grp(k)}`;
  const lancuch: Tok[][] = [[{ s: "1 cm → " }, ...przesun(k, 0), { s: " cm" }]];
  if (k >= 100) lancuch.push([{ s: "= " }, ...przesun(k, 2), { s: " m", c: P.x }]);
  if (k >= 10000) lancuch.push([{ s: "= " }, ...przesun(k, 5), { s: " km", c: P.y }]);
  const jednTxt = `${liczba(naCm, 3)} ${jedn}`;
  let wynik: string;
  let opis: string;
  if (kier === "mapa") {
    wynik = `${liczba(cm, 2)} cm · ${jednTxt} = ${nie(fmtJ(realJ))}`;
    opis = "z mapy w teren – mnożymy";
  } else if (kier === "teren") {
    wynik = `${fmtJ(realJ)} : ${jednTxt} = ${nie(`${liczba(cm, 2)} cm`)}`;
    opis = "z terenu na mapę – dzielimy";
  } else {
    const per = real / Math.max(cm, 1e-9);
    wynik = `${dlug(real)} : ${liczba(cm, 2)} = ${nie(`${dlug(per)} na 1 cm`)}`;
    opis = ukryj ? "szukamy skali: ile w terenie przypada na 1 cm?" : `${dlug(per)} = ${grp(per)} cm → skala 1 : ${grp(per)}`;
  }

  return (
    <g>
      {/* kartka: mapa albo plan w kratkę */}
      <rect x={px0} y={py0} width={pw} height={ph} rx={10} fill="rgba(255,255,255,0.035)" stroke={P.faint} />
      {tlo === "mapa" ? (
        <g pointerEvents="none" fill="none" stroke={P.x} strokeOpacity={0.18} strokeWidth={1.5}>
          {[0, 1, 2, 3].map((i) => (
            <ellipse key={i} cx={px0 + pw * 0.74} cy={py0 + ph * 0.32} rx={30 + i * 26} ry={18 + i * 15} />
          ))}
          <path d={`M${px0 + 10},${py0 + ph * 0.86} C${px0 + pw * 0.3},${py0 + ph * 0.7} ${px0 + pw * 0.55},${py0 + ph * 0.98} ${px0 + pw - 10},${py0 + ph * 0.8}`} stroke={P.x} strokeOpacity={0.3} strokeWidth={3} />
        </g>
      ) : (
        <g pointerEvents="none">
          {Array.from({ length: Math.floor((pw - 8) / (ppc / 2)) }, (_, i) => (
            <line key={`v${i}`} x1={px0 + 4 + (i * ppc) / 2} x2={px0 + 4 + (i * ppc) / 2} y1={py0 + 4} y2={py0 + ph - 4} stroke={P.x} strokeOpacity={i % 2 ? 0.07 : 0.14} />
          ))}
          {Array.from({ length: Math.floor((ph - 8) / (ppc / 2)) }, (_, i) => (
            <line key={`h${i}`} x1={px0 + 4} x2={px0 + pw - 4} y1={py0 + 4 + (i * ppc) / 2} y2={py0 + 4 + (i * ppc) / 2} stroke={P.x} strokeOpacity={i % 2 ? 0.07 : 0.14} />
          ))}
        </g>
      )}

      <SvgPart id="odcinek" anchor={[(ax + bxa) / 2, ay - 36]}>
        <line x1={ax} x2={bxa} y1={ay} y2={ay} stroke={zaDuzo ? P.warn : P.accent} strokeWidth={4} strokeLinecap="round" strokeDasharray={tlo === "mapa" ? "9 6" : undefined} />
        <circle cx={ax} cy={ay} r={7} fill={P.text} />
        <circle cx={bxa} cy={ay} r={7} fill={P.text} />
        <T x={ax - 6} y={ay - 16} fs={16} w={700}>
          {od}
        </T>
        <T x={bxa + 6} y={ay - 16} fs={16} w={700} a="end">
          {doo}
        </T>
        <T x={Math.max(px0 + 120, Math.min(px0 + pw - 120, (ax + bxa) / 2))} y={ay - 40} fs={fit(`${obiekt ? `${obiekt}: ` : ""}${dlug(real)} ${gdzie}`, pw - 20, 17)} c={P.muted} w={600} a="middle">
          {obiekt ? `${obiekt}: ` : ""}
          {kier === "mapa" && ukryj ? `? ${gdzie}` : `${dlug(real)} ${gdzie}`}
        </T>
        {sel === "odcinek" && <rect x={ax - 12} y={ay - 12} width={bxa - ax + 24} height={24} rx={12} fill="none" stroke={P.text} strokeWidth={2.2} />}
      </SvgPart>

      {/* linijka w centymetrach mapy */}
      <SvgPart id="linijka" anchor={[ax + 12, ry + 40]}>
        <g pointerEvents="none">
          <rect x={ax - 8} y={ry} width={rulCm * ppc + 16} height={26} rx={3} fill="#e9e6c8" fillOpacity={0.92} />
          {Array.from({ length: rulCm * (ppc >= 24 ? 10 : 2) + 1 }, (_, i) => {
            const n = ppc >= 24 ? 10 : 2;
            const xx = ax + (i * ppc) / n;
            const pelny = i % n === 0;
            const pol = n === 10 && i % 5 === 0;
            return <line key={i} x1={xx} x2={xx} y1={ry} y2={ry + (pelny ? 11 : pol ? 8 : 4)} stroke="#1d1a33" strokeWidth={pelny ? 1.4 : 0.8} />;
          })}
          {Array.from({ length: rulCm + 1 }, (_, i) =>
            ppc >= 20 || i % 5 === 0 ? (
              <text key={i} x={ax + i * ppc} y={ry + 23} textAnchor="middle" fontSize={11} fontWeight={700} fill="#1d1a33" fontFamily={FONT}>
                {i}
              </text>
            ) : null,
          )}
          <line x1={ax} x2={bxa} y1={ry - 4} y2={ry - 4} stroke={zaDuzo ? P.warn : P.accent} strokeWidth={4} strokeLinecap="round" />
        </g>
        <T x={ax} y={ry + 50} fs={17} c={zaDuzo ? P.warn : P.accent} w={700}>
          na {tlo === "mapa" ? "mapie" : "planie"}: {kier === "teren" && ukryj ? "?" : `${liczba(cm, 2)} cm`}
          {cm >= 1 && cm * 10 !== Math.round(cm) * 10 ? ` = ${liczba(cm * 10, 1)} mm` : ""}
        </T>
      </SvgPart>

      <SvgPart id="kartka" anchor={[ax + kartka * ppc + 10, ay + 4]}>
        {kartka > 0 && (
          <g>
            <line x1={ax + kartka * ppc} x2={ax + kartka * ppc} y1={ay - 26} y2={ry + 32} stroke={zaDuzo ? P.warn : P.muted} strokeWidth={2} strokeDasharray="6 5" />
            <T x={Math.min(px0 + pw - 8, ax + kartka * ppc + 4)} y={ry + 74} fs={15} c={zaDuzo ? P.warn : P.muted} w={700} a="end">
              brzeg kartki: {liczba(kartka, 1)} cm{zaDuzo ? " – nie zmieści się!" : ""}
            </T>
          </g>
        )}
      </SvgPart>

      {/* łańcuch zamiany skali */}
      <SvgPart id="skala" anchor={[qx + Math.min(qW / 2, 130), qy - 22]}>
        <T x={qx} y={qy} fs={fit(skalaTxt, qW, narrow ? 24 : 28)} w={700} a="middle">
          {skalaTxt}
        </T>
      </SvgPart>
      <SvgPart id="zera" anchor={[qx - Math.min(qW / 2, 140), qy + lh - 6]}>
        {(kier !== "skala" || !ukryj) &&
          lancuch.map((l, i) => <Lancuch key={i} toks={l} cx={qx} y={qy + (i + 1) * lh - 6} fs={narrow ? 20 : 22} maxW={qW} />)}
        {kier !== "skala" || !ukryj ? (
          k >= 100 && (
            <T x={qx} y={qy + (lancuch.length + 1) * lh - 10} fs={fit("cm → m: przecinek o 2 miejsca, cm → km: o 5 miejsc", qW, 15)} c={P.muted} a="middle">
              {k >= 10000 ? "cm → m: przecinek o 2 miejsca, cm → km: o 5 miejsc" : "cm → m: przecinek o 2 miejsca w lewo"}
            </T>
          )
        ) : (
          <T x={qx} y={qy + lh} fs={16} c={P.muted} a="middle">
            1 cm na rysunku → ?
          </T>
        )}
      </SvgPart>
      <SvgPart id="wynik" anchor={[qx + Math.min(qW / 2, 150), H - 64]}>
        <T x={qx} y={narrow ? H - 38 : H - 74} fs={fit(wynik, qW, narrow ? 20 : 22)} c={P.accent} w={700} a="middle">
          {wynik}
        </T>
        <T x={qx} y={narrow ? H - 12 : H - 44} fs={fit(opis, qW, 16)} c={P.muted} a="middle">
          {opis}
        </T>
      </SvgPart>
    </g>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function ZegarIPodroz() {
  const tryb = String(useSceneValue("tryb", "godzina"));
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 460, 920);
  const opis =
    tryb === "etapy" ? "Podróż z postojem: czas i droga" : tryb === "spotkanie" ? "Spotkanie w drodze" : tryb === "mapa" ? "Skala mapy i planu" : "Minuty jako ułamek godziny";
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={opis}>
      {tryb === "etapy" ? <Etapy W={W} /> : tryb === "spotkanie" ? <Spotkanie W={W} /> : tryb === "mapa" ? <Mapa W={W} /> : <Godzina W={W} />}
    </SvgStage>
  );
}
