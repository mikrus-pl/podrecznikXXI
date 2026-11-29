/**
 * Drogi zakażenia (2D, SVG) – łańcuch zakażenia z lekcji: źródło → droga → podatna osoba, osobno dla każdej
 * z pięciu dróg (kropelkowa, pokarmowa, kontaktowa, przez krew, wektorowa). Po wybraniu drogi różowe drobnoustroje
 * przechodzą od źródła do wrót zakażenia (nos i usta, usta, stopy, rana, ukłucie). Uczeń włącza w scenie sposoby
 * ochrony z lekcji (przyciski u dołu), a każdy zatrzymuje drobnoustroje w swoim ogniwie łańcucha:
 *   kropelkowa – izolacja chorego i maseczka (u źródła), wietrzenie (w drodze), szczepienie (podatna osoba);
 *   pokarmowa  – dwa tory do ust: bakterie z surowego mięsa i jaj (gotowanie) i wirus WZW A z brudnych rąk (mycie rąk);
 *   kontaktowa – grzybica z mokrej podłogi basenu do stóp (klapki) i tężec z ziemi do rany (odkażenie rany, szczepienie);
 *   przez krew – WZW B i HIV na niesterylnej igle (sterylne narzędzia; szczepienie chroni tylko przed WZW B);
 *   wektorowa  – kleszcz z zakażonego zwierzęcia niesie wirusa KZM i bakterie boreliozy (repelent, długie nogawki,
 *                szybkie usunięcie kleszcza – chroni przed boreliozą, bo jej bakterie przechodzą zwykle po wielu
 *                godzinach, a wirus KZM już w pierwszych minutach; szczepienie chroni tylko przed KZM).
 * Szczepienie zawsze chroni przed jedną chorobą, dlatego na drogach z dwiema chorobami druga przechodzi dalej.
 * Przebieg (ok. 5 s) rusza sam po każdej zmianie drogi albo ochrony; przycisk w scenie: pauza / dalej / powtórz.
 * Przy ograniczeniu ruchu scena od razu pokazuje stan końcowy.
 *
 * Elementy (id → YAML `parts`): "zrodlo", "przenoszenie", "osoba", "wrota", "drobnoustroje", "ochrona".
 * Stan (`state` / `controls` / `params`):
 *   droga   ("kropelkowa") – "kropelkowa" | "pokarmowa" | "kontaktowa" | "krew" | "wektorowa",
 *   ochrona ([])           – włączone sposoby ochrony (lista albo napis z przecinkami); uczeń przełącza je w scenie,
 *                            a krok przewodnika ustawia je na nowo. Identyfikatory:
 *                            kropelkowa: "izolacja", "maseczka", "wietrzenie", "szczepienie";
 *                            pokarmowa: "gotowanie", "mycie-rak"; kontaktowa: "klapki", "odkazanie", "szczepienie-tezec";
 *                            krew: "sterylne", "szczepienie-wzwb";
 *                            wektorowa: "repelent", "nogawki", "usuniecie", "szczepienie-kzm",
 *   uklad   ("auto")       – "waski" | "szeroki" wymusza szerokość rysunku.
 * Kolory jak w scenach odporności: drobnoustrój różowy, przeciwciała i ochrona – akcent (limonka), osoba
 * zaszczepiona – niebieska obwódka (jak pionki zaszczepionych w `odpornosc-populacyjna`). Rozmiary są umowne:
 * drobnoustroje narysowano ogromnie powiększone.
 */
import { useId, useState, type KeyboardEvent, type MouseEvent } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Antibody, C_AB, C_CELL, C_GERM, F, Germ, H, HALO, useSceneWidth } from "./bariery-ochronne-wspolne";
import { B, FONT, clamp, lerp } from "./svg-wspolne";
import { Guzik, STYL_GUZIKA, useNaEkranie, usePlayer, useStanKroku } from "../fizyka/rozpad-jadra-wspolne";

type Pt = [number, number];
type Kind = "wirus" | "bakteria" | "kretek" | "grzyb";
/** co się dzieje z zatrzymanym drobnoustrojem: ginie (szary), zostaje na barierze, znika (wywiany, odstraszony) */
type Fate = "martwy" | "stoi" | "znika";

const FLOOR = 380;
/** s – przejście drobnoustroju od źródła do wrót */
const TT = 2.6;
/** s – droga kleszcza od zwierzęcia do skóry */
const TT_TICK = 3;
/** s – cały przebieg */
const DUR = 5;

const C_BODY = "#2b2942";
const C_EDGE = "#5d5a78";
const C_BLOOD = "#c9585f";
const C_MEAT = "#c9858f";
const C_TICK = "#b48a6e";
const C_DROP = "rgba(111,205,230,0.5)";

/* ───────────────────────── tory ───────────────────────── */

