/**
 * Drzewko działań: wyrażenie z nawiasami, potęgami, pierwiastkami i kreską ułamkową zwija się krok po kroku (SVG).
 *
 * U góry zapis w jednej linijce (jak w zeszycie), pod nim drzewko tego samego wyrażenia: w górnym rzędzie liczby,
 * niżej działania – każde wisi pod liczbami, których potrzebuje. Policzyć można tylko działanie, które ma nad sobą
 * same liczby; z kilku takich wybieramy według kolejności (najpierw najgłębszy nawias, cały licznik, to, co pod
 * pierwiastkiem; potem potęgi i pierwiastki, mnożenie i dzielenie, dodawanie i odejmowanie – w każdej grupie od lewej).
 * Policzone działanie zamienia się w liczbę i wskakuje do górnego rzędu, a zapis u góry skraca się o jedną linijkę.
 * Bieżące działanie jest podświetlone w zapisie i w drzewku. Kilka drzewek obok siebie pokazuje pułapki:
 * (−2)² i −2², (2/3)² i 2²/3, wykładnik ujemny. „Błędny odczyt” rysuje drzewko, które po cichu buduje ktoś,
 * kto liczy po kolei (albo prosty kalkulator) – dołożone nawiasy są przerywane.
 *
 * Elementy (id → YAML `parts`): "zapis", "drzewko", "lisc", "nastepne", "nawias", "ukryty", "komunikat", "przyciski".
 * Stan (`params` / `state` / `controls`):
 *   wyrazenie – klucz z `ZESTAWY` (kl. VI: "wstep", "cebula", "kreska", "od-lewej", "dodawanie", "minus", "ulamek",
 *     "ulamek-dwa", "mieszana"; kl. VII: "przyklad1", "przyklad3", "minus7", "wykladnik", "pierwiastek"; kalkulator:
 *     "kalkulator"),
 *   odczyt – "zasady" | "zly" (błędny odczyt, gdy zestaw go ma),
 *   krok – ile ruchów już wykonano (przy kilku drzewkach ruch liczy po jednym działaniu w każdym; 99 – wszystkie),
 *   zgadnij – „Twoja kolej”: nic nie jest podświetlone, uczeń klika działanie, które da się teraz policzyć,
 *   nawiasy – pokaż ukryte nawiasy kreski ułamkowej i pierwiastka (przerywane).
 * Przyciski w scenie: „Wstecz”, „Dalej” (na końcu „Od nowa”); klik w podświetlone działanie też je liczy.
 */
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { FONT, P, useElementSize, viewWidth } from "./plansza";
import { easeInOut } from "./wspolne-2d";
import {
  ZESTAWY,
  gotowy,
  kids,
  liczbaTxt,
  nastepne,
  normalizuj,
  powod,
  szer,
  uklad,
  ukladLiczby,
  wartosc,
  zapis,
  znajdz,
  zwin,
  type E,
  type Kandydat,
  type Uklad,
} from "./kolejnosc-i-nawiasy-drzewko-wspolne";

const H = 480;
const R = 17; // promień kółka działania

/* ───────────────────────── animacja przejścia ───────────────────────── */

