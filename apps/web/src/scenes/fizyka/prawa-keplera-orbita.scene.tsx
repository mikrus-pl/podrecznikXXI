/**
 * Prawa Keplera na jednej orbicie + waga w windzie (SVG, bez three.js). zespół: F2
 *
 * tryb "orbita": elipsa o mimośrodzie e i półosi wielkiej a ze Słońcem w ognisku. Położenie planety w czasie
 *   liczy się z równania Keplera M = E − e·sin E (M rośnie jednostajnie z czasem), więc planeta sama przyspiesza
 *   przy peryhelium i zwalnia przy aphelium. Okres dzielimy na n równych odcinków czasu; promień wodzący zakreśla
 *   w każdym wycinek – pola dwóch z nich (tuż za peryhelium i tuż za aphelium) są liczone numerycznie z położeń
 *   planety i wychodzą równe. Prędkość z zasady zachowania energii: v = 29,8 km/s · √(2/r − 1/a) (r, a w j.a.),
 *   okres z III prawa: T = √(a³) lat. Jeden obieg trwa na filmie zawsze 9 s; rozmiary Słońca i planety są umowne.
 * tryb "winda": osoba na wadze w kabinie o przyspieszeniu a (dodatnie = w górę). Siła ciężkości F_g = m·g się
 *   nie zmienia; waga pokazuje nacisk F_N = m·(g + a). Kabina jedzie w szybie zgodnie z y = v₀t + ½at².
 *
 * Elementy (id → YAML `parts`):
 *   orbita: "slonce", "planeta", "orbita", "ognisko-puste", "peryhelium", "aphelium", "promien-wodzacy", "pola",
 *     "polos-wielka", "predkosc", "ziemia"
 *   winda: "kabina", "osoba", "waga", "sila-ciezkosci", "sila-nacisku", "przyspieszenie"
 * Klucze stanu (`controls` / `state` / `params`):
 *   tryb – "orbita" | "winda" (domyślnie "orbita")
 *   orbita: e – mimośród 0–0,8 (domyślnie 0,5); a – półoś wielka w j.a., 0,4–5,2 (domyślnie 1);
 *     pola – czy rysować wycinki równych czasów (domyślnie true); n – liczba odcinków czasu, 6–24 (domyślnie 12);
 *     ziemia – orbita Ziemi (1 j.a., 1 rok) dla porównania (domyślnie false); wektor – strzałka prędkości (domyślnie true)
 *   winda: a – przyspieszenie kabiny w m/s², −9,81…6 (domyślnie 0); spadek – true: swobodny spadek (a = −g);
 *     m – masa osoby w kg (domyślnie 60); v0 – prędkość początkowa kabiny w m/s, −4…4 (domyślnie 0)
 */
import { useMemo } from "react";
import { SvgPart, SvgStage, useScene, useSceneValue } from "../kit";
import { Btn, runLabel, useRun, type Pt } from "./dzialo-newtona-wspolne";
import { F, FONT, clamp, fmt, useElementSize, viewWidth } from "./svg-wspolne";
import { Napisy, Wektor, type Napis } from "./zakret-i-sila-dosrodkowa-wspolne";

const H = 470;
const G = 9.81;
/** prędkość Ziemi na orbicie kołowej o promieniu 1 j.a., km/s */
const V_Z = 29.78;
const FILM = 9;

const lb = (x: number, d = 1) => (Number.isInteger(x) ? String(x) : fmt(x, d));