interface Path {
  pts: Pt[];
  L: number[];
  total: number;
}
function mkPath(pts: Pt[]): Path {
  const L = [0];
  for (let i = 1; i < pts.length; i++) L.push(L[i - 1]! + Math.hypot(pts[i]![0] - pts[i - 1]![0], pts[i]![1] - pts[i - 1]![1]));
  return { pts, L, total: L[L.length - 1]! };
}
function at(p: Path, f: number): Pt {
  const d = clamp(f, 0, 1) * p.total;
  for (let i = 1; i < p.pts.length; i++) {
    if (d <= p.L[i]! || i === p.pts.length - 1) {
      const seg = p.L[i]! - p.L[i - 1]! || 1;
      const u = clamp((d - p.L[i - 1]!) / seg, 0, 1);
      return [lerp(p.pts[i - 1]![0], p.pts[i]![0], u), lerp(p.pts[i - 1]![1], p.pts[i]![1], u)];
    }
  }
  return p.pts[p.pts.length - 1]!;
}
/** ułamek toru, w którym tor pierwszy raz osiąga współrzędną x (tory biegną od lewej do prawej) */
function fracX(p: Path, x: number): number {
  for (let i = 1; i < p.pts.length; i++) {
    const a = p.pts[i - 1]!;
    const b = p.pts[i]!;
    if ((a[0] - x) * (b[0] - x) <= 0 && a[0] !== b[0]) {
      const u = (x - a[0]) / (b[0] - a[0]);
      return (p.L[i - 1]! + u * (p.L[i]! - p.L[i - 1]!)) / p.total;
    }
  }
  return 1;
}
const pathD = (pts: Pt[]) => pts.map((q, i) => `${i ? "L" : "M"}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(" ");

/* ───────────────────────── drogi zakażenia ───────────────────────── */

interface Disease {
  id: string;
  name: string;
  kind: Kind;
  lane: number;
}
interface Prot {
  id: string;
  label: string;
  /** tor, na którym działa (brak = wszystkie) */
  lane?: number;
  /** choroby, przed którymi chroni (brak = wszystkie na torze) */
  only?: string[];
  /** ułamek toru, w którym zatrzymuje drobnoustrój (kolejność barier) */
  at: number;
  fate: Fate;
  /** skutek – w wierszu wyniku */
  effect: string;
  /** inna trasa (wietrzenie: kropelki wylatują przez okno) */
  reroute?: Pt[];
  /** zatrzymuje kleszcza, a z nim wszystkie drobnoustroje */
  tick?: boolean;
  /** drobnoustrój zostaje w kleszczu, który zostaje usunięty */
  inTick?: boolean;
}
interface MicrobeSpec {
  d: string;
  delay: number;
  /** odchylenie od toru (kropelki rozlatują się stożkiem) */
  off: number;
}
interface Lane {
  path: Path;
  gate: Pt;
  /** wrota – „zakażenie przez …” */
  gateOf: string;
}
interface Label {
  x: number;
  y: number;
  t: string;
  anchor?: "start" | "middle" | "end";
}
interface Route {
  id: string;
  title: string;
  examples: string;
  lanes: Lane[];
  diseases: Disease[];
  microbes: MicrobeSpec[];
  prots: Prot[];
  /** drobnoustroje niesie kleszcz */
  tick?: boolean;
  /** po lewej stoi osoba-źródło (krawędź sylwetki) */
  source?: boolean;
  labels: Label[];
  /** napis przy wrotach zakażenia na rysunku */
  gateLabels: Label[];
}

function buildRoute(id: string, W: number): Route {
  const xs = Math.round(W * 0.17);
  const xm = Math.round(W * 0.5);
  const xp = Math.round(W * 0.83);
  switch (id) {
    case "pokarmowa": {
      const food = mkPath([
        [xs + 22, 208],
        [xm, 186],
        [xp - 22, 197],
      ]);
      const hand = mkPath([
        [xs + 20, 312],
        [xm, 270],
        [xp - 22, 199],
      ]);
      return {
        id,
        title: "Droga pokarmowa",
        examples: "np. salmonelloza, WZW A, zatrucia pokarmowe",
        lanes: [
          { path: food, gate: [xp - 22, 197], gateOf: "przez usta" },
          { path: hand, gate: [xp - 22, 199], gateOf: "przez usta" },
        ],
        diseases: [
          { id: "salmonelloza", name: "salmonelloza", kind: "bakteria", lane: 0 },
          { id: "wzwa", name: "WZW A", kind: "wirus", lane: 1 },
        ],
        microbes: [
          { d: "salmonelloza", delay: 0, off: 0 },
          { d: "salmonelloza", delay: 0.45, off: -8 },
          { d: "wzwa", delay: 0.2, off: 0 },
          { d: "wzwa", delay: 0.65, off: 8 },
        ],
        prots: [
          { id: "gotowanie", label: "dokładne gotowanie", lane: 0, at: 0, fate: "martwy", effect: "gotowanie zabija bakterie" },
          { id: "mycie-rak", label: "mycie rąk mydłem", lane: 1, at: 0, fate: "znika", effect: "mycie spłukuje wirusy z rąk" },
        ],
        labels: [
          { x: xs, y: 160, t: "surowe mięso" },
          { x: xs, y: 186, t: "i jaja" },
          { x: xs, y: 370, t: "brudne ręce" },
        ],
        gateLabels: [{ x: xp - 36, y: 152, t: "usta", anchor: "end" }],
      };
    }
    case "kontaktowa": {
      const floor = mkPath([
        [xs + 24, 376],
        [xm, 377],
        [xp - 20, 377],
      ]);
      const soil = mkPath([
        [xs + 74, 360],
        [xm - 20, 296],
        [xp - 70, 310],
        [xp - 9, 336],
      ]);
      return {
        id,
        title: "Droga kontaktowa",
        examples: "np. grzybica stóp, świerzb, tężec (przez rany)",
        lanes: [
          { path: floor, gate: [xp - 20, 377], gateOf: "przez skórę stóp" },
          { path: soil, gate: [xp - 9, 336], gateOf: "przez ranę" },
        ],
        diseases: [
          { id: "grzybica", name: "grzybica", kind: "grzyb", lane: 0 },
          { id: "tezec", name: "tężec", kind: "bakteria", lane: 1 },
        ],
        microbes: [
          { d: "grzybica", delay: 0, off: 0 },
          { d: "grzybica", delay: 0.5, off: 0 },
          { d: "tezec", delay: 0.25, off: 0 },
          { d: "tezec", delay: 0.75, off: 7 },
        ],
        prots: [
          { id: "klapki", label: "klapki na basenie", lane: 0, at: fracX(floor, xp - 42), fate: "stoi", effect: "klapki chronią stopy" },
          { id: "odkazanie", label: "odkażenie rany", lane: 1, at: 0.97, fate: "martwy", effect: "odkażenie niszczy bakterie" },
          { id: "szczepienie-tezec", label: "szczepienie (tężec)", lane: 1, only: ["tezec"], at: 1, fate: "martwy", effect: "chronią przeciwciała" },
        ],
        source: true,
        labels: [
          { x: xs, y: 146, t: "osoba z grzybicą" },
          { x: xs + 74, y: 404, t: "ziemia" },
          { x: xm - 66, y: 404, t: "mokra podłoga", anchor: "start" },
        ],
        gateLabels: [
          { x: xp + 20, y: 343, t: "rana", anchor: "start" },
          { x: xp + 26, y: 386, t: "stopy", anchor: "start" },
        ],
      };
    }
    case "krew": {
      const needle = mkPath([
        [xs + 36, 262],
        [xm - 46, 238],
        [xm + 66, 238],
        [xp - 34, 262],
      ]);
      return {
        id,
        title: "Droga przez krew",
        examples: "np. WZW B, WZW C, HIV",
        lanes: [{ path: needle, gate: [xp - 34, 262], gateOf: "przez ukłucie" }],
        diseases: [
          { id: "wzwb", name: "WZW B", kind: "wirus", lane: 0 },
          { id: "hiv", name: "HIV", kind: "wirus", lane: 0 },
        ],
        microbes: [
          { d: "wzwb", delay: 0, off: 0 },
          { d: "hiv", delay: 0.3, off: 0 },
          { d: "wzwb", delay: 0.6, off: 0 },
          { d: "hiv", delay: 0.9, off: 0 },
        ],
        prots: [
          { id: "sterylne", label: "sterylne narzędzia", at: fracX(needle, xm + 8), fate: "martwy", effect: "sterylizacja niszczy wirusy" },
          { id: "szczepienie-wzwb", label: "szczepienie WZW B", only: ["wzwb"], at: 1, fate: "martwy", effect: "chronią przeciwciała" },
        ],
        source: true,
        labels: [{ x: xs, y: 404, t: "osoba zakażona" }],
        gateLabels: [{ x: xp - 50, y: 300, t: "ukłucie", anchor: "end" }],
      };
    }
    case "wektorowa": {
      const tick = mkPath([
        [xs + 30, 368],
        [xm, 372],
        [xp - 34, 375],
        [xp - 12, 370],
        [xp - 12, 352],
      ]);
      return {
        id,
        title: "Droga wektorowa",
        examples: "np. borelioza i KZM (kleszcze), malaria (komary)",
        lanes: [{ path: tick, gate: [xp - 12, 352], gateOf: "przez skórę" }],
        diseases: [
          { id: "kzm", name: "KZM", kind: "wirus", lane: 0 },
          { id: "borelioza", name: "borelioza", kind: "kretek", lane: 0 },
        ],
        microbes: [
          { d: "kzm", delay: 0, off: -6 },
          { d: "borelioza", delay: 0.25, off: 7 },
        ],
        prots: [
          { id: "repelent", label: "repelent", tick: true, at: fracX(tick, xp - 92), fate: "znika", effect: "repelent odstrasza kleszcza" },
          { id: "nogawki", label: "długie nogawki", tick: true, at: fracX(tick, xp - 36), fate: "stoi", effect: "kleszcz zostaje na ubraniu" },
          { id: "usuniecie", label: "usunięcie kleszcza", only: ["borelioza"], at: 1, fate: "stoi", inTick: true, effect: "kleszcz usunięty na czas" },
          { id: "szczepienie-kzm", label: "szczepienie (KZM)", only: ["kzm"], at: 1, fate: "martwy", effect: "chronią przeciwciała" },
        ],
        tick: true,
        labels: [
          { x: xs, y: 404, t: "zakażone zwierzę" },
          { x: xm - 40, y: 404, t: "kleszcz (wektor)", anchor: "start" },
        ],
        gateLabels: [{ x: xp + 22, y: 358, t: "skóra", anchor: "start" }],
      };
    }
    default: {
      const air = mkPath([
        [xs + 22, 197],
        [xm, 198],
        [xp - 30, 188],
      ]);
      return {
        id: "kropelkowa",
        title: "Droga kropelkowa",
        examples: "np. grypa, COVID-19, ospa wietrzna, odra",
        lanes: [{ path: air, gate: [xp - 30, 188], gateOf: "przez nos i usta" }],
        diseases: [{ id: "grypa", name: "grypa", kind: "wirus", lane: 0 }],
        microbes: [
          { d: "grypa", delay: 0, off: -4 },
          { d: "grypa", delay: 0.16, off: 22 },
          { d: "grypa", delay: 0.32, off: -24 },
          { d: "grypa", delay: 0.48, off: 10 },
          { d: "grypa", delay: 0.64, off: -12 },
        ],
        prots: [
          { id: "izolacja", label: "izolacja chorego", at: fracX(air, xs + 60), fate: "stoi", effect: "chory zostaje w domu" },
          { id: "maseczka", label: "maseczka chorego", at: fracX(air, xs + 34), fate: "stoi", effect: "maseczka zatrzymuje kropelki" },
          {
            id: "wietrzenie",
            label: "wietrzenie",
            at: 0.35,
            fate: "znika",
            effect: "kropelki wywiane przez okno",
            reroute: [
              [xs + 22, 197],
              [xm - 70, 190],
              [xm - 10, 156],
              [xm + 4, 128],
            ],
          },
          { id: "szczepienie", label: "szczepienie", at: 1, fate: "martwy", effect: "chronią przeciwciała" },
        ],
        source: true,
        labels: [{ x: xs, y: 404, t: "chora osoba" }],
        gateLabels: [{ x: xp - 40, y: 244, t: "nos i usta", anchor: "end" }],
      };
    }
  }
}

function firstStop(r: Route, dis: Disease, sel: Set<string>): Prot | null {
  let best: Prot | null = null;
  for (const p of r.prots) {
    if (!sel.has(p.id)) continue;
    if (p.lane !== undefined && p.lane !== dis.lane) continue;
    if (p.only && !p.only.includes(dis.id)) continue;
    if (!best || p.at < best.at) best = p;
  }
  return best;
}

function parseSel(v: unknown): string[] {
  if (Array.isArray(v)) return v.map(String);
  if (typeof v === "string" && v.trim()) return v.split(",").map((s) => s.trim());
  return [];
}

/* ───────────────────────── rysunki ───────────────────────── */

/** Drobnoustrój: wirus (kulka z wypustkami), bakteria (pałeczka), krętek boreliozy (spirala), grzyb (pączkujące komórki). */
function Microbe({ x, y, kind, dead, s = 1, opacity = 1 }: { x: number; y: number; kind: Kind; dead?: boolean; s?: number; opacity?: number }) {
  if (kind === "wirus") return <g opacity={opacity}><Germ x={x} y={y} s={0.72 * s} variant={dead ? "martwy" : "zywy"} /></g>;
  const fill = dead ? "none" : C_GERM;
  const stroke = dead ? B.muted : "#8f3f5c";
  const dash = dead ? "3.5 3" : undefined;
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})`} opacity={dead ? 0.75 * opacity : opacity}>
      {kind === "bakteria" && <rect x={-11} y={-5} width={22} height={10} rx={5} fill={fill} stroke={stroke} strokeWidth={dead ? 2 : 1.2} strokeDasharray={dash} />}
      {kind === "kretek" && <path d="M-13 0 q3.25 -7 6.5 0 t6.5 0 t6.5 0 t6.5 0" fill="none" stroke={dead ? B.muted : C_GERM} strokeWidth={3.4} strokeLinecap="round" strokeDasharray={dead ? "3 3" : undefined} />}
      {kind === "grzyb" && (
        <g fill={fill} stroke={stroke} strokeWidth={dead ? 2 : 1.2} strokeDasharray={dash}>
          <ellipse cx={-3} cy={1} rx={7} ry={5.5} />
          <circle cx={6} cy={-4} r={4} />
        </g>
      )}
    </g>
  );
}

