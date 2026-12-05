/**
 * Symbol Newtona: wybory, drogi i trójkąt Pascala (SVG) – LO kl. IV, zakres rozszerzony, kombinatoryka.
 * Zespół scen: R4b.
 *
 * Dwa widoki (`widok`):
 * - "wybory" – n finalistów (Ania, Bartek, Celina, Dawid, Ewa, Franek → litery A–F) i wszystkie k-osobowe
 *   delegacje jako wiersze. Obok każdej delegacji jej k! ustawień na podium. `kolejnosc: true` – liczy się każde
 *   ustawienie (wariacje: 5 · 4 · 3 = 60), `false` – liczy się tylko skład (kombinacje: 60 : 3! = 10).
 *   `ania: true` – wiersze dzielą się na delegacje z Anią (C(n−1, k−1)) i bez Ani (C(n−1, k)) – tożsamość Pascala
 *   na konkretnych osobach. Kliknięcie wiersza podświetla jego ustawienia („ta sama delegacja, 3! podiów”).
 * - "trojkat" – trójkąt Pascala (wiersze 0…`wiersze`). Wybrane pole (`n`, `k`) w kolorze akcentu; `rodzice` –
 *   dwa pola nad nim i suma C(n−1, k−1) + C(n−1, k); `symetria` – pole lustrzane C(n, n−k); `drogi` – jedna z dróg
 *   od wierzchołka do pola (każdy krok: w lewo L albo w prawo P; droga = wybór, które k z n kroków idą w prawo),
 *   przycisk „następna droga” w scenie przechodzi po wszystkich C(n, k) drogach. Kliknięcie pola ustawia `n` i `k`
 *   (wtedy oba muszą być w `controls`).
 *
 * Opcjonalny parametr widoku "trojkat" (dopisany przez zespół M1a, LO 1 rozsz. „trojkat-pascala-i-dwumian-newtona”):
 * - `dwumian` (bool, domyślnie false – wszystko jak wyżej): droga czytana jako wybór liter z kolejnych nawiasów
 *   (a + b)(a + b)…(a + b) – krok w lewo to „a”, w prawo to „b” (znaczki a/b na odcinkach drogi, podpowiedź przy
 *   wierzchołku, obok wiersza n napis (a + b)ⁿ). Panel: wyraz C(n, k)·a^(n−k)·b^k, droga jako iloczyn liter,
 *   przy `rodzice` – „ostatni nawias daje b albo a”.
 * - `suma` (bool, domyślnie false): wiersz n obrysowany, w panelu suma wiersza = 2ⁿ (liczba wszystkich dróg).
 *   Element "wiersz".
 *
 * Elementy (id → YAML `parts`): wybory – "delegacje", "ustawienia", "licznik", "z-ania", "bez-ani";
 *   trojkat – "trojkat", "pole", "rodzice", "lustro", "droga", "wzor", "przycisk", "wiersz".
 * Stan (`params` / `state` / `controls`): widok, n, k, kolejnosc (bool), ania (bool), wiersze (2–10),
 *   rodzice (bool), symetria (bool), drogi (bool), dwumian (bool), suma (bool).
 */
import { useEffect, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, liczba, sup, useElementSize, viewWidth } from "./plansza";

const IMIONA = ["Ania", "Bartek", "Celina", "Dawid", "Ewa", "Franek"];
const LITERY = ["A", "B", "C", "D", "E", "F"];
const C_LEWY = P.y; // rodzic C(n−1, k−1) – „z Anią”
const C_PRAWY = P.x; // rodzic C(n−1, k) – „bez Ani”

const num = (v: unknown, d: number) => {
  const x = typeof v === "number" ? v : Number(v);
  return Number.isFinite(x) ? x : d;
};
const bool = (v: unknown, d: boolean) => (v === undefined || v === null ? d : v === true || v === "true" || v === 1);
const clamp = (x: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, x));

function newton(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let r = 1;
  for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i;
  return Math.round(r);
}
const silnia = (k: number): number => (k <= 1 ? 1 : k * silnia(k - 1));
/** Jednomian a^(n−k)·b^k zapisany z cyframi górnymi: a³b², a⁵, ab, b, 1. */
function jednomian(n: number, k: number): string {
  const pot = (lit: string, e: number) => (e === 0 ? "" : e === 1 ? lit : `${lit}${sup(e)}`);
  return pot("a", n - k) + pot("b", k) || "1";
}