/** Anomalia mimośrodowa E z równania Keplera M = E − e·sin E (metoda Newtona). */
function kepler(M: number, e: number): number {
  let E = e < 0.8 ? M : Math.PI;
  for (let i = 0; i < 12; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  return E;
}

/** Położenie planety (Słońce w (0,0), peryhelium po lewej, y w górę) w ułamku okresu f. */
function planeta(f: number, a: number, e: number): Pt {
  const E = kepler(2 * Math.PI * (f - Math.floor(f)), e);
  return { x: -a * (Math.cos(E) - e), y: -a * Math.sqrt(1 - e * e) * Math.sin(E) };
}

/** Pole wycinka zakreślonego przez promień wodzący między ułamkami okresu f0 i f1 oraz długość łuku. */
function wycinek(f0: number, f1: number, a: number, e: number) {
  let pole = 0;
  let luk = 0;
  const K = 80;
  let p = planeta(f0, a, e);
  for (let i = 1; i <= K; i++) {
    const q = planeta(f0 + ((f1 - f0) * i) / K, a, e);
    pole += 0.5 * Math.abs(p.x * q.y - p.y * q.x);
    luk += Math.hypot(q.x - p.x, q.y - p.y);
    p = q;
  }
  return { pole, luk };
}

/* ───────────────────────── orbita ───────────────────────── */

function Orbita({ W }: { W: number }) {
  const scene = useScene();
  const motion = scene.motion > 0;
  const eIn = Number(useSceneValue("e", 0.5));
  const e = clamp(Number.isFinite(eIn) ? eIn : 0.5, 0, 0.8);
  const a = clamp(Number(useSceneValue("a", 1)) || 1, 0.4, 5.2);
  const pola = !!useSceneValue("pola", true);
  const n = clamp(Math.round(Number(useSceneValue("n", 12)) || 12), 6, 24);
  const ziemia = !!useSceneValue("ziemia", false);
  const wektor = !!useSceneValue("wektor", true);

  const b = a * Math.sqrt(1 - e * e);
  const T = Math.pow(a, 1.5);
  const run = useRun(`${e}|${a}|${n}|${scene.step}`, FILM, motion);
  const btn = runLabel(run, FILM, "obiegnij Słońce");
  const f = motion ? run.t / FILM : 0.08;
  const pl = planeta(f, a, e);
  const r = Math.hypot(pl.x, pl.y);
  const v = V_Z * Math.sqrt(Math.max(0, 2 / r - 1 / a));

  // ── kadr ──
  const wide = W >= 720;
  const x0 = 26;
  const x1 = wide ? W * 0.52 : W - 26;
  const y0 = 34;
  const y1 = wide ? H - 34 : 262;
  const xmin = -Math.max(a * (1 - e), ziemia ? 1 : 0);
  const xmax = Math.max(a * (1 + e), ziemia ? 1 : 0);
  const ymax = Math.max(b, ziemia ? 1 : 0);
  const s = Math.min((x1 - x0) / (xmax - xmin), (y1 - y0) / (2 * ymax));
  const ox = (x0 + x1) / 2 - ((xmin + xmax) / 2) * s;
  const oy = (y0 + y1) / 2;
  const P = (p: Pt): Pt => ({ x: ox + p.x * s, y: oy - p.y * s });
  const S = P({ x: 0, y: 0 });
  const Pl = P(pl);
  const srodek = P({ x: a * e, y: 0 });
  const F2 = P({ x: 2 * a * e, y: 0 });
  const peri = P({ x: -a * (1 - e), y: 0 });
  const aph = P({ x: a * (1 + e), y: 0 });

  // wycinki równych czasów: granice i = 0…n; wyróżnione: zaraz za peryhelium (0) i zaraz za aphelium (n/2)
  const iAph = Math.floor(n / 2);
  const { wPeri, wAph, sciezki, promienie } = useMemo(() => {
    const sektor = (i: number) => {
      let d = `M0,0 `;
      for (let k = 0; k <= 30; k++) {
        const q = planeta((i + k / 30) / n, a, e);
        d += `L${q.x.toFixed(4)},${(-q.y).toFixed(4)} `;
      }
      return d + "Z";
    };
    return {
      wPeri: wycinek(0, 1 / n, a, e),
      wAph: wycinek(iAph / n, (iAph + 1) / n, a, e),
      sciezki: [sektor(0), sektor(iAph)],
      promienie: Array.from({ length: n }, (_, i) => planeta(i / n, a, e)),
    };
  }, [a, e, n, iAph]);
  // wycinek zakreślany właśnie teraz (od początku bieżącego odcinka czasu)
  const iTeraz = Math.min(n - 1, Math.floor(f * n));
  let biezacy = `M${S.x.toFixed(1)},${S.y.toFixed(1)} `;
  for (let k = 0; k <= 20; k++) {
    const q = P(planeta(iTeraz / n + ((f - iTeraz / n) * k) / 20, a, e));
    biezacy += `L${q.x.toFixed(1)},${q.y.toFixed(1)} `;
  }
  biezacy += "Z";

  // prędkość: styczna do orbity (różnica dwóch bliskich położeń)
  const dalej = planeta(f + 0.0015, a, e);
  const dl = Math.hypot(dalej.x - pl.x, dalej.y - pl.y) || 1;
  const ux = (dalej.x - pl.x) / dl;
  const uy = (dalej.y - pl.y) / dl;
  const Lv = clamp((34 * v) / (V_Z / Math.sqrt(a)), 10, 112);

  const tLat = f * T;
  const zm = P({ x: -Math.cos(2 * Math.PI * tLat), y: -Math.sin(2 * Math.PI * tLat) });

  const px = wide ? W * 0.55 : 16;
  const py = wide ? 78 : 292;
  const maly = W < 520;
  const linie: Napis[] = [
    { t: `e = ${fmt(e, 2)}, a = ${lb(a)} j.a. → T = √(a³) = ${fmt(T, 2)} roku`, c: F.muted },
    { t: `r = ${fmt(r, 2)} j.a.,   v = ${fmt(v, 1)} km/s`, c: F.accent, b: true },
    { t: `minęło ${fmt(tLat, 2)} roku`, c: F.muted },
  ];
  if (pola) {
    linie.push({ t: `za peryhelium: pole ${fmt(wPeri.pole, 3)} j.a.², łuk ${fmt(wPeri.luk, 2)} j.a.`, c: F.plus });
    linie.push({ t: `za aphelium: pole ${fmt(wAph.pole, 3)} j.a.², łuk ${fmt(wAph.luk, 2)} j.a.`, c: F.cold });
  }

  return (
    <>
      {ziemia && (
        <SvgPart id="ziemia" anchor={[clamp(S.x, 24, W - 24), S.y + s + 22]}>
          <circle cx={S.x} cy={S.y} r={s} fill="none" stroke={F.mint} strokeWidth={1.4} strokeDasharray="5 6" opacity={0.8} />
          <circle cx={zm.x} cy={zm.y} r={5} fill={F.mint} />
        </SvgPart>
      )}
      {pola && (
        <SvgPart id="pola" anchor={[(S.x + peri.x) / 2, S.y + 30]}>
          <g transform={`translate(${ox.toFixed(2)} ${oy.toFixed(2)}) scale(${s.toFixed(4)})`}>
            <path d={sciezki[0]} fill={F.plus} opacity={0.3} />
            <path d={sciezki[1]} fill={F.cold} opacity={0.3} />
          </g>
          {promienie.map((q, i) => {
            const Q = P(q);
            return <line key={i} x1={S.x} y1={S.y} x2={Q.x} y2={Q.y} stroke={F.text} strokeWidth={1} opacity={0.16} />;
          })}
          <path d={biezacy} fill={F.accent} opacity={0.28} />
        </SvgPart>
      )}
      <SvgPart id="orbita" anchor={[srodek.x, srodek.y - b * s - 22]}>
        <ellipse cx={srodek.x} cy={srodek.y} rx={a * s} ry={b * s} fill="none" stroke={F.metal} strokeWidth={1.8} />
      </SvgPart>
      <SvgPart id="polos-wielka" anchor={[(srodek.x + aph.x) / 2, srodek.y + 26]}>
        <line x1={peri.x} y1={peri.y} x2={aph.x} y2={aph.y} stroke={F.dim} strokeWidth={1.2} strokeDasharray="3 5" />
        <line x1={srodek.x} y1={srodek.y - 5} x2={srodek.x} y2={srodek.y + 5} stroke={F.dim} strokeWidth={1.5} />
        {a * s > 60 && (
          <text x={(srodek.x + aph.x) / 2} y={srodek.y - 7} textAnchor="middle" fontSize={14} fill={F.muted} fontFamily={FONT}>
            a
          </text>
        )}
      </SvgPart>
      <SvgPart id="peryhelium">
        <circle cx={peri.x} cy={peri.y} r={3.5} fill={F.plus} />
        <text x={Math.max(4, peri.x - 6)} y={peri.y + 20} textAnchor={peri.x < 80 ? "start" : "middle"} fontSize={13.5} fill={F.plus} fontFamily={FONT}>
          peryhelium
        </text>
      </SvgPart>
      <SvgPart id="aphelium">
        <circle cx={aph.x} cy={aph.y} r={3.5} fill={F.cold} />
        <text x={aph.x + 4} y={aph.y + 20} textAnchor="end" fontSize={13.5} fill={F.cold} fontFamily={FONT}>
          aphelium
        </text>
      </SvgPart>
      {e > 0.02 && (
        <SvgPart id="ognisko-puste" anchor={[F2.x, F2.y - 24]}>
          <path d={`M${F2.x - 5},${F2.y - 5} L${F2.x + 5},${F2.y + 5} M${F2.x - 5},${F2.y + 5} L${F2.x + 5},${F2.y - 5}`} stroke={F.muted} strokeWidth={2} />
        </SvgPart>
      )}
      <SvgPart id="promien-wodzacy">
        <line x1={S.x} y1={S.y} x2={Pl.x} y2={Pl.y} stroke={F.accent} strokeWidth={1.8} />
      </SvgPart>
      <SvgPart id="slonce" anchor={[S.x, S.y - 30]}>
        <circle cx={S.x} cy={S.y} r={11} fill={F.light} />
      </SvgPart>
      {wektor && (
        <SvgPart id="predkosc">
          <Wektor from={Pl} to={{ x: Pl.x + ux * Lv, y: Pl.y - uy * Lv }} color={F.minus} label="v" />
        </SvgPart>
      )}
      <SvgPart id="planeta" anchor={[clamp(Pl.x, 24, W - 24), clamp(Pl.y - 28, 24, H - 24)]}>
        <circle cx={Pl.x} cy={Pl.y} r={8} fill={F.accent} stroke={F.ink} strokeWidth={1.5} />
      </SvgPart>

      <Napisy x={px} y={py} lines={linie} size={maly ? 13.5 : 14.5} gap={maly ? 21 : 24} />
      <Btn x={px} y={H - 44} w={196} label={btn.label} icon={btn.icon} on={run.toggle} />
    </>
  );
}

/* ───────────────────────── winda ───────────────────────── */

const T_WINDY = 1.6;
const PX_M = 18;

function Winda({ W }: { W: number }) {
  const scene = useScene();
  const motion = scene.motion > 0;
  const aIn = Number(useSceneValue("a", 0));
  const spadek = !!useSceneValue("spadek", false);
  const m = clamp(Number(useSceneValue("m", 60)) || 60, 20, 120);
  const v0In = Number(useSceneValue("v0", 0));
  const v0 = clamp(Number.isFinite(v0In) ? v0In : 0, -4, 4);
  const a = spadek ? -G : clamp(Number.isFinite(aIn) ? aIn : 0, -G, 6);

  const Fg = m * G;
  const Fn = Math.max(0, m * (G + a));
  const nG = Fn / Fg;
  const stan = Fn < 0.5 ? "nieważkość" : Math.abs(a) < 1e-9 ? "stan normalny" : a > 0 ? "przeciążenie" : "niedociążenie";
  const kolStanu = Fn < 0.5 ? F.violet : Math.abs(a) < 1e-9 ? F.mint : a > 0 ? F.hot : F.cold;

  const run = useRun(`${a}|${v0}|${scene.step}`, T_WINDY, motion);
  const btn = runLabel(run, T_WINDY, "jedź");
  const t = motion ? run.t : 0;
  const y = v0 * t + 0.5 * a * t * t; // m, w górę
  // skrajne położenia w czasie przebiegu – kabina zaczyna tak, żeby zmieścić się w szybie
  const yK = v0 * T_WINDY + 0.5 * a * T_WINDY * T_WINDY;
  const tW = a !== 0 ? clamp(-v0 / a, 0, T_WINDY) : 0;
  const yW = v0 * tW + 0.5 * a * tW * tW;
  const yMin = Math.min(0, yK, yW);
  const yMax = Math.max(0, yK, yW);

  const wide = W >= 680;
  const kw = wide ? 150 : 104; // szerokość kabiny
  const kh = 150;
  const sx = wide ? W * 0.12 : 14; // lewa krawędź szybu
  const sw = kw + 28 + 32; // z prawej strony kabiny pas na strzałkę przyspieszenia
  const yT = 22;
  const yB = H - 18;
  const srodekY = (yT + yB) / 2 + ((yMin + yMax) / 2) * PX_M;
  const kTop = srodekY - kh / 2 - y * PX_M;
  const kx = sx + 14;
  const podl = kTop + kh - 8;
  const cxO = kx + kw / 2;
  const lewit = Fn < 0.5 ? 6 : 0;
  const stopy = podl - 8 - lewit;
  const Lg = 46;
  const Ln = (Lg * Fn) / Fg;

  const px = sx + sw + (wide ? 60 : 14);
  const maly = W < 520;
  const suma = G + a;
  const linie: Napis[] = [
    { t: a === 0 ? "a = 0 (stała prędkość)" : `a = ${lb(Math.abs(a), 2)} m/s² ${a > 0 ? "w górę" : "w dół"}`, c: F.hot, b: true },
    { t: `F_g = m·g = ${fmt(Fg, 1)} N`, c: F.metal },
    { t: a >= 0 ? "F_N = m·(g + a)" : "F_N = m·(g − a)" },
    { t: `= ${lb(m)} · ${fmt(Math.max(0, suma), 2)} = ${fmt(Fn, 1)} N`, c: F.plus, b: true },
    { t: `waga pokazuje ${fmt(Fn / G, 1)} kg`, c: F.accent, b: true },
    { t: `n = F_N / F_g = ${fmt(nG, 2)}` },
    { t: stan, c: kolStanu, b: true },
  ];

  const pietra = [];
  for (let k = -12; k <= 12; k++) {
    const yy = srodekY + kh / 2 - k * 3 * PX_M;
    if (yy > yT + 4 && yy < yB - 4) pietra.push(<line key={k} x1={sx} y1={yy} x2={sx + 10} y2={yy} stroke={F.dim} strokeWidth={2} />);
  }

  return (
    <>
      <rect x={sx} y={yT} width={sw} height={yB - yT} rx={8} fill="rgba(255,255,255,0.03)" stroke={F.line} strokeWidth={1.5} />
      {pietra}
      <SvgPart id="kabina" anchor={[kx + kw - 20, kTop + 22]}>
        <line x1={cxO} y1={yT} x2={cxO} y2={kTop} stroke={F.dim} strokeWidth={2} />
        <line x1={kx + kw + 6} y1={yT + 6} x2={kx + kw + 6} y2={yB - 6} stroke={F.line} strokeWidth={1.5} />
        <rect x={kx} y={kTop} width={kw} height={kh} rx={8} fill="#1a1930" stroke={F.metal} strokeWidth={2} />
      </SvgPart>
      <SvgPart id="waga" anchor={[kx + 22, podl - 22]}>
        <rect x={cxO - 30} y={podl - 8} width={60} height={8} rx={3} fill={F.accent} />
      </SvgPart>
      <SvgPart id="osoba" anchor={[cxO - 34, stopy - 70]}>
        <circle cx={cxO} cy={stopy - 86} r={12} fill={F.text} />
        <rect x={cxO - 13} y={stopy - 72} width={26} height={44} rx={10} fill={F.text} />
        <rect x={cxO - 12} y={stopy - 32} width={10} height={32} rx={4} fill={F.text} />
        <rect x={cxO + 2} y={stopy - 32} width={10} height={32} rx={4} fill={F.text} />
      </SvgPart>
      <SvgPart id="sila-ciezkosci">
        <Wektor from={{ x: cxO + 24, y: stopy - 60 }} to={{ x: cxO + 24, y: stopy - 60 + Lg }} color={F.metal} label="F_g" dx={15} dy={-34} width={4} />
      </SvgPart>
      {Ln >= 5 && (
        <SvgPart id="sila-nacisku">
          <Wektor from={{ x: cxO - 24, y: stopy }} to={{ x: cxO - 24, y: stopy - Ln }} color={F.plus} label="F_N" dy={-2} width={4} />
        </SvgPart>
      )}
      {a !== 0 && (
        <SvgPart id="przyspieszenie">
          <Wektor
            from={{ x: kx + kw + 23, y: kTop + kh / 2 + Math.sign(a) * 26 }}
            to={{ x: kx + kw + 23, y: kTop + kh / 2 + Math.sign(a) * 26 - Math.sign(a) * clamp(Math.abs(a) * 6, 20, 60) }}
            color={F.hot}
            label="a"
            dy={a > 0 ? -2 : 4}
          />
        </SvgPart>
      )}
      <Napisy x={px} y={wide ? 96 : 70} lines={linie} size={maly ? 13.5 : 15.5} gap={maly ? 23 : 27} />
      <Btn x={px} y={wide ? 320 : 262} w={128} label={btn.label} icon={btn.icon} on={run.toggle} />
    </>
  );
}

export default function PrawaKepleraOrbita() {
  const [svgRef, size] = useElementSize<SVGSVGElement>();
  const W = viewWidth(size, H, 380, 900);
  const winda = String(useSceneValue("tryb", "orbita")) === "winda";
  return (
    <SvgStage ref={svgRef} viewBox={`0 0 ${W} ${H}`}>
      {winda ? <Winda W={W} /> : <Orbita W={W} />}
    </SvgStage>
  );
}
