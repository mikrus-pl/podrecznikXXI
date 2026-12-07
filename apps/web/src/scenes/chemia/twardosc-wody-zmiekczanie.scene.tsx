// zespół: c3a
/**
 * Twardość wody i jej usuwanie na poziomie jonów (SVG, bez three.js) – chemia LO kl. 3 (rozszerzona), lekcja
 * `krzemionka-szklo-skaly-wapienne-i-twardosc-wody`.
 *
 * Zlewka z wodą, w której pływają jony. Woda (`woda`) jak w Przykładzie 2 z lekcji: Ca(HCO₃)₂ i CaSO₄ w stosunku
 * 2,5 : 1,5 (jedna kropka = 0,5 mmol/dm³) – 5 jonów Ca²⁺ z 10 jonami HCO₃⁻ (twardość przemijająca) i 3 jony Ca²⁺
 * z 3 jonami SO₄²⁻ (twardość trwała); można też wybrać tylko jedną z nich. Metoda (`metoda`) – po każdej zmianie
 * ok. 2,6 s przebiegu, potem obraz stoi:
 * - gotowanie: 2 HCO₃⁻ → CO₃²⁻ + H₂O + CO₂↑ – każdy jon Ca²⁺, przy którym są dwa HCO₃⁻, wypada jako CaCO₃,
 *   CO₂ ucieka; jony Ca²⁺ „od” SO₄²⁻ zostają (bez HCO₃⁻ nie powstaje CO₃²⁻),
 * - mleko wapienne Ca(OH)₂ w ilości stechiometrycznej (jeden Ca(OH)₂ na jeden Ca(HCO₃)₂): OH⁻ zamienia HCO₃⁻
 *   w CO₃²⁻, a wytrąca się także dodany wapń – 2 CaCO₃ na każdy Ca(HCO₃)₂; przy samej twardości trwałej dawka = 0,
 * - soda Na₂CO₃ (jeden CO₃²⁻ na każdy Ca²⁺): wytrąca cały wapń niezależnie od anionu, w roztworze zostają Na⁺,
 * - kationit sodowy Na₂R (złoże na dnie): każdy Ca²⁺ zostaje w złożu, w zamian wychodzą 2 Na⁺.
 * U góry liczba jonów Ca²⁺ w roztworze przed i po, z prawej legenda i podział na twardość przemijającą (Ca²⁺,
 * dla których są HCO₃⁻) i trwałą (reszta). Pod spodem wniosek i równanie z lekcji. Rozmieszczenie jonów umowne.
 *
 * Elementy (id → YAML `parts`): "zlewka", "legenda", "twardosc", "rownanie".
 * Stan (`controls` / `state` / `params`):
 *   woda   ("obie") – "przemijajaca" | "trwala" | "obie",
 *   metoda ("brak") – "brak" | "gotowanie" | "wapno" | "soda" | "kationit".
 */
import type { ReactElement } from "react";
import { SvgPart, SvgStage, seeded, smooth, useScene, useSceneValue } from "../kit";
import { useRun } from "../fizyka/rozpad-jadra-wspolne";
import { Babelek } from "./ogniwo-volty-i-daniella-wspolne";
import { Plomien } from "./gazy-powietrza-lab-wspolne";
import { Rownanie, Zdanie } from "./skala-ph-i-zobojetnianie-wspolne";
import { Atom, C, FONT, Zlewka, clamp, kolorPierwiastka, lerp } from "./svg-wspolne";

const W = 480;
const H = 520;
const DUR = 2.6;

type Woda = "przemijajaca" | "trwala" | "obie";
type Metoda = "brak" | "gotowanie" | "wapno" | "soda" | "kationit";
type Typ = "Ca" | "HCO3" | "SO4" | "CO3" | "Na" | "OH";
type Kawalek = string | { w: string; kolor?: string };

const WYGLAD: Record<Typ, { fill: string; r: number; ladunek: number; wzor: string }> = {
  Ca: { fill: kolorPierwiastka("Ca"), r: 12, ladunek: 2, wzor: "Ca^2+" },
  HCO3: { fill: "#7f8fb0", r: 11, ladunek: -1, wzor: "HCO3^-" },
  SO4: { fill: "#f2c14e", r: 12, ladunek: -2, wzor: "SO4^2-" },
  CO3: { fill: "#e3e6ef", r: 11, ladunek: -2, wzor: "CO3^2-" },
  Na: { fill: kolorPierwiastka("Na"), r: 8, ladunek: 1, wzor: "Na^+" },
  OH: { fill: kolorPierwiastka("O"), r: 8, ladunek: -1, wzor: "OH^-" },
};