/** Wszystkie k-elementowe podzbiory {0…n−1} w porządku leksykograficznym. */
function podzbiory(n: number, k: number): number[][] {
  const out: number[][] = [];
  const rek = (start: number, acc: number[]) => {
    if (acc.length === k) {
      out.push([...acc]);
      return;
    }
    for (let i = start; i < n; i++) rek(i + 1, [...acc, i]);
  };
  rek(0, []);
  return out;
}
/** Wszystkie permutacje listy (w porządku leksykograficznym). */
function permutacje<T>(xs: T[]): T[][] {
  if (xs.length <= 1) return [xs];
  return xs.flatMap((x, i) => permutacje([...xs.slice(0, i), ...xs.slice(i + 1)]).map((r) => [x, ...r]));
}

/** Symbol Newtona rysowany w SVG: nawiasy i dwie liczby jedna nad drugą. Zwraca szerokość. */
function dwumianSzer(n: number, k: number, fs: number) {
  return Math.max(String(n).length, String(k).length) * fs * 0.62 + fs * 0.9;
}
function Dwumian({ x, y, n, k, fs, fill }: { x: number; y: number; n: number; k: number; fs: number; fill: string }) {
  const w = dwumianSzer(n, k, fs);
  const h = fs * 1.9;
  const top = y - h * 0.68;
  const bot = top + h;
  const nawias = (x0: number, dir: 1 | -1) => {
    const b = fs * 0.22 * dir;
    return `M${x0 + b} ${top} Q${x0 - b * 0.6} ${(top + bot) / 2} ${x0 + b} ${bot}`;
  };
  return (
    <g fill={fill} stroke="none" pointerEvents="none">
      <path d={nawias(x + fs * 0.15, 1)} fill="none" stroke={fill} strokeWidth={1.4} />
      <path d={nawias(x + w - fs * 0.15, -1)} fill="none" stroke={fill} strokeWidth={1.4} />
      <text x={x + w / 2} y={top + h * 0.38} textAnchor="middle" fontSize={fs * 0.82} fontWeight={600} fontFamily={FONT}>
        {n}
      </text>
      <text x={x + w / 2} y={top + h * 0.86} textAnchor="middle" fontSize={fs * 0.82} fontWeight={600} fontFamily={FONT}>
        {k}
      </text>
    </g>
  );
}

/** Przybliżona szerokość znaku (w em) – do składania wzoru z napisów i dwumianów. */
const ZNAK = 0.5;
/** Wzór z dwumianów i napisów składany od lewej. */
type Kaw = { t: string; fill?: string } | { n: number; k: number; fill?: string };
function wzorSzer(items: Kaw[], fs: number) {
  return items.reduce((s, it) => s + ("t" in it ? it.t.length * fs * ZNAK : dwumianSzer(it.n, it.k, fs)), 0);
}
function Wzor({ x, y, items, fs, anchor = "start" }: { x: number; y: number; items: Kaw[]; fs: number; anchor?: "start" | "middle" }) {
  let cx = anchor === "middle" ? x - wzorSzer(items, fs) / 2 : x;
  // kolejne napisy łączymy w jeden <text> z <tspan> (bez dziur między kawałkami); dwumiany rysujemy osobno
  const grupy: (Kaw[] | { n: number; k: number; fill?: string })[] = [];
  for (const it of items) {
    const last = grupy[grupy.length - 1];
    if ("t" in it) {
      if (Array.isArray(last)) last.push(it);
      else grupy.push([it]);
    } else grupy.push(it);
  }
  return (
    <g>
      {grupy.map((g, i) => {
        const x0 = cx;
        if (Array.isArray(g)) {
          cx += g.reduce((s, it) => s + ("t" in it ? it.t.length : 0), 0) * fs * ZNAK;
          return (
            <text key={i} x={x0} y={y} fontSize={fs} fontWeight={600} fill={P.text} fontFamily={FONT} style={{ whiteSpace: "pre" }}>
              {g.map((it, j) => (
                <tspan key={j} fill={it.fill}>
                  {"t" in it ? it.t : ""}
                </tspan>
              ))}
            </text>
          );
        }
        cx += dwumianSzer(g.n, g.k, fs);
        return <Dwumian key={i} x={x0} y={y} n={g.n} k={g.k} fs={fs} fill={g.fill ?? P.text} />;
      })}
    </g>
  );
}
/** Rozmiar czcionki, przy którym wzór zmieści się w szerokości. */
const fitWzor = (items: Kaw[], base: number, w: number) => Math.max(12, Math.min(base, (base * w) / Math.max(1, wzorSzer(items, base))));