/** Schematyczna postać: głowa z nosem zwrócona w stronę `dir`, tułów, ręka, nogi. Stopy na podłodze. */
function Figure({ x, dir, edge = C_EDGE, spots }: { x: number; dir: 1 | -1; edge?: string; spots?: boolean }) {
  const arm = `M${x + dir * 24} 220 L${x + dir * 40} 292`;
  return (
    <g strokeLinejoin="round">
      {/* nogi i stopy */}
      <g fill={C_BODY} stroke={edge} strokeWidth={2}>
        <rect x={x - 16} y={292} width={14} height={FLOOR - 296} rx={7} />
        <rect x={x + 2} y={292} width={14} height={FLOOR - 296} rx={7} />
        <ellipse cx={x - 9 + dir * 5} cy={FLOOR - 4} rx={11} ry={5} />
        <ellipse cx={x + 9 + dir * 5} cy={FLOOR - 4} rx={11} ry={5} />
      </g>
      {spots && (
        <g fill={C_GERM} opacity={0.85}>
          <circle cx={x - 6 + dir * 8} cy={FLOOR - 5} r={2.4} />
          <circle cx={x + 12 + dir * 8} cy={FLOOR - 4} r={2.4} />
          <circle cx={x + 6 + dir * 8} cy={FLOOR - 6} r={2} />
        </g>
      )}
      {/* tułów */}
      <path d={`M${x - 29} 222 Q${x - 29} 210 ${x - 17} 210 H${x + 17} Q${x + 29} 210 ${x + 29} 222 L${x + 23} 304 H${x - 23} Z`} fill={C_BODY} stroke={edge} strokeWidth={2} />
      {/* ręka z przodu */}
      <path d={arm} stroke={edge} strokeWidth={17} strokeLinecap="round" fill="none" />
      <path d={arm} stroke={C_BODY} strokeWidth={13} strokeLinecap="round" fill="none" />
      {/* głowa */}
      <path d={`M${x + dir * 21} 172 L${x + dir * 31} 187 L${x + dir * 20} 191`} fill={C_BODY} stroke={edge} strokeWidth={2} />
      <circle cx={x} cy={182} r={24} fill={C_BODY} stroke={edge} strokeWidth={2} />
      <path d={`M${x + dir * 18.5} 175 L${x + dir * 22} 189`} stroke={C_BODY} strokeWidth={4} />
      <circle cx={x + dir * 11} cy={176} r={2.6} fill={B.muted} />
      <path d={`M${x + dir * 11} 198 L${x + dir * 19} 196`} stroke={B.muted} strokeWidth={2.2} strokeLinecap="round" />
    </g>
  );
}