/** Postęp 0 → 1 po każdej zmianie `key` (sam staje; bez ruchu – od razu 1). */
function usePostep(key: string, ms: number, on: boolean): number {
  const [st, setSt] = useState({ key, t: 1 });
  useEffect(() => {
    if (!on) {
      setSt({ key, t: 1 });
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    setSt({ key, t: 0 });
    const tick = (now: number) => {
      const u = Math.min(1, Math.max(0, now - t0) / ms);
      setSt({ key, t: u });
      if (u < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [key, ms, on]);
  return st.key === key ? st.t : on ? 0 : 1;
}

/* ───────────────────────── układ drzewek ───────────────────────── */

interface Poz {
  id: string;
  x: number;
  y: number;
  e: E;
  rodzic: string | null;
  lisc: boolean;
  w: number;
  h: number;
  drzewo: number;
}

const FS_LISC = 19;

function rozmiarLiscia(e: E): { w: number; h: number; u: Uklad | null } {
  if (e.k !== "num") return { w: 2 * R, h: 2 * R, u: null };
  const u = ukladLiczby(e.v, e.f, FS_LISC, e.id);
  return { w: Math.max(38, u.w + 16), h: Math.max(32, u.asc + u.desc + 12), u };
}

const liczDzialania = (e: E): number => (e.k === "num" ? 0 : 1 + kids(e).reduce((a, c) => a + liczDzialania(c), 0));
const wysokosc = (e: E): number => (e.k === "num" ? 0 : 1 + Math.max(...kids(e).map(wysokosc)));
const liscie = (e: E): number => (e.k === "num" ? 1 : kids(e).reduce((a, c) => a + liscie(c), 0));

function ukladDrzew(drzewa: E[], W: number, top: number, bottom: number) {
  // każde drzewko dostaje pas tej samej szerokości; liście w pasie co `slot`
  const n = drzewa.length;
  const pas = (W - 16) / n;
  const slot = Math.min(92, ...drzewa.map((t) => pas / (liscie(t) + 0.6)));
  const maxH = Math.max(1, ...drzewa.map(wysokosc));
  const yL = top + 24;
  const lvl = Math.min(60, Math.max(36, (bottom - yL - R) / maxH));
  const poz = new Map<string, Poz>();
  const srodki: { x: number; w: number }[] = [];
  drzewa.forEach((t, ti) => {
    const cx = 8 + (ti + 0.5) * pas;
    const x0 = cx - (liscie(t) * slot) / 2;
    let k = 0;
    const walk = (e: E, rodzic: string | null): number => {
      let x: number;
      if (e.k === "num") {
        x = x0 + (k + 0.5) * slot;
        k += 1;
      } else {
        const xs = kids(e).map((c) => walk(c, e.id));
        x = xs.reduce((a, b) => a + b, 0) / xs.length;
      }
      const { w, h } = rozmiarLiscia(e);
      poz.set(e.id, { id: e.id, x, y: yL + wysokosc(e) * lvl, e, rodzic, lisc: e.k === "num", w, h, drzewo: ti });
      return x;
    };
    walk(t, null);
    srodki.push({ x: cx, w: n > 1 ? pas : W - 36 });
  });
  return { poz, srodki, yL, slot };
}

/* ───────────────────────── rysowanie zapisu ───────────────────────── */

function RysujUklad({
  u,
  podswietl,
  ostrzez,
  pokazUkryte,
  onHit,
}: {
  u: Uklad;
  podswietl: Set<string>;
  ostrzez: string | null;
  pokazUkryte: boolean;
  onHit?: (id: string) => void;
}) {
  const kolorOp = (id: string) => (id === ostrzez ? P.warn : podswietl.has(id) ? P.accent : P.muted);
  return (
    <>
      {u.ext
        .filter((r) => podswietl.has(r.id) || r.id === ostrzez)
        .map((r) => (
          <rect
            key={`x-${r.id}`}
            x={r.x - 4}
            y={r.y - 3}
            width={r.w + 8}
            height={r.h + 6}
            rx={8}
            fill={r.id === ostrzez ? P.warn : P.accent}
            fillOpacity={0.12}
            stroke={r.id === ostrzez ? P.warn : P.accent}
            strokeOpacity={0.7}
            strokeWidth={1.5}
            pointerEvents="none"
          />
        ))}
      {u.prims.map((p, i) => {
        if (p.k === "t")
          return (
            <text
              key={i}
              x={p.x}
              y={p.y}
              fontSize={p.fs}
              fontWeight={p.rola === "num" ? 600 : 500}
              fill={p.rola === "num" ? P.text : kolorOp(p.id)}
              fontFamily={FONT}
              style={{ fontVariantNumeric: "tabular-nums" }}
              pointerEvents="none"
            >
              {p.s}
            </text>
          );
        if (p.k === "r")
          return <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} rx={p.h / 2} fill={p.rola === "op" ? (podswietl.has(p.id) ? P.accent : P.text) : P.text} pointerEvents="none" />;
        const ukryty = p.rola === "ukryty";
        if (ukryty && !pokazUkryte) return null;
        return (
          <path
            key={i}
            d={p.d}
            transform={`translate(${p.x} ${p.y})`}
            fill="none"
            stroke={p.rola === "zly" ? P.warn : ukryty ? P.accent : p.rola === "op" ? (podswietl.has(p.id) ? P.accent : P.text) : P.text}
            strokeOpacity={p.rola === "nawias" ? 0.85 : 1}
            strokeWidth={p.w}
            strokeDasharray={ukryty || p.rola === "zly" ? `${p.w * 2.2} ${p.w * 2.2}` : undefined}
            strokeLinecap="round"
            strokeLinejoin="round"
            pointerEvents="none"
          />
        );
      })}
      {onHit &&
        u.hits.map((h) => (
          <rect
            key={`h-${h.id}`}
            x={h.x}
            y={h.y}
            width={h.w}
            height={h.h}
            fill="transparent"
            style={{ cursor: "pointer" }}
            onClick={(ev) => {
              ev.stopPropagation();
              onHit(h.id);
            }}
          />
        ))}
    </>
  );
}

/* ───────────────────────── etykiety działań w drzewku ───────────────────────── */

function Kwadracik({ x, y, s = 8, kolor }: { x: number; y: number; s?: number; kolor: string }) {
  return <rect x={x} y={y} width={s} height={s} rx={1.6} fill="none" stroke={kolor} strokeWidth={1.6} />;
}

function Etykieta({ e, kolor, razyZnak }: { e: E; kolor: string; razyZnak: string }) {
  switch (e.k) {
    case "bin":
      return (
        <text x={0} y={7.5} textAnchor="middle" fontSize={22} fontWeight={600} fill={kolor} fontFamily={FONT}>
          {e.op === "·" ? razyZnak : e.op}
        </text>
      );
    case "pow": {
      const s = String(e.e).replace("-", "−");
      const ew = szer(s, 13);
      const w = 9 + 1 + ew;
      return (
        <g transform={`translate(${-w / 2} 0)`}>
          <Kwadracik x={0} y={-2} s={9} kolor={kolor} />
          <text x={10} y={-2} fontSize={13} fontWeight={700} fill={kolor} fontFamily={FONT}>
            {s}
          </text>
        </g>
      );
    }
    case "root":
      return (
        <g transform="translate(-9 0)">
          {e.st === 3 && (
            <text x={-3} y={-3} fontSize={9} fontWeight={700} fill={kolor} fontFamily={FONT}>
              3
            </text>
          )}
          <path d="M0,1 L3,-1 L6,7 L10,-8 L19,-8" fill="none" stroke={kolor} strokeWidth={1.8} strokeLinejoin="round" strokeLinecap="round" />
          <Kwadracik x={11} y={-5} s={7} kolor={kolor} />
        </g>
      );
    case "neg":
      return (
        <g transform="translate(-9 0)">
          <line x1={0} y1={1} x2={7} y2={1} stroke={kolor} strokeWidth={2.2} strokeLinecap="round" />
          <Kwadracik x={10} y={-3} s={8} kolor={kolor} />
        </g>
      );
    case "frac":
      return (
        <g>
          <Kwadracik x={-3.5} y={-11} s={7} kolor={kolor} />
          <line x1={-8} y1={0} x2={8} y2={0} stroke={kolor} strokeWidth={2.2} strokeLinecap="round" />
          <Kwadracik x={-3.5} y={4} s={7} kolor={kolor} />
        </g>
      );
    default:
      return null;
  }
}

/** Zapis działania bez jego własnego nawiasu (do „Teraz: 5 − 2”, „✓ 5 − 2 = 3”). */
const zapisDzialania = (e: E, razyZnak: string) => zapis({ ...e, nw: undefined } as E, razyZnak, false);

const NAZWA_WEZLA = (e: E) =>
  e.k === "bin" ? { "+": "dodawanie", "−": "odejmowanie", "·": "mnożenie", ":": "dzielenie" }[e.op] : e.k === "pow" ? "potęga" : e.k === "root" ? "pierwiastek" : e.k === "neg" ? "minus" : "kreska";

/* ───────────────────────── scena ───────────────────────── */

export default function KolejnoscINawiasyDrzewko() {
  const scene = useScene();
  const klucz = String(useSceneValue("wyrazenie", "cebula"));
  const odczytRaw = String(useSceneValue("odczyt", "zasady"));
  const krokRaw = Number(useSceneValue("krok", 0));
  const zgadnij = !!useSceneValue("zgadnij", false);
  const pokazUkryte = !!useSceneValue("nawiasy", false);
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 960);
  // jednostki viewBox na piksel ekranu: na telefonie rysunek jest zmniejszany, więc napisy i przyciski powiększamy
  const u = size.w ? Math.min(1.6, Math.max(1, W / size.w)) : 1;
  const wide = W >= 640 && u < 1.15;
  const btnH = 42 * u;
  const btnY = H - 8 - btnH;
  const yC = wide ? H - 14 : btnY - 9 * u;
  const yB = wide ? btnY + btnH / 2 + 7 : yC - 21 * u;
  const yA = wide ? btnY - 12 : yB - 23 * u;

  const z = ZESTAWY[klucz] ?? ZESTAWY.cebula!;
  const zly = odczytRaw === "zly" && !!z.zle;
  const mieszane = !!z.mieszane;
  const razyZnak = z.razy ?? "·";
  const start = useMemo(() => (zly ? z.zle!.drzewa : z.drzewa).map((t) => normalizuj(t, mieszane)), [z, zly, mieszane]);

  // ruchy według zasad: w każdym drzewku po jednym działaniu
  const ruchy = useMemo(() => {
    const out: string[][] = [];
    let r = start;
    for (let guard = 0; guard < 40; guard++) {
      const m = r.map((t, i) => nastepne(t, i)).filter((c): c is Kandydat => !!c).map((c) => c.e.id);
      if (!m.length) break;
      out.push(m);
      r = r.map((t) => normalizuj(m.reduce((acc, id) => zwin(acc, id, mieszane), t), mieszane));
    }
    return out;
  }, [start, mieszane]);
  const krok = Math.max(0, Math.min(ruchy.length, Math.round(Number.isFinite(krokRaw) ? krokRaw : 0)));

  // „Twoja kolej”: ruchy ucznia (lokalnie; zerują się po zmianie kroku przewodnika albo wyrażenia)
  const resetKey = `${klucz}|${zly}|${krok}|${zgadnij}|${scene.step}`;
  const [lok, setLok] = useState<{ key: string; ruchy: string[][]; uwaga: { id: string; text: string } | null }>({ key: resetKey, ruchy: [], uwaga: null });
  const wlasne = lok.key === resetKey ? lok.ruchy : [];
  const uwaga = lok.key === resetKey ? lok.uwaga : null;

  const stan = useMemo(() => {
    let r = start;
    let ostatnie: string[] = [];
    let ostatnieId: string[] = [];
    let liczbaDzialan = 0;
    const historia: string[] = [r.map((t) => zapis(t, razyZnak)).join("   ")];
    for (const m of [...ruchy.slice(0, krok), ...wlasne]) {
      ostatnie = [];
      ostatnieId = [];
      for (const id of m) {
        const ti = r.findIndex((t) => !!znajdz(t, id));
        if (ti < 0) continue;
        const node = znajdz(r[ti]!, id)!;
        if (!gotowy(node)) continue;
        const po = zwin(r[ti]!, id, mieszane);
        const wynik = znajdz(po, id)!;
        ostatnie.push(`${zapisDzialania(node, razyZnak)} = ${wynik.k === "num" ? liczbaTxt(wynik.v, wynik.f) : ""}`);
        ostatnieId.push(id);
        r = r.map((t, i) => (i === ti ? po : t));
        liczbaDzialan++;
      }
      r = r.map((t) => normalizuj(t, mieszane));
      const linia = r.map((t) => zapis(t, razyZnak)).join("   ");
      if (linia !== historia.at(-1)) historia.push(linia);
    }
    return { r, ostatnie, ostatnieId, liczbaDzialan, historia };
  }, [start, ruchy, krok, wlasne, mieszane, razyZnak]);

  const drzewa = stan.r;
  const kandydaci = drzewa.map((t, i) => nastepne(t, i));
  const nast = kandydaci.filter((c): c is Kandydat => !!c);
  const koniec = nast.length === 0;
  const podswietl = new Set(zgadnij ? [] : nast.map((c) => c.e.id));
  const las = drzewa.length > 1;

  /* ── zapis u góry: każde wyrażenie nad swoim drzewkiem ── */
  const FS = 34;
  const uklady = drzewa.map((t) => uklad(t, FS, { razy: razyZnak, nawiasy: pokazUkryte }));
  const botMsg = yA - 18 * u;
  const podpisH = las && z.podpisy ? 44 * u : 0;
  // najpierw szacunkowy układ drzew (do szerokości obszarów), potem skala zapisu
  const wstep = ukladDrzew(drzewa, W, 0, 200);
  const sLinii = Math.min(
    1.15,
    122 / Math.max(...uklady.map((u) => u.asc + u.desc)),
    ...uklady.map((u, i) => ((las ? wstep.srodki[i]!.w : W - 36) - 8) / Math.max(1, u.w)),
  );
  const maxAsc = Math.max(...uklady.map((u) => u.asc));
  const maxDesc = Math.max(...uklady.map((u) => u.desc));
  const yBase = 14 + maxAsc * sLinii;
  const lineBottom = yBase + maxDesc * sLinii;
  const treeTop = lineBottom + 12 + podpisH;
  const { poz, srodki, yL } = ukladDrzew(drzewa, W, treeTop, botMsg - 8);
  const xLinii = (i: number) => (las ? srodki[i]!.x : W / 2) - (uklady[i]!.w * sLinii) / 2;

  /* ── pamięć poprzedniego układu i przejście ── */
  const animKey = `${klucz}|${zly}|${[...poz.keys()].join(",")}`;
  const pamiec = useRef<{ key: string; poz: Map<string, Poz>; prev: Map<string, Poz> | null }>({ key: animKey, poz, prev: null });
  if (pamiec.current.key !== animKey) pamiec.current = { key: animKey, poz, prev: pamiec.current.poz };
  else pamiec.current.poz = poz;
  const prev = pamiec.current.prev;
  const t = usePostep(animKey, 680, scene.motion > 0 && !!prev);
  const ee = easeInOut(t);
  const lerp = (a: number, b: number) => a + (b - a) * ee;

  type Rys = { p: Poz; x: number; y: number; op: number; pop: number; duch: boolean };
  const rys: Rys[] = [];
  for (const p of poz.values()) {
    let from: { x: number; y: number } | undefined = prev?.get(p.id);
    let op = 1;
    if (prev && !from) {
      // pojawia się (krok wstecz): wychodzi z przodka, który istniał wcześniej
      let a = p.rodzic;
      while (a && !prev.has(a)) a = poz.get(a)?.rodzic ?? null;
      from = a ? prev.get(a) : { x: p.x, y: p.y };
      op = ee;
    }
    const f = from ?? p;
    const byl = prev?.get(p.id);
    const pop = byl && !byl.lisc && p.lisc ? Math.sin(Math.PI * ee) : 0;
    rys.push({ p, x: lerp(f.x, p.x), y: lerp(f.y, p.y), op, pop, duch: false });
  }
  if (prev && t < 1) {
    for (const p of prev.values()) {
      if (poz.has(p.id)) continue;
      // znika: wpada do działania, które je policzyło (najbliższy przodek, który został)
      let a = p.rodzic;
      while (a && !poz.has(a)) a = prev.get(a)?.rodzic ?? null;
      const cel = a ? rys.find((r) => r.p.id === a) : null;
      rys.push({ p, x: lerp(p.x, cel ? cel.p.x : p.x), y: lerp(p.y, cel ? cel.p.y : p.y), op: 1 - ee, pop: 0, duch: true });
    }
  }
  const gdzie = new Map(rys.filter((r) => !r.duch).map((r) => [r.p.id, r]));
  const gdzieDuch = new Map(rys.filter((r) => r.duch).map((r) => [r.p.id, r]));

  /* ── klikanie działań ── */
  const ustawUwage = (id: string, text: string) => setLok({ key: resetKey, ruchy: wlasne, uwaga: { id, text } });
  const klik = (id: string) => {
    const ti = drzewa.findIndex((tr) => !!znajdz(tr, id));
    if (ti < 0) return;
    const node = znajdz(drzewa[ti]!, id)!;
    if (node.k === "num") return;
    if (!gotowy(node)) {
      const c = kids(node).find((k) => k.k !== "num")!;
      const s = zapis(c, razyZnak);
      ustawUwage(id, `Jeszcze nie: ${NAZWA_WEZLA(node)} czeka na ${s.length <= 18 ? s : "wynik gałęzi nad nim"}`);
      return;
    }
    if (zgadnij) {
      setLok({ key: resetKey, ruchy: [...wlasne, [id]], uwaga: null });
      return;
    }
    if (podswietl.has(id)) {
      scene.setValue("krok", krok + 1);
      return;
    }
    const n = kandydaci[ti];
    if (n) ustawUwage(id, `Według kolejności najpierw ${zapisDzialania(n.e, razyZnak)}`);
  };
  const dalej = () => {
    if (koniec) {
      if (wlasne.length) setLok({ key: resetKey, ruchy: [], uwaga: null });
      if (krok !== 0) scene.setValue("krok", 0);
      return;
    }
    if (zgadnij) setLok({ key: resetKey, ruchy: [...wlasne, nast.map((c) => c.e.id)], uwaga: null });
    else scene.setValue("krok", krok + 1);
  };
  const moznaWstecz = wlasne.length > 0 || krok > 0;
  const wstecz = () => {
    if (wlasne.length) setLok({ key: resetKey, ruchy: wlasne.slice(0, -1), uwaga: null });
    else if (krok > 0) scene.setValue("krok", krok - 1);
  };

  /* ── komunikaty ── */
  const liniaA = stan.ostatnie.length ? `✓ ${stan.ostatnie.join(",  ")}` : "";
  let liniaB = "";
  let liniaC = "";
  let kolorB: string = P.accent;
  let kolorC: string = P.muted;
  if (koniec) {
    if (las) {
      liniaB = z.wniosek ?? "";
      kolorB = P.text;
      liniaC = (zly ? z.zle!.drzewa : z.drzewa).map((d, i) => `${zapis(d, razyZnak)} = ${liczbaTxt((drzewa[i] as Extract<E, { k: "num" }>).v, (drzewa[i] as Extract<E, { k: "num" }>).f)}`).join(",  ");
    } else {
      const w = drzewa[0] as Extract<E, { k: "num" }>;
      liniaB = `Wynik: ${liczbaTxt(w.v, w.f)}`;
      if (zly) {
        kolorB = P.warn;
        const dobry = wartosc(z.drzewa[0]!);
        liniaC = `według zasad wychodzi ${liczbaTxt(dobry, Number.isInteger(dobry.n / dobry.d) ? "int" : "frac")}`;
      } else {
        kolorB = P.text;
        const n = stan.liczbaDzialan;
        liniaC = n ? `policzone w ${n} ${n === 1 ? "kroku" : "krokach"}` : "";
      }
    }
  } else if (zgadnij) {
    liniaB = "Twoja kolej: co liczysz teraz?";
    liniaC = "kliknij działanie w zapisie albo w drzewku";
  } else {
    liniaB = `Teraz: ${nast.map((c) => zapisDzialania(c.e, razyZnak)).join(",  ")}`;
    // przy kilku drzewkach powód z tego, w którym zostało najwięcej działań
    const glowny = [...nast].sort((a, b) => liczDzialania(drzewa[b.drzewo]!) - liczDzialania(drzewa[a.drzewo]!))[0]!;
    liniaC = zly ? z.zle!.powod : powod(glowny, drzewa[glowny.drzewo]!);
    if (zly) kolorC = P.warn;
  }
  if (uwaga) {
    liniaC = uwaga.text;
    kolorC = P.warn;
  }
  const btnW = (wide ? 128 : 112) * u;
  const msgW = wide ? W - 2 * (btnW + 30) : W - 24;
  const fsFit = (s: string, base: number, w = msgW) => Math.max(11.5 * u, Math.min(base * u, w / Math.max(1, s.length * 0.53)));

  /* ── elementy do odkrywania: obrysy ── */
  const sel = scene.active ?? scene.focus;
  const obrys = (id: string, x: number, y: number, w: number, h: number, rx = 12) => (
    <rect x={x} y={y} width={w} height={h} rx={rx} fill="none" stroke={P.accent} strokeWidth={sel === id ? 2.5 : 0} strokeDasharray="7 6" pointerEvents="none" />
  );
  const wszystkie = [...poz.values()];
  const minX = Math.min(...wszystkie.map((p) => p.x - p.w / 2));
  const maxX = Math.max(...wszystkie.map((p) => p.x + p.w / 2));
  const maxY = Math.max(...wszystkie.map((p) => p.y + p.h / 2));
  const liscieP = wszystkie.filter((p) => p.lisc);
  const lineX0 = Math.min(...uklady.map((_, i) => xLinii(i)));
  const lineX1 = Math.max(...uklady.map((u, i) => xLinii(i) + u.w * sLinii));
  const pierwszyNast = nast[0] ? poz.get(nast[0].e.id) : undefined;
  // nawias w drzewku: gałąź pierwszego węzła w nawiasie
  const wNawiasie = (() => {
    for (const tr of drzewa) {
      const stack = [tr];
      while (stack.length) {
        const e = stack.shift()!;
        if (e.k !== "num" && e.nw) return e;
        stack.push(...kids(e));
      }
    }
    return null;
  })();
  const galaz = (e: E): Poz[] => [poz.get(e.id)!, ...kids(e).flatMap(galaz)].filter(Boolean);
  const galazP = wNawiasie ? galaz(wNawiasie) : [];
  const ukryty = (() => {
    for (let i = 0; i < uklady.length; i++) {
      const r = uklady[i]!.ukryte[0];
      if (r) return { x: xLinii(i) + r.x * sLinii, y: yBase + r.y * sLinii, w: r.w * sLinii, h: r.h * sLinii };
    }
    return null;
  })();

  const ariaZapis = (zly ? z.zle!.drzewa : z.drzewa).map((d) => zapis(d, razyZnak)).join(" oraz ");

  /* ── rysunek ── */
  const kolorWezla = (id: string) => (uwaga?.id === id ? P.warn : podswietl.has(id) ? P.accent : P.muted);
  const krawedzie: ReactNode[] = [];
  for (const r of rys) {
    const rodzicId = r.p.rodzic;
    if (!rodzicId) continue;
    const par = r.duch ? (gdzie.get(rodzicId) ?? gdzieDuch.get(rodzicId)) : gdzie.get(rodzicId);
    if (!par) continue;
    const y1 = r.y + (r.p.lisc ? r.p.h / 2 : R);
    const y2 = par.y - R;
    const doNast = !r.duch && podswietl.has(rodzicId);
    krawedzie.push(
      <line
        key={`k-${r.p.id}${r.duch ? "-d" : ""}`}
        x1={r.x}
        y1={y1}
        x2={par.x}
        y2={Math.max(y1 + 2, y2)}
        stroke={doNast ? P.accent : P.line}
        strokeOpacity={(doNast ? 0.85 : 0.35) * Math.min(r.op, par.op)}
        strokeWidth={doNast ? 2.4 : 1.8}
        pointerEvents="none"
      />,
    );
  }

  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Drzewko działań: ${ariaZapis}`}>
      {/* ── zapis u góry ── */}
      {uklady.map((u, i) => (
        <g key={`z${i}`} transform={`translate(${xLinii(i)} ${yBase}) scale(${sLinii})`}>
          <RysujUklad u={u} podswietl={podswietl} ostrzez={uwaga?.id ?? null} pokazUkryte={pokazUkryte} onHit={koniec ? undefined : klik} />
        </g>
      ))}

      {/* podpisy nad drzewkami (pułapki) */}
      {las &&
        z.podpisy &&
        srodki.map((s, i) => {
          const txt = z.podpisy![i] ?? "";
          const maxW = s.w - 8;
          const fs1 = Math.min(14 * u, maxW / Math.max(1, txt.length * 0.53));
          // za długi na jedną linijkę – dzielimy w spacji najbliżej środka
          const dwie = fs1 < 12 * u && txt.includes(" ");
          const sp = dwie ? [...txt.matchAll(/ /g)].map((m) => m.index!).sort((a, b) => Math.abs(a - txt.length / 2) - Math.abs(b - txt.length / 2))[0]! : -1;
          const linie = dwie ? [txt.slice(0, sp), txt.slice(sp + 1)] : [txt];
          const fs = Math.max(11 * u, Math.min(14 * u, maxW / Math.max(1, Math.max(...linie.map((l) => l.length)) * 0.53)));
          const half = (Math.max(...linie.map((l) => l.length)) * 0.53 * fs) / 2;
          const x = Math.max(6 + half, Math.min(W - 6 - half, s.x));
          return (
            <text key={`p${i}`} x={x} y={lineBottom + 16 * u} textAnchor="middle" fontSize={fs} fill={z.zlePodpisy?.includes(i) ? P.warn : P.muted} fontFamily={FONT} pointerEvents="none">
              {linie.map((l, j) => (
                <tspan key={j} x={x} dy={j === 0 ? 0 : fs * 1.15}>
                  {l}
                </tspan>
              ))}
            </text>
          );
        })}

      {/* ── drzewko ── */}
      {krawedzie}
      {rys.map((r) => {
        const e = r.p.e;
        const sc = 1 + 0.2 * r.pop;
        if (r.p.lisc && e.k === "num") {
          const { w, h, u } = rozmiarLiscia(e);
          const nowy = stan.ostatnieId.includes(e.id) && !r.duch;
          return (
            <g key={`n-${r.p.id}${r.duch ? "-d" : ""}`} transform={`translate(${r.x} ${r.y}) scale(${sc})`} opacity={r.op} pointerEvents="none">
              <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={9} fill={nowy ? P.accent : "#ffffff"} fillOpacity={nowy ? 0.14 : 0.06} stroke={nowy ? P.accent : P.faint} strokeWidth={nowy ? 2 : 1.5} />
              {u && (
                <g transform={`translate(${-u.w / 2} ${(u.asc - u.desc) / 2})`}>
                  <RysujUklad u={u} podswietl={new Set()} ostrzez={null} pokazUkryte={false} />
                </g>
              )}
            </g>
          );
        }
        const kol = r.duch ? P.muted : kolorWezla(e.id);
        const akt = !r.duch && (podswietl.has(e.id) || uwaga?.id === e.id);
        return (
          <g key={`n-${r.p.id}${r.duch ? "-d" : ""}`} transform={`translate(${r.x} ${r.y})`} opacity={r.op}>
            <circle r={R} fill={akt ? kol : P.panel} fillOpacity={akt ? 0.16 : 1} stroke={kol} strokeWidth={akt ? 2.6 : 1.6} pointerEvents="none" />
            <g pointerEvents="none">
              <Etykieta e={e} kolor={akt ? kol : P.text} razyZnak={razyZnak} />
            </g>
            {!r.duch && (
              <circle
                r={R + 6}
                fill="transparent"
                style={{ cursor: "pointer" }}
                onClick={(ev) => {
                  ev.stopPropagation();
                  klik(e.id);
                }}
              />
            )}
          </g>
        );
      })}

      {/* ── na końcu: cały rachunek linijka pod linijką ── */}
      {koniec && !las && stan.historia.length > 1 && t >= 1 && (() => {
        const lines = stan.historia;
        const y0 = yL + 44;
        const lh = Math.min(30 * u, (botMsg - y0) / lines.length);
        const najdl = Math.max(...lines.map((l) => l.length + 2));
        const fs = Math.min(17 * u, lh * 0.78, (W - 40) / (najdl * 0.55));
        return (
          <g pointerEvents="none">
            {lines.map((l, i) => (
              <text
                key={`h${i}`}
                x={W / 2}
                y={y0 + (i + 0.75) * lh}
                textAnchor="middle"
                fontSize={fs}
                fontWeight={i === lines.length - 1 ? 700 : 400}
                fill={i === lines.length - 1 ? P.text : P.muted}
                fontFamily={FONT}
                style={{ fontVariantNumeric: "tabular-nums" }}
              >
                {i === 0 ? l : `= ${l}`}
              </text>
            ))}
          </g>
        );
      })()}

      {/* ── komunikaty ── */}
      <g pointerEvents="none">
        {liniaA && (
          <text x={W / 2} y={yA} textAnchor="middle" fontSize={fsFit(liniaA, 14, W - 24)} fill={P.muted} fontFamily={FONT}>
            {liniaA}
          </text>
        )}
        <text x={W / 2} y={yB} textAnchor="middle" fontSize={fsFit(liniaB, 18.5)} fontWeight={700} fill={kolorB} fontFamily={FONT}>
          {liniaB}
        </text>
        {liniaC && (
          <text x={W / 2} y={yC} textAnchor="middle" fontSize={fsFit(liniaC, 14.5, wide ? W - 24 : msgW)} fill={kolorC} fontFamily={FONT}>
            {liniaC}
          </text>
        )}
      </g>

      {/* ── przyciski ── */}
      {(
        [
          { key: "wstecz", label: "◀ Wstecz", x: 14, on: wstecz, ok: moznaWstecz },
          { key: "dalej", label: koniec ? "Od nowa ↺" : "Dalej ▶", x: W - 14 - btnW, on: dalej, ok: true },
        ] as const
      ).map((b) => (
        <g
          key={b.key}
          role="button"
          aria-label={b.label.replace(/[◀▶↺]/g, "").trim()}
          aria-disabled={!b.ok}
          style={{ cursor: b.ok ? "pointer" : "default" }}
          opacity={b.ok ? 1 : 0.4}
          onClick={(ev) => {
            ev.stopPropagation();
            if (b.ok) b.on();
          }}
        >
          <rect x={b.x} y={btnY} width={btnW} height={btnH} rx={btnH / 2} fill={P.accent} fillOpacity={b.key === "dalej" ? 0.16 : 0.07} stroke={b.key === "dalej" ? P.accent : P.faint} strokeWidth={1.6} />
          <text x={b.x + btnW / 2} y={btnY + btnH / 2 + 5.5 * u} textAnchor="middle" fontSize={16 * u} fontWeight={600} fill={b.key === "dalej" ? P.accent : P.text} fontFamily={FONT}>
            {b.label}
          </text>
        </g>
      ))}

      {/* ── elementy do odkrywania (obrysy nad rysunkiem) ── */}
      <SvgPart id="zapis" anchor={[Math.min(W - 18, lineX1 + 14), 16]}>
        {obrys("zapis", lineX0 - 10, 6, lineX1 - lineX0 + 20, lineBottom - 2)}
      </SvgPart>
      <SvgPart id="drzewko" anchor={[Math.min(W - 18, maxX + 12), (yL + maxY) / 2]}>
        {obrys("drzewko", minX - 12, yL - 30, maxX - minX + 24, maxY - yL + 42, 16)}
      </SvgPart>
      {liscieP.length > 0 && (
        <SvgPart id="lisc" anchor={[Math.max(18, Math.min(...liscieP.map((p) => p.x - p.w / 2)) - 12), yL - 18]}>
          {obrys(
            "lisc",
            Math.min(...liscieP.map((p) => p.x - p.w / 2)) - 6,
            yL - 28,
            Math.max(...liscieP.map((p) => p.x + p.w / 2)) - Math.min(...liscieP.map((p) => p.x - p.w / 2)) + 12,
            56,
          )}
        </SvgPart>
      )}
      {pierwszyNast && (
        <SvgPart id="nastepne" anchor={[pierwszyNast.x + R + 12, pierwszyNast.y - R - 6]}>
          <circle cx={pierwszyNast.x} cy={pierwszyNast.y} r={R + 7} fill="none" stroke={P.accent} strokeWidth={sel === "nastepne" ? 2.5 : 0} strokeDasharray="4 5" pointerEvents="none" />
        </SvgPart>
      )}
      {galazP.length > 0 &&
        (() => {
          const x0 = Math.min(...galazP.map((p) => p.x - p.w / 2)) - 10;
          const x1 = Math.max(...galazP.map((p) => p.x + p.w / 2)) + 10;
          const y0 = Math.min(...galazP.map((p) => p.y - p.h / 2)) - 10;
          const y1 = Math.max(...galazP.map((p) => p.y + p.h / 2)) + 10;
          return (
            <SvgPart id="nawias" anchor={[x1 + 4, y0 + 4]}>
              {obrys("nawias", x0, y0, x1 - x0, y1 - y0, 18)}
            </SvgPart>
          );
        })()}
      {ukryty && (
        <SvgPart id="ukryty" anchor={[ukryty.x + ukryty.w + 6, ukryty.y]}>
          {obrys("ukryty", ukryty.x - 4, ukryty.y - 4, ukryty.w + 8, ukryty.h + 8, 10)}
        </SvgPart>
      )}
      <SvgPart id="komunikat" anchor={[W / 2 + Math.min(W / 2 - 24, 190), yB - 22]}>
        {obrys("komunikat", wide ? btnW + 24 : 8, yA - 20 * u, wide ? W - 2 * btnW - 48 : W - 16, yC - yA + 28 * u)}
      </SvgPart>
      <SvgPart id="przyciski" anchor={[W - 14 - btnW / 2, btnY - 8]}>
        {obrys("przyciski", 8, btnY - 6, W - 16, btnH + 12, btnH / 2 + 6)}
      </SvgPart>
    </SvgStage>
  );
}