/* ───────────────────────── geometria ───────────────────────── */

const Z_X = 24;
const Z_Y = 70;
const Z_W = 290;
const Z_H = 322;
const LUSTRO = 112;
const DNO = Z_Y + Z_H;

/** 30 miejsc w roztworze (6 × 5), lekko przesuniętych – powtarzalnie. */
const MIEJSCA: [number, number][] = (() => {
  const rnd = seeded(7);
  const out: [number, number][] = [];
  for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) out.push([50 + c * 48 + (rnd() - 0.5) * 14, 138 + r * 45 + (rnd() - 0.5) * 12]);
  // przetasowanie, żeby jony jednego rodzaju nie stały w rzędzie
  for (let i = out.length - 1; i > 0; i--) {
    const k = Math.floor(rnd() * (i + 1));
    [out[i], out[k]] = [out[k]!, out[i]!];
  }
  return out;
})();

/** Komórki osadu CaCO₃ na dnie: najpierw dolny rząd. */
const OSAD: [number, number][] = Array.from({ length: 12 }, (_, k) => [48 + (k % 6) * 46, k < 6 ? DNO - 14 : DNO - 34]);
/** Ziarna złoża kationitu. */
const ZIARNA: [number, number][] = Array.from({ length: 8 }, (_, k) => [50 + k * 34, DNO - 20]);

/* ───────────────────────── model ───────────────────────── */

interface Czastka {
  typ: Typ;
  /** położenie przed i po */
  a: [number, number];
  b: [number, number];
  /** okno ruchu (s) */
  t0: number;
  t1: number;
  /** pojawia się (dodany odczynnik) / znika (osad, CO₂, H₂O) */
  rodzi?: boolean;
  koniec?: "osad" | "gaz" | "woda" | "zloze";
}

interface Model {
  czastki: Czastka[];
  osad: number;
  caPrzed: number;
  caPo: number;
  przemPrzed: number;
  przemPo: number;
  wiadomosc: Kawalek[];
  czesci?: string[];
  nad?: string;
  zloze: boolean;
  plomien: boolean;
}