function Txt({ l, size = F - 1, fill = B.muted, weight = 500 }: { l: Label; size?: number; fill?: string; weight?: number }) {
  return (
    <text x={l.x} y={l.y} textAnchor={l.anchor ?? "middle"} fontSize={size} fontWeight={weight} fill={fill} fontFamily={FONT} paintOrder="stroke" stroke={HALO} strokeWidth={6} strokeLinejoin="round">
      {l.t}
    </text>
  );
}

function Chip({ x, y, w, h, label, on, onToggle }: { x: number; y: number; w: number; h: number; label: string; on: boolean; onToggle: () => void }) {
  const act = (e: MouseEvent | KeyboardEvent) => {
    e.stopPropagation();
    onToggle();
  };
  const cy = y + h / 2;
  return (
    <g
      className="jg-btn"
      role="button"
      tabIndex={0}
      aria-pressed={on}
      aria-label={label}
      onClick={act}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          act(e);
        }
      }}
    >
      <rect x={x} y={y} width={w} height={h} rx={14} fill={on ? B.accent : "#ffffff"} fillOpacity={on ? 0.14 : 0.04} stroke={on ? B.accent : B.line} strokeWidth={1.6} />
      <rect x={x + 13} y={cy - 11} width={22} height={22} rx={6} fill={on ? B.accent : "none"} stroke={on ? B.accent : B.muted} strokeWidth={2} />
      {on && <path d={`M${x + 18} ${cy} l4.5 5 l8.5 -10`} stroke={HALO} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
      <text x={x + 46} y={cy + 7.5} fontSize={F - 1} fontWeight={on ? 700 : 500} fill={B.text} fontFamily={FONT} pointerEvents="none">
        {label}
      </text>
    </g>
  );
}