export default function TrojkatPascalaIWybory() {
  const widok = String(useSceneValue<unknown>("widok", "wybory")) === "trojkat" ? "trojkat" : "wybory";
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const VH = size.w && size.w < 440 ? 360 : 440;
  const W = viewWidth(size, VH, 330, 960);
  return (
    <SvgStage
      ref={svgRef}
      viewBox={`0 0 ${W} ${VH}`}
      role="img"
      aria-label={widok === "wybory" ? "Delegacje i ustawienia na podium" : "Trójkąt Pascala"}
    >
      {widok === "wybory" ? <Wybory W={W} VH={VH} /> : <Trojkat W={W} VH={VH} />}
    </SvgStage>
  );
}

/* ═════════════════════════ delegacje i podia ═════════════════════════ */

function Wybory({ W, VH }: { W: number; VH: number }) {
  const scene = useScene();
  const n = Math.round(clamp(num(useSceneValue<unknown>("n", 5), 5), 3, 6));
  const k = Math.round(clamp(num(useSceneValue<unknown>("k", 3), 3), 1, Math.min(3, n)));
  const kolejnosc = bool(useSceneValue<unknown>("kolejnosc", true), true);
  const ania = bool(useSceneValue<unknown>("ania", false), false);
  const [wybrany, setWybrany] = useState<number | null>(null);
  useEffect(() => setWybrany(null), [n, k, ania, scene.step]);

  const wide = W >= 680;
  const zbiory = podzbiory(n, k);
  const zAnia = zbiory.filter((z) => z.includes(0));
  const bezAni = zbiory.filter((z) => !z.includes(0));
  const kolejne = ania ? [...zAnia, ...bezAni] : zbiory;
  const R = kolejne.length;
  const kf = silnia(k);
  const V = R * kf;

  /* ── układ (na wąskim ekranie ustawienia jako kratki bez liter – litery wybranego wiersza w panelu) ── */
  const kompakt = W < 480;
  const panelH = wide ? 0 : 104;
  const listX = 12;
  const listW = wide ? W * 0.62 - 20 : W - 24;
  const top = 30;
  const podzialH = ania ? (kompakt ? 20 : 26) : 0;
  const rh = Math.min(32, (VH - top - panelH - 10 - podzialH * 2) / Math.max(1, R));
  const fs = kompakt ? 13 : clamp(rh * 0.5, 12, 15);
  const chipS = k * fs * 0.68 + 18;
  const perms0 = permutacje(Array.from({ length: k }, (_, i) => i));
  const permW = kompakt ? Math.min(16, rh * 0.7) : k * fs * 0.62 + 10;
  const permGap = kompakt ? 5 : Math.max(3, Math.min(8, (listW - chipS - 14 - perms0.length * permW) / Math.max(1, perms0.length)));
  const permX0 = listX + chipS + 14;

  const naglowek = (
    <g fontFamily={FONT} fontSize={14} fill={P.muted}>
      <text x={listX} y={18}>
        {kompakt || permX0 - listX < 98 ? "skład" : `skład (${k} z ${n})`}
      </text>
      <text x={permX0} y={18}>
        {kompakt ? `podia (${k}! = ${kf})` : `ustawienia na podium (${k}! = ${kf})`}
      </text>
    </g>
  );

  const tla: ReactNode[] = [];
  const sklady: ReactNode[] = [];
  const podia: ReactNode[] = [];
  const sekcje: ReactNode[] = [];
  let y = top;
  const sekcja = (tekst: string, kolor: string, id: string) => {
    sekcje.push(
      <SvgPart key={`s-${id}`} id={id} anchor={[Math.min(listX + listW - 16, listX + tekst.length * 7.6 + 24), y + 12]}>
        <text x={listX} y={y + 17} fontSize={14} fontWeight={600} fill={kolor} fontFamily={FONT}>
          {tekst}
        </text>
        <line x1={listX} x2={listX + listW} y1={y + podzialH - 2} y2={y + podzialH - 2} stroke={kolor} strokeOpacity={0.4} />
      </SvgPart>,
    );
    y += podzialH;
  };
  kolejne.forEach((z, i) => {
    if (ania && i === 0) sekcja(`z Anią: ${zAnia.length}`, C_LEWY, "z-ania");
    if (ania && i === zAnia.length) sekcja(`bez Ani: ${bezAni.length}`, C_PRAWY, "bez-ani");
    const yy = y;
    const sel = wybrany === i;
    const kolorZbioru = ania ? (z.includes(0) ? C_LEWY : C_PRAWY) : P.accent;
    const klik = {
      role: "button",
      "aria-label": `Delegacja ${z.map((j) => IMIONA[j]).join(", ")}`,
      style: { cursor: "pointer" },
      onClick: (e: { stopPropagation(): void }) => {
        e.stopPropagation();
        setWybrany(sel ? null : i);
      },
    } as const;
    tla.push(<rect key={i} {...klik} x={listX - 4} y={yy} width={listW + 8} height={rh} fill={P.accent} fillOpacity={sel ? 0.08 : 0} rx={6} />);
    sklady.push(
      <g key={i} {...klik}>
        <rect
          x={listX}
          y={yy + rh * 0.08}
          width={chipS}
          height={rh * 0.84}
          rx={rh * 0.3}
          fill={kolorZbioru}
          fillOpacity={kolejnosc ? 0.12 : 0.28}
          stroke={kolorZbioru}
          strokeOpacity={kolejnosc ? 0.35 : 0.95}
          strokeWidth={1.4}
        />
        <text x={listX + chipS / 2} y={yy + rh / 2} dy="0.35em" textAnchor="middle" fontSize={fs} fontWeight={700} fill={P.text} fillOpacity={kolejnosc ? 0.6 : 1} fontFamily={FONT} pointerEvents="none">
          {z.map((j) => LITERY[j]).join(" ")}
        </text>
      </g>,
    );
    podia.push(
      <g key={i} {...klik}>
        {perms0.map((pp, j) => {
          const px = permX0 + j * (permW + permGap);
          const jasny = kolejnosc || sel;
          return (
            <g key={j}>
              <rect
                x={px}
                y={yy + rh * 0.16}
                width={permW}
                height={rh * 0.68}
                rx={4}
                fill={kompakt ? P.accent : P.text}
                fillOpacity={kompakt ? (jasny ? 0.55 : 0.08) : jasny ? 0.1 : 0.03}
                stroke={sel ? P.accent : P.text}
                strokeOpacity={jasny ? (sel ? 0.9 : 0.4) : 0.1}
              />
              {!kompakt && (
                <text x={px + permW / 2} y={yy + rh / 2} dy="0.35em" textAnchor="middle" fontSize={fs * 0.92} fontWeight={600} fill={P.text} fillOpacity={jasny ? 0.95 : 0.25} fontFamily={FONT} pointerEvents="none">
                  {pp.map((q) => LITERY[z[q]!]).join("")}
                </text>
              )}
            </g>
          );
        })}
      </g>,
    );
    y += rh;
  });

  /* ── licznik ── */
  const px = wide ? W * 0.64 : 14;
  const pw = wide ? W * 0.36 - 18 : W - 28;
  const iloczyn = Array.from({ length: k }, (_, i) => n - i).join(" · ");
  const linie: { items: Kaw[]; fs: number; fill?: string }[] = [];
  if (kolejnosc) {
    linie.push({ items: [{ t: `podia: ${iloczyn} = ${V}` }], fs: wide ? 20 : 17 });
    linie.push({ items: [{ t: `każdy skład liczony ${kf} razy` , fill: P.muted }], fs: wide ? 15 : 13 });
  } else {
    linie.push({ items: [{ t: `delegacje: ${V} : ${k}! = ${R} = ` }, { n, k, fill: P.accent }], fs: wide ? 20 : 17 });
    if (ania)
      linie.push({
        items: [{ n, k }, { t: " = " }, { n: n - 1, k: k - 1, fill: C_LEWY }, { t: " + " }, { n: n - 1, k, fill: C_PRAWY }, { t: ` = ${zAnia.length} + ${bezAni.length}` }],
        fs: wide ? 18 : 15,
      });
    else linie.push({ items: [{ t: "kolejność w składzie nie gra roli", fill: P.muted }], fs: wide ? 15 : 13 });
  }
  if (wybrany !== null) {
    const z = kolejne[wybrany]!;
    linie.push({ items: [{ t: `${z.map((j) => IMIONA[j]).join(", ")}: 1 skład, ${kf} podia`, fill: P.accent }], fs: wide ? 14 : 13 });
    if (kompakt) {
      // na wąskim ekranie zamiast drugiego wiersza licznika – litery ustawień wybranej delegacji
      linie.splice(1, linie.length - 2);
      linie.push({ items: [{ t: perms0.map((pp) => pp.map((q) => LITERY[z[q]!]).join("")).join("  "), fill: P.accent }], fs: 13 });
    }
  }
  let ly = wide ? VH / 2 - linie.reduce((s, l) => s + l.fs * 2.1, 0) / 2 + 20 : VH - panelH + 26;
  const panel = linie.map((l, i) => {
    const f = fitWzor(l.items, l.fs, pw);
    const yy = ly + (i === 0 ? 0 : 0);
    ly += f * (l.items.some((it) => !("t" in it)) ? 2.3 : 1.7);
    return <Wzor key={i} x={px} y={yy} items={l.items} fs={f} />;
  });

  return (
    <g>
      {naglowek}
      <g>{tla}</g>
      {sekcje}
      <SvgPart id="delegacje" anchor={[listX + chipS + 2, top + (ania ? podzialH : 0) + rh * 0.5]}>
        {sklady}
      </SvgPart>
      <SvgPart id="ustawienia" anchor={[Math.min(listX + listW - 10, permX0 + perms0.length * (permW + permGap)), top + (ania ? podzialH : 0) + rh * 1.5]}>
        {podia}
      </SvgPart>
      <SvgPart id="licznik" anchor={[Math.min(W - 20, px + pw - 10), (wide ? VH / 2 : VH - panelH + 10) - 20]}>
        {panel}
      </SvgPart>
    </g>
  );
}