function model(woda: Woda, metoda: Metoda): Model {
  const nP = woda === "trwala" ? 0 : 5; // Ca(HCO₃)₂
  const nT = woda === "przemijajaca" ? 0 : 3; // CaSO₄
  const nCa = nP + nT;
  let slot = 0;
  const wolne: [number, number][] = [];
  const nowy = () => MIEJSCA[slot++]!;
  // stan wyjściowy
  const ca: [number, number][] = [];
  const hco3: [number, number][] = [];
  const so4: [number, number][] = [];
  for (let i = 0; i < nP; i++) {
    ca.push(nowy());
    hco3.push(nowy(), nowy());
  }
  for (let j = 0; j < nT; j++) {
    ca.push(nowy());
    so4.push(nowy());
  }
  for (let k = slot; k < MIEJSCA.length; k++) wolne.push(MIEJSCA[k]!);

  const stoi = (typ: Typ, p: [number, number]): Czastka => ({ typ, a: p, b: p, t0: 0, t1: 0 });
  const cz: Czastka[] = [];
  const wynik = (caPo: number, przemPo: number, wiadomosc: Kawalek[], extra: Partial<Model> = {}): Model => ({
    czastki: cz,
    osad: 0,
    caPrzed: nCa,
    caPo,
    przemPrzed: nP,
    przemPo,
    wiadomosc,
    zloze: false,
    plomien: false,
    ...extra,
  });

  if (metoda === "brak") {
    ca.forEach((p) => cz.push(stoi("Ca", p)));
    hco3.forEach((p) => cz.push(stoi("HCO3", p)));
    so4.forEach((p) => cz.push(stoi("SO4", p)));
    return wynik(nCa, nP, ["wybierz metodę zmiękczania"]);
  }

  if (metoda === "gotowanie") {
    so4.forEach((p) => cz.push(stoi("SO4", p)));
    ca.forEach((p, i) => cz.push(i < nP ? { typ: "Ca", a: p, b: OSAD[i]!, t0: 0.7, t1: 2.3, koniec: "osad" } : stoi("Ca", p)));
    hco3.forEach((p, k) => {
      const i = Math.floor(k / 2);
      if (k % 2 === 0) cz.push({ typ: "HCO3", a: p, b: OSAD[i]!, t0: 0.7, t1: 2.3, koniec: "osad" });
      else cz.push({ typ: "HCO3", a: p, b: [p[0], LUSTRO - 40], t0: 0.5, t1: 2.0, koniec: "gaz" });
    });
    return wynik(
      nT,
      0,
      nP ? [{ w: "HCO3^-" }, " → ", { w: "CO3^2-" }, ", wytrąca się ", { w: "CaCO3" }] : ["bez ", { w: "HCO3^-" }, " nic się nie wytrąca"],
      {
        osad: nP,
        plomien: true,
        czesci: nP ? ["Ca(HCO3)2", "->", "CaCO3↓", "+", "H2O", "+", "CO2↑"] : undefined,
        nad: "T",
      },
    );
  }

  if (metoda === "wapno") {
    so4.forEach((p) => cz.push(stoi("SO4", p)));
    if (!nP) {
      ca.forEach((p) => cz.push(stoi("Ca", p)));
      return wynik(nCa, 0, ["bez ", { w: "HCO3^-" }, " wapno nie ma czego wytrącić"]);
    }
    ca.forEach((p, i) => cz.push(i < nP ? { typ: "Ca", a: p, b: OSAD[i]!, t0: 0.9, t1: 2.4, koniec: "osad" } : stoi("Ca", p)));
    // dodane Ca(OH)₂: nP × Ca²⁺ i 2nP × OH⁻ wpadają z góry
    for (let i = 0; i < nP; i++) cz.push({ typ: "Ca", a: [70 + i * 44, LUSTRO - 30], b: OSAD[nP + i]!, t0: 0.2, t1: 2.4, rodzi: true, koniec: "osad" });
    hco3.forEach((p, k) => {
      cz.push({ typ: "HCO3", a: p, b: OSAD[k]!, t0: 0.9, t1: 2.4, koniec: "osad" });
      cz.push({ typ: "OH", a: [60 + k * 22, LUSTRO - 30], b: p, t0: 0.1, t1: 0.9, rodzi: true, koniec: "woda" });
    });
    return wynik(nT, 0, [{ w: "OH^-" }, " zmienia ", { w: "HCO3^-" }, " w ", { w: "CO3^2-" }], {
      osad: 2 * nP,
      czesci: ["Ca(HCO3)2", "+", "Ca(OH)2", "->", "2 CaCO3↓", "+", "2 H2O"],
    });
  }

  if (metoda === "soda") {
    hco3.forEach((p) => cz.push(stoi("HCO3", p)));
    so4.forEach((p) => cz.push(stoi("SO4", p)));
    ca.forEach((p, i) => {
      cz.push({ typ: "Ca", a: p, b: OSAD[i]!, t0: 0.9, t1: 2.4, koniec: "osad" });
      cz.push({ typ: "CO3", a: [62 + i * 30, LUSTRO - 30], b: OSAD[i]!, t0: 0.2, t1: 2.4, rodzi: true, koniec: "osad" });
    });
    // Na⁺ zajmują miejsca po Ca²⁺ i wolne
    const dla = [...ca, ...wolne];
    for (let k = 0; k < 2 * nCa; k++) cz.push({ typ: "Na", a: [56 + k * 15, LUSTRO - 34], b: dla[k]!, t0: 0.2, t1: 2.0, rodzi: true });
    return wynik(0, 0, [{ w: "CO3^2-" }, " z sody wytrąca każdy ", { w: "Ca^2+" }], {
      osad: nCa,
      czesci: ["Ca^2+", "+", "CO3^2-", "->", "CaCO3↓"],
    });
  }

  // kationit
  hco3.forEach((p) => cz.push(stoi("HCO3", p)));
  so4.forEach((p) => cz.push(stoi("SO4", p)));
  ca.forEach((p, i) => cz.push({ typ: "Ca", a: p, b: ZIARNA[i]!, t0: 0.2, t1: 1.6, koniec: "zloze" }));
  const dla = [...ca, ...wolne];
  for (let k = 0; k < 2 * nCa; k++) {
    const z = ZIARNA[Math.floor(k / 2)]!;
    cz.push({ typ: "Na", a: [z[0] + (k % 2 ? 9 : -9), z[1] - 6], b: dla[k]!, t0: 1.2, t1: 2.6, rodzi: true });
  }
  // zanim kationit wymieni jony, Na⁺ siedzą w złożu – rysujemy je od początku
  return wynik(0, 0, ["złoże zatrzymuje ", { w: "Ca^2+" }, " i oddaje po 2 ", { w: "Na^+" }], {
    zloze: true,
    czesci: ["Na2R", "+", "Ca^2+", "->", "CaR", "+", "2 Na^+"],
  });
}

/* ───────────────────────── rysunki ───────────────────────── */