/** Kropelka śliny z drobnoustrojem w środku. */
function Droplet({ x, y, opacity }: { x: number; y: number; opacity: number }) {
  return <circle cx={x} cy={y} r={13} fill="rgba(111,205,230,0.12)" stroke={C_DROP} strokeWidth={1.4} opacity={opacity} />;
}

function Tick({ x, y, opacity = 1 }: { x: number; y: number; opacity?: number }) {
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} opacity={opacity}>
      <g stroke={C_TICK} strokeWidth={1.8} strokeLinecap="round">
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <path d={`M-4 ${sd * 3} l-5 ${sd * 5}`} />
            <path d={`M-1 ${sd * 4} l-2 ${sd * 7}`} />
            <path d={`M2 ${sd * 4} l2 ${sd * 7}`} />
            <path d={`M5 ${sd * 3} l5 ${sd * 5}`} />
          </g>
        ))}
      </g>
      <ellipse cx={-1} cy={0} rx={9} ry={6.5} fill={C_TICK} stroke="#6f4f40" strokeWidth={1.2} />
      <circle cx={9} cy={0} r={3.2} fill="#6f4f40" />
    </g>
  );
}

/* ───────────────────────── scena ───────────────────────── */

export default function DrogiZakazenia() {
  const uid = useId().replace(/:/g, "");
  const scene = useScene();
  const { ref, W } = useSceneWidth<SVGSVGElement>();
  const visible = useNaEkranie(ref);
  const rawRoute = String(useSceneValue("droga", "kropelkowa"));
  const route = buildRoute(rawRoute, W);
  const xs = Math.round(W * 0.17);
  const xm = Math.round(W * 0.5);
  const xp = Math.round(W * 0.83);

  // ochrona: lokalny stan ucznia, który wraca do ustawień kroku przy każdym kroku i każdej zmianie drogi
  const stepSel = JSON.stringify(scene.state.ochrona ?? []);
  const known = new Set(route.prots.map((p) => p.id));
  const [selList, setSel] = useStanKroku(`${scene.step}|${route.id}|${stepSel}`, () => parseSel(scene.state.ochrona).filter((id) => known.has(id)));
  const sel = new Set(selList);
  const toggle = (id: string) => setSel(sel.has(id) ? selList.filter((q) => q !== id) : [...selList, id]);

  const [replay, setReplay] = useState(0);
  const motion = scene.motion > 0;
  const player = usePlayer(`${route.id}|${[...sel].sort().join(",")}|${scene.step}|${W}|${replay}`, DUR, motion, visible);
  const t = player.t;

  const dis = (id: string) => route.diseases.find((d) => d.id === id)!;
  const stops = new Map(route.diseases.map((d) => [d.id, firstStop(route, d, sel)]));
  const has = (id: string) => sel.has(id);

  /* ── kleszcz (droga wektorowa) ── */
  const tickStop = route.tick ? route.prots.filter((p) => p.tick && sel.has(p.id)).sort((a, b) => a.at - b.at)[0] ?? null : null;
  const tickLimit = tickStop ? tickStop.at : 1;
  const tickP = Math.min(clamp(t / TT_TICK, 0, 1), tickLimit);
  const tickStopT = tickLimit * TT_TICK;
  const tickArrived = route.tick && !tickStop && t >= TT_TICK;
  const T_REMOVE = TT_TICK + 0.9;
  const removing = route.tick && !tickStop && has("usuniecie") && t >= T_REMOVE - 0.35;
  const liftU = route.tick && !tickStop && has("usuniecie") ? clamp((t - T_REMOVE) / 0.6, 0, 1) : 0;
  const tickBase = at(route.lanes[0]!.path, tickP);
  const tickPos: Pt = [tickBase[0] - 38 * liftU, tickBase[1] - 48 * liftU];
  const tickOpacity = tickStop?.fate === "znika" ? 1 - clamp((t - tickStopT - 0.4) / 0.6, 0, 1) : 1;

  /* ── położenie każdego drobnoustroju ── */
  const sprites = route.microbes.map((m, i) => {
    const d = dis(m.d);
    const lane = route.lanes[d.lane]!;
    const stop = stops.get(d.id) ?? null;
    if (route.tick) {
      // drobnoustroje jadą w kleszczu; po dotarciu kleszcza do skóry te niezatrzymane przechodzą do skóry
      const onTick: Pt = [tickPos[0] + m.off, tickPos[1] - 2];
      if (!tickArrived || stop?.tick || stop?.inTick) {
        const doneT = stop?.tick ? tickStopT : TT_TICK + 1.5;
        return { i, d, x: onTick[0], y: onTick[1], dead: false, opacity: stop?.tick && stop.fate === "znika" ? tickOpacity : 1, doneT, droplet: false };
      }
      const t0 = TT_TICK + 0.25 + m.delay;
      const u = clamp((t - t0) / 0.45, 0, 1);
      const inside: Pt = [lane.gate[0] + 10 + m.off * 0.6, lane.gate[1] + 6 + m.off * 0.4];
      const dead = stop?.fate === "martwy" && u >= 1 && t >= t0 + 0.75;
      return { i, d, x: lerp(onTick[0], inside[0], u), y: lerp(onTick[1], inside[1], u), dead, opacity: 1, doneT: t0 + 0.9, droplet: false };
    }
    const path = stop?.reroute ? mkPath(stop.reroute) : lane.path;
    const limit = stop ? (stop.reroute ? 1 : stop.at) : 1;
    const p = clamp((t - m.delay) / TT, 0, 1);
    const pe = Math.min(p, limit);
    const [px, py] = at(path, pe);
    const arriveT = m.delay + limit * TT + (limit === 0 ? 0.8 : 0);
    const arrived = t >= arriveT;
    const spread = Math.sin(Math.PI * clamp(pe, 0, 1)) * m.off;
    const dead = !!stop && stop.fate === "martwy" && arrived && t >= arriveT + (limit >= 1 ? 0.35 : 0);
    const gone = !!stop && stop.fate === "znika" && arrived ? 1 - clamp((t - arriveT) / 0.5, 0, 1) : 1;
    return { i, d, x: px, y: py + spread, dead, opacity: gone, doneT: arriveT + 0.4, droplet: route.id === "kropelkowa" };
  });

  /* ── wynik dla każdej choroby ── */
  const results = route.diseases.map((d) => {
    const stop = stops.get(d.id) ?? null;
    const doneT = Math.max(...sprites.filter((s) => s.d.id === d.id).map((s) => s.doneT));
    const done = t >= doneT;
    const lane = route.lanes[d.lane]!;
    return { d, stop, done, text: stop ? stop.effect : `zakażenie ${lane.gateOf}` };
  });
  const infected = results.filter((r) => !r.stop && r.done);
  const vaccinated = route.prots.some((p) => p.id.startsWith("szczepienie") && sel.has(p.id));

  /* ── przycisk ── */
  const label = player.running ? "pauza" : player.paused ? "dalej" : t <= 0 ? "puść" : "powtórz";
  const onButton = () => (player.running || player.paused ? player.toggle() : setReplay((n) => n + 1));

  /* ── układ dolnej części ── */
  const cw = (W - 44) / 2;
  const chipY = (k: number) => 484 + Math.floor(k / 2) * 54;
  const chipX = (k: number) => 16 + (k % 2) * (cw + 12);
  const firstMicrobe = route.lanes[0]!.path.pts[0]!;
  const gate0 = route.lanes[0]!.gate;
  // przeciwciała rysujemy przy wrotach choroby, przed którą chroni włączona szczepionka
  const vaccine = route.prots.find((p) => p.id.startsWith("szczepienie") && sel.has(p.id));
  const vacGate = vaccine?.only ? route.lanes[dis(vaccine.only[0]!).lane]!.gate : gate0;
  // wspólne wrota kilku torów (pokarmowa: usta) rysujemy raz
  const gates = route.lanes
    .map((ln, k) => ({ pt: ln.gate, lanes: route.lanes.map((o, j) => (Math.hypot(o.gate[0] - ln.gate[0], o.gate[1] - ln.gate[1]) < 8 ? j : -1)).filter((j) => j >= 0), k }))
    .filter((g) => g.lanes[0] === g.k);

  const describe = `${route.title} (${route.examples}). Łańcuch zakażenia: źródło, droga, podatna osoba. Włączona ochrona: ${
    selList.length ? route.prots.filter((p) => sel.has(p.id)).map((p) => p.label).join(", ") : "brak"
  }. ${results.map((r) => `${r.d.name}: ${r.text}`).join(". ")}.`;

  return (
    <SvgStage ref={ref} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={describe}>
      <defs>
        <style>{STYL_GUZIKA}</style>
        <marker id={`${uid}-air`} viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M1 1 L8 5 L1 9" fill="none" stroke={B.accent} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>

      {/* nagłówek: droga i przykłady chorób */}
      <text x={16} y={40} fontSize={F + 3} fontWeight={700} fill={B.text} fontFamily={FONT}>
        {route.title}
      </text>
      <text x={16} y={74} fontSize={F - 1} fill={B.muted} fontFamily={FONT}>
        {route.examples}
      </text>
      {motion && <Guzik x={W - 156} y={10} w={140} h={44} label={label} opis={label === "puść" ? "Puść drobnoustroje" : label} onClick={onButton} fs={F - 1} />}

      {/* ogniwa łańcucha */}
      <g fontFamily={FONT} fontSize={F - 1} fontWeight={600} fill={B.dim} textAnchor="middle">
        <text x={xs} y={112}>1. źródło</text>
        <text x={xm} y={112}>2. droga</text>
        <text x={Math.min(xp, W - 100)} y={112}>3. podatna osoba</text>
      </g>
      <line x1={16} x2={W - 16} y1={FLOOR + 1} y2={FLOOR + 1} stroke={B.line} strokeWidth={1.5} />

      {/* ── 1. źródło ── */}
      <SvgPart id="zrodlo" anchor={[Math.max(28, xs - 56), 146]}>
        {route.source && <Figure x={xs} dir={1} edge={C_GERM} spots={route.id === "kontaktowa"} />}
        {route.id === "krew" && <path d={`M${xs + 36} 254 q-5 8 0 11 q5 -3 0 -11 Z`} fill={C_BLOOD} />}
        {route.id === "kropelkowa" && (
          <g stroke={B.muted} strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.8}>
            <path d={`M${xs + 30} 206 q5 4 9 2`} />
          </g>
        )}
        {route.id === "pokarmowa" && (
          <g>
            {/* patelnia z surowym mięsem i jajkiem */}
            <path d={`M${xs - 44} 226 H${xs + 40} Q${xs + 38} 240 ${xs + 24} 240 H${xs - 28} Q${xs - 42} 240 ${xs - 44} 226 Z`} fill="#3a3854" stroke={C_EDGE} strokeWidth={2} />
            <path d={`M${xs - 44} 230 H${xs - 74}`} stroke={C_EDGE} strokeWidth={6} strokeLinecap="round" />
            <ellipse cx={xs - 12} cy={214} rx={20} ry={11} fill={C_MEAT} />
            <path d={`M${xs + 4} 208 L${xs + 14} 202`} stroke="#efe9dc" strokeWidth={5} strokeLinecap="round" />
            <ellipse cx={xs + 24} cy={214} rx={9} ry={11.5} fill="#efe9dc" />
            {/* brudna dłoń */}
            <path
              d={`M${xs - 20} 336 V306 q0 -6 5 -6 q5 0 5 6 V300 q0 -6 5 -6 q5 0 5 6 V302 q0 -6 5 -6 q5 0 5 6 V310 q0 -5 5 -5 q5 0 5 5 V328 q0 12 -14 14 H${xs - 8} q-12 0 -12 -6 Z`}
              fill={C_BODY}
              stroke={C_EDGE}
              strokeWidth={2}
            />
            <path d={`M${xs - 20} 322 q-12 -6 -14 -16`} stroke={C_EDGE} strokeWidth={2} fill="none" strokeLinecap="round" />
          </g>
        )}
        {route.id === "kontaktowa" && (
          <g>
            <path d={`M${xs + 44} ${FLOOR} q8 -26 30 -26 q22 0 30 26 Z`} fill="#4a3d3a" stroke="#6a5550" strokeWidth={1.5} />
            <g fill="#6a5550">
              <circle cx={xs + 62} cy={FLOOR - 8} r={2} />
              <circle cx={xs + 84} cy={FLOOR - 14} r={2.2} />
              <circle cx={xs + 92} cy={FLOOR - 5} r={1.8} />
            </g>
          </g>
        )}
        {route.id === "wektorowa" && (
          <g>
            {/* zakażone zwierzę (mysz) */}
            <path d={`M${xs - 26} ${FLOOR - 6} q-22 2 -30 -12`} stroke="#8d8aa6" strokeWidth={2.4} fill="none" strokeLinecap="round" />
            <ellipse cx={xs} cy={FLOOR - 14} rx={27} ry={14} fill="#8d8aa6" />
            <circle cx={xs + 26} cy={FLOOR - 20} r={10} fill="#8d8aa6" />
            <circle cx={xs + 22} cy={FLOOR - 32} r={6.5} fill="#a9a6c0" />
            <circle cx={xs + 31} cy={FLOOR - 22} r={1.8} fill={HALO} />
            <g fill={C_GERM} opacity={0.8}>
              <circle cx={xs - 8} cy={FLOOR - 18} r={2.4} />
              <circle cx={xs + 6} cy={FLOOR - 10} r={2.4} />
              <circle cx={xs - 14} cy={FLOOR - 8} r={2} />
            </g>
          </g>
        )}
        {/* ochrona u źródła */}
        {route.id === "kropelkowa" && has("izolacja") && (
          <path d={`M${xs - 64} ${FLOOR} V160 L${xs} 126 L${xs + 64} 160 V${FLOOR}`} fill={B.accent} fillOpacity={0.05} stroke={B.accent} strokeWidth={3} strokeLinejoin="round" />
        )}
        {route.id === "kropelkowa" && has("maseczka") && (
          <g>
            <path d={`M${xs + 4} 188 L${xs - 20} 180`} stroke={B.accent} strokeWidth={2} />
            <rect x={xs + 2} y={184} width={32} height={22} rx={7} fill="#dfe7f5" stroke={B.accent} strokeWidth={2.4} />
          </g>
        )}
        {route.id === "pokarmowa" && has("gotowanie") && (
          <g stroke={B.accent} strokeWidth={2.6} fill="none" strokeLinecap="round">
            {[-22, 0, 22].map((dx) => (
              <path key={dx} d={`M${xs + dx} 272 q-6 -6 0 -12 q6 -6 0 -12`} />
            ))}
          </g>
        )}
        {route.id === "pokarmowa" && has("mycie-rak") && (
          <g fill="none" stroke={B.accent} strokeWidth={2}>
            <circle cx={xs + 24} cy={300} r={7} />
            <circle cx={xs + 32} cy={318} r={5} />
            <circle cx={xs - 30} cy={300} r={6} />
            <circle cx={xs + 20} cy={334} r={8} />
            <circle cx={xs - 26} cy={330} r={4.5} />
          </g>
        )}
        {route.labels
          .filter((l) => l.x < (xs + xm) / 2 + 20)
          .map((l, k) => (
            <Txt key={k} l={l} />
          ))}
      </SvgPart>

      {/* ── 2. droga ── */}
      <SvgPart id="przenoszenie" anchor={[xm + 56, 140]}>
        {route.lanes.map((ln, k) => (
          <path key={k} d={pathD(ln.path.pts)} fill="none" stroke={B.muted} strokeWidth={1.6} strokeDasharray="2 7" strokeLinecap="round" opacity={0.6} />
        ))}
        {route.id === "kropelkowa" && (
          <g>
            {/* okno */}
            <rect x={xm - 30} y={124} width={60} height={40} rx={4} fill="#151329" stroke={C_EDGE} strokeWidth={2} />
            {has("wietrzenie") ? (
              <g>
                <path d={`M${xm - 30} 124 L${xm - 6} 118 V158 L${xm - 30} 164 Z`} fill="#1f1d38" stroke={C_EDGE} strokeWidth={2} />
                <g stroke={B.accent} strokeWidth={2.6} fill="none" strokeLinecap="round" markerEnd={`url(#${uid}-air)`}>
                  <path d={`M${xm + 44} 138 q22 12 26 40`} />
                  <path d={`M${xm + 44} 152 q14 10 14 30`} />
                </g>
              </g>
            ) : (
              <line x1={xm} x2={xm} y1={124} y2={164} stroke={C_EDGE} strokeWidth={2} />
            )}
          </g>
        )}
        {route.id === "kontaktowa" && <ellipse cx={xm} cy={FLOOR - 1} rx={70} ry={6} fill="rgba(111,205,230,0.16)" stroke="rgba(111,205,230,0.4)" strokeWidth={1.2} />}
        {route.id === "krew" && (
          <g>
            {/* strzykawka z cudzą krwią */}
            <rect x={xm - 64} y={232} width={18} height={12} rx={2} fill={C_BODY} stroke={has("sterylne") ? B.accent : C_EDGE} strokeWidth={2} />
            <rect x={xm - 46} y={226} width={76} height={24} rx={4} fill="#1d1b33" stroke={has("sterylne") ? B.accent : B.muted} strokeWidth={2} />
            {!has("sterylne") && <rect x={xm - 2} y={230} width={30} height={16} rx={2} fill={C_BLOOD} opacity={0.55} />}
            <path d={`M${xm + 30} 238 H${xm + 68}`} stroke={has("sterylne") ? B.accent : B.muted} strokeWidth={2.4} strokeLinecap="round" />
            <Txt l={{ x: xm, y: 210, t: has("sterylne") ? "sterylna, jednorazowa igła" : "cudza, niesterylna igła" }} fill={has("sterylne") ? B.accent : B.muted} />
          </g>
        )}
        {route.id === "wektorowa" && (
          <g stroke={B.mint} strokeWidth={2} strokeLinecap="round" opacity={0.45} fill="none">
            {Array.from({ length: Math.floor((W - 40) / 34) }, (_, k) => {
              const gx = 24 + k * 34;
              return <path key={k} d={`M${gx} ${FLOOR} l-4 -12 M${gx} ${FLOOR} l1 -15 M${gx} ${FLOOR} l6 -11`} />;
            })}
          </g>
        )}
        {route.id === "wektorowa" && has("repelent") && (
          <g fill={B.accent} opacity={0.1}>
            <circle cx={xp - 4} cy={330} r={52} />
            <circle cx={xp - 30} cy={358} r={34} />
            <circle cx={xp + 24} cy={360} r={30} />
          </g>
        )}
        {route.labels
          .filter((l) => l.x >= (xs + xm) / 2 + 20)
          .map((l, k) => (
            <Txt key={k} l={l} />
          ))}
      </SvgPart>

      {/* ── 3. podatna osoba ── */}
      <SvgPart id="osoba" anchor={[Math.min(W - 26, xp + 46), 240]}>
        <Figure x={xp} dir={-1} edge={vaccinated ? C_CELL : C_EDGE} />
        {route.id === "kontaktowa" && <path d={`M${xp - 14} 334 l9 4`} stroke={C_BLOOD} strokeWidth={3} strokeLinecap="round" />}
        {route.id === "kontaktowa" && has("klapki") && (
          <g fill="#3d5a4c" stroke={B.accent} strokeWidth={2}>
            <rect x={xp - 30} y={FLOOR - 2} width={26} height={6} rx={3} />
            <rect x={xp - 12} y={FLOOR - 2} width={26} height={6} rx={3} />
          </g>
        )}
        {route.id === "kontaktowa" && has("odkazanie") && (
          <g>
            <rect x={xp - 22} y={327} width={22} height={16} rx={4} fill="#dfe7f5" stroke={B.accent} strokeWidth={2} />
            <path d={`M${xp - 11} 331 v8 M${xp - 15} 335 h8`} stroke={B.accent} strokeWidth={2.4} strokeLinecap="round" />
          </g>
        )}
        {route.id === "wektorowa" && has("nogawki") && (
          <g fill="#34324f" stroke={B.accent} strokeWidth={2}>
            <rect x={xp - 18} y={290} width={17} height={FLOOR - 296} rx={5} />
            <rect x={xp + 1} y={290} width={17} height={FLOOR - 296} rx={5} />
          </g>
        )}
        {vaccinated &&
          [
            [-30, -24, -20],
            [-42, 4, 200],
            [-24, 26, 150],
          ].map(([dx, dy, rot], k) => <Antibody key={k} x={vacGate[0] + dx!} y={vacGate[1] + dy!} s={1.1} rot={rot} color={C_AB} />)}
      </SvgPart>

      {/* ── wrota zakażenia ── */}
      <SvgPart id="wrota" anchor={[gate0[0] - 4, gate0[1] - 30]}>
        {gates.map((g) => {
          const hit = infected.some((r) => g.lanes.includes(r.d.lane));
          return <circle key={g.k} cx={g.pt[0]} cy={g.pt[1]} r={13} fill={hit ? C_GERM : "none"} fillOpacity={0.25} stroke={hit ? C_GERM : B.text} strokeWidth={2} strokeDasharray={hit ? undefined : "4 4"} />;
        })}
        {route.gateLabels.map((l, k) => (
          <Txt key={k} l={l} fill={B.text} weight={600} />
        ))}
      </SvgPart>

      {/* ── drobnoustroje ── */}
      <SvgPart id="drobnoustroje" anchor={[firstMicrobe[0] + 14, firstMicrobe[1] - 34]}>
        {route.tick && (
          <g>
            {removing && (
              <g stroke={B.accent} strokeWidth={3} strokeLinecap="round" fill="none">
                <path d={`M${tickPos[0] - 34} ${tickPos[1] - 44} L${tickPos[0] - 2} ${tickPos[1] - 6} M${tickPos[0] - 42} ${tickPos[1] - 34} L${tickPos[0] - 6} ${tickPos[1] - 2}`} />
              </g>
            )}
            <Tick x={tickPos[0]} y={tickPos[1]} opacity={tickOpacity} />
          </g>
        )}
        {sprites.map((s) => (
          <g key={s.i}>
            {s.droplet && <Droplet x={s.x} y={s.y} opacity={s.opacity} />}
            <Microbe x={s.x} y={s.y} kind={s.d.kind} dead={s.dead} s={route.tick ? 0.62 : s.droplet ? 0.8 : 1} opacity={s.opacity} />
          </g>
        ))}
      </SvgPart>

      {/* ── wynik ── */}
      <g fontFamily={FONT} fontSize={F - 1}>
        {results.map((r, k) => {
          const y = 436 + k * 30;
          const color = !r.done ? B.muted : r.stop ? B.accent : C_GERM;
          return (
            <g key={r.d.id}>
              <Microbe x={28} y={y - 7} kind={r.d.kind} s={0.8} />
              <text x={48} y={y} fill={B.text}>
                <tspan fontWeight={700}>{r.d.name}: </tspan>
                <tspan fill={color} fontWeight={r.done ? 700 : 500}>
                  {r.done ? r.text : "…"}
                </tspan>
              </text>
            </g>
          );
        })}
      </g>

      {/* ── ochrona: przyciski ── */}
      <SvgPart id="ochrona" anchor={[W - 30, 452]}>
        {route.prots.map((p, k) => (
          <Chip key={p.id} x={chipX(k)} y={chipY(k)} w={cw} h={46} label={p.label} on={sel.has(p.id)} onToggle={() => toggle(p.id)} />
        ))}
      </SvgPart>
    </SvgStage>
  );
}