/* ═════════════════════════ trójkąt Pascala ═════════════════════════ */

function Trojkat({ W, VH }: { W: number; VH: number }) {
  const scene = useScene();
  const N = Math.round(clamp(num(useSceneValue<unknown>("wiersze", 6), 6), 2, 10));
  const n = Math.round(clamp(num(useSceneValue<unknown>("n", 5), 5), 0, N));
  const k = Math.round(clamp(num(useSceneValue<unknown>("k", 3), 3), 0, n));
  const rodzice = bool(useSceneValue<unknown>("rodzice", true), true) && n >= 2 && k >= 1 && k <= n - 1;
  const symetria = bool(useSceneValue<unknown>("symetria", false), false);
  const drogi = bool(useSceneValue<unknown>("drogi", false), false);
  const ania = bool(useSceneValue<unknown>("ania", false), false);
  const dwumian = bool(useSceneValue<unknown>("dwumian", false), false);
  const suma = bool(useSceneValue<unknown>("suma", false), false);
  const [nrDrogi, setNrDrogi] = useState(0);
  useEffect(() => setNrDrogi(0), [n, k, scene.step]);

  const wide = W >= 680;
  const panelH = wide ? 0 : drogi ? 124 : 84; // przy drodze: wiersz drogi nad przyciskiem, nie na nim
  const triW = wide ? W * 0.6 : W - 16;
  const triX = wide ? 10 : 8;
  const cw = Math.min(54, triW / (N + 1));
  const rhT = Math.min(40, (VH - panelH - 34) / (N + 1));
  const ch = Math.min(rhT * 0.82, cw * 0.78);
  const cx = triX + triW / 2;
  const y0 = 18;
  const pos = (r: number, i: number) => ({ x: cx + (i - r / 2) * cw, y: y0 + r * rhT });
  const fsC = Math.min(15, cw * 0.36, ch * 0.62);

  /* droga: które k z n kroków idą w prawo (P) – kombinacja nr nrDrogi w porządku leksykograficznym */
  const wszystkie = drogi ? podzbiory(n, k) : [];
  const ileDrog = wszystkie.length;
  const prawo = new Set(drogi && ileDrog ? wszystkie[nrDrogi % ileDrog] : []);
  const punktyDrogi: { r: number; i: number }[] = [{ r: 0, i: 0 }];
  for (let s = 0; s < n && drogi; s++) {
    const last = punktyDrogi[punktyDrogi.length - 1]!;
    punktyDrogi.push({ r: s + 1, i: last.i + (prawo.has(s) ? 1 : 0) });
  }
  const kodDrogi = dwumian
    ? Array.from({ length: n }, (_, s) => (prawo.has(s) ? "b" : "a")).join(" · ")
    : Array.from({ length: n }, (_, s) => (prawo.has(s) ? "P" : "L")).join(" ");
  const naDrodze = new Set(punktyDrogi.map((p) => `${p.r}-${p.i}`));

  const pola: ReactNode[] = [];
  for (let r = 0; r <= N; r++)
    for (let i = 0; i <= r; i++) {
      const p = pos(r, i);
      const wart = newton(r, i);
      const jest = r === n && i === k;
      const lewy = rodzice && r === n - 1 && i === k - 1;
      const prawy = rodzice && r === n - 1 && i === k;
      const lustro = symetria && r === n && i === n - k && n - k !== k;
      const droga = drogi && naDrodze.has(`${r}-${i}`);
      const kol = jest ? P.accent : lewy ? C_LEWY : prawy ? C_PRAWY : null;
      pola.push(
        <g
          key={`${r}-${i}`}
          role="button"
          aria-label={`Wiersz ${r}, pole ${i}: ${wart}`}
          style={{ cursor: "pointer" }}
          onClick={(e) => {
            e.stopPropagation();
            scene.setValue("n", r);
            scene.setValue("k", i);
          }}
        >
          <rect
            x={p.x - cw * 0.44}
            y={p.y}
            width={cw * 0.88}
            height={ch}
            rx={ch * 0.3}
            fill={kol ?? P.text}
            fillOpacity={kol ? (jest ? 0.3 : 0.22) : droga ? 0.12 : 0.05}
            stroke={kol ?? (lustro ? P.accent : droga ? P.text : P.text)}
            strokeOpacity={kol ? 0.95 : lustro ? 0.9 : droga ? 0.5 : 0.14}
            strokeDasharray={lustro ? "4 3" : undefined}
            strokeWidth={kol || lustro ? 1.8 : 1}
          />
          <text
            x={p.x}
            y={p.y + ch / 2}
            dy="0.35em"
            textAnchor="middle"
            fontSize={fsC}
            fontWeight={kol || lustro ? 700 : 500}
            fill={P.text}
            fillOpacity={kol || lustro || droga ? 1 : 0.72}
            fontFamily={FONT}
            pointerEvents="none"
          >
            {wart}
          </text>
        </g>,
      );
    }

  const sel = pos(n, k);
  const strzalki: ReactNode[] = [];
  if (rodzice) {
    const l = pos(n - 1, k - 1);
    const pr = pos(n - 1, k);
    const s = (a: { x: number; y: number }, kol: string, key: string) => (
      <line key={key} x1={a.x} y1={a.y + ch} x2={sel.x + (a.x < sel.x ? -cw * 0.12 : cw * 0.12)} y2={sel.y} stroke={kol} strokeWidth={2.2} markerEnd={`url(#grot-${key})`} />
    );
    strzalki.push(s(l, C_LEWY, "l"), s(pr, C_PRAWY, "p"));
  }
  let sciezka: ReactNode = null;
  if (drogi && n > 0) {
    const pts = punktyDrogi.map((q) => {
      const p = pos(q.r, q.i);
      return `${p.x.toFixed(1)},${(p.y + ch / 2).toFixed(1)}`;
    });
    sciezka = <polyline points={pts.join(" ")} fill="none" stroke={P.accent} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" strokeOpacity={0.85} pointerEvents="none" />;
  }
  /* dwumian: na każdym odcinku drogi litera wzięta z kolejnego nawiasu (w lewo „a”, w prawo „b”) */
  const fsZn = Math.max(11, Math.min(13, cw * 0.26));
  const znaczki: ReactNode[] = [];
  if (drogi && dwumian && n > 0)
    for (let s = 0; s < n; s++) {
      const p1 = pos(punktyDrogi[s]!.r, punktyDrogi[s]!.i);
      const b = prawo.has(s);
      // znaczek w dolnym rogu pola, którym droga z niego wychodzi – nie zasłania liczb w polach
      const mx = p1.x + (b ? 1 : -1) * cw * 0.36;
      const my = p1.y + ch;
      znaczki.push(
        <g key={s} pointerEvents="none">
          <circle cx={mx} cy={my} r={fsZn * 0.68} fill="#0b0a17" stroke={b ? C_LEWY : C_PRAWY} strokeWidth={1.6} />
          <text x={mx} y={my} dy="0.34em" textAnchor="middle" fontSize={fsZn} fontWeight={700} fill={b ? C_LEWY : C_PRAWY} fontFamily={FONT}>
            {b ? "b" : "a"}
          </text>
        </g>,
      );
    }
  /* dwumian: podpowiedź przy wierzchołku i napis (a + b)ⁿ obok wiersza n */
  const fsDw = Math.max(12, Math.min(15, cw * 0.3));
  const apex = pos(0, 0);
  const rowL = pos(n, 0);
  const napisWiersza = n === 1 ? "(a + b)" : `(a + b)${sup(n)}`;
  const napisX = rowL.x - cw * 0.52 - 8;
  const zmiesciSie = napisX - napisWiersza.length * fsDw * 0.52 > 2;

  /* ── panel ── */
  const px = wide ? W * 0.63 : 12;
  const pw = wide ? W * 0.37 - 16 : W - 24;
  const wart = newton(n, k);
  const linie: { items: Kaw[]; fs: number; part: string }[] = [];
  const fsW = wide ? 21 : 17;
  if (rodzice)
    linie.push({
      items: [{ n, k, fill: P.accent }, { t: " = " }, { n: n - 1, k: k - 1, fill: C_LEWY }, { t: " + " }, { n: n - 1, k, fill: C_PRAWY }, { t: ` = ${newton(n - 1, k - 1)} + ${newton(n - 1, k)} = ${wart}` }],
      fs: fsW,
      part: "wzor",
    });
  else if (dwumian) {
    const jd = jednomian(n, k);
    linie.push({ items: [{ n, k, fill: P.accent }, { t: jd === "1" ? ` = ${wart}` : ` ${jd} = ${wart === 1 ? "" : wart}${jd}` }], fs: fsW, part: "wzor" });
  } else linie.push({ items: [{ n, k, fill: P.accent }, { t: ` = ${wart}` }], fs: fsW, part: "wzor" });
  if (rodzice && dwumian)
    linie.push({
      items: [
        { t: "ostatni nawias: ", fill: P.muted },
        { t: `b → ${newton(n - 1, k - 1)}`, fill: C_LEWY },
        { t: "  ·  ", fill: P.muted },
        { t: `a → ${newton(n - 1, k)}`, fill: C_PRAWY },
      ],
      fs: wide ? 16 : 14,
      part: "rodzice",
    });
  if (suma) {
    const wiersz = Array.from({ length: n + 1 }, (_, i) => newton(n, i));
    linie.push({ items: [{ t: `${wiersz.join(" + ")} = ${liczba(2 ** n, 0)} = 2${sup(n)}` }], fs: wide ? 17 : 14, part: "wiersz" });
  }
  if (rodzice && ania)
    linie.push({
      items: [
        { t: `z Anią: ${newton(n - 1, k - 1)}`, fill: C_LEWY },
        { t: "  ·  ", fill: P.muted },
        { t: `bez Ani: ${newton(n - 1, k)}`, fill: C_PRAWY },
      ],
      fs: wide ? 16 : 14,
      part: "rodzice",
    });
  if (symetria && n - k !== k) linie.push({ items: [{ n, k }, { t: " = " }, { n, k: n - k }, { t: ` (wybrać ${k} = zostawić ${n - k})` }], fs: wide ? 17 : 14, part: "lustro" });
  if (drogi)
    linie.push({
      items: [{ t: `droga ${ileDrog ? (nrDrogi % ileDrog) + 1 : 0} z ${liczba(ileDrog, 0)}: ${kodDrogi || "—"}${dwumian && n > 0 ? ` = ${jednomian(n, k)}` : ""}` }],
      fs: wide ? 17 : 14,
      part: "droga",
    });

  let ly = wide ? VH / 2 - linie.length * 22 - (drogi ? 26 : 0) + 10 : VH - panelH + 24;
  const panel = linie.map((l, i) => {
    const f = fitWzor(l.items, l.fs, pw);
    const yy = ly;
    ly += f * (l.items.some((it) => !("t" in it)) ? 2.4 : 1.8);
    return (
      <SvgPart key={i} id={l.part} anchor={i === 0 ? [Math.min(W - 18, px + Math.min(pw, wzorSzer(l.items, f)) + 18), yy - f * 0.4] : undefined}>
        <Wzor x={px} y={yy} items={l.items} fs={f} />
      </SvgPart>
    );
  });
  const bw = Math.min(pw, 220);
  const bx = wide ? px : W - bw - 12;
  const by = wide ? ly + 4 : VH - 46;

  return (
    <g>
      <defs>
        {(["l", "p"] as const).map((key) => (
          <marker key={key} id={`grot-${key}`} viewBox="0 0 10 10" refX={8} refY={5} markerWidth={6} markerHeight={6} orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill={key === "l" ? C_LEWY : C_PRAWY} />
          </marker>
        ))}
      </defs>
      {sciezka && (
        <SvgPart id="droga" anchor={[pos(1, 0).x - cw * 0.6, pos(1, 0).y + ch / 2]}>
          {sciezka}
        </SvgPart>
      )}
      <SvgPart id="trojkat" anchor={[pos(N, 0).x - cw * 0.2, pos(N, 0).y - 8]}>
        <g>{pola}</g>
      </SvgPart>
      {znaczki.length > 0 && <g>{znaczki}</g>}
      {dwumian && (
        <g pointerEvents="none" fontFamily={FONT} fontSize={fsDw} fontWeight={700}>
          <text x={apex.x - cw * 0.5 - 4} y={apex.y + ch * 0.95} textAnchor="end" fill={C_PRAWY}>
            a ↙
          </text>
          <text x={apex.x + cw * 0.5 + 4} y={apex.y + ch * 0.95} textAnchor="start" fill={C_LEWY}>
            ↘ b
          </text>
          {zmiesciSie && (
            <text x={napisX} y={rowL.y + ch / 2} dy="0.35em" textAnchor="end" fill={P.muted} fontWeight={600}>
              {napisWiersza}
            </text>
          )}
        </g>
      )}
      {suma && (
        <SvgPart id="wiersz" anchor={[pos(n, n).x + cw * 0.6, pos(n, n).y + ch / 2]}>
          <rect
            x={pos(n, 0).x - cw * 0.52}
            y={pos(n, 0).y - 3}
            width={n * cw + cw * 1.04}
            height={ch + 6}
            rx={(ch + 6) * 0.35}
            fill="none"
            stroke={P.accent}
            strokeWidth={2}
            strokeDasharray="6 4"
            pointerEvents="none"
          />
        </SvgPart>
      )}
      <SvgPart id="pole" anchor={[sel.x + cw * 0.5, sel.y - 4]}>
        <rect x={sel.x - cw * 0.44} y={sel.y} width={cw * 0.88} height={ch} rx={ch * 0.3} fill="none" stroke={P.accent} strokeWidth={2.4} pointerEvents="none" />
      </SvgPart>
      {rodzice && (
        <SvgPart id="rodzice" anchor={[pos(n - 1, k - 1).x - cw * 0.55, pos(n - 1, k - 1).y + ch / 2]}>
          <g pointerEvents="none">{strzalki}</g>
        </SvgPart>
      )}
      {symetria && n - k !== k && (
        <SvgPart id="lustro" anchor={[pos(n, n - k).x + cw * 0.5, pos(n, n - k).y - 4]}>
          <line x1={sel.x} x2={pos(n, n - k).x} y1={sel.y + ch + 6} y2={pos(n, n - k).y + ch + 6} stroke={P.accent} strokeDasharray="3 4" strokeOpacity={0.7} pointerEvents="none" />
        </SvgPart>
      )}
      {panel}
      {drogi && ileDrog > 1 && (
        <SvgPart id="przycisk" anchor={[bx + bw + 16, by + 20]}>
          <g
            role="button"
            aria-label="Następna droga"
            tabIndex={0}
            style={{ cursor: "pointer" }}
            onClick={(e) => {
              e.stopPropagation();
              setNrDrogi((d) => (d + 1) % ileDrog);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setNrDrogi((d) => (d + 1) % ileDrog);
              }
            }}
          >
            <rect x={bx} y={by} width={bw} height={40} rx={20} fill={P.accent} fillOpacity={0.12} stroke={P.accent} strokeOpacity={0.75} strokeWidth={1.6} />
            <text x={bx + bw / 2} y={by + 20} dy="0.35em" textAnchor="middle" fontSize={15} fontWeight={600} fill={P.text} fontFamily={FONT} pointerEvents="none">
              następna droga
            </text>
          </g>
        </SvgPart>
      )}
    </g>
  );
}