function Jonik({ x, y, typ, opacity = 1 }: { x: number; y: number; typ: Typ; opacity?: number }) {
  const g = WYGLAD[typ];
  if (typ === "Ca" || typ === "Na") return <Atom x={x} y={y} el={typ} r={g.r} ladunek={g.ladunek} podpis={false} opacity={opacity} />;
  const znak = `${Math.abs(g.ladunek) > 1 ? Math.abs(g.ladunek) : ""}${g.ladunek > 0 ? "+" : "−"}`;
  const rb = 7;
  return (
    <g opacity={opacity} pointerEvents="none">
      <circle cx={x} cy={y} r={g.r} fill={g.fill} stroke="rgba(255,255,255,0.35)" strokeWidth={1.2} />
      <circle cx={x + g.r * 0.78} cy={y - g.r * 0.78} r={rb} fill={C.ink} stroke={C.minus} strokeWidth={1.6} />
      <text x={x + g.r * 0.78} y={y - g.r * 0.78 + rb * 0.38} textAnchor="middle" fontSize={rb * (znak.length > 1 ? 0.95 : 1.15)} fontWeight={700} fill={C.minus} fontFamily={FONT}>
        {znak}
      </text>
    </g>
  );
}

function BlokOsadu({ x, y, opacity = 1 }: { x: number; y: number; opacity?: number }) {
  return <rect x={x - 20} y={y - 9} width={40} height={18} rx={5} fill={C.osad} stroke="rgba(255,255,255,0.5)" strokeWidth={1} opacity={opacity} pointerEvents="none" />;
}

/* ───────────────────────── scena ───────────────────────── */

