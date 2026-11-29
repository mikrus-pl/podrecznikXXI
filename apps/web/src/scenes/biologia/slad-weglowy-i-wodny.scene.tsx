/**
 * Ślad węglowy i wodny jednego dnia (2D, SVG).
 *
 * Uczeń wybiera pod sceną kilka codziennych nawyków z lekcji: dojazd (10 km), obiad (jedna porcja), mycie,
 * prąd (komputer/konsola) i ewentualny zakup nowej rzeczy. Każdy wiersz pokazuje dwa paski – ślad węglowy
 * (kg CO₂e, żółty) i ślad wodny (litry, niebieski) – z wartościami **dokładnie z tabeli przeliczników w lekcji**
 * (porcja 200 g, ser 100 g; prąd: 1 kWh ≈ 5 godzin komputera z monitorem). Woda z mycia to woda bezpośrednia
 * (pełny pasek), reszta to woda ukryta (pasek kreskowany). Na dole: suma dnia, podział wody na bezpośrednią
 * i ukrytą oraz różnica po ostatniej zmianie (scena nie ocenia wyborów – tylko liczy).
 * Skala pasków: węgiel do 7 kg, woda do 3000 l; dżinsy (28 kg, 7500 l) nie mieszczą się – pasek jest przerwany.
 * Scena liczy jeden dzień, a nie tydzień – nie podaje wyników zadań z lekcji (tam są tygodnie i mnożenie).
 *
 * Elementy (id → YAML `parts`): "transport", "obiad", "mycie", "prad", "zakupy", "razem", "woda-ukryta".
 * Stan (`controls` / `state` / `params`):
 *   transport ("autobus")  – "auto" | "autobus" | "rower",
 *   obiad     ("drob")     – "wolowina" | "drob" | "ser" | "straczki" | "pieczywo" | "warzywa",
 *   mycie     ("prysznic") – "prysznic" | "wanna",
 *   prad      (1)          – 0 | 1 | 2 (kWh),
 *   zakupy    ("nic")      – "nic" | "koszulka" | "dzinsy",
 *   kategorie ("transport,obiad,mycie,prad,zakupy") – które wiersze pokazać (np. w powtórce bez obiadu).
 */
import { useId, useState } from "react";
import { SvgPart, SvgStage, useSceneValue } from "../kit";
import { B } from "./svg-wspolne";
import { Napis } from "./kosc-laboratorium-wspolne";

interface Opcja {
  nazwa: string;
  c: number; // kg CO₂e
  w: number; // litry
  sladowy?: boolean; // ślad wodny „śladowy” (z tabeli) – liczymy jako 0
}

type Kat = "transport" | "obiad" | "mycie" | "prad" | "zakupy";

const TABELA: Record<Kat, { etykieta: string; opcje: Record<string, Opcja>; domyslna: string }> = {
  transport: {
    etykieta: "Dojazd 10 km",
    domyslna: "autobus",
    opcje: {
      auto: { nazwa: "samochód (1 osoba)", c: 1.8, w: 0, sladowy: true },
      autobus: { nazwa: "autobus lub pociąg", c: 0.5, w: 0, sladowy: true },
      rower: { nazwa: "rower lub pieszo", c: 0, w: 0 },
    },
  },
  obiad: {
    etykieta: "Obiad",
    domyslna: "drob",
    opcje: {
      wolowina: { nazwa: "wołowina, 200 g", c: 6.0, w: 3000 },
      drob: { nazwa: "drób, 200 g", c: 1.2, w: 860 },
      ser: { nazwa: "ser żółty, 100 g", c: 1.2, w: 500 },
      straczki: { nazwa: "fasola, soczewica, 200 g", c: 0.3, w: 400 },
      pieczywo: { nazwa: "pieczywo, 200 g", c: 0.24, w: 320 },
      warzywa: { nazwa: "warzywa i owoce, 200 g", c: 0.1, w: 100 },
    },
  },
  mycie: {
    etykieta: "Mycie",
    domyslna: "prysznic",
    opcje: {
      prysznic: { nazwa: "prysznic 5 minut", c: 0.3, w: 50 },
      wanna: { nazwa: "kąpiel w pełnej wannie", c: 0.9, w: 160 },
    },
  },
  prad: {
    etykieta: "Komputer",
    domyslna: "1",
    opcje: {
      "0": { nazwa: "wyłączony", c: 0, w: 0 },
      "1": { nazwa: "ok. 5 godzin (1 kWh)", c: 0.7, w: 20 },
      "2": { nazwa: "ok. 10 godzin (2 kWh)", c: 1.4, w: 40 },
    },
  },
  zakupy: {
    etykieta: "Zakup",
    domyslna: "nic",
    opcje: {
      nic: { nazwa: "nic nowego", c: 0, w: 0 },
      koszulka: { nazwa: "nowa koszulka bawełniana", c: 7.0, w: 2700 },
      dzinsy: { nazwa: "nowe dżinsy", c: 28.0, w: 7500 },
    },
  },
};
const KOLEJNOSC: Kat[] = ["transport", "obiad", "mycie", "prad", "zakupy"];