export default function TwardoscWodyZmiekczanie() {
  const scene = useScene();
  const wRaw = String(useSceneValue<string>("woda", "obie"));
  const woda: Woda = wRaw === "przemijajaca" || wRaw === "trwala" ? wRaw : "obie";
  const mRaw = String(useSceneValue<string>("metoda", "brak"));
  const metoda: Metoda = mRaw === "gotowanie" || mRaw === "wapno" || mRaw === "soda" || mRaw === "kationit" ? mRaw : "brak";
  const t = useRun(`${woda}|${metoda}|${scene.step}`, DUR, scene.motion > 0);
  const m = model(woda, metoda);

  const czastki: ReactElement[] = [];
  const babelki: ReactElement[] = [];
  m.czastki.forEach((c, i) => {
    const q = c.t1 > c.t0 ? smooth(clamp((t - c.t0) / (c.t1 - c.t0), 0, 1)) : 0;
    let op = 1;
    if (c.rodzi) op = clamp((t - c.t0 + 0.25) / 0.3, 0, 1);
    if (c.koniec === "osad" || c.koniec === "woda") op *= 1 - clamp((q - 0.8) / 0.2, 0, 1);
    if (c.koniec === "gaz") {
      // HCO₃⁻ → CO₂: na początku drogi zamienia się w pęcherzyk
      const x = lerp(c.a[0], c.b[0], q);
      const y = lerp(c.a[1], c.b[1], q);
      if (q < 0.15) czastki.push(<Jonik key={i} x={x} y={y} typ="HCO3" opacity={1 - q / 0.15} />);
      else if (q < 1) babelki.push(<Babelek key={i} x={x} y={y} r={6} opacity={y < LUSTRO ? clamp((y - (LUSTRO - 40)) / 40, 0, 1) : 1} />);
      return;
    }
    if (op <= 0.01) return;
    const typ: Typ = c.typ === "HCO3" && c.koniec === "osad" && q > 0.05 ? "CO3" : c.typ;
    czastki.push(<Jonik key={i} x={lerp(c.a[0], c.b[0], q)} y={lerp(c.a[1], c.b[1], q)} typ={typ} opacity={op} />);
  });
  // osad pojawia się, gdy pary docierają na dno
  const qOsad = clamp((t - 2.0) / 0.5, 0, 1);
  const osad = Array.from({ length: m.osad }, (_, k) => <BlokOsadu key={k} x={OSAD[k]![0]} y={OSAD[k]![1]} opacity={qOsad} />);

  const caPo = Math.round(lerp(m.caPrzed, m.caPo, clamp((t - 1.6) / 0.9, 0, 1)));
  const trwPrzed = m.caPrzed - m.przemPrzed;
  const trwPo = m.caPo - m.przemPo;

  // legenda: rodzaje drobin, które widać w tej chwili albo po przemianie
  const typy = new Set<Typ>(m.czastki.map((c) => c.typ));
  if ((metoda === "wapno" || metoda === "gotowanie") && m.osad) typy.add("CO3");
  const legenda: Typ[] = (["Ca", "HCO3", "SO4", "CO3", "OH", "Na"] as Typ[]).filter((x) => typy.has(x));

  return (
    <SvgStage viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Zlewka z twardą wodą: jony wapnia, wodorowęglanowe i siarczanowe; wybrana metoda zmiękczania usuwa część albo wszystkie jony wapnia.">
      <Zdanie x={16} y={36} czesci={["jony ", { w: "Ca^2+" }, ` w roztworze: ${m.caPrzed}`, ...(metoda === "brak" ? [] : [{ w: ` → ${caPo}`, kolor: C.accent }])]} size={24} anchor="start" color={C.text} weight={600} />

      <SvgPart id="zlewka" anchor={[296, 92]}>
        <Zlewka x={Z_X} y={Z_Y} w={Z_W} h={Z_H} poziom={(DNO - LUSTRO) / (Z_H * 0.92)} podzialka={false} />
        {m.zloze &&
          ZIARNA.map(([x, y], k) => (
            <g key={k} pointerEvents="none">
              <circle cx={x} cy={y} r={15} fill="#4b3f78" stroke={C.violet} strokeWidth={1.6} />
              {/* Na⁺ w złożu przed wymianą */}
              {k < m.caPrzed && t < 1.2 && <Atom x={x} y={y - 2} el="Na" r={7} podpis={false} />}
            </g>
          ))}
        {osad}
        {czastki}
        {babelki}
        <rect x={Z_X} y={Z_Y} width={Z_W} height={Z_H} fill="transparent" />
      </SvgPart>
      {m.plomien && (
        <g pointerEvents="none">
          <Plomien x={Z_X + Z_W / 2 - 50} y={DNO + 40} s={0.8} />
          <Plomien x={Z_X + Z_W / 2 + 50} y={DNO + 40} s={0.8} />
        </g>
      )}

      <SvgPart id="legenda" anchor={[460, 82]}>
        <rect x={330} y={74} width={146} height={legenda.length * 34 + (m.osad || m.zloze ? 34 : 0) + 4} fill="transparent" />
        {legenda.map((typ, k) => (
          <g key={typ}>
            <Jonik x={346} y={94 + k * 34} typ={typ} />
            <Zdanie x={366} y={102 + k * 34} czesci={[{ w: WYGLAD[typ].wzor }]} size={22} anchor="start" />
          </g>
        ))}
        {m.zloze && (
          <g>
            <circle cx={346} cy={94 + legenda.length * 34} r={13} fill="#4b3f78" stroke={C.violet} strokeWidth={1.6} />
            <Zdanie x={366} y={102 + legenda.length * 34} czesci={["złoże"]} size={22} anchor="start" />
          </g>
        )}
        {m.osad > 0 && (
          <g opacity={qOsad}>
            <BlokOsadu x={350} y={94 + legenda.length * 34} />
            <Zdanie x={376} y={102 + legenda.length * 34} czesci={[{ w: "CaCO3" }, "↓"]} size={22} anchor="start" />
          </g>
        )}
      </SvgPart>

      <SvgPart id="twardosc" anchor={[460, 316]}>
        <rect x={330} y={300} width={146} height={130} fill="transparent" />
        <text x={340} y={326} fontSize={22} fontWeight={600} fill={C.muted} fontFamily={FONT} pointerEvents="none">
          przemijająca
        </text>
        <text x={340} y={354} fontSize={24} fontWeight={700} fill={C.text} fontFamily={FONT} pointerEvents="none">
          {metoda === "brak" ? `${m.przemPrzed}` : `${m.przemPrzed} → ${t > 2 ? m.przemPo : "…"}`}
        </text>
        <text x={340} y={392} fontSize={22} fontWeight={600} fill={C.muted} fontFamily={FONT} pointerEvents="none">
          trwała
        </text>
        <text x={340} y={420} fontSize={24} fontWeight={700} fill={C.text} fontFamily={FONT} pointerEvents="none">
          {metoda === "brak" ? `${trwPrzed}` : `${trwPrzed} → ${t > 2 ? trwPo : "…"}`}
        </text>
      </SvgPart>

      <Zdanie x={W / 2} y={DNO + 76} czesci={m.wiadomosc} size={22} color={metoda === "brak" ? C.muted : C.text} weight={600} />
      {m.czesci && (
        <SvgPart id="rownanie" anchor={[22, 500]}>
          <Rownanie x={W / 2} y={506} czesci={m.czesci.map((c) => (/[↑↓]$/.test(c) ? `${c} ` : c))} nad={m.nad} size={23} maxW={W - 24} />
        </SvgPart>
      )}
    </SvgStage>
  );
}