const W = 600;
const H = 600;
const MAX_C = 7;
const MAX_W = 3000;
const BAR = 186; // pełna długość paska (wartość max skali)
const COL_C = 16;
const COL_W = 314;
const KOL = { c: B.sun, w: B.cyan };

/** liczba po polsku: do dwóch miejsc po przecinku, co najmniej jedno (6,0; 0,24), zero bez przecinka */
function kg(v: number) {
  if (Math.abs(v) < 1e-9) return "0";
  let s = Math.abs(v).toFixed(2);
  if (s.endsWith("0")) s = s.slice(0, -1);
  return (v < 0 ? "−" : "") + s.replace(".", ",");
}
function litry(v: number) {
  const r = Math.round(Math.abs(v));
  const s = r >= 10000 ? String(r).replace(/\B(?=(\d{3})+(?!\d))/g, " ") : String(r);
  return (v < 0 ? "−" : "") + s;
}

function Pasek({ x, y, v, max, kolor, wzor, tekst }: { x: number; y: number; v: number; max: number; kolor: string; wzor?: string; tekst: string }) {
  const przerwany = v > max * 1.001;
  const w = Math.min(1, v / max) * BAR;
  const h = 22;
  return (
    <g>
      <rect x={x} y={y} width={BAR} height={h} rx={5} fill="rgba(255,255,255,0.03)" />
      {w > 0.5 && (
        <rect x={x} y={y} width={w} height={h} rx={5} fill={wzor ? `url(#${wzor})` : kolor} stroke={kolor} strokeWidth={wzor ? 1.5 : 0} opacity={0.9} />
      )}
      {przerwany && (
        <g>
          <path d={`M ${x + BAR - 30} ${y - 3} l -8 ${h + 6} M ${x + BAR - 20} ${y - 3} l -8 ${h + 6}`} stroke="#141327" strokeWidth={5} />
          <path d={`M ${x + BAR + 2} ${y + h / 2} l 10 0 m -6 -6 l 6 6 l -6 6`} stroke={kolor} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      <Napis x={x + BAR + (przerwany ? 18 : 8)} y={y + 17} size={20} color={B.text} weight={600}>
        {tekst}
      </Napis>
    </g>
  );
}

export default function SladWeglowyIWodny() {
  const uid = useId().replace(/:/g, "");
  const wzor = `kresk-${uid}`;
  const wyb: Record<Kat, string> = {
    transport: String(useSceneValue<string>("transport", TABELA.transport.domyslna)),
    obiad: String(useSceneValue<string>("obiad", TABELA.obiad.domyslna)),
    mycie: String(useSceneValue<string>("mycie", TABELA.mycie.domyslna)),
    prad: String(useSceneValue<string | number>("prad", 1)),
    zakupy: String(useSceneValue<string>("zakupy", TABELA.zakupy.domyslna)),
  };
  const katParam = String(useSceneValue<string>("kategorie", KOLEJNOSC.join(",")));
  const pokaz = KOLEJNOSC.filter((k) => katParam.split(",").map((s) => s.trim()).includes(k));
  const wiersze = pokaz.map((k) => {
    const t = TABELA[k];
    const o = t.opcje[wyb[k]] ?? t.opcje[t.domyslna]!;
    return { k, t, o };
  });
  const sumaC = wiersze.reduce((a, r) => a + r.o.c, 0);
  const sumaW = wiersze.reduce((a, r) => a + r.o.w, 0);
  const bezposr = wiersze.filter((r) => r.k === "mycie").reduce((a, r) => a + r.o.w, 0);
  const ukryta = sumaW - bezposr;

  // różnica po ostatniej zmianie (liczona w trakcie renderu, bez efektu)
  const sig = wiersze.map((r) => `${r.k}:${r.o.nazwa}`).join("|");
  const [hist, setHist] = useState<{ sig: string; cur: [number, number]; d: [number, number] | null }>({ sig, cur: [sumaC, sumaW], d: null });
  if (hist.sig !== sig) setHist({ sig, cur: [sumaC, sumaW], d: [sumaC - hist.cur[0], sumaW - hist.cur[1]] });

  const top = 74;
  const dol = 432;
  const rh = Math.min(76, (dol - top) / Math.max(1, wiersze.length));
  const znak = (v: number) => (v > 1e-9 ? "+" : "");

  return (
    <SvgStage
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Ślad jednego dnia: ${kg(sumaC)} kilograma CO2e i ${litry(sumaW)} litrów wody.`}
    >
      <defs>
        <pattern id={wzor} width={8} height={8} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width={8} height={8} fill={KOL.w} fillOpacity={0.18} />
          <line x1={0} y1={0} x2={0} y2={8} stroke={KOL.w} strokeWidth={3} />
        </pattern>
      </defs>
      <Napis x={COL_C} y={28} size={22} weight={700} color={B.text}>
        Jeden dzień
      </Napis>
      <Napis x={W - 16} y={28} size={20} anchor="end" color={B.muted}>
        wartości z tabeli w lekcji
      </Napis>
      <Napis x={COL_C} y={62} size={20} weight={700} color={KOL.c}>
        ślad węglowy (kg CO₂e)
      </Napis>
      <Napis x={COL_W} y={62} size={20} weight={700} color={KOL.w}>
        ślad wodny (litry)
      </Napis>

      {wiersze.map((r, i) => {
        const y = top + i * rh;
        return (
          <SvgPart key={r.k} id={r.k} anchor={[W - 26, y + 22]}>
            <rect x={6} y={y + 2} width={W - 12} height={rh - 6} rx={10} fill={B.panel} />
            <text x={COL_C} y={y + 26} fontSize={20} fontFamily="Inter Variable, Inter, system-ui, sans-serif" pointerEvents="none">
              <tspan fill={B.muted}>{r.t.etykieta}: </tspan>
              <tspan fill={B.text} fontWeight={700}>
                {r.o.nazwa}
              </tspan>
            </text>
            <Pasek x={COL_C} y={y + 38} v={r.o.c} max={MAX_C} kolor={KOL.c} tekst={`${kg(r.o.c)} kg`} />
            <Pasek
              x={COL_W}
              y={y + 38}
              v={r.o.w}
              max={MAX_W}
              kolor={KOL.w}
              wzor={r.k === "mycie" ? undefined : wzor}
              tekst={r.o.sladowy ? "śladowy" : `${litry(r.o.w)} l`}
            />
          </SvgPart>
        );
      })}

      <SvgPart id="razem" anchor={[W - 26, dol + 30]}>
        <rect x={6} y={dol + 4} width={W - 12} height={58} rx={10} fill="rgba(255,255,255,0.07)" />
        <Napis x={COL_C} y={dol + 30} size={19} color={B.muted}>
          razem w tym dniu
        </Napis>
        <Napis x={COL_C} y={dol + 54} size={24} weight={700} color={KOL.c}>
          {`${kg(sumaC)} kg CO₂e`}
        </Napis>
        <Napis x={COL_W} y={dol + 54} size={24} weight={700} color={KOL.w}>
          {`${litry(sumaW)} l wody`}
        </Napis>
      </SvgPart>

      <SvgPart id="woda-ukryta" anchor={[W - 26, dol + 92]}>
        {(() => {
          const x = COL_C;
          const w = W - 2 * COL_C - 40;
          const y = dol + 76;
          const tot = Math.max(1, sumaW);
          const wb = sumaW > 0 ? (bezposr / tot) * w : 0;
          return (
            <g>
              <rect x={x} y={y} width={w} height={18} rx={5} fill="rgba(255,255,255,0.03)" />
              {sumaW > 0 && wb > 0.5 && <rect x={x} y={y} width={wb} height={18} rx={4} fill={KOL.w} opacity={0.9} />}
              {sumaW > 0 && w - wb > 0.5 && <rect x={x + wb} y={y} width={w - wb} height={18} rx={4} fill={`url(#${wzor})`} stroke={KOL.w} strokeWidth={1.5} />}
              <Napis x={x} y={y + 42} size={19} color={B.muted}>
                {`bezpośrednia (mycie): ${litry(bezposr)} l`}
              </Napis>
              <Napis x={x + w} y={y + 42} size={19} anchor="end" color={B.muted}>
                {`ukryta: ${litry(ukryta)} l`}
              </Napis>
            </g>
          );
        })()}
      </SvgPart>

      <Napis x={COL_C} y={H - 10} size={20} color={hist.d ? B.text : B.muted}>
        {hist.d
          ? `po zmianie: ${znak(hist.d[0])}${kg(hist.d[0])} kg CO₂e, ${znak(hist.d[1])}${litry(hist.d[1])} l`
          : "zmień nawyk pod sceną i porównaj"}
      </Napis>
    </SvgStage>
  );
}
